import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertNewsletterSchema, insertAppointmentSchema, insertContactSchema } from "@shared/schema";
import { z } from "zod";
import { generateChatResponse } from "./openai";
import { 
  sanitizeInput, 
  emailValidation, 
  nameValidation, 
  phoneValidation, 
  messageValidation,
  inquiryTypeValidation 
} from "./security";
import { body } from "express-validator";

export async function registerRoutes(app: Express): Promise<Server> {
  // Authentication routes
  app.post("/api/auth/login", 
    sanitizeInput([
      body('username').trim().isLength({ min: 3, max: 50 }),
      body('password').isLength({ min: 6 })
    ]), 
    async (req, res) => {
      try {
        const { username, password } = req.body;
        
        const user = await storage.validateUser(username, password);
        
        if (!user) {
          return res.status(401).json({ 
            success: false, 
            message: "Invalid username or password" 
          });
        }

        // Create session
        const expiresAt = new Date();
        expiresAt.setHours(expiresAt.getHours() + 24); // 24 hour session
        
        const session = await storage.createSession({
          userId: user.id,
          expiresAt
        });

        // Set session cookie
        console.log('Setting session cookie:', session.id);
        res.cookie('demo_session', session.id, {
          httpOnly: true,
          secure: false, // Set to false for development
          sameSite: 'lax',
          path: '/',
          maxAge: 24 * 60 * 60 * 1000 // 24 hours
        });

        res.json({ 
          success: true, 
          user: {
            id: user.id,
            username: user.username,
            email: user.email,
            firstName: user.firstName,
            lastName: user.lastName,
            role: user.role
          }
        });
      } catch (error) {
        console.error("Login error:", error);
        res.status(500).json({ 
          success: false, 
          message: "Login failed" 
        });
      }
    });

  app.post("/api/auth/logout", async (req, res) => {
    try {
      const sessionId = req.cookies.demo_session;
      if (sessionId) {
        await storage.deleteSession(sessionId);
      }
      
      // Clear cookie with all the same options used when setting it
      res.clearCookie('demo_session', {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        path: '/'
      });
      
      res.json({ success: true });
    } catch (error) {
      console.error("Logout error:", error);
      res.status(500).json({ success: false, message: "Logout failed" });
    }
  });

  app.get("/api/auth/me", async (req, res) => {
    try {
      const sessionId = req.cookies.demo_session;
      console.log('Checking session ID:', sessionId);
      if (!sessionId) {
        console.log('No session ID found in cookies');
        return res.status(401).json({ success: false, message: "Not authenticated" });
      }

      const session = await storage.getSession(sessionId);
      if (!session) {
        console.log('Session not found in database');
        return res.status(401).json({ success: false, message: "Invalid session" });
      }
      console.log('Session found, checking expiration');
      
      // Check if session is expired
      if (session.expiresAt < new Date()) {
        console.log('Session expired');
        await storage.deleteSession(sessionId);
        return res.status(401).json({ success: false, message: "Session expired" });
      }

      const user = await storage.getUser(session.userId);
      if (!user) {
        return res.status(401).json({ success: false, message: "User not found" });
      }

      res.json({ 
        success: true, 
        user: {
          id: user.id,
          username: user.username,
          email: user.email,
          firstName: user.firstName,
          lastName: user.lastName,
          role: user.role
        }
      });
    } catch (error) {
      console.error("Auth check error:", error);
      res.status(500).json({ success: false, message: "Authentication check failed" });
    }
  });

  // Demo user creation route (for setup only)
  app.post("/api/auth/create-demo-user", async (req, res) => {
    try {
      const demoUser = {
        username: 'demo',
        password: 'demo123',
        email: 'demo@clientdemoapp.com',
        firstName: 'Demo',
        lastName: 'User',
        role: 'client'
      };

      // Check if demo user already exists
      const existing = await storage.getUserByUsername('demo');
      if (existing) {
        return res.json({ 
          success: true, 
          message: 'Demo user already exists',
          user: {
            username: existing.username,
            email: existing.email,
            firstName: existing.firstName,
            lastName: existing.lastName,
            role: existing.role
          }
        });
      }

      const user = await storage.createUser(demoUser);
      res.json({ 
        success: true, 
        message: 'Demo user created successfully',
        user: {
          username: user.username,
          email: user.email,
          firstName: user.firstName,
          lastName: user.lastName,
          role: user.role
        }
      });
    } catch (error) {
      console.error("Demo user creation error:", error);
      res.status(500).json({ 
        success: false, 
        message: "Failed to create demo user" 
      });
    }
  });

  // Newsletter subscription with validation
  app.post("/api/newsletter", 
    sanitizeInput([emailValidation()]), 
    async (req, res) => {
    try {
      const validatedData = insertNewsletterSchema.parse(req.body);
      const subscription = await storage.createNewsletterSubscription(validatedData);
      res.json({ success: true, subscription });
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ 
          success: false, 
          message: "Invalid email format", 
          errors: error.errors 
        });
      } else if (error instanceof Error && error.message.includes("already subscribed")) {
        res.status(409).json({ 
          success: false, 
          message: "This email is already subscribed to our newsletter" 
        });
      } else {
        console.error("Newsletter subscription error:", error);
        res.status(500).json({ 
          success: false, 
          message: "Failed to subscribe to newsletter" 
        });
      }
    }
  });

  // Contact form submission with validation
  app.post("/api/contact", 
    sanitizeInput([
      nameValidation(), 
      emailValidation(), 
      phoneValidation(), 
      messageValidation(),
      inquiryTypeValidation()
    ]), 
    async (req, res) => {
    try {
      const validatedData = insertContactSchema.parse(req.body);
      const contact = await storage.createContact(validatedData);
      res.json({ success: true, contact });
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ 
          success: false, 
          message: "Invalid contact form data", 
          errors: error.errors 
        });
      } else {
        console.error("Contact form submission error:", error);
        res.status(500).json({ 
          success: false, 
          message: "Failed to submit contact form" 
        });
      }
    }
  });

  // Get all contacts (for admin)
  app.get("/api/contacts", async (req, res) => {
    try {
      const contacts = await storage.getContacts();
      res.json({ success: true, contacts });
    } catch (error) {
      console.error("Get contacts error:", error);
      res.status(500).json({ 
        success: false, 
        message: "Failed to retrieve contacts" 
      });
    }
  });

  // Appointment booking with validation
  app.post("/api/appointments", 
    sanitizeInput([
      nameValidation(), 
      emailValidation(), 
      phoneValidation()
    ]), 
    async (req, res) => {
    try {
      // Convert preferredDate string to Date object if needed
      const requestData = { ...req.body };
      if (requestData.preferredDate && typeof requestData.preferredDate === 'string') {
        requestData.preferredDate = new Date(requestData.preferredDate);
      }
      
      const validatedData = insertAppointmentSchema.parse(requestData);
      const appointment = await storage.createAppointment(validatedData);
      res.json({ success: true, appointment });
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ 
          success: false, 
          message: "Invalid appointment data", 
          errors: error.errors 
        });
      } else {
        console.error("Appointment booking error:", error);
        res.status(500).json({ 
          success: false, 
          message: "Failed to book appointment" 
        });
      }
    }
  });

  // Get all appointments (for admin)
  app.get("/api/appointments", async (req, res) => {
    try {
      const appointments = await storage.getAppointments();
      res.json({ success: true, appointments });
    } catch (error) {
      console.error("Get appointments error:", error);
      res.status(500).json({ 
        success: false, 
        message: "Failed to retrieve appointments" 
      });
    }
  });

  // Chat endpoint for AI chatbot
  app.post("/api/chat", async (req, res) => {
    try {
      const { messages } = req.body;
      
      if (!messages || !Array.isArray(messages)) {
        return res.status(400).json({ 
          success: false, 
          message: "Messages array is required" 
        });
      }

      const response = await generateChatResponse(messages);
      res.json({ success: true, response });
    } catch (error) {
      console.error("Chat API error:", error);
      res.status(500).json({ 
        success: false, 
        message: "Failed to generate chat response" 
      });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}

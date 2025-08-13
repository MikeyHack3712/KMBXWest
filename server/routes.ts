import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertNewsletterSchema, insertAppointmentSchema, insertContactSchema } from "@shared/schema";
import { z } from "zod";
import { healthCheck, readinessCheck } from "./health";
import { validationResult } from "express-validator";

import { 
  sanitizeInput, 
  emailValidation, 
  nameValidation, 
  phoneValidation, 
  messageValidation,
  inquiryTypeValidation,
  sensitiveEndpointLimiter
} from "./security";
import { body } from "express-validator";

export async function registerRoutes(app: Express): Promise<Server> {
  // Health and readiness endpoints (no authentication required)
  app.get("/api/health", healthCheck);
  app.get("/api/ready", readinessCheck);
  app.get("/api/status", healthCheck); // Alternative endpoint name

  // Demo portal authentication
  app.post("/api/auth/login", (req, res) => {
    console.log('=== LOGIN ATTEMPT FROM FRONTEND ===');
    console.log('Full request body:', JSON.stringify(req.body, null, 2));
    console.log('Body keys:', Object.keys(req.body || {}));
    console.log('Content-Type header:', req.headers['content-type']);
    
    try {
      const { username, password } = req.body;
      
      console.log('Extracted values:');
      console.log('  username:', JSON.stringify(username), 'type:', typeof username);
      console.log('  password:', JSON.stringify(password), 'type:', typeof password);
      console.log('  username length:', username?.length);
      console.log('  password length:', password?.length);
      
      console.log('Comparison results:');
      console.log('  username === "kmbxwest":', username === 'kmbxwest');
      console.log('  password === "portal2025":', password === 'portal2025');
      console.log('  username trim === "kmbxwest":', username?.trim() === 'kmbxwest');
      console.log('  password trim === "portal2025":', password?.trim() === 'portal2025');

      // Demo credentials - kmbxwest/portal2025
      if (username?.trim() === 'kmbxwest' && password?.trim() === 'portal2025') {
        console.log('=== LOGIN SUCCESS ===');
        // Set session
        (req.session as any).authenticated = true;
        (req.session as any).username = username;
        
        res.json({ 
          success: true, 
          message: 'Login successful',
          user: { username }
        });
      } else {
        console.log('=== LOGIN FAILED ===');
        res.status(401).json({ message: 'Invalid username or password' });
      }
    } catch (error) {
      console.error('Login error:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  });

  // Logout endpoint
  app.post("/api/auth/logout", (req, res) => {
    req.session.destroy((err) => {
      if (err) {
        console.error('Logout error:', err);
        return res.status(500).json({ message: 'Logout failed' });
      }
      res.json({ success: true, message: 'Logout successful' });
    });
  });

  // Check authentication status
  app.get("/api/auth/status", (req, res) => {
    const isAuthenticated = (req.session as any)?.authenticated === true;
    res.json({ 
      authenticated: isAuthenticated,
      username: (req.session as any)?.username || null
    });
  });

  // Newsletter subscription with validation and rate limiting
  app.post("/api/newsletter", 
    sensitiveEndpointLimiter(15 * 60 * 1000, 3), // 3 attempts per 15 minutes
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

  // Contact form submission with validation and rate limiting
  app.post("/api/contact", 
    sensitiveEndpointLimiter(10 * 60 * 1000, 2), // 2 attempts per 10 minutes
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

  // Appointment booking with validation and rate limiting
  app.post("/api/appointments", 
    sensitiveEndpointLimiter(15 * 60 * 1000, 2), // 2 attempts per 15 minutes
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



  const httpServer = createServer(app);
  return httpServer;
}

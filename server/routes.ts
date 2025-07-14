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

export async function registerRoutes(app: Express): Promise<Server> {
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

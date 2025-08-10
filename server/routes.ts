import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertNewsletterSchema, insertAppointmentSchema, insertContactSchema } from "@shared/schema";
import { z } from "zod";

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
  
  // Contact form submission
  app.post("/api/contact", 
    sanitizeInput([
      nameValidation('name'),
      emailValidation('email'),
      phoneValidation('phone'),
      inquiryTypeValidation('inquiryType'),
      messageValidation('message')
    ]), 
    async (req, res) => {
      try {
        const result = insertContactSchema.safeParse(req.body);
        if (!result.success) {
          return res.status(400).json({
            message: "Invalid contact data",
            errors: result.error.issues
          });
        }

        const contact = await storage.createContact(result.data);
        
        res.json({
          message: "Contact form submitted successfully. We'll get back to you soon!",
          contact
        });
      } catch (error) {
        console.error("Contact form error:", error);
        res.status(500).json({ 
          message: "Failed to submit contact form. Please try again." 
        });
      }
    });

  // Newsletter subscription
  app.post("/api/newsletter", 
    sanitizeInput([
      emailValidation('email')
    ]), 
    async (req, res) => {
      try {
        const result = insertNewsletterSchema.safeParse(req.body);
        if (!result.success) {
          return res.status(400).json({
            message: "Invalid email address",
            errors: result.error.issues
          });
        }

        const subscription = await storage.createNewsletterSubscription(result.data);
        
        res.json({
          message: "Successfully subscribed to our newsletter!",
          subscription
        });
      } catch (error: any) {
        if (error.code === '23505') { // PostgreSQL unique constraint violation
          return res.status(409).json({
            message: "You're already subscribed to our newsletter!"
          });
        }
        
        console.error("Newsletter subscription error:", error);
        res.status(500).json({ 
          message: "Failed to subscribe. Please try again." 
        });
      }
    });

  // Appointment scheduling
  app.post("/api/appointments", 
    sanitizeInput([
      nameValidation('name'),
      emailValidation('email'),
      phoneValidation('phone'),
      body('preferredDate').isISO8601().withMessage('Invalid date format'),
      body('preferredTime').matches(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/).withMessage('Invalid time format'),
      body('appointmentType').isIn(['consultation', 'site_visit', 'design_review']).withMessage('Invalid appointment type'),
      messageValidation('message', false)
    ]), 
    async (req, res) => {
      try {
        const result = insertAppointmentSchema.safeParse(req.body);
        if (!result.success) {
          return res.status(400).json({
            message: "Invalid appointment data",
            errors: result.error.issues
          });
        }

        const appointment = await storage.createAppointment(result.data);
        
        res.json({
          message: "Appointment request submitted successfully! We'll confirm your appointment shortly.",
          appointment
        });
      } catch (error) {
        console.error("Appointment booking error:", error);
        res.status(500).json({ 
          message: "Failed to book appointment. Please try again." 
        });
      }
    });

  // Get all appointments (for admin use)
  app.get("/api/appointments", async (req, res) => {
    try {
      const appointments = await storage.getAppointments();
      res.json(appointments);
    } catch (error) {
      console.error("Failed to fetch appointments:", error);
      res.status(500).json({ 
        message: "Failed to fetch appointments" 
      });
    }
  });

  // Update appointment status (for admin use)
  app.patch("/api/appointments/:id/status", 
    sanitizeInput([
      body('status').isIn(['pending', 'confirmed', 'completed', 'cancelled']).withMessage('Invalid status')
    ]), 
    async (req, res) => {
      try {
        const id = parseInt(req.params.id);
        if (isNaN(id)) {
          return res.status(400).json({ 
            message: "Invalid appointment ID" 
          });
        }

        const { status } = req.body;
        const appointment = await storage.updateAppointmentStatus(id, status);

        if (!appointment) {
          return res.status(404).json({ 
            message: "Appointment not found" 
          });
        }

        res.json({
          message: "Appointment status updated successfully",
          appointment
        });
      } catch (error) {
        console.error("Failed to update appointment status:", error);
        res.status(500).json({ 
          message: "Failed to update appointment status" 
        });
      }
    });

  // Get all contacts (for admin use)
  app.get("/api/contacts", async (req, res) => {
    try {
      const contacts = await storage.getContacts();
      res.json(contacts);
    } catch (error) {
      console.error("Failed to fetch contacts:", error);
      res.status(500).json({ 
        message: "Failed to fetch contacts" 
      });
    }
  });

  // Get newsletter subscriptions (for admin use)
  app.get("/api/newsletter", async (req, res) => {
    try {
      const subscriptions = await storage.getNewsletterSubscriptions();
      res.json(subscriptions);
    } catch (error) {
      console.error("Failed to fetch newsletter subscriptions:", error);
      res.status(500).json({ 
        message: "Failed to fetch newsletter subscriptions" 
      });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
# Overview

KMBX West is a production-ready, full-stack modular housing platform that serves as a digital showcase for a modular home company. The application functions as a visual-first experience, de-emphasizing pricing in favor of architectural beauty and design aesthetics. Built with React and Express, it features comprehensive home galleries, contact management, appointment scheduling, and enterprise-grade security measures.

The platform showcases various architectural styles including suburban, craftsman, farmhouse, contemporary, and luxury homes, with detailed specifications and high-quality imagery. The system supports both modular and container home types across different categories (studio, family, luxury, commercial) and sizes.

**Security Status**: ✅ Enterprise-grade security implemented with comprehensive protection against XSS, SQL injection, CSRF, DDoS, and other common vulnerabilities. Ready for production deployment.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack Query for server state with caching and optimistic updates
- **UI Components**: shadcn/ui built on Radix UI primitives for accessibility
- **Styling**: Tailwind CSS with custom earth-tone and tech-blue color schemes
- **Animations**: Framer Motion for smooth transitions and micro-interactions
- **Build System**: Vite for fast development and optimized production builds

## Backend Architecture
- **Framework**: Express.js with TypeScript
- **Database ORM**: Drizzle ORM for type-safe database operations
- **Validation**: Zod schemas shared between client and server for end-to-end type safety
- **Security**: Enterprise-grade security suite including:
  - Helmet.js for comprehensive security headers
  - Multi-tier rate limiting with production-ready limits
  - Advanced input sanitization and SQL injection prevention
  - CSRF protection with origin validation
  - XSS protection with Content Security Policy
  - Secure session management with PostgreSQL storage
  - Real-time security event monitoring and logging
- **Health Monitoring**: Built-in health check endpoints for production monitoring
- **Error Handling**: Centralized error handling with structured responses and security logging

## Data Storage Solutions
- **Primary Database**: PostgreSQL with connection pooling via Neon serverless
- **Schema Management**: Drizzle Kit for migrations and schema evolution
- **Data Models**: Users, contacts, newsletter subscriptions, appointments, and sessions
- **Caching Strategy**: TanStack Query provides client-side caching with automatic invalidation

## Authentication & Authorization
- **Session-Based Auth**: Secure session management with PostgreSQL storage
- **Password Security**: bcryptjs for password hashing with salt rounds
- **Role-Based Access**: Support for admin, client, and demo user roles
- **Demo Portal**: Dedicated authentication flow for client demonstrations
- **Session Security**: HTTP-only cookies, secure flags, and proper expiration handling

## Design Patterns
- **Monorepo Structure**: Unified codebase with shared TypeScript types and validation schemas
- **Component Composition**: Reusable UI components with consistent prop interfaces
- **Server State Management**: Optimistic updates and automatic cache invalidation for responsive UX
- **Progressive Enhancement**: Mobile-first responsive design with graceful degradation
- **Visual-First Approach**: Emphasis on architectural beauty over commercial messaging

# External Dependencies

## Core Infrastructure
- **Database**: Neon PostgreSQL serverless with connection pooling
- **Build & Development**: Vite development server with hot module replacement
- **Image Hosting**: Unsplash integration for high-quality home imagery

## Authentication Libraries
- **bcryptjs**: Password hashing and verification
- **express-session**: Session management middleware
- **connect-pg-simple**: PostgreSQL session store

## UI & Experience Libraries
- **@radix-ui/**: Complete suite of accessible UI primitives
- **framer-motion**: Animation and gesture library
- **tailwindcss**: Utility-first CSS framework
- **lucide-react**: Icon library with consistent styling

## Development & Security
- **typescript**: Static typing across the full stack
- **drizzle-orm**: Type-safe database queries and migrations
- **helmet**: Security headers and protection
- **express-rate-limit**: DDoS protection and rate limiting
- **express-validator**: Input validation and sanitization

## Form & Data Management
- **react-hook-form**: Performant form handling with validation
- **@hookform/resolvers**: Zod integration for form validation
- **@tanstack/react-query**: Server state management and caching

The application is production-ready with comprehensive security measures, legal compliance pages (Privacy Policy, Terms of Service, Cookie Policy), and optimized performance for both development and production environments.
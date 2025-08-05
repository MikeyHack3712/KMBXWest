# KMBX West - Modular Housing Platform

## Overview
KMBX West is a full-stack web application for showcasing and managing modular homes, serving as a digital storefront for a modular housing company. It features home galleries, contact forms, newsletter subscriptions, and appointment scheduling, aiming to provide a modern user experience with a focus on design aesthetics and project management services. The business vision is to highlight modular building as a technological advantage in construction, offering professional project management expertise.

## User Preferences
Preferred communication style: Simple, everyday language.
Company branding: KMBX West (shortened from KMBX West Homes per user request)

## System Architecture
The application is structured as a monorepo, separating client and server code.

**Technical Stack:**
-   **Frontend**: React 18 with TypeScript, Wouter for routing, TanStack Query for state management, shadcn/ui (Radix UI) for UI components, Tailwind CSS for styling, Framer Motion for animations, and React Hook Form with Zod for forms.
-   **Backend**: Express.js with TypeScript, Drizzle ORM for PostgreSQL database interactions, and Zod for shared validation schemas.
-   **Database**: PostgreSQL with Drizzle ORM.
-   **Build System**: Vite for frontend, esbuild for backend production bundling.

**Core Architectural Decisions:**
-   **Monorepo Structure**: Facilitates cohesive development between frontend and backend.
-   **Component-Based UI**: Utilizes shadcn/ui on Radix UI primitives for accessible and modern components.
-   **Server State Management**: TanStack Query for efficient data fetching, caching, and optimistic UI updates.
-   **Type Safety**: End-to-end type safety achieved with TypeScript and Zod schemas shared between client and server.
-   **Responsive Design**: Tailwind CSS and responsive grid layouts ensure adaptability across devices.
-   **Visual-First Approach**: The design emphasizes visual showcases of homes and architectural styles, de-emphasizing pricing upfront.
-   **Branding Consistency**: Consistent blue and earth-toned color themes (blue for interactive elements, earth tones for footer/gallery text) are applied throughout, with a subtle blue sky background.
-   **Navigation**: Smart navigation hides on scroll down and reappears on scroll up; dedicated consultation page.
-   **Security**: Implementation of Helmet.js, rate limiting, input validation/sanitization, security headers, and error handling for production readiness.

**Key Features:**
-   Home gallery with filtering by architectural style.
-   Detailed home information modals.
-   Contact forms and newsletter subscriptions.
-   Appointment/Consultation scheduling system.
-   Image enlargement functionality in gallery with modal popups.
-   Legal pages: Privacy Policy, Terms of Service, Cookie Policy.

**Data Management:**
-   Manages Users (authentication system prepared), Contacts, Newsletter Subscriptions, and Appointments.
-   Optimistic updates and automatic cache invalidation for responsive UI.

## External Dependencies

**Core Libraries:**
-   `@neondatabase/serverless`: PostgreSQL connection.
-   `drizzle-orm`: Type-safe ORM for PostgreSQL.
-   `@tanstack/react-query`: Server state management.
-   `framer-motion`: Animation library.
-   `wouter`: Lightweight React router.

**UI/Styling Libraries:**
-   `@radix-ui/*`: Accessible component primitives.
-   `tailwindcss`: Utility-first CSS framework.
-   `class-variance-authority`: Component variant management.
-   `react-hook-form`: Form state management.

**Development Tools:**
-   `vite`: Build tool and development server.
-   `typescript`: Type checking.
-   `tsx`: TypeScript execution for server.
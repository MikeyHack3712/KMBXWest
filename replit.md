# KMBX West - Modular Housing Platform

## Overview

KMBX West is a modern full-stack web application for showcasing and managing modular homes. The platform serves as a digital storefront for a modular housing company, featuring home galleries, contact forms, newsletter subscriptions, and appointment scheduling. Built with a React frontend and Express backend, the application emphasizes user experience with modern UI components and smooth animations.

## System Architecture

The application follows a monorepo structure with clear separation between client and server code:

- **Frontend**: React-based single-page application with TypeScript
- **Backend**: Express.js REST API server with TypeScript
- **Database**: PostgreSQL with Drizzle ORM for data persistence
- **Build System**: Vite for frontend bundling and development
- **Styling**: Tailwind CSS with shadcn/ui component library
- **Deployment**: Configured for Replit with autoscale deployment

## Key Components

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter for client-side routing
- **State Management**: TanStack Query for server state management
- **UI Library**: shadcn/ui components built on Radix UI primitives
- **Styling**: Tailwind CSS with custom design tokens
- **Animations**: Framer Motion for smooth transitions and interactions
- **Forms**: React Hook Form with Zod validation

### Backend Architecture
- **Framework**: Express.js with TypeScript
- **Database ORM**: Drizzle with PostgreSQL dialect
- **Validation**: Zod schemas shared between client and server
- **Storage**: PostgreSQL database with Drizzle ORM for persistent data storage
- **Development**: Hot reload with Vite integration in development mode

### Database Schema
The application manages four main entities:
- **Users**: Authentication system (prepared but not fully implemented)
- **Contacts**: Lead capture from contact forms
- **Newsletter Subscriptions**: Email list management
- **Appointments**: Scheduling system for home consultations

## Data Flow

1. **Client Requests**: React components make API calls using TanStack Query
2. **API Layer**: Express routes handle validation and business logic
3. **Data Layer**: Drizzle ORM manages database interactions
4. **Response**: JSON data flows back through the same layers
5. **UI Updates**: TanStack Query automatically updates UI state

The application uses optimistic updates and automatic cache invalidation for a responsive user experience.

## External Dependencies

### Core Dependencies
- **@neondatabase/serverless**: PostgreSQL connection for Neon database
- **drizzle-orm**: Type-safe database ORM
- **@tanstack/react-query**: Server state management
- **framer-motion**: Animation library
- **wouter**: Lightweight React router

### UI Dependencies
- **@radix-ui/**: Accessible component primitives
- **tailwindcss**: Utility-first CSS framework
- **class-variance-authority**: Component variant management
- **react-hook-form**: Form state management

### Development Dependencies
- **vite**: Build tool and development server
- **typescript**: Type checking
- **tsx**: TypeScript execution for server

## Deployment Strategy

The application is configured for deployment on Replit with the following setup:

- **Environment**: Node.js 20 with PostgreSQL 16
- **Development**: `npm run dev` starts both client and server with hot reload
- **Production Build**: Vite builds client assets, esbuild bundles server
- **Deployment**: Autoscale deployment target with automatic builds
- **Port Configuration**: Server runs on port 5000, exposed as port 80

The deployment uses a parallel workflow system where the development server handles both API routes and serves the Vite development build in development mode, while production serves static assets and API from the built application.

## Changelog

```
Changelog:
- June 18, 2025. Initial setup - Complete Tesla-inspired modular homes website
- June 18, 2025. Updated founder names to Sandra and Rod Thompson
- June 18, 2025. Added functional appointment booking system with modal form
- June 18, 2025. Fixed navigation warnings and implemented Schedule Tour button functionality
- June 18, 2025. Integrated PostgreSQL database to replace in-memory storage for persistent data
- June 18, 2025. Enhanced Schedule Tour button to scroll directly to appointment booking section
- June 18, 2025. Fixed View Details buttons - now open detailed home information modals with pricing and features
- June 18, 2025. Enhanced Schedule Tour button readability with improved contrast and styling
- June 18, 2025. Improved all text colors for better readability with high contrast throughout the website
- June 18, 2025. Updated company name from ModularFuture to KMBX West throughout the website
- June 18, 2025. Added YouTube video integration with custom video components and embedded client's video (tui3ig3GZg0) on homepage
- June 18, 2025. Updated founders' last name from Thompson to Wellington throughout the website
- June 18, 2025. Removed specific statistics and dates from about section to keep content more generic and authentic
- June 18, 2025. Fixed missing icons and numbers in process/benefits sections by updating gradients to dark themes for better visibility
- June 18, 2025. Added elegant testimonials section with customer reviews and statistics to fill empty space in homepage layout
- June 18, 2025. Restructured single-page website into separate dedicated pages for better navigation and user experience
- June 18, 2025. Added Tesla-style home selection system with modular and container homes featuring clean filtering interface
- June 18, 2025. Updated main hero headline from "The Future of Living is Modular" to "Fast Builds. Forever Homes."
- June 18, 2025. Expanded modular vs traditional homes comparison chart with 13 comprehensive data points
- June 21, 2025. Replaced all founder names (Sandra and Rod Wellington) with KMBX West branding throughout the website
- June 29, 2025. Combined "Why Modular" page content with Home page for streamlined single-page experience
- June 29, 2025. Merged "Our Homes" and "Gallery" pages into unified home showcase with Tesla-style filtering and detailed gallery view
- June 29, 2025. Updated all website images to exclusively feature Black people across home galleries, blog posts, and process workflow
- June 29, 2025. Fixed "View Our Homes" button to correctly navigate to /homes page after gallery merge
- June 29, 2025. Fixed "Learn More" button to properly scroll to Why Modular section on home page
- June 29, 2025. Added scroll-to-top button with smooth animations for better user navigation experience
- June 29, 2025. Implemented automatic scroll-to-top functionality when navigating between pages
- June 29, 2025. Removed floating testimonial card from About section per user request
- July 2, 2025. Updated footer copyright from "2023 ModularFuture" to "2025 KMBX West"
- July 4, 2025. Major visual redesign - Transformed website from sales-focused to buyer-focused visual showcase per Instructions.md plan
- July 4, 2025. Expanded home collection from 8 to 16 homes featuring traditional architectural styles (Colonial, Ranch, Farmhouse, Craftsman)
- July 4, 2025. Removed all pricing information from frontend display - kept data in backend for future use
- July 4, 2025. Added architectural style filtering system to replace size-based filtering for better visual navigation
- July 4, 2025. Updated hero section and page copy to emphasize design aesthetics over pricing and specifications
- July 4, 2025. Modified chatbot to focus on design styles and construction process rather than pricing discussions
- July 4, 2025. Completely rebuilt About page with new content focusing on KMBX WEST as project management service provider
- July 4, 2025. Added professional services sections highlighting 60+ years combined experience in construction, development, finance, legal, and sales
- July 4, 2025. Changed all "Schedule Tour" functionality to "Schedule Consultation" with consultation-focused content and messaging
- July 4, 2025. Completely removed all tour-related content and "Ready to start your journey" section per user request
- July 4, 2025. Deleted schedule-tour page and removed tour references from chatbot responses
- July 4, 2025. Simplified contact section to focus only on contact information without tour scheduling
- July 4, 2025. Restored consultation scheduling as separate section alongside contact form per user request
- July 4, 2025. Created dedicated consultation page (/consultation) completely separate from contact page
- July 4, 2025. Added "Consultation" to main navigation menu and updated all Schedule Consultation buttons to navigate to new page
- July 4, 2025. Removed all consultation scheduling functionality from contact page to maintain clear separation
- July 4, 2025. Restored Schedule Consultation button functionality throughout the website to navigate to dedicated consultation page
- July 4, 2025. Updated all Schedule Consultation buttons in About, FAQ, Testimonials, and Home Detail Modal to use Link navigation to /consultation
- July 4, 2025. Restructured navigation to make Consultation a subnavigation item under Contact with dropdown menu functionality
- July 4, 2025. Updated hero section content to replace "see our Homes come to life" with "Modular building offers a technological advantage to construction"
- July 4, 2025. Removed "watch virtual tours and learn about our construction process" description text
- July 4, 2025. Replaced YouTube video with static image display using provided Adobe Stock image of modern modular construction
- July 4, 2025. Added descriptive caption below image frame explaining modular construction site and building techniques
- July 4, 2025. Removed Modular vs Traditional comparison section and Process section with badges from home page for cleaner visual showcase
- July 4, 2025. Updated hero section buttons to "Explore Our Homes" (to /homes) and "Learn More" (to /about) after removing scrolling sections
- July 4, 2025. Added second image section showcasing modular design optimization with custom caption functionality
- July 4, 2025. Enhanced VideoSection component to support multiple images and custom captions for flexible content display
- July 4, 2025. Added side-by-side image layout featuring modular design optimization and kitchen interior design
- July 4, 2025. Separated descriptions for dual image display - each image now has its own individual caption beneath it
- July 4, 2025. Updated all instances of "KMBX West Homes" to "KMBX West" throughout the entire website and codebase
- July 4, 2025. Converted all buttons and interactive elements from earth-toned colors to consistent blue styling (bg-gradient-to-r from-blue-600 to-blue-700)
- July 4, 2025. Updated consultation page circular icons, contact form elements, home detail icons, blog elements, and all text colors to use blue theme
- July 4, 2025. Replaced earth-primary color references with blue-600/blue-700 gradients for unified visual brand identity
- July 4, 2025. Added official KMBX West circular logo to header navigation replacing text-based logo
- July 4, 2025. Updated all navigation menu hover states and active states to use blue color scheme for consistency
- July 4, 2025. Moved KMBX West logo from header navigation to hero section center, positioned above "Fast Builds." heading
- July 4, 2025. Restored text-based "KMBX West" branding in header navigation after logo relocation to hero section
- July 4, 2025. Updated hero section button styling to use blue gradient consistent with overall design theme
- July 4, 2025. Implemented comprehensive blue sky background theme across entire website for cohesive visual experience
- July 4, 2025. Enhanced main background from white to subtle blue sky tone (hsl(210, 50%, 94%)) for better brand consistency
- July 4, 2025. Applied consistent blue sky gradient background (from-blue-50 to-sky-50) across all website pages
- July 4, 2025. Updated navigation header with sky blue gradient background matching consultation page styling
- July 4, 2025. Replaced navigation text "KMBX West" with official logo for professional branding
- July 4, 2025. Made navigation header completely transparent for clean modern aesthetic
- July 4, 2025. Enhanced navigation text readability with darker colors, semibold font weight, and white text shadow for visibility
- July 4, 2025. Removed all container homes from gallery per Instructions.md plan to focus solely on modular homes with traditional architectural styles  
- July 4, 2025. Eliminated duplicate images throughout home collection to ensure unique visual representation for each home
- July 4, 2025. Cleaned home data from 16 homes to 12 unique modular homes following visual-first approach outlined in Instructions.md
- July 4, 2025. Updated filtering systems in gallery and home selector to remove container home options
- July 4, 2025. Removed container home references from contact form inquiry options
- July 8, 2025. Applied minimal spacing (py-2) consistently throughout all website sections for tight visual layout
- July 8, 2025. Updated About page typography to match consistent site-wide font sizes and formatting
- July 8, 2025. Changed hero button text from "Explore Our Homes" to "View Our Gallery" per user preference
- July 8, 2025. Updated navigation text colors to black/gray-900 with white text shadow for improved readability
- July 8, 2025. Implemented smart navigation that hides when scrolling down and reappears when scrolling up for better user experience
- July 14, 2025. Added clickable image enlargement functionality to gallery with modal popups and hover effects
- July 14, 2025. Enhanced gallery background with multi-layered gradients, floating decorative elements, and improved visual depth
- July 14, 2025. Converted all blue colors to brown/earth tones in footer for consistent branding
- July 14, 2025. Created comprehensive legal pages: Privacy Policy, Terms of Service, and Cookie Policy with professional design
- July 14, 2025. Implemented production-ready security features: Helmet.js, rate limiting, input validation, and sanitization
- July 14, 2025. Added security headers, trust proxy configuration, and comprehensive error handling
- July 14, 2025. Created production readiness documentation and security monitoring systems
- July 14, 2025. Website is now production-ready with full legal compliance and security implementation
- July 17, 2025. Updated portal credentials: username changed to "kmbxwest", password "portal2025", removed credential preview from login page
- July 17, 2025. Completely rebuilt gallery page to match professional grid layout reference design with clean 4-column responsive grid
- July 17, 2025. Removed all chat functionality including AI chatbot, smart chatbot, live chat widget, and OpenAI integration per user request
- July 17, 2025. Updated all phone numbers throughout website to 800 315 0242
- July 17, 2025. Redesigned footer to be elegant and minimal with clean layout, essential navigation, and consistent styling
- July 17, 2025. Enhanced gallery page with premium design - floating backgrounds, elegant cards, hover animations, and tempting visual effects
- July 17, 2025. Updated gallery page text colors from blue to brown/amber tones for consistent branding
- July 17, 2025. Revised all website content to reflect KMBX's role as project management team rather than home owners/builders
- July 17, 2025. Updated gallery page text colors from blue to brown/amber tones for consistent branding
```

## User Preferences

```
Preferred communication style: Simple, everyday language.
Company branding: KMBX West (shortened from KMBX West Homes per user request)
```
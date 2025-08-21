# The Laundromat Financial Group - Commercial Financing Application

## Overview
This application is a commercial financing consultation platform for The Laundromat Financial Group, which specializes in financing solutions for laundromat owners and related industries. It serves as a lead qualification system, connecting potential clients with Nicholas Kremers, an independent commercial financing consultant with extensive lending network partnerships.

The project's vision is to evolve into the "Amazon of B2B Equipment Marketplaces," offering a white-label ecosystem with free listings, trust-based escrow, and success-based revenue across various industries. It aims to become the dominant commercial laundry platform, leveraging authentic market data, AI-powered consultation, and a large Facebook group (65.1K members) for rapid distribution and scaling. The long-term ambition is to expand this white-label ecosystem to over 50 industries globally, projecting over $180M in annual revenue by Year 5.

Key capabilities include a qualification engine that routes leads to best-fit lending partners, comprehensive lead management, responsive design, and end-to-end type safety. The platform integrates authentic data, Nicholas Kremers' real marketing materials, and strategically partners with AAdvantage Laundry Systems.

## User Preferences
Preferred communication style: Simple, everyday language.

## System Architecture
The application is built with a full-stack TypeScript architecture.

**Technical Stack:**
- **Frontend**: React with Vite, TypeScript, Tailwind CSS, shadcn/ui components
- **Backend**: Express.js with TypeScript
- **Database**: PostgreSQL with Drizzle ORM (configured for Neon serverless)
- **State Management**: TanStack Query for server state management
- **Routing**: Wouter for client-side routing
- **Styling**: Tailwind CSS with a custom teal/turquoise theme

**Core Architectural Decisions:**
- **Modular Component Structure**: Utilizes modular React components based on the shadcn/ui design system.
- **Form Management**: Employs React Hook Form with Zod for robust form validation.
- **RESTful API**: Backend provides RESTful endpoints for lead and consultation requests.
- **Abstracted Storage Layer**: Designed with an abstracted storage interface to allow for multiple implementations, currently using in-memory storage for development and ready for PostgreSQL integration.
- **Data Flow**: Features distinct flows for Lead Qualification (business details validation, GoKapital requirement checks) and Consultation Requests.
- **UI/UX Decisions**: Incorporates a premium financial services aesthetic with a dark theme, professional branding, and a responsive, mobile-first approach. It uses real photography and transparent branding for authenticity.
- **Feature Specifications**: Includes a multi-tier lending platform strategy, lead and consultation request management, and a comprehensive ecosystem for professional services (e.g., Equipment Solutions, ATM Solutions).
- **Authentication System**: Implements a robust authentication system with session management and token handling for user access control and protected routes.
- **Token Economy**: Features a comprehensive token system with database schema, API endpoints, and frontend integration for managing user tokens, transactions, and pricing for services (e.g., equipment listings, location analysis).
- **SEO & Social Integration**: Built with platform-specific social media optimization, dual-domain SEO strategy, enterprise meta tags, and structured data.
- **AI Integration**: Strategic focus on AI-powered services like Digital Service Tech AI and an AI Consultant Network to provide scalable solutions.
- **Editing & Customization**: Centralized configuration files and documented workflows for easy customization of content, pricing, and branding, supporting white-label deployment.

## External Dependencies
- **@neondatabase/serverless**: PostgreSQL serverless adapter
- **drizzle-orm**: Type-safe ORM for PostgreSQL
- **@tanstack/react-query**: Server state management
- **@radix-ui**: Accessible UI primitives
- **react-hook-form**: Form state management
- **zod**: Runtime type validation
- **shadcn/ui**: UI component library built on Radix UI
- **tailwindcss**: Utility-first CSS framework
- **lucide-react**: Icon library
- **class-variance-authority**: Component variant utilities
- **vite**: Build tool and development server
- **typescript**: Language for type safety
- **drizzle-kit**: Database migration and schema management
- **GoKapital**: Used for lead qualification requirements.
- **Levr.ai, LendingClub, Lendflow, Fora Financial, Business Factors, ROK Financial, Advance Credit Funding, Eastern Funding**: Integrated lending network partners for financing solutions.
- **Google Places API**: For real-time laundromat location data.
- **US Census Bureau API**: For authentic demographic data.
- **Stripe**: For payment processing integration.
- **AAdvantage Laundry Systems**: Integrated for equipment solutions.
- **ATM Depot**: Integrated for ATM solutions.
```
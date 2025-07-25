# The Laundromat Financial Group - Commercial Financing Application

## Overview

This is a commercial financing consultation application for The Laundromat Financial Group, specializing in providing financing solutions for laundromat owners and related industries. The application serves as a lead qualification system that connects potential clients with Nicholas Kremers, a GoKapital certified broker partner.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

The application follows a full-stack TypeScript architecture with the following stack:

- **Frontend**: React with Vite, TypeScript, Tailwind CSS, and shadcn/ui components
- **Backend**: Express.js with TypeScript
- **Database**: PostgreSQL with Drizzle ORM (configured for Neon serverless)
- **State Management**: TanStack Query for server state management
- **Routing**: Wouter for client-side routing
- **Styling**: Tailwind CSS with custom teal/turquoise theme for brand consistency

## Key Components

### Frontend Architecture
- **Component Structure**: Modular React components using shadcn/ui design system
- **Form Management**: React Hook Form with Zod validation
- **State Management**: TanStack Query for API calls and caching
- **Styling**: Tailwind CSS with CSS variables for theming
- **Build Tool**: Vite with custom alias configuration

### Backend Architecture
- **Server Framework**: Express.js with TypeScript
- **API Structure**: RESTful endpoints for leads and consultation requests
- **Storage Layer**: Abstracted storage interface with in-memory implementation for development
- **Middleware**: Custom logging middleware for API request tracking
- **Development**: Vite integration for hot module replacement

### Data Layer
- **Database**: PostgreSQL with Neon serverless adapter
- **ORM**: Drizzle ORM with schema-first approach
- **Validation**: Zod schemas for runtime type checking
- **Migrations**: Drizzle Kit for database migrations

## Data Flow

1. **Lead Qualification Flow**:
   - User fills out qualification form with business details
   - Frontend validates input using Zod schemas
   - Data sent to `/api/leads` endpoint
   - Backend validates and creates lead record
   - Qualification logic runs against GoKapital requirements
   - Response includes lead data and qualification results

2. **Consultation Request Flow**:
   - User submits consultation request form
   - Data sent to `/api/consultation-requests` endpoint
   - Backend stores request and triggers notification flow

3. **Storage Pattern**:
   - Abstracted storage interface allows for multiple implementations
   - Current in-memory storage for development
   - Production ready for PostgreSQL integration via Drizzle

## External Dependencies

### Core Technologies
- **@neondatabase/serverless**: PostgreSQL serverless adapter
- **drizzle-orm**: Type-safe ORM with PostgreSQL support
- **@tanstack/react-query**: Server state management
- **@radix-ui**: Accessible UI primitives
- **react-hook-form**: Form state management
- **zod**: Runtime type validation

### UI Components
- **shadcn/ui**: Complete component library built on Radix UI
- **tailwindcss**: Utility-first CSS framework
- **lucide-react**: Icon library
- **class-variance-authority**: Component variant utilities

### Development Tools
- **vite**: Build tool and development server
- **typescript**: Type safety across the application
- **drizzle-kit**: Database migration and schema management

## Deployment Strategy

### Development Environment
- **Frontend**: Vite dev server with HMR
- **Backend**: tsx for TypeScript execution
- **Database**: Local PostgreSQL or Neon development database
- **Storage**: In-memory storage for rapid development

### Production Build
- **Frontend**: Vite build to static assets
- **Backend**: esbuild compilation to single ESM bundle
- **Database**: Neon PostgreSQL serverless
- **Deployment**: Node.js server serving static files and API

### Environment Configuration
- Database URL configured via `DATABASE_URL` environment variable
- Production/development mode switching via `NODE_ENV`
- Replit-specific plugins for development environment integration

### Key Features
- **Qualification Engine**: Implements GoKapital's exact lending requirements
- **Lead Management**: Complete CRUD operations for leads and consultation requests
- **Responsive Design**: Mobile-first approach with Tailwind breakpoints
- **Type Safety**: End-to-end TypeScript with shared schemas
- **Professional Branding**: Custom teal theme with actual transparent TLFG logo throughout
- **Authentic Data**: Uses only real Nicholas Kremers photo and marketing materials - no mock data
- **Equipment Partnership**: AAdvantage Laundry Systems integration with "Made in USA" messaging

### Strategic Focus: Best Route to Laundry Financing Market
- Multi-channel entry strategy prioritizing ROK Financial partnership (72% approval rate) + Eastern Funding direct relationship
- Target customer segments: 1) Existing laundromat owners (equipment), 2) Hotel/hospitality (installations), 3) Apartments (laundry rooms), 4) New investors (acquisitions)
- Revenue progression: Month 1-3 equipment financing ($75K-$150K deals), Month 4-6 business acquisitions ($200K-$500K), Month 7-12 commercial properties ($300K-$1M+)
- Competitive advantages: Technology platform + Arkansas operations + industry specialization + higher approval rates through specialized lender partnerships

### Recent Updates (January 25, 2025)
- Integrated transparent TLFG logo (`transparent logo tlfg_1753417899708.png`) in header navigation and footer
- Updated About section with authentic personal story including 2018 stroke experience
- Enhanced platform with premium Adobe Stock laundromat images throughout all sections
- Added professional background images to hero, about, process, and contact sections
- Diversified financing program visuals with unique premium images per loan type
- Created admin dashboard at `/admin` for viewing all form submissions
- Implemented console logging for immediate lead notification
- Added accurate loan calculator using real commercial lending formulas and July 2025 market rates
- Calculator includes credit score adjustments and authentic rate structures for all loan types
- Connected all buttons and navigation throughout front-end and back-end
- Positioned as comprehensive fintech platform with Eastern Funding as primary partner, leveraging their 27-year commercial laundry specialization with secondary ROK Financial network access
- Complete financing coverage: Eastern Funding direct lender partnership ($25K-$500K), leveraging industry-leading expertise + ROK Financial network backup ($10K-$5M) + government API integrations
- Technology stack: Existing React/TypeScript platform + multi-tier lending strategy (Levr.ai primary with 100% commission retention, alternative lending backup including MCA/factoring/ABL), Arkansas-based operations with automated tier routing and performance-based partnerships across 10+ funding sources
- Easy qualification requirements: 500+ credit score, 6 months business history, $75K-$120K annual revenue
- Broker partner program with embedded lending platform, dedicated account managers, and real-time performance analytics
- All sections now feature only real data with complete transparency and premium visuals

The application is designed to be easily deployable on platforms like Replit while maintaining production-ready architecture patterns and scalability considerations.
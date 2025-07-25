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

### Strategic Focus: Multi-Tier Lending Platform Strategy
- **Tier 1 Primary**: Levr.ai (100% retention, 50+ lenders), LendingClub (developer API), Lendflow (75+ lenders) - Best terms and highest commission rates
- **Tier 2 Alternative**: Fora Financial (MCA), Business Factors (ABL), ROK Financial (network) - Secondary options for different qualification profiles  
- **Tier 3 Specialized**: Advance Credit Funding (25% commission factoring), Eastern Funding (direct lender) - Niche solutions and legacy partnerships
- **Zero-Cost Entry Strategy**: No upfront fees across all partnerships - commission only paid when deals fund and close
- **Automated Routing Logic**: Smart qualification engine automatically routes leads to highest-commission, best-fit partners based on credit score, revenue, and business characteristics
- **Revenue Diversification**: Equipment financing (1.5%), business acquisitions (1-2%), factoring (25% of factor fee), asset-based lending (0.5-1% of facility)
- **Technology Advantage**: Full API integration capabilities with real-time decision engines and automated submission workflows

### Recent Updates (January 25, 2025)
- **Multi-Tier Lending Platform Implementation**: Complete overhaul from single-partner to automated multi-tier routing system
- **Database Schema Enhancement**: Added partner management, submission tracking, and commission monitoring tables
- **Advanced Qualification Engine**: Integrated Levr.ai (100% retention), LendingClub, Lendflow, Fora Financial, Business Factors, and Advance Credit Funding
- **Automated Partner Routing**: Tier 1 (premium banking), Tier 2 (alternative), Tier 3 (specialized) with intelligent lead routing based on qualification criteria
- **Zero-Cost Commission Model**: All partnerships structured with performance-based fees only after deals fund
- **Commission Tracking System**: Real-time monitoring of earnings across all partners with retention rate optimization
- **Comprehensive Admin Dashboard**: Multi-tab interface showing overview, partner status, lead management, revenue projections, and setup progress
- **Revenue Projection Engine**: Automated calculations for expected monthly earnings based on lead volume and partner commission rates  
- **Partnership Setup Guide**: Complete step-by-step implementation plan with direct links and timelines for all partner applications
- **API Integration Framework**: Prepared for Levr.ai, LendingClub, and Lendflow developer API connections
- **Enhanced Lead Qualification**: Added asset-based lending, merchant cash advance, and invoice factoring qualification paths
- **Professional Partner Categorization**: Clear tier structure with specific commission rates and qualification requirements for each funding source
- **Performance Analytics**: Built-in tracking for application volume, approval rates, funding speed, and commission earnings by partner
- **Setup Progress Monitoring**: Visual progress tracking for partnership completion status across all tiers

The application is designed to be easily deployable on platforms like Replit while maintaining production-ready architecture patterns and scalability considerations.
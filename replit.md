# YellowHats Commercial Painters Website

## Overview

YellowHats Commercial Painters is a professional website for South Africa's first commercial-only painting company. The application is built as a full-stack web application featuring a React frontend with TypeScript, an Express.js backend, and PostgreSQL database integration. The website showcases commercial painting services including office, warehouse, industrial, and retail painting with a focus on professional branding and lead generation through quote requests and newsletter subscriptions.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite as the build tool
- **Styling**: TailwindCSS with custom YellowHats brand colors and shadcn/ui component library
- **Routing**: Wouter for client-side routing with pages for services, about, projects, and contact
- **State Management**: TanStack Query for server state management and form handling with React Hook Form
- **UI Components**: Comprehensive set of accessible components from Radix UI primitives
- **Form Validation**: Zod schemas with React Hook Form integration for type-safe form validation

### Backend Architecture
- **Runtime**: Node.js with Express.js server framework
- **API Design**: RESTful API endpoints for quote requests and newsletter subscriptions
- **Validation**: Server-side validation using Zod schemas shared between frontend and backend
- **Error Handling**: Centralized error handling middleware with proper HTTP status codes
- **Development Tools**: Hot module replacement in development with Vite integration

### Data Storage Solutions
- **Database**: PostgreSQL with Drizzle ORM for type-safe database operations
- **Schema Management**: Drizzle Kit for database migrations and schema management
- **Connection**: Neon Database serverless PostgreSQL connection
- **Data Models**: User accounts, quote requests, and newsletter subscriptions with proper relationships
- **Fallback Storage**: In-memory storage implementation for development/testing purposes

### Authentication and Authorization
- **Session Management**: Prepared for session-based authentication with connect-pg-simple for PostgreSQL session storage
- **User Model**: Basic user schema with username/password fields ready for implementation
- **Security**: Form validation and sanitization to prevent common security vulnerabilities

## External Dependencies

### Database Services
- **Neon Database**: Serverless PostgreSQL hosting for production database
- **Drizzle ORM**: Type-safe database toolkit with PostgreSQL dialect configuration

### UI and Styling
- **TailwindCSS**: Utility-first CSS framework with custom color system
- **Radix UI**: Accessible component primitives for complex UI components
- **Font Awesome**: Icon library for professional iconography
- **Google Fonts**: Inter font family for consistent typography

### Development Tools
- **Vite**: Modern build tool with hot module replacement and optimized production builds
- **TypeScript**: Static type checking across the entire application
- **ESBuild**: Fast JavaScript bundler for production server builds
- **PostCSS**: CSS processing with Autoprefixer for cross-browser compatibility

### Runtime Dependencies
- **React Query**: Server state management and caching
- **React Hook Form**: Performant form library with validation
- **Wouter**: Lightweight client-side routing
- **Date-fns**: Date manipulation utilities
- **Class Variance Authority**: Type-safe variant management for components
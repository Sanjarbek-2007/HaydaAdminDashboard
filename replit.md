# replit.md

## Overview

This is a car fleet management system built with a full-stack architecture using Node.js/Express backend and React frontend. The application provides comprehensive management capabilities for cars, users, and service reports with role-based access control. It features a modern, responsive interface built with shadcn/ui components and includes real-time mapping functionality for vehicle tracking.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety
- **Routing**: Wouter for lightweight client-side routing  
- **State Management**: TanStack Query (React Query) for server state management and caching
- **UI Framework**: shadcn/ui components built on Radix UI primitives with Tailwind CSS for styling
- **Form Handling**: React Hook Form with Zod validation for type-safe form management
- **Internationalization**: react-i18next for multi-language support
- **Maps**: Leaflet with react-leaflet for interactive car location tracking

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules for modern JavaScript features
- **Authentication**: JWT-based authentication with bcrypt for password hashing
- **Session Management**: In-memory session storage with token-based approach
- **API Design**: RESTful API endpoints with role-based access control (admin, driver, customer roles)

### Data Storage Solutions
- **Database**: Configured for PostgreSQL using Drizzle ORM with Neon serverless database
- **Schema Management**: Drizzle Kit for database migrations and schema management
- **Validation**: Shared Zod schemas between frontend and backend for consistent data validation
- **Storage Layer**: Abstracted storage interface allowing for both in-memory (development) and PostgreSQL (production) implementations

### Authentication and Authorization
- **Authentication Method**: JWT tokens with configurable secret key
- **Password Security**: bcrypt hashing with salt rounds for secure password storage
- **Role-Based Access**: Three-tier role system (admin, driver, customer) with middleware-based authorization
- **Session Management**: Token-based sessions with expiration tracking and automatic cleanup

### Build and Development
- **Build Tool**: Vite for fast development and optimized production builds
- **Development**: Hot module replacement with custom error overlay integration
- **Production**: Optimized bundling with esbuild for server-side code
- **Asset Management**: Public asset serving with development/production environment handling

## External Dependencies

### Database Services
- **Neon Database**: Serverless PostgreSQL database with connection pooling
- **Drizzle ORM**: Type-safe database operations with automated migration support

### Authentication Services
- **JWT**: JSON Web Tokens for stateless authentication
- **bcrypt**: Industry-standard password hashing library

### UI and Styling
- **Radix UI**: Accessible component primitives for complex UI interactions
- **Tailwind CSS**: Utility-first CSS framework with custom design tokens
- **Lucide Icons**: Modern icon library for consistent visual elements

### Maps and Location
- **Leaflet**: Open-source mapping library for interactive maps
- **OpenStreetMap**: Map tile provider for geographical data visualization

### Development Tools
- **Replit Integration**: Custom development environment integration with runtime error handling
- **PostCSS**: CSS processing with Tailwind CSS integration
- **TypeScript**: Static type checking across the entire codebase

### Form and Validation
- **React Hook Form**: Performant form library with minimal re-renders
- **Zod**: TypeScript-first schema validation for runtime type checking
- **Hookform Resolvers**: Integration between React Hook Form and Zod validation

### Internationalization
- **react-i18next**: Internationalization framework with dynamic language switching
- **date-fns**: Date manipulation and formatting library with locale support
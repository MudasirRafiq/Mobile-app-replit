# MedHire - Healthcare Hiring Platform

## Overview

MedHire is a mobile-first healthcare job marketplace designed to connect healthcare professionals with medical facilities. The application features a modern, iOS-inspired interface optimized for the mobile experience (375px x 812px viewport), with a focus on simplicity and ease of use. The platform enables job seekers to browse healthcare positions, submit applications, and track their application status through an intuitive mobile interface.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Tooling**
- **React 18** with TypeScript for type-safe component development
- **Vite** as the build tool and development server, providing fast HMR and optimized production builds
- **TanStack Query (React Query)** for server state management, data fetching, and caching

**UI Component System**
- **Shadcn/ui** component library built on Radix UI primitives for accessible, customizable components
- **Tailwind CSS** for utility-first styling with a custom design system
- **Class Variance Authority (CVA)** for type-safe component variant management

**Design System**
- Mobile-first approach with fixed 375px width (iPhone standard)
- Custom color system using HSL with CSS variables for theme consistency
- Professional healthcare aesthetic with blue primary colors (#0d5ba6)
- Comprehensive spacing scale based on 4px increments (8px, 12px, 16px, 20px, 24px)
- Typography system using system fonts for optimal performance
- Component architecture follows mobile app patterns (top bar, bottom tabs, card-based layouts)

**State Management**
- Local component state using React hooks (useState, useEffect)
- Server state managed by TanStack Query with automatic caching and refetching
- Form state handled by React Hook Form with Zod validation

**Routing & Navigation**
- Single-page application with tab-based navigation (Home, Jobs, Applications, Profile)
- Client-side routing handled through state management rather than URL-based routing
- Wizard-style flows for multi-step processes (job applications)

### Backend Architecture

**Server Framework**
- **Express.js** REST API server
- TypeScript for type safety across the full stack
- HTTP server created with Node's `http` module for potential WebSocket support

**API Design**
- RESTful endpoints following resource-based naming conventions
- JSON request/response format
- Centralized error handling and request logging
- CRUD operations for Users, Jobs, and Applications

**Development vs Production**
- Development: Vite dev server with HMR middleware integration
- Production: Static file serving of pre-built client assets
- Build process uses esbuild for server bundling and Vite for client bundling

### Data Storage Solutions

**Database**
- **PostgreSQL** as the primary relational database
- **Drizzle ORM** for type-safe database queries and schema management
- Schema-first approach with TypeScript types generated from Drizzle schemas

**Data Models**
- **Users**: Authentication, profile information, skills, experience
- **Jobs**: Listings with title, company, location, type, salary, requirements
- **Applications**: User submissions linking users to jobs with status tracking

**Development Storage**
- In-memory storage implementation (`MemStorage`) for development/testing
- Seeded with sample data for immediate development capability
- Production implementation would use Drizzle with PostgreSQL connection

**Schema Validation**
- **Zod** schemas derived from Drizzle table definitions using `drizzle-zod`
- Runtime validation for API inputs
- Type inference for end-to-end type safety from database to frontend

### Authentication and Authorization

**Current Implementation**
- Simple user identification system (default user: "user-1")
- No authentication layer in current version
- Prepared schema for username/password authentication

**Prepared for Future Enhancement**
- Password field in user schema (ready for hashing implementation)
- Session management dependencies installed (express-session, connect-pg-simple)
- User profile update capabilities in place

### External Dependencies

**UI Component Libraries**
- **Radix UI**: Comprehensive collection of accessible, unstyled components
  - Accordion, Alert Dialog, Avatar, Checkbox, Dialog, Dropdown Menu, Popover, Select, Tabs, Toast, Tooltip, and more
  - Provides keyboard navigation, ARIA attributes, and focus management
- **Lucide React**: Icon library for consistent iconography throughout the application

**Form Handling**
- **React Hook Form**: Performance-optimized form state management
- **@hookform/resolvers**: Integration layer for Zod schema validation

**Data Fetching & Caching**
- **@tanstack/react-query**: Server state management with intelligent caching, background updates, and request deduplication

**Database & ORM**
- **pg**: PostgreSQL client for Node.js
- **drizzle-orm**: TypeScript ORM with SQL-like query builder
- **drizzle-kit**: Migration management and schema push utilities

**Styling & Utilities**
- **tailwindcss**: Utility-first CSS framework
- **clsx** & **tailwind-merge**: Conditional class name composition
- **class-variance-authority**: Type-safe component variants
- **date-fns**: Date manipulation and formatting

**Development Tools**
- **tsx**: TypeScript execution for development scripts
- **@replit/vite-plugin-runtime-error-modal**: Error overlay for development
- **@replit/vite-plugin-cartographer** & **@replit/vite-plugin-dev-banner**: Replit-specific development enhancements

**Build Process**
- Client bundled with Vite (React + TypeScript)
- Server bundled with esbuild to reduce cold start times
- Selective dependency bundling for optimized deployment
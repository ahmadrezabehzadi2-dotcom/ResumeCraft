# Resume Builder

## Overview

This is a professional resume builder application that allows users to create, edit, and export polished resumes. The application features a two-column workflow with a real-time preview, enabling users to see their resume as they build it. Built with React, TypeScript, and shadcn/ui components, the application emphasizes clean design and efficient content creation.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build Tools**
- **React 18** with TypeScript for type-safe component development
- **Vite** as the build tool and development server
- **Wouter** for lightweight client-side routing

**UI Component System**
- **shadcn/ui** component library built on Radix UI primitives
- **Tailwind CSS** for styling with custom design tokens
- Material Design principles with Notion-inspired aesthetics
- Support for light/dark themes with CSS variables

**State Management**
- **React Hook Form** with Zod resolvers for form validation
- **TanStack Query** (React Query) for server state management
- Local component state for UI interactions

**Form Architecture**
- Modular form components for different resume sections (Personal Info, Education, Work Experience, Skills, Projects)
- Real-time validation using Zod schemas
- Live preview system that reflects changes instantly

**PDF Export**
- **html2canvas** for capturing resume preview as image
- **jsPDF** for generating downloadable PDF files
- Custom resume template using IBM Plex Sans font for professional output

### Backend Architecture

**Server Framework**
- **Express.js** as the HTTP server
- TypeScript with ES modules
- Custom middleware for request logging and error handling

**Development & Production**
- Vite integration in development mode with HMR
- Static file serving in production
- Separate build process for client and server bundles

**Storage Interface**
- Abstract storage interface (`IStorage`) for CRUD operations
- In-memory storage implementation (`MemStorage`) as default
- Designed to be swapped with database implementations (e.g., Drizzle ORM with PostgreSQL)

**API Structure**
- RESTful API pattern with `/api` prefix
- Centralized route registration in `server/routes.ts`
- Type-safe request/response handling with shared schemas

### Data Schema & Validation

**Schema Definition**
- Zod schemas for runtime validation located in `shared/schema.ts`
- Type inference from Zod schemas for TypeScript types
- Shared between client and server for consistency

**Resume Data Structure**
- Personal Information (name, email, phone, location, social links)
- Education entries (degree, school, dates, GPA, description)
- Work Experience entries (title, company, dates, description, bullet points)
- Skills array (string list)
- Projects (title, tech stack, description, link)

**Drizzle ORM Integration**
- Configuration for PostgreSQL database
- Schema-to-database sync with migrations
- Environment-based database URL configuration

### Design System

**Color Palette**
- Light mode: Professional blues with near-white backgrounds
- Dark mode: Deep navy with elevated surfaces
- CSS custom properties for theme switching

**Typography**
- Inter font for UI components
- IBM Plex Sans for resume output
- Consistent type scale with Tailwind utilities

**Component Patterns**
- Card-based layouts for form sections
- Consistent spacing using Tailwind's spacing scale
- Responsive design with mobile breakpoint at 768px

### Build & Deployment

**Development Workflow**
- `npm run dev` - Runs development server with hot reload
- `npm run check` - TypeScript type checking
- `npm run db:push` - Drizzle schema push to database

**Production Build**
- Client build via Vite (outputs to `dist/public`)
- Server build via esbuild (outputs to `dist`)
- Combined start command runs production server

## External Dependencies

### UI & Styling
- **Radix UI** - Unstyled, accessible component primitives (@radix-ui/react-*)
- **Tailwind CSS** - Utility-first CSS framework
- **class-variance-authority** - Component variant management
- **clsx** & **tailwind-merge** - Conditional className utilities

### Forms & Validation
- **React Hook Form** - Form state management
- **Zod** - Schema validation
- **@hookform/resolvers** - Integration layer for validation

### Data Fetching
- **@tanstack/react-query** - Async state management and caching

### Database & ORM
- **Drizzle ORM** - TypeScript ORM
- **drizzle-zod** - Schema validation integration
- **@neondatabase/serverless** - Neon PostgreSQL driver
- **connect-pg-simple** - PostgreSQL session store

### PDF Generation
- **html2canvas** - HTML to canvas conversion
- **jsPDF** - PDF document generation

### Routing & Navigation
- **Wouter** - Lightweight routing library

### Development Tools
- **Vite** - Build tool and dev server
- **TypeScript** - Type safety
- **esbuild** - Fast JavaScript bundler for server
- **@replit/vite-plugin-*** - Replit-specific development plugins

### Utilities
- **date-fns** - Date manipulation library
- **nanoid** - Unique ID generation
- **cmdk** - Command palette component
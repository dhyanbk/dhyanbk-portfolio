# Overview

This is a modern portfolio website built for Dhyan BK, an AI & ML developer. The application showcases a professional portfolio with multiple sections including hero, about, skills, projects, and contact forms. It's built as a full-stack application with a React frontend and Express backend, featuring smooth animations, responsive design, and a contact form submission system.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
The frontend is built with **React** and **TypeScript**, using modern development practices:

- **Vite** as the build tool and development server for fast compilation and hot module replacement
- **Tailwind CSS** for utility-first styling with a custom design system
- **Framer Motion** for smooth animations and transitions throughout the portfolio
- **shadcn/ui** component library for consistent, accessible UI components
- **React Hook Form** with **Zod** validation for form handling
- **TanStack Query** for server state management and API interactions
- **Wouter** for lightweight client-side routing

The frontend follows a component-based architecture with clear separation of concerns:
- Components are organized in `/client/src/components/` with UI primitives in `/ui` subdirectory
- Custom hooks in `/hooks/` for reusable logic (typewriter effect, scroll spy, mobile detection)
- Pages in `/pages/` for route components
- Utility functions and configurations in `/lib/`

## Backend Architecture
The backend uses **Express.js** with **TypeScript** in an ES module setup:

- RESTful API endpoints for contact form submissions
- In-memory storage implementation with interfaces for easy database swapping
- Shared schema definitions between frontend and backend using **Drizzle ORM** and **Zod**
- Express middleware for request logging and error handling
- Development integration with Vite for seamless full-stack development

## Data Storage Solutions
The application is configured for **PostgreSQL** with **Drizzle ORM**:

- Database schema defined in `/shared/schema.ts` with proper TypeScript types
- **Neon Database** as the PostgreSQL provider (@neondatabase/serverless)
- Drizzle migrations in `/migrations` directory
- Currently implements in-memory storage as fallback with interface-based design for easy database integration

## Authentication and Authorization
Currently implements a basic user system with:
- User schema with username/password fields
- No authentication middleware implemented yet
- Contact form submissions are open (no authentication required)
- Designed to easily add session-based or JWT authentication later

## Development and Build Process
- **Development**: Concurrent frontend (Vite) and backend (tsx) servers
- **Production Build**: Frontend builds to `/dist/public`, backend bundles with esbuild
- **TypeScript**: Strict configuration with path aliases for clean imports
- **Linting**: ESLint with React-specific rules
- **Styling**: PostCSS with Tailwind CSS and Autoprefixer

## Design System and Styling
- Custom CSS variables for theming in dark mode palette
- Tailwind configuration with custom colors, radius, and chart variables
- Responsive design with mobile-first approach
- Custom animations and transitions using Framer Motion
- AOS (Animate On Scroll) library for scroll-triggered animations

# External Dependencies

## Database and ORM
- **@neondatabase/serverless** - PostgreSQL database provider
- **drizzle-orm** - Type-safe SQL ORM with PostgreSQL dialect
- **drizzle-zod** - Integration between Drizzle schemas and Zod validation

## Frontend Libraries
- **@tanstack/react-query** - Server state management and caching
- **framer-motion** - Animation library for React
- **react-intersection-observer** - Hook for detecting element visibility
- **date-fns** - Date utility library
- **clsx** and **tailwind-merge** - Utility for conditional CSS classes

## UI Components
- **@radix-ui** components - Comprehensive set of accessible UI primitives (accordion, dialog, dropdown, form controls, etc.)
- **lucide-react** - Icon library with consistent design
- **class-variance-authority** - Utility for creating variant-based component APIs

## Development Tools
- **@replit/vite-plugin-runtime-error-modal** - Enhanced error reporting in development
- **@replit/vite-plugin-cartographer** - Development tooling for Replit environment
- **tsx** - TypeScript execution engine for Node.js

## Form Handling and Validation
- **react-hook-form** - Performant form library with minimal re-renders
- **@hookform/resolvers** - Validation resolver integrations
- **zod** - TypeScript-first schema validation

## Build and Development
- **vite** - Fast build tool and development server
- **@vitejs/plugin-react** - React support for Vite
- **esbuild** - Fast JavaScript bundler for production backend
- **autoprefixer** - CSS vendor prefix automation

## Session and Storage
- **connect-pg-simple** - PostgreSQL session store for Express sessions (configured but not actively used)

## Animation and UI Enhancement
- **embla-carousel-react** - Carousel component for project showcases
- **cmdk** - Command palette component
- **AOS (Animate On Scroll)** - Scroll animation library loaded via CDN
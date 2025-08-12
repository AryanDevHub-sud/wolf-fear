# Overview

DETH is a dramatic presentation web application featuring the wolf of death theme and the iconic Puss in Boots Death scene. The application creates an immersive experience through a timed sequence of screens: a splash screen, image sequences with countdown timers, and an embedded YouTube video player. Built with a modern full-stack architecture using React, Express.js, and PostgreSQL.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React with TypeScript using Vite as the build tool
- **Routing**: Wouter for client-side routing (lightweight alternative to React Router)
- **State Management**: React hooks with local state management
- **Animations**: Framer Motion for smooth transitions and animations
- **UI Components**: Shadcn/ui component library with Radix UI primitives
- **Styling**: Tailwind CSS with custom theme variables for the dark/horror aesthetic
- **Data Fetching**: TanStack React Query for server state management

## Backend Architecture  
- **Runtime**: Node.js with Express.js web framework
- **Language**: TypeScript with ES modules
- **Development Server**: TSX for TypeScript execution in development
- **Build Process**: ESBuild for server bundling, Vite for client bundling
- **API Structure**: RESTful API with `/api` prefix routing
- **Middleware**: Custom logging middleware for request/response tracking
- **Storage Interface**: Abstract storage interface with in-memory implementation

## Database Layer
- **Database**: PostgreSQL configured via Drizzle ORM
- **Schema Management**: Drizzle Kit for migrations and schema management
- **Connection**: Neon Database serverless PostgreSQL connection
- **Type Safety**: Drizzle Zod integration for schema validation
- **Shared Schema**: Located in `/shared/schema.ts` for type consistency between client and server

## Development Environment
- **Development Stack**: Replit-optimized with cartographer plugin for enhanced development experience
- **Hot Reload**: Vite HMR for client, TSX watch mode for server
- **Error Handling**: Runtime error overlay for development debugging
- **Path Aliases**: Configured path mapping for cleaner imports (`@/`, `@shared/`, `@assets/`)

## Application Flow
The application implements a timed sequence presentation:
1. **Splash Screen**: 4-second dramatic intro with "I LOVE THE SMELL OF FEAR" message
2. **Image Sequence**: Two death-themed images with 3-second countdowns each
3. **Video Player**: Embedded YouTube video of the Puss in Boots Death scene
4. **Restart Capability**: Users can restart the entire sequence

## UI/UX Design Patterns
- **Theme**: Dark horror aesthetic with blood-red accents and dramatic typography
- **Custom CSS Properties**: CSS variables for consistent theming
- **Responsive Design**: Mobile-first approach with responsive breakpoints
- **Animation Strategy**: Framer Motion animations for screen transitions and visual effects
- **Component Architecture**: Modular component design with separation of concerns

# External Dependencies

## Core Framework Dependencies
- **@vitejs/plugin-react**: React integration for Vite
- **wouter**: Lightweight routing library for React
- **framer-motion**: Animation library for React components
- **@tanstack/react-query**: Server state management and data fetching

## Database & ORM
- **drizzle-orm**: TypeScript ORM for PostgreSQL
- **drizzle-kit**: Schema management and migration tool
- **@neondatabase/serverless**: Serverless PostgreSQL client
- **drizzle-zod**: Zod integration for schema validation

## UI Component Library
- **@radix-ui/***: Headless UI component primitives (accordion, dialog, dropdown, etc.)
- **class-variance-authority**: Utility for creating component variants
- **tailwindcss**: Utility-first CSS framework
- **clsx**: Conditional className utility
- **lucide-react**: Icon library

## Development Tools
- **@replit/vite-plugin-runtime-error-modal**: Enhanced error reporting for Replit
- **@replit/vite-plugin-cartographer**: Replit development environment integration
- **tsx**: TypeScript execution for Node.js
- **esbuild**: Fast JavaScript bundler for production builds

## Form and Validation
- **react-hook-form**: Form state management
- **@hookform/resolvers**: Validation resolvers for react-hook-form
- **zod**: TypeScript-first schema validation

## Utility Libraries
- **date-fns**: Date manipulation and formatting
- **nanoid**: Unique ID generation
- **cmdk**: Command palette component
- **embla-carousel-react**: Carousel component for React
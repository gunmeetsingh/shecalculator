# Overview

SheCalculator is a comprehensive women-focused calculator website featuring 25+ health, lifestyle, and finance calculators. Built as a modern fullstack application using React frontend with Express backend, the platform provides specialized calculators designed specifically for women's unique physiological needs and life stages. The application covers six main categories: Health & Fitness, Pregnancy & Fertility, Period & Cycle, Nutrition & Diet, Beauty & Body, and Finance.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **React 18 + TypeScript** - Modern component-based UI with type safety
- **Vite** - Fast build tool with hot module replacement for development
- **Tailwind CSS + shadcn/ui** - Utility-first CSS framework with pre-built component library
- **Wouter** - Lightweight client-side routing solution
- **React Query** - Server state management and data fetching
- **Dark/Light Theme Support** - Context-based theme switching with localStorage persistence

## Backend Architecture
- **Express.js** - RESTful API server with middleware support
- **TypeScript** - Type-safe server-side development
- **In-Memory Storage** - Basic user management with interface for future database integration
- **Development/Production Split** - Vite integration for development, static serving for production

## Data Management
- **Drizzle ORM** - Type-safe database toolkit configured for PostgreSQL
- **Local Calculations** - All health calculations performed client-side for privacy
- **No Personal Data Storage** - Calculator inputs are not persisted server-side
- **JSON Configuration** - Calculator definitions and categories stored in structured config files

## Component Architecture
- **Layout System** - Consistent header/footer with navigation
- **Calculator Framework** - Reusable form components and result displays
- **SEO Components** - Dynamic meta tag generation for each page
- **Responsive Design** - Mobile-first approach with desktop optimizations

## Key Design Patterns
- **Privacy by Design** - All sensitive calculations happen client-side
- **Component Composition** - Reusable UI components with consistent interfaces
- **Configuration-Driven** - Calculator definitions separated from implementation
- **Type Safety** - Comprehensive TypeScript coverage across frontend and backend
- **Progressive Enhancement** - Core functionality works without JavaScript

# External Dependencies

## Core Framework Dependencies
- **@tanstack/react-query** - Server state management and caching
- **wouter** - Lightweight React routing
- **@radix-ui/react-*** - Accessible UI component primitives
- **tailwindcss** - Utility-first CSS framework
- **drizzle-orm** - Type-safe database ORM
- **@neondatabase/serverless** - Serverless PostgreSQL driver

## Development Tools
- **vite** - Build tool and development server
- **typescript** - Type checking and compilation
- **tsx** - TypeScript execution for Node.js
- **esbuild** - Fast JavaScript bundler for production builds

## UI/UX Libraries
- **lucide-react** - Icon library for consistent iconography
- **class-variance-authority** - Utility for component variant styling
- **clsx + tailwind-merge** - Conditional class name utilities
- **date-fns** - Date manipulation and formatting

## Planned Integrations
- **Google Analytics** - User behavior tracking (configured but not implemented)
- **Google AdSense** - Advertisement monetization (placeholder components ready)
- **PostgreSQL Database** - Data persistence when needed (schema defined)
- **Email Services** - Contact form and newsletter functionality
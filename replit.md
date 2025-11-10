# JOAP Hardware Trading Supplier Management System

## Overview

This is a web-based supplier management system for JOAP Hardware Trading, a wholesale hardware supplier. The application provides functionality for user management, inventory tracking, and supplier information management. Built with a modern full-stack architecture, it emphasizes an append-only data model where entries are never edited or deleted—errors are corrected through reversing or adjusting entries.

The system supports role-based access (admin/employee) and includes features for user registration, authentication, inventory item management, and search functionality.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System:**
- React 18+ with TypeScript for type safety
- Vite as the build tool and development server
- Wouter for lightweight client-side routing
- React Query (@tanstack/react-query) for server state management and caching

**UI Component Library:**
- Shadcn/ui component system built on Radix UI primitives
- Material Design principles as the design foundation
- Tailwind CSS for styling with custom configuration
- Roboto font family from Google Fonts CDN
- Custom design tokens defined in CSS variables for theming

**Form Management:**
- React Hook Form for form state and validation
- Zod for runtime schema validation
- @hookform/resolvers for integrating Zod with React Hook Form

**Design System:**
- Follows Material Design guidelines optimized for data-intensive business applications
- Consistent spacing scale using Tailwind units (2, 4, 6, 8, 12, 16)
- Responsive layouts with mobile-first approach
- Typography scale from text-xs to text-3xl with defined font weights
- Form-focused layouts with max-width containers for readability

### Backend Architecture

**Runtime & Framework:**
- Node.js with Express.js for the HTTP server
- TypeScript for type safety across the entire stack
- ESM (ES Modules) as the module system

**Data Persistence:**
- MongoDB as the primary database (hosted on Railway)
- Mongoose ODM for schema definition and data modeling
- Append-only data model—no updates or deletes, only inserts

**Authentication & Security:**
- JWT (JSON Web Tokens) for stateless authentication
- bcryptjs for password hashing
- Hardcoded admin accounts for initial system access
- Session secret stored in environment variables

**API Design:**
- RESTful API endpoints under `/api` prefix
- JSON request/response format
- Request logging middleware for debugging
- Error handling with appropriate HTTP status codes

**Data Schemas:**
- **User Schema:** firstName, lastName, email, mobileNumber, username, password, access level, security question/answer
- **Inventory Item Schema:** itemName, itemID, itemPrice, itemQuantity, category, supplierID, supplierName, supplierContacts, reorderLevel, description
- **Supplier Schema:** supplierID, supplierName, supplierContacts

### External Dependencies

**Database:**
- MongoDB instance hosted on Railway
- Connection string: `mongodb://mongo:GetKJBcOBqYPbAeWgnqAiKJbdiKTaiwk@metro.proxy.rlwy.net:59892`
- Mongoose for ORM/ODM functionality

**UI Component Libraries:**
- Radix UI primitives for accessible, unstyled components (accordion, alert-dialog, avatar, checkbox, dialog, dropdown-menu, label, popover, radio-group, scroll-area, select, separator, slider, switch, tabs, toast, tooltip)
- cmdk for command palette functionality
- Lucide React for icons

**Build & Development Tools:**
- Vite plugins for Replit integration (@replit/vite-plugin-runtime-error-modal, @replit/vite-plugin-cartographer, @replit/vite-plugin-dev-banner)
- esbuild for production server bundling
- tsx for TypeScript execution in development

**Utilities:**
- class-variance-authority for component variant management
- clsx and tailwind-merge for conditional class names
- date-fns for date manipulation
- nanoid for unique ID generation
- zod for schema validation

**Note on Database Configuration:**
The application currently uses MongoDB but includes Drizzle Kit configuration files (`drizzle.config.ts`) that reference PostgreSQL. This suggests the system may be migrated to or support PostgreSQL in the future, though the current implementation exclusively uses MongoDB via Mongoose.
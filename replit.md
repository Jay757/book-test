# BookKeeper Inventory

## Overview

BookKeeper is a web-based bookstore inventory management system designed for bookstore owners and staff to efficiently manage books, track stock levels, manage suppliers, and generate inventory reports. The application follows a client-server architecture with a React frontend and Express backend, using PostgreSQL for data persistence.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight alternative to React Router)
- **State Management**: TanStack React Query for server state caching and synchronization
- **UI Components**: shadcn/ui component library built on Radix UI primitives
- **Styling**: Tailwind CSS v4 with custom theme configuration
- **Build Tool**: Vite for development and production builds

The frontend follows a pages-based structure under `client/src/pages/` with shared components in `client/src/components/`. Path aliases are configured (`@/` for client source, `@shared/` for shared code).

### Backend Architecture
- **Framework**: Express.js with TypeScript
- **Runtime**: Node.js with tsx for TypeScript execution
- **API Pattern**: RESTful JSON API with endpoints under `/api/`
- **Database ORM**: Drizzle ORM with PostgreSQL dialect
- **Schema Validation**: Zod with drizzle-zod for type-safe schema generation

The server handles both API routes and serves the static frontend in production. In development, Vite middleware provides hot module replacement.

### Data Storage
- **Database**: PostgreSQL (configured via `DATABASE_URL` environment variable)
- **Schema Location**: `shared/schema.ts` contains all table definitions
- **Migrations**: Drizzle Kit manages schema migrations in `/migrations`

Core entities:
- `books`: Book records with pricing, stock levels, format, and status tracking
- `suppliers`: Supplier contact information
- `stockLogs`: Audit trail for stock movements (Stock-In, Stock-Out, Adjustment)
- `users`: User authentication (Admin/Staff roles planned)

### Key Design Decisions
1. **Shared Schema**: Database schema and TypeScript types are shared between frontend and backend via `@shared/` path alias
2. **Insert Schema Generation**: Uses `drizzle-zod` to auto-generate Zod validation schemas from Drizzle table definitions
3. **Stock Status Automation**: Books automatically track status (In Stock, Low Stock, Out of Stock) based on quantity vs minimum stock threshold
4. **Unified Build**: Single build script compiles both client (Vite) and server (esbuild) for production deployment

## External Dependencies

### Database
- **PostgreSQL**: Primary data store, connection via `DATABASE_URL` environment variable
- **connect-pg-simple**: Session storage in PostgreSQL (available but not currently active)

### Third-Party Libraries
- **Radix UI**: Accessible, unstyled UI primitives for all interactive components
- **Recharts**: Data visualization for the Reports page
- **date-fns**: Date formatting and manipulation
- **class-variance-authority**: Utility for creating variant-based component styles

### Replit-Specific Integrations
- **@replit/vite-plugin-runtime-error-modal**: Development error overlay
- **@replit/vite-plugin-cartographer**: Development tooling (dev only)
- **vite-plugin-meta-images**: Auto-updates OpenGraph meta tags for deployment URLs
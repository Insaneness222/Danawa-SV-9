# Car Sales Radar Dashboard

## Overview

A Korean-language dashboard application that tracks and displays "rapidly rising" car models based on sales data from Danawa Auto. The application provides monthly sales comparisons for domestic and imported vehicles, calculating derived metrics like month-over-month changes, ranking shifts, and composite scores to identify trending models.

The core purpose is to surface actionable insights about which car models are gaining momentum in the Korean market, while respecting data source guidelines by displaying derived metrics rather than raw data and linking back to Danawa for original information.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight alternative to React Router)
- **State Management**: TanStack React Query for server state, React useState for local UI state
- **Styling**: Tailwind CSS with shadcn/ui component library (New York style)
- **Build Tool**: Vite with custom development plugins for Replit integration

The frontend follows a page-component architecture where the main Dashboard page composes smaller components (Header, FilterPanel, ModelGrid, SummaryStats, Footer). Components are organized by function with UI primitives from shadcn/ui in a dedicated `ui/` directory.

### Backend Architecture
- **Framework**: Express.js with TypeScript
- **HTTP Server**: Node.js native HTTP server wrapping Express
- **API Pattern**: RESTful endpoints under `/api/` prefix
- **Development**: Vite dev server middleware for HMR during development

API endpoints follow the pattern `/api/radar/:month/:nation` for fetching model data and summary statistics. The server handles both API requests and static file serving in production.

### Data Layer
- **ORM**: Drizzle ORM with PostgreSQL dialect
- **Schema Location**: `shared/schema.ts` (shared between client and server)
- **Validation**: Zod schemas with drizzle-zod integration
- **Current Storage**: In-memory storage implementation with sample data generation (database tables defined but storage uses mock data)

The data model centers around `RadarModel` (individual car model metrics) and `RadarSummary` (aggregated statistics). Nation type is constrained to "domestic" or "export" to match Danawa's data structure.

### Scoring Algorithm
Models are ranked by a composite score combining:
- Month-over-month absolute change (`momAbs`)
- Month-over-month percentage change (`momPct`)
- Rank change from previous month

Filters include minimum sales threshold and option to exclude new market entries.

## External Dependencies

### Third-Party Services
- **Danawa Auto**: External data source for Korean car sales statistics (https://auto.danawa.com). The application generates external links to Danawa pages for each model rather than storing/displaying raw data.

### Database
- **PostgreSQL**: Primary database (configured via `DATABASE_URL` environment variable)
- **Drizzle Kit**: Database migration tool (`db:push` script for schema sync)

### Key NPM Packages
- **UI Components**: Full Radix UI primitive suite (@radix-ui/react-*)
- **Data Fetching**: @tanstack/react-query
- **Date Handling**: date-fns
- **Form Validation**: react-hook-form with @hookform/resolvers and zod
- **Session Management**: connect-pg-simple, express-session

### Fonts
- Inter (via Google Fonts CDN) - Primary UI font
- DM Sans, Geist Mono, Fira Code - Additional typography options

## Netlify Deployment

The application is configured for deployment on Netlify with serverless functions.

### Configuration Files
- **netlify.toml**: Build and redirect configuration
- **netlify/functions/api.ts**: Express API wrapped as serverless function using `serverless-http`

### Deployment Steps
1. Connect your GitHub repository to Netlify
2. Netlify will auto-detect settings from `netlify.toml`:
   - Build command: `npx vite build`
   - Publish directory: `dist/public`
   - Functions directory: `netlify/functions`
3. API routes are automatically redirected from `/api/*` to `/.netlify/functions/api/*`

### Key Notes
- The API uses serverless functions which are stateless - data is generated fresh each request using seeded random for consistency
- No database required for Netlify deployment (sample data is generated dynamically)
- Environment variables can be set in Netlify dashboard if needed
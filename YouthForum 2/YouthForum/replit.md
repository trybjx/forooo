# Overview

This is an anonymous forum application styled after classic imageboards (4chan/2chan) but modernized for a younger audience. Users can browse different topic boards, create threads, and post replies—all without requiring registration or authentication. The application emphasizes anonymity, fast navigation, and high information density while maintaining a clean, accessible interface.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture

**Technology Stack:**
- React 18 with TypeScript for type-safe component development
- Vite as the build tool and development server
- Wouter for lightweight client-side routing (not React Router)
- TanStack Query (React Query) for server state management and caching
- Tailwind CSS for utility-first styling
- shadcn/ui component library built on Radix UI primitives

**Design System:**
- Custom theme system supporting light/dark modes via CSS variables
- Color palette inspired by classic imageboards with modern touches (neutral base with primary blue accents)
- Responsive layout with mobile-first approach
- Consistent spacing units (2, 4, 8, 12, 16) following the design guidelines
- Custom hover/active elevation classes for interactive elements

**Routing Structure:**
- `/` - Home page with board selection and feature highlights
- `/board/:code` - Board view showing thread list for a specific board
- `/board/:boardCode/thread/:threadId` - Individual thread view with replies

**State Management Philosophy:**
- Server state managed exclusively through TanStack Query
- No global client state (no Redux/Zustand)
- React Query handles caching, refetching, and optimistic updates
- Theme preference stored in localStorage

## Backend Architecture

**Technology Stack:**
- Express.js server with TypeScript
- Currently using in-memory storage via `MemStorage` class
- Drizzle ORM configured for PostgreSQL (via Neon serverless) but not yet actively used
- RESTful API design

**API Endpoints:**
- `GET /api/boards` - Fetch all available boards
- `GET /api/boards/:code/threads` - Fetch threads for a specific board with reply counts
- `POST /api/boards/:code/threads` - Create new thread in a board
- `GET /api/threads/:threadId` - Fetch single thread with all replies (implied by client usage)
- `POST /api/threads/:threadId/replies` - Create reply to a thread

**Data Models:**
- **Boards**: Organized discussion categories (code, name, description)
- **Threads**: Top-level posts that start discussions (title, content, optional image, timestamp)
- **Replies**: Responses to threads (content, optional image, timestamp)
- All entities use UUID primary keys
- Cascading deletes configured for replies when threads are deleted

**Validation:**
- Zod schemas derived from Drizzle table definitions using `drizzle-zod`
- Request body validation on POST endpoints
- Type safety enforced throughout with shared TypeScript types

## Storage Strategy

**Current Implementation:**
- In-memory storage using Map data structures
- Default boards pre-populated on initialization (gen, dep, mus, tec)
- Data does not persist across server restarts

**Planned Migration:**
- Drizzle ORM already configured with PostgreSQL schema
- Neon Serverless PostgreSQL as the database provider
- Migration files in `/migrations` directory
- Connection configured via `DATABASE_URL` environment variable
- The `IStorage` interface abstracts storage, allowing easy swap from memory to database

## Authentication & Authorization

**Anonymity First:**
- No user authentication system
- No user accounts or registration
- All posts attributed to "Anónimo" (Anonymous)
- No session management or cookies for user tracking
- Pure anonymous posting model following imageboard philosophy

## Build & Deployment

**Development:**
- Vite dev server with HMR for frontend
- tsx for running TypeScript server code directly
- Concurrent frontend/backend development via Vite middleware mode

**Production Build:**
- Vite builds React app to `dist/public`
- esbuild bundles server code to `dist/index.js`
- Static file serving for production frontend
- Environment-based configuration (NODE_ENV)

**Replit Integration:**
- Cartographer plugin for Replit integration (dev only)
- Dev banner plugin for Replit environment
- Runtime error overlay for development debugging

# External Dependencies

## UI Component Library
- **shadcn/ui**: Comprehensive component library built on Radix UI primitives
- **Radix UI**: Unstyled, accessible component primitives for React
- **Tailwind CSS**: Utility-first CSS framework for styling
- **class-variance-authority**: For managing component variants
- **Lucide React**: Icon library for consistent iconography

## Database & ORM
- **Neon Serverless**: PostgreSQL database provider configured but not yet actively used
- **Drizzle ORM**: Type-safe SQL ORM with migrations support
- **drizzle-zod**: Generates Zod validation schemas from Drizzle tables

## State Management & Data Fetching
- **TanStack Query**: Async state management with intelligent caching and background refetching
- No Redux, Zustand, or other global state libraries

## Development Tools
- **TypeScript**: Full type safety across frontend and backend
- **Vite**: Fast build tool and dev server
- **tsx**: TypeScript execution for server development
- **esbuild**: Production server bundling

## Additional Libraries
- **wouter**: Lightweight routing library (not React Router)
- **date-fns**: Date formatting and manipulation
- **react-hook-form**: Form state management (included but minimal usage)
- **nanoid**: Unique ID generation for sessions/tracking

## Notable Absences
- No authentication libraries (no Passport, Auth0, Clerk, etc.)
- No image upload service (prepared for but not implemented)
- No WebSocket/real-time features
- No email service
- No payment processing
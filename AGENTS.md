# AGENTS.md - 75 Hard Tracker

This document provides essential information for AI coding agents working on this project.

## Project Overview

**75 Hard Tracker** is a mobile-first web application for tracking the 75 Hard Challenge - a mental toughness program requiring users to complete 6 daily tasks for 75 consecutive days.

The application provides:
- Daily task tracking dashboard with progress visualization
- 75-day calendar/journey view showing completion history
- SQLite-backed data persistence
- Smooth animations and modern UI

## Technology Stack

- **Frontend**: React 19 + TypeScript 5.8
- **Build Tool**: Vite 6
- **Styling**: Tailwind CSS v4 with custom CSS
- **Backend**: Express.js 4
- **Database**: better-sqlite3
- **Animation**: Motion (Framer Motion successor)
- **Icons**: Lucide React
- **AI Integration**: Google GenAI SDK (for Gemini API)

## Project Structure

```
/
├── server.ts              # Express server with API routes + Vite middleware
├── index.html             # HTML entry point
├── src/
│   ├── main.tsx           # React application entry point
│   ├── App.tsx            # Main application component (single-file app)
│   ├── types.ts           # TypeScript interfaces (DayProgress, Task, TaskKey)
│   ├── constants.ts       # TASKS array defining the 6 daily tasks
│   └── index.css          # Global styles, Tailwind imports, custom classes
├── package.json           # Dependencies and npm scripts
├── tsconfig.json          # TypeScript configuration
├── vite.config.ts         # Vite configuration with React and Tailwind plugins
├── metadata.json          # App metadata (name, description, permissions)
├── .env.example           # Environment variable template
└── .gitignore             # Git ignore patterns
```

## Daily Tasks (The 75 Hard Rules)

The app tracks 6 daily tasks defined in `src/constants.ts`:

1. **workout1** - 45 minutes (indoor or outdoor)
2. **workout2** - 45 minutes (must be outdoor)
3. **diet** - Follow diet plan, no cheat meals
4. **water** - Drink 3.78 liters (1 gallon) of water
5. **reading** - Read 10 pages of non-fiction/self-growth book
6. **photo** - Take a daily progress photo

A day is marked as "completed" only when all 6 tasks are done.

## Development Commands

```bash
# Install dependencies
npm install

# Start development server (runs on http://localhost:3000)
# Note: HMR is disabled when DISABLE_HMR env var is set
npm run dev

# Build for production (outputs to dist/)
npm run build

# Preview production build locally
npm run preview

# Type-check without emitting
npm run lint

# Clean build artifacts
npm run clean
```

## Environment Configuration

Copy `.env.example` to `.env.local` and configure:

```bash
GEMINI_API_KEY="your-gemini-api-key"  # Required for Gemini AI API
APP_URL="your-app-url"                # Auto-injected in AI Studio
```

## API Endpoints

The Express server in `server.ts` provides these REST endpoints:

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/health` | Health check with DB status |
| GET | `/api/progress` | Get all progress records |
| GET | `/api/progress/today` | Get or create today's progress |
| POST | `/api/progress/:day` | Update specific day's progress |
| POST | `/api/reset` | Delete all progress (reset challenge) |

## Database Schema

SQLite database file: `75hard.db` (created at runtime)

```sql
CREATE TABLE IF NOT EXISTS progress (
  day INTEGER PRIMARY KEY,        -- Day number (1-75)
  date TEXT NOT NULL,              -- ISO date string
  workout1 INTEGER DEFAULT 0,      -- 0 or 1
  workout2 INTEGER DEFAULT 0,      -- 0 or 1
  diet INTEGER DEFAULT 0,          -- 0 or 1
  water REAL DEFAULT 0,            -- Liters consumed
  reading INTEGER DEFAULT 0,       -- 0 or 1
  photo INTEGER DEFAULT 0,         -- 0 or 1
  completed INTEGER DEFAULT 0      -- 1 if all tasks done
);
```

## Code Style Guidelines

- **Language**: TypeScript with strict mode enabled
- **Module System**: ES Modules (`"type": "module"` in package.json)
- **Imports**: Use `.tsx` extensions for TypeScript imports
- **Path Aliases**: `@/*` maps to project root
- **Styling**: Tailwind CSS utility classes with custom CSS in `index.css`
- **Components**: Single-file React components using hooks
- **Types**: Explicit interfaces in `types.ts`, avoid `any`

## Architecture Notes

### Frontend
- Single-page application with two views: `dashboard` and `calendar`
- State management via React hooks (useState, useEffect)
- View transitions using `AnimatePresence` from Motion
- Mobile-first responsive design (max-width: 448px container)
- Dark theme with zinc/emerald color palette

### Backend
- Express server integrates Vite middleware for development
- Serves both API routes and frontend assets from same server
- SQLite database initialized on server startup
- Error handling with try-catch blocks and JSON error responses

### Special Considerations
- **HMR Policy**: File watching is disabled when `DISABLE_HMR=true` to prevent flickering during agent edits. Do not modify this behavior.
- **Water Tracking**: Unlike other tasks (boolean), water is tracked as a float (liters) with +/- 0.5L buttons
- **Auto-day Creation**: The `/api/progress/today` endpoint automatically creates a new day record if none exists for today
- **Completion Logic**: A day is completed when all 6 tasks are done (water >= 3.78L)

## Testing

This project does not currently have an automated test suite. For manual testing:

1. Run `npm run dev` to start the development server
2. Access the app at http://localhost:3000
3. Use the reset button (requires confirmation) to clear test data

## Deployment

This app is designed to run in Google AI Studio environments:
- Port 3000 is used for the server
- Host is bound to `0.0.0.0` for containerized environments
- Environment variables are auto-injected by AI Studio at runtime

For other deployment targets, ensure:
- Node.js runtime is available
- `GEMINI_API_KEY` is set in environment
- Port 3000 is exposed

## License Header

When creating new source files, include the Apache 2.0 license header:

```typescript
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
```

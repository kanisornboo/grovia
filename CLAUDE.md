# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Expo Has Changed — Do Not Trust Training Data

Expo ships breaking changes every SDK release. Before writing code that touches Expo, EAS, or React Native APIs:

1. Check the `expo` version in `package.json` (currently SDK 58)
2. Fetch versioned docs: `https://docs.expo.dev/versions/v58.0.0/`
3. For anything else: `https://docs.expo.dev/llms.txt`

## Commands

```bash
npx expo install <package>  # Always use instead of npm/yarn add — resolves SDK-compatible versions
npx expo start              # Start dev server
npx expo lint               # Lint
npx tsc --noEmit            # Typecheck
npx expo-doctor             # Diagnose dependency/config issues
npx expo install --fix      # Fix incompatible package versions

npm run database:push       # Push Drizzle ORM migrations
npm run seed:grocery        # Seed grocery database
```

Run lint and typecheck before declaring any task done.

## Architecture

### Project Structure

- `src/app/` — Expo Router screens and API routes (file-based routing)
  - `(auth)/` — Authentication screens (sign-in, sign-up)
  - `(tabs)/` — Tab navigation screens (index=List, planner, insights)
  - `api/items/` — Backend API routes with `+api.ts` suffix
- `src/components/` — UI components organized by feature
- `src/hooks/` — Custom React hooks
- `src/lib/server/db/` — Drizzle ORM database layer (schema, actions, client)
- `src/store/` — Zustand state management

### Tech Stack

- **Expo 58** with React 19, React Native 0.88
- **Expo Router** for navigation and API routes
- **NativeWind 4** (Tailwind CSS) for styling
- **Zustand** for state management with optimistic updates
- **Drizzle ORM** with PostgreSQL (Neon serverless)
- **Clerk** for authentication

### Data Flow

1. **Store** (`useGroceryStore`) manages client state and API calls
2. **API Routes** (`/api/items/*`) handle CRUD operations
3. **Database Actions** (`db-actions.ts`) execute Drizzle queries against Neon

### Key Patterns

- **Optimistic UI updates**: Store updates state immediately on user actions (like `togglePurchased`), then syncs with server
- **Continuous Native Generation**: No `ios/` or `android/` directories to edit — configure native behavior in `app.json` and config plugins
- **Path aliases**: `@/*` → `./src/*`, `@/assets/*` → `./assets/*`

### Data Model

```typescript
GroceryItem {
  id: string;
  name: string;
  category: "Produce" | "Dairy" | "Bakery" | "Pantry" | "Snacks";
  quantity: number;        // minimum 1
  purchased: boolean;
  priority: "low" | "medium" | "high";
}
```

## Important Rules

- Keep non-route code (components, hooks, utils) outside `src/app/`
- Use `npx expo install` for all package installations
- After adding native code libraries, create a development build: `npx expo run:ios` or `npx expo run:android`
- Prefer Expo modules over third-party libraries when available

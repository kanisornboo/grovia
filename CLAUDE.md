# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this app is

Grovia is a **shared grocery list for one family**. Everyone signs in and works on the same list. It is not a multi-tenant product: there are no households or per-user lists.

**Current state: no family-only access.** Family access, live sync and "added by / bought by" were taken back out (PR #7, reverting #5) because they aren't meant to be in this stage yet. Sign-in only gates the screens; the API routes are open to anyone who can reach the server. The reverted implementation is in commit `78ea996` if it's needed as a reference later. Don't deploy this to production.

Planned next: family-only access, then an AI "meal → ingredients" helper (see `project-scope.md`).

## Expo Has Changed — Do Not Trust Training Data

Expo ships breaking changes every SDK release. Before writing code that touches Expo, EAS, or React Native APIs:

1. Check the `expo` version in `package.json` (currently SDK 58)
2. Fetch versioned docs: `https://docs.expo.dev/versions/v58.0.0/`
3. For anything else: `https://docs.expo.dev/llms.txt`

## Commands

```bash
npx expo install <package>  # Always use instead of npm/yarn add — resolves SDK-compatible versions
npx expo start -c           # Start dev server (-c clears NativeWind cache after theme/Tailwind changes)
npx expo lint               # Lint
npx tsc --noEmit            # Typecheck
npx expo-doctor             # Diagnose dependency/config issues
npx expo install --fix      # Fix incompatible package versions

npm run database:push       # Push Drizzle schema to the database (needed after schema changes)
npm run seed:grocery        # Seed sample grocery items (reads DATABASE_URL from .env)
```

Run lint and typecheck before declaring any task done. Known pre-existing failures to ignore: `example/`, `components/nativewindui/Picker.tsx`, and the `/(home)` route type error in `src/app/(auth)/sign-up.tsx`.

## Architecture

### Project Structure

- `src/app/` — Expo Router screens and API routes (file-based routing)
  - `(auth)/` — Welcome/sign-in (social only) and an unfinished email sign-up
  - `(tabs)/` — List (`index`), Planner, Insights; `_layout.tsx` redirects signed-out users to sign-in and loads items once signed in
  - `api/items/` — Backend API routes (`+api.ts`)
- `src/components/` — UI by feature (`ui/`, `auth/`, `list/`, `planner/`, `insights/`)
- `src/hooks/` — `useThemeColors` (raw colors + `brandPalette`), `useAuthSocialAuth`
- `src/lib/server/db/` — Drizzle schema, client, and query functions (`db-actions.ts`)
- `src/store/grocery-store.ts` — Zustand store; each action calls the API with plain `fetch`
- `docs/deployment.md` — EAS Hosting deploy, `origin`, family builds

### Tech Stack

- **Expo 58** with React 19, React Native 0.88 (New Architecture)
- **Expo Router** for navigation and API routes
- **NativeWind 4** (Tailwind CSS 3) for styling
- **Zustand** for state
- **Drizzle ORM** with PostgreSQL (Neon serverless)
- **Clerk**: `@clerk/expo` in the app (sign-in only; the server doesn't use Clerk)
- **Reanimated 4** for animation

### Data Flow

1. A screen calls a `useGroceryStore` action.
2. The store calls `/api/items/*` with plain `fetch` (no auth header).
3. The route calls a function in `db-actions.ts`. The only input check is `POST /api/items` rejecting missing fields (400).
4. Errors are `{ error }` with status 400, 404 or 500 and are stored in the store's `error` (shown on the Planner form only).

| Method | Route | Returns |
| --- | --- | --- |
| GET | `/api/items` | `{ items }`, newest `updated_at` first |
| POST | `/api/items` | `{ items, body }` (see Known issues) |
| PATCH | `/api/items/:id` | `{ item }`; body is `{ quantity }` **or** `{ purchased }` |
| DELETE | `/api/items/:id` | `{ id }` |
| POST | `/api/items/clear-purchased` | `{ items }` |

### Known issues

- `POST /api/items` returns `{ items, body }`, but `addItems` reads `payload.item`, so a newly added item doesn't show until the list reloads.
- `togglePurchased`, `removeItem` and `clearPurchased` update local state even when the request fails (no rollback).

### Key Patterns

- **Loading**: items load once when the tabs mount after sign-in; the List screen also has pull-to-refresh. There is no background sync, so other people's changes appear only after a refresh.
- **Text**: import `Text` from `@/components/ui/Text` (renders Poppins). `font-normal|medium|semibold|bold` map to Poppins font files in `tailwind.config.js` (`fontWeight` core plugin is disabled), so never set `fontWeight` inline.
- **Colors**: use Tailwind tokens from `global.css` (`primary` deep teal, `brand` bright teal, `highlight` lime, pastel category colors). For raw values (icons, gradients, shadows) use `useThemeColors()` / `brandPalette` and keep them in sync with `global.css`.
- **Surfaces**: `<Card>` for rounded cards with the soft shadow; `<AnimatedGlow>` for moving background glows (respects Reduce Motion).
- **Continuous Native Generation**: `ios/` and `android/` are generated and git-ignored. Configure native behavior in `app.json` and config plugins.
- **Path aliases**: `@/*` → `./src/*`, `@/assets/*` → `./assets/*`

### Data Model

```typescript
GroceryItem {
  id: string;
  name: string;
  category: "Produce" | "Dairy" | "Bakery" | "Pantry" | "Snacks";
  quantity: number;             // the UI keeps it between 1 and 99; the server doesn't check
  purchased: boolean;
  priority: "low" | "medium" | "high";
}
// DB also has updated_at (ms timestamp) for ordering.
```

### Environment variables

| Name | Where | Purpose |
| --- | --- | --- |
| `DATABASE_URL` | server | Neon connection string |
| `EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY` | app | Clerk publishable key (public) |

`.env` is git-ignored; `.env.example` documents the variables. In production they live in EAS environment variables and require `eas deploy --environment production`.

## Important Rules

- **Don't reintroduce family access, live sync or "added by / bought by"** unless the user asks: they were removed on purpose until that stage of the roadmap.
- **API routes are unauthenticated for now.** Don't add routes that expose anything beyond the grocery list, and don't deploy to production in this state.
- **Secrets stay server-side.** Never put secrets (including future AI provider keys) in `EXPO_PUBLIC_*` variables or app code; never commit `.env`.
- **Schema changes** go in `src/lib/server/db/schema.ts`, should be additive/nullable where possible, and need `npm run database:push` (tell the user; don't run it against their database unprompted).
- Production native builds need the API deployed and `origin` set on the `expo-router` plugin in `app.json` (see `docs/deployment.md`).
- Keep non-route code (components, hooks, utils) outside `src/app/`.
- Use `npx expo install` for all package installations.
- After adding native code libraries, create a development build: `npx expo run:ios` or `npx expo run:android`.
- Prefer Expo modules over third-party libraries when available.
- Keep user-facing docs (`README.md`, `project-scope.md`) in plain, friendly language.

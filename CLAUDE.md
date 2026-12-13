# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this app is

Grovia is a **shared grocery list for one family**. Everyone on the family list signs in and works on the same list. It is not a multi-tenant product: there are no households or per-user lists. Next on the roadmap is an AI "meal → ingredients" helper (see `project-scope.md`).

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
  - `(tabs)/` — List (`index`), Planner, Insights; `_layout.tsx` loads items, runs live sync, and shows `NotFamilyScreen` when access is denied
  - `api/items/` — Backend API routes (`+api.ts`)
- `src/components/` — UI by feature (`ui/`, `auth/`, `list/`, `planner/`, `insights/`)
- `src/hooks/` — `useThemeColors` (raw colors + `brandPalette`), `useLiveSync`, `useAuthSocialAuth`
- `src/lib/grocery-constants.ts` — Allowed categories/priorities, quantity and name limits (shared by app and API)
- `src/lib/server/auth.ts` — `authorizeFamilyMember()`: the family-only access check
- `src/lib/server/db/` — Drizzle schema, client, and query functions (`db-actions.ts`)
- `src/store/grocery-store.ts` — Zustand store and the authenticated `api()` fetch helper
- `docs/deployment.md` — EAS Hosting deploy, `origin`, family builds

### Tech Stack

- **Expo 58** with React 19, React Native 0.88 (New Architecture)
- **Expo Router** for navigation and API routes
- **NativeWind 4** (Tailwind CSS 3) for styling
- **Zustand** for state
- **Drizzle ORM** with PostgreSQL (Neon serverless)
- **Clerk**: `@clerk/expo` in the app, `@clerk/backend` in API routes
- **Reanimated 4** for animation

### Data Flow

1. A screen calls a `useGroceryStore` action.
2. The store's `api()` helper calls `/api/items/*` with `Authorization: Bearer <Clerk session token>` (from `getClerkInstance().session?.getToken()`).
3. The route calls `authorizeFamilyMember(request)`, validates input with `grocery-constants`, then calls a function in `db-actions.ts`.
4. The route returns `{ item }`, `{ items }` or `{ id }`; errors are `{ error, code? }` with a proper status (400/401/403/404/500).

### Family-only access

- `authorizeFamilyMember()` verifies the Clerk token, then requires a **verified** email listed in `FAMILY_EMAILS`. It returns `{ member }` (`userId`, `name`) or `{ response }` to return directly.
- It **fails closed**: missing `CLERK_SECRET_KEY` or `FAMILY_EMAILS` → 500 for every request.
- A 403 with `code: "not_family"` sets `accessDenied` in the store, which shows `NotFamilyScreen`.

### Key Patterns

- **Optimistic updates with rollback**: quantity, toggle, delete and clear update state first and restore the previous state if the request fails (the error shows on the List screen). Adding is *not* optimistic: the server creates the id and `addedBy`.
- **Live sync**: `useLiveSync` calls `loadItems({ silent: true })` every 15 s while the app is active and on returning to the foreground; List and Insights also refresh on focus (`useFocusEffect`). Silent loads are skipped while a mutation is in flight (`pendingMutations`).
- **Attribution**: the server sets `addedBy` on create and `purchasedBy` when marking bought (cleared when un-bought), using the member's first name.
- **Text**: import `Text` from `@/components/ui/Text` (renders Poppins). `font-normal|medium|semibold|bold` map to Poppins font files in `tailwind.config.js` (`fontWeight` core plugin is disabled), so never set `fontWeight` inline.
- **Colors**: use Tailwind tokens from `global.css` (`primary` deep teal, `brand` bright teal, `highlight` lime, pastel category colors). For raw values (icons, gradients, shadows) use `useThemeColors()` / `brandPalette` and keep them in sync with `global.css`.
- **Surfaces**: `<Card>` for rounded cards with the soft shadow; `<AnimatedGlow>` for moving background glows (respects Reduce Motion).
- **Continuous Native Generation**: `ios/` and `android/` are generated and git-ignored. Configure native behavior in `app.json` and config plugins.
- **Path aliases**: `@/*` → `./src/*`, `@/assets/*` → `./assets/*`

### Data Model

```typescript
GroceryItem {
  id: string;
  name: string;                 // 1–100 chars
  category: "Produce" | "Dairy" | "Bakery" | "Pantry" | "Snacks";
  quantity: number;             // integer 1–99
  purchased: boolean;
  priority: "low" | "medium" | "high";
  addedBy?: string | null;      // first name of who added it (column added_by)
  purchasedBy?: string | null;  // first name of who bought it (column purchased_by)
}
// DB also has updated_at (ms timestamp) for ordering.
```

### Environment variables

| Name | Where | Purpose |
| --- | --- | --- |
| `DATABASE_URL` | server | Neon connection string |
| `CLERK_SECRET_KEY` | server | Verify session tokens, look up users |
| `FAMILY_EMAILS` | server | Comma-separated allowed emails |
| `EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY` | app | Clerk publishable key (public) |

`.env` is git-ignored; `.env.example` documents the variables. In production they live in EAS environment variables and require `eas deploy --environment production`.

## Important Rules

- **Every new API route must call `authorizeFamilyMember(request)` first.** No unauthenticated data routes.
- **Secrets stay server-side.** Never put secrets (including future AI provider keys) in `EXPO_PUBLIC_*` variables or app code; never commit `.env`.
- **Validate API input** with `src/lib/grocery-constants.ts`; extend it rather than hardcoding values.
- **Schema changes** go in `src/lib/server/db/schema.ts`, should be additive/nullable where possible, and need `npm run database:push` (tell the user; don't run it against their database unprompted).
- Production native builds need the API deployed and `origin` set on the `expo-router` plugin in `app.json` (see `docs/deployment.md`).
- Keep non-route code (components, hooks, utils) outside `src/app/`.
- Use `npx expo install` for all package installations.
- After adding native code libraries, create a development build: `npx expo run:ios` or `npx expo run:android`.
- Prefer Expo modules over third-party libraries when available.
- Keep user-facing docs (`README.md`, `project-scope.md`) in plain, friendly language.

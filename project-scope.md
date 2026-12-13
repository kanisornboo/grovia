# Grovia — Project Scope

> A friendly guide for anyone joining the project: what Grovia is, what it does today, what it deliberately doesn't do, and where the rough edges are.

---

## What is Grovia?

Grovia is a **mobile grocery list app**. You sign in, add the things you need to buy, and tick them off as you shop. Along the way it shows how far through your list you are and which items are most urgent.

It's built with Expo (React Native), so one codebase runs on **iOS and Android**. The backend lives inside the same project, as Expo Router API routes talking to a Postgres database.

**In one sentence:** a calm, good-looking shopping list that helps you plan a trip and see your progress while you're in the store.

---

## Who is it for?

- **Shoppers** who want something nicer than a notes app: grouped by category, sorted by priority, with a clear sense of "how much is left".
- **Developers** learning or building on a modern Expo stack (Expo Router API routes, NativeWind, Zustand, Drizzle, Clerk).

---

## What's in scope (what the app does today)

### 1. Signing in
- Sign in with **Google, Apple or GitHub** (via Clerk).
- Signed-out users are always sent to the sign-in screen; signed-in users go straight to their list.
- Sign out from the Insights tab.

### 2. List tab: "My Grocery List"
- A banner showing **progress**: how many items are done, the completion %, and how many are left.
- **Category chips** (All, Produce, Dairy, Bakery, Pantry, Snacks) that filter the list.
- Each pending item shows its name, category, priority and quantity, with controls to:
  - change the quantity (`−` / `+`, from 1 to 99)
  - mark it as bought (✓)
  - delete it (🗑)
- A collapsible **Completed items** section where you can restore or clear bought items.
- **Pull to refresh** to reload from the server.

### 3. Planner tab: adding items
- A quick summary: pending items, urgent (high-priority) items, total units.
- A form to add an item: **name, quantity, category and priority** (low / medium / high).

### 4. Insights tab: stats at a glance
- Your profile, with a sign-out button.
- Totals: all items, pending, completed, completion rate.
- Breakdown **by category** and **by priority**.
- A button to clear all completed items at once.

### 5. Look and feel
- Light and dark mode (follows the phone's setting).
- A soft **mint / teal** theme: white rounded cards, black action buttons, teal highlights.
- **Poppins** font throughout.

---

## What's out of scope (for now)

These are things people might expect but that Grovia **does not** do today. They're not bugs, just not built yet:

- ❌ Multiple lists (e.g. "Weekly shop" vs "Party")
- ❌ Sharing a list with family or roommates on purpose (see *Known gaps*: the list is currently shared by accident)
- ❌ Prices, budgets or store locations
- ❌ Custom categories (the five categories are fixed)
- ❌ Offline mode (the app needs a connection to load and save)
- ❌ Push notifications or reminders
- ❌ Barcode scanning or product images
- ❌ Web as a supported target (the web build exists because API routes need it, but the UI is designed for phones)

---

## How it works (the big picture)

```
 ┌──────────────┐     ┌─────────────────────┐     ┌──────────────────┐     ┌──────────────┐
 │   Screens    │ ──▶ │  Zustand store      │ ──▶ │  API routes      │ ──▶ │  Neon        │
 │ (src/app)    │ ◀── │  useGroceryStore    │ ◀── │  /api/items/*    │ ◀── │  Postgres    │
 └──────────────┘     └─────────────────────┘     └──────────────────┘     └──────────────┘
   what you see        holds the list in memory     runs on the server      where items
                       and calls the API            (Drizzle ORM)           are saved
```

1. A screen calls an action on the store, like `togglePurchased(id)`.
2. The store calls the matching API route (`PATCH /api/items/:id`).
3. The API route uses Drizzle to update the database and sends back the result.
4. The store updates its list and the screens re-render.

Some actions (ticking an item, deleting) update the screen **immediately** without waiting for the server. That keeps the app feeling snappy.

### API routes

| Method | Route                          | What it does                          |
| ------ | ------------------------------ | ------------------------------------- |
| GET    | `/api/items`                   | Get every item (newest first)         |
| POST   | `/api/items`                   | Add an item                           |
| PATCH  | `/api/items/:id`               | Change quantity **or** bought status  |
| DELETE | `/api/items/:id`               | Delete an item                        |
| POST   | `/api/items/clear-purchased`   | Delete all bought items               |

---

## The data

There's one table, `grocery_items`:

| Field        | What it means                                      |
| ------------ | -------------------------------------------------- |
| `id`         | A unique ID (UUID)                                 |
| `name`       | What to buy, e.g. "Bananas"                        |
| `category`   | Produce, Dairy, Bakery, Pantry or Snacks           |
| `quantity`   | How many (always at least 1)                       |
| `purchased`  | `true` once it's been bought                       |
| `priority`   | low, medium or high                                |
| `updated_at` | When it last changed (used for sorting)            |

---

## Tech stack (and why)

| Tool                     | What it's used for                     | Why we picked it                                           |
| ------------------------ | -------------------------------------- | ---------------------------------------------------------- |
| **Expo SDK 58**          | The app framework                      | One codebase for iOS and Android, easy builds              |
| **Expo Router**          | Screens *and* API routes               | File-based routing; the backend lives in the same project   |
| **NativeWind 4**         | Styling (Tailwind classes)             | Fast to style, with theme colors in one place               |
| **Zustand**              | App state                              | Tiny and simple, no boilerplate                             |
| **Drizzle ORM**          | Database queries                       | Type-safe SQL that reads like SQL                           |
| **Neon (Postgres)**      | The database                           | Serverless Postgres, works well from API routes             |
| **Clerk**                | Sign-in                                | Social login without building auth ourselves                |
| **Reanimated**           | Small animations (priority pulse)      | Smooth, runs on the UI thread                               |
| **lucide / FontAwesome** | Icons                                  | Clean, consistent icon sets                                 |

---

## Where things live

```
src/
├── app/                  Screens and API routes (Expo Router)
│   ├── (auth)/           Sign-in and sign-up
│   ├── (tabs)/           List (index), Planner, Insights
│   └── api/items/        Backend routes
├── components/
│   ├── ui/               Shared building blocks: Card, Text, SectionHeader, gradients
│   ├── list/             List-tab pieces (item card, category chips, progress banner…)
│   ├── planner/          Planner-tab pieces
│   └── insights/         Insights-tab pieces
├── hooks/                useThemeColors, useAuthSocialAuth
├── lib/server/db/        Database schema, connection and queries
└── store/                useGroceryStore (Zustand)

global.css                Theme colors (light and dark) as CSS variables
tailwind.config.js        Maps those colors and Poppins weights to Tailwind classes
```

---

## Design system: the short version

- **Colors** live in `global.css` as CSS variables. Use Tailwind classes such as `bg-card`, `text-foreground`, `bg-brand` and `bg-primary`. Don't hardcode hex values.
  - `primary` = deep teal (main action buttons; pale mint in dark mode)
  - `brand` = bright teal (selected chips, progress, links)
  - `highlight` = pale lime (badges and "items left" pills)
  - `mint`, `sky`, `peach`, `lavender`, `yellow`, `pink` = pastel category and stat colors
- The signature **deep-teal gradient** (welcome screen, List banner, splash) lives in `brandPalette` in `src/hooks/useThemeColors.ts`.
- Where a class can't be used (icon colors, gradients, shadows), get the value from **`useThemeColors()`**. Keep it in step with `global.css`.
- **Backgrounds move.** Glows drift slowly via `<AnimatedGlow>`. They stay still when the phone's "Reduce Motion" setting is on.
- **Text:** import `Text` from `@/components/ui/Text`, **not** from `react-native`. That's what gives you the Poppins font. Set weight with `font-medium`, `font-semibold` or `font-bold`, never `fontWeight`.
- **Surfaces:** wrap content in `<Card>` for the rounded white card with a soft shadow.

---

## Getting started

1. **Install:** `npm install`
2. **Environment:** create a `.env` file with:
   - `DATABASE_URL`: your Neon Postgres connection string
   - `EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY`: your Clerk publishable key

   Ask a teammate for the values. **Never commit real secrets.**
3. **Database:** `npm run database:push` creates the table; `npm run seed:grocery` adds sample items.
4. **Run:** `npx expo start` (add `-c` after changing Tailwind or theme files).

Before opening a PR, run:

```bash
npx expo lint
npx tsc --noEmit
```

**Heads-up:** Expo changes a lot between SDK versions. Check the SDK 58 docs (https://docs.expo.dev/versions/v58.0.0/) rather than trusting older tutorials. Always add packages with `npx expo install`, not `npm install`.

---

## Known gaps and rough edges

An honest list, so nobody is surprised. These are good first tasks.

| # | What                                                                 | Why it matters                                                                   |
| - | -------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| 1 | **Items aren't tied to a user.** Everyone who signs in sees the same list, and the API doesn't check who's calling. | Biggest gap. Needs a `user_id` column and auth checks in the API routes. |
| 2 | **A new item doesn't appear until you refresh.** The API returns `items`, but the app reads `item`. | Confusing right after adding something. |
| 3 | **The screen can drift from the database.** Ticking or deleting updates the screen even if the server call fails, with no undo. | The list can show something the database doesn't have. |
| 4 | **Sign-up isn't finished.** The sign-up screen isn't linked from sign-in, "Create a Free Account" does nothing yet, and it redirects to a route that doesn't exist (`/(home)`). | Only social login works today. |
| 5 | **The API doesn't validate category or priority.** Any text is accepted. | Bad data could break the category and priority views. |
| 6 | **No automated tests.**                                              | Changes are checked by hand.                                                     |
| 7 | **Leftovers from earlier versions.** The package name is still `grocify`, the splash screen is the old blue, the README is Expo boilerplate, and `example/` and `components/nativewindui/` show lint/type errors. | Housekeeping. |

---

## Possible next steps

Roughly in order of value:

1. Per-user lists (fixes gap #1).
2. Fix the add-item response, and roll back the screen when a server call fails (gaps #2 and #3).
3. Finish email sign-up, or remove it.
4. Basic tests for the store and API routes.
5. Nice-to-haves: shared lists, editing an item's name or category, offline support.

---

*Questions? Start with `CLAUDE.md` for architecture notes, or ask in the team channel.*

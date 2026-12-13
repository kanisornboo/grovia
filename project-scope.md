# Grovia — Project Scope

> A friendly guide for anyone joining the project: what Grovia is, what it does today, what it deliberately doesn't do, and where the rough edges are.

---

## What is Grovia?

Grovia is a **shared grocery list for our family**. Everyone signs in, adds the things they need, and whoever is at the store ticks them off. Along the way it shows how far through the list you are and which items are most urgent.

It's built with Expo (React Native), so one codebase runs on **iOS and Android**. The backend lives inside the same project, as Expo Router API routes talking to a Postgres database.

**In one sentence:** one calm, good-looking shopping list the whole family shares, so nothing gets forgotten and nothing gets bought twice.

---

## Who is it for?

- **Our family first.** The app exists so we can stop juggling lists across group chats and sticky notes, and keep one list everyone can add to.
- **Shoppers** who want something nicer than a notes app: grouped by category, sorted by priority, with a clear sense of "how much is left".
- **Developers** learning or building on a modern Expo stack (Expo Router API routes, NativeWind, Zustand, Drizzle, Clerk).

---

## What's in scope (what the app does today)

### 1. Signing in
- Sign in with **Google, Apple or GitHub** (via Clerk).
- **Family only:** the server lets in only accounts whose *verified* email is listed in `FAMILY_EMAILS`. Anyone else sees a "This account isn't on the family list" screen with a button to switch accounts.
- Signed-out users are always sent to the sign-in screen; signed-in users go straight to the list.
- Sign out from the Insights tab.

### Shared and in sync
- Everyone in the family works on **one shared list**.
- The list refreshes quietly **every 15 seconds** while the app is open, **when the app comes back to the foreground**, and **when you switch to the List or Insights tab**.
- Each item shows **who added it**, and bought items show **who bought them**.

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
- ❌ Prices, budgets or store locations
- ❌ Custom categories (the five categories are fixed)
- ❌ Offline mode (the app needs a connection to load and save)
- ❌ Push notifications or reminders
- ❌ Barcode scanning or product images
- ❌ Web as a supported target (the web build exists because API routes need it, but the UI is designed for phones)
- ❌ Multiple families or households (Grovia is built for one family's list)

---

## Roadmap (coming soon)

- 🤖 **AI meal-to-ingredients.** Chat about what you want to eat ("tacos for 4 on Friday") and Grovia suggests an ingredient list with the category and quantity filled in. Review it, tweak it, and add it to the shared list. It will be a server-side API route behind the same family-only check (`authorizeFamilyMember`), with the AI key in server environment variables, never in an `EXPO_PUBLIC_` variable.
- ⚡ **Instant updates.** Push changes to everyone the moment they happen, instead of the 15-second refresh.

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
2. The store calls the matching API route (`PATCH /api/items/:id`), sending the signed-in user's **Clerk session token**.
3. The API route checks the token and that the user is on the family list (`src/lib/server/auth.ts`), validates the input, then uses Drizzle to update the database.
4. The store updates its list and the screens re-render.

Ticking, deleting and changing quantity update the screen **immediately**. If the server says no, the change is **rolled back** and a short message explains why. Adding waits for the server, because the server creates the item and records who added it.

### API routes

Every route needs `Authorization: Bearer <Clerk session token>` from a family member. Otherwise it returns `401` (not signed in) or `403` (not on the family list).

| Method | Route | What it does |
| --- | --- | --- |
| GET | `/api/items` | Get every item (newest first) |
| POST | `/api/items` | Add an item (records who added it) |
| PATCH | `/api/items/:id` | Change quantity **or** bought status (records who bought it) |
| DELETE | `/api/items/:id` | Delete an item |
| POST | `/api/items/clear-purchased` | Delete all bought items |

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
| `added_by`   | First name of the family member who added it       |
| `purchased_by` | First name of whoever bought it (empty until bought) |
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
2. **Environment:** copy `.env.example` to `.env` and fill in:
   - `DATABASE_URL`: your Neon Postgres connection string
   - `CLERK_SECRET_KEY`: your Clerk secret key (server only)
   - `FAMILY_EMAILS`: comma-separated emails allowed to use the list
   - `EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY`: your Clerk publishable key

   Ask a family member who maintains the app for the values. `.env` is ignored by git, so **never commit real secrets.**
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

| # | What | Why it matters |
| --- | --- | --- |
| 1 | **Deployment needs manual steps.** Someone has to deploy the API, set `origin` in `app.json`, and build for the family's phones. | Until then the app only runs in development. Step-by-step guide: [docs/deployment.md](docs/deployment.md). |
| 2 | **Sync isn't instant.** The list refreshes every 15 seconds while the app is open. | Changes from others can take a few seconds to appear. |
| 3 | **Sign-up isn't finished.** The email sign-up screen isn't linked from anywhere and redirects to a route that doesn't exist (`/(home)`). | Only social login works today. That's fine for the family, but the dead screen should be finished or removed. |
| 4 | **No automated tests.** | Changes are checked by hand. The store and API routes are the best first candidates. |
| 5 | **Leftovers from earlier versions.** The package name is still `grocify`, and `example/` and `components/nativewindui/` show lint/type errors. | Housekeeping. |

**Fixed recently:** family-only access with sign-in checks on every API route, background sync, "added by / bought by", new items appearing immediately, rollback when a change fails, and input validation for category, priority, quantity and name.

---

## Possible next steps

1. **Deploy for the family** by following [docs/deployment.md](docs/deployment.md) (gap #1).
2. **AI meal-to-ingredients** (see *Roadmap*).
3. **Tests** for the store and API routes (gap #4).
4. Finish or remove email sign-up (gap #3), and tidy the leftovers (gap #5).
5. Nice-to-haves: instant updates, editing an item's name or category, offline support.

---

*Questions? Start with `CLAUDE.md` for architecture notes, or ask in the team channel.*

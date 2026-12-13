# Grovia: project scope

> If you're new to the project, start here. It covers what Grovia is, what it does today, what it deliberately doesn't do, and where the rough edges are.

---

## What is Grovia?

Grovia is our family's shared grocery list. Everyone signs in, adds what they need, and whoever is at the shop ticks things off. Along the way it shows how much of the list is done and which items are most urgent.

It's built with Expo (React Native), so the same code runs on iOS and Android. The backend lives in the same project as Expo Router API routes, which talk to a Postgres database.

In one sentence: one list the whole family shares, so nothing gets forgotten and nothing gets bought twice.

---

## Who is it for?

- **Our family, first and foremost.** We wanted to stop juggling lists across group chats and sticky notes.
- **Whoever helps build it.** It's also a nice, small example of a modern Expo setup: Expo Router API routes, NativeWind, Zustand, Drizzle and Clerk.

It isn't meant to be a public product. There's one family and one list.

---

## What it does today

### 1. Signing in

- You sign in with Google, Apple or GitHub (through Clerk).
- Only family can get in. The server checks that your *verified* email is in the `FAMILY_EMAILS` setting. If it isn't, you see a "This account isn't on the family list" screen with a button to switch accounts.
- If you're signed out, you always land on the welcome screen. If you're signed in, you go straight to the list.
- You can sign out from the Insights tab.

### 2. One shared list that keeps itself up to date

- Everyone works on the same list.
- The app quietly checks for changes every 15 seconds while it's open, as soon as you come back to it, and whenever you open the List or Insights tab.
- Each item shows who added it, and once it's bought, who bought it.

### 3. The List tab

- A banner at the top shows progress: how many items are done, the percentage, and how many are left.
- Category chips (All, Produce, Dairy, Bakery, Pantry, Snacks) filter the list.
- Each item card lets you:
  - change the quantity (`−` / `+`, from 1 to 99)
  - mark it as bought (✓)
  - delete it (🗑)
- Bought items collapse into a *Completed* section, where you can restore them or clear them out.
- You can pull down to refresh.
- If a change fails to save, it's undone and a short message explains what happened.

### 4. The Planner tab

- A quick summary: how many items are pending, how many are urgent, and how many units in total.
- A form for adding an item: name, quantity, category and priority (low, medium or high).

### 5. The Insights tab

- Your profile, with a sign-out button.
- Totals: all items, pending, completed, and the completion rate.
- Breakdowns by category and by priority.
- A button to clear every completed item at once.

### 6. Look and feel

- Light and dark mode, following the phone's setting.
- A mint and deep-teal theme with white rounded cards. Main buttons are deep teal, with bright-teal highlights and lime badges.
- The Poppins font throughout.
- Background glows that drift slowly, and stay still if *Reduce Motion* is on.

---

## What it doesn't do (on purpose, for now)

People might expect these, but Grovia doesn't do them today. They're not bugs, just not built:

- Multiple lists (say, "Weekly shop" and "Party")
- More than one family or household
- Prices, budgets or store locations
- Custom categories (the five are fixed)
- Working offline (it needs a connection to load and save)
- Push notifications or reminders
- Barcode scanning or product photos
- Web as a proper target (a web build exists because the API needs it, but the screens are designed for phones)

---

## What's coming next

- **An AI helper for meals.** You describe what you want to cook, like "tacos for four on Friday", and it suggests the ingredients with categories and quantities filled in. You check the list, adjust it, and add it all at once. It'll be an API route behind the same family check (`authorizeFamilyMember`), with the AI key kept in the server's environment, never in an `EXPO_PUBLIC_` variable.
- **Instant updates,** so changes show up for everyone straight away instead of within 15 seconds.

---

## How it works (the big picture)

```text
 ┌──────────────┐     ┌─────────────────────┐     ┌──────────────────┐     ┌──────────────┐
 │   Screens    │ ──▶ │  Zustand store      │ ──▶ │  API routes      │ ──▶ │  Neon        │
 │ (src/app)    │ ◀── │  useGroceryStore    │ ◀── │  /api/items/*    │ ◀── │  Postgres    │
 └──────────────┘     └─────────────────────┘     └──────────────────┘     └──────────────┘
   what you see        holds the list and           checks you're family,   where items
                       calls the API                then uses Drizzle       are saved
```

1. A screen calls something on the store, for example `togglePurchased(id)`.
2. The store calls the matching API route (`PATCH /api/items/:id`) and sends along your Clerk sign-in token.
3. The route checks the token and that you're on the family list (`src/lib/server/auth.ts`). It checks the input makes sense, then updates the database with Drizzle.
4. The store updates the list and the screens redraw.

Ticking, deleting and changing quantities update the screen straight away, before the server answers, so the app feels quick. If the server says no, the change is undone. Adding an item waits for the server, because the server creates the item and records who added it.

### API routes

Every route needs `Authorization: Bearer <Clerk session token>` from a family member. Without one you get `401` (not signed in); with a non-family account you get `403` (not on the family list).

| Method | Route | What it does |
| --- | --- | --- |
| GET | `/api/items` | Get every item, newest first |
| POST | `/api/items` | Add an item (records who added it) |
| PATCH | `/api/items/:id` | Change the quantity **or** the bought status (records who bought it) |
| DELETE | `/api/items/:id` | Delete an item |
| POST | `/api/items/clear-purchased` | Delete all bought items |

---

## The data

There's one table, `grocery_items`:

| Field | What it means |
| --- | --- |
| `id` | A unique ID |
| `name` | What to buy, e.g. "Bananas" (up to 100 characters) |
| `category` | Produce, Dairy, Bakery, Pantry or Snacks |
| `quantity` | How many, from 1 to 99 |
| `purchased` | `true` once it's been bought |
| `priority` | low, medium or high |
| `added_by` | First name of whoever added it |
| `purchased_by` | First name of whoever bought it (empty until then) |
| `updated_at` | When it last changed (used for sorting) |

The allowed categories, priorities and limits live in `src/lib/grocery-constants.ts`, and both the app and the API use them.

---

## What it's built with (and why)

| Tool | What it's for | Why we picked it |
| --- | --- | --- |
| Expo SDK 58 | The app framework | One codebase for iOS and Android, with easy builds |
| Expo Router | Screens *and* API routes | File-based routing, and the backend lives in the same project |
| NativeWind 4 | Styling with Tailwind classes | Quick to style, with theme colors in one place |
| Zustand | App state | Small and simple |
| Drizzle ORM | Database queries | Type-safe, and it reads like SQL |
| Neon (Postgres) | The database | Serverless Postgres that works well from API routes |
| Clerk | Sign-in (`@clerk/expo` in the app, `@clerk/backend` on the server) | Social login without building auth ourselves |
| Reanimated | Animations (moving backgrounds, the floating cart, the priority pulse) | Smooth, because it runs on the UI thread |
| lucide / FontAwesome | Icons | Clean, consistent icon sets |

---

## Where things live

```text
src/
├── app/                      Screens and API routes (Expo Router)
│   ├── (auth)/               Welcome / sign-in, and an unfinished email sign-up
│   ├── (tabs)/               List (index), Planner, Insights
│   └── api/items/            The API for grocery items
├── components/
│   ├── ui/                   Shared pieces: Card, Text, SectionHeader, AnimatedGlow
│   ├── auth/                 Welcome cart illustration, "not on the family list" screen
│   ├── list/                 Item cards, category chips, progress banner
│   ├── planner/              The add-item form
│   └── insights/             Stats sections, profile
├── hooks/                    useThemeColors, useLiveSync, useAuthSocialAuth
├── lib/
│   ├── grocery-constants.ts  Allowed categories, priorities and limits
│   └── server/
│       ├── auth.ts           The family check (authorizeFamilyMember)
│       └── db/               Schema, connection and queries
└── store/                    useGroceryStore (Zustand)

global.css                    Theme colors for light and dark mode
tailwind.config.js            Color names and Poppins font weights
docs/deployment.md            How to get the app onto the family's phones
```

---

## Design, in short

- Colors live in `global.css`. Use the Tailwind names (`bg-card`, `text-foreground`, `bg-brand`, `bg-primary` and so on), never hex values.
  - `primary` is deep teal, for main buttons (pale mint in dark mode)
  - `brand` is bright teal, for selected chips, progress and links
  - `highlight` is pale lime, for badges and the "items left" pill
  - `mint`, `sky`, `peach`, `lavender`, `yellow` and `pink` are the pastel category and stat colors
- The deep-teal gradient (welcome screen, List banner, splash screen) is `brandPalette` in `src/hooks/useThemeColors.ts`.
- When a class won't work (icon colors, gradients, shadows), take the value from `useThemeColors()`, and keep it in step with `global.css`.
- Moving background glows come from `<AnimatedGlow>`.
- For text, import `Text` from `@/components/ui/Text`, not from `react-native`. That's what gives you Poppins. Set weight with `font-medium`, `font-semibold` or `font-bold`, never `fontWeight`.
- For cards, wrap content in `<Card>`.

---

## Getting started

1. Install: `npm install`
2. Copy `.env.example` to `.env` and fill in:
   - `DATABASE_URL`: the Neon connection string
   - `CLERK_SECRET_KEY`: the Clerk secret key (server only)
   - `FAMILY_EMAILS`: comma-separated emails of people allowed in
   - `EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY`: the Clerk publishable key

   Ask whoever looks after the app for the values. `.env` is ignored by git, so never commit real secrets.
3. Database: `npm run database:push` creates or updates the table (run it again after schema changes). `npm run seed:grocery` adds some sample items.
4. Run: `npx expo run:ios` (or `run:android`) the first time, then `npx expo start -c`.

Before opening a pull request, run:

```bash
npx expo lint
npx tsc --noEmit
```

One heads-up: Expo changes a lot between SDK versions. Check the [SDK 58 docs](https://docs.expo.dev/versions/v58.0.0/) rather than trusting older tutorials, and add packages with `npx expo install`, not `npm install`.

---

## Known gaps and rough edges

An honest list, so nobody is caught out. Most of these make good first tasks.

| # | What | Why it matters |
| --- | --- | --- |
| 1 | **Deploying takes manual steps.** Someone has to deploy the API, set `origin` in `app.json`, and build for the family's phones. | Until then it only runs in development. The steps are in [docs/deployment.md](docs/deployment.md). |
| 2 | **Sync isn't instant.** The list refreshes every 15 seconds while the app is open. | Changes from others can take a few seconds to show up. |
| 3 | **Email sign-up isn't finished.** The screen isn't linked from anywhere and sends you to a route that doesn't exist (`/(home)`). | Only social sign-in works. That's fine for the family, but the screen should be finished or removed. |
| 4 | **No automated tests.** | Everything is checked by hand. The store and API routes would be the best place to start. |
| 5 | **Leftovers from earlier versions.** The package name is still `grocify`, and `example/` and `components/nativewindui/` have lint and type errors. | Just housekeeping. |

**Recently fixed:** family-only access with checks on every API route, background sync, "added by / bought by", new items showing up straight away, undoing changes that fail to save, and checking names, quantities, categories and priorities on the server.

---

## What we'd do next

1. Deploy it for the family, following [docs/deployment.md](docs/deployment.md) (gap #1).
2. Build the AI meal helper (see *What's coming next*).
3. Add tests for the store and API routes (gap #4).
4. Finish or remove email sign-up (gap #3), and tidy up the leftovers (gap #5).
5. Nice-to-haves: instant updates, editing an item's name or category, offline support.

---

*Questions? `CLAUDE.md` has more technical notes. Otherwise, just ask whoever looks after the app.*

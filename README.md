<div align="center">

# 🛒 Grovia

**Plan your list. Shop with ease.**

A calm, good-looking grocery list app for iOS and Android, made so our family can share one shopping list. Add what you need by category and priority, tick items off as you shop, and see your progress at a glance.

Built with Expo SDK 58 · React Native 0.88 · Expo Router · NativeWind · Zustand · Drizzle + Neon · Clerk

</div>

---

## Why Grovia?

We built Grovia for **our own family**. Instead of shopping lists scattered across group chats and sticky notes, everyone adds what they need to **one shared list**. Whoever is at the store ticks things off, and everyone can see what's still left.

---

## Screenshots

<p align="center">
  <img src="docs/screenshots/welcome.png" alt="Welcome screen: deep-teal background, the headline 'Plan your list. Shop with ease.', an illustrated grocery cart and sign-in buttons for Google, Apple and GitHub" width="240" />
  <!-- Add the other screens once captured (see "Updating screenshots" below):
  <img src="docs/screenshots/list.png" alt="List screen" width="240" />
  <img src="docs/screenshots/planner.png" alt="Planner screen" width="240" />
  <img src="docs/screenshots/insights.png" alt="Insights screen" width="240" />
  -->
</p>

<p align="center"><sub>Welcome screen (iOS)</sub></p>

---

## Features

- **Family-only:** sign in with Google, Apple or GitHub (Clerk). Only accounts on the family list (`FAMILY_EMAILS`) can see or change the list; everyone else gets a friendly "not on the family list" screen.
- **Stays in sync:** the list refreshes every 15 seconds while the app is open, when you come back to it, and when you switch tabs, so you see what others added or bought.
- **Who added / who bought:** each item shows who added it, and bought items show who picked them up.
- **List:** a progress banner, category filter chips, and item cards with a quantity stepper, priority label and one-tap "bought" button. Bought items move into a collapsible *Completed* section.
- **Planner:** add items with a name, quantity, category (Produce, Dairy, Bakery, Pantry, Snacks) and priority (low / medium / high)
- **Insights:** totals, completion rate, and breakdowns by category and priority; clear all completed items at once
- **Design:** a mint and deep-teal theme with light and dark mode, the Poppins font, and softly animated backgrounds that stay still when *Reduce Motion* is on

For what's in and out of scope, plus known gaps, see **[project-scope.md](project-scope.md)**.

---

## Coming soon

- 🤖 **AI meal-to-ingredients:** just chat. Tell Grovia what you feel like eating ("tacos for 4 on Friday", "something healthy with salmon") and it suggests an ingredient list with the category and quantity filled in. Review it, tweak it, and add it to the family list in one tap. It runs on our server, behind the same family-only check, so the AI key never ships inside the app.
- ⚡ **Instant updates:** push changes to everyone the moment they happen, instead of refreshing every 15 seconds.

## Current limitations

Grovia is still a work in progress. Today:

- **Getting it onto family phones takes a few manual steps.** Deploy the API, set its address in `app.json`, and build. See **[docs/deployment.md](docs/deployment.md)**.
- **Sync isn't instant.** Changes from others show up within about 15 seconds.
- **There are no automated tests yet.**

The full list, with the reasons behind each, is in [project-scope.md](project-scope.md#known-gaps-and-rough-edges).

---

## Tech stack

| Area | Tool |
| --- | --- |
| App framework | [Expo SDK 58](https://docs.expo.dev/versions/v58.0.0/), React Native 0.88, React 19 |
| Navigation & API | [Expo Router](https://docs.expo.dev/router/introduction/) (screens and `+api.ts` routes) |
| Styling | [NativeWind 4](https://www.nativewind.dev/) (Tailwind CSS) |
| State | [Zustand](https://zustand.docs.pmnd.rs/) |
| Database | [Drizzle ORM](https://orm.drizzle.team/) + [Neon](https://neon.tech/) Postgres |
| Auth | [Clerk](https://clerk.com/) |
| Animation | [Reanimated](https://docs.swmansion.com/react-native-reanimated/) |

---

## Getting started

### 1. Prerequisites

- Node.js (LTS) and npm
- Xcode (for iOS) and/or Android Studio (for Android)
- A [Neon](https://neon.tech/) Postgres database
- A [Clerk](https://clerk.com/) application with the **Google, Apple and GitHub** social connections enabled

### 2. Install

```bash
npm install
```

> Add new packages with `npx expo install <package>` (not `npm install`), so you get versions that work with SDK 58.

### 3. Environment variables

Copy `.env.example` to `.env` and fill it in:

```bash
DATABASE_URL=postgresql://...            # Neon connection string (server only)
CLERK_SECRET_KEY=sk_...                  # Clerk secret key (server only): verifies sign-ins
FAMILY_EMAILS=mum@example.com,dad@...    # who's allowed to use the list (server only)
EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_... # Clerk publishable key (bundled into the app)
```

`.env` is ignored by git, so never commit real secrets. If `CLERK_SECRET_KEY` or `FAMILY_EMAILS` is missing, the API refuses every request. It fails closed on purpose.

### 4. Database

```bash
npm run database:push   # create/update the grocery_items table (Drizzle)
npm run seed:grocery    # optional: add 10 sample items
```

Run `database:push` again whenever the schema changes.

### 5. Run the app

Grovia uses native modules (Clerk native components, `expo-dev-client`), so run it as a **development build** rather than in Expo Go:

```bash
npx expo run:ios       # or: npx expo run:android
```

After the first build, start the dev server with:

```bash
npx expo start -c      # -c clears the style cache; use it after theme/Tailwind changes
```

### 6. Deploy for the family

Production builds need the API deployed and its address set in `app.json`. Follow **[docs/deployment.md](docs/deployment.md)**.

---

## Scripts

| Command                   | What it does                                  |
| ------------------------- | --------------------------------------------- |
| `npx expo start`          | Start the dev server                          |
| `npm run ios` / `android` | Build and run a development build             |
| `npm run lint`            | Lint with ESLint (`expo lint`)                |
| `npx tsc --noEmit`        | Type-check                                    |
| `npm run database:push`   | Push the Drizzle schema to the database       |
| `npm run seed:grocery`    | Seed sample grocery items                     |
| `npx expo-doctor`         | Diagnose dependency/config issues             |

Run **lint and type-check** before opening a pull request.

---

## Project structure

```text
src/
├── app/                  Screens and API routes (Expo Router)
│   ├── (auth)/           Welcome / sign-in and sign-up
│   ├── (tabs)/           List (index), Planner, Insights
│   └── api/items/        REST routes for grocery items
├── components/
│   ├── ui/               Card, Text, SectionHeader, AnimatedGlow, gradients
│   ├── auth/ list/ planner/ insights/   Screen-specific pieces
├── hooks/                useThemeColors, useAuthSocialAuth
├── lib/server/db/        Drizzle schema, client and queries
└── store/                useGroceryStore (Zustand)

global.css                Theme colors (light and dark) as CSS variables
tailwind.config.js        Color tokens and Poppins font weights
```

**How data flows:** screen → `useGroceryStore` (sends the Clerk session token) → `/api/items/*` (checks the caller is family) → Drizzle → Neon. See [project-scope.md](project-scope.md#how-it-works-the-big-picture) for the full picture and API table.

---

## Design system in 30 seconds

- **Colors:** use Tailwind tokens, not hex values.
  - `bg-primary` = deep teal (main actions)
  - `bg-brand` = bright teal (selection, progress)
  - `bg-highlight` = lime (badges)
  - `bg-card`, `text-foreground`, `text-muted-foreground` = surfaces and text
- **Text:** import `Text` from `@/components/ui/Text` (it renders Poppins). Set weight with `font-medium`, `font-semibold` or `font-bold`.
- **Surfaces:** wrap content in `<Card>` for the rounded white card with a soft shadow.
- **Raw values** (icon colors, gradients, shadows): use `useThemeColors()` / `brandPalette`.

---

## Updating screenshots

Screenshots live in `docs/screenshots/`. With the app running on an iOS simulator:

```bash
xcrun simctl status_bar booted override --time "9:41" --batteryState charged --batteryLevel 100
xcrun simctl io booted screenshot docs/screenshots/list.png
xcrun simctl status_bar booted clear
sips -Z 1100 docs/screenshots/list.png    # keep files small
```

Then uncomment the matching `<img>` line in the Screenshots section above. Avoid capturing personal details; the Insights tab shows the signed-in user's name and email.

---

## Further reading

- [project-scope.md](project-scope.md): scope, architecture, design system and known gaps
- [docs/deployment.md](docs/deployment.md): getting Grovia onto family phones
- [CLAUDE.md](CLAUDE.md): conventions for AI-assisted development
- [Expo SDK 58 docs](https://docs.expo.dev/versions/v58.0.0/): Expo changes between SDKs, so check the versioned docs

## License

See [LICENSE](LICENSE).

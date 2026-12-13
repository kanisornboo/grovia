<div align="center">

# 🛒 Grovia

**Plan your list. Shop with ease.**

Our family's shared grocery list, for iOS and Android.

</div>

---

## Why we made this

Our shopping lists used to live everywhere: a group chat, a note on someone's phone, the back of an envelope on the fridge. Someone would always come home without the milk, or with a second bag of rice we didn't need.

So we built Grovia. There's one list, and everyone in the family can add to it. Whoever happens to be at the shop ticks things off as they go, and the rest of us can see what's been bought and what's still missing.

It's a small app made for us, not a product. If you're reading this because you're helping out with it, welcome!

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

<p align="center"><sub>The welcome screen on iOS</sub></p>

---

## What it does

You sign in with Google, Apple or GitHub. Only people on the family list can get in. Anyone else gets a polite "this account isn't on the family list" screen.

Once you're in, there are three tabs:

- **List** is the shopping list itself. It shows how much of the list is done, lets you filter by category, and has a card for each item with its quantity and priority. Tap the tick when you've bought something and it moves down to *Completed*.
- **Planner** is where you add things: a name, how many, a category (Produce, Dairy, Bakery, Pantry or Snacks) and how urgent it is.
- **Insights** shows a few numbers about the list, like how many items are left and what's in each category. You can also clear out everything that's been bought.

A few details we cared about:

- Each item shows who added it, and once it's bought, who bought it.
- The list keeps itself up to date. It checks for changes every 15 seconds while the app is open, and again whenever you come back to it.
- If something fails to save (say the Wi-Fi drops mid-tap), the change is undone and you'll see a short message, so the list never lies to you.
- It has a light and dark mode, and the backgrounds move gently. If you've turned on *Reduce Motion* on your phone, they stay still.

---

## What's next

The big one is an **AI helper for meals**. Instead of typing items one by one, you'll just have a conversation with it. Tell it what you feel like eating, something like "tacos for four on Friday" or "a healthy dinner with salmon", and it will come up with the ingredient list for you, with categories and quantities filled in. You look over the list, change what you like, and add it all in one go. It'll run on our server behind the same family check, so the AI key never ends up inside the app.

After that, we'd like changes to show up for everyone instantly, rather than within 15 seconds.

## Things that aren't done yet

- Getting it onto everyone's phones still takes some manual setup. The steps are in [docs/deployment.md](docs/deployment.md).
- Sync isn't instant. Changes from others take up to about 15 seconds to appear.
- There are no automated tests yet.

The longer list, with a bit more detail, is in [project-scope.md](project-scope.md#known-gaps-and-rough-edges).

---

## How it's built

| Part | What we use |
| --- | --- |
| App | [Expo SDK 58](https://docs.expo.dev/versions/v58.0.0/), React Native 0.88, React 19 |
| Screens and API | [Expo Router](https://docs.expo.dev/router/introduction/) (the backend lives in the same project as `+api.ts` routes) |
| Styling | [NativeWind 4](https://www.nativewind.dev/) (Tailwind CSS) |
| State | [Zustand](https://zustand.docs.pmnd.rs/) |
| Database | [Drizzle ORM](https://orm.drizzle.team/) with [Neon](https://neon.tech/) Postgres |
| Sign-in | [Clerk](https://clerk.com/) (`@clerk/expo` in the app, `@clerk/backend` on the server) |
| Animation | [Reanimated](https://docs.swmansion.com/react-native-reanimated/) |

When you do something in the app, the screen asks the store (`useGroceryStore`), and the store calls an API route under `/api/items`. Each call carries your Clerk sign-in token. The route checks that you're on the family list, then reads or writes the database with Drizzle. [project-scope.md](project-scope.md#how-it-works-the-big-picture) has a diagram and the full list of routes.

---

## Running it yourself

### What you'll need

- Node.js (an LTS version) and npm
- Xcode for iOS, and/or Android Studio for Android
- A [Neon](https://neon.tech/) Postgres database
- A [Clerk](https://clerk.com/) app with Google, Apple and GitHub sign-in turned on

### Setup

1. Install the dependencies:

   ```bash
   npm install
   ```

   If you add packages later, use `npx expo install <package>` rather than `npm install`. It picks versions that work with SDK 58.

2. Copy `.env.example` to `.env` and fill it in:

   ```bash
   DATABASE_URL=postgresql://...            # Neon connection string (server only)
   CLERK_SECRET_KEY=sk_...                  # lets the server check sign-ins (server only)
   FAMILY_EMAILS=mum@example.com,dad@...    # who's allowed in (server only)
   EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_... # Clerk's public key, bundled into the app
   ```

   `.env` is ignored by git, so your secrets stay on your machine. If `CLERK_SECRET_KEY` or `FAMILY_EMAILS` is missing, the server turns every request away. That's on purpose: we'd rather it break loudly than let strangers in.

3. Set up the database:

   ```bash
   npm run database:push   # creates or updates the grocery_items table
   npm run seed:grocery    # optional: adds 10 sample items
   ```

   Run `database:push` again whenever the schema changes.

4. Build and run the app. Grovia uses some native modules (Clerk's native components and `expo-dev-client`), so it needs a development build. Expo Go won't work:

   ```bash
   npx expo run:ios       # or: npx expo run:android
   ```

   After the first build, you only need the dev server:

   ```bash
   npx expo start -c      # -c clears the style cache, handy after theme changes
   ```

### Putting it on the family's phones

A real install needs the API deployed somewhere and the app pointed at it. [docs/deployment.md](docs/deployment.md) walks through it step by step.

---

## Useful commands

| Command | What it does |
| --- | --- |
| `npx expo start` | Start the dev server |
| `npm run ios` / `npm run android` | Build and run a development build |
| `npm run lint` | Lint the code |
| `npx tsc --noEmit` | Check types |
| `npm run database:push` | Push the Drizzle schema to the database |
| `npm run seed:grocery` | Add sample items |
| `npx expo-doctor` | Look for dependency or config problems |

Please run the lint and type checks before opening a pull request.

---

## Finding your way around

```text
src/
├── app/                  Screens and API routes (Expo Router)
│   ├── (auth)/           Welcome / sign-in and sign-up
│   ├── (tabs)/           List (index), Planner, Insights
│   └── api/items/        The API for grocery items
├── components/
│   ├── ui/               Shared pieces: Card, Text, SectionHeader, AnimatedGlow
│   └── auth/ list/ planner/ insights/   Pieces for each screen
├── hooks/                useThemeColors, useLiveSync, useAuthSocialAuth
├── lib/
│   ├── grocery-constants.ts   Allowed categories and priorities
│   └── server/           Family check (auth.ts) and the database layer (db/)
└── store/                useGroceryStore (Zustand)

global.css                Theme colors for light and dark mode
tailwind.config.js        Color names and Poppins font weights
```

### A few house rules for the UI

- Use the color names (`bg-primary`, `bg-brand`, `bg-highlight`, `bg-card`, `text-foreground`, `text-muted-foreground`), not hex values.
- Import `Text` from `@/components/ui/Text`, not from `react-native`. That's what gives you the Poppins font. Set weight with `font-medium`, `font-semibold` or `font-bold`.
- Wrap content in `<Card>` for the rounded white card with the soft shadow.
- When you need a raw color value (for an icon or a gradient), get it from `useThemeColors()` or `brandPalette`.

---

## Updating screenshots

Screenshots live in `docs/screenshots/`. With the app open on an iOS simulator:

```bash
xcrun simctl status_bar booted override --time "9:41" --batteryState charged --batteryLevel 100
xcrun simctl io booted screenshot docs/screenshots/list.png
xcrun simctl status_bar booted clear
sips -Z 1100 docs/screenshots/list.png    # shrink it so the repo stays small
```

Then uncomment the matching `<img>` line in the Screenshots section. Watch out for personal details: the Insights tab shows the signed-in person's name and email.

---

## More reading

- [project-scope.md](project-scope.md): what's in and out of scope, how it works, and known gaps
- [docs/deployment.md](docs/deployment.md): getting Grovia onto the family's phones
- [CLAUDE.md](CLAUDE.md): notes for AI-assisted development
- [Expo SDK 58 docs](https://docs.expo.dev/versions/v58.0.0/): Expo changes a lot between versions, so check these rather than older tutorials

## License

See [LICENSE](LICENSE).

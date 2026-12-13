# Deploying Grovia for the family

> **Don't deploy yet.** The family check isn't in the app at the moment, so a deployed API would let anyone read and change the list. This guide is here for when it's back. Until then, run Grovia on your own computer only.

This guide gets Grovia off a developer's laptop and onto family phones. In development the app talks to the dev server automatically. A real install needs:

1. the **API deployed** somewhere the phones can reach (we use EAS Hosting)
2. the app told **where that API lives** (`origin` in `app.json`)
3. **builds** the family can install (internal distribution or TestFlight)

You'll need an [Expo account](https://expo.dev) and the EAS CLI (`npm install -g eas-cli`, then `eas login`).

---

## 0. One-time safety step

The database password used to be committed to this repository, so treat it as public:

- **Reset the database password in the Neon console**, and put the new connection string only in your local `.env` and in EAS (step 2).
- `.env` is now ignored by git. Copy `.env.example` to `.env` and fill it in.

## 1. Link the project to EAS

```bash
eas init            # creates the project on expo.dev and adds its projectId to app.json
```

## 2. Store the server secrets in EAS

The API routes need one server-only variable. Create it for the `production` environment, as **secret**, on expo.dev (Project → Environment variables) or with `eas env:create`:

| Name | Value |
| --- | --- |
| `DATABASE_URL` | Neon connection string (the **new** one) |

`EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY` is not secret. It's bundled into the app at build time, so add it as a plain variable too.

When the family check comes back, it will need more server secrets here (such as the Clerk secret key and the list of family emails). This guide will be updated then.

## 3. Deploy the API

```bash
npx expo export --platform web
eas deploy --prod --environment production
```

`--environment production` is required: without it the API routes won't receive the secrets from step 2. Environment variables are baked into each deployment, so **re-run both commands after changing any of them**.

Note the URL it prints, for example `https://grovia.expo.app`.

## 4. Point the app at the deployed API

In `app.json`, give the `expo-router` plugin an `origin`:

```json
"plugins": [
  ["expo-router", { "origin": "https://grovia.expo.app" }]
]
```

Use your real URL from step 3. In development this is ignored; the app keeps using the local dev server.

## 5. Update the database schema

Whenever the schema changes, push it to the database once:

```bash
npm run database:push
```

If your database still has the `added_by` and `purchased_by` columns from an earlier version, the app simply ignores them, and `database:push` will offer to drop them. Saying no is fine if you'd rather keep them for when "added by / bought by" comes back.

## 6. Build and share with the family

```bash
eas build --profile preview --platform ios       # and/or --platform android
```

- **iOS:** internal distribution needs each family iPhone registered first (`eas device:create`). For an easier long-term setup, use a `production` build with TestFlight: `eas build --profile production --platform ios`, then `eas submit -p ios`.
- **Android:** the `preview` build gives an installable link/APK you can send to the family.

---

## Checklist

- [ ] Neon password reset; new `DATABASE_URL` in `.env` and EAS
- [ ] The family check is back in the app (see the note at the top)
- [ ] `EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY` set in EAS (`production`)
- [ ] `npm run database:push` run
- [ ] API deployed with `--environment production`
- [ ] `origin` set in `app.json`
- [ ] Builds installed on family phones; each person signs in and sees the list

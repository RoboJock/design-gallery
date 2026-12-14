# Design gallery

A specimen index of front-end design styles. Each style has a name, a few visual traits, what to avoid, a live HTML/CSS example, and two prompts you can copy.

The gallery reads from `src/data/styles.ts`. It does not need a backend. Favorites are left out of this version so it can ship on Firebase Hosting alone.

This matches the table app: Next.js static export (`output: "export"`) and Firebase Hosting of the `out/` folder. No Cloud Functions. No phone sign-in. Spark plan only.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000

```bash
npm run build
```

The static site lands in `out/`.

## Deploy

Use a new Firebase project on the Spark plan. Do not deploy this site into the table project.

```bash
npm install -g firebase-tools
firebase login
firebase use --add
npm run build
firebase deploy --only hosting
```

When `firebase use --add` asks, create or pick a Spark project and say yes to hosting. Leave Functions and Firestore off.

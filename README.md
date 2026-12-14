# Design gallery

A specimen index of front-end design styles. Each style has a name, a few visual traits, what to avoid, a live HTML/CSS example, and two prompts you can copy.

The built-in styles live in `src/data/styles.ts`. Favorites and designs people publish are stored in Firebase. Sign-in is email and password. There is no phone sign-in.

This matches the table app: Next.js static export (`output: "export"`) and Firebase Hosting of the `out/` folder. No Cloud Functions. No phone sign-in. Spark plan only.

The Firebase project is `design-gallery-04fb`. The public site is [https://design-gallery-04fb.web.app](https://design-gallery-04fb.web.app).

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

The site deploys to `design-gallery-04fb`. Do not deploy it into the table project.

Copy `.env.example` to `.env.local` and fill in the web app config from `firebase apps:sdkconfig WEB`.

In the Firebase console, open Authentication and turn on the Email/Password provider. That switch is what allows accounts on the free plan.

```bash
npm install -g firebase-tools
firebase login
npm run build
firebase deploy --only hosting,firestore:rules
```

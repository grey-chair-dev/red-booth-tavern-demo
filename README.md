# The Red Booth (demo)

Demo restaurant website by Grey Chair Digital: menu, events, location, contact and an order page.

<p align="center"><img src="docs/screenshot.png" width="760" alt="Home page of The Red Booth (demo)"></p>

## Run it

You need Node.js 18 or newer.

```bash
git clone https://github.com/grey-chair-dev/red-booth-tavern-demo.git
cd red-booth-tavern-demo
npm install
npm run dev
```

Open <http://localhost:3000>.

`npm run build` writes the static site to `dist/`, and `npm run preview` serves that build.

## What is in it

Pages: home, menu, events, location, contact, order. Name, colors and contact details are in `site.ts`; menu and event data in `constants.tsx`.

Built with React, TypeScript and Vite.

## Before you publish

- **Forms do not send anything.** Submitting only updates the page. Connect them to a form service or a server first.
- Page addresses use `#/…` (hash routing).

# HNDFF.tkn

HNDFF.tkn extracts design tokens from a Figma file link and saves them as a CSS file. It's built for front-end developers whose designers never set up variables.

## How it works

1. Paste a Figma file link and your Figma personal access token.
2. The app reads the file directly from Figma, in your browser.
3. Review the extracted colors, type, spacing, radius, shadows and opacity, then export them as CSS variables.

Your token is used only in your browser to talk to Figma. It is never stored or sent anywhere else.

## Prerequisites

- Node.js 20.19+ or 22.12+ (required by Vite)
- A Figma personal access token with the `file_content:read` scope, created in Figma under **Settings → Security → Personal access tokens**. You paste it into the app when you use it; the project needs no config file.

## Getting started

Clone this repository, then install dependencies:

```bash
cd hndff-tkn
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local address it prints (usually `http://localhost:5173`).

## Scripts

| Command                | What it does                                    |
| ---------------------- | ----------------------------------------------- |
| `npm run dev`          | Starts the development server                   |
| `npm run build`        | Type-checks and builds the production site      |
| `npm test`             | Runs the test suite with Vitest (watch mode)    |
| `npm run format`       | Formats every file with Prettier                |
| `npm run format:check` | Reports formatting problems without fixing them |

## Project structure

```
src/
  core/   Pure TypeScript: parsing, naming and exporting tokens. No React, no browser APIs.
  app/    The React interface.
docs/
  spikes/ Notes from technical experiments.
```

The `core` folder never imports from `app`. This keeps the token logic testable and reusable outside the browser.

# India Blank React Project

A blank starter project built with **React 19**, **Vite 8** and **TypeScript 7**.

## Requirements

- Node.js `^20.19.0` or `>=22.12.0` (see `.nvmrc`)
- npm 10+

## Getting started

```bash
npm install
npm run dev
```

The app runs at <http://localhost:5173>.

## Scripts

| Script                 | What it does                                   |
| ---------------------- | ---------------------------------------------- |
| `npm run dev`          | Start the dev server with hot reload           |
| `npm run build`        | Type-check, then build for production (`dist`) |
| `npm run preview`      | Serve the production build locally             |
| `npm run lint`         | Lint with oxlint                               |
| `npm run lint:fix`     | Lint and auto-fix what can be fixed            |
| `npm run format`       | Format all files with Prettier                 |
| `npm run format:check` | Check formatting without changing files        |
| `npm run typecheck`    | Run the TypeScript compiler                    |
| `npm test`             | Run the tests once                             |
| `npm run test:watch`   | Run the tests in watch mode                    |

## Tooling

| Tool                                                  | Purpose                                           |
| ----------------------------------------------------- | ------------------------------------------------- |
| [Vite](https://vite.dev) + `@vitejs/plugin-react`     | Dev server, bundling, Fast Refresh                |
| [TypeScript](https://www.typescriptlang.org) (strict) | Type checking                                     |
| [oxlint](https://oxc.rs/docs/guide/usage/linter)      | Linting (React, hooks, TypeScript, imports, a11y) |
| [Prettier](https://prettier.io)                       | Code formatting                                   |
| [Vitest](https://vitest.dev) + Testing Library        | Unit and component tests, using `happy-dom`       |

oxlint is used instead of ESLint because the official Vite React template now ships with it, and
`typescript-eslint` does not yet support TypeScript 7.

## Project structure

```
├─ public/              Static files served as-is (favicon, robots.txt, ...)
├─ src/
│  ├─ app/              Root component; add app-wide providers and routing here
│  ├─ assets/           Images, fonts and other files imported from code
│  ├─ components/       Shared, reusable UI components
│  ├─ features/         Feature modules, each with its own components, hooks and api
│  ├─ hooks/            Shared custom hooks
│  ├─ lib/              Utilities, API clients and helpers
│  ├─ pages/            Page-level components (one per route)
│  ├─ styles/           Global styles
│  ├─ test/             Test setup
│  ├─ types/            Shared TypeScript types
│  ├─ main.tsx          Entry point
│  └─ vite-env.d.ts     Types for import.meta.env
├─ .env.example         Documents the environment variables
├─ .oxlintrc.json       Linter config
├─ .prettierrc.json     Formatter config
├─ index.html           HTML entry
├─ tsconfig*.json       TypeScript configs (app and Node/tooling)
└─ vite.config.ts       Vite and Vitest config
```

Tests sit next to the file they test (`HomePage.tsx` and `HomePage.test.tsx`).

## Path alias

`@/` points to `src/`:

```ts
import HomePage from '@/pages/HomePage'
```

The alias is defined once, in `tsconfig.app.json`. Vite reads it from there (`resolve.tsconfigPaths`).

## Environment variables

Copy `.env.example` to `.env.local` and fill in the values. Only variables prefixed with `VITE_`
reach client code, through `import.meta.env`. Don't put secrets in them: they end up in the browser
bundle.

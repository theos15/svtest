# Team Directory

A barebones scaffold for building with **Astro**, **React**, **TypeScript**,
**Tailwind CSS**, **[nanostores](https://github.com/nanostores/nanostores)**
(shared state), and
**[@nanostores/query](https://github.com/nanostores/query)** (data fetching).

Use it as a sandbox to try things out.

## Getting started

```bash
npm install
npm run dev
```

Then open http://localhost:4321.

## Scripts

| Command           | Description                              |
| ----------------- | ---------------------------------------- |
| `npm run dev`     | Start the dev server                     |
| `npm run build`   | Build the production site to `./dist`    |
| `npm run preview` | Preview the production build locally     |

## Layout

```
src/
├── components/         React islands (.tsx)
│   └── Users.tsx         searchable user directory island
├── components/ui/      reusable UI primitives
│   ├── Button.tsx
│   ├── Card.tsx
│   ├── Input.tsx
│   ├── EmptyState.tsx
│   ├── ErrorState.tsx
│   ├── LoadingState.tsx
│   ├── Skeleton.tsx
│   ├── Badge.tsx
│   └── Avatar.tsx
├── layouts/            Astro layouts
├── pages/              Astro routes (index.astro)
├── stores/             nanostores
│   └── users.ts        @nanostores/query fetcher
└── styles/             global.css (Tailwind entry)
```

## How it fits together

- **Astro pages** render static HTML and mount React components as
  [islands](https://docs.astro.build/en/concepts/islands/) with a `client:*`
  directive (e.g. `<Users client:load />`).
- **@nanostores/query** wraps fetching with caching and deduplication.
  `Users` reads a fetcher store; point it at your own API in
  `src/stores/users.ts`.
- The `@/*` path alias maps to `src/*` (see `tsconfig.json`).

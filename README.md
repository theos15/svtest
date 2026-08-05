# svtest

A compact Astro + React qualification workflow demo built with **TypeScript**,
**Tailwind CSS**, **nanostores**, **framer-motion**, **lucide-react**, and **zod**.

Use it as a sandbox for capturing sales qualification details and sharing state
inside a React island.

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

## Project structure

```
src/
├── components/
│   ├── qualification/
│   │   └── QualificationPage.tsx
│   └── ui/
│       ├── Badge.tsx
│       ├── Button.tsx
│       └── Input.tsx
├── layouts/
│   └── BaseLayout.astro
├── pages/
│   └── index.astro
├── qualification/
│   ├── components/
│   │   ├── ConfirmationDialog.tsx
│   │   ├── LinkedPeopleList.tsx
│   │   ├── RadioCard.tsx
│   │   └── SectionCard.tsx
│   ├── selectors.ts
│   ├── stores/
│   │   └── qualificationStore.ts
│   ├── types.ts
│   └── validation.ts
└── styles/
    └── global.css
```

## What it does

- `src/pages/index.astro` renders the qualification flow inside `BaseLayout`.
- `src/components/qualification/QualificationPage.tsx` is the main React island.
- `src/qualification/stores/qualificationStore.ts` holds app state and persists it
  to `localStorage` under the key `qualification-crm`.
- `src/qualification/types.ts`, `src/qualification/selectors.ts`, and
  `src/qualification/validation.ts` keep form state, derived logic, and rules
  separate from UI.
- UI primitives are provided from `src/components/ui`.

## Notes

- State is autosaved locally on every change.
- The workflow captures contact details, seller type, capacity, linked people,
  and qualification outcome.
- This repo does not use `@nanostores/query`, `react-hook-form`, or
  the old `Users`/`Counter` scaffolding.

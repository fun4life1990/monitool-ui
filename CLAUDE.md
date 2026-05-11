# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Frontend SPA for **monitool** — admin panel for automated monitoring of domain availability. Backend is a separate Laravel 12 project; this app consumes its REST API at `VITE_API_URL` (default `http://localhost:8080/api`). Planned feature areas: auth (register / login / logout), domain CRUD, per-domain check settings (interval, timeout, HTTP GET/HEAD method), automated check history with response code / response time / errors.

## Stack

Vue 3 (Composition API, `<script setup>`) · Vuetify 4 · Vite 8 · TypeScript · Vue Router 5 · Pinia 3 · Axios · ESLint (`eslint-config-vuetify`) + Prettier.

## Common commands

Always run with Node 22 (see `.nvmrc`): `nvm use` before anything else.

| Command | Purpose |
|---|---|
| `npm run dev` | Vite dev server on `http://localhost:3000` (port pinned in `vite.config.mts`) |
| `npm run build` | Runs `type-check` and `build-only` in parallel (`npm-run-all2`) |
| `npm run build-only` | `vite build` without type check |
| `npm run type-check` | `vue-tsc --build --force` |
| `npm run lint` / `npm run lint:fix` | ESLint over the project |
| `npm run preview` | Preview built bundle |

There is no test runner configured yet. If you add tests, set up Vitest (Vite-native) rather than Jest.

## Environment

- `.env.example` is the source of truth for required env vars. Copy to `.env` for local dev.
- Only variables prefixed `VITE_` are exposed to client code via `import.meta.env`. Types are declared in `env.d.ts` — add new vars to **both** `.env.example` and `ImportMetaEnv`.
- Never read `process.env` in app code (the Vite config maps `process.env` to `{}` for compatibility but it is not a real env at runtime).

## Architecture

### Plugin registration

`src/main.ts` calls `registerPlugins(app)` from `src/plugins/index.ts`, which wires up **Vuetify → Pinia → Vue Router** in that order. When adding a new app-wide plugin (i18n, error reporter, etc.) register it inside `registerPlugins`, not in `main.ts` — keep `main.ts` minimal.

### Path alias

`@` → `src/` (configured in `vite.config.mts` and `tsconfig.app.json`). Always import via `@/...` rather than relative paths that escape the current directory (`../../`).

### API client

`src/plugins/axios.ts` exports a single shared `api` instance with `baseURL: import.meta.env.VITE_API_URL` and `withCredentials: true`. All HTTP must go through this instance — do **not** import `axios` directly in feature code. Add interceptors (auth header, 401 handling, error normalization) on this instance, in this file.

### Routing

`src/router/index.ts` uses manual route registration with `createWebHistory`. Add new top-level pages as files under `src/pages/` and register them explicitly in the `routes` array. Use route-level code splitting (`component: () => import('@/pages/Foo.vue')`) for non-critical pages.

### State (Pinia)

One store per domain concept in `src/stores/` (auth, domains, checks, ...). Prefer the **setup-store** form (`defineStore('name', () => { ... })`) for new stores — it composes better with the Composition API and TypeScript than the options form used in the scaffold's `app.ts` template.

### Vuetify

- Vuetify components are **auto-imported** by `vite-plugin-vuetify` (see `vite.config.mts`). Don't add manual imports of `VBtn`, `VCard`, etc.
- Theme config lives in `src/plugins/vuetify.ts`. Default theme is `'system'` — when changing colors, prefer extending the theme object there rather than ad-hoc styles in components.
- SCSS variable overrides go in `src/styles/settings.scss` (referenced by the Vuetify plugin's `configFile`).
- Icons: Material Design Icons (`@mdi/font`) — use `<v-icon icon="mdi-..." />`.

### Components vs pages

- `src/pages/` — route-targeted views. One file per route.
- `src/components/` — reusable building blocks. No router or store access at top level; pass data in via props and emit events out.
- Layouts (app shell, auth shell) belong in `src/components/` or a dedicated `src/layouts/` directory and are composed inside page templates or via nested routes.

## Conventions

- **Composition API only.** Use `<script setup lang="ts">` for every component. Don't introduce Options API components.
- **TypeScript everywhere.** No `.js` source files in `src/`. Type props with `defineProps<{...}>()` and emits with `defineEmits<{...}>()` generic forms, not the runtime object form.
- **Async data**: keep `axios` calls inside Pinia store actions or composables (`src/composables/`), not directly in component setup blocks — components should consume reactive state.
- **Vuetify-first UI.** Reach for a Vuetify component before writing custom markup. Use the `v-*` layout primitives (`v-container`, `v-row`, `v-col`) for layout and Vuetify's spacing utilities (`ma-*`, `pa-*`) before adding custom CSS.
- **Lint config** is `eslint-config-vuetify` + `eslint-config-prettier` (Prettier disables stylistic ESLint rules — formatting is owned by Prettier via `.prettierrc.json`). Don't add competing style rules.

## Known scaffold quirks

- `package.json` lists `vue-router@^5.0.3` and `vuetify@^4.0.2`. These are the actual installed major versions for this scaffold (Vuetify 4, Vue Router 5 for Vue 3) — they are not typos. Check the lockfile before assuming an API matches docs for an older major.
- `vite.config.mts` (not `.ts`) is the config filename — keep it that way; `npm run build` resolves it explicitly.
- No `.gitignore` was generated by the Vuetify CLI; the one in the repo was added manually and intentionally keeps `!.env.example` un-ignored.

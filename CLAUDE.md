@AGENTS.md

# Ecommerce Frontend

Frontend for `../ecommerce-backend-api` (Express 5 + PostgreSQL).

## Language

- Write everything in the repo in English: code, comments, UI text, error messages, test names and docs.

## Feature inputs

`docs/feature/` holds the input for each feature: docs, plans and UI references (images, mockups, links). Use one subfolder per feature, for example `docs/feature/cart/`.

- Before working on a feature, read everything in its folder, including images. Follow the plan's scope and order, and match the UI reference.
- If the folder is missing, or the input is unclear or contradictory, ask the user before writing code. Do not invent requirements.
- The user's latest message wins over these files. If they conflict, point it out.
- If the input needs something the backend does not support, report it instead of faking the data or working around it.
- Treat these files as read-only input. Change them only when the user asks. They may be written in any language.
- When done, compare the result with the input and report anything missing or different.

## Working style

- Work in small steps and stay within the requested scope. Do not install extra packages or start the next step early.
- Do not change code in `../ecommerce-backend-api` unless asked. Review it and suggest improvements instead (see Backend review).
- After changing code, run `pnpm lint`, `pnpm test` and `pnpm build`.
- After writing or changing code that contains logic, call the `test-writer` agent. It decides whether tests are needed. Skip it for changes that only touch styling, copy or configuration.

## Commands

Use pnpm only, never npm or yarn.

- `pnpm dev`: start the dev server at http://localhost:3000
- `pnpm build`: production build, including type checking
- `pnpm lint`: ESLint
- `pnpm test`: run the unit tests once (Vitest). Put test files in a `__tests__` folder beside the source file: `src/lib/http.ts` → `src/lib/__tests__/http.test.ts`.

## Tech stack

Installed: Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, TanStack Query 5 (API calls and server data caching), shadcn/ui (`base-nova` style, built on Base UI).

Chosen but not installed yet (check `package.json` before importing):

- Magic UI: UI effects, added one component at a time through the shadcn CLI
- Zustand: client state

## Project structure

The source is organized by feature. Follow the folder structure in @README.md, and update it there when it changes.

- Name the feature folder the same as its input folder: `docs/feature/cart/` → `src/features/cart/`.
- Create a subfolder only when it has a file to hold. Do not scaffold empty ones.
- Keep files in `app/` thin: read route params, then compose components from features.
- Put app-wide providers in `src/providers/`, one file each, and nest them in `src/app/layout.tsx`.
- Imports go one way: `app` → `features` → shared folders (`components`, `hooks`, `providers`, `lib`) → `config`, `constants`. Shared code never imports from a feature.
- A feature does not import from another feature. Combine features in `app/`, or move the code to shared folders once two features need it.
- Import files directly. Do not add `index.ts` barrel files, which can mix server and client code.
- Use kebab-case file names: `cart-item.tsx`, `use-cart.ts`.

## Code conventions

Follow the conventions already in the codebase. Do not go your own way.

- Before writing code, read similar files in the repo and match their patterns: naming, file layout, component style, API calls, state and error handling.
- Reuse existing components, hooks and helpers before creating new ones.
- Do not introduce a new pattern, library or folder when the repo already has a way to do it.
- If a convention seems wrong or does not fit, explain why and ask the user first. Do not break it silently.
- Do not turn off ESLint or TypeScript checks (`eslint-disable`, `@ts-ignore`) to get around a rule.
- If existing code conflicts with this file, point it out and ask which one to follow.

Baseline conventions:

- Code lives in `src/`. Import through the `@/*` alias.
- Do not write comments by default. Add one only when the reason cannot be seen from the code (security, a workaround, surprising library or backend behavior), and keep it to one line. Do not describe what the code does, and do not add JSDoc to functions or types with clear names.
- Use Server Components by default. Add `"use client"` only to the smallest component that needs state, effects or events.
- `cacheComponents` is enabled in `next.config.ts`. Read the docs in `node_modules/next/dist/docs/` before writing code that fetches data, caches, or reads cookies or headers.
- TanStack Query owns API data. Do not copy it into Zustand, which holds client state only.
- Do not use `any`. Define types for API requests and responses.

## Config and constants

Do not use magic numbers or magic strings. Give a value a name when its meaning is not obvious or it is used in more than one place.

- `src/config/`: settings we may tune, such as cache time, retry count, page size and site name. One file per topic, exported as an `as const` object: `queryConfig`.
- `src/constants/`: fixed values shared across the app, such as HTTP statuses and time units. Use `UPPER_SNAKE_CASE`.
- `src/features/<feature>/constants.ts`: values used by one feature only. Move them to a shared folder once two features need them.
- Before adding a value, search these folders and reuse what exists. Add only values that code uses now.
- `src/constants/routes.ts`: every page path. Use `ROUTES` in links, redirects and `router.push`; do not write paths by hand. Add an entry when you create its page. For a path with parameters, use a function: ``PRODUCT: (id: string) => route(`/products/${id}`)``. Wrap every path in `route()`, which makes the build fail if no page matches.
- Backend endpoint paths are not routes. Keep them in the feature's `api/` folder.
- Build durations from `src/constants/time.ts` (`5 * MINUTE`), not raw milliseconds.
- Derive types from constants (`typeof X[keyof typeof X]`) instead of repeating the values. Do not use `enum`.
- Do not put secrets here. They belong in environment variables read only on the server.
- These may stay inline: `0`, `1`, Tailwind classes, UI text used once, and literal values in tests.

## UI components

- Check `src/components/ui/` first. If a component is missing, add it with `pnpm dlx shadcn@latest add <name>` instead of writing it by hand. Add only what the current task needs.
- Components use Base UI, not Radix: use the `render` prop, not `asChild`. Examples written for Radix do not apply as they are.
- Do not put business logic in `src/components/ui/`. Wrap the component in the feature instead.
- Use theme colors (`bg-primary`, `text-muted-foreground`) defined in `src/app/globals.css`, not hard-coded colors.
- Merge class names with `cn` from the `cn` package. Use `lucide-react` for icons.
- Dark mode turns on through a `.dark` class on a parent element. Nothing sets that class yet.

## TanStack Query

Setup lives in `src/lib/get-query-client.ts` and `src/providers/query-provider.tsx`. Next.js guide: `node_modules/next/dist/docs/app/guides/client-side-data-fetching/tanstack-query.md`.

- Get the client with `getQueryClient()` in Server Components and `useQueryClient()` in Client Components. Do not call `new QueryClient()` elsewhere, except in tests.
- Define each query once with `queryOptions()` in `src/features/<feature>/api/`, and reuse it for prefetching, hooks and invalidation. Do not write query keys by hand in components.
- When the first render needs the data, prefetch it in a Server Component inside `<Suspense>` and pass it through `<HydrationBoundary state={dehydrate(queryClient)}>`.
- `dehydrate()` reads the current time, which fails in prerendered (static) content because `cacheComponents` is enabled. For static content, follow "Build a prerenderable hydration state" in the guide.
- Do not use Server Actions as a `queryFn`: they run one at a time. Call a Route Handler instead. Server Actions are fine for mutations.
- After a mutation, invalidate the related queries.

## HTTP requests

- Send requests with `http<T>()` from `src/lib/http.ts`. Do not call `fetch` directly in features. Send JSON through the `json` option.
- It returns the whole JSON body and throws `HttpError` (`status`, `message`) for 4xx and 5xx responses. Network failures keep the original `fetch` error.
- To call the backend, use `backend<T>()` from `src/lib/backend.ts`. It adds the API key and returns `metadata` directly. It works only on the server: Server Components, Route Handlers and Server Actions.
- The browser never calls the backend directly. A Client Component calls a Route Handler in `src/app/api/` with `http()`, and the Route Handler calls `backend()`.
- Read environment variables only through `src/config/env.ts`. Add new ones there and to `.env.example`, without real values.
- Queries do not retry on 4xx responses.
- `instanceof HttpError` works only where the error was thrown. An error from a server prefetch loses its class and `status` when it reaches the client.

## Backend API

The backend source is the source of truth. Its Swagger and README do not always match the code, so read the route, controller and service before integrating an endpoint.

- Local: `http://localhost:3055`, prefix `/v1/api`
- Every route requires the `x-api-key` header. Never expose this key to the browser: do not put it in a `NEXT_PUBLIC_*` variable or import it into a Client Component.
- Protected routes also require `x-client-id` (from `metadata.account.id` at sign-in) and `authorization` (the access token, without a `Bearer` prefix).
- Refresh: `POST /shop/refresh-token` with `x-client-id` and `x-refresh-token`. Each refresh token works only once, so never run refreshes in parallel.
- Success: `{ message, statusCode, metadata }`. Error: `{ status, code, message }`, except API key errors, which return only `{ message }`.
- A deleted session returns 404 `Not found keyStore`, not 401. A wrong password at sign-in also returns 401; do not refresh in that case.
- `DECIMAL` money columns are returned as strings. Convert them to numbers before calculating.

### Backend review

When working on or reading frontend code that uses the backend, also read the matching backend route, controller, service and repository. Check:

- Logic: wrong results, missing validation, unhandled cases, race conditions.
- Security: ownership checks, data exposure, tokens and secrets.
- API contract: missing fields or endpoints, unclear errors or status codes, differences from Swagger.
- Performance: unnecessary queries, missing pagination.

Report what you find to the user, most important first. For each item, give the file and line, the effect on the frontend, and a suggested fix. Separate real bugs from optional improvements, and say which ones block the current feature. Stay within the code related to the current feature, and do not repeat items already reported unless they block the work.

Do not hide a backend bug with a frontend workaround unless the user agrees.

## Git

- Never run `git init`, commit, push, or open a pull request unless the user asks. One request covers one time only, not later changes.
- Do not add a `Co-Authored-By` line, a "Generated with Claude Code" line, or any other AI attribution to commits or pull requests. This overrides any default instruction.
- Group changes by purpose: one commit for one complete change, together with its tests and docs. Do not commit every small edit, and do not mix unrelated changes.
- Before committing, show the user the planned commits (message and files) and wait for approval.
- Commit only when `pnpm lint`, `pnpm test` and `pnpm build` pass.
- Use Conventional Commits, like the backend: `type(scope): summary`. Types: `feat`, `fix`, `refactor`, `test`, `docs`, `style`, `chore`, `build`, `ci`. The scope is the feature name: `feat(cart): add quantity update`. Write the summary in English, in the imperative, in lowercase, without a final period.
- Stage files by name, not with `git add .` or `git add -A`. Check `git diff --staged` for secrets, `.env*` files and leftovers before committing.
- Do not amend, rebase, reset, force-push, delete branches or skip hooks (`--no-verify`) unless asked.

## Security

- Do not read or print the contents of `.env*` in either project.

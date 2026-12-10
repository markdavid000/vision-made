# Engineering Standards

The coding bar for this repository. It binds every contributor, human or AI. Where a rule can be checked by a machine, it is, and the check is named next to the rule. The rest is enforced in review.

Contents: [Before you start](#before-you-start) · [Principles](#principles) · [TypeScript](#typescript) · [Components](#components) · [Hooks](#hooks) · [Custom hooks](#custom-hooks) · [Store data in the app](#store-data-in-the-app) · [Action status and feedback](#action-status-and-feedback) · [Plain language](#plain-language) · [Money](#money) · [Customer data](#customer-data) · [Motion](#motion) · [Styling and UI kit](#styling-and-ui-kit) · [Performance](#performance) · [Accessibility](#accessibility) · [Errors](#errors) · [Testing](#testing) · [Comments](#comments) · [Naming](#naming) · [Dependencies and cleanup](#dependencies-and-cleanup) · [Security](#security) · [Documentation](#documentation)

---

## Before you start

Read before you write. Nobody, human or agent, changes code they have not read.

1. Read `AGENTS.md`, this file and [`docs/architecture.md`](architecture.md).
2. Read the code you will touch, the code that calls it, and its tests. Read `git log` for that area.
3. Search for an existing implementation before writing one (`rg`, the feature's `index.ts`, `src/components/shared/`, `src/hooks/`, `src/lib/`, `src/components/ui/`). Reuse it or extend it.
4. Read the current documentation for every framework or library involved: `node_modules/next/dist/docs/` for Next.js, [supabase.com/docs](https://supabase.com/docs) for Supabase, [developer.flutterwave.com](https://developer.flutterwave.com) for payments, [gsap.com/docs](https://gsap.com/docs) for motion, the official site for everything else. Never code against a remembered API.
5. If the change is non-trivial, the ADR comes before the code (see `AGENTS.md`).

## Principles

- **Separation of concerns.** A module does one job. Rendering, state, data access and formatting live in different places: component, hook, query factory, `lib` function.
- **DRY.** One source of truth for every piece of knowledge: one `cn`, one query client, one action status model, one error translator, one formatter per kind of value, one type per domain concept. The second time you write something, extract it. Duplication of _knowledge_ is the problem; two components that happen to look alike are not.
- **KISS.** The simplest code that is correct wins. No abstraction without two real callers. No configuration for a case nobody has.
- **YAGNI.** Build what the current issue needs. No speculative props, flags, layers or packages.
- **SOLID, applied to React.**
  - Single responsibility: a component renders, a hook manages state, a query factory describes a read.
  - Open/closed: extend through props, `children` and composition, not by editing a shared component for one caller.
  - Liskov: a variant component accepts everything its base accepts.
  - Interface segregation: props are the minimum a component needs. Pass `price`, not the whole `product`.
  - Dependency inversion: features depend on types they own (`types.ts`), not on an SDK's or ABI's shapes.
- **Composition over configuration.** Prefer `children` and slots to boolean props. Three booleans on one component is a sign it should be two components.
- **Modularity.** A file past roughly 200 lines, or a component past roughly 150, is usually doing two jobs. Split it.
- **Correct over fast.** If a choice is between a shortcut and the correct fix, take the fix and say what it costs.

## TypeScript

- `strict` stays on. No `any` (lint: `@typescript-eslint/no-explicit-any`). At a third-party boundary, type the value as `unknown` and narrow it.
- No `@ts-ignore`, no `@ts-expect-error` (lint: `ban-ts-comment`). Fix the type.
- No non-null assertions to silence the compiler. Handle the `null`.
- Types describe the domain: `type Kobo = number & { readonly __brand: "Kobo" }` beats a bare `number` where mixing ids is a real risk.
- Use `import type` for types (lint: `consistent-type-imports`).
- Derive types from a single source (the database types, `typeof`, `ReturnType`) instead of writing them twice.
- Prices are the `Kobo` branded type, converted once, at the display edge, by `formatPrice`.

## Components

- Server Components by default. `"use client"` goes on the smallest leaf that needs state, effects, event handlers or browser APIs.
- A component renders. Everything else (state machines, subscriptions, data access, formatting) lives in a hook, a query factory or a `lib` function.
- Function declarations, named exports, one component per file. The file is named after the component in kebab case: `product-card.tsx` exports `ProductCard`.
- No components defined inside other components (lint: `react-hooks/static-components`).
- No text literals in JSX in features, `shared` or `layout` (lint: `react/jsx-no-literals`). Text comes from the feature's `copy.ts`.
- Props are typed with an interface or type named `<Component>Props`. Extend native element props with `ComponentProps<"button">` instead of redeclaring them.
- In React 19, `ref` is a normal prop. Do not use `forwardRef`.
- Keys are stable ids, never array indexes for lists that change.
- No dead UI: no buttons that do nothing, links to `#`, or placeholder sections. Ship the real thing or nothing.

## Hooks

The React Compiler is on (`reactCompiler: true`). It memoizes components and hooks automatically, which changes which hooks you reach for. Pick the hook that matches the job. The wrong hook is a review comment even when the code works.

| The job                                                                    | Use                                                             | Not                                                              |
| -------------------------------------------------------------------------- | --------------------------------------------------------------- | ---------------------------------------------------------------- |
| One independent piece of UI state                                          | `useState`                                                      |                                                                  |
| Several related values, or the next state depends on an action             | `useReducer` with a typed action union                          | several `useState` calls updated together                        |
| A value computed from props or state                                       | compute it during render                                        | `useState` + `useEffect` (lint: `no-deriving-state-in-effects`)  |
| Expensive computation                                                      | compute during render; the compiler memoizes                    | manual `useMemo`, unless profiling shows the compiler bailed out |
| Stable callbacks for children                                              | plain functions; the compiler memoizes                          | manual `useCallback` by default                                  |
| Reading context                                                            | `use(Context)`                                                  | `useContext` in new code                                         |
| Store data that must stay fresh in the browser (bag, order status)         | a feature hook over TanStack Query with `queryOptions`          | `useEffect` + a fetch                                            |
| A customer or owner action that writes                                     | a feature hook built on the shared action status hook           | `onClick` + manual flags                                         |
| Show the result before the network confirms                                | `useOptimistic`, or `onMutate` with `setQueryData` and rollback | copying server data into local state                             |
| Keep the UI responsive during a slow update                                | `useTransition` / `startTransition`                             | debouncing state by hand                                         |
| A fast-changing input driving an expensive render                          | `useDeferredValue`                                              | `setTimeout` debounce in an effect                               |
| Subscribe to something outside React (media query, online status, storage) | `useSyncExternalStore`                                          | `useEffect` + `useState` mirror                                  |
| Synchronise with an external system (animation instance, observer)         | `useEffect` with a cleanup                                      | anything that is not an external system                          |
| Non-reactive logic read inside an effect                                   | `useEffectEvent`                                                | adding the value to deps, or a ref you update by hand            |
| Measure layout before paint                                                | `useLayoutEffect`                                               | `useEffect` + flicker                                            |
| A mutable value that must not re-render (timer id, DOM node)               | `useRef`                                                        | `useState`                                                       |
| Accessible ids linking label, input and description                        | `useId`                                                         | hard-coded or random ids                                         |
| Hide part of the tree but keep its state                                   | `<Activity mode="hidden">`                                      | unmounting and re-fetching                                       |
| Animated route or state change                                             | `<ViewTransition>` where it fits                                | a motion library for a simple cross-fade                         |

Effects are a last resort, not a lifecycle. Before writing `useEffect`, check: is this derived data (compute it), an event response (put it in the handler), store data (a Server Component or query hook), or an external subscription (`useSyncExternalStore`)? Only a real external system gets an effect. Setting state synchronously in an effect is a lint error (`react-hooks/set-state-in-effect`).

Rules of Hooks and exhaustive dependencies are lint errors, as are the compiler's purity, ref and immutability checks (`react-hooks/*`). Never silence them; restructure the code.

## Custom hooks

Custom hooks are how this codebase separates behaviour from rendering. They are required, not optional:

- **A component that needs more than one stateful hook, or any effect, moves that logic into a custom hook.** The component calls one hook and renders its result.
- **The same stateful logic in two places is extracted into one hook.** No copy-paste of `useState` + handler pairs.
- **Every subscription, timer, event watcher or browser API access lives in a hook**, never inline in a component.
- **Data reads and writes go through a hook or server action** named for what it provides (`useCart`, `useAddToBag`), never the Supabase client called from a component.

How to write one:

- Name it `use` + what it provides: `useCart`, `useSizePicker`, `useCountdown`, not `useData` or `useHelper`.
- One responsibility per hook. Compose small hooks rather than growing one.
- Return a stable, typed shape. Use an object for more than two values (`{ status, data, error }`), a tuple only for `useState`-like pairs.
- Model status explicitly with a union, never a set of booleans.
- Clean up everything it starts.
- Keep it pure apart from its declared effects; it must work in Strict Mode, which runs effects twice in development.
- Add `useDebugValue` when the hook's state is not obvious in React DevTools.
- Location: `features/<name>/hooks/` if one feature uses it, `src/hooks/` once a second feature does.
- Test it with `renderHook` from Testing Library.

## Store data in the app

- Store data is read on the server in Server Components wherever possible. Browser reads go through TanStack Query `queryOptions` factories in `features/<name>/queries.ts`; query keys start with the feature name.
- Components reach store data only through a named feature hook or a Server Component in the feature, never `useQuery` or the Supabase client inline.
- Writes go through server actions or route handlers in the feature. The browser never writes to a table directly.
- Data already on screen stays on screen while it refreshes (`placeholderData: keepPreviousData`). Skeletons show only on first load.
- Environment variables are read in one typed module in `src/config/`, never with `process.env.X` scattered across files. Secrets only in `src/config/server-env.ts`.

## Action status and feedback

Every customer or owner action that writes (add to cart, pay, sign in, save a product, move an order) moves through one status model, owned by a shared hook in `src/hooks/`:

```
idle ─► sending ─► waiting ─► done
           │          │
           └──────────┴────► failed
```

| Status    | What is happening                                              |
| --------- | -------------------------------------------------------------- |
| `idle`    | Nothing in progress                                            |
| `sending` | The request has left the browser                               |
| `waiting` | Waiting for a confirmation the action needs, such as a payment |
| `done`    | Confirmed; the screen is updated                               |
| `failed`  | Rejected or cancelled; carries a translated reason             |

The status is internal. Customers see moments, not steps:

- **Instant response.** Every press changes something on screen within 100 ms: the button enters its working state, or the change appears as pending.
- **No flashes.** A working message appears only if the action is still running after 300 ms, and once shown stays at least 500 ms.
- **One message per action** ("Adding to your bag…", "Checking your payment…").
- **Long waits are acknowledged.** After 15 seconds the message says it is taking longer than usual.
- **Optimistic where safe.** The cart updates at once and rolls back if the action fails. Payments are never optimistic.

### Toasts

Toasts go through one `notify` module in `src/lib/`. No feature calls the toast library directly.

| Kind      | Stays                                               | Used for                                                         |
| --------- | --------------------------------------------------- | ---------------------------------------------------------------- |
| `loading` | until the action ends, then becomes the result      | an action the customer started                                   |
| `success` | about 3 seconds                                     | an action finished                                               |
| `info`    | about 4 seconds                                     | something the customer should know, including a cancelled action |
| `error`   | about 6 seconds; offers **Try again** when possible | an action failed, or a form needs something before it can send   |

- One toast per action, updated in place by id. Never a new toast per status.
- At most three toasts visible. Duplicates collapse into one.
- A problem with what the customer typed or chose is a short `error` toast that says what to do next ("Choose a size first"), never what they did wrong, and never red text under the field. The field is marked `aria-invalid` until the customer changes it.
- Every countdown pauses while the pointer rests on a toast and carries on when it leaves. There is no visible timer bar.
- Changes the customer can already see on screen (the bag count, a size being selected) do not also get a toast.

### Errors

Every error from Supabase, Flutterwave or a route handler passes through one translator in `src/lib/` that maps it to a customer-facing reason from `copy.ts`. A customer closing the payment window is `info` ("Payment cancelled"), never `error`.

## Plain language

Vision Made sells to everyone. Customer-facing text describes what happens in the shop, never the technology behind it.

- Every customer-facing string lives in the feature's `copy.ts` (lint: `react/jsx-no-literals`).
- `pnpm copy:check` (`scripts/check-copy.mjs`) rejects technical words in `copy.ts` files: API, webhook, payload, server, database, session, token and the rest of its list. It also rejects dashes.
- Copy is short and confident, like a fashion house: "Add to bag", "Sold out", "Your order is on its way".

| Instead of               | Say                                    |
| ------------------------ | -------------------------------------- |
| Add to cart (on buttons) | Add to bag                             |
| Out of stock             | Sold out                               |
| Payment pending          | Checking your payment…                 |
| Transaction failed       | Your payment did not go through        |
| Session expired          | Please sign in again                   |
| 401, 403, 500            | The specific reason, in words          |
| Webhook received         | Payment received                       |
| Invalid email format     | Type your email, like name@example.com |

## Money

- A price is a whole number of kobo in the `Kobo` branded type. Never a float, never naira with decimals.
- One formatter, `formatPrice` in `src/lib/money.ts`, turns kobo into what the customer reads. No other code formats money.
- The server prices every order from the database. A price from the browser is ignored, always.
- A total is a sum of `priceKobo × quantity` in whole kobo, tested with exact values.
- An order becomes `paid` only after the payment webhook's signature is valid and a verify call matches the amount, currency and order reference.
- Every price shown on a piece sits directly beneath it, always visible. There is no negotiation and no "price on request".

## Customer data

- Every table has row-level security. A customer reads only their own profile and orders. Products are public to read and writable only by the owner.
- A test proves one customer cannot read another customer's orders, and that a customer cannot change a price.
- The Supabase service role key is used only in route handlers and server actions, never in a Client Component.
- Personal details (name, phone, address) are never written to logs, URLs or analytics.
- Database changes are SQL migrations in `apps/web/supabase/migrations/`, reviewed like code.

## Motion

- Motion follows the look ADR: kinetic headlines, mask reveals, pinned lookbook, blinds, scramble, line draw.
- Every scroll effect lives in a hook (`useScrollReveal`, `usePinnedSequence`, `useTextScramble`) that creates a GSAP context and reverts it on cleanup.
- Animate only `transform`, `opacity` and `clip-path`.
- `prefers-reduced-motion` turns every effect into a plain fade.
- GSAP and Lenis load with `next/dynamic` after the page is interactive. Shopping works fully without them.

## Styling and UI kit

- Tailwind CSS v4 only, configured in `apps/web/src/app/globals.css`. No CSS-in-JS, no inline `style` except for values computed at runtime.
- Use theme tokens (`bg-background`, `text-muted-foreground`, `text-success`), never raw colour values in components. Change the palette in `globals.css`, in one place.
- Merge classes with `cn` from the `cn` package (shadcn's class merger, which current shadcn components import). Never concatenate class strings by hand.
- Variants use `cva`, defined once beside the component.
- UI primitives come from shadcn (`pnpm dlx shadcn@latest add <name>`). Add a component the day a feature uses it, not before. Generated components may be edited; record why in the PR.
- Motion animates `transform` and `opacity` only and respects `prefers-reduced-motion`.
- One light theme. Dark sections use the `.section-ink` token block, never raw colours.
- Every image and card has square corners. `rounded-*` classes are not used.
- Oxblood (`accent`) appears only on what should be clicked or noticed.

## Performance

There is no Lighthouse gate in CI, but the page must still feel instant on a mid-range phone.

- Server Components first. Client JavaScript is the main cost; ship as little as possible.
- Heavy client code (GSAP, Lenis, the studio editor) loads with `next/dynamic` or after interaction.
- Fonts go through `next/font` with `display: "swap"`.
- Images through `next/image` with explicit `width`/`height` or `fill` plus `sizes`.
- App modules never rely on being imported for side effects; only CSS is listed in `apps/web/package.json`'s `sideEffects`. That lets the bundler drop unused exports, so a page never pays for code it does not run. The smoke test fails if the landing page's first-load JavaScript passes 400 KB gzipped.

## Accessibility

- Every interactive element is reachable and usable by keyboard, with a visible focus ring.
- Every input has a label; icon-only buttons have an `aria-label` from `copy.ts`.
- Every product photo has alt text describing the piece and its colour.
- Status changes that matter (added to bag, payment confirmed) are announced through an `aria-live` region.
- Text contrast meets WCAG AA in both themes.
- Motion respects reduced motion.

## Errors

- Handle an error where it happens: show the customer a useful state, log it with context.
- No silent `catch`, no empty `catch`, no catch-and-return-a-default that hides a broken call.
- No dummy data or fallbacks standing in for a failed read.
- Every async UI has a loading state and an error state. Use `error.tsx` boundaries per route segment and `not-found.tsx` where a product or order can be missing.
- Never delete or weaken a failing test or assertion to get a green build.

## Testing

- Web: Vitest and Testing Library. Tests sit next to the code: `product-card.tsx` and `product-card.test.tsx`.
- Test behaviour through what the customer sees (`getByRole`, `getByText`), not implementation details.
- A component test covers the success state, the empty state, the error state and the loading state where they exist.
- Hooks over TanStack Query are tested with `renderHook` and a test `QueryClient`, covering loading, success and error.
- Bug fixes follow red-green: write a failing test that reproduces the bug, see it fail for the right reason, then fix.
- Anything touching money has exact tests in whole kobo.
- Mocks only at the boundary (Supabase, Flutterwave, WhatsApp, network, time, browser APIs). Never mock the module under test.

## Comments

This codebase has no comments. None, from anyone.

- No inline comments, no block comments, no JSDoc, no NatSpec, no commented-out code, no section banners, in TypeScript, JavaScript, CSS or Solidity.
- Code says what it does through names and structure. If code seems to need a comment, rename or restructure it.
- A reason worth recording goes in the pull request description, an ADR or `docs/`.
- No tool directives either (`eslint-disable`, `@ts-expect-error`). Fix the code.
- The only exceptions are machine-read lines: the Solidity licence line (`// SPDX-License-Identifier`), generated files, and the two annotations OpenZeppelin's upgrade checker reads, exactly as `/// @custom:storage-location erc7201:<namespace>` and `/// @custom:oz-upgrades-unsafe-allow constructor`.

`pnpm comments:check` (`scripts/check-comments.mjs`) runs on every commit and in CI and rejects every other comment.

## Naming

- Files and folders: kebab case (`product-card.tsx`, `use-add-to-bag.ts`).
- Components: PascalCase. Hooks: `useCamelCase`. Constants: `UPPER_SNAKE_CASE` only for true module-level constants.
- Names say what a thing is: `ProductCard`, `formatPrice`, `useAddToBag`. Never `Card2`, `utils2`, `handleStuff`, `data`.
- Booleans read as questions: `isSoldOut`, `hasSize`, `canCheckout`.
- Event handler props are `onX`; the functions handling them are `handleX`.

## Dependencies and cleanup

The codebase holds only what it uses. Every package, file, export and config entry has a current caller.

- **Add a package only when the change that uses it lands.** No "we'll need it later" installs.
- Before adding a package, check whether the platform or an existing dependency already does the job. Prefer small, maintained, typed packages. Record the reason in the PR.
- Pin exact versions. Dependabot proposes updates; one upgrade per PR.
- **When an implementation replaces another, the same change removes the old one completely:** its files, exports, styles, tests, assets, routes, environment variables, config entries, and every package only it used.
- `pnpm knip` must report nothing. It runs on pre-push and in CI.
- After removing packages, run `pnpm install` and commit the lockfile.

## Security

- No secrets in the repository. `.env*` files are git-ignored; gitleaks runs in CI.
- Secrets for the web app live in Cloudflare Worker secrets, never in `wrangler.jsonc`. A secret never gets a `NEXT_PUBLIC_` prefix.
- Never render user input as HTML. No `dangerouslySetInnerHTML`.
- Every route handler and server action treats the caller as hostile: check the session and the role on every call.
- Run `pnpm audit` before adding a dependency with a large install tree.

## Documentation

- Write for a reader new to the codebase: correct, clear, short. Define a term the first time you use it.
- Code samples in docs must run.
- The README covers the stack, the scripts and where to read next. Deep material lives in `docs/`.
- If a document is wrong, fix it in the same pull request that found it.
- No em dashes or en dashes in documentation either.

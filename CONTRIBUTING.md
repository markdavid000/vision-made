# Contributing

Thank you for working on Vision Made. This guide takes about ten minutes to read and covers everything from your first install to a merged pull request.

## Contents

1. [Before you start](#before-you-start)
2. [Prerequisites](#prerequisites)
3. [Getting set up](#getting-set-up)
4. [Project scripts](#project-scripts)
5. [Where code goes](#where-code-goes)
6. [Branches](#branches)
7. [Making a change](#making-a-change)
8. [Commit messages](#commit-messages)
9. [Pull requests](#pull-requests)
10. [Reviewing](#reviewing)
11. [Quality gates](#quality-gates)
12. [Testing](#testing)
13. [UI components](#ui-components)
14. [Writing for customers](#writing-for-customers)
15. [Photography](#photography)
16. [Dependencies](#dependencies)
17. [Environment and secrets](#environment-and-secrets)
18. [Deployment](#deployment)
19. [Working with AI agents](#working-with-ai-agents)
20. [Reporting bugs and requesting features](#reporting-bugs-and-requesting-features)
21. [Security issues](#security-issues)

## Before you start

Read these once, in full:

- [`docs/engineering-standards.md`](docs/engineering-standards.md): the coding bar. TypeScript, React and hooks, action status, plain language, money, customer data, motion, comments, testing, cleanup.
- [`docs/architecture.md`](docs/architecture.md): the layers, the import rules, and where each kind of code lives.
- [`AGENTS.md`](AGENTS.md): the governance rules. Written for AI agents, but the lifecycle and review checklist apply to everyone.

Then read the code you are about to change, its callers and its tests. Nobody changes code they have not read.

## Prerequisites

| Tool    | Version                  | Notes                                                                                                                                                     |
| ------- | ------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Node.js | 24 (see `.nvmrc`)        | pnpm runs every script on Node 24 through `devEngines` in `package.json`, whatever Node your shell has; `pnpm preflight` stops early on any other version |
| pnpm    | pinned in `package.json` | Never use npm or yarn.                                                                                                                                    |
| Git     | 2.40 or newer            | Worktrees are part of the workflow                                                                                                                        |

## Getting set up

```bash
git clone <repository url> vision-made
cd vision-made
pnpm install          # installs the workspace and the Git hooks through Lefthook
cp apps/web/.env.example apps/web/.env.local
pnpm dev              # http://localhost:3000
```

To check the production build locally, run `pnpm build` and then `pnpm --filter @vision-made/web start`.

To run the store on the same Cloudflare Workers runtime as production, copy `apps/web/.dev.vars.example` to `apps/web/.dev.vars` and run `pnpm --filter @vision-made/web preview`. Deploys happen through Workers Builds when `staging` or `main` changes; `pnpm --filter @vision-made/web deploy:staging` and `deploy` exist for the owner to deploy by hand after `pnpm exec wrangler login`.

## Project scripts

| Command               | What it does                                                       |
| --------------------- | ------------------------------------------------------------------ |
| `pnpm dev`            | Start the store's dev server                                       |
| `pnpm build`          | Production build of the store                                      |
| `pnpm format`         | Format everything with Prettier                                    |
| `pnpm format:check`   | Check formatting without changing files                            |
| `pnpm lint`           | ESLint, including the layer boundaries, with zero warnings allowed |
| `pnpm typecheck`      | Type-check the workspace                                           |
| `pnpm test`           | Vitest and Testing Library                                         |
| `pnpm knip`           | Find unused files, exports and dependencies                        |
| `pnpm comments:check` | The no-comments rule                                               |
| `pnpm copy:check`     | The plain-language rule for customer-facing text                   |
| `pnpm preflight`      | Every gate above plus the production build and the smoke test      |

| Package            | Script  | What it does                                                                                             |
| ------------------ | ------- | -------------------------------------------------------------------------------------------------------- |
| `@vision-made/web` | `smoke` | Start the production build, require a 200 on every public route, the security headers and the share tags |
| `@vision-made/web` | `start` | Serve the production build locally                                                                       |

## Where code goes

Short version. The full rules and the reasons are in [`docs/architecture.md`](docs/architecture.md).

```
apps/web/src/
├── app/                routes, layouts, providers. Thin: composes features.
├── components/
│   ├── layout/         the app shell: header, footer, floating WhatsApp
│   ├── shared/         reusable composites used by two or more features
│   └── ui/             shadcn primitives
├── features/<name>/    one folder per store area, imported only via index.ts
├── hooks/              hooks used by two or more features
├── lib/                pure functions used by two or more features
└── config/             site, brand links, routes, environment
```

- Components never call Supabase or Flutterwave. Feature hooks, server actions and route handlers do.
- The server decides every price. The browser may show a total early, but never instead.

## Branches

Open feature pull requests against `dev`: `gh pr create --base dev`.

Code flows one way:

```
feature branch ──squash──► dev ──merge──► staging ──merge──► main
                          (develop)      (test)            (production)
```

| Branch    | Purpose                                                   | Accepts pull requests from | Merged by            | Deploys to                       |
| --------- | --------------------------------------------------------- | -------------------------- | -------------------- | -------------------------------- |
| `dev`     | Development. Every feature branch lands here.             | feature branches           | anyone with write    | nothing                          |
| `staging` | Testing. Developed features are promoted here and tested. | `dev` only                 | the repository owner | Cloudflare `vision-made-staging` |
| `main`    | Production. Tested features are promoted here.            | `staging` only             | the repository owner | Cloudflare `vision-made`         |

- No direct pushes to any of the three. Every change arrives by pull request. Two GitHub rulesets enforce this, with no bypass for anyone, the owner included: **"dev: squash-merged features"** and **"staging and main: promotions by merge commit"**. Both block force pushes and deletion.
- A merged feature branch is deleted automatically. Only `dev`, `staging` and `main` live on.
- The `quality` check must pass before any merge.
- The `branch flow` check rejects a pull request into `staging` that is not from `dev`, and one into `main` that is not from `staging`.
- Feature pull requests into `dev` are squash-merged. Promotions use a merge commit.
- Two local guards catch mistakes before they reach GitHub: the `branch guard` pre-commit hook refuses commits on `dev`, `staging` and `main`, and `.vscode/settings.json` turns on VS Code's branch protection.

Feature branches are named `<type>/<short-description>`, using the same types as commits: `feat/product-page`, `fix/cart-total`, `chore/upgrade-next`.

## Making a change

1. **Read.** The standards, the architecture, and the code you will change.
2. **Decide.** Non-trivial work (a new feature, dependency, folder convention, build or CI change, a database change, anything touching prices, payments or customer details) needs an ADR pair in `docs/adr/`, approved by the owner before code is written.
3. **Plan.** Larger work gets a plan in `docs/plans/`.
4. **Isolate.** Work in a worktree cut from `origin/dev`: `git worktree add .worktrees/<branch> -b <branch> origin/dev`.
5. **Build.** Test first, within the layer rules, adding packages only as they are used.
6. **Remove what you replace.** Old components, styles, assets, migrations, config and packages go in the same change.
7. **Verify.** Run `pnpm preflight`, then use the change in the browser on a phone-sized viewport and on desktop: signed out, as a customer and as the owner.
8. **Document.** Add a release note in `docs/release-notes/` and fix any document the change made wrong.
9. **Deliver.** Open a pull request against `dev` using the template.

## Commit messages

Commits follow [Conventional Commits](https://www.conventionalcommits.org/). The `commit-msg` hook checks it.

```
<type>(<optional scope>): <summary in the imperative, lower case, no full stop>

<optional body: what changed and why>
```

Types: `feat`, `fix`, `perf`, `refactor`, `test`, `docs`, `build`, `ci`, `chore`, `revert`, `style`.

Scopes: `web`, `docs`, `ci`, `deps`, `repo`.

```
feat(web): show the price under every piece in the shop
fix(web): reprice the bag on the server before payment
docs: add the checkout ADR pair
```

Keep commits atomic: one logical change each. AI tools never co-author a commit: no `Co-Authored-By` line for Claude or any other AI, no session trailers, no "Generated with" footers, in commits or PR descriptions. The `commit-msg` hook rejects them.

## Pull requests

- Fill in every section of the template. Unticked boxes need a reason.
- Keep the PR to the scope of its issue. Unrelated fixes get their own PR.
- Include screenshots or a short recording for any UI change, on a phone and on desktop.
- A database change lists its new tables, columns and access rules.
- The `quality` check must be green. If the base branch moved, update your branch and let CI run again.

## Reviewing

- Open the preview and shop: add a piece, pay with a test card, check the order. Reading a diff is not reviewing a store.
- These are blocking, not nits: a cross-feature import, a data call in a component, stateful logic inline in a component, an action that skips the shared status model, technical words on screen, any comment, a client price trusted by the server, a table without row-level security, rounded corners, a replaced implementation left behind, a package added before it is used.
- Approve only what you would be happy to maintain.

## Quality gates

Three layers, from fastest to slowest:

| When         | What runs                                                                                     | Configured in              |
| ------------ | --------------------------------------------------------------------------------------------- | -------------------------- |
| commit       | Prettier on staged files, comment rules, copy rules, commit message lint                      | `lefthook.yml`             |
| push         | `pnpm preflight --fast`: format, comments, copy, lint, typecheck, tests, knip                 | `lefthook.yml`             |
| pull request | Everything above, the production build, the smoke test, a branch flow check and a secret scan | `.github/workflows/ci.yml` |

## Testing

- Vitest and Testing Library. Tests sit next to the code they cover.
- Query the way a customer does: `getByRole`, `getByLabelText`, `getByText`.
- Cover success, empty, loading and error states.
- Anything involving money gets exact tests in whole kobo.
- Every table gets a test proving one customer cannot read another's data.
- Bug fixes are red before green.

## UI components

The design system is shadcn/ui, restyled to the Swiss and editorial look.

```bash
cd apps/web
pnpm dlx shadcn@latest add <component>
```

- Add a component in the PR that first uses it.
- Theme values live in `apps/web/src/app/globals.css`. Change colours there, never in components.
- Square corners everywhere. Remove any `rounded-*` class a generated component brings.
- A component two features need goes to `components/shared/`, not into either feature.
- Merge classes with `cn` from the `cn` package.

## Writing for customers

Vision Made sells to everyone. Every word a customer reads lives in a feature's `copy.ts` and describes the shop, not the technology. Read [Plain language](docs/engineering-standards.md#plain-language) before writing any.

## Photography

- Product and campaign photos follow the look ADR: studio shots for tracksuits, casual wear and suits; outdoor action shots for sportswear; square corners.
- Placeholder photos live in `apps/web/public/products/` (shop: garments on a plain background or worn in a studio, cropped to 3:4) and `apps/web/public/editorial/` (landing page only), and are listed in `apps/web/public/CREDITS.md` with where they came from.
- No photo may show another brand's logo, name or mark.
- When the owner's real photos arrive, each placeholder is replaced one for one and removed in the same change.

## Dependencies

- Add a package only in the PR that first uses it. Pin the exact version and give the reason in the PR.
- Dependabot opens update PRs weekly against `dev`. Review the changelog; one upgrade per PR.
- Remove a package the moment its last user goes, and commit the lockfile.

## Environment and secrets

- Copy `apps/web/.env.example` to `apps/web/.env.local` and fill it in. Never commit an `.env` file.
- Secrets (Supabase service role key, Flutterwave secret key and webhook hash, WhatsApp token) live in Cloudflare Worker secrets (set with `wrangler secret put`) and in your own `.env.local`, never in the repository or in chat.
- When a change adds a setting, it adds the name to `.env.example` in the same change, and the pull request says so.

## Deployment

Before `staging` or `main` serves customers, go through [the deploy checklist](docs/deploy-checklist.md): environment variables, the payment webhook, the WhatsApp template, migrations and the checks to do by hand.

## Working with AI agents

AI agents are welcome contributors and follow [`AGENTS.md`](AGENTS.md). As the human driving an agent, you are responsible for its output:

- Approve or reject its ADRs yourself; it may not approve its own.
- Review agent PRs with the same bar as any other.

## Reporting bugs and requesting features

Use the issue templates on GitHub. A good bug report has the steps to reproduce, what you expected, what happened, the browser and device, and whether you were signed in.

## Security issues

Do not open a public issue for a vulnerability. Follow [`SECURITY.md`](SECURITY.md).

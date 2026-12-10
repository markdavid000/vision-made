---
name: vision-made-engineering-standards
description: Engineering standards for Vision Made, the clothing store. Load before reading, writing, reviewing or deleting any code, migration, comment, config or document in this repository.
---

# Vision Made engineering standards

The rules live in the repository, not in this skill, so every agent and every human reads the same text.

Before any change, read these in full:

1. `AGENTS.md`: the directives, the lifecycle and the pre-review audit.
2. `docs/engineering-standards.md`: TypeScript, components, the hook table, custom hooks, store data, action status and feedback, plain language, money, customer data, motion, testing, comments, cleanup.
3. `docs/architecture.md`: the layers and the import rules.

Then read the code you will change, its callers and its tests, and the Next.js guide for the APIs involved in `apps/web/node_modules/next/dist/docs/`.

Non-negotiables to keep in view while working:

- No comments anywhere, from anyone.
- You do not approve your own ADR or plan.
- Customer-facing text lives in `copy.ts` and uses plain language.
- Every customer and owner action goes through the shared action status model.
- Prices are whole kobo and always computed on the server.
- Every table has row-level security; prove it with a test.
- Square corners; oxblood only on what should be clicked.
- A replaced implementation is deleted in the same change, with its packages.
- No package is added before the code that uses it.
- `pnpm preflight` passes before you call anything done.

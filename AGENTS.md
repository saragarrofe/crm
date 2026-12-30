## Design system

Este proyecto sigue el **Nexo CRM Design System**. Las reglas completas y los tokens
están en [`docs/design-system.md`](docs/design-system.md) — léelo antes de crear UI.

Reglas no negociables:
- Usa **tokens** (`bg-primary`, `text-muted-foreground`, `border-border`, `rounded-md`…), nunca colores/radios/tamaños a mano (`#004534`, `emerald-800`, `rounded-[12px]`).
- Jerarquía por **capas tonales + hairlines de 1px**, no sombras.
- Tipografía: **Manrope** (`font-heading`, automática en `h1`–`h4`), **Work Sans** (body) y **Fira Code** (`font-mono`).
- Contenido en **inglés**, **sentence case** ("New contact", "Dashboard").
- Componentes: primitivos shadcn en `components/ui/` (kebab-case); componentes de feature en `app/**/components/` (PascalCase).

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

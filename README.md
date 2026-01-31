# Astro + Vue Template

A starter template for Astro projects with Vue 3, TypeScript, MDX, SCSS, and comprehensive linting setup.

## Features

- **Astro 3** - The web framework for content-driven websites
- **Vue 3** - Progressive JavaScript framework with Composition API
- **TypeScript** - Type-safe JavaScript with strict mode
- **MDX** - Write content with embedded components
- **SCSS** - Powerful CSS preprocessing
- **Prettier** - Code formatting with Astro plugin
- **Stylelint** - SCSS/CSS linting
- **pnpm** - Fast, disk space efficient package manager
- **Claude Code** - AI coding assistant configuration included

## Getting Started

```bash
# Install dependencies
pnpm install

# Start development server
pnpm dev

# Build for production
pnpm build

# Preview production build
pnpm preview
```

## Project Structure

```
├── public/             # Static assets
├── src/
│   ├── components/     # Vue and Astro components
│   ├── content/        # Content collections (MDX)
│   │   └── docs/       # Documentation pages
│   ├── layouts/        # Page layouts
│   ├── pages/          # File-based routing
│   └── styles/         # Global SCSS styles
├── .claude/            # Claude Code settings (optional)
├── .vscode/            # VS Code settings
├── CLAUDE.md           # AI assistant instructions
├── astro.config.mjs    # Astro configuration
├── prettier.config.cjs # Prettier configuration
├── .stylelintrc.json   # Stylelint configuration
├── package.json        # Dependencies and scripts
└── tsconfig.json       # TypeScript configuration
```

## Scripts

| Command | Description |
|---------|-------------|
| `pnpm dev` | Start development server |
| `pnpm build` | Build for production |
| `pnpm preview` | Preview production build |
| `pnpm check` | Run Astro type checking |
| `pnpm format` | Format with Prettier |
| `pnpm prettier:check` | Check formatting |
| `pnpm lint:scss` | Lint SCSS files |

## Code Style

This template uses:
- **Single quotes**, **no semicolons**, **no trailing commas** (Prettier)
- **SCSS** with CSS custom properties for theming
- **Stylelint** with recommended SCSS config

## Adding Content

Create `.mdx` files in `src/content/docs/[lang]/` with frontmatter:

```yaml
---
title: Page Title
description: Brief description
lang: en
---
```

## License

MIT

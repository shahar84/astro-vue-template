# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is an Astro + Vue 3 project template with TypeScript, MDX content collections, SCSS styling, and comprehensive linting setup.

## Development Commands

**Package Manager:** This project uses `pnpm`. Do not use npm or yarn.

```bash
pnpm install          # Install dependencies
pnpm run dev          # Start dev server on localhost:4321 (Astro 3 default)
pnpm run build        # Build production site to ./dist/
pnpm run preview      # Preview production build locally
pnpm run check        # Run Astro type checking
```

**Code Quality:**

```bash
pnpm run format              # Format code with Prettier
pnpm run prettier:check      # Check formatting without changes
pnpm run lint:scss           # Lint SCSS/Astro files with Stylelint
```

**Astro CLI:**

```bash
pnpm run astro ...           # Run any Astro CLI command
pnpm run astro add           # Add integrations
pnpm run astro --help        # Get help
```

## Architecture

### Tech Stack

- **Framework:** Astro v3 with MDX, Sitemap
- **UI Components:** Vue 3 (primary)
- **Styling:** SCSS with CSS custom properties for theming
- **Type Safety:** TypeScript with strict mode

### Content Architecture

**Content Collections** (`src/content/config.ts`):
- Type-safe frontmatter validation using Zod schemas
- MDX support for rich content

**Content Organization:**
```
src/content/docs/
├── en/               # English (primary)
└── [other-langs]/    # Additional languages as needed
```

### File Organization

```
src/
├── components/     # Vue and Astro components
├── content/        # Content collections (MDX/MD)
├── layouts/        # Page layouts
├── pages/          # File-based routing
└── styles/         # Global SCSS styles
```

## Code Style

**Prettier** (`prettier.config.cjs`):
- Single quotes, no semicolons, no trailing commas
- Uses `prettier-plugin-astro` for `.astro` files

**Stylelint** (`.stylelintrc.json`):
- Extends `stylelint-config-recommended-scss`
- Enforces quoted URLs, lowercase keywords, no duplicate selectors
- Uses `postcss-html` for Astro file parsing
- Ignores `:global` pseudo-class (Astro scoping)

**TypeScript:**
- Extends `astro/tsconfigs/strict`
- JSX preserve mode (for Vue)
- Path alias: `@/*` → `src/*`

## Component Guidelines

### Vue Components
- Use Composition API with `<script setup lang="ts">`
- Define props with TypeScript interfaces
- Use `defineProps<T>()` and `defineEmits<T>()` for type-safe props/events
- Keep components focused and single-responsibility

### Astro Components
- Use `.astro` extension for Astro components
- Keep frontmatter minimal - extract logic to separate files when complex
- Use content collections for markdown/MDX content

## Adding Content

### New Page

1. Create `.mdx` file in `src/content/docs/[lang]/`
2. Add frontmatter with required fields:
   ```yaml
   ---
   title: Page Title
   description: Brief description
   ---
   ```

## Important Notes

- **Vue 3 is primary**: Use Vue for new interactive components
- **Path alias**: Use `@/` for imports from `src/` directory
- **pnpm only**: Do not use npm or yarn

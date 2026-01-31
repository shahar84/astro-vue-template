# Project Rules

**Essential guidelines for maintaining this project.**

---

## 📦 Package Manager

**ALWAYS use `pnpm`.** Never use npm or yarn.

```bash
pnpm install          # Install dependencies
pnpm run dev          # Dev server (localhost:4321)
pnpm run build        # Production build
```

---

## 🎨 Code Style Rules

### Formatting

- **Prettier**: Enforced via `pnpm run format`
- Single quotes, no semicolons
- No trailing commas
- Run `pnpm run format` before committing

### Linting

- **Stylelint**: For SCSS/Astro files
- Run `pnpm run lint:scss` before committing
- Fix issues automatically: `pnpm run lint:scss -- --fix`

### TypeScript

- Strict mode enabled
- Use path alias: `@/` → `src/`
- Type all props and parameters

---

## 🗂️ File Structure Rules

### Directory Organization

```
src/
├── components/     # Vue and Astro components
├── content/        # Content collections (MDX)
│   └── docs/       # Documentation pages
├── layouts/        # Page layouts
├── pages/          # File-based routing
└── styles/         # Global SCSS styles
```

### Naming Conventions

- File names: `kebab-case.mdx`
- Component names: `PascalCase.astro` or `PascalCase.vue`
- Script files: `kebab-case.mjs` or `kebab-case.ts`

---

## 🧩 Component Usage Rules

### Vue 3 Components (Preferred)

Use Vue 3 for all new interactive components:
- Use Composition API with `<script setup lang="ts">`
- Define props with TypeScript interfaces
- Use `defineProps<T>()` and `defineEmits<T>()`

### Astro Components

- Use `.astro` extension for static components
- Keep frontmatter minimal
- Use content collections for markdown/MDX content

---

## 📋 Frontmatter Rules

### Required Fields (All Content Pages)

```yaml
title: string       # Page title
description: string # SEO description (150-160 characters)
lang: string        # Language code: 'en', 'es', etc.
```

### YAML Syntax Rules (CRITICAL)

**ALWAYS quote strings containing special characters to prevent YAML parsing errors.**

```yaml
# ❌ WRONG - Will cause YAML parse error
title: How to Use Feature: Step by Step

# ✅ CORRECT - Quote the entire value
title: 'How to Use Feature: Step by Step'
```

**Characters that MUST be quoted:**
- Colon: `:`
- At sign: `@`
- Asterisk: `*`
- Ampersand: `&`
- Hash/Pound: `#`
- Question mark: `?`

---

## 🔄 Git & Deployment Rules

### Before Committing

1. ✅ Run `pnpm run format`
2. ✅ Run `pnpm run lint:scss`
3. ✅ Test with `pnpm run build`
4. ✅ Check routing works for new pages

### Commit Messages

Use conventional commits format:
- `feat: add new feature`
- `fix: correct bug`
- `docs: update documentation`
- `chore: maintenance task`

### Never Commit

- ❌ `.env` files
- ❌ API keys or secrets
- ❌ `node_modules/`
- ❌ `dist/` build output
- ❌ Unformatted code

---

## 🚨 Common Mistakes to Avoid

1. ❌ Using npm/yarn instead of pnpm
2. ❌ Not quoting frontmatter values with special characters
3. ❌ Committing without running format/lint
4. ❌ Hardcoding values instead of using environment variables
5. ❌ Creating React components instead of Vue 3

---

## ✅ Pre-Release Checklist

Before deploying:

- [ ] Build completes without errors
- [ ] No console errors in browser
- [ ] Code formatted and linted
- [ ] No hardcoded API keys
- [ ] All new pages tested

---

**Last Updated:** 2026-01-31

# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Speedcare Services is a React-based website for an NDIS (National Disability Insurance Scheme) provider in Australia. It's a static marketing site with 4 pages: Home, About, Services, and Contact.

## Development Commands

```bash
# Install dependencies
npm install

# Start development server (port 5173, auto-opens browser)
npm run dev

# Build for production (outputs to dist/)
npm run build

# Preview production build locally
npm run preview

# Run ESLint
npm run lint

# Type check only (no emit)
npm run validate
```

## Architecture

### Tech Stack
- React 18 + TypeScript (strict mode enabled)
- Vite 5 (build tool, dev server on port 5173)
- React Router DOM v6 (client-side routing)
- Tailwind CSS 3.3 (styling with custom theme)

### Project Structure

```
src/
├── components/          # Shared UI components
│   ├── Header.tsx      # Navigation with mobile menu
│   ├── Footer.tsx      # Site footer with links
│   ├── Layout.tsx      # Page wrapper (Header + Footer)
│   └── index.ts        # Barrel exports
├── pages/              # Route-level page components
│   ├── HomePage.tsx
│   ├── AboutPage.tsx
│   ├── ServicesPage.tsx
│   └── ContactPage.tsx
├── data/
│   └── mockData.ts     # ALL site content lives here
├── App.tsx             # Router setup with 4 routes
├── main.tsx            # React root entry point
└── index.css           # Global styles + Tailwind directives
```

### Key Architectural Pattern: Content-Driven Pages

**All content is externalized to `src/data/mockData.ts`**. Page components import data from this file and render it. This means:

- To edit text/content: Modify `mockData.ts`, not the page components
- Page components are primarily presentational - they structure and style content from mockData
- Images are referenced as external URLs (Google-hosted), not local files

Example structure in mockData.ts:
- `siteConfig` - Company info, contact details, social links
- `homePage`, `aboutPage`, `servicesPage`, `contactPage` - Page-specific content
- `navigation` - Header and footer navigation links

### Tailwind Configuration

Custom theme extensions in `tailwind.config.js`:

**Colors:**
- `primary` (#00509d), `primary-dark` (#003f88), `primary-deep` (#00296b)
- `accent-gold` (#ffd500), `accent-yellow` (#fdc500)
- `background-light` (#f6f6f8), `background-dark` (#111621)

**Font:** Lexend (Google Fonts) - applied via `font-display` or `font-sans`

Always use these custom colors instead of Tailwind defaults (e.g., `bg-primary` not `bg-blue-600`).

### Icons

Uses Material Symbols Outlined font. Apply icons via:
```tsx
<span className="material-symbols-outlined">icon_name</span>
```

Common icon names used: `settings`, `favorite`, `bolt`, `timer`, `verified`, `account_tree`, `home`, `groups`, `health_and_safety`, `trending_up`, `medical_information`, `self_improvement`, `volunteer_activism`, `commute`.

### Build Configuration

Vite config includes:
- Manual chunk splitting (React/vendor libs separate from app code)
- Source maps enabled in production
- Output directory: `dist/`

### TypeScript Configuration

Strict mode enabled with additional checks:
- `noUnusedLocals: true`
- `noUnusedParameters: true`
- `noFallthroughCasesInSwitch: true`

### ESLint

Extends recommended rules for TypeScript and React Hooks. Key rule: `react-refresh/only-export-components` warns on incorrect export patterns that break Fast Refresh.

## Notes for Development

- No test framework is configured
- No Prettier configuration present
- External images are Google-hosted URLs (not local assets)
- `stitch_screens/` directory contains original HTML designs and PNG screenshots for reference
- Site uses `as const` assertions in mockData.ts for type inference

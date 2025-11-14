# dag0 Website

A Next.js 14 application for the dag0 project, built with React 18, TypeScript, and Tailwind CSS. The site features a centered navigation with a right-aligned language switcher and login area, smooth CSS animations, a dynamic starry background, and bilingual support (English/中文) across all major sections.



![](./images/1.jpg)

## Tech Stack
- Next.js `14.2.0` (App Router)
- React `18`
- TypeScript `^5`
- Tailwind CSS `^3.4`
- ESLint (`eslint-config-next`)
- Lucide Icons (`lucide-react`)
- React Flow (`reactflow`) for the Course DAG visualization

## Features
- Centered desktop navigation; language and login fixed to the right
- Language switching (English/中文) with React Context and centralized translations
- Mock authentication with user state and logout UI
- Starry canvas background animation
- CSS-based fade/scroll animations (no Framer Motion usage in components)
- Responsive layout with Tailwind



## ![](./images/2.jpg)Getting Started
- Prerequisites: Node `>=18`, npm
- Install dependencies: `npm install`
- Development server: `npm run dev` (opens on `http://localhost:3000`, auto-fallback ports)
- Lint: `npm run lint`
- Production build: `npm run build`
- Start production server: `npm run start`

## Project Structure
- `src/app/layout.tsx` – App shell; providers and global UI
- `src/app/page.tsx` – Home page composition
- `src/app/globals.css` – Tailwind layers, custom animations, base styles
- `src/components/*` – UI components (Navigation, Hero, WhyBridge, CourseDAG, StudentWorks, Testimonials, CTA, Footer, BackToTop, StarryBackground)
- `src/contexts/LanguageContext.tsx` – Language context (`useLanguage`) providing `language`, `setLanguage`, and `t()`
- `src/contexts/AuthContext.tsx` – Mock auth context (`useAuth`) providing `user`, `isLoggedIn`, `login`, `logout`
- `src/lib/translations.ts` – Centralized translation keys and helper `getTranslation`

### Directory Tree
```
dag0-website/
├─ src/
│  ├─ app/
│  │  ├─ globals.css
│  │  ├─ layout.tsx
│  │  └─ page.tsx
│  ├─ components/
│  │  ├─ Navigation.tsx
│  │  ├─ Hero.tsx
│  │  ├─ WhyBridge.tsx
│  │  ├─ CourseDAG.tsx
│  │  ├─ StudentWorks.tsx
│  │  ├─ Testimonials.tsx
│  │  ├─ CTA.tsx
│  │  ├─ Footer.tsx
│  │  ├─ BackToTop.tsx
│  │  └─ StarryBackground.tsx
│  ├─ contexts/
│  │  ├─ AuthContext.tsx
│  │  └─ LanguageContext.tsx
│  └─ lib/
│     └─ translations.ts
├─ public/
│  ├─ particles.svg
│  ├─ scroll-animations.js
│  └─ test-functionality.js
├─ .eslintrc.json
├─ next.config.js
├─ tailwind.config.js
├─ postcss.config.js
├─ tsconfig.json
├─ package.json
├─ package-lock.json
├─ README.md
└─ vercel.json
```

## Internationalization
- Translation keys live in `src/lib/translations.ts`
- Use inside client components:
  ```tsx
  'use client'
  import { useLanguage } from '@/contexts/LanguageContext'
  const { t } = useLanguage()
  return <h1>{t('hero.title')}</h1>
  ```
- Add new keys under both `en` and `zh`; if a key is missing, `t(key)` returns the key itself.

## Authentication (Mock)
- `src/contexts/AuthContext.tsx` holds a mock user state
- UI reacts to `isLoggedIn` and shows avatar/name and `logout` button
- Replace `handleLogin` in `Navigation` with your real auth integration when needed

## Styling and Animations
- Tailwind utility classes drive layout and styles
- Custom classes available via `@layer components` in `globals.css` (e.g., `btn-primary`, `btn-secondary`, `card`)
- Animations implemented as CSS keyframes and scroll-triggered transitions

## Course DAG
- `src/components/CourseDAG.tsx` renders a simple DAG with React Flow
- The surrounding text is localized using `t('courseDAG.*')`

## Accessibility
- Buttons and interactive elements include accessible labels (e.g., BackToTop uses translated `aria-label`)
- Focus and hover states provided by Tailwind utilities

## Deployment
- Build with `npm run build`; serve with `npm run start`
- Suitable for Vercel or any Node hosting that supports Next.js 14

## Build and Run
- Compile production bundle: `npm run build`
- Run development server: `npm run dev`
- Run production server after build: `npm run start`
- Lint the project: `npm run lint`
- Requirements: Node `>=18`

## Secondary Development Guide
- Client components: add `'use client'` at the top when using hooks or context.
- Internationalization: use `useLanguage().t('key')`; add keys to `src/lib/translations.ts` for both `en` and `zh`.
- Navigation layout: keep main menu centered; language switcher and login area on the right.
- Styling: prefer Tailwind utilities; reuse component classes from `globals.css` (`btn-primary`, `btn-secondary`, `card`).
- Images: prefer `next/image` for optimization; avoid raw `<img>` where possible.
- Contexts: extend `AuthContext` for real auth integration; avoid prop drilling by using contexts.
- Performance: animations are CSS-based; avoid heavy runtime animation libs unless necessary.
- Quality checks: run `npm run lint` and `npm run build` before pushing changes.
- New pages: create under `src/app` using the App Router conventions.

## Notes
- `framer-motion` is present in `dependencies` but not used in components; animations are CSS-based
- Node `>=18` is required (see `package.json` engines)
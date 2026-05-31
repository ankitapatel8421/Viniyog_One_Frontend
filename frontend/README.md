# Viniyog ONE

**India's AI Investing Companion** — a modern marketing website for young Indians who want financial clarity before financial products.

Built with Next.js, TypeScript, Tailwind CSS, and shadcn/ui.

---

## Features

- **Landing page** with hero, product value props, how-it-works flow, learning highlights, tools, partners marquee, founder message, and CTA
- **Responsive layout** with sticky header navigation and full footer
- **Page-based routing** — Home live; About, Portfolio, Education, Career, and Download show coming-soon sections
- **Configurable content** — copy, nav, footer, and assets centralized in `src/config/site.ts`
- **Production-ready stack** — App Router, Server Components, optimized fonts and images

---

## Tech Stack

| Category | Technology |
|----------|------------|
| Framework | [Next.js 16](https://nextjs.org) (App Router, Turbopack) |
| UI | [React 19](https://react.dev) |
| Language | [TypeScript 5](https://www.typescriptlang.org) |
| Styling | [Tailwind CSS 4](https://tailwindcss.com) |
| Components | [shadcn/ui](https://ui.shadcn.com) (Base UI + Lucide icons) |
| Fonts | [Geist](https://vercel.com/font) via `next/font` |

---

## Getting Started

### Prerequisites

- **Node.js** 20.x or later (22+ recommended)
- **npm** 10+

### Installation

```bash
git clone <your-repo-url>
cd viniyogone
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Production build

```bash
npm run build
npm run start
```

### Lint

```bash
npm run lint
```

---

## Routes

| Route | Status |
|-------|--------|
| `/` | Home (full landing page) |
| `/about` | Coming soon |
| `/portfolio` | Coming soon |
| `/education` | Coming soon |
| `/career` | Coming soon |
| `/download` | Coming soon |

---

## Project Structure

```
viniyogone/
├── public/
│   └── images/              # Static assets (logo, coin, hero, etc.)
├── src/
│   ├── app/                 # Next.js App Router
│   │   ├── layout.tsx       # Root layout (header + footer)
│   │   ├── page.tsx         # Home route (/)
│   │   ├── home/            # Home page composition
│   │   ├── about/
│   │   ├── portfolio/
│   │   ├── education/
│   │   ├── career/
│   │   └── download/
│   ├── components/
│   │   ├── layout/          # SiteHeader, SiteFooter
│   │   ├── sections/
│   │   │   ├── home/        # Landing page sections
│   │   │   ├── about/       # Per-page sections (coming soon)
│   │   │   ├── shared/      # Shared section UI
│   │   │   └── ...
│   │   └── ui/              # shadcn/ui primitives
│   ├── config/
│   │   └── site.ts          # Site copy, nav, footer, section content
│   └── lib/
│       ├── utils.ts         # cn() helper
│       └── section-styles.ts
└── components.json          # shadcn/ui config
```

### How pages are organized

Each route follows the same pattern:

1. **`src/app/<page>/page.tsx`** — Route entry + metadata  
2. **`src/app/<page>/<page>-page.tsx`** — Composes sections for that page  
3. **`src/components/sections/<page>/`** — Section components for that page  

**Home example:** `app/page.tsx` → `app/home/home-page.tsx` → `components/sections/home/*`

**About example (coming soon):** `app/about/page.tsx` → `app/about/about-page.tsx` → `components/sections/about/coming-soon-section.tsx`

When you build a real page, add new section files under `components/sections/<page>/` and import them in `<page>-page.tsx` (same as Home).

---

## Configuration

Edit **`src/config/site.ts`** for:

- Site name, URL, and metadata-related copy  
- Header navigation and assets (`headerAssets`)  
- Hero, features, tools, footer, and upcoming page messages  
- Partner marquee and founder content  

### Replace images

Place files under `public/images/` and update paths in `site.ts`:

```ts
export const headerAssets = {
  logo: "/images/header/Viniyog-logo.png",
  coin: "/images/header/coin.png",
  profile: "/images/header/your-profile.png",
};
```

### Add shadcn components

```bash
npx shadcn@latest add <component-name>
```

---


## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server with Turbopack |
| `npm run build` | Create production build |
| `npm run start` | Run production server |
| `npm run lint` | Run ESLint |

---

## Contributing

1. Create a feature branch from `main`  
2. Make changes following the existing folder and naming conventions  
3. Run `npm run build` and `npm run lint` before opening a PR  

---


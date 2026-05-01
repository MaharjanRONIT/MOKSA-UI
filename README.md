A luxury minimalist e-commerce storefront inspired by brands like COS and The Row. Moksa pairs a refined, editorial shopping experience with a dark, focused admin dashboard for managing the catalog and operations.

## Overview

Moksa is a single-page React application that includes:

- **Storefront** — home, shop/collection, product detail, about, contact, account, and authentication pages.
- **Admin dashboard** — overview, products, orders, customers, team, discounts, and settings.
- **Design system** — warm ivory background, charcoal text, Cormorant Garamond serif headings, DM Sans body, hairline dividers, ghost buttons, and underline form inputs.

## Tech Stack

- **Framework:** React 18 + Vite 5 (JSX)
- **Styling:** Tailwind CSS 3 with HSL semantic tokens (see `src/index.css`)
- **Routing:** React Router v6
- **UI primitives:** Radix UI + shadcn-style components in `src/components/ui`
- **State / data:** TanStack Query
- **Animation:** Framer Motion 11.18.2
- **Icons:** lucide-react
- **Testing:** Vitest + Testing Library, Playwright for e2e

## Project Structure

```
src/
├── assets/              # Images (hero, campaign, products)
├── components/
│   ├── common/          # GhostButton, UnderlineInput, Divider, ...
│   ├── layout/          # Navbar, Footer, PageShell, AdminLayout, ...
│   ├── product/         # ProductCard, ProductGrid
│   └── ui/              # shadcn primitives
├── data/
│   └── products.js      # Static product catalog
├── pages/
│   ├── Index.jsx        # Home
│   ├── Shop.jsx
│   ├── ProductDetail.jsx
│   ├── About.jsx, Contact.jsx, Account.jsx
│   ├── Login.jsx, Signup.jsx
│   └── admin/           # Dashboard, Products, Orders, Customers, Team, Discounts
├── routes/AppRoutes.jsx # Route definitions
├── hooks/               # use-mobile, use-toast
├── lib/utils.js
├── index.css            # Design tokens + base styles
└── main.jsx             # App entry
```

## Getting Started

### Prerequisites
- Node.js 18+ and npm (or bun/pnpm)

### Install & run

```bash
npm install
npm run dev
```

The dev server starts on [http://localhost:8080](http://localhost:8080).

### Other scripts

| Script | Description |
| --- | --- |
| `npm run dev` | Start the Vite dev server |
| `npm run build` | Production build |
| `npm run build:dev` | Development-mode build |
| `npm run preview` | Preview the production build |
| `npm run lint` | Run ESLint |
| `npm run test` | Run unit tests with Vitest |
| `npm run test:watch` | Watch-mode tests |

## Routing

| Path | Page |
| --- | --- |
| `/` | Home |
| `/shop` | Collection grid with category filters |
| `/product/:id` | Product detail |
| `/about`, `/contact` | Brand pages |
| `/login`, `/signup`, `/account` | Auth + account |
| `/admin` | Admin overview |
| `/admin/products` | Catalog management |
| `/admin/orders` | Orders |
| `/admin/customers` | Customers |
| `/admin/team` | Team / staff |
| `/admin/discounts` | Promotions |

## Design System

All colors are defined as HSL CSS variables in `src/index.css` and surfaced through Tailwind in `tailwind.config.js`. **Never hard-code colors in components** — use semantic tokens such as `bg-background`, `text-foreground`, `border-border`, `text-muted-foreground`, `bg-accent`, etc.

Highlights:

- **Background:** warm ivory (`--background: 37 27% 94%`)
- **Foreground:** near-black charcoal
- **Accent neutrals:** sand, taupe, stone
- **Admin theme:** dedicated dark tokens (`--admin-bg`, `--admin-sidebar`, `--admin-card`, ...)
- **Typography:** Cormorant Garamond (headings) + DM Sans (body), loaded from Google Fonts
- **Reusable classes:** `.btn-ghost`, `.btn-ghost-sm`, `.btn-text`, `.input-underline`, `.nav-link`, `.section-padding`, `.admin-card`

## Adding Images

Place new images in `src/assets/` and import them with the `@/` alias:

```jsx
import product5 from "@/assets/product-5.jpg";
```

Then reference the imported variable (no quotes) in `src/data/products.js` or any component.

## Testing

- **Unit / component:** `npm run test` (Vitest + Testing Library, jsdom environment)
- **End-to-end:** Playwright is configured via `playwright.config.ts` and `playwright-fixture.js`

## Building for Production

```bash
npm run build
npm run preview
```

The built assets are emitted to `dist/`.

## Conventions

- React **JSX only** (no TypeScript files in app code).
- **Tailwind only** for styling — no other UI libraries beyond the included shadcn/Radix primitives.
- Mobile-first responsive design.
- Keep components small and presentational; share primitives via `src/components/common`.

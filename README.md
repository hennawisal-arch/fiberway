# Fibreway Apparel Sourcing — MERN Stack Project

A full-stack apparel sourcing agency website with a role-based dashboard
(admin / sales agent / buyer), built with React (Vite), Node/Express, and
MongoDB.

This project is an **original build inspired by the apparel sourcing agency
business model** (sourcing, product development, quality assurance, and
production management services). All copy and branding are original — no
real company's name, logo, or written content were copied. Product/factory
photography uses free, properly licensed stock photos (Unsplash License —
free for commercial use, no attribution required) as placeholders; a few
spots still use generated SVG illustrations. See "Images" below for how to
swap any of these for the client's real photography.

## Project Structure

```
fibreway/
├── client/          React frontend (Vite)
│   └── src/
│       ├── api/             Axios client + API functions
│       ├── components/      Small components, each with its own .css
│       │   ├── layout/       Navbar, Footer, PublicLayout
│       │   ├── home/         Hero, ProcessSection, WhyChooseUs, etc.
│       │   ├── about/ services/ products/ quote/ contact/
│       │   ├── common/       Button, Badge, StageTracker, FabricVisual
│       │   └── dashboard/    DashboardLayout, shared/, admin/, agent/, buyer/
│       ├── pages/            Top-level pages that assemble components
│       │   └── dashboard/    Role-based dashboard pages
│       └── context/          AuthContext (demo role-switcher)
└── server/          Express + MongoDB backend
    ├── models/       User, Product, Quote, Order, Message
    ├── routes/       REST API routes per resource
    ├── middleware/    JWT auth scaffolding (ready, not yet wired to frontend)
    └── seed.js        Sample data for demoing the app immediately
```

## Getting Started

### 1. Backend

```bash
cd server
npm install
cp .env.example .env     # edit MONGO_URI / JWT_SECRET if needed
npm run seed              # populates sample users, products, quotes, orders
node server.js            # starts API on http://localhost:5000
```

You'll need a running MongoDB instance — either local
(`mongodb://localhost:27017/fibreway`) or a free MongoDB Atlas cluster
(update `MONGO_URI` in `.env` accordingly).

Seed login credentials (all use password `password123`):
- Admin: `admin@fibreway.com`
- Agent: `rafiq@fibreway.com` / `nadia@fibreway.com`
- Buyer: `james@northlanebrands.com` / `sofia@aldoretail.it`

### 2. Frontend

```bash
cd client
npm install
npm run dev                # starts Vite dev server on http://localhost:5173
```

The Vite dev server proxies `/api` requests to `http://localhost:5000`
(configured in `vite.config.js`), so make sure the backend is running first.

Visit `/login` and sign in with a seed account (e.g. `admin@fibreway.com` /
`password123`) to reach the dashboard — it now requires a real session.

## What's Implemented

**Public site:** Home, About, Services, Products (live-filtered catalog from
the API), Quote Request form (posts to the backend), Contact.

**Dashboard** (`/dashboard`, role-aware):
- Admin: Overview analytics, Quotes & Leads management, Orders management
  with stage control, Catalog management (add/deactivate products), Team &
  Buyers list.
- Agent: Overview, assigned Leads, assigned Orders, Messages.
- Buyer: Overview, My Quote Requests, My Orders with live production-stage
  tracking, Messages with their agent.

**Backend:** Full REST API for users, products, quotes, orders (with stage
history), and messages. Password hashing (bcrypt), JWT issuing, and
`requireAuth` / `requireRole` middleware are implemented and actively
enforced on protected routes (see "Authentication" below).

## Authentication

Real authentication is now wired end-to-end:

- **Backend**: `/api/auth/login` verifies the password (bcrypt) and returns a
  JWT plus the user's profile. `requireAuth` middleware verifies that token
  on every protected route; `requireRole(...)` further restricts certain
  routes to specific roles (e.g. only `admin` can write to the catalog,
  only `admin`/`agent` can list all orders). Buyers can only ever fetch
  their own orders/quotes — the backend checks the token's user id against
  the resource's owner, not just the role.
- **Frontend**: `AuthContext` calls `/api/auth/login`, stores the returned
  JWT in `sessionStorage` (cleared when the tab closes — a deliberate
  trade-off favoring security over "remember me" convenience), and restores
  the session on page refresh by calling `/api/users/me`. The axios client
  (`src/api/client.js`) attaches the token to every request automatically.
  `/dashboard` is wrapped in `ProtectedRoute`, which redirects to `/login`
  if there's no valid session; individual dashboard pages are further
  restricted by `RoleGuard` based on the logged-in user's role.

To log in, seed the database first (`npm run seed` in `server/`) and use
any of the seed accounts listed there — e.g. `admin@fibreway.com` /
`password123`.

**Things to harden before a real production launch:** add password reset
and account-creation flows for new buyers (currently `/api/auth/register`
exists but isn't connected to a frontend form), add rate limiting on the
login endpoint, and consider httpOnly cookies instead of `sessionStorage`
if you want protection against XSS-based token theft.

## Images

`src/components/common/FabricVisual.jsx` is the single place that controls
all product/factory imagery across the site. It currently points to five
free-license stock photos hosted on Unsplash's CDN (loaded directly by
URL, so no files need to live in this repo):

- `factory` — sewing floor (used in Hero/About)
- `knitwear` — folded sweaters (used for Knitwear category)
- `rack` — hanging t-shirts (used for T-Shirts/Hoodies categories)
- `fabricRolls` — stacked fabric rolls (used on Services banner, Woven Garments category)
- `foldedDetail` — close-up folded garment (used for Private Label category)

A few category slots (`folded`, `thread`, `tag`) still use generated SVG
illustrations as a lighter-weight fallback style.

**To use the client's real photography instead:** replace the URL string
for any key in the `PHOTOS` object with a path to an uploaded image (e.g.
`/images/factory-floor.jpg` placed in `client/public/images/`), or with a
new external URL. The rest of the app calls `<FabricVisual variant="..." />`
and never needs to change.

## Design System

Colors, type, and the recurring "production stage tracker" signature element
are defined in `client/src/index.css` (CSS variables) and
`components/common/StageTracker.jsx`. See inline comments for the rationale.

## Deployment

See `DEPLOYMENT.md` for a full step-by-step guide to deploying this project
(MongoDB Atlas + Render + Vercel, all free-tier to start).

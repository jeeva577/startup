# Aethera Studio — Digital Agency & Technology Startup Platform

A modern, responsive digital agency and technology startup website built with **Next.js 16 (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS v4**, and **Framer Motion**. Includes five dedicated service practices, an interactive 3D hero visualization, filterable portfolio showcase, 6-stage delivery process, validated contact form with optional SMTP email notifications, and a protected Admin CMS dashboard.

---

## Key Features

- **Modern Agency UI & Dark/Light Theme:** Obsidian dark-first aesthetic with glassmorphism, custom interactive `<canvas>` 3D orbital lattice in the hero, smooth scroll reveals, and a persistent Dark/Light theme toggle.
- **Five Core Service Categories & Detail Pages (`/services`, `/services/[slug]`):**
  - `SERVICE 01` – Branding & Brand Design
  - `SERVICE 02` – Website & Software Development
  - `SERVICE 03` – Web & Social Media Management
  - `SERVICE 04` – Product Visualization & Video Production
  - `SERVICE 05` – Digital Marketing, AI & Automation
- **Filterable Portfolio (`/portfolio`):** Category filtering (`Branding`, `Web Development`, `Social Media`, `3D Visualization`, `Digital Marketing`) with case concept modals and `Sample / Demo` badges.
- **Six-Stage Process (`/process`):** Interactive workflow across *Discover, Strategize, Design, Develop, Launch, and Optimize*.
- **About Us (`/about`):** Mission, vision, approach, core values, editable team profiles, and transparent studio metrics/KPI slots.
- **Validated Contact Form (`/contact`):** Client + server Zod validation (`POST /api/contact`), backend persistence in `data/cms.json`, optional Nodemailer SMTP email dispatch, and a floating WhatsApp contact CTA.
- **Protected Admin CMS (`/admin`):** Server-side HMAC-SHA256 HTTP-only cookie authentication (`/api/admin/auth`) to manage enquiries, site content, team profiles, services, portfolio projects, and testimonials.

---

## Tech Stack

- **Framework:** Next.js `16.5.0` (App Router, Turbopack)
- **UI & Language:** React `19.3.1`, TypeScript `^5`
- **Styling:** Tailwind CSS `4.3.3` (`@tailwindcss/turbopack`)
- **Animations & Icons:** Framer Motion `^15.0.1`, Lucide React `^1.88.0`
- **Validation & Email:** Zod `^4.6.7`, Nodemailer `^10.6.4`
- **Linting:** ESLint `^10` (`eslint-config-next`)

---

## Project Structure

```text
├── public/
│   └── images/                 # Bespoke showcase images for all 5 service categories
├── src/
│   ├── app/
│   │   ├── about/              # About Us page
│   │   ├── admin/              # Protected Admin CMS page
│   │   ├── api/                # Contact, public content, and admin API routes
│   │   ├── contact/            # Contact Us page
│   │   ├── portfolio/          # Portfolio page with category filters
│   │   ├── process/            # 6-stage workflow page
│   │   ├── services/           # Services overview + dynamic [slug] detail pages
│   │   ├── globals.css         # Tailwind v4 theme variables & utilities
│   │   └── layout.tsx          # Root layout, fonts, navbar, footer & WhatsApp CTA
│   ├── components/             # Reusable UI, hero 3D canvas, forms & admin components
│   └── lib/                    # Auth, CMS JSON store, mailer, types & default data
├── .env.example                # Environment variable template
├── next.config.ts              # Next.js + Turbopack CSS loader config
└── package.json
```

---

## Getting Started

### 1. Install Dependencies

```bash
npm install
```

*(On Windows PowerShell if script execution is restricted, use `npm.cmd install`.)*

### 2. Configure Environment Variables

Copy `.env.example` to `.env.local` and set your own admin credentials and session secret:

```env
ADMIN_EMAIL=admin@agency.local
ADMIN_PASSWORD=your-strong-password
SESSION_SECRET=replace-with-at-least-32-random-characters

# Optional SMTP settings for contact form email notifications
SMTP_HOST=
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=
SMTP_PASS=
MAIL_FROM=
CONTACT_TO_EMAIL=
REQUIRE_SMTP=false
```

> **Note:** Restart the dev server whenever you edit `.env.local`.

### 3. Run Locally

```bash
npm run dev
# Windows PowerShell: npm.cmd run dev
```

Open:
- **Website:** [http://localhost:3000](http://localhost:3000)
- **Admin CMS:** [http://localhost:3000/admin](http://localhost:3000/admin)

### 4. Production Build & Lint

```bash
npm run lint
npm run build
npm run start
```

---

## Manual GitHub Upload Checklist

If you are uploading this project manually to GitHub (via the browser or Git), **do NOT upload** the following local/sensitive folders and files:

- `.env.local` (contains your private admin password and session secret — only upload `.env.example`)
- `node_modules/` (installed automatically via `npm install`)
- `.next/` (generated during `npm run build`)
- `data/` (optional — exclude if it contains private test enquiries; the app automatically seeds `data/cms.json` on first run)

### Recommended Git Push Commands

```bash
git init
git add .
git commit -m "Initial commit: Digital agency website and Admin CMS"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```

*(`.gitignore` is already configured to exclude `.env*`, `node_modules`, and `.next` when pushing with Git.)*

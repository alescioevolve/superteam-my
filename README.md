# Superteam Malaysia

The official digital hub for **Superteam Malaysia** — connecting builders, creators, and innovators in the Malaysian Solana ecosystem.

![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-Strict-3178C6?logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?logo=tailwindcss)
![Supabase](https://img.shields.io/badge/Supabase-Backend-3FCF8E?logo=supabase)
![Solana](https://img.shields.io/badge/Solana-Web3-9945FF?logo=solana)

---

## Overview

Superteam Malaysia is a modern Web3 community platform built with Next.js 16, featuring:

- **Cinematic scroll experience** with parallax depth, staggered animations, and Malaysian batik-inspired SVG patterns
- **Interactive Malaysia ecosystem map** — SVG map with per-state tooltips showing member count, events, and local community leads
- **"Proof of Community" badge system** — metallic gradient achievement badges (Hackathon Winner, Core Contributor, Superteam Earner, DAO Voter, OG Member) with shimmer animations
- **Full CMS admin panel** backed by Supabase with CRUD for members, events, and partners
- **Luma event integration** — live event data with RSVP links
- **Dark/Light mode** with system preference detection and localStorage persistence
- **Fully responsive** — optimized for mobile (375px), tablet (768px), and desktop (1440px+)

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| **Framework** | [Next.js 16](https://nextjs.org/) (App Router, Server Components, Turbopack) |
| **Language** | TypeScript (strict mode) |
| **Styling** | [Tailwind CSS v4](https://tailwindcss.com/) with CSS custom properties |
| **Animations** | [Framer Motion](https://www.framer.com/motion/) (scroll, layout, gesture) |
| **Backend/CMS** | [Supabase](https://supabase.com/) (PostgreSQL + Auth + Storage + RLS) |
| **Fonts** | Plus Jakarta Sans (headings) + Inter (body) via `next/font/google` |
| **Validation** | [Zod v4](https://zod.dev/) for API input validation |
| **Web3** | `@solana/web3.js` for wallet integration |
| **Icons** | [Lucide React](https://lucide.dev/) |

---

## Project Structure

```
superteam-my/
├── public/                          # Static assets
├── src/
│   ├── app/
│   │   ├── layout.tsx               # Root layout (fonts, metadata, providers)
│   │   ├── page.tsx                  # Landing page (10 animated sections)
│   │   ├── members/page.tsx          # Member directory with search & filters
│   │   ├── admin/                    # CMS admin panel
│   │   │   ├── page.tsx              # Dashboard with stats overview
│   │   │   ├── members/page.tsx      # Member management
│   │   │   ├── events/page.tsx       # Event management
│   │   │   └── partners/page.tsx     # Partner management
│   │   ├── api/newsletter/route.ts   # Newsletter subscription endpoint
│   │   ├── not-found.tsx             # Custom 404 page
│   │   ├── error.tsx                 # Error boundary
│   │   ├── loading.tsx               # Loading state
│   │   └── globals.css               # Design system & Tailwind v4 theme
│   ├── components/
│   │   ├── landing/                  # Hero, Mission, Stats, Events,
│   │   │                             # MembersSpotlight, Partners, WallOfLove,
│   │   │                             # FAQ, JoinCTA, BatikPattern
│   │   ├── layout/                   # Navbar, Footer
│   │   └── shared/                   # ThemeProvider, ScrollProgress,
│   │                                 # MalaysiaMap, SectionHeading
│   ├── hooks/                        # useAnimatedCounter
│   ├── lib/
│   │   ├── supabase/                 # Client & server Supabase instances
│   │   ├── animations.ts            # Framer Motion variant library
│   │   ├── constants.ts             # Site config, nav links, skill colors
│   │   └── utils.ts                 # cn(), formatDate, slugify
│   ├── types/                        # TypeScript interfaces
│   └── data/                         # Sample data (members, events, partners, FAQ)
├── supabase/
│   └── migrations/
│       └── 001_initial_schema.sql    # Full database schema (8 tables + RLS)
├── .env.local.example                # Environment variables template
├── next.config.ts
└── tailwind.config.ts
```

---

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn
- Supabase project (free tier works)

### Installation

```bash
# Clone the repository
git clone https://github.com/your-username/superteam-my.git
cd superteam-my

# Install dependencies
npm install

# Set up environment variables
cp .env.local.example .env.local
# Edit .env.local with your Supabase credentials
```

### Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `NEXT_PUBLIC_SUPABASE_URL` | Yes | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Yes | Supabase anonymous/public key |
| `SUPABASE_SERVICE_ROLE_KEY` | Yes | Supabase service role key (server-side only) |
| `LUMA_API_KEY` | No | Luma API key for live event integration |
| `NEXT_PUBLIC_SITE_URL` | No | Site URL (defaults to `http://localhost:3000`) |

### Database Setup

Run the migration against your Supabase project:

```bash
# Using Supabase CLI
supabase db push

# Or manually run the SQL in supabase/migrations/001_initial_schema.sql
# via the Supabase dashboard SQL editor
```

The schema creates 8 tables with Row Level Security:
- `members` — Member directory
- `member_badges` — On-chain verification badges
- `events` — Event listings (Luma integration)
- `partners` — Partner logos & links
- `testimonials` — Wall of Love quotes
- `site_content` — CMS-editable content (JSONB)
- `stats` — Animated counter values
- `newsletter_subscribers` — Email subscriptions

### Development

```bash
# Start development server (Turbopack)
npm run dev

# Type check
npx tsc --noEmit

# Lint
npm run lint

# Production build
npm run build

# Start production server
npm start
```

---

## Key Features

### 1. Interactive Malaysia Ecosystem Map

Custom SVG map of Malaysia (Peninsular + East Malaysia) with 16 states/territories. Each region displays member count and event activity via glassmorphic tooltips on hover. Active regions pulse with accent glow. Gracefully degrades to an expandable region list on mobile.

### 2. Proof of Community Badge System

Members display verified achievement badges with metallic gradient styling and shimmer animations:

| Badge | Description |
|-------|-------------|
| Superteam Earner | Completed bounties on Superteam Earn |
| Hackathon Winner | Won a Solana hackathon |
| Core Contributor | Active contributor to the ecosystem |
| DAO Voter | Participated in governance votes |
| OG Member | Early community member |

### 3. Cinematic Scroll Narrative

Multi-layer parallax hero with animated Malaysian batik-inspired geometric SVG patterns (pucuk rebung diamond motifs). Choreographed stagger animations between sections with scroll progress indicator.

### 4. Dark/Light Theme

Full theme support with:
- System preference detection (`prefers-color-scheme`)
- localStorage persistence
- Smooth CSS transitions between themes
- Glassmorphism adapts to both modes

### 5. CMS Admin Panel

Full content management at `/admin` with:
- Dashboard with stats overview
- Member CRUD with skill badges and spotlight toggle
- Event management with Luma integration
- Partner logo management
- All backed by Supabase with RLS policies

---

## Design System

### Color Palette

```
Background:  #0a0a0f (primary), #12121a (cards), #1a1a2e (sections)
Accent:      #00d4aa (Superteam cyan-green), #7c3aed (Solana purple)
Malaysia:    #f5a623 (gold), #cc0001 (red)
Text:        #f0f0f5 (primary), #a0a0b0 (secondary), #606078 (tertiary)
Glass:       rgba(255,255,255,0.05) bg + rgba(255,255,255,0.08) border
```

### Typography

- **Headings**: Plus Jakarta Sans (700/600 weight)
- **Body**: Inter (400 weight)
- Fluid sizing with `clamp()` for responsive scaling

### Glassmorphism Pattern

```css
background: rgba(255, 255, 255, 0.05);
backdrop-filter: blur(16px);
border: 1px solid rgba(255, 255, 255, 0.08);
border-radius: 16px;
```

---

## Animation Strategy

All animations use `transform` and `opacity` only for 60fps performance:

- Hero: staggered word reveal + parallax layers
- Section reveals: fade-in + translateY on scroll (`useInView`)
- Stats counters: count-up from 0 on intersection
- Member cards: 3D Y-axis flip on hover
- Partner logos: grayscale-to-color + scale on hover
- Navbar: transparent to glassmorphism on scroll
- Map regions: pulse glow on hover
- Badge shimmer: metallic highlight sweep
- `prefers-reduced-motion` respected everywhere

---

## Performance

- Server Components for initial data fetching
- Static generation for all public pages
- Turbopack for fast development builds
- Self-hosted fonts via `next/font` (zero layout shift)
- `will-change` applied only during active animations
- Lazy-loaded below-fold sections

---

## Deployment

### Vercel (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Set environment variables in Vercel dashboard
```

### Other Platforms

The project is a standard Next.js application and can be deployed on any platform supporting Node.js 18+.

---

## API Routes

### POST `/api/newsletter`

Subscribe to the newsletter.

**Request body:**
```json
{ "email": "user@example.com" }
```

**Success response (200):**
```json
{ "message": "Successfully subscribed!" }
```

**Error response (400):**
```json
{ "error": "Invalid email address" }
```

---

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## License

This project is built for the Superteam Malaysia community.

---

Built for the Malaysian Solana ecosystem.

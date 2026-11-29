# BuildHome BD — Real Estate & Construction Platform

A full-stack real estate and construction management platform built with **Next.js 16**, **Three.js**, **Prisma**, and **Tailwind CSS**. Features material e-commerce, project tracking, site visit scheduling, role-based dashboards, dealer/reseller system, and PDF report generation.

## Features

### Public Website
- **Three.js 3D hero** with animated floating buildings
- **Material shop** with category filters, search, and sorting
- **Daraz-style product detail** page (3-column layout: image gallery + product details + delivery/seller info)
- Project gallery, services, cost estimator, quote request, contact form
- Shopping cart with checkout

### Role-Based Dashboards (6 roles)
| Role | Dashboard Features |
|------|-------------------|
| **Admin** | Full management: products, categories, orders, projects, site visits, quotes, dealers, users, roles & permissions, finance, reports, uploads, settings |
| **Customer** | Orders, order tracking, invoices (PDF), quote requests, profile |
| **Project Client** | Project progress bars, stage timelines, media timeline, payments/due tracking, BDT/USD toggle, chat |
| **Site Engineer** | Task/stage CRUD, site visit CRUD (create/schedule/complete/save-draft), site reports, media upload, profile |
| **Dealer/Reseller** | Assigned products, create sales, commission tracking, sales history, profile |
| **Visitor** | Browse public site |

### Admin Panel (14 sections with granular permissions)
- **Dashboard** — sales, alerts, revenue charts
- **Products** — full CRUD
- **Categories** — full CRUD
- **Orders** — status management
- **Projects** — create, assign, track
- **Site Visits** — schedule, assign engineer, manage
- **Quote Requests** — admin can create quotes from scratch
- **Dealers** — assign products, set commission, view sales
- **Users** — manage all users
- **Roles & Permissions** — create admins with selective permissions (14 granular permissions as checkboxes)
- **Accounts & Finance** — earnings, dues, net profit, revenue charts, record payments
- **Reports** — generate and print PDF reports
- **File Uploads** — PDF, Excel, image support
- **Settings** — platform configuration

### PDF Report System
Server-side PDF generation with:
- Company header (name, address, phone, email, website)
- Report data (site visits, invoices, estimates, dealer sales)
- Privacy policy & terms
- Signature section for both parties

### Dealer/Reseller System
- Admin assigns products to dealers with custom pricing and commission
- Dealers get their own dashboard to sell assigned products
- Track sales, commission, and profit in real-time

## Technology Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript 5 |
| Styling | Tailwind CSS 4 + shadcn/ui (New York) |
| 3D Graphics | Three.js + @react-three/fiber + @react-three/drei |
| Database | Prisma ORM (SQLite) |
| Charts | Recharts |
| PDF | pdfkit |
| State | Zustand |
| Animations | Framer Motion |
| Icons | Lucide React |

## Getting Started

### Prerequisites
- Node.js 18+ or Bun
- A GitHub account (to clone this repo)

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/khairulhub/reall_state_house_holding_project.git
cd reall_state_house_holding_project

# 2. Install dependencies
bun install
# or: npm install

# 3. Set up the database
bun run db:push
bunx tsx prisma/seed.ts
# or: npx tsx prisma/seed.ts

# 4. Start the development server
bun run dev
# or: npm run dev

# 5. Open http://localhost:3000
```

## Demo Login Accounts

All accounts use password: `123456`

| Email | Role | Access Level |
|-------|------|-------------|
| admin@buildhome.com | Super Admin | All 14 permissions |
| manager@buildhome.com | Sales Manager | 4/14 permissions (limited) |
| customer@buildhome.com | Customer | Orders & invoices |
| client@buildhome.com | Project Client | Project tracking & payments |
| engineer@buildhome.com | Site Engineer | Site visits, stage CRUD, reports |
| dealer@buildhome.com | Dealer/Reseller | Sell assigned products, track commission |

## Project Structure

```
src/
├── app/
│   ├── api/           # 25 API routes (auth, products, orders, projects, quotes, site-visits, dealer, payments, finance, uploads, reports/pdf, etc.)
│   ├── layout.tsx     # Root layout
│   ├── page.tsx       # Main entry (Zustand view router)
│   └── globals.css    # Tailwind theme (amber/orange construction palette)
├── components/
│   ├── public/        # 9 public site pages (home, shop, product detail, projects, etc.)
│   ├── dashboard/     # 6 role dashboards + shared shell + avatar upload
│   ├── admin/         # 14 admin panel sections
│   ├── ui/            # 40 shadcn/ui components
│   └── media-gallery.tsx  # Reusable photo/video component
├── lib/
│   ├── auth.ts        # Session management + 14 permission definitions
│   ├── store.ts       # Zustand store (auth, views, cart)
│   ├── api.ts         # Client API helpers
│   ├── db.ts          # Prisma client
│   └── utils.ts       # Utilities
└── hooks/             # Custom React hooks
prisma/
├── schema.prisma      # 20 database models
└── seed.ts            # Seed data
```

## Database Models

User, Category, Product, Order, OrderItem, QuoteRequest, SiteVisit, Project, ProjectStage, EngineerReport, MaterialLog, Payment, Message, FileUpload, Review, ActivityLog, DealerAssignment, DealerSale, DealerSaleItem

## License

This project is for educational/demonstration purposes.

## Author

Built as a full-stack real estate & construction management platform.

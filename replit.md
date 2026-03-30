# BD F-Commerce Tracker Pro

## Overview

A modern, production-ready order management dashboard for Bangladesh Facebook/WhatsApp/Instagram sellers (F-Commerce). Built with TypeScript, React, Express, and PostgreSQL.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **Frontend**: React + Vite + Tailwind CSS + shadcn/ui
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Auth**: Session-based (express-session + bcryptjs)
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (ESM bundle)
- **State management**: React Query (@tanstack/react-query)
- **Forms**: react-hook-form + @hookform/resolvers
- **Routing**: Wouter

## Features

- **Landing page**: Bengali-language marketing page showcasing features, how-it-works, testimonials, CTA
- **Authentication**: Username/password login + Phone OTP login + Google OAuth + Facebook OAuth
- **Phone OTP**: Session-based OTP (dev mode returns code in response; prod uses Twilio env vars)
- **Social OAuth**: Raw OAuth2 flow for Google & Facebook (no Passport.js dependency)
- **Dashboard**: Stats cards (total orders, revenue, paid/pending), recent orders table
- **Orders page**: Filterable & searchable orders table with actions
- **Create Order**: Modal dialog with all order fields
- **Invoice view**: Full order details with print/download support
- **PDF Invoice**: Programmatic vector PDF via `@react-pdf/renderer`
- **Mark as Paid**: One-click payment status update
- **Delete Order**: Remove orders with confirmation
- **CSV Export**: Download all orders as a CSV file
- **Source channels**: Messenger, Facebook Page, WhatsApp, Instagram, Phone Call
- **Payment methods**: bKash, Nagad, COD, Bank Transfer
- **Currency**: Bangladeshi Taka (৳ / BDT)

## Structure

```text
artifacts-monorepo/
├── artifacts/
│   ├── api-server/         # Express API server
│   └── fcommerce-tracker/  # React + Vite frontend
├── lib/
│   ├── api-spec/           # OpenAPI spec + Orval codegen config
│   ├── api-client-react/   # Generated React Query hooks
│   ├── api-zod/            # Generated Zod schemas from OpenAPI
│   └── db/                 # Drizzle ORM schema + DB connection
│       └── src/schema/
│           ├── users.ts    # Users table
│           └── orders.ts   # Orders table
├── scripts/                # Utility scripts
├── pnpm-workspace.yaml
├── tsconfig.base.json
├── tsconfig.json
└── package.json
```

## API Routes

All routes prefixed with `/api`:

- `GET /healthz` — Health check
- `POST /auth/register` — Register (username/password)
- `POST /auth/login` — Login (username/password)
- `POST /auth/logout` — Logout
- `GET /auth/me` — Current user
- `POST /auth/otp/send` — Send OTP to phone (dev: returns code in response)
- `POST /auth/otp/verify` — Verify OTP and create/login user
- `GET /auth/oauth/google` — Initiate Google OAuth (needs GOOGLE_CLIENT_ID/SECRET)
- `GET /auth/oauth/google/callback` — Google OAuth callback
- `GET /auth/oauth/facebook` — Initiate Facebook OAuth (needs FACEBOOK_APP_ID/SECRET)
- `GET /auth/oauth/facebook/callback` — Facebook OAuth callback
- `GET /orders` — List orders (filterable: status, source, search)
- `POST /orders` — Create order
- `GET /orders/stats` — Dashboard stats
- `GET /orders/export/csv` — CSV export
- `GET /orders/:id` — Get order
- `POST /orders/:id/paid` — Mark as paid
- `DELETE /orders/:id` — Delete order

## Database Schema

- **users**: id, username, password_hash, shop_name, created_at
- **orders**: id, user_id, invoice_no, customer_name, phone, product_name, quantity, unit_price, total, payment_method, payment_status, payment_ref, source_channel, address, notes, created_at

## Demo Credentials

- **Username**: demo
- **Password**: demo123
- **Shop**: Ayesha Fashion House (8 sample orders pre-seeded)

## TypeScript & Composite Projects

Every package extends `tsconfig.base.json` which sets `composite: true`. The root `tsconfig.json` lists all packages as project references.

## Root Scripts

- `pnpm run build` — runs `typecheck` first, then recursively runs `build` in all packages
- `pnpm run typecheck` — runs `tsc --build --emitDeclarationOnly` using project references

## Development

- API server: `pnpm --filter @workspace/api-server run dev`
- Frontend: `pnpm --filter @workspace/fcommerce-tracker run dev`
- DB schema push: `pnpm --filter @workspace/db run push`
- API codegen: `pnpm --filter @workspace/api-spec run codegen`

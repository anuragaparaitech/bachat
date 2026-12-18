# BACHAT Platform Workspace

Internal product and engineering repository for **BACHAT** (Pune, Maharashtra), maintained by the engineering team at **Aparaitech Software, Pune** (`https://aparaitech.org`), led by **Anurag Nand**.

Tagline: *Don't Buy New. Buy Unused.* / *Build More. Waste Less.*

## Workspace Layout

- `apps/mobile` — React Native (Android-first, iOS-ready) mobile app with role-based Buyer and Seller workflows.
- `apps/admin` — Next.js / React internal control panel for verification, listing moderation, orders, payouts, disputes, and staff RBAC.
- `apps/web` — Next.js public website and Pune local SEO landing pages.
- `services/api` — Node.js + TypeScript REST/WebSocket API backed by MongoDB (23 collections) and Atlas Search.
- `packages/shared` — Shared TypeScript types, brand palette tokens, category lists, status enums, and Indian input validators.
- `infra` — Local Docker Compose (MongoDB + API), environment setup notes, and Pune seed scripts.
- `docs` — Engineering implementation plan, schema notes, API contract, screen map, and compliance checklist.

## Getting Started (Local Dev)

1. Copy `.env.example` inside `services/api`, `apps/mobile`, `apps/admin`, and `apps/web` to `.env` / `.env.local` and fill local values.
2. Start local MongoDB:
   ```bash
   docker compose -f infra/docker/docker-compose.yml up -d
   ```
3. Install dependencies from the repo root once package workspaces are initialized, then start services individually per each app's `package.json`.

## Key Reference Docs

- [Implementation Plan](docs/implementation-plan.md)
- [Team Work Distribution (4 Members)](docs/team-work-distribution.md)
- [Folder Structure Guide](docs/folder-structure.md)
- [Database Schema (23 Collections)](docs/database-schema.md)
- [Screen Map (62 Screens)](docs/screen-map.md)
- [API Endpoints](docs/api-endpoints.md)
- [Compliance & Domain Rules](docs/compliance-notes.md)

## Team Work Division & Development Plan (4 Members)

Work is split by directory boundaries so all 4 developers can design and build in parallel with minimal merge conflicts. See [docs/team-work-distribution.md](docs/team-work-distribution.md) for the detailed daily and phase-wise development plan with exact folder ownership.

| Member | Assigned Developer | Role | Owned Folders | Core Development Plan (MVP) | Phase 2 Follow-On |
|---|---|---|---|---|---|
| **Member 1** | **Sanket Tale** | Mobile Lead (Buyer App & Core Shell) | `apps/mobile/src/app/`, `apps/mobile/src/navigation/`, `apps/mobile/src/theme/`, `apps/mobile/src/store/`, `apps/mobile/src/hooks/`, `apps/mobile/src/screens/auth/`, `apps/mobile/src/screens/buyer/` (discovery, product, wishlist, orders) | Role-switch shell, OTP & Google login, Maps PIN setup, Buyer Home feed, Search, Filters (`5/10/25/50 km`), Product Details (batch/shade & badges), Seller Profile, Wishlist, My Orders, Notifications | Project Shopping Basket (`MyProjects`), Order Tracking UI |
| **Member 2** | **Sakshi Rajput** | Mobile Engineer (Seller App, Chat & Offers) | `apps/mobile/src/screens/seller/`, `apps/mobile/src/components/`, `apps/mobile/src/services/`, `apps/mobile/src/utils/`, `apps/mobile/src/screens/buyer/` (`ChatScreen`, `OfferScreen`, `CheckoutScreen`, `OrderConfirmationScreen`) | API client, image compression & signed uploads, Seller Onboarding & KYC upload, Add Product (8 categories, units, batch/shade), Inventory tabs, Chat, Offer/Counter-offer flow, Checkout & pickup handovers | Listing Assistant UI, Earnings/Payout screens, Seller Subscriptions UI |
| **Member 3** | **Sakshi Kumbhar** | Backend & Database Engineer | `services/api/src/config/`, `services/api/src/common/`, `services/api/src/models/`, `services/api/src/modules/`, `services/api/src/server.ts`, `packages/shared/`, `infra/` | Local MongoDB setup, 23 Mongoose schemas, Pune PIN & category seeds, OTP/JWT auth, RBAC guards, signed upload URLs, listing CRUD, `2dsphere` + Atlas Search queries, offers & chat APIs, atomic `Inventory` stock lock on orders, FCM push, `AuditLogs` | Gateway payments & RBI split payouts, 14-point Inspections API, Tempo Deliveries API, Listing Assistant & Subscriptions APIs |
| **Member 4** | **Aakanksha Buchade** | Admin Web, Public Site & QA Engineer | `apps/admin/src/app/`, `apps/admin/src/components/`, `apps/admin/src/lib/`, `apps/admin/src/services/`, `apps/web/src/`, `services/api/tests/` | Next.js Admin login & RBAC staff permissions, Overview KPI dashboard, Seller KYC verification queue, Listing moderation queue (Approve/Reject/Remove), User & Order management, Audit Logs viewer, `apps/web` Pune corridor landing pages, API smoke/QA tests | Payments/Payouts/Refunds/Disputes admin consoles, Inspection & Delivery dispatch panels, Marketing coupons UI |

### Development Plan Overview

- **Day 1 — Design, Repo Setup & Auth Foundation:** UI wireframes/brand theme (`#173B32`, `#E5A52B`, `#F5F3EC`, `#242A29`), local Docker/MongoDB setup (`infra/`), core schemas (`services/api/src/models/`), Auth/OTP APIs (`modules/auth/`), Mobile Auth + Role-Switch shell (`apps/mobile/src/`), Admin Login + RBAC shell (`apps/admin/src/app/`).
- **Day 2 — Seller Listings, Media Upload & Admin Moderation:** Pre-signed uploads & compression (`apps/mobile/src/services/`, `modules/listings/`), Seller Onboarding/Add Product/Inventory (`apps/mobile/src/screens/seller/`), Buyer Home & Categories (`apps/mobile/src/screens/buyer/`), Admin Categories/KYC Verification/Listing Moderation (`apps/admin/src/app/(dashboard)/`).
- **Day 3 — Geo-Search (`5/10/25/50 km`), Filters, Offers & Public Web:** `2dsphere` search & filter APIs (`modules/search/`, `modules/wishlist/`, `modules/offers/`), Buyer Search/Filters/Product Details/Wishlist (`apps/mobile/src/screens/buyer/`), Offer & Counter-offer screens (`apps/mobile/src/screens/seller/`), `apps/web/` Pune corridor landing pages.
- **Core Completion — Chat, Atomic Order Lock, Integration & QA:** Buyer-Seller Chat (`modules/chats/`), atomic `Inventory` stock reservation lock (`modules/orders/`), Checkout & Order Management, FCM push, Reviews, Audit Logs, mid-range Android QA, staging deployment, and release packaging.

### Collaboration & Branch Rules

- Branch from `main` using clear prefixes: `feat/sanket-...`, `feat/sakshi-r-...`, `feat/sakshi-k-...`, `feat/aakanksha-...`.
- Coordinate any changes to `packages/shared/` or `docs/api-endpoints.md` with Sakshi Kumbhar and Sanket Tale before merging so mobile, web, and API types stay aligned.
- Run `npm run typecheck` before opening a pull request into `main`.


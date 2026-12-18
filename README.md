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

## Team Work Division (4 Members)

Work is split by directory boundaries so all 4 developers can build in parallel across Sprints 1-4 with minimal merge conflicts. See [docs/team-work-distribution.md](docs/team-work-distribution.md) for the full sprint-by-sprint checklist per member. Replace `Member 1..4` with assigned team names before Sprint 1 kickoff.

| Member | Role | Owned Directories | MVP Deliverables (Phase 1) | Phase 2 Follow-On |
|---|---|---|---|---|
| **Member 1** | Mobile Lead (Buyer App & Core Shell) | `apps/mobile/src/app/`, `navigation/`, `theme/`, `store/`, `screens/auth/`, `screens/buyer/` (except chat/offer/checkout) | React Native role-switch shell, OTP & Google login, Maps PIN/location setup, Buyer Home feed, Search, Filters (`5/10/25/50 km`), Product Details (batch/shade & badges), Seller Profile, Wishlist, My Orders, Notifications | Project Shopping Basket (`MyProjects`), Order Tracking UI |
| **Member 2** | Mobile Engineer (Seller App, Chat & Offers) | `apps/mobile/src/screens/seller/`, `components/`, `services/`, `utils/`, plus `screens/buyer/` (`ChatScreen`, `OfferScreen`, `CheckoutScreen`, `OrderConfirmationScreen`) | API client, image compression & signed S3/Cloudinary upload flow, Seller Onboarding & KYC upload, Add Product (8 categories, units, batch/shade), Inventory management, In-app Chat, Make/Counter/Accept Offer flow, Order Confirmation & pickup handovers | Listing Assistant UI, Earnings/Payout screens, Seller Subscriptions UI |
| **Member 3** | Backend & Database Engineer | `services/api/src/` (`server.ts`, `config/`, `common/`, `models/`, `modules/`), `packages/shared/`, `infra/` | Local MongoDB setup, 23 Mongoose schemas, Pune PIN & category seeds, OTP/JWT auth, RBAC guards, signed upload URLs, listing CRUD, `2dsphere` + Atlas Search queries, offers & chat APIs, atomic `Inventory` stock lock on orders, FCM push, `AuditLogs` | Gateway payments & RBI split payouts, 14-point Inspections API, Tempo Deliveries API, Listing Assistant & Subscriptions APIs |
| **Member 4** | Admin Web, Public Site & QA Engineer | `apps/admin/`, `apps/web/`, `services/api/tests/` | Next.js Admin login & RBAC staff permissions, Overview KPI dashboard, Seller KYC verification queue, Listing moderation queue (Approve/Reject/Remove), User & Order management, Audit Logs viewer, `apps/web` Pune corridor landing pages, API smoke/integration tests | Payments/Payouts/Refunds/Disputes admin consoles, Inspection & Delivery dispatch panels, Marketing coupons UI |

### Collaboration & Branch Rules

- Branch from `main` using clear prefixes: `feat/m1-...`, `feat/m2-...`, `feat/m3-...`, `feat/m4-...`.
- Coordinate any changes to `packages/shared/` or `docs/api-endpoints.md` with Member 3 and Member 1 before merging so mobile, web, and API types stay aligned.
- Run `npm run typecheck` before opening a pull request into `main`.


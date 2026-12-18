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

## Team Work Division (4 Members — 10-Day Delivery Target)

Work is split by directory boundaries so all 4 developers ship the MVP in parallel within **10 days** with minimal merge conflicts. See [docs/team-work-distribution.md](docs/team-work-distribution.md) for the full Day 1–10 breakdown per member.

| Member | Assigned Developer | Role | Owned Directories | MVP Deliverables (10-Day Target) | Phase 2 Follow-On |
|---|---|---|---|---|---|
| **Member 1** | **Sanket Tale** | Mobile Lead (Buyer App & Core Shell) | `apps/mobile/src/app/`, `navigation/`, `theme/`, `store/`, `screens/auth/`, `screens/buyer/` (discovery, product, wishlist, orders) | Role-switch shell, OTP & Google login, Maps PIN setup, Buyer Home feed, Search, Filters (`5/10/25/50 km`), Product Details (batch/shade & badges), Seller Profile, Wishlist, My Orders, Notifications | Project Shopping Basket (`MyProjects`), Order Tracking UI |
| **Member 2** | **Sakshi Rajput** | Mobile Engineer (Seller App, Chat & Offers) | `apps/mobile/src/screens/seller/`, `components/`, `services/`, `utils/`, plus `screens/buyer/` (`ChatScreen`, `OfferScreen`, `CheckoutScreen`, `OrderConfirmationScreen`) | API client, image compression & signed uploads, Seller Onboarding & KYC upload, Add Product (8 categories, units, batch/shade), Inventory tabs, Chat, Offer/Counter-offer flow, Checkout & pickup handovers | Listing Assistant UI, Earnings/Payout screens, Seller Subscriptions UI |
| **Member 3** | **Sakshi Kumbhar** | Backend & Database Engineer | `services/api/src/` (`server.ts`, `config/`, `common/`, `models/`, `modules/`), `packages/shared/`, `infra/` | Local MongoDB setup, 23 Mongoose schemas, Pune PIN & category seeds, OTP/JWT auth, RBAC guards, signed upload URLs, listing CRUD, `2dsphere` + Atlas Search queries, offers & chat APIs, atomic `Inventory` stock lock on orders, FCM push, `AuditLogs` | Gateway payments & RBI split payouts, 14-point Inspections API, Tempo Deliveries API, Listing Assistant & Subscriptions APIs |
| **Member 4** | **Aakanksha Buchade** | Admin Web, Public Site & QA Engineer | `apps/admin/`, `apps/web/`, `services/api/tests/` | Next.js Admin login & RBAC staff permissions, Overview KPI dashboard, Seller KYC verification queue, Listing moderation queue (Approve/Reject/Remove), User & Order management, Audit Logs viewer, `apps/web` Pune corridor landing pages, API smoke/QA tests | Payments/Payouts/Refunds/Disputes admin consoles, Inspection & Delivery dispatch panels, Marketing coupons UI |

### 10-Day Fast-Track Milestones

- **Day 1 (Design & Setup):** UI wireframes/brand theme (`#173B32`, `#E5A52B`, `#F5F3EC`, `#242A29`), repo/Docker setup, core DB schemas, Auth/OTP APIs, Mobile Auth + Role-Switch shell, Admin Login + RBAC shell.
- **Day 2 (Seller Supply & Moderation):** Pre-signed media uploads + compression, Seller Onboarding/Add Product/Inventory UI, Buyer Home + Categories UI, Admin Categories/KYC Verification/Listing Moderation queue.
- **Day 3 (Geo-Search & Offers):** `2dsphere` radius (`5/10/25/50 km`) + filter APIs, Buyer Search/Filters/Product Details/Wishlist UI, Offer + Counter-offer flow, `apps/web` Pune corridor landing pages.
- **Days 4–5 (Chat & Order Lock):** Buyer-Seller Chat, atomic `Inventory` stock reservation lock, Checkout + Order Confirmation + Seller Order Management, Admin KPIs + Orders.
- **Days 6–7 (Notifications & Integration):** FCM push, Reviews, Support, Admin Audit Logs + Users/Sellers management, end-to-end integration across mobile, admin, and API.
- **Days 8–9 (QA & Staging):** Mid-range Android device testing, 4G upload/concurrency checks, Sentry setup, staging deploy.
- **Day 10 (Release Readiness):** Production Android APK/AAB build, Web/Admin production deploy, final sign-off with Anurag Nand.

### Collaboration & Branch Rules

- Branch from `main` using clear prefixes: `feat/sanket-...`, `feat/sakshi-r-...`, `feat/sakshi-k-...`, `feat/aakanksha-...`.
- Coordinate any changes to `packages/shared/` or `docs/api-endpoints.md` with Sakshi Kumbhar and Sanket Tale before merging so mobile, web, and API types stay aligned.
- Run `npm run typecheck` before opening a pull request into `main`.


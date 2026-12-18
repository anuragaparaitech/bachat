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
- [Folder Structure Guide](docs/folder-structure.md)
- [Database Schema (23 Collections)](docs/database-schema.md)
- [Screen Map (62 Screens)](docs/screen-map.md)
- [API Endpoints](docs/api-endpoints.md)
- [Compliance & Domain Rules](docs/compliance-notes.md)

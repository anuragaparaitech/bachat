# Folder Structure Guide

This repo uses a standard monorepo layout so mobile, web, admin, and API engineers share domain constants, status enums, and validation rules from one source (`packages/shared`) without duplicating them.

```text
bachat-platform/
|-- apps/
|   |-- mobile/                 # React Native Android-first app (Buyer + Seller role switcher)
|   |-- admin/                  # Next.js web Admin Dashboard (ops, moderation, finance, RBAC)
|   `-- web/                    # Next.js public marketing site and Pune SEO landing pages
|-- services/
|   `-- api/                    # Node.js + TypeScript modular REST/Socket API
|       |-- src/config/         # Env validation, MongoDB, S3/Cloudinary, FCM, Razorpay
|       |-- src/common/         # Auth/RBAC middleware, geo utils, domain constants
|       |-- src/models/         # 23 MongoDB/Mongoose collections
|       `-- src/modules/        # Domain-isolated controllers, services, routes, validators
|-- packages/
|   `-- shared/                 # Brand theme, enums, categories, Indian PIN/GST/phone checks
|-- infra/
|   |-- docker/                 # Local MongoDB + API container setup
|   |-- env/                    # Environment checklist for dev/staging/prod
|   `-- scripts/                # Seed scripts for categories & Pune launch PIN codes
`-- docs/                       # Engineering docs, API spec, schema & compliance notes
```

## Module Boundaries

1. **Mobile (`apps/mobile`)** never talks directly to MongoDB or S3 credentials. All uploads request short-lived signed upload tokens from `services/api`, and all queries go through versioned `/api/v1/*` endpoints.
2. **Admin (`apps/admin`)** talks to `/api/v1/admin/*` endpoints protected by staff RBAC permissions (`Staff` roles + `AuditLogs` on every approval, rejection, suspension, or refund).
3. **API (`services/api/src/modules/*`)** owns one directory per business module. Modules communicate via service functions internally rather than cross-importing raw Mongoose models where avoidable.
4. **Shared (`packages/shared`)** stays dependency-free TypeScript so both React Native Metro bundler and Next.js can import enums, color tokens, and validators cleanly.

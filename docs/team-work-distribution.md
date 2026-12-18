# BACHAT Team Work Distribution & Development Plan

**Project Lead:** Anurag Nand  
**Engineering Team:** Aparaitech Software, Pune (`aparaitech.org`)  
**Scope:** Core MVP Build, Integration, QA & Release Readiness

This document maps tasks and exact repository folder paths across the four assigned engineers so everyone builds in parallel with minimal merge conflicts.

---

## Team Roster & Directory Ownership

| Member | Developer | Role | Owned Folders |
|---|---|---|---|
| **Member 1** | **Sanket Tale** | Mobile Lead (Buyer App & Core Shell) | `apps/mobile/src/app/`, `apps/mobile/src/navigation/`, `apps/mobile/src/theme/`, `apps/mobile/src/store/`, `apps/mobile/src/hooks/`, `apps/mobile/src/screens/auth/`, `apps/mobile/src/screens/buyer/` (discovery, product details, wishlist, orders, profile) |
| **Member 2** | **Sakshi Rajput** | Mobile Engineer (Seller App, Chat & Offers) | `apps/mobile/src/screens/seller/`, `apps/mobile/src/components/`, `apps/mobile/src/services/`, `apps/mobile/src/utils/`, `apps/mobile/src/screens/buyer/` (`ChatScreen`, `OfferScreen`, `CheckoutScreen`, `OrderConfirmationScreen`) |
| **Member 3** | **Sakshi Kumbhar** | Backend & Database Engineer | `services/api/src/config/`, `services/api/src/common/`, `services/api/src/models/`, `services/api/src/modules/`, `services/api/src/server.ts`, `packages/shared/src/`, `infra/` |
| **Member 4** | **Aakanksha Buchade** | Admin Web, Public Site & QA Engineer | `apps/admin/src/app/`, `apps/admin/src/components/`, `apps/admin/src/lib/`, `apps/admin/src/services/`, `apps/web/src/`, `services/api/tests/` |

---

## Day 1: Design Alignment, Repo Setup, Schemas & Auth Shells

- **Sanket Tale (Member 1)** — Folders: `apps/mobile/src/theme/`, `apps/mobile/src/app/`, `apps/mobile/src/navigation/`, `apps/mobile/src/store/`, `apps/mobile/src/screens/auth/`
  - Design Buyer mobile screen layouts (`Splash`, `Onboarding`, `OTP`, `Location Setup`, `Home`, `Search`, `Product Details`) in BACHAT colors (`#173B32`, `#E5A52B`, `#F5F3EC`, `#242A29`).
  - Configure theme tokens from `packages/shared/src/theme.ts` inside `apps/mobile/src/theme/index.ts`.
  - Set up root providers (`apps/mobile/src/app/`), state store (`apps/mobile/src/store/`), and role-switching navigation (`apps/mobile/src/navigation/` for `AuthStack`, `BuyerTabs`, `SellerTabs`).
  - Build `SplashScreen`, `OnboardingScreen`, `RegisterScreen`, `OtpVerificationScreen`, and `LocationSetupScreen` inside `apps/mobile/src/screens/auth/`.
- **Sakshi Rajput (Member 2)** — Folders: `apps/mobile/src/services/`, `apps/mobile/src/components/`, `apps/mobile/src/screens/seller/`
  - Design Seller mobile screens (`Onboarding`, `KYC`, `Add Product`, `Inventory`, `Chat/Offer` modal).
  - Build shared API client (JWT token injection + refresh) in `apps/mobile/src/services/` and reusable inputs/buttons/badges in `apps/mobile/src/components/`.
  - Build `SellerOnboardingScreen`, `SellerRegisterScreen`, and `IdentityVerificationScreen` inside `apps/mobile/src/screens/seller/`.
- **Sakshi Kumbhar (Member 3)** — Folders: `infra/docker/`, `infra/scripts/`, `packages/shared/src/`, `services/api/src/config/`, `services/api/src/common/`, `services/api/src/models/`, `services/api/src/modules/`
  - Start local MongoDB via `infra/docker/docker-compose.yml` and configure `services/api/src/config/env.ts` + DB connection.
  - Design and implement core schemas in `services/api/src/models/`: `user.model.ts`, `buyer-profile.model.ts`, `seller-profile.model.ts`, `business.model.ts`, `address.model.ts`, `verification-record.model.ts`, `audit-log.model.ts`.
  - Build `services/api/src/modules/auth/`, `users/`, `businesses/`, and JWT/RBAC middleware in `services/api/src/common/middleware/auth-context.ts`.
  - Seed 8 categories (`packages/shared/src/categories.ts`) and Pune launch PINs (`infra/scripts/pune-launch-zones.json`).
- **Aakanksha Buchade (Member 4)** — Folders: `apps/admin/src/app/(auth)/login/`, `apps/admin/src/app/(dashboard)/staff-permissions/`, `apps/admin/src/components/`, `apps/admin/src/services/`, `services/api/tests/integration/`
  - Design Admin Dashboard & Public Web layouts in `#173B32` / `#E5A52B` / `#F5F3EC`.
  - Build Next.js Admin `/login`, sidebar shell (`apps/admin/src/components/`), and `/staff-permissions` RBAC view.
  - Set up `apps/admin/src/services/` API client and Day 1 Auth smoke tests in `services/api/tests/integration/`.

**Day 1 Sync Gate:** Mobile OTP login, role switch, and Admin login work end-to-end against local `services/api`.

---

## Day 2: Seller Supply Flow, Media Uploads & Admin Moderation

- **Sanket Tale (Member 1)** — Folders: `apps/mobile/src/screens/buyer/`, `apps/mobile/src/hooks/`
  - Build `HomeScreen` (search bar, 8 categories carousel, nearby listings, best deals, recent listings) and `CategoriesScreen` in `apps/mobile/src/screens/buyer/`.
  - Add reusable data-fetching hooks in `apps/mobile/src/hooks/` connected to `GET /api/v1/categories` and listings endpoints.
- **Sakshi Rajput (Member 2)** — Folders: `apps/mobile/src/services/`, `apps/mobile/src/screens/seller/`
  - Build image compression + pre-signed S3/Cloudinary upload helper in `apps/mobile/src/services/`.
  - Build `AddProductScreen`, `ImageUploadScreen`, `SellerDashboardScreen`, and `InventoryScreen` (Pending, Active, Paused, Reserved, Sold tabs; edit, pause, stock update, delete) inside `apps/mobile/src/screens/seller/`.
- **Sakshi Kumbhar (Member 3)** — Folders: `services/api/src/models/`, `services/api/src/common/constants/`, `services/api/src/modules/categories/`, `listings/`, `verification/`, `admin/`
  - Implement `category.model.ts`, `listing.model.ts`, `inventory.model.ts`, `product-image.model.ts` in `services/api/src/models/`.
  - Build `modules/categories/` and `modules/listings/` (`POST /listings`, `GET /listings/mine`, `PATCH /listings/:id`, `GET /listings/:id`, signed upload endpoint) enforcing `services/api/src/common/constants/acceptance-rules.ts` and tile batch/shade rules.
  - Build `modules/verification/` and `modules/admin/` endpoints (`/admin/verifications`, `/admin/listings/:id/moderate`) with `AuditLogs` entries.
- **Aakanksha Buchade (Member 4)** — Folders: `apps/admin/src/app/(dashboard)/categories/`, `verifications/`, `listings/`, `sellers/`, `users/`
  - Build `/categories` management screen and `/verifications` queue (Level 1 Seller & Level 2 Document KYC approval).
  - Build `/listings` moderation queue (inspect photos, batch/invoice flags, Approve / Reject / Remove) and `/users` + `/sellers` account controls.

**Day 2 Sync Gate:** Seller creates a listing with compressed photos on mobile -> Admin approves on web -> listing goes `active` in MongoDB.

---

## Day 3: Geo-Search, Product Details, Offers & Public Web

- **Sanket Tale (Member 1)** — Folders: `apps/mobile/src/screens/buyer/`
  - Build `SearchScreen`, `SearchResultsScreen`, `FiltersModal` (price, condition, min qty, `5/10/25/50 km` radius, brand, category, verification tier, invoice/delivery flags, sort).
  - Build `ProductDetailsScreen` (gallery, specs, discount %, batch/shade, verification badge, approximate distance, pickup/delivery flags), `SellerProfileScreen`, and `WishlistScreen`.
- **Sakshi Rajput (Member 2)** — Folders: `apps/mobile/src/screens/buyer/`, `apps/mobile/src/screens/seller/`, `apps/mobile/src/utils/`
  - Build `OfferScreen` in `apps/mobile/src/screens/buyer/` and `OffersReceivedScreen` in `apps/mobile/src/screens/seller/`.
  - Build INR formatting, distance labels, and unit conversion helpers (`sq_ft`, `boxes`, `meters`, `pieces`, `lots`) in `apps/mobile/src/utils/`.
- **Sakshi Kumbhar (Member 3)** — Folders: `services/api/src/models/`, `services/api/src/common/utils/`, `services/api/src/modules/search/`, `wishlist/`, `offers/`
  - Configure `2dsphere` index on `Listings.location` and Atlas Search text index on name, brand, model, specs.
  - Build `modules/search/` using `services/api/src/common/utils/geo.ts` (PIN + radius queries, hiding exact pickup street address until order confirmation).
  - Implement `offer.model.ts`, `modules/wishlist/`, and `modules/offers/` (make, counter, accept, reject, expiry).
- **Aakanksha Buchade (Member 4)** — Folders: `apps/web/src/app/`, `apps/web/src/components/`, `apps/web/src/lib/`, `apps/admin/src/app/(dashboard)/inventory/`, `services/api/tests/integration/`
  - Build public landing pages and Pune Phase 1 corridor SEO pages (Hinjawadi, Wakad, Tathawade, Baner, Ravet) + supplier lead form in `apps/web/src/`.
  - Build Admin `/inventory` screen and search/filter/offer tests in `services/api/tests/integration/`.

**Day 3 Sync Gate:** Buyer searches within 5-50 km, filters results, inspects product details, saves to wishlist, and sends an offer.

---

## Subsequent Development Phases (Completion & Release)

### Phase A — Chat, Atomic Order Lock & Admin Operations
- **Sanket Tale (`apps/mobile/src/screens/buyer/`):** `MyOrdersScreen`, `NotificationsScreen`, `SupportScreen`, `ProfileScreen`, `SettingsScreen`.
- **Sakshi Rajput (`apps/mobile/src/screens/buyer/` & `seller/`):** `ChatScreen`, `CheckoutScreen` (pickup vs. delivery + tile batch warning), `OrderConfirmationScreen`, `OrderManagementScreen`, `PickupScheduleScreen`, `ReviewsScreen`, `SellerSettingsScreen`.
- **Sakshi Kumbhar (`services/api/src/models/` & `modules/`):** `chat.model.ts`, `order.model.ts`, `review.model.ts`, `notification.model.ts`, `dispute.model.ts`; `modules/chats/`, `modules/reviews/`, `modules/orders/` (atomic `Inventory` stock lock + cancellation rollback), FCM push notifications, `/admin/overview`, `/admin/orders`, `/admin/audit-logs`.
- **Aakanksha Buchade (`apps/admin/src/app/(dashboard)/`):** `/overview` KPI dashboard, `/orders` console, and `/audit-logs` viewer.

### Phase B — Integration, Real-Device QA, Staging & Release Build
- **Sanket Tale & Sakshi Rajput (`apps/mobile/`):** End-to-end device QA on mid-range Android phones over 4G, offline/error states, signed Android APK/AAB release candidate.
- **Sakshi Kumbhar (`services/api/` & `infra/`):** Complete remaining Phase 2 model stubs (`payment`, `payout`, `inspection`, `delivery`, `coupon`, `subscription`), rate limiting, Sentry hooks, staging deploy (`ap-south-1`).
- **Aakanksha Buchade (`apps/admin/`, `apps/web/`, `services/api/tests/`):** Full regression & concurrency test suite, production Admin & Web deploy, release sign-off with **Anurag Nand**.

### Phase C — Post-Launch Expansion (Phase 2)
- **Sanket Tale:** `MyProjectsScreen` (Project Shopping Basket), `Match My Project` UI, live `OrderTrackingScreen`.
- **Sakshi Rajput:** `PaymentScreen`, `ListingAssistantScreen`, `EarningsScreen`, `PayoutHistoryScreen`, `SellerAnalyticsScreen`.
- **Sakshi Kumbhar:** `modules/payments/`, `modules/payouts/` (RBI-compliant split settlements), `modules/inspections/` (14-point checklist), `modules/deliveries/`, `modules/subscriptions/`, `modules/assistant/`.
- **Aakanksha Buchade:** Admin `/payments`, `/payouts`, `/refunds`, `/disputes`, `/inspections`, `/deliveries`, `/subscriptions`, `/marketing`, `/analytics`.

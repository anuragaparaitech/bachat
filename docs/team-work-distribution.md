# BACHAT 10-Day Team Work Distribution Plan

**Project Lead:** Anurag Nand  
**Engineering Team:** Aparaitech Software, Pune (`aparaitech.org`)  
**Target Timeline:** 10 Days (Core MVP Build + End-to-End QA + Release Build)

This document maps day-by-day tasks across the four assigned engineers so everyone builds in parallel across separate folders with minimal merge conflicts.

---

## Team Roster & Directory Ownership

| Member | Developer | Role | Owned Folders |
|---|---|---|---|
| **Member 1** | **Sanket Tale** | Mobile Lead (Buyer App & Core Shell) | `apps/mobile/src/app/`, `navigation/`, `theme/`, `store/`, `screens/auth/`, `screens/buyer/` (discovery, product, wishlist, orders, profile) |
| **Member 2** | **Sakshi Rajput** | Mobile Engineer (Seller App, Chat & Offers) | `apps/mobile/src/screens/seller/`, `components/`, `services/`, `utils/`, `screens/buyer/` (`ChatScreen`, `OfferScreen`, `CheckoutScreen`, `OrderConfirmationScreen`) |
| **Member 3** | **Sakshi Kumbhar** | Backend & Database Engineer | `services/api/src/` (`server.ts`, `config/`, `common/`, `models/`, `modules/`), `packages/shared/`, `infra/` |
| **Member 4** | **Aakanksha Buchade** | Admin Web, Public Site & QA Engineer | `apps/admin/`, `apps/web/`, `services/api/tests/` |

---

## Day 1: Design Alignment, Repo Setup, Auth & Core Shells

- **Sanket Tale (Member 1):**
  - Finalize Buyer mobile wireframes/UI flow in BACHAT brand colors (`#173B32`, `#E5A52B`, `#F5F3EC`, `#242A29`) using `packages/shared/src/theme.ts`.
  - Initialize React Native app providers (`app/`), global store (`store/`), and role-switching navigation (`AuthStack`, `BuyerTabs`, `SellerTabs`).
  - Build `SplashScreen`, `OnboardingScreen`, `RegisterScreen`, `OtpVerificationScreen`, and `LocationSetupScreen` (GPS + PIN picker).
- **Sakshi Rajput (Member 2):**
  - Finalize Seller mobile wireframes (Onboarding, Add Product, Inventory, Chat/Offer modal).
  - Build shared API client with JWT token injection/refresh in `apps/mobile/src/services/` and reusable UI components (`components/`).
  - Build `SellerOnboardingScreen`, `SellerRegisterScreen`, and `IdentityVerificationScreen`.
- **Sakshi Kumbhar (Member 3):**
  - Start local MongoDB (`infra/docker/docker-compose.yml`), configure `services/api/src/config/env.ts` and database connection.
  - Design and implement core Mongoose models: `user.model.ts`, `buyer-profile.model.ts`, `seller-profile.model.ts`, `business.model.ts`, `address.model.ts`, `verification-record.model.ts`, `audit-log.model.ts`.
  - Implement `modules/auth/` (`POST /otp/request`, `POST /otp/verify`, `POST /google`, `POST /refresh`), `modules/users/`, `modules/businesses/`, and JWT/RBAC middleware.
  - Seed 8 material categories (`packages/shared/src/categories.ts`) and Pune launch PINs (`infra/scripts/pune-launch-zones.json`).
- **Aakanksha Buchade (Member 4):**
  - Finalize Admin Dashboard & Public Web UI design (`apps/admin` & `apps/web`) matching `#173B32` / `#E5A52B` / `#F5F3EC` tokens.
  - Build Next.js Admin `/login`, authenticated sidebar shell, and `/staff-permissions` RBAC view.
  - Set up `apps/admin/src/services/` API client and Day 1 auth smoke tests in `services/api/tests/integration/`.

**Day 1 Sync Gate:** Mobile OTP login + role switch + Admin login work end-to-end against local `services/api`.

---

## Day 2: Seller Supply Flow, Media Uploads & Admin Moderation

- **Sanket Tale (Member 1):**
  - Build Buyer `HomeScreen` (search bar, 8 categories carousel, nearby feed, featured deals, recent listings).
  - Build `CategoriesScreen` and connect category + nearby feeds to Sakshi Kumbhar's endpoints.
- **Sakshi Rajput (Member 2):**
  - Build mobile image compression + signed S3/Cloudinary upload helper in `apps/mobile/src/services/`.
  - Build `AddProductScreen` (category, brand, model, specs, quantity/unit, original vs. selling price, condition, invoice upload, tile batch/shade fields, pickup/delivery flags).
  - Build `ImageUploadScreen`, `SellerDashboardScreen`, and `InventoryScreen` (Pending, Active, Paused, Reserved, Sold tabs).
- **Sakshi Kumbhar (Member 3):**
  - Implement `category.model.ts`, `listing.model.ts`, `inventory.model.ts`, `product-image.model.ts`.
  - Implement `modules/categories/` and `modules/listings/` (`POST /listings`, `GET /listings/mine`, `PATCH /listings/:id`, `GET /listings/:id`, pre-signed upload endpoint) with `acceptance-rules.ts` and tile batch/shade checks.
  - Add Admin verification & moderation endpoints (`/admin/verifications`, `/admin/listings/:id/moderate`) with `AuditLogs` entries.
- **Aakanksha Buchade (Member 4):**
  - Build Admin `/categories` and `/verifications` pages (approve/reject Level 1 Seller & Level 2 Document KYC).
  - Build Admin `/listings` moderation queue (inspect photos, verify batch/invoice flags, Approve / Reject / Remove).
  - Build `/users` and `/sellers` pages (view profile, suspend/block accounts).

**Day 2 Sync Gate:** Seller uploads compressed photos & creates listing on mobile -> Admin approves on web -> listing goes live.

---

## Day 3: Hyperlocal Geo-Search, Product Details, Offers & Public Web

- **Sanket Tale (Member 1):**
  - Build `SearchScreen`, `SearchResultsScreen`, and `FiltersModal` (price range, condition, min quantity, `5/10/25/50 km` radius, brand, category, verification tier, invoice/delivery flags, sort).
  - Build `ProductDetailsScreen` (gallery, specs, discount %, batch/shade, verification badge, approximate distance, pickup/delivery flags), `SellerProfileScreen`, and `WishlistScreen`.
- **Sakshi Rajput (Member 2):**
  - Build `OfferScreen` (buyer price/quantity offer sheet) and `OffersReceivedScreen` (seller accept/reject/counter flow).
  - Build `apps/mobile/src/utils/` helpers (INR formatting, distance display, unit conversion helpers).
- **Sakshi Kumbhar (Member 3):**
  - Configure `2dsphere` geospatial index on `Listings.location` and Atlas Search text index.
  - Implement `modules/search/` (`GET /search` supporting all filters, PIN fallback, and radius queries via `common/utils/geo.ts`, masking exact pickup street address until order confirmation).
  - Implement `modules/wishlist/` and `modules/offers/` (`offer.model.ts`, create/counter/accept/reject + expiry).
- **Aakanksha Buchade (Member 4):**
  - Build `apps/web/` landing pages (homeowners, contractors, dealers; Pune Phase 1 corridor pages for Hinjawadi, Wakad, Tathawade, Baner, Ravet; supplier lead form).
  - Build Admin `/inventory` page and add search/filter/offer API tests in `services/api/tests/`.

**Day 3 Sync Gate:** Buyer searches within 5-50 km, filters results, inspects product details, saves to wishlist, and sends an offer.

---

## Days 4-10 Execution Roadmap

### Days 4-5: In-App Chat, Atomic Stock Reservation & Order Flow
- **Sanket Tale:** Build `MyOrdersScreen`, `NotificationsScreen`, `SupportScreen`, `ProfileScreen`, `SettingsScreen`.
- **Sakshi Rajput:** Build `ChatScreen`, `CheckoutScreen` (pickup vs. delivery + tile batch warning), `OrderConfirmationScreen`, `OrderManagementScreen`, `PickupScheduleScreen`.
- **Sakshi Kumbhar:** Implement `chat.model.ts`, `order.model.ts`, `review.model.ts`, `notification.model.ts`, `dispute.model.ts`; build `modules/chats/`, `modules/orders/` (atomic `Inventory` stock lock on order confirm + restock on cancel), `modules/reviews/`, FCM push, and `/admin/overview` + `/admin/orders` + `/admin/audit-logs`.
- **Aakanksha Buchade:** Build Admin `/overview` KPI dashboard, `/orders` management, and `/audit-logs` viewer.

### Days 6-7: Integration, Reviews, Error States & API Polish
- **Sanket Tale & Sakshi Rajput:** Connect FCM deep-links, offline/empty/error states, `ReviewsScreen`, `SellerSettingsScreen`, and end-to-end mobile flow polish.
- **Sakshi Kumbhar:** Finalize all remaining Mongoose schema stubs (`payments`, `payouts`, `inspections`, `deliveries`, `coupons`, `subscriptions`) cleanly for Phase 2 readiness, rate limiting, and Sentry server hooks.
- **Aakanksha Buchade:** Run full API + UI integration test suite and verify RBAC & audit log coverage across all admin routes.

### Days 8-9: Real-Device Android QA & Staging Deployment
- **All 4 Members:** Test on mid-range Android devices on 4G networks, verify concurrent stock-lock safety, photo compression retries, geo-radius edge cases across Pune PINs, deploy staging API (`ap-south-1` Atlas) + Next.js Admin/Web.

### Day 10: Release Packaging & Sign-Off
- **Sanket Tale & Sakshi Rajput:** Build signed Android APK/AAB release candidate.
- **Sakshi Kumbhar & Aakanksha Buchade:** Lock production environment configs, run smoke checks on production endpoints, and complete final release walkthrough with **Anurag Nand**.

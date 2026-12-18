# BACHAT 4-Member Work Distribution Plan

**Project Lead:** Anurag Nand  
**Team:** Aparaitech Software, Pune (`aparaitech.org`)  
**Scope:** Months 3-4 MVP Build (Sprints 1-4), Month 5 Closed Beta (Pune), and Phase 2 Follow-On

This guide expands the ownership table in `README.md` into concrete week-by-week tasks per member so all four engineers work in parallel without stepping on each other's files.

---

## Summary Ownership Matrix

| Member | Primary Role | Owned Folders |
|---|---|---|
| **Member 1** | Mobile Lead (Buyer App & Core Shell) | `apps/mobile/src/app/`, `navigation/`, `theme/`, `store/`, `screens/auth/`, `screens/buyer/` (discovery, product, wishlist, orders, profile) |
| **Member 2** | Mobile Engineer (Seller App, Chat & Offers) | `apps/mobile/src/screens/seller/`, `components/`, `services/`, `utils/`, `screens/buyer/` (`ChatScreen`, `OfferScreen`, `CheckoutScreen`, `OrderConfirmationScreen`) |
| **Member 3** | Backend & Database Engineer | `services/api/src/` (`server.ts`, `config/`, `common/`, `models/`, `modules/`), `packages/shared/`, `infra/` |
| **Member 4** | Admin Web, Public Site & QA Engineer | `apps/admin/`, `apps/web/`, `services/api/tests/` |

---

## Sprint 1 (Weeks 1-2): Foundation, Auth & Base Shells

### Member 1 — Mobile Core & Auth Screens
- Initialize React Native project structure inside `apps/mobile/` using theme tokens from `packages/shared/src/theme.ts`.
- Set up root providers (`app/`), state store (`store/`), and navigation (`AuthStack`, `BuyerTabs`, `SellerTabs`) with role switcher (`buyer` / `seller`).
- Build `SplashScreen`, `OnboardingScreen`, `RegisterScreen`, `OtpVerificationScreen`, and `LocationSetupScreen` (Google Maps GPS + PIN code picker).

### Member 2 — Mobile Shared Layer & Seller Onboarding
- Build shared Axios/fetch API client in `apps/mobile/src/services/` with JWT access-token header injection and automatic refresh-token retry.
- Build core reusable UI components in `apps/mobile/src/components/` (buttons, form inputs, status badges, image picker wrapper).
- Build `SellerOnboardingScreen`, `SellerRegisterScreen`, and `IdentityVerificationScreen` (KYC photo capture + upload flow).

### Member 3 — Infra, Schemas & Auth APIs
- Verify local MongoDB container via `infra/docker/docker-compose.yml` and configure `services/api/src/config/env.ts` + Mongoose connection.
- Implement core Mongoose schemas in `services/api/src/models/`: `user.model.ts`, `buyer-profile.model.ts`, `seller-profile.model.ts`, `business.model.ts`, `address.model.ts`, `verification-record.model.ts`, `audit-log.model.ts`.
- Build `modules/auth/` (`POST /otp/request`, `POST /otp/verify`, `POST /google`, `POST /refresh`), `modules/users/`, `modules/businesses/`, and `common/middleware/auth-context.ts` (JWT + role/RBAC guards).
- Seed 8 material categories (`packages/shared/src/categories.ts`) and Pune launch PINs (`infra/scripts/pune-launch-zones.json`).

### Member 4 — Admin Web Shell & Staff RBAC
- Scaffold Next.js App Router dashboard in `apps/admin/` using `#173B32` / `#E5A52B` / `#F5F3EC` brand palette.
- Build Admin `/login` page, authenticated layout sidebar, and `/staff-permissions` RBAC UI.
- Set up `apps/admin/src/services/` API client and write Sprint 1 auth API smoke tests in `services/api/tests/integration/`.

**Sprint 1 Sync Gate:** Mobile OTP login, role switching, and Admin login work end-to-end against local `services/api`.

---

## Sprint 2 (Weeks 3-4): Seller Listings, Media Uploads & Moderation Queue

### Member 1 — Buyer Home, Categories & Feed Skeleton
- Build `HomeScreen` (search bar, 8 categories carousel, nearby feed cards, best deals, recent listings).
- Build `CategoriesScreen` and initial `ProductCard`, `DistanceBadge`, and `VerificationBadge` integrations.
- Connect Home and Category feeds to Member 3's category and listing APIs.

### Member 2 — Seller Add Listing, Image Compression & Inventory
- Build signed media upload helper in `apps/mobile/src/services/` (compress photos before uploading to S3/Cloudinary pre-signed URLs).
- Build `AddProductScreen` (category, brand, model, specs, quantity + unit selector, original vs. selling price, condition, invoice upload, tile batch/shade fields, pickup/delivery flags).
- Build `ImageUploadScreen`, `SellerDashboardScreen`, and `InventoryScreen` (Pending, Active, Paused, Reserved, Sold tabs; edit, pause, stock quantity update, delete).

### Member 3 — Categories, Listings & Upload Backend
- Implement models: `category.model.ts`, `listing.model.ts`, `inventory.model.ts`, `product-image.model.ts`.
- Implement `modules/categories/` (`GET /categories`) and `modules/listings/` (`POST /listings`, `GET /listings/mine`, `PATCH /listings/:id`, `GET /listings/:id`, pre-signed upload endpoint).
- Enforce `acceptance-rules.ts` checks and tile `batchNumber`/`shadeCode` validation rules (`allowPartQuantity`).
- Add Admin moderation endpoints (`GET /admin/listings`, `PATCH /admin/listings/:id/moderate`) with mandatory `AuditLogs` writes.

### Member 4 — Admin Verification, Categories & Moderation UI
- Build `/categories` management screen and `/verifications` queue (approve/reject Level 1 Seller & Level 2 Document KYC).
- Build `/listings` moderation queue (inspect multi-angle photos, check batch/invoice flags, Approve / Reject with reason / Remove prohibited items).
- Build `/sellers` and `/users` management pages (view profile, suspend/block fraudulent accounts).

**Sprint 2 Sync Gate:** Seller creates a listing with compressed photos on mobile -> Admin approves it on web -> Listing becomes `active` in MongoDB.

---

## Sprint 3 (Weeks 5-6): Hyperlocal Search, Filters, Product Details & Wishlist

### Member 1 — Buyer Search, Filters, Product Details & Wishlist
- Build `SearchScreen`, `SearchResultsScreen`, and `FiltersModal` (price range, condition, min quantity, `5/10/25/50 km` radius, brand, category, verification tier, invoice available, delivery available, sort).
- Build `ProductDetailsScreen` (image gallery, specs, discount %, batch/shade display, verification tier tooltip, approximate locality distance, pickup/delivery flags).
- Build `SellerProfileScreen` and `WishlistScreen`.

### Member 2 — Offer Modal, Checkout Prep & Shared Utilities
- Build `OfferScreen` (buyer price/quantity offer sheet + validation against available stock).
- Build `apps/mobile/src/utils/` helpers (INR currency formatting, distance labels, unit conversions for `sq_ft`, `boxes`, `meters`, `pieces`, `lots`).
- Build `OffersReceivedScreen` (seller view to accept, reject, or counter buyer offers).

### Member 3 — Geospatial Search, Wishlist & Offers APIs
- Create `2dsphere` index on `Listings.location` and Atlas Search text index on name, brand, model, and specs.
- Implement `modules/search/` (`GET /search` supporting all filters, PIN fallback, and radius queries via `common/utils/geo.ts`, masking exact pickup street address until order confirmation).
- Implement `modules/wishlist/` and `modules/offers/` (`offer.model.ts`, create/counter/accept/reject with expiry checks).

### Member 4 — Public Web Site & Inventory Oversight
- Build `apps/web/` landing pages (value proposition for homeowners, contractors, dealers; Pune Phase 1 corridor SEO pages for Hinjawadi, Wakad, Tathawade, Baner, Ravet; supplier onboarding inquiry form).
- Build Admin `/inventory` overview and add search/filter/offer integration tests in `services/api/tests/`.

**Sprint 3 Sync Gate:** Buyer searches within 5-50 km around Pune, filters results, views product details, saves to wishlist, and sends an offer.

---

## Sprint 4 (Weeks 7-8): Chat, Basic Orders, Admin Ops & Beta Freeze

### Member 1 — Buyer Orders, Notifications, Support & Settings
- Build `MyOrdersScreen`, `NotificationsScreen` (FCM push deep-links), `SupportScreen` (WhatsApp Business & complaint form link), `ProfileScreen`, and `SettingsScreen`.
- Wire Buyer role polish, empty/offline/error states, and Android back-navigation checks across Buyer screens.

### Member 2 — In-App Chat, Order Confirm & Seller Order Management
- Build `ChatScreen` (buyer-seller threads + extra photo request messages).
- Build `CheckoutScreen` (pickup vs. delivery selection, tile batch confirmation warning) and `OrderConfirmationScreen`.
- Build `OrderManagementScreen`, `PickupScheduleScreen`, `ReviewsScreen`, and `SellerSettingsScreen`.

### Member 3 — Chat, Atomic Orders, FCM & Admin Overview APIs
- Implement `chat.model.ts`, `order.model.ts`, `review.model.ts`, `notification.model.ts`, `dispute.model.ts`.
- Implement `modules/chats/`, `modules/reviews/`, and `modules/orders/` with atomic `Inventory` stock reservation lock (`availableQty >= requestedQty`) and order cancellation/restock rollback.
- Wire FCM push notifications for new offers, chat messages, listing approvals, and order updates.
- Implement `/admin/overview` KPIs, `/admin/orders`, and `/admin/audit-logs` endpoints.

### Member 4 — Admin KPI Dashboard, Order Console, Audit Logs & QA
- Build Admin `/overview` dashboard (users, verified sellers, active/pending listings, completed orders), `/orders` console, and `/audit-logs` viewer.
- Execute end-to-end QA checklist across real mid-range Android devices (4G network throttling, image upload retries, concurrent order lock check).
- Verify Sentry error tracking across API, mobile, and admin builds.

**Sprint 4 Sync Gate:** Full end-to-end MVP flow passes QA -> closed beta build published to Play Store internal testing track.

---

## Month 5 (Pune Closed Beta) & Phase 2 Transition (Months 7-9)

| Member | Month 5 Closed Beta Focus | Phase 2 Follow-On Ownership |
|---|---|---|
| **Member 1** | Fix discovery UX, map/PIN edge cases, and low-RAM Android scrolling bugs from pilot buyers. | Project Shopping Basket (`MyProjects`), `Match My Project` UI, live `OrderTrackingScreen`. |
| **Member 2** | Fix camera/image upload retries and seller offer/inventory friction from Pune contractors/dealers. | `PaymentScreen` (Razorpay checkout), `ListingAssistantScreen`, `EarningsScreen`, `PayoutHistoryScreen`, `SellerAnalyticsScreen`. |
| **Member 3** | Monitor Atlas Search latency, MongoDB query indexes, and stock-lock edge cases during live pilot orders. | `modules/payments` & `modules/payouts` (RBI-compliant split settlements), `modules/inspections` (14-point checklist), `modules/deliveries`, `modules/subscriptions`, `modules/assistant`. |
| **Member 4** | Support ops team on `/verifications` & `/listings` moderation tooling and publish `apps/web` updates. | Admin `/payments`, `/payouts`, `/refunds`, `/disputes`, `/inspections`, `/deliveries`, `/subscriptions`, `/marketing`, `/analytics`. |

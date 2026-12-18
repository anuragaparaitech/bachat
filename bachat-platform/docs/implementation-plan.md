# BACHAT Engineering Implementation Plan

**Organization:** Aparaitech Software, Pune (`aparaitech.org`)  
**Project Lead:** Anurag Nand  
**Effective Date:** December 18, 2026  
**Target Pilot Geography:** Pune, Maharashtra (Phase 1: Hinjawadi, Wakad, Tathawade, Baner, Ravet)

---

## 1. Purpose and Scope

This implementation plan breaks down the BACHAT startup blueprint into concrete engineering sprints, system boundaries, module ownership, and release gates for our team at Aparaitech Software, Pune.

We are building BACHAT in three controlled stages rather than trying to ship all 62 screens and automated ML features on day one:

1. **MVP Core (Months 1-4, Beta in Month 5, Pune Launch in Month 6):** Must-have 15 features to validate supply listing, nearby discovery, buyer-seller negotiation, admin moderation, and order completion.
2. **Phase 2 Post-Beta (Months 7-9):** Online gateway payments and compliant split payouts, live order tracking, photo/description assistant, Project Shopping Basket / Match My Project, inspection workflow, seller subscriptions, and local tempo delivery coordination.
3. **Phase 3 Scale (Months 10-12+):** Automated price guidance, anomaly/fraud scoring, requirement matching, bulk lot marketplace, enterprise B2B dashboard, and multi-city expansion (PCMC, Mumbai).

---

## 2. Architecture Decisions Up Front

1. **Single Mobile Codebase with Role Switch:** Buyer and Seller workflows live inside one React Native app (`apps/mobile`) with a shared auth session and a clean role switcher. Maintaining two separate mobile apps in Month 3 slows down bug fixes and doubles Play Store release overhead.
2. **Modular Monolith Backend First:** `services/api` runs as one Node.js + TypeScript service (Express or NestJS) split cleanly by domain folder (`modules/*`). Do not introduce microservices or Kafka until traffic warrants it.
3. **MongoDB + 2dsphere + Atlas Search:** Location discovery (5 km, 10 km, 25 km, 50 km) uses GeoJSON coordinates (`Point`) with `2dsphere` indexes from day one. Keyword + faceted filtering runs on MongoDB Atlas Search.
4. **Asset-Light & Compliance-Safe Flows:**
   - Do not build warehouse/bin-location management in MVP.
   - Do not hold buyer money in a regular current account; online payment capture in Phase 2 must route through an authorized RBI-compliant payment gateway marketplace/route setup.
   - Enforce tile **batch/shade matching** checks whenever part-quantity splitting is enabled on flooring/tile listings.

---

## 3. Team Workstream Ownership

| Workstream | Owner | Primary Directories |
|---|---|---|
| Product Lead & Pune Validation | Anurag Nand | `docs/`, field feedback, legal/CA sign-off |
| UI/UX & Brand System | Design Team (Aparaitech Pune) | `packages/shared/src/theme.ts`, Figma -> `apps/mobile/src/theme/` |
| Mobile App (Android-first) | Mobile Devs (Aparaitech Pune) | `apps/mobile/` |
| Backend API, DB & Search | Backend Devs (Aparaitech Pune) | `services/api/`, `packages/shared/`, `infra/` |
| Admin Dashboard & Public Web | Web Devs (Aparaitech Pune) | `apps/admin/`, `apps/web/` |

---

## 4. Phased Build Plan

### Month 1: Validation, Architecture Sign-off & Repo Setup
- Complete field interviews (30 contractors, 20 homeowners, 10 dealers) and log 50 genuine Pune surplus material examples to verify real attributes (units, shades, condition tags, average photo counts).
- Lock the 8 core product categories and category-specific rejection rules (counterfeit, expired chemicals, unsafe electricals).
- Initialize Git repository from `bachat-platform/`, configure `.env` secrets, provision MongoDB Atlas cluster (Mumbai region `ap-south-1`), and set up S3/Cloudinary bucket + Sentry.
- Verify legal/CA requirements (GST/TCS, entity structure, Privacy Policy, Seller Agreement).

### Month 2: Product Design, Schema Lock & API Contracts
- Finalize wireframes for the 15 MVP screens across Buyer, Seller, and Admin flows using BACHAT colors (`#173B32`, `#E5A52B`, `#F5F3EC`, `#242A29`).
- Lock TypeScript DTOs in `packages/shared/` and Mongoose schemas in `services/api/src/models/`.
- Set up CI checks (lint, typecheck, build) and staging deploy pipeline.

### Months 3-4: MVP Development Sprints (8 Two-Week Sprints / 4 Sprints per Month)

#### Sprint 1 (Weeks 1-2): Identity, Roles & Base Shell
- **Backend:** `Users`, `BuyerProfiles`, `SellerProfiles`, `Addresses`, `VerificationRecords`, `AuditLogs`. OTP login (SMS provider sandbox + test bypass for dev), Google OAuth token verification, JWT access/refresh tokens, role switching (`buyer` / `seller`).
- **Mobile:** Splash, Onboarding, Phone + OTP screens, Location/PIN setup (Google Maps geocoding), empty tab navigation shell.
- **Admin:** Login page, RBAC middleware (`Staff` permissions), base layout shell.

#### Sprint 2 (Weeks 3-4): Categories, Seller Listings & Media Upload
- **Backend:** `Categories` seed script (8 categories + units), `Listings`, `Inventory`, `ProductImages`, pre-signed S3/Cloudinary upload URLs, image size/format validation, product acceptance policy flags.
- **Mobile (Seller):** Add Product multi-step form (category, brand, specs, quantity/unit, original vs selling price, condition, batch/shade, invoice photo, pickup pin), Seller Inventory list (Pending/Active/Paused/Sold/Reserved).
- **Admin:** Category management + Listing Moderation Queue (Approve / Reject with reason / Remove).

#### Sprint 3 (Weeks 5-6): Hyperlocal Search, Filters & Product Details
- **Backend:** `2dsphere` radius query (`5`, `10`, `25`, `50` km), Atlas Search text index (name, brand, model, specs), filters (min/max price, condition, qty, verification tier, invoice available, delivery available), sort (`newest`, `price_asc`, `nearest`).
- **Mobile (Buyer):** Home feed (Nearby, Recent, Categories), Search screen, Filter drawer, Product Details page (image gallery, discount %, batch/shade, verification badge, pickup/delivery info), Wishlist (`BuyerProfiles` / wishlist API), Seller Public Profile.

#### Sprint 4 (Weeks 7-8): Chat, Offers, Basic Orders & Admin Ops
- **Backend:** `Offers` (make offer, counter-offer, accept, reject, expiry), `Chats` (REST + Socket.io or polling fallback for MVP), `Orders` (confirm order, stock reservation lock so two buyers do not book the same quantity, cancel eligible order, basic status transitions), `Notifications` (FCM push).
- **Mobile:** Chat screen, Offer modal/screen, Basic Order Confirmation & My Orders / Seller Orders views.
- **Admin:** Main KPI Dashboard, User & Seller Verification approval screen, Basic Order management view, Audit Logs viewer.
- **QA & Freeze:** End-to-end testing on real Android devices across low-bandwidth 4G, Play Store internal testing track build.

### Month 5: Closed Beta (Pune Pilot)
- Onboard 30-50 real Pune suppliers (Hinjawadi, Wakad, Tathawade, Baner, Ravet) with assisted photography.
- Upload 200+ genuine listings and invite ~100 pilot buyers.
- Monitor listing approval turnaround (<24h), seller response time (<4h), pickup handovers, and stock-sync edge cases.
- Fix UI friction, geo-radius edge cases, and image compression issues before public rollout.

### Month 6: Public Pune Launch
- Release production Android APK/AAB on Google Play Store and publish `apps/web` Pune corridor pages.
- Activate WhatsApp Business support desk (<2h pilot SLA) and local transport partner directory.
- Track weekly KPIs toward 100 verified sellers, 1,000 active listings, 500 buyers, and 100 completed monthly orders.

---

## 5. Phase 2 & Phase 3 Roadmap (Post-MVP)

### Phase 2 (Months 7-9)
- **Payments & Settlements (`modules/payments`, `modules/payouts`):** Authorized gateway integration (UPI, cards), split/nodal settlement rules per RBI guidelines, automated 5%-8% commission ledger, digital receipts, policy-driven refunds.
- **Inspections (`modules/inspections`):** Inspector assignment, 14-point digital inspection checklist form, Level 3 "Physically Inspected" badge promotion.
- **Deliveries (`modules/deliveries`):** Pickup OTP handover, local tempo/mini-truck dispatch tracking, distance/weight pricing calculator.
- **Project Basket & Match My Project:** Multi-item requirement list matched against nearby stock.
- **Listing Assistant (`modules/assistant`):** Phase 2 photo-to-category/attribute suggestions, description draft helper, and blurry/duplicate photo check.
- **Monetization Modules (`modules/subscriptions`, `modules/marketing`):** Starter/Growth/Pro seller plans, featured listing boosts, coupons, referral tracking.

### Phase 3 (Months 10-12+)
- Resale price estimation model using historical Pune transaction comps.
- Automated anomaly/fraud scoring (duplicate spam, abnormal discounts, suspicious payment velocity).
- Site Clearance Mode for full builder lot tenders and B2B enterprise dashboard.
- Multi-city rollout across PCMC, rest of Pune, and Mumbai.

---

## 6. Definition of Done (Every Sprint)

A feature is not considered complete until:
1. API endpoints validate inputs, enforce role/ownership checks, and write `AuditLogs` for state-changing admin or financial actions.
2. Mobile screens handle loading, empty, offline, and server-error states cleanly on mid-range Android devices.
3. No secrets, hardcoded tokens, or test bypass flags exist outside `.env`.
4. Unit/integration tests cover critical business rules (offer acceptance, quantity reservation, moderation state changes).

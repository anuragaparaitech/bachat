# Database Architecture (23 Core Collections)

Database: **MongoDB** (Mumbai `ap-south-1` cluster in staging/prod) with **MongoDB Atlas Search** and `2dsphere` geospatial indexes.

Every financial or state-changing document carries a unique business ID (e.g., `ORD-YYYYMMDD-XXXX`, `TXN-...`, `PAY-...`) and writes an immutable entry in `AuditLogs`.

## Collection Inventory

| # | Collection | Purpose | Key Indexes / Notes |
|---|---|---|---|
| 1 | `Users` | Core account identity (phone, email, Google ID, active roles, status) | Unique `phone`, `email` (sparse), `status` |
| 2 | `Businesses` | Company/dealer GST, entity name, business type, address ref | `ownerUserId`, `gstin` (sparse) |
| 3 | `SellerProfiles` | Seller bio, verification tier (L1/L2/L3), ratings, payout status | `userId`, `verificationLevel` |
| 4 | `BuyerProfiles` | Buyer preferences, wishlist IDs, saved project baskets | `userId` |
| 5 | `Listings` | Surplus material catalog item, brand, specs, condition, pricing, location | `2dsphere` on `location`, `status`, `categoryId`, `sellerId`, Atlas Search text index |
| 6 | `Categories` | 8 parent categories, sub-categories, accepted units, rejection rules | Unique `slug` |
| 7 | `Inventory` | Live available, reserved, and sold quantities per listing (supports part-qty) | `listingId`, `availableQty` |
| 8 | `ProductImages` | Ordered media references (URL, thumbnail, angle tag, quality status) | `listingId`, `sortOrder` |
| 9 | `Offers` | Buyer price/quantity offers, counter-offers, expiry timestamps | `listingId`, `buyerId`, `sellerId`, `status` |
| 10 | `Orders` | Confirmed purchase orders, line items, pickup/delivery mode, status | Unique `orderNumber`, `buyerId`, `sellerId`, `status` |
| 11 | `Payments` | Gateway payment attempts, UPI/card ref, status, raw webhook logs | Unique `transactionRef`, `orderId`, `status` |
| 12 | `Payouts` | Seller settlement batches, commission deducted, UTR reference | `sellerId`, `orderId`, `status` |
| 13 | `Addresses` | Saved buyer/seller pickup & delivery addresses with PIN and GeoJSON point | `userId`, `pincode`, `2dsphere` |
| 14 | `Reviews` | Post-order ratings and text reviews for sellers/buyers | `orderId`, `targetUserId` |
| 15 | `Chats` | Conversation threads & messages linked to listings/offers | `listingId`, `participants`, `updatedAt` |
| 16 | `Disputes` | Buyer/seller raised disputes, photo evidence, resolution status | `orderId`, `status` |
| 17 | `Inspections` | 14-point digital inspection checklist, photos, inspector ID, outcome | `listingId`, `inspectorId`, `status` |
| 18 | `Deliveries` | Pickup OTP, transport partner details, weight/distance transport estimate, tracking | `orderId`, `status` |
| 19 | `Coupons` | Promo codes, referral rewards, validity window, usage limits | Unique `code`, `active` |
| 20 | `Notifications` | In-app & FCM push notification log | `userId`, `read`, `createdAt` |
| 21 | `AuditLogs` | Immutable trail of admin/system actions (`actorId`, `action`, `diff`) | `entityType`, `entityId`, `createdAt` |
| 22 | `Subscriptions` | Seller monthly plans (`Starter`, `Growth`, `Pro`), billing cycle, status | `sellerId`, `plan`, `status` |
| 23 | `VerificationRecords` | KYC docs, invoice provenance checks, reviewer decision, timestamps | `userId`, `level`, `status` |

## Key Design Rules

1. **Stock Reservation Lock:** When a buyer confirms an order, atomically decrement `Inventory.availableQty` and increment `Inventory.reservedQty` using a conditional `findOneAndUpdate` (`availableQty >= requestedQty`) so concurrent buyers cannot double-book the same lot.
2. **Tile Batch/Shade Integrity:** For Flooring & Tiles listings, store `batchNumber` and `shadeCode`. If `allowPartQuantity` is true, require confirmation that split boxes match the same batch/shade.
3. **Geospatial Privacy:** Return approximate locality/distance (`~2.4 km away, Wakad`) on public `Listings` endpoints. Expose exact site pickup address only after order confirmation or explicit seller approval.

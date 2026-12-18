# API Endpoints Contract (`/api/v1`)

All responses use a consistent envelope: `{ success: boolean, data?: T, error?: { code: string, message: string }, meta?: PaginationMeta }`.

## Phase 1 MVP Endpoints

### Auth & Profile
- `POST /api/v1/auth/otp/request` — Request SMS OTP for Indian mobile (`+91XXXXXXXXXX`)
- `POST /api/v1/auth/otp/verify` — Verify OTP and issue JWT access + refresh tokens
- `POST /api/v1/auth/google` — Verify Google ID token
- `POST /api/v1/auth/refresh` — Rotate refresh token
- `GET /api/v1/users/me` — Fetch current user, active roles, and profiles
- `PATCH /api/v1/users/me` — Update basic profile or switch active app mode
- `POST /api/v1/addresses` / `GET /api/v1/addresses` — Save and manage PIN/GPS addresses

### Seller & Verification
- `POST /api/v1/sellers/onboard` — Register individual or business seller profile
- `POST /api/v1/verifications/submit` — Upload KYC / invoice documents (pre-signed URL ref)
- `GET /api/v1/sellers/:id` — Public seller profile + verification badge + reviews

### Categories, Listings & Uploads
- `GET /api/v1/categories` — List 8 core material categories and accepted units
- `POST /api/v1/uploads/presign` — Generate pre-signed S3/Cloudinary upload signature
- `POST /api/v1/listings` — Create draft/pending listing (goes to moderation queue)
- `GET /api/v1/listings/mine` — Seller inventory filtered by status (`pending`, `active`, `paused`, `reserved`, `sold`, `expired`)
- `PATCH /api/v1/listings/:id` — Edit listing, update stock quantity, pause, or delete
- `GET /api/v1/listings/:id` — Full product details (approximate seller location until order confirmed)

### Hyperlocal Search & Wishlist
- `GET /api/v1/search` — Query params: `q`, `lat`, `lng`, `radiusKm` (`5|10|25|50`), `pincode`, `category`, `brand`, `condition`, `minPrice`, `maxPrice`, `minQty`, `verifiedLevel`, `hasInvoice`, `hasDelivery`, `sellerType`, `sort` (`newest|price_asc|nearest`), `page`, `limit`
- `GET /api/v1/wishlist` / `POST /api/v1/wishlist/:listingId` / `DELETE /api/v1/wishlist/:listingId`

### Chat, Offers & Basic Orders
- `POST /api/v1/chats` — Start or resume conversation thread for a listing
- `GET /api/v1/chats/:id/messages` / `POST /api/v1/chats/:id/messages`
- `POST /api/v1/offers` — Buyer submits price + requested quantity offer
- `PATCH /api/v1/offers/:id/respond` — Seller accepts, rejects, or counters offer
- `POST /api/v1/orders` — Buyer confirms order (atomic inventory reservation check)
- `GET /api/v1/orders` — Buyer or Seller order list
- `PATCH /api/v1/orders/:id/status` — Update pickup/handover/cancellation status

### Admin Control Plane (`/api/v1/admin/*`)
- `GET /api/v1/admin/overview` — Live marketplace KPI counts
- `GET /api/v1/admin/verifications` / `PATCH /api/v1/admin/verifications/:id` — Approve/reject Level 1 & Level 2 verification
- `GET /api/v1/admin/listings` / `PATCH /api/v1/admin/listings/:id/moderate` — Approve/reject/remove listings
- `GET /api/v1/admin/users` / `PATCH /api/v1/admin/users/:id/status` — Suspend/block accounts
- `GET /api/v1/admin/orders` — Monitor orders & disputes
- `GET /api/v1/admin/audit-logs` — Query immutable action history

## Phase 2 Endpoints (Queued After Closed Beta)
- `/api/v1/payments/*` & `/api/v1/webhooks/razorpay` — Gateway order creation, signature verification, split settlements
- `/api/v1/payouts/*` — Seller settlement batches & UTR tracking
- `/api/v1/inspections/*` — Request & submit 14-point inspection reports
- `/api/v1/deliveries/*` — Local tempo dispatch & pickup OTP verification
- `/api/v1/projects/*` — Buyer Project Shopping Basket & Match My Project query
- `/api/v1/assistant/*` — Image suggestion, photo quality check & description drafting
- `/api/v1/subscriptions/*` & `/api/v1/coupons/*` — Seller Starter/Growth/Pro plans & promo codes

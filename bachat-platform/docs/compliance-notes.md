# Compliance & Domain Implementation Rules

Read this before writing payment, listing moderation, or verification code.

## 1. Payments & RBI Settlement Rules (Critical)
- **Never** collect buyer money into a regular corporate bank account as an informal escrow.
- All online payment flows (Phase 2) must use an RBI-authorized Payment Aggregator marketplace/split-settlement arrangement approved by our CA and legal counsel.
- Every `Payments` and `Payouts` record must store exact `orderId`, `grossAmount`, `commissionRate`, `commissionAmount`, `gatewayFee`, `netPayoutAmount`, and `settlementStatus`.

## 2. Product Acceptance & Moderation Policy
Admin moderation and listing validators must reject:
- Counterfeit or unverified branded goods without plausible provenance
- Stolen goods or suspicious bulk stock with zero ownership details
- Expired paints, adhesives, waterproofing chemicals, or hazardous materials
- Unsafe or damaged electrical switchgear/wiring
- Any item violating local safety regulations

## 3. Three-Tier Verification Semantics
Display clear copy in UI badges and API tooltips:
- **Level 1 (`SELLER_VERIFIED`):** Identity and basic contact details checked.
- **Level 2 (`DOCS_VERIFIED`):** Invoice, purchase proof, or ownership documentation checked.
- **Level 3 (`PHYSICALLY_INSPECTED`):** Quantity and visible condition checked by an authorized field inspector.

Never display copy implying BACHAT certifies structural engineering safety or manufacturer warranty unless explicit evidence exists.

## 4. Tile & Finish Batch/Shade Splitting
When `category === "flooring-tiles"` and `allowPartQuantity === true`:
- Require `batchNumber` or explicit `"Mixed / Unverified Batch"` flag on the listing.
- Warn the buyer on Checkout if splitting boxes across a lot or if shade mismatch risk exists.

## 5. GST, TCS & Legal Review Gates
- Before enabling online payments in production, complete Indian CA review for GST applicability and e-commerce TCS reporting hooks (`gstin`, invoice fields on `Businesses` and `Orders`).
- Maintain `AuditLogs` retention and user data deletion/consent hooks in `Users` per Indian data protection standards.

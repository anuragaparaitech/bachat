export enum UserRole {
  BUYER = 'buyer',
  SELLER = 'seller',
  ADMIN = 'admin',
  INSPECTOR = 'inspector',
}

export enum VerificationLevel {
  NONE = 0,
  SELLER_VERIFIED = 1,
  DOCS_VERIFIED = 2,
  PHYSICALLY_INSPECTED = 3,
}

export enum ListingStatus {
  PENDING = 'pending',
  ACTIVE = 'active',
  PAUSED = 'paused',
  RESERVED = 'reserved',
  SOLD = 'sold',
  EXPIRED = 'expired',
  REJECTED = 'rejected',
}

export enum MaterialCondition {
  UNUSED_SEALED = 'unused_sealed',
  UNUSED_OPEN_BOX = 'unused_open_box',
  SURPLUS_GOOD = 'surplus_good',
  REUSABLE_SALVAGED = 'reusable_salvaged',
}

export enum OrderStatus {
  PENDING_CONFIRMATION = 'pending_confirmation',
  CONFIRMED = 'confirmed',
  PICKUP_SCHEDULED = 'pickup_scheduled',
  IN_TRANSIT = 'in_transit',
  DELIVERED = 'delivered',
  COMPLETED = 'completed',
  CANCELLED = 'cancelled',
  DISPUTED = 'disputed',
}

export const NEARBY_RADIUS_KM = [5, 10, 25, 50] as const;

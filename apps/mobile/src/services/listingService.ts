import { api } from './api';
import type { PickedImage } from './uploadService';

export type ListingStatus = 'pending' | 'active' | 'paused' | 'reserved' | 'sold' | 'expired' | 'rejected';

export type Category = { id: string; name: string; units: string[] };

// What the seller types in AddProductScreen
export type ListingDraft = {
  categoryId: string;
  categoryName: string;
  brand: string;
  model: string;
  specs: string;
  quantity: string;
  unit: string;
  originalPrice: string;
  sellingPrice: string;
  condition: string;
  batchNumber: string;
  shadeNumber: string;
  pickupAvailable: boolean;
  deliveryAvailable: boolean;
  invoice: PickedImage | null;
};

// What we show in lists
export type Listing = {
  id: string;
  title: string;
  categoryId: string;
  categoryName: string;
  brand: string;
  model: string;
  specs: string;
  quantity: number;
  unit: string;
  originalPrice?: number;
  sellingPrice: number;
  condition: string;
  batchNumber: string;
  shadeNumber: string;
  pickupAvailable: boolean;
  deliveryAvailable: boolean;
  imageUrls: string[];
  status: ListingStatus;
};

// Used only if GET /categories fails, so the screen can still be built and tested.
// ids are names here, so a real backend will need the real ids.
const FALLBACK_CATEGORIES: Category[] = [
  { id: 'Flooring & Tiles', name: 'Flooring & Tiles', units: ['sq ft', 'box', 'piece'] },
  { id: 'Electrical Materials', name: 'Electrical Materials', units: ['piece', 'meter', 'box'] },
  { id: 'Plumbing Materials', name: 'Plumbing Materials', units: ['piece', 'meter'] },
  { id: 'Bathroom & Sanitary', name: 'Bathroom & Sanitary', units: ['piece', 'set'] },
  { id: 'Doors & Windows', name: 'Doors & Windows', units: ['piece', 'set'] },
  { id: 'Construction Materials', name: 'Construction Materials', units: ['piece', 'bag', 'kg'] },
  { id: 'Interior & Hardware', name: 'Interior & Hardware', units: ['piece', 'set'] },
  { id: 'Paint & Finishing', name: 'Paint & Finishing', units: ['litre', 'piece'] },
];

export async function getCategories(): Promise<Category[]> {
  try {
    const res = await api.get('/categories');
    const list = res.data.data as any[]; // CONFIRM shape
    return list.map((c) => ({
      id: c._id ?? c.id,
      name: c.name,
      units: c.units ?? c.acceptedUnits ?? [],
    }));
  } catch {
    return FALLBACK_CATEGORIES;
  }
}

// Turns the form into the fields the backend needs (CONFIRM names)
export function draftToFields(d: ListingDraft) {
  return {
    title: [d.brand, d.model || d.categoryName].filter(Boolean).join(' '),
    categoryId: d.categoryId,
    brand: d.brand,
    model: d.model,
    specs: d.specs,
    quantity: Number(d.quantity),
    unit: d.unit,
    originalPrice: d.originalPrice ? Number(d.originalPrice) : undefined,
    sellingPrice: Number(d.sellingPrice),
    condition: d.condition.toLowerCase(),
    batchNumber: d.batchNumber,
    shadeNumber: d.shadeNumber,
    pickupAvailable: d.pickupAvailable,
    deliveryAvailable: d.deliveryAvailable,
  };
}

function toListing(r: any): Listing {
  return {
    id: r._id ?? r.id,
    title: r.title ?? [r.brand, r.model].filter(Boolean).join(' '),
    categoryId: r.categoryId?._id ?? r.categoryId ?? '',
    categoryName: r.categoryName ?? r.categoryId?.name ?? '',
    brand: r.brand ?? '',
    model: r.model ?? '',
    specs: r.specs ?? '',
    quantity: Number(r.quantity ?? 0),
    unit: r.unit ?? '',
    originalPrice: r.originalPrice,
    sellingPrice: Number(r.sellingPrice ?? 0),
    condition: r.condition ?? '',
    batchNumber: r.batchNumber ?? '',
    shadeNumber: r.shadeNumber ?? '',
    pickupAvailable: !!r.pickupAvailable,
    deliveryAvailable: !!r.deliveryAvailable,
    imageUrls: r.imageUrls ?? r.images ?? [],
    status: (r.status ?? 'pending') as ListingStatus,
  };
}

// POST /listings: goes to the admin moderation queue as "pending"
export const createListing = (d: ListingDraft, imageUrls: string[], invoiceUrl?: string) =>
  api.post('/listings', { ...draftToFields(d), imageUrls, invoiceUrl });

// GET /listings/mine?status=...  (CONFIRM response shape)
export async function getMyListings(status?: ListingStatus): Promise<Listing[]> {
  const res = await api.get('/listings/mine', { params: status ? { status } : undefined });
  const d = res.data.data;
  const arr: any[] = Array.isArray(d) ? d : d?.items ?? d?.listings ?? [];
  return arr.map(toListing);
}

// PATCH /listings/:id: edit, change stock, pause or resume
export const updateListing = (id: string, patch: Record<string, unknown>) =>
  api.patch(`/listings/${id}`, patch);

// The docs say PATCH handles delete too. CONFIRM how (status value or DELETE method).
export const deleteListing = (id: string) => api.patch(`/listings/${id}`, { status: 'deleted' });

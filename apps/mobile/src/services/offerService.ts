import { api } from './api';
import type { PackInfo } from '../utils';

export type OfferStatus = 'pending' | 'accepted' | 'rejected' | 'countered' | 'expired' | 'withdrawn';

// What the product details screen must pass to OfferScreen
export type OfferListing = {
  id: string;
  title: string;
  sellingPrice: number; // asking price per unit
  unit: string;
  quantity: number; // available stock
  imageUrls?: string[];
  pack?: PackInfo;
};

export type Offer = {
  id: string;
  listingId: string;
  listingTitle: string;
  imageUrl?: string;
  buyerName: string;
  unit: string;
  askingPrice: number;
  offeredPrice: number; // per unit
  quantity: number;
  counterPrice?: number;
  counterQuantity?: number;
  message?: string;
  status: OfferStatus;
  createdAt?: string;
};

// POST /offers  (CONFIRM body with the backend teammate)
export const createOffer = (data: { listingId: string; price: number; quantity: number; message?: string }) =>
  api.post('/offers', data);

function toOffer(r: any): Offer {
  return {
    id: r._id ?? r.id,
    listingId: r.listingId?._id ?? r.listingId ?? '',
    listingTitle: r.listing?.title ?? r.listingId?.title ?? r.listingTitle ?? 'Listing',
    imageUrl: r.listing?.imageUrls?.[0] ?? r.listingId?.imageUrls?.[0],
    buyerName: r.buyer?.name ?? r.buyerId?.name ?? r.buyerName ?? 'Buyer',
    unit: r.unit ?? r.listing?.unit ?? r.listingId?.unit ?? '',
    askingPrice: Number(r.askingPrice ?? r.listing?.sellingPrice ?? r.listingId?.sellingPrice ?? 0),
    offeredPrice: Number(r.price ?? r.offeredPrice ?? 0),
    quantity: Number(r.quantity ?? 0),
    counterPrice: r.counterPrice,
    counterQuantity: r.counterQuantity,
    message: r.message,
    status: (r.status ?? 'pending') as OfferStatus,
    createdAt: r.createdAt,
  };
}

// The docs don't list a route for the seller's offers. CONFIRM this one.
export async function getOffersReceived(status?: OfferStatus): Promise<Offer[]> {
  const res = await api.get('/offers', { params: { role: 'seller', status } });
  const d = res.data.data;
  const arr: any[] = Array.isArray(d) ? d : d?.items ?? d?.offers ?? [];
  return arr.map(toOffer);
}

export type OfferAction = 'accept' | 'reject' | 'counter';

// PATCH /offers/:id/respond  (CONFIRM body)
export const respondToOffer = (id: string, action: OfferAction, counter?: { price: number; quantity: number }) =>
  api.patch(`/offers/${id}/respond`, {
    action,
    counterPrice: counter?.price,
    counterQuantity: counter?.quantity,
  });

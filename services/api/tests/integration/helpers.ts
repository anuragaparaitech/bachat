// These tests call a RUNNING API over HTTP. Set API_URL and the TEST_* values first.
export const API_URL = process.env.API_URL ?? '';
export const BUYER = process.env.TEST_BUYER_TOKEN ?? '';
export const SELLER = process.env.TEST_SELLER_TOKEN ?? '';
export const LISTING_ID = process.env.TEST_LISTING_ID ?? '';

export async function call(method: string, path: string, token?: string, body?: unknown) {
  const res = await fetch(`${API_URL}${path}`, {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  const json: any = await res.json().catch(() => ({}));
  return { status: res.status, body: json };
}

// the docs do not say if lists are data[] or data.items[]
export const items = (body: any): any[] => (Array.isArray(body.data) ? body.data : body.data?.items ?? []);
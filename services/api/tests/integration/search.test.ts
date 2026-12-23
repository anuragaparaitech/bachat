import { API_URL, call, items } from './helpers';

const suite = API_URL ? describe : describe.skip;
const HINJAWADI = 'lat=18.5913&lng=73.7389';

suite('Search and filters', () => {
  it.each([5, 10, 25, 50])('accepts a %i km radius', async (km) => {
    const res = await call('GET', `/search?${HINJAWADI}&radiusKm=${km}`);
    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
  });

  it('rejects a radius outside 5/10/25/50', async () => {
    const res = await call('GET', `/search?${HINJAWADI}&radiusKm=7`);
    expect(res.status).toBe(400);
  });

  it('keeps results inside the price range', async () => {
    const res = await call('GET', `/search?${HINJAWADI}&radiusKm=50&minPrice=100&maxPrice=1000`);
    expect(res.status).toBe(200);
    for (const listing of items(res.body)) {
      expect(listing.price).toBeGreaterThanOrEqual(100);
      expect(listing.price).toBeLessThanOrEqual(1000);
    }
  });

  it('sorts by price, lowest first', async () => {
    const res = await call('GET', `/search?${HINJAWADI}&radiusKm=50&sort=price_asc`);
    const prices = items(res.body).map((l) => l.price);
    expect(prices).toEqual([...prices].sort((a, b) => a - b));
  });

  it('does not expose the pickup street address', async () => {
    const res = await call('GET', `/search?${HINJAWADI}&radiusKm=50`);
    expect(res.status).toBe(200);
    for (const listing of items(res.body)) {
      expect(listing.pickupAddress).toBeUndefined();
      expect(listing.addressLine1).toBeUndefined();
    }
  });
});
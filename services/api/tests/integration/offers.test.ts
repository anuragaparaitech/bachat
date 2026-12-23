import { API_URL, BUYER, SELLER, LISTING_ID, call, items } from './helpers';

// Request bodies are assumed: confirm the field names with the backend developer.
const suite = API_URL && BUYER && SELLER && LISTING_ID ? describe : describe.skip;

suite('Wishlist and offers', () => {
  let offerId = '';

  it('saves a listing to the wishlist and removes it', async () => {
    expect((await call('POST', `/wishlist/${LISTING_ID}`, BUYER)).status).toBeLessThan(300);
    const list = await call('GET', '/wishlist', BUYER);
    expect(items(list.body).some((w) => [w.id, w.listingId].includes(LISTING_ID))).toBe(true);
    expect((await call('DELETE', `/wishlist/${LISTING_ID}`, BUYER)).status).toBeLessThan(300);
  });

  it('refuses an offer without a login', async () => {
    const res = await call('POST', '/offers', undefined, { listingId: LISTING_ID, price: 500, quantity: 1 });
    expect(res.status).toBe(401);
  });

  it('refuses a zero quantity', async () => {
    const res = await call('POST', '/offers', BUYER, { listingId: LISTING_ID, price: 500, quantity: 0 });
    expect(res.status).toBe(400);
  });

  it('lets a buyer make an offer', async () => {
    const res = await call('POST', '/offers', BUYER, { listingId: LISTING_ID, price: 500, quantity: 1 });
    expect(res.status).toBeLessThan(300);
    offerId = res.body.data.id;
    expect(offerId).toBeDefined();
  });

  it('stops the buyer answering their own offer', async () => {
    const res = await call('PATCH', `/offers/${offerId}/respond`, BUYER, { action: 'accept' });
    expect(res.status).toBe(403);
  });

  it('lets the seller counter', async () => {
    const res = await call('PATCH', `/offers/${offerId}/respond`, SELLER, { action: 'counter', price: 600 });
    expect(res.status).toBe(200);
  });
});
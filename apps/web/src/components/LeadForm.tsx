'use client';
import { useState, type FormEvent } from 'react';
import { BACHAT_CATEGORIES, isValidIndianMobile, isValidPincode } from '@bachat/shared';

const API = process.env.NEXT_PUBLIC_API_BASE_URL ?? 'http://localhost:4000/api/v1';

export default function LeadForm({ defaultPincode = '' }: { defaultPincode?: string }) {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle');
  const [error, setError] = useState('');

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    if (!data.name.trim()) return setError('Enter your name.');
    if (!isValidIndianMobile(data.phone)) return setError('Enter a valid 10-digit mobile number.');
    if (!isValidPincode(data.pincode)) return setError('Enter a valid 6-digit PIN code.');
    if (!data.consent) return setError('Tick the box so we can contact you.');

    setError('');
    setStatus('sending');
    try {
      const res = await fetch(`${API}/leads`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, consent: true }),
      });
      if (!res.ok) throw new Error();
      setStatus('sent');
    } catch {
      setStatus('idle');
      setError('We could not send your details. Please try again later.');
    }
  }

  if (status === 'sent') return <p role="status">Thank you. Our team will contact you.</p>;

  return (
    <form onSubmit={submit} noValidate>
      <label>Name<input name="name" required autoComplete="name" /></label>
      <label>Mobile number<input name="phone" type="tel" required autoComplete="tel" /></label>
      <label>PIN code<input name="pincode" inputMode="numeric" defaultValue={defaultPincode} required /></label>
      <label>
        Material category
        <select name="category">
          {BACHAT_CATEGORIES.map((c) => <option key={c.slug} value={c.slug}>{c.name}</option>)}
        </select>
      </label>
      <label>What do you have?<textarea name="message" rows={3} maxLength={500} /></label>
      <label className="check">
        <input type="checkbox" name="consent" required />
        <span>I agree to be contacted about selling materials on BACHAT.</span>
      </label>
      {error && <p role="alert">{error}</p>}
      <button className="btn" disabled={status === 'sending'}>
        {status === 'sending' ? 'Sending...' : 'Send details'}
      </button>
    </form>
  );
}
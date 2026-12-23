import Link from 'next/link';
import { AREAS } from '../lib/areas';

export default function AreaLinks({ current }: { current?: string }) {
  return (
    <ul className="grid">
      {AREAS.filter((a) => a.slug !== current).map((a) => (
        <li key={a.slug} className="card">
          <Link href={`/pune/${a.slug}`}>Surplus materials in {a.name}</Link>
          <div>PIN {a.pincode}</div>
        </li>
      ))}
    </ul>
  );
}
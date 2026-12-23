import { BACHAT_CATEGORIES } from '@bachat/shared';
import AreaLinks from '../components/AreaLinks';
import LeadForm from '../components/LeadForm';

export default function HomePage() {
  return (
    <>
      <h1>Leftover building material? Sell it near you.</h1>
      <p>BACHAT is a marketplace for construction surplus, starting in west Pune.</p>
      <a className="btn" href="#sell">List your surplus</a>

      <h2>What you can buy and sell</h2>
      <ul className="grid">
        {BACHAT_CATEGORIES.map((c) => <li key={c.slug} className="card">{c.name}</li>)}
      </ul>

      <h2>Launch areas</h2>
      <AreaLinks />

      <h2 id="sell">Supplier enquiry</h2>
      <LeadForm />
    </>
  );
}
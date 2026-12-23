import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import AreaLinks from '../../../components/AreaLinks';
import LeadForm from '../../../components/LeadForm';
import { AREAS } from '../../../lib/areas';

type Props = { params: Promise<{ area: string }> };

const findArea = (slug: string) => AREAS.find((a) => a.slug === slug);

// only the five launch areas exist; anything else is a 404
export const dynamicParams = false;

export function generateStaticParams() {
  return AREAS.map((a) => ({ area: a.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const area = findArea((await params).area);
  if (!area) return {};
  return {
    title: `Construction surplus in ${area.name}, Pune`,
    description: `Buy and sell surplus tiles, fittings and building materials in ${area.name} (PIN ${area.pincode}), Pune.`,
    alternates: { canonical: `/pune/${area.slug}` },
  };
}

export default async function AreaPage({ params }: Props) {
  const area = findArea((await params).area);
  if (!area) notFound();

  return (
    <>
      <h1>Construction surplus in {area.name}, Pune</h1>
      <p>
        Have material left over from a site or home project in {area.name} (PIN {area.pincode})?
        Tell us what you have and we will help you list it.
      </p>
      <h2>Supplier enquiry</h2>
      <LeadForm defaultPincode={area.pincode} />
      <h2>Other areas</h2>
      <AreaLinks current={area.slug} />
    </>
  );
}
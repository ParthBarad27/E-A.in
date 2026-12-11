import { Reveal } from '../_components/PageMotion';
import { createPageMetadata } from '../data/seo';

export const metadata = createPageMetadata({
  title: 'Sponsors & Partners',
  description:
    'See sponsor and partner updates for Esperanza & Aashayein 2026–27, the PRMIT&R festival in Badnera-Amravati.',
  path: '/sponsors/'
});

export default function SponsorsPage() {
  return (
    <section className="page-section container">
      <Reveal className="content-card flex min-h-[70svh] w-full flex-col items-center justify-center p-8 text-center md:p-12">
        <p className="eyebrow">Sponsors &amp; Partners</p>
        <h1 className="text-4xl sm:text-6xl">Coming Soon</h1>
      </Reveal>
    </section>
  );
}

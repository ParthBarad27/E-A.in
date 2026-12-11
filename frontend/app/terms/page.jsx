import { createPageMetadata } from '../data/seo';

export const metadata = createPageMetadata({
  title: 'Terms & Conditions',
  description:
    'Review the terms for using this informational website and confirm festival details with the Esperanza & Aashayein organizers.',
  path: '/terms/'
});

export default function TermsPage() {
  return (
    <section className="page-section container">
      <div className="page-intro"><p className="eyebrow">Information</p><h1>Terms &amp; Conditions</h1></div>
      <article className="content-card policy-copy">
        <p>This website provides static information about Esperanza &amp; Aashayein 2026–27 for general reference.</p>
        <p>Event details and schedules may change. Please confirm current information with the organizers before making travel or participation arrangements.</p>
        <p>This site does not accept registrations, payments, account creation, or certificate requests.</p>
        <p>For questions about these terms, please contact the college faculty.</p>
      </article>
    </section>
  );
}

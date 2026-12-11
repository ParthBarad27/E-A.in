import { createPageMetadata } from '../data/seo';

export const metadata = createPageMetadata({
  title: 'Refund Policy',
  description:
    'Information about refunds for Esperanza & Aashayein. This website does not collect registrations or payments.',
  path: '/refund-policy/'
});

export default function RefundPolicyPage() {
  return (
    <section className="page-section container">
      <div className="page-intro"><p className="eyebrow">Information</p><h1>Refund Policy</h1></div>
      <article className="content-card policy-copy">
        <p>This informational website does not accept registrations or payments. No payment is collected through this site.</p>
        <p>For questions about an event registration or a payment made through another service, please contact the college faculty directly.</p>
      </article>
    </section>
  );
}

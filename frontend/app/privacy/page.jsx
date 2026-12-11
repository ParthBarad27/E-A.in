import { createPageMetadata } from '../data/seo';

export const metadata = createPageMetadata({
  title: 'Privacy Policy',
  description:
    'Read how the Esperanza & Aashayein static information website handles privacy, hosting data and external links.',
  path: '/privacy/'
});

export default function PrivacyPage() {
  return (
    <section className="page-section container">
      <div className="page-intro"><p className="eyebrow">Information</p><h1>Privacy Policy</h1></div>
      <article className="content-card policy-copy">
        <p>This website is a static, frontend-only information site. It does not provide sign-in, registration, payment, certificate, or contact submission features.</p>
        <p>The website does not send form data to a backend and does not use account cookies. Basic technical information may be processed by the hosting provider to deliver the site.</p>
        <p>Links to external websites, if any, are governed by those websites’ own privacy policies.</p>
        <p>For privacy questions, please contact the college faculty.</p>
      </article>
    </section>
  );
}

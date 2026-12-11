'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { MapPin } from 'lucide-react';
import { usePathname } from 'next/navigation';

const quickLinks = [
  ['/events', 'Events'],
  ['/schedule', 'Schedule'],
  ['/team', 'Team'],
  ['/gallery', 'Gallery'],
  ['/sponsors', 'Sponsors'],
  ['/about', 'About']
];

const legalLinks = [
  ['/refund-policy', 'Refund Policy'],
  ['/privacy', 'Privacy Policy'],
  ['/terms', 'Terms & Conditions']
];

export default function SiteFooter() {
  const pathname = usePathname();

  if (pathname === '/') return null;

  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <section>
          <Link className="footer-brand" href="/">
            ESPERANZA <span>&amp; AASHAYEIN 2026–27</span>
          </Link>
          <p>National Level Tech Fest</p>
          <p>Theme: I² – Ideas to Impact</p>
          <p>December 17–24, 2026</p>
          <p>PRMIT&amp;R, Badnera-Amravati</p>
        </section>
        <section>
          <h2>Explore</h2>
          {quickLinks.map(([href, label]) => <Link key={href} href={href}>{label}</Link>)}
        </section>
        <section>
          <h2>Information</h2>
          {legalLinks.map(([href, label]) => <Link key={href} href={href}>{label}</Link>)}
        </section>
        <section>
          <h2>Contact</h2>
          <p className="inline-flex items-start gap-2">
            <MapPin className="mt-1 shrink-0" size={15} aria-hidden="true" />
            PRMIT&amp;R, Badnera-Amravati, Maharashtra
          </p>
        </section>
      </div>
      <motion.p className="copyright" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
        Copyright 2026 PRMIT&amp;R. All rights reserved.
      </motion.p>
    </footer>
  );
}

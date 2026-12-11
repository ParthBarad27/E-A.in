import Link from 'next/link';
import { ArrowRight, Mail, MapPin, Sparkles } from 'lucide-react';
import { Reveal } from '../_components/PageMotion';
import { createPageMetadata } from '../data/seo';

export const metadata = createPageMetadata({
  title: 'About the Festival',
  description:
    'Learn about Esperanza, the national-level tech fest, and Aashayein, the cultural festival organized by Vidarbha Youth Welfare Society at PRMIT&R.',
  path: '/about/'
});

export default function AboutPage() {
  return (
    <section className="page-section container about-content">
      <Reveal className="page-intro">
        <p className="eyebrow">About the fest</p>
        <h1>Esperanza &amp; Aashayein 2026–27</h1>
        <p>I² – Ideas to Impact · December 17–24, 2026 · Organized by Vidarbha Youth Welfare Society.</p>
      </Reveal>
      <Reveal className="content-card overflow-hidden p-6 md:p-10">
        <p className="eyebrow">The institute</p>
        <h2>Prof. Ram Meghe Institute of Technology &amp; Research</h2>
        <p className="text-slate-300">Badnera-Amravati, Maharashtra · Autonomous Institute · NAAC Accredited Grade A+</p>
        <div className="divider-gradient my-6" />
        <div className="grid gap-8 md:grid-cols-2">
          <Reveal hover={{ y: -3 }}>
            <p className="mb-2 inline-flex items-center gap-2 text-sm uppercase tracking-[0.15em] text-cyan-300"><Sparkles size={16} /> Esperanza</p>
            <h3 className="text-xl">National Level Tech Fest</h3>
            <p>Esperanza means “hope” in Spanish. Under the theme “I² – Ideas to Impact”, students come together for technology, project showcases, sports, and creative challenges.</p>
          </Reveal>
          <Reveal hover={{ y: -3 }}>
            <p className="mb-2 inline-flex items-center gap-2 text-sm uppercase tracking-[0.15em] text-primary-light"><Sparkles size={16} /> Aashayein</p>
            <h3 className="text-xl">Cultural Fest</h3>
            <p>Aashayein means “hopes” in Hindi. Music, traditions, concerts, and campus performances bring the fest community together.</p>
          </Reveal>
        </div>
      </Reveal>
      <div className="grid gap-5 lg:grid-cols-2">
        <Reveal className="content-card p-6 md:p-8">
          <p className="eyebrow">Get in touch</p>
          <h2>Contact the fest organizers</h2>
          <p>This is an informational, frontend-only website. It does not collect submissions, account data, or payments.</p>
          <a className="btn btn-primary mt-2" href="mailto:esperanza2k26@gmail.com">
            <Mail size={16} aria-hidden="true" /> Email the organizers
          </a>
        </Reveal>
        <Reveal className="content-card p-6 md:p-8" delay={0.08}>
          <p className="eyebrow">Visit us</p>
          <h2>PRMIT&amp;R, Badnera-Amravati</h2>
          <p className="inline-flex items-start gap-2"><MapPin className="mt-1 shrink-0 text-accent" size={17} /> Maharashtra – 444701</p>
          <a className="text-link mt-2" href="https://maps.google.com/?q=PRMITR+Badnera+Amravati" target="_blank" rel="noopener noreferrer">
            View on Google Maps <ArrowRight size={16} aria-hidden="true" />
          </a>
        </Reveal>
      </div>
      <Reveal>
        <Link className="text-link" href="/events">Explore the events <ArrowRight size={16} aria-hidden="true" /></Link>
      </Reveal>
    </section>
  );
}

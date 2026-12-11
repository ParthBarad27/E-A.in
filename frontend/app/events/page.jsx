import EventBrowser from '../_components/EventBrowser';
import { Reveal } from '../_components/PageMotion';
import events from '../data/events.json';
import { createPageMetadata } from '../data/seo';

export const metadata = createPageMetadata({
  title: 'Events',
  description:
    'Browse technical, cultural, gaming, sports and creative events at Esperanza & Aashayein 2026–27, PRMIT&R, Badnera-Amravati.',
  path: '/events/'
});

export default function EventsPage() {
  return (
    <section className="page-section container events-theme events-list-page">
      <Reveal className="page-intro">
        <h1>All Events</h1>
        <p>Browse all {events.length} events. Event information not yet announced is marked Coming Soon.</p>
      </Reveal>
      <EventBrowser />
    </section>
  );
}

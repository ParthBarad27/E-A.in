import EventBrowser from '../_components/EventBrowser';
import { Reveal } from '../_components/PageMotion';
import events from '../data/events.json';

export const metadata = { title: 'Events', description: 'Explore the events at Esperanza & Aashayein 2026–27.' };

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

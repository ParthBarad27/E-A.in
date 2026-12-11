import ScheduleTimeline from '../_components/ScheduleTimeline';
import { createPageMetadata } from '../data/seo';

export const metadata = createPageMetadata({
  title: 'Festival Schedule',
  description:
    'View the Esperanza & Aashayein 2026–27 festival week schedule, with activities from December 17 to 24 at PRMIT&R, Badnera-Amravati.',
  path: '/schedule/'
});

export default function SchedulePage() {
  return (
    <section className="schedule-theme">
      <ScheduleTimeline />
    </section>
  );
}

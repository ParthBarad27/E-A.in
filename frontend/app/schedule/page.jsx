import ScheduleTimeline from '../_components/ScheduleTimeline';

export const metadata = { title: 'Schedule', description: 'The Esperanza & Aashayein 2026–27 schedule, December 17–24, 2026.' };

export default function SchedulePage() {
  return (
    <section className="schedule-theme">
      <ScheduleTimeline />
    </section>
  );
}

import Link from 'next/link';
import Image from 'next/image';
import events from '../data/events.json';

const priorityOrder = ['junior-scientist', 'project-competition', 'quiz-a-thon', 'coding-decoding', 'snake-and-ladder'];
const prioritizedEvents = [...events].sort((first, second) => {
  const firstRank = first.status === 'confirmed' ? priorityOrder.indexOf(first.slug) : priorityOrder.length;
  const secondRank = second.status === 'confirmed' ? priorityOrder.indexOf(second.slug) : priorityOrder.length;
  return firstRank - secondRank;
});

function getEventSummary(event) {
  if (event.status === 'coming-soon') return 'Event details coming soon';
  if (event.slug === 'junior-scientist') return 'First prize: Laptop';
  if (event.totalPrizePool > 0) {
    return `Prize pool ₹${event.totalPrizePool.toLocaleString('en-IN')}`;
  }

  const prize = event.prizes?.find((item) => item.amount || item.description);
  if (prize?.amount) return `${prize.position} prize ₹${prize.amount.toLocaleString('en-IN')}`;
  return prize?.description || 'Event details available';
}

export default function EventBrowser() {
  return (
    <>
      <p className="event-list-count">
        {events.length} events <span aria-hidden="true">·</span> {priorityOrder.length} with details available
      </p>
      <div className="event-grid">
        {prioritizedEvents.map((event, index) => (
          <article className="event-card" key={event.slug}>
            <Link className="event-card-link" href={`/events/${event.slug}`} aria-label={`${event.name}: ${getEventSummary(event)}`}>
              <Image
                className="event-card-poster"
                src={event.cardPoster}
                alt={`${event.name} event poster`}
                width={1254}
                height={1254}
                sizes="(max-width: 760px) 244px, 237px"
                loading={index === 0 ? 'eager' : 'lazy'}
              />
              <div className="event-card-content">
                <div>
                  <h2>{event.name}</h2>
                  <p className="event-prize">{getEventSummary(event)}</p>
                </div>
                <span className="event-card-cta">
                  View event
                  <span aria-hidden="true">→</span>
                </span>
              </div>
            </Link>
          </article>
        ))}
      </div>
    </>
  );
}

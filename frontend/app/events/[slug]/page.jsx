import Link from 'next/link';
import { notFound } from 'next/navigation';
import { CalendarDays, Clock3, MapPin, Trophy } from 'lucide-react';
import Image from 'next/image';
import events from '../../data/events.json';
import { Reveal } from '../../_components/PageMotion';
import { JsonLd } from '../../_components/JsonLd';
import { createPageMetadata, SITE_URL } from '../../data/seo';

export function generateStaticParams() {
  return events.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const event = events.find((item) => item.slug === slug);
  return event
    ? createPageMetadata({
      title: event.name,
      description: event.status === 'coming-soon'
        ? `Updates for ${event.name} at Esperanza & Aashayein 2026–27, PRMIT&R’s festival in Badnera-Amravati.`
        : `${event.shortDescription || event.description} Part of Esperanza & Aashayein 2026–27 at PRMIT&R, Badnera-Amravati.`,
      path: `/events/${event.slug}/`,
      image: event.poster || event.cardPoster,
      imageAlt: `${event.name} event poster`
    })
    : createPageMetadata({
      title: 'Event not found',
      description: 'The requested Esperanza & Aashayein event could not be found.',
      path: '/events/'
    });
}

export default async function EventDetailPage({ params }) {
  const { slug } = await params;
  const event = events.find((item) => item.slug === slug);
  if (!event) notFound();

  const coordinators = [
    ...(event.facultyCoordinators || []).map((person) => ({ ...person, role: 'Faculty coordinator' })),
    ...(event.studentCoordinators || []).map((person) => ({ ...person, role: 'Student coordinator' }))
  ];
  const individualFee = event.entryFee?.individual;
  const teamFee = event.entryFee?.team;
  const formatFee = (fee) => fee == null
    ? 'Coming soon'
    : fee > 0
      ? `₹${fee.toLocaleString('en-IN')}`
      : 'Free';
  const individualFeeLabel = individualFee == null
    ? 'Coming soon'
    : individualFee === 0 && (teamFee > 0 || !event.teamSize?.isIndividual)
      ? 'Not applicable'
      : formatFee(individualFee);
  const teamFeeLabel = teamFee == null
    ? 'Coming soon'
    : teamFee === 0 && (individualFee > 0 || event.teamSize?.isIndividual)
      ? 'Not applicable'
      : formatFee(teamFee);
  const eventStructuredData = [
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
        { '@type': 'ListItem', position: 2, name: 'Events', item: `${SITE_URL}/events/` },
        {
          '@type': 'ListItem',
          position: 3,
          name: event.name,
          item: `${SITE_URL}/events/${event.slug}/`
        }
      ]
    },
    ...(event.status === 'confirmed' && event.date && event.venue
      ? [{
        '@type': 'Event',
        name: event.name,
        description: event.description,
        image: event.poster || event.cardPoster,
        url: `${SITE_URL}/events/${event.slug}/`,
        startDate: event.date,
        eventStatus: 'https://schema.org/EventScheduled',
        eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
        location: {
          '@type': 'Place',
          name: event.venue,
          address: {
            '@type': 'PostalAddress',
            addressLocality: 'Badnera-Amravati',
            addressRegion: 'Maharashtra',
            postalCode: '444701',
            addressCountry: 'IN'
          }
        },
        organizer: { '@id': `${SITE_URL}/#organizer` }
      }]
      : [])
  ];

  return (
    <div className="events-theme event-detail-page">
      <JsonLd data={{ '@context': 'https://schema.org', '@graph': eventStructuredData }} />
      <Reveal as="section" className={`detail-hero category-${event.category}`}>
        <div className="container">
          <p className="eyebrow"><Link href="/events">All events</Link> / {event.category}</p>
          <h1>{event.name}</h1>
          <p>{event.shortDescription || event.description}</p>
          <div className="mt-5 flex flex-wrap gap-2">
            {event.status === 'coming-soon' ? <span className="badge badge-quiz">Coming Soon</span> : null}
            {event.date ? <span className="badge badge-technical"><CalendarDays size={13} /> {new Intl.DateTimeFormat('en-IN', { dateStyle: 'medium', timeZone: 'Asia/Kolkata' }).format(new Date(event.date))}</span> : null}
            {event.startTime ? <span className="badge badge-quiz"><Clock3 size={13} /> {event.startTime}</span> : null}
            {event.venue ? <span className="badge badge-robotics"><MapPin size={13} /> {event.venue}</span> : null}
          </div>
        </div>
      </Reveal>
      {event.status === 'coming-soon' ? (
        <section className="page-section container">
          <Reveal className="content-card">
            <h2>Coming Soon</h2>
            <p>Event information and posters will be shared as soon as they are available.</p>
            <Link className="text-link" href="/events">← Back to all events</Link>
          </Reveal>
        </section>
      ) : (
      <section className="page-section container detail-layout">
        <div className="detail-main">
          {event.poster ? (
            <Reveal className="event-detail-poster">
              <Image
                src={event.poster}
                alt={`${event.name} event poster`}
                width={900}
                height={1280}
                sizes="(max-width: 900px) 100vw, 65vw"
              />
            </Reveal>
          ) : null}
          <Reveal className="content-card">
            <h2>About this event</h2>
            <p>{event.description}</p>
            {event.eligibility ? <p><strong>Eligibility:</strong> {event.eligibility}</p> : null}
            {event.highlights?.length ? <ul className="detail-list">{event.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}</ul> : null}
          </Reveal>
          <Reveal className="content-card" delay={0.04}>
            <h2 className="flex items-center gap-2"><Trophy className="text-secondary" size={20} /> Entry Fee &amp; Participation</h2>
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-border/70 bg-black/20 p-4">
                <p className="mb-1 text-sm text-slate-400">Individual</p>
                <strong className="text-lg text-secondary">{individualFeeLabel}</strong>
              </div>
              <div className="rounded-xl border border-border/70 bg-black/20 p-4">
                <p className="mb-1 text-sm text-slate-400">Team</p>
                <strong className="text-lg text-secondary">{teamFeeLabel}</strong>
              </div>
            </div>
          </Reveal>
          {event.rules?.length ? (
            <Reveal className="content-card" delay={0.06}>
              <h2>Rules</h2>
              <ol className="detail-list">{event.rules.map((rule, index) => <li key={`${index}-${rule}`}>{rule}</li>)}</ol>
            </Reveal>
          ) : null}
          {event.rounds?.length ? (
            <Reveal className="content-card" delay={0.08}>
              <h2>Rounds</h2>
              <div className="detail-list">
                {event.rounds.map((round, index) => (
                  <div key={`${round.name}-${index}`}><strong>{round.name || `Round ${index + 1}`}</strong>{round.description ? <p>{round.description}</p> : null}</div>
                ))}
              </div>
            </Reveal>
          ) : null}
          {event.tracks?.length ? (
            <Reveal className="content-card" delay={0.1}>
              <h2>Tracks</h2>
              <div className="detail-list">
                {event.tracks.map((track, index) => (
                  <div key={`${track.name}-${index}`}><strong>{track.name}</strong>{track.description ? <p>{track.description}</p> : null}</div>
                ))}
              </div>
            </Reveal>
          ) : null}
          {event.prizes?.length ? (
            <Reveal className="content-card" delay={0.12}>
              <h2>Prizes</h2>
              <div className="prize-grid">
                {event.prizes.map((prize, index) => (
                  <div className="prize-card" key={`${prize.position}-${index}`}>
                    <strong>{prize.position}</strong>
                    {typeof prize.amount === 'number' ? <span>₹{prize.amount.toLocaleString('en-IN')}</span> : null}
                    {prize.description ? <p>{prize.description}</p> : null}
                  </div>
                ))}
              </div>
            </Reveal>
          ) : null}
          {coordinators.length ? (
            <Reveal className="content-card" delay={0.14}>
              <h2>Coordinators</h2>
              <div className="coordinator-grid">
                {coordinators.map((person, index) => (
                  <div key={`${person.name}-${index}`}>
                    <strong>{person.name}</strong>
                    <span>{person.role}</span>
                    {person.contactNumber ? <a href={`tel:${person.contactNumber}`}>{person.contactNumber}</a> : null}
                  </div>
                ))}
              </div>
            </Reveal>
          ) : null}
          {event.detailsComingSoon?.length ? (
            <Reveal className="content-card" delay={0.16}>
              <h2>More details coming soon</h2>
              <p>{event.detailsComingSoon.join(' · ')}</p>
            </Reveal>
          ) : null}
        </div>
        <Reveal as="aside" className="content-card detail-aside" delay={0.08}>
          <h2>Event information</h2>
          <dl>
            {event.venue ? <><dt>Venue</dt><dd>{event.venue}</dd></> : null}
            {event.date ? <><dt>Date</dt><dd>{new Intl.DateTimeFormat('en-IN', { dateStyle: 'long', timeZone: 'Asia/Kolkata' }).format(new Date(event.date))}</dd></> : null}
            {event.startTime ? <><dt>Start time</dt><dd>{event.startTime}</dd></> : null}
            {event.entryFee ? <><dt>Entry fee</dt><dd>{individualFee > 0 ? `${formatFee(individualFee)} per member` : teamFee > 0 ? `${formatFee(teamFee)} per team` : 'See participation details'}</dd></> : null}
            {event.totalPrizePool ? <><dt>Prize pool</dt><dd>₹{event.totalPrizePool.toLocaleString('en-IN')}</dd></> : null}
            {event.teamSize?.min ? <><dt>Team size</dt><dd>{event.teamSize.min}{event.teamSize.max && event.teamSize.max !== event.teamSize.min ? `–${event.teamSize.max}` : ''} participant(s)</dd></> : null}
          </dl>
          {event.registrationUrl ? (
            <a className="register-event-button" href={event.registrationUrl} target="_blank" rel="noopener noreferrer">
              Register Now
            </a>
          ) : (
            <>
              <button className="register-event-button" type="button" disabled aria-describedby="registration-coming-soon">
                Register Now
              </button>
              <p className="registration-coming-soon" id="registration-coming-soon">Registration form coming soon</p>
            </>
          )}
          <Link className="text-link" href="/events">← Back to all events</Link>
        </Reveal>
      </section>
      )}
    </div>
  );
}

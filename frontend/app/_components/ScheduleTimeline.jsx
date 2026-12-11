'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { Clock3, MapPin } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { scheduleDays } from '../data/site';

export default function ScheduleTimeline() {
  const timelineRef = useRef(null);
  const [activeDayIndex, setActiveDayIndex] = useState(-1);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion) return undefined;

    let frame = 0;

    const updateProgress = () => {
      frame = 0;
      const timeline = timelineRef.current;
      if (!timeline) return;

      const bounds = timeline.getBoundingClientRect();
      const timelineTop = window.scrollY + bounds.top;
      const start = timelineTop - window.innerHeight * 0.2;
      const end = timelineTop + bounds.height - window.innerHeight * 0.48;
      const progress = Math.min(1, Math.max(0, (window.scrollY - start) / Math.max(end - start, 1)));
      timeline.style.setProperty('--schedule-progress-percent', `${Math.min(progress * 100, 100)}%`);

      const cards = [...timeline.querySelectorAll('.schedule-card')];
      const revealLine = window.innerHeight * 0.42;
      let nextActiveDay = -1;

      for (let index = 0; index < cards.length; index += 1) {
        const hasReachedDay = index === 0
          ? cards[index].getBoundingClientRect().top <= revealLine
          : cards[index - 1].getBoundingClientRect().bottom <= revealLine;

        if (!hasReachedDay) break;
        nextActiveDay = index;
      }

      setActiveDayIndex((current) => current === nextActiveDay ? current : nextActiveDay);
    };

    const requestUpdate = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(updateProgress);
    };

    requestUpdate();
    window.addEventListener('scroll', requestUpdate, { passive: true });
    window.addEventListener('resize', requestUpdate);

    return () => {
      window.removeEventListener('scroll', requestUpdate);
      window.removeEventListener('resize', requestUpdate);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [reduceMotion]);

  return (
    <div className="schedule-experience">
      <header className="schedule-heading">
        <p className="eyebrow">December 17 — 24, 2026</p>
        <h1>Fest Week <span>Schedule</span></h1>
      </header>

      <div className="schedule-timeline" ref={timelineRef}>
        <div className="schedule-web-track" aria-hidden="true">
          <div className="schedule-web-fill" />
        </div>
        <Image
          className="schedule-spidi"
          src="https://res.cloudinary.com/drw18zgvr/image/upload/v1796857541/website-assets/schedule-spidi--webp.webp"
          alt=""
          aria-hidden="true"
          width={900}
          height={1384}
          sizes="(max-width: 760px) 72px, 120px"
          loading="eager"
        />

        <ol className="schedule-days">
          {scheduleDays.map((day, index) => (
            <li className="schedule-day" key={day.key} style={{ gridRow: index + 1 }}>
              <motion.article
                className="schedule-card"
                initial={reduceMotion ? false : { opacity: 0, x: index % 2 === 0 ? -56 : 56, y: 18 }}
                animate={reduceMotion || index <= activeDayIndex
                  ? { opacity: 1, x: 0, y: 0 }
                  : { opacity: 0, x: index % 2 === 0 ? -56 : 56, y: 18 }}
                transition={{ duration: 0.58, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="schedule-card-heading">
                  <p className="schedule-date">{day.date}</p>
                  <span className="schedule-day-number">DAY {String(index + 1).padStart(2, '0')}</span>
                </div>
                <h2>{day.title}</h2>
                <ul>
                  {day.items.map((item) => {
                    const parts = item.split('|').map((part) => part.trim());

                    return (
                      <li className="schedule-item" key={item}>
                        {parts.length > 1 ? (
                          <>
                            <Clock3 className="schedule-item-icon" size={17} aria-hidden="true" />
                            <div className="schedule-item-copy">
                              <span className="schedule-item-time">{parts[0]}</span>
                              <strong>{parts[1]}</strong>
                              {parts.length > 2 ? (
                                <span className="schedule-item-location">
                                  <MapPin size={13} aria-hidden="true" />
                                  {parts.slice(2).join(' · ')}
                                </span>
                              ) : null}
                            </div>
                          </>
                        ) : (
                          <>
                            <span className="schedule-item-marker" aria-hidden="true" />
                            <span className="schedule-item-title">{item}</span>
                          </>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </motion.article>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

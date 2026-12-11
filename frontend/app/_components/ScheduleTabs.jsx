'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { Clock3, MapPin } from 'lucide-react';
import { useState } from 'react';
import { scheduleDays } from '../data/site';
import { Reveal } from './PageMotion';

export default function ScheduleTabs() {
  const [activeDay, setActiveDay] = useState('all');
  const days = activeDay === 'all' ? scheduleDays : scheduleDays.filter((day) => day.key === activeDay);

  return (
    <>
      <div className="schedule-tabs" role="group" aria-label="Filter schedule by day">
        <motion.button type="button" aria-pressed={activeDay === 'all'} onClick={() => setActiveDay('all')} whileTap={{ scale: 0.96 }}>All days</motion.button>
        {scheduleDays.map((day) => (
          <motion.button key={day.key} type="button" aria-pressed={activeDay === day.key} onClick={() => setActiveDay(day.key)} whileTap={{ scale: 0.96 }}>
            {day.label}
          </motion.button>
        ))}
      </div>
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          className="schedule-grid"
          key={activeDay}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.22 }}
        >
          {days.map((day, index) => (
            <Reveal as="section" className="schedule-card h-full" delay={index * 0.04} key={day.key}>
                <p className="eyebrow">{day.date}</p>
                <h2>{day.title}</h2>
                <ul>
                  {day.items.map((item) => (
                    <li className="flex items-start gap-3" key={item}>
                      {item.includes('|') ? <MapPin className="mt-1 shrink-0 text-accent" size={15} aria-hidden="true" /> : <Clock3 className="mt-1 shrink-0 text-accent" size={15} aria-hidden="true" />}
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
            </Reveal>
          ))}
        </motion.div>
      </AnimatePresence>
    </>
  );
}

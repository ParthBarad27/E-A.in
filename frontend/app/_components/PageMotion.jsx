'use client';

import { AnimatePresence, MotionConfig, motion, useReducedMotion } from 'framer-motion';
import { usePathname } from 'next/navigation';

export function PageMotion({ children }) {
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();
  const keepsExistingPalette =
    pathname === '/' ||
    ['/events', '/team', '/schedule'].some(
      (route) => pathname === route || pathname.startsWith(`${route}/`)
    );

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={pathname}
          className={keepsExistingPalette ? undefined : 'festival-deep-theme'}
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
          transition={{ duration: 0.28, ease: 'easeOut' }}
        >
          {children}
        </motion.div>
      </AnimatePresence>
    </MotionConfig>
  );
}

export function Reveal({ children, className = '', delay = 0, as = 'div', hover, interactive = true, style, enterFromX = 0 }) {
  const reduceMotion = useReducedMotion();
  const Element = motion[as] || motion.div;

  const trackPointer = (event) => {
    if (!interactive || event.pointerType !== 'mouse') return;

    const bounds = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty('--spot-x', `${event.clientX - bounds.left}px`);
    event.currentTarget.style.setProperty('--spot-y', `${event.clientY - bounds.top}px`);
  };

  return (
    <Element
      className={`${className}${interactive ? ' interactive-surface' : ''}`.trim()}
      initial={reduceMotion ? false : { opacity: 0, y: 20, x: enterFromX }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      whileHover={hover}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
      onPointerMove={trackPointer}
      style={style}
    >
      {children}
    </Element>
  );
}

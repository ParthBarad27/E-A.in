'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';

const pageThemes = [
  { match: /^\/events(?:\/|$)/, name: 'events', primary: '#b76e5a', secondary: '#d9a441' },
  { match: /^\/schedule(?:\/|$)/, name: 'schedule', primary: '#E5283B', secondary: '#1F5FBF' },
  { match: /^\/team(?:\/|$)/, name: 'team', primary: '#A99BF0', secondary: '#F0A04B' },
  {
    match: /^\/(?:about|gallery|sponsors|privacy|refund-policy|terms|certificates)(?:\/|$)/,
    name: 'festival-deep',
    primary: '#2F80ED',
    secondary: '#D61CF0'
  }
];

const defaultTheme = { name: 'festival-deep', primary: '#2F80ED', secondary: '#D61CF0' };

export default function AmbientBackground() {
  const pathname = usePathname();
  const theme = pageThemes.find(({ match }) => match.test(pathname)) || defaultTheme;
  const backgroundRef = useRef(null);

  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return undefined;

    let frame = 0;
    let pointerX = 0;
    let pointerY = 0;

    const trackPointer = (event) => {
      if (event.pointerType !== 'mouse' || frame) return;
      pointerX = event.clientX;
      pointerY = event.clientY;
      frame = window.requestAnimationFrame(() => {
        backgroundRef.current?.style.setProperty('--pointer-x', `${pointerX}px`);
        backgroundRef.current?.style.setProperty('--pointer-y', `${pointerY}px`);
        frame = 0;
      });
    };

    window.addEventListener('pointermove', trackPointer, { passive: true });
    return () => {
      window.removeEventListener('pointermove', trackPointer);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  if (pathname === '/') return null;

  return (
    <div
      ref={backgroundRef}
      className={`ambient-background ambient-${theme.name}`}
      style={{ '--ambient-primary': theme.primary, '--ambient-secondary': theme.secondary }}
      aria-hidden="true"
    >
      <div className="ambient-cursor" />
      <div className="ambient-orb ambient-orb-one" />
      <div className="ambient-orb ambient-orb-two" />
      <div className="ambient-orb ambient-orb-three" />
      <div className="ambient-grid" />
      <div className="ambient-grain" />
    </div>
  );
}

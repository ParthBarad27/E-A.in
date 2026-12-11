'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { CalendarDays, Clock3, House, Users } from 'lucide-react';

const tabs = [
  { href: '/', label: 'Home', Icon: House },
  { href: '/events', label: 'Events', Icon: CalendarDays },
  { href: '/team', label: 'Team', Icon: Users },
  { href: '/schedule', label: 'Schedule', Icon: Clock3 }
];

export default function MobileTabBar() {
  const pathname = usePathname();
  const isEventsPage = pathname === '/events' || pathname.startsWith('/events/');
  const isSchedulePage = pathname === '/schedule' || pathname.startsWith('/schedule/');

  return (
    <nav className={`mobile-tab-bar${isEventsPage ? ' events-page-nav' : ''}${isSchedulePage ? ' schedule-page-nav' : ''}`} aria-label="Main navigation">
      {tabs.map(({ href, label, Icon }) => {
        const isActive = pathname === href || pathname.startsWith(`${href}/`);

        return (
          <Link
            key={href}
            className={`mobile-tab${isActive ? ' active' : ''}`}
            href={href}
            aria-current={isActive ? 'page' : undefined}
          >
            <Icon className="mobile-tab-icon" size={19} strokeWidth={isActive ? 2.4 : 1.9} aria-hidden="true" />
            <span>{label}</span>
          </Link>
        );
      })}
    </nav>
  );
}

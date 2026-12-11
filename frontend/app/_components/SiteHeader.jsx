'use client';

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { CalendarDays, Clock3, House, Menu, Users, X } from 'lucide-react';

const links = [
  ['/', 'Home'],
  ['/events', 'Events'],
  ['/gallery', 'Gallery'],
  ['/team', 'Team'],
  ['/about', 'About Us'],
  ['/sponsors', 'Sponsors'],
  ['/schedule', 'Schedule']
];

const desktopTopLinks = [
  ['/sponsors', 'Sponsors'],
  ['/gallery', 'Gallery'],
  ['/about', 'About Us']
];

const desktopLinks = links.filter(([href]) => !desktopTopLinks.some(([topHref]) => href === topHref));

const sideLinks = [
  { href: '/', label: 'Home', Icon: House },
  { href: '/events', label: 'Events', Icon: CalendarDays },
  { href: '/team', label: 'Team', Icon: Users },
  { href: '/schedule', label: 'Schedule', Icon: Clock3 }
];

function DesktopTopNav({ pathname }) {
  const isEventsPage = pathname === '/events' || pathname.startsWith('/events/');
  const isSchedulePage = pathname === '/schedule' || pathname.startsWith('/schedule/');
  const isTeamPage = pathname === '/team' || pathname.startsWith('/team/');

  return (
    <nav
      className={`desktop-top-nav${isEventsPage ? ' events-page-nav' : ''}${isSchedulePage ? ' schedule-page-nav' : ''}${isTeamPage ? ' team-page-nav' : ''}`}
      aria-label="Featured pages"
    >
      {desktopTopLinks.map(([href, label]) => {
        const isActive = pathname === href || pathname.startsWith(`${href}/`);

        return (
          <Link
            key={href}
            className={`desktop-top-nav-link${isActive ? ' active' : ''}`}
            href={href}
            aria-current={isActive ? 'page' : undefined}
          >
            {label}
          </Link>
        );
      })}
    </nav>
  );
}

function DesktopSideNav({ pathname }) {
  const isEventsPage = pathname === '/events' || pathname.startsWith('/events/');
  const isSchedulePage = pathname === '/schedule' || pathname.startsWith('/schedule/');

  return (
    <nav className={`doomsday-side-nav desktop-side-nav${isEventsPage ? ' events-page-nav' : ''}${isSchedulePage ? ' schedule-page-nav' : ''}`} aria-label="Main navigation">
      {sideLinks.map(({ href, label, Icon }) => {
        const isActive = pathname === href || (href !== '/' && pathname.startsWith(`${href}/`));

        return (
          <Link
            key={href}
            className={`doomsday-side-link${isActive ? ' active' : ''}`}
            href={href}
            aria-current={isActive ? 'page' : undefined}
          >
            <Icon size={20} strokeWidth={1.8} aria-hidden="true" />
            <span>{label}</span>
          </Link>
        );
      })}
    </nav>
  );
}

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuPointerType = useRef('');
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();
  const isHome = pathname === '/';
  const isEventsPage = pathname === '/events' || pathname.startsWith('/events/');
  const isSchedulePage = pathname === '/schedule' || pathname.startsWith('/schedule/');
  const isTeamPage = pathname === '/team' || pathname.startsWith('/team/');

  useEffect(() => {
    const updateScroll = () => setScrolled(window.scrollY > 18);
    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    return () => window.removeEventListener('scroll', updateScroll);
  }, []);

  if (isHome) {
    return (
      <>
        <DesktopTopNav pathname={pathname} />
        <DesktopSideNav pathname={pathname} />
        <div
          className="doomsday-mobile-menu"
          onPointerEnter={(event) => {
            if (event.pointerType === 'mouse') setMenuOpen(true);
          }}
          onPointerLeave={(event) => {
            if (event.pointerType === 'mouse') setMenuOpen(false);
          }}
        >
          <button
            className="doomsday-mobile-menu-toggle"
            type="button"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="doomsday-mobile-navigation"
            onPointerDown={(event) => {
              menuPointerType.current = event.pointerType;
            }}
            onClick={(event) => {
              if (event.detail === 0 || menuPointerType.current !== 'mouse') {
                setMenuOpen((open) => !open);
              } else {
                setMenuOpen(true);
              }
            }}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={menuOpen ? 'close' : 'menu'}
                initial={{ opacity: 0, rotate: -35, scale: 0.8 }}
                animate={{ opacity: 1, rotate: 0, scale: 1 }}
                exit={{ opacity: 0, rotate: 35, scale: 0.8 }}
                transition={{ duration: reduceMotion ? 0 : 0.16 }}
                className="flex"
              >
                {menuOpen ? <X size={21} /> : <Menu size={21} />}
              </motion.span>
            </AnimatePresence>
          </button>
          <AnimatePresence>
            {menuOpen ? (
              <motion.nav
                id="doomsday-mobile-navigation"
                className="doomsday-mobile-menu-panel"
                aria-label="All pages"
                initial={reduceMotion ? false : { opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: reduceMotion ? 0 : 0.2 }}
              >
                {links.map(([href, label], index) => (
                  <motion.div
                    key={href}
                    initial={reduceMotion ? false : { opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.24, delay: reduceMotion ? 0 : index * 0.025 }}
                  >
                    <Link
                      className="doomsday-mobile-menu-link"
                      href={href}
                      aria-current={href === '/' ? 'page' : undefined}
                      onClick={() => setMenuOpen(false)}
                    >
                      {label}
                    </Link>
                  </motion.div>
                ))}
              </motion.nav>
            ) : null}
          </AnimatePresence>
        </div>
      </>
    );
  }

  return (
    <>
      <DesktopTopNav pathname={pathname} />
      <DesktopSideNav pathname={pathname} />
      <Link
        className="desktop-page-brand"
        href="/"
        aria-label="Esperanza and Aashayein home"
      >
        <Image
          src="https://res.cloudinary.com/drw18zgvr/image/upload/v1796857522/website-assets/festival-logo--webp.webp"
          alt="Esperanza and Aashayein 2026–27 fest logo"
          width={1800}
          height={1119}
          sizes="(max-width: 400px) 27vw, (max-width: 760px) 110px, (max-width: 800px) 88px, (max-width: 1240px) 11vw, 136px"
        />
      </Link>
      <div className="desktop-top-nav-spacer" aria-hidden="true" />
      <header className={`site-header${scrolled ? ' is-scrolled' : ''}${isEventsPage ? ' events-page-nav' : ''}${isSchedulePage ? ' schedule-page-nav' : ''}`}>
        <div className="site-header-inner">
          <Link className="brand" href="/" onClick={() => setMenuOpen(false)}>
            <Image
              className="brand-mobile-logo"
              src="https://res.cloudinary.com/drw18zgvr/image/upload/v1796857522/website-assets/festival-logo--webp.webp"
              alt="Esperanza and Aashayein 2026–27 fest logo"
              width={1800}
              height={1119}
              sizes="(max-width: 400px) 27vw, (max-width: 760px) 110px, (max-width: 800px) 88px, (max-width: 1240px) 11vw, 136px"
            />
            <span className="brand-name">ESPERANZA &amp; AASHAYEIN</span>
            <span className="brand-year">2026–27</span>
          </Link>
          <nav className="desktop-nav" aria-label="Main navigation">
            {desktopLinks.map(([href, label]) => (
              <Link
                key={href}
                href={href}
                onClick={() => setMenuOpen(false)}
                aria-current={pathname === href || (href !== '/' && pathname.startsWith(`${href}/`)) ? 'page' : undefined}
                className={pathname === href || (href !== '/' && pathname.startsWith(`${href}/`)) ? 'nav-link active' : 'nav-link'}
              >
                <span className="relative inline-block py-1">
                  {label}
                  <motion.span
                    className="absolute -bottom-0.5 left-0 h-0.5 w-full origin-left rounded-full bg-primary"
                    initial={false}
                    animate={{ scaleX: pathname === href || (href !== '/' && pathname.startsWith(`${href}/`)) ? 1 : 0 }}
                    whileHover={{ scaleX: 1 }}
                    transition={{ duration: reduceMotion ? 0 : 0.22 }}
                  />
                </span>
              </Link>
            ))}
          </nav>
          <button
            className="menu-toggle"
            type="button"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={menuOpen ? 'close' : 'menu'}
                initial={{ opacity: 0, rotate: -35, scale: 0.8 }}
                animate={{ opacity: 1, rotate: 0, scale: 1 }}
                exit={{ opacity: 0, rotate: 35, scale: 0.8 }}
                transition={{ duration: reduceMotion ? 0 : 0.16 }}
                className="flex"
              >
                {menuOpen ? <X size={21} /> : <Menu size={21} />}
              </motion.span>
            </AnimatePresence>
          </button>
        </div>
        <AnimatePresence>
          {menuOpen ? (
            <motion.nav
              id="mobile-navigation"
              className="mobile-nav"
              aria-label="Mobile navigation"
              initial={reduceMotion ? false : { opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
            >
              {links.map(([href, label], index) => (
                <motion.div
                  key={href}
                  initial={reduceMotion ? false : { opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.24, delay: reduceMotion ? 0 : index * 0.025 }}
                >
                  <Link
                    href={href}
                    aria-current={pathname === href || (href !== '/' && pathname.startsWith(`${href}/`)) ? 'page' : undefined}
                    className={pathname === href || (href !== '/' && pathname.startsWith(`${href}/`)) ? 'mobile-nav-link active' : 'mobile-nav-link'}
                    onClick={() => setMenuOpen(false)}
                  >
                    {label}
                  </Link>
                </motion.div>
              ))}
            </motion.nav>
          ) : null}
        </AnimatePresence>
      </header>
    </>
  );
}

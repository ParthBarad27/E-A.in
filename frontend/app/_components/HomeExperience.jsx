'use client';

import Link from 'next/link';
import Image from 'next/image';
import cloudinaryLoader from '../cloudinary-loader';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, ArrowRight, Building2, Music2, Sparkles } from 'lucide-react';
import { useEffect, useRef, useState, useSyncExternalStore } from 'react';

const reducedMotionQuery = '(prefers-reduced-motion: reduce)';
const castleSrc =
  'https://res.cloudinary.com/drw18zgvr/image/upload/v1796857539/website-assets/reference-castle--webp.webp';
const heroSrc =
  'https://res.cloudinary.com/drw18zgvr/image/upload/v1796857484/website-assets/doom-hero--webp.webp';
const preloadImageWidths = [360, 384, 640, 750, 828, 1080, 1200, 1600, 1920];
const heroSrcSet = buildResponsiveSrcSet(heroSrc);
const heroMobileSrcSet = buildResponsiveSrcSet(heroSrc, true);

function buildResponsiveSrcSet(src, useEcoForSmallWidths = false) {
  return preloadImageWidths
    .map((width) => `${cloudinaryLoader({
      src,
      width,
      quality: useEcoForSmallWidths && width <= 1200 ? 'eco' : undefined
    })} ${width}w`)
    .join(', ');
}

function subscribeToReducedMotion(onStoreChange) {
  const mediaQuery = window.matchMedia(reducedMotionQuery);
  mediaQuery.addEventListener('change', onStoreChange);
  return () => mediaQuery.removeEventListener('change', onStoreChange);
}

function getReducedMotionPreference() {
  return window.matchMedia(reducedMotionQuery).matches;
}

export default function HomeExperience() {
  const storyRef = useRef(null);
  const reduceMotion = useSyncExternalStore(
    subscribeToReducedMotion,
    getReducedMotionPreference,
    () => false
  );
  const [isMobile, setIsMobile] = useState(null);
  const [isLowData, setIsLowData] = useState(false);
  const [viewportSize, setViewportSize] = useState({ width: 0, height: 0 });

  useEffect(() => {
    const connection = navigator.connection;
    const updateViewport = () => {
      setIsMobile(window.matchMedia('(max-width: 760px)').matches);
      setViewportSize({ width: window.innerWidth, height: window.innerHeight });
      const lowMemory = typeof navigator.deviceMemory === 'number' && navigator.deviceMemory <= 2;
      const slowConnection = ['slow-2g', '2g'].includes(connection?.effectiveType);
      setIsLowData(Boolean(connection?.saveData || slowConnection || lowMemory));
    };
    updateViewport();
    window.addEventListener('resize', updateViewport);
    connection?.addEventListener?.('change', updateViewport);
    return () => {
      window.removeEventListener('resize', updateViewport);
      connection?.removeEventListener?.('change', updateViewport);
    };
  }, []);

  const { scrollYProgress } = useScroll({
    target: storyRef,
    offset: ['start start', 'end end']
  });
  const progress = useTransform(scrollYProgress, (value) => (reduceMotion ? 0 : value));
  const backdropScale = useTransform(progress, [0, 0.3, 0.7, 1], [1.035, 1.08, 1.16, 1.22]);
  const backdropY = useTransform(progress, [0, 0.35, 0.72, 1], ['0%', '0%', '-3%', '-7%']);
  const festivalLogoWidth = isMobile
    ? Math.min(viewportSize.width * 0.68, 300)
    : Math.min(Math.max(viewportSize.width - 32, 0), 436);
  const festivalLogoHeight = isMobile ? festivalLogoWidth * 665 / 1600 : 242;
  const festivalLogoX = useTransform(
    progress,
    [0, 0.18],
    [`${Math.max((viewportSize.width - festivalLogoWidth) / 2 - (isMobile ? 40 : 80) - (isMobile ? 20 : 16), 0)}px`, '0px']
  );
  const festivalLogoY = useTransform(
    progress,
    [0, 0.18],
    [isMobile ? '52px' : `${Math.max((viewportSize.height - festivalLogoHeight) / 2 - 14.4, 0)}px`, '0px']
  );
  const festivalLogoScale = useTransform(progress, [0, 0.18], [1, isMobile ? 0.55 : 0.34]);
  const artworkScale = useTransform(progress, [0, 0.16, 0.34, 0.5], [1, 1.28, 1.62, 1.9]);
  const artworkX = useTransform(progress, [0, 0.28, 0.5], ['0vw', '22vw', '112vw']);
  const artworkOpacity = useTransform(progress, [0, 0.37, 0.5], [1, 1, 0]);
  const blurOpening = useTransform(progress, [0, 0.58], ['-60%', '180%']);
  const cardsOpacity = useTransform(progress, [0, 0.66, 0.7], [0, 0, 1]);
  const mobileCardsOpacity = useTransform(progress, [0, 0.64, 0.68, 0.99, 1], [0, 0, 1, 1, 0]);
  const cardsY = useTransform(progress, [0, 0.7, 0.84, 1], ['48px', '30px', '0px', '0px']);
  const mobileCardsY = useTransform(progress, [0, 0.7, 0.9, 0.99, 1], ['48px', '30px', '0px', '0px', '-100vh']);
  const cardOneOpacity = useTransform(progress, [0, 0.58, 0.64, 0.68, 0.72], [0, 0, 1, 1, 0]);
  const cardTwoOpacity = useTransform(progress, [0, 0.72, 0.78, 0.82, 0.86], [0, 0, 1, 1, 0]);
  const cardThreeOpacity = useTransform(progress, [0, 0.86, 0.92, 0.96, 1], [0, 0, 1, 1, 0]);
  const cardOneX = useTransform(progress, [0.58, 0.64], ['-84px', '0px']);
  const cardTwoX = useTransform(progress, [0.72, 0.78], ['84px', '0px']);
  const cardThreeX = useTransform(progress, [0.86, 0.92], ['-84px', '0px']);
  const cardOneY = useTransform(progress, [0.58, 0.64], ['24px', '0px']);
  const cardTwoY = useTransform(progress, [0.72, 0.78], ['24px', '0px']);
  const cardThreeY = useTransform(progress, [0.86, 0.92], ['24px', '0px']);
  const avengersOpacity = useTransform(progress, [0, 0.68, 0.79], [0, 0, 1]);
  const mobileAvengersOpacity = useTransform(progress, [0, 0.98, 1], [0, 0, 1]);
  const avengersY = useTransform(progress, [0, 0.68, 0.82], ['60px', '60px', '0px']);
  const mobileAvengersY = useTransform(progress, [0, 0.98, 1], ['60px', '60px', '0px']);
  const scrollCueOpacity = useTransform(progress, [0, 0.18, 0.3], [1, 1, 0]);

  return (
    <>
      <section
        ref={storyRef}
        className={`doomsday-story${reduceMotion ? ' is-reduced' : ''}`}
        aria-label="Esperanza and Aashayein"
      >
      <h1 className="sr-only">Esperanza &amp; Aashayein 2026–27, the PRMIT&amp;R technology and cultural festival in Badnera-Amravati</h1>
      <div className={`doomsday-stage${reduceMotion ? ' is-reduced' : ''}`}>
        <motion.div
          className="doomsday-backdrop"
          style={{ scale: reduceMotion ? 1 : backdropScale, y: reduceMotion ? 0 : backdropY }}
        />
        <div className="doomsday-vignette" />
        {!reduceMotion && (
          <motion.div
            className="doomsday-blur-opening"
            style={{ '--opening-radius': blurOpening }}
          />
        )}
        <motion.div
          className="doomsday-artwork-group"
          style={{
            x: reduceMotion ? 0 : artworkX,
            scale: reduceMotion ? 1 : artworkScale,
            opacity: reduceMotion ? 1 : artworkOpacity
          }}
          aria-hidden="true"
        >
          <Image
            className="doomsday-castle"
            src={castleSrc}
            alt=""
            width={1536}
            height={1024}
            sizes="(max-width: 760px) 170vw, (max-width: 1536px) 100vw, 1536px"
            loading="eager"
            fetchPriority="low"
          />
          <picture>
            <source
              media="(max-width: 760px)"
              srcSet={heroMobileSrcSet}
              sizes="90vw"
            />
            <img
              className="doomsday-hero-figure"
              src={cloudinaryLoader({ src: heroSrc, width: 750 })}
              srcSet={heroSrcSet}
              alt=""
              width={4000}
              height={4000}
              sizes="(max-width: 760px) 90vw, 680px"
              loading="eager"
              fetchPriority="high"
              decoding="async"
            />
          </picture>
        </motion.div>
        <motion.div
          className="doomsday-festival-brand"
          style={{
            x: reduceMotion ? 0 : festivalLogoX,
            y: reduceMotion ? 0 : festivalLogoY,
            scale: reduceMotion ? 1 : festivalLogoScale
          }}
        >
          <Image
            src="https://res.cloudinary.com/drw18zgvr/image/upload/v1796857421/website-assets/logo-webp.webp"
            alt="Esperanza and Aashayein 2026–2027"
            width={1600}
            height={665}
            sizes="(max-width: 440px) 68vw, (max-width: 760px) 300px, 436px"
            loading="eager"
          />
        </motion.div>

        <a
          className="doomsday-instagram-mark"
          href="https://www.instagram.com/esperanza_aashayein_mct?knvt=ZzBzeHhnOHZzOHN4"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Visit Esperanza and Aashayein on Instagram"
        >
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="1.8" />
            <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.8" />
            <circle cx="17.5" cy="6.8" r="1" fill="currentColor" />
          </svg>
        </a>

        {isMobile !== null && !isLowData && !reduceMotion ? (
          <div className="doomsday-smoke-layer" aria-hidden="true">
            <video
              className="doomsday-smoke-video"
              src="https://res.cloudinary.com/drw18zgvr/video/upload/v1796857487/website-assets/doomsday-smoke--mp4.mp4"
              autoPlay
              muted
              loop
              playsInline
              preload="none"
            />
          </div>
        ) : null}

        <motion.div
          className="doomsday-cards"
          style={{
            opacity: reduceMotion ? 1 : isMobile ? mobileCardsOpacity : cardsOpacity,
            y: reduceMotion ? 0 : isMobile ? mobileCardsY : cardsY
          }}
        >
          <motion.article className="doomsday-card institute-card" style={{ opacity: !reduceMotion && isMobile ? cardOneOpacity : 1, x: !reduceMotion && isMobile ? cardOneX : 0, y: !reduceMotion && isMobile ? cardOneY : 0 }}>
            <span className="doomsday-card-icon"><Building2 aria-hidden="true" /></span>
            <p className="doomsday-card-kicker">The institute · About us</p>
            <h2>Prof. Ram Meghe Institute of Technology &amp; Research</h2>
            <p>Badnera-Amravati, Maharashtra · Autonomous Institute · NAAC Accredited Grade A+</p>
            <Link href="/about" className="doomsday-card-link">
              Discover the institute <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </motion.article>
          <motion.article className="doomsday-card" style={{ opacity: !reduceMotion && isMobile ? cardTwoOpacity : 1, x: !reduceMotion && isMobile ? cardTwoX : 0, y: !reduceMotion && isMobile ? cardTwoY : 0 }}>
            <span className="doomsday-card-icon"><Sparkles aria-hidden="true" /></span>
            <p className="doomsday-card-kicker">Esperanza</p>
            <h2>National Level Tech Fest</h2>
            <p>Esperanza means “hope” in Spanish. Under the theme “I² – Ideas to Impact”, students come together for technology, project showcases, sports, and creative challenges.</p>
            <Link href="/events" className="doomsday-card-link">
              Explore the tech fest <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </motion.article>
          <motion.article className="doomsday-card" style={{ opacity: !reduceMotion && isMobile ? cardThreeOpacity : 1, x: !reduceMotion && isMobile ? cardThreeX : 0, y: !reduceMotion && isMobile ? cardThreeY : 0 }}>
            <span className="doomsday-card-icon"><Music2 aria-hidden="true" /></span>
            <p className="doomsday-card-kicker">Aashayein</p>
            <h2>Cultural Fest</h2>
            <p>Aashayein means “hopes” in Hindi. Music, traditions, concerts, and campus performances bring the fest community together.</p>
            <Link href="/gallery" className="doomsday-card-link">
              Feel the fest <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </motion.article>
        </motion.div>

        <motion.div
          className="doomsday-avengers"
          style={{
            opacity: reduceMotion ? 1 : isMobile ? mobileAvengersOpacity : avengersOpacity,
            y: reduceMotion ? 0 : isMobile ? mobileAvengersY : avengersY
          }}
        >
          <Image
            className="doomsday-avengers-art"
            src="https://res.cloudinary.com/drw18zgvr/image/upload/v1796857466/website-assets/avengers-updated--webp.webp"
            alt="Avengers team illustration"
            width={4096}
            height={1702}
            sizes="(max-width: 760px) 110vw, 1600px"
          />
        </motion.div>

        {!reduceMotion && (
          <motion.a
            className="doomsday-scroll-cue"
            href="#doomsday-story-end"
            aria-label="Scroll to continue"
            style={{ opacity: scrollCueOpacity }}
          >
            <span>Scroll to discover</span>
            <ArrowDown size={17} aria-hidden="true" />
          </motion.a>
        )}

      </div>
      <div id="doomsday-story-end" className="doomsday-story-end" aria-hidden="true" />
      </section>
    </>
  );
}

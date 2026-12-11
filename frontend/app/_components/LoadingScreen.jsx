'use client';

import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import styles from './LoadingScreen.module.css';

const imageSources = [
  '/loading/background.webp',
  '/loading/villain.webp',
  '/loading/shield.webp',
  '/loading/impact.webp'
];
const mobileImageSources = [
  imageSources[0],
  '/loading/villain-mobile.webp',
  '/loading/shield-mobile.webp',
  '/loading/impact-mobile.webp'
];

function preloadImages() {
  const sources = window.matchMedia('(max-width: 640px)').matches
    ? mobileImageSources
    : imageSources;

  return Promise.all(
    sources.map(
      (src) =>
        new Promise((resolve, reject) => {
          const image = new window.Image();
          image.fetchPriority = 'low';
          image.onload = () => resolve(src);
          image.onerror = () => reject(new Error(`Unable to preload loader image: ${src}`));
          image.src = src;
          if (image.complete && image.naturalWidth > 0) resolve(src);
        })
    )
  );
}

function waitForImage(image) {
  const source = image.currentSrc || image.src;

  if (image.complete) {
    if (image.naturalWidth === 0) {
      return Promise.reject(new Error(`Unable to load initial viewport image: ${source}`));
    }

    return typeof image.decode === 'function' ? image.decode() : Promise.resolve();
  }

  return new Promise((resolve, reject) => {
    const cleanup = () => {
      image.removeEventListener('load', handleLoad);
      image.removeEventListener('error', handleError);
    };
    const handleLoad = () => {
      cleanup();
      if (typeof image.decode === 'function') {
        image.decode().then(resolve, reject);
      } else {
        resolve();
      }
    };
    const handleError = () => {
      cleanup();
      reject(new Error(`Unable to load initial viewport image: ${source}`));
    };

    image.addEventListener('load', handleLoad, { once: true });
    image.addEventListener('error', handleError, { once: true });

    if (image.complete) {
      handleLoad();
    }
  });
}

function waitForInitialViewport() {
  const images = Array.from(
    document.querySelectorAll(
      '.doomsday-castle, .doomsday-hero-figure, .doomsday-festival-brand img'
    )
  );

  if (images.length === 0) {
    console.error('The home page initial viewport images could not be found.');
    return Promise.resolve();
  }

  return Promise.allSettled(images.map(waitForImage)).then((results) => {
    results.forEach((result, index) => {
      if (result.status === 'rejected') {
        console.error('A home page initial viewport image failed to load.', {
          source: images[index].currentSrc || images[index].src,
          error: result.reason
        });
      }
    });
  });
}

export default function LoadingScreen() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(pathname === '/');
  const [playing, setPlaying] = useState(false);
  const preloadPromise = useRef(null);
  const initialViewportPromise = useRef(Promise.resolve());
  const hasPlayed = useRef(pathname !== '/');
  const previousOverflow = useRef('');

  useEffect(() => {
    if (pathname !== '/' || hasPlayed.current) return undefined;

    let active = true;
    const root = document.documentElement;
    previousOverflow.current = root.style.overflow;
    root.style.overflow = 'hidden';
    initialViewportPromise.current = waitForInitialViewport();
    preloadPromise.current ??= preloadImages();

    preloadPromise.current
      .then(() => {
        if (!active || hasPlayed.current) return;
        hasPlayed.current = true;
        setPlaying(true);
      })
      .catch((error) => {
        console.error('The superhero loading screen could not load its images.', error);
        if (!active) return;
        root.style.overflow = previousOverflow.current;
        setVisible(false);
      });

    return () => {
      active = false;
      root.style.overflow = previousOverflow.current;
    };
  }, [pathname]);

  if (!visible || pathname !== '/') return null;

  const finishLoading = (event) => {
    if (event.target !== event.currentTarget) return;
    initialViewportPromise.current.then(() => {
      document.documentElement.style.overflow = previousOverflow.current;
      setVisible(false);
    });
  };

  return (
    <div
      className={`${styles.overlay}${playing ? ` ${styles.playing}` : ''}`}
      onAnimationEnd={finishLoading}
      role="status"
      aria-live="polite"
      aria-label="Loading"
    >
      <div className={styles.scene}>
        <Image
          className={styles.backdrop}
          src={imageSources[0]}
          alt=""
          width={2560}
          height={1706}
          unoptimized
          loading="eager"
          fetchPriority="low"
        />
        <div className={styles.villain}>
          <picture className={styles.responsivePicture}>
            <source media="(max-width: 640px)" srcSet={mobileImageSources[1]} type="image/webp" />
            <Image
              className={styles.villainImage}
              src={imageSources[1]}
              alt=""
              width={1024}
              height={1536}
              unoptimized
              loading="eager"
              fetchPriority="low"
            />
          </picture>
        </div>
        <picture className={styles.responsivePicture}>
          <source media="(max-width: 640px)" srcSet={mobileImageSources[2]} type="image/webp" />
          <Image
            className={styles.shield}
            src={imageSources[2]}
            alt=""
            width={800}
            height={800}
            unoptimized
            loading="eager"
            fetchPriority="low"
          />
        </picture>
        <picture className={styles.responsivePicture}>
          <source media="(max-width: 640px)" srcSet={mobileImageSources[3]} type="image/webp" />
          <Image
            className={styles.impact}
            src={imageSources[3]}
            alt=""
            width={1280}
            height={853}
            unoptimized
            loading="eager"
            fetchPriority="low"
          />
        </picture>
        <div className={styles.flash} />
        <div className={styles.particles} aria-hidden="true">
          <span className={styles.particleOne} />
          <span className={styles.particleTwo} />
          <span className={styles.particleThree} />
          <span className={styles.particleFour} />
          <span className={styles.particleFive} />
          <span className={styles.particleSix} />
        </div>
        <p className={styles.loadingLabel} aria-hidden="true">
          LOADING<span className={styles.loadingDots}>...</span>
        </p>
      </div>
    </div>
  );
}

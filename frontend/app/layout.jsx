import './globals.css';
import './original-theme.css';
import './premium-motion.css';
import '@fontsource/bangers/latin-400.css';
import '@fontsource/bebas-neue/latin-400.css';
import SiteFooter from './_components/SiteFooter';
import SiteHeader from './_components/SiteHeader';
import MobileTabBar from './_components/MobileTabBar';
import AmbientBackground from './_components/AmbientBackground';
import { PageMotion } from './_components/PageMotion';
import WebVitals from './_components/WebVitals';
import LoadingScreen from './_components/LoadingScreen';

export const metadata = {
  title: {
    default: 'Esperanza & Aashayein 2026–27 | PRMIT&R',
    template: '%s | Esperanza & Aashayein 2026–27'
  },
  description:
    'Explore Esperanza & Aashayein 2026–27, themed I² – Ideas to Impact, at PRMIT&R, Badnera-Amravati.',
  applicationName: 'Esperanza & Aashayein 2026–27',
  referrer: 'strict-origin-when-cross-origin',
  manifest: '/manifest.json',
  icons: { icon: '/favicon.ico' },
  openGraph: {
    title: 'Esperanza & Aashayein 2026–27',
    description: 'National-level technology and cultural fest at PRMIT&R, Badnera-Amravati.',
    type: 'website',
    locale: 'en_IN'
  }
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#050808',
  colorScheme: 'dark'
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <head>
        <link rel="preconnect" href="https://res.cloudinary.com" crossOrigin="anonymous" />
      </head>
      <body>
        <AmbientBackground />
        <WebVitals />
        <SiteHeader />
        <main id="main-content">
          <PageMotion>{children}</PageMotion>
        </main>
        <SiteFooter />
        <MobileTabBar />
        <LoadingScreen />
      </body>
    </html>
  );
}

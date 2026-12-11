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
import { JsonLd } from './_components/JsonLd';
import {
  SITE_DESCRIPTION,
  IS_PREVIEW_DEPLOYMENT,
  SITE_LOGO_URL,
  SITE_NAME,
  SITE_TITLE,
  SITE_URL,
  SOCIAL_IMAGE_URL
} from './data/seo';

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: '%s | Esperanza & Aashayein 2026–27'
  },
  description: SITE_DESCRIPTION,
  applicationName: 'Esperanza & Aashayein',
  publisher: 'Vidarbha Youth Welfare Society',
  referrer: 'strict-origin-when-cross-origin',
  manifest: '/manifest.json',
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '48x48', type: 'image/x-icon' },
      { url: '/favicon.png', sizes: '48x48', type: 'image/png' }
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }]
  },
  alternates: { canonical: '/' },
  robots: {
    index: !IS_PREVIEW_DEPLOYMENT,
    follow: true,
    googleBot: {
      index: !IS_PREVIEW_DEPLOYMENT,
      follow: true,
      maxImagePreview: 'large',
      maxSnippet: -1,
      maxVideoPreview: -1
    }
  },
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    siteName: SITE_NAME,
    type: 'website',
    locale: 'en_IN',
    images: [{
      url: SOCIAL_IMAGE_URL,
      width: 1200,
      height: 630,
      alt: `${SITE_NAME} festival preview`
    }]
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [SOCIAL_IMAGE_URL]
  }
};

const siteStructuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: SITE_NAME,
      alternateName: ['Esperanza and Aashayein', 'Esperanza Aashayein'],
      description: SITE_DESCRIPTION,
      inLanguage: 'en-IN',
      publisher: { '@id': `${SITE_URL}/#organizer` },
      image: { '@id': `${SITE_URL}/#festival-logo` },
      sameAs: ['https://www.instagram.com/esperanza_aashayein_mct/']
    },
    {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organizer`,
      name: 'Vidarbha Youth Welfare Society'
    },
    {
      '@type': 'CollegeOrUniversity',
      '@id': `${SITE_URL}/#college`,
      name: 'Prof. Ram Meghe Institute of Technology & Research',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Badnera-Amravati',
        addressRegion: 'Maharashtra',
        postalCode: '444701',
        addressCountry: 'IN'
      }
    },
    {
      '@type': 'ImageObject',
      '@id': `${SITE_URL}/#festival-logo`,
      url: SITE_LOGO_URL,
      caption: `${SITE_NAME} logo`
    }
  ]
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
        <JsonLd data={siteStructuredData} />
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

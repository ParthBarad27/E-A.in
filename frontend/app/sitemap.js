import events from './data/events.json';
import { SITE_URL } from './data/seo';

export const dynamic = 'force-static';

const publicPaths = [
  '/',
  '/events/',
  '/schedule/',
  '/gallery/',
  '/team/',
  '/about/',
  '/sponsors/',
  '/privacy/',
  '/refund-policy/',
  '/terms/'
];

export default function sitemap() {
  const urls = [
    ...publicPaths,
    ...events.map(({ slug }) => `/events/${slug}/`)
  ];

  return [...new Set(urls)].map((path) => ({
    url: new URL(path, SITE_URL).toString()
  }));
}

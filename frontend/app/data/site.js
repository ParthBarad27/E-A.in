import events from './events.json';

const individualEventSchedule = events.map((event) => (
  `11:30 AM | ${event.name} | Venue coming soon`
));

export const scheduleDays = [
  { key: 'dec17', label: 'Dec 17', date: 'December 17, 2026', title: 'Mitra Carnival', items: ['Mitra Carnival'] },
  { key: 'dec18', label: 'Dec 18', date: 'December 18, 2026', title: 'Bollywood & Halloween Day', items: ['Bollywood Day', 'Halloween Day', 'KCC Concert'] },
  { key: 'dec19', label: 'Dec 19', date: 'December 19, 2026', title: 'Garba Night', items: ['5:00 PM – 7:00 PM | Garba Night | College Car Parking'] },
  { key: 'dec20', label: 'Dec 20', date: 'December 20, 2026', title: 'Break', items: ['No events scheduled'] },
  { key: 'dec21', label: 'Dec 21', date: 'December 21, 2026', title: 'Traditional Day', items: ['4:30 PM | Flash Mob | Near Cooperative Store', 'Dhol Pathak', 'Traditional Day'] },
  {
    key: 'dec22',
    label: 'Dec 22',
    date: 'December 22, 2026',
    title: 'Esperanza & Signature Day',
    items: ['Esperanza + Signature Day + Concert', ...individualEventSchedule]
  },
  { key: 'dec23', label: 'Dec 23', date: 'December 23, 2026', title: 'Aashayein – Day 1', items: ['Aashayein Day 1 + Concert'] },
  { key: 'dec24', label: 'Dec 24', date: 'December 24, 2026', title: 'Aashayein – Day 2', items: ['Aashayein Day 2 + DJ'] }
];

export const sponsors = [
  { id: 'parmar-groups', name: 'Parmar Groups', role: 'Powered By', image: 'https://res.cloudinary.com/drw18zgvr/image/upload/v1796857592/website-assets/sponsors/sponsor-01--webp.webp' },
  { id: 'prime-park', name: 'C.C.H', role: 'Learning Partner', image: 'https://res.cloudinary.com/drw18zgvr/image/upload/v1796857593/website-assets/sponsors/sponsor-02--webp.webp' },
  { id: 'cch', name: 'The Prime Park', role: 'Hospitality Partner', image: 'https://res.cloudinary.com/drw18zgvr/image/upload/v1796857595/website-assets/sponsors/sponsor-03--webp.webp' },
  { id: 'utnt', name: 'Stallion Restaurant', role: 'Travel Partner', image: 'https://res.cloudinary.com/drw18zgvr/image/upload/v1796857596/website-assets/sponsors/sponsor-04--webp.webp' },
  { id: 'gudhe-fatake', name: 'UTNT Club Holidays', role: 'Celebration Partner', image: 'https://res.cloudinary.com/drw18zgvr/image/upload/v1796857598/website-assets/sponsors/sponsor-05--webp.webp' },
  { id: 'galaxy-solar', name: 'Gudhe Fatake', role: 'Sustainability Partner', image: 'https://res.cloudinary.com/drw18zgvr/image/upload/v1796857598/website-assets/sponsors/sponsor-06--webp.webp' },
  { id: 'stallion', name: 'Galaxy Solar', role: 'Dining Partner', image: 'https://res.cloudinary.com/drw18zgvr/image/upload/v1796857600/website-assets/sponsors/sponsor-07--webp.webp' },
  { id: 'pr-chadha', name: 'PR Chadha & Company', role: 'Infrastructure Partner', image: 'https://res.cloudinary.com/drw18zgvr/image/upload/v1796857601/website-assets/sponsors/sponsor-08--webp.webp' },
  { id: 'chai-surja-bar', name: 'Chai Sutta Bar', role: 'Refreshment Partner', image: 'https://res.cloudinary.com/drw18zgvr/image/upload/v1796857603/website-assets/sponsors/sponsor-09--webp.webp' }
];

export const galleryImages = [
  'https://res.cloudinary.com/drw18zgvr/image/upload/v1796857563/website-assets/gallery/photo-01--webp.webp',
  'https://res.cloudinary.com/drw18zgvr/image/upload/v1796857566/website-assets/gallery/photo-02--webp.webp',
  'https://res.cloudinary.com/drw18zgvr/image/upload/v1796857568/website-assets/gallery/photo-03--webp.webp',
  'https://res.cloudinary.com/drw18zgvr/image/upload/v1796857570/website-assets/gallery/photo-05--webp.webp',
  'https://res.cloudinary.com/drw18zgvr/image/upload/v1796857571/website-assets/gallery/photo-06--webp.webp',
  'https://res.cloudinary.com/drw18zgvr/image/upload/v1796857573/website-assets/gallery/photo-07--webp.webp',
  'https://res.cloudinary.com/drw18zgvr/image/upload/v1796857576/website-assets/gallery/photo-11--webp.webp',
  'https://res.cloudinary.com/drw18zgvr/image/upload/v1796857579/website-assets/gallery/photo-13--webp.webp',
  'https://res.cloudinary.com/drw18zgvr/image/upload/v1796857582/website-assets/gallery/photo-14--webp.webp',
  'https://res.cloudinary.com/drw18zgvr/image/upload/v1796857584/website-assets/gallery/photo-15--webp.webp',
  'https://res.cloudinary.com/drw18zgvr/image/upload/v1796857586/website-assets/gallery/photo-16--webp.webp',
  'https://res.cloudinary.com/drw18zgvr/image/upload/v1796857587/website-assets/gallery/photo-17--webp.webp',
  'https://res.cloudinary.com/drw18zgvr/image/upload/v1796857590/website-assets/gallery/photo-18--webp.webp'
];

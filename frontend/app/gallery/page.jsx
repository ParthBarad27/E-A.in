import Image from 'next/image';
import { galleryImages } from '../data/site';
import { Reveal } from '../_components/PageMotion';
import { createPageMetadata } from '../data/seo';

export const metadata = createPageMetadata({
  title: 'Festival Gallery',
  description:
    'See performances, celebrations and campus moments from Esperanza & Aashayein, PRMIT&R’s festival in Badnera-Amravati.',
  path: '/gallery/'
});

export default function GalleryPage() {
  return (
    <section className="page-section container">
      <Reveal className="page-intro">
        <p className="eyebrow">Photo Gallery</p>
        <h1>Moments That Define The Fest</h1>
        <p>A visual story from performances, celebrations, and the energy of Esperanza &amp; Aashayein.</p>
      </Reveal>
      <div className="gallery-grid">
        {galleryImages.map((src, index) => (
          <Reveal
            as="figure"
            key={src}
            className="gallery-item"
            delay={index % 6 * 0.04}
            hover={{ y: -4 }}
          >
            <Image src={src} alt={`Esperanza & Aashayein 2026–27 festival gallery photo ${index + 1}`} width={900} height={650} sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" loading={index === 0 ? 'eager' : 'lazy'} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}

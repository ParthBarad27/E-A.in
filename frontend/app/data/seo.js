export const SITE_URL = 'https://esperanza-aashayein.in';
export const IS_PREVIEW_DEPLOYMENT = process.env.VERCEL_ENV === 'preview';
export const SITE_NAME = 'Esperanza & Aashayein 2026–27';
export const SITE_TITLE = 'Esperanza & Aashayein 2026–27 | PRMIT&R College Fest, Amravati';
export const SITE_DESCRIPTION =
  'Esperanza & Aashayein 2026–27 is PRMIT&R’s technology and cultural festival in Badnera, Amravati. Explore events, schedules, competitions and fest updates.';
export const SITE_LOGO_URL =
  'https://res.cloudinary.com/drw18zgvr/image/upload/v1796857421/website-assets/logo-webp.webp';
export const SOCIAL_IMAGE_URL =
  'https://res.cloudinary.com/drw18zgvr/image/upload/f_jpg,q_auto,w_1200,h_630,c_pad,b_rgb:050808/v1796857421/website-assets/logo-webp.webp';

function socialImageUrl(image) {
  const uploadPath = '/image/upload/';
  const uploadIndex = image.indexOf(uploadPath);
  if (uploadIndex === -1 || image.slice(uploadIndex + uploadPath.length).startsWith('f_')) {
    return image;
  }

  const assetIndex = uploadIndex + uploadPath.length;
  return `${image.slice(0, assetIndex)}f_jpg,q_auto,w_1200,h_630,c_fill/${image.slice(assetIndex)}`;
}

export function createPageMetadata({ title, description, path, image = SOCIAL_IMAGE_URL, imageAlt }) {
  const canonicalUrl = new URL(path, SITE_URL).toString();
  const socialTitle = `${title} | ${SITE_NAME}`;
  const shareImageUrl = socialImageUrl(image);
  const socialImage = {
    url: shareImageUrl,
    width: 1200,
    height: 630,
    alt: imageAlt || `${SITE_NAME} festival preview`
  };

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: socialTitle,
      description,
      url: canonicalUrl,
      siteName: SITE_NAME,
      locale: 'en_IN',
      type: 'website',
      images: [socialImage]
    },
    twitter: {
      card: 'summary_large_image',
      title: socialTitle,
      description,
      images: [shareImageUrl]
    }
  };
}

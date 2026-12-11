'use client';

export default function cloudinaryLoader({ src, width, quality }) {
  const uploadPath = '/image/upload/';
  if (!src.startsWith('https://res.cloudinary.com/')) return src;

  const url = new URL(src);
  const uploadIndex = url.pathname.indexOf(uploadPath);
  const requestedWidth = Math.round(width);
  if (uploadIndex === -1 || !Number.isFinite(requestedWidth) || requestedWidth < 1) return src;

  const assetPath = url.pathname.slice(uploadIndex + uploadPath.length);
  const qualityTransformation = quality === 'eco' ? 'q_auto:eco' : 'q_auto';
  const transformations = `f_auto,${qualityTransformation},w_${requestedWidth},c_limit`;
  url.pathname = `${url.pathname.slice(0, uploadIndex + uploadPath.length)}${transformations}/${assetPath}`;
  return url.toString();
}

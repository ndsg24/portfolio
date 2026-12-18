// Keep the original JPEG as the fallback and for full-resolution inspection.
export function projectImages(base: string) {
  return {
    desktop: {
      src: base + '.jpg',
      srcSet: `${base}-480.webp 480w, ${base}-576.webp 576w, ${base}-768.webp 768w, ${base}.jpg 1280w`,
      sizes: '(max-width: 760px) 78vw, min(44vw, 860px)',
      width: 1280,
      height: 800,
    },
    mobile: {
      src: base + '-mobile.jpg',
      srcSet: `${base}-mobile-160.webp 160w, ${base}-mobile-320.webp 320w, ${base}-mobile.jpg 585w`,
      sizes: '(max-width: 760px) 21vw, min(11vw, 220px)',
      width: 585,
      height: 1266,
    },
  }
}

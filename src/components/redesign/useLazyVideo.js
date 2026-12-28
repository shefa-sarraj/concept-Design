import { useEffect, useRef } from 'react';

// A background video that downloads only when its section is about to come into view,
// and never when the visitor asks for reduced motion (the poster stays instead).
// Give the <video> data-src instead of src, preload="none", and no autoPlay.
export default function useLazyVideo(margin = '600px 0px') {
  const ref = useRef(null);
  useEffect(() => {
    const video = ref.current;
    if (!video || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        video.src = video.dataset.src;
        video.play().catch(() => {});
      },
      { rootMargin: margin },
    );
    io.observe(video);
    return () => io.disconnect();
  }, [margin]);
  return ref;
}

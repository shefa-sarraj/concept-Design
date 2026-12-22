import { useEffect, useRef, useState } from 'react';

// One observer for every revealed element, with the original site's settings.
const callbacks = new Map();
let observer;

function observe(el, onVisible) {
  observer ??= new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        callbacks.get(entry.target)?.();
        callbacks.delete(entry.target);
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -60px 0px' },
  );
  callbacks.set(el, onVisible);
  observer.observe(el);
  return () => {
    callbacks.delete(el);
    observer.unobserve(el);
  };
}

/**
 * Fades its content in once it scrolls into view.
 * effect: 'fade-up' | 'fade-right' | 'fade-left'; delay in milliseconds.
 * The styles are in index.css under [data-reveal].
 */
export default function Reveal({ as: Tag = 'div', effect = 'fade-up', delay = 0, ...props }) {
  const ref = useRef(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    let timer;
    const stop = observe(ref.current, () => {
      timer = setTimeout(() => setRevealed(true), delay);
    });
    return () => {
      stop();
      clearTimeout(timer);
    };
  }, [delay]);

  return <Tag ref={ref} data-reveal={effect} data-revealed={revealed || undefined} {...props} />;
}

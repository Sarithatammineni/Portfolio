import { useEffect, useRef, useState } from 'react';

/**
 * Reports when an element scrolls into view.
 * `once` keeps it on after the first time.
 */
export default function useReveal(once = true) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === 'undefined') {
      setShown(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          if (once) observer.disconnect();
        } else if (!once) {
          setShown(false);
        }
      },
      { rootMargin: '0px 0px -70px 0px' },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [once]);

  return { ref, shown };
}

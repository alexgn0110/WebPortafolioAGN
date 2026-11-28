import { useEffect, useState } from 'react';

/** Tells which section is currently in the middle of the screen, to highlight it in the menu. */
export function useActiveSection(ids: readonly string[]): string | null {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;

    // IntersectionObserver lets the browser report when a section enters the
    // observed area, without checking positions on every scroll.
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      // Only a thin band in the middle of the screen counts as "active".
      { rootMargin: '-45% 0px -50% 0px' },
    );

    for (const id of ids) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    // Stops observing when the component goes away.
    return () => observer.disconnect();
  }, [ids]);

  return active;
}

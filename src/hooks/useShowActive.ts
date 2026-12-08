import { useEffect, useRef } from 'react';

/** Keeps the pressed button of a sideways-scrolling row in view, e.g. after following a category link. */
export function useShowActive<T extends HTMLElement>(active: string | null) {
  const row = useRef<T>(null);
  useEffect(() => {
    const el = row.current;
    const button = el?.querySelector<HTMLElement>('[aria-pressed="true"]');
    if (!el || !button || el.scrollWidth <= el.clientWidth) return;
    const offset = button.getBoundingClientRect().left - el.getBoundingClientRect().left;
    el.scrollTo({ left: el.scrollLeft + offset - (el.clientWidth - button.offsetWidth) / 2, behavior: 'smooth' });
  }, [active]);
  return row;
}

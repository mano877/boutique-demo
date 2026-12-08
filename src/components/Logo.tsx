import { site } from '../config/site';

/** The wordmark. The negative margin removes the tracking after the last letter, so it centres truly. */
export function Logo({ className = '' }: { className?: string }) {
  return <span className={`-mr-[0.2em] block font-serif leading-none tracking-[0.2em] ${className}`}>{site.name}</span>;
}

import { useCallback, useEffect, useRef, useState } from "react";

const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * State for a horizontal scroll-snap track whose children are the slides.
 * Scrolling stays native, so touch, trackpad and keyboard all work.
 */
export const useSnapScroller = () => {
  const trackRef = useRef(null);
  const [state, setState] = useState({ index: 0, atStart: true, atEnd: false });

  const measure = useCallback(() => {
    const track = trackRef.current;
    if (!track || !track.children.length || !track.clientWidth) return;
    const origin = track.children[0].offsetLeft;
    const offsets = [...track.children].map((child) => child.offsetLeft - origin);
    const distances = offsets.map((offset) => Math.abs(offset - track.scrollLeft));
    const next = {
      index: distances.indexOf(Math.min(...distances)),
      atStart: track.scrollLeft < 4,
      atEnd: track.scrollLeft + track.clientWidth > track.scrollWidth - 4,
    };
    setState((prev) =>
      prev.index === next.index && prev.atStart === next.atStart && prev.atEnd === next.atEnd
        ? prev
        : next,
    );
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const observer = new ResizeObserver(measure);
    observer.observe(track);
    track.addEventListener("scroll", measure, { passive: true });
    return () => {
      observer.disconnect();
      track.removeEventListener("scroll", measure);
    };
  }, [measure]);

  const scrollToIndex = useCallback((index, { instant = false } = {}) => {
    const track = trackRef.current;
    const child = track?.children[index];
    if (!child) return;
    track.scrollTo({
      left: child.offsetLeft - track.children[0].offsetLeft,
      behavior: instant || prefersReducedMotion() ? "instant" : "smooth",
    });
  }, []);

  return { trackRef, scrollToIndex, ...state };
};

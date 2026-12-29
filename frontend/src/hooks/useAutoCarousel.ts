import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";

/** Looping carousel that advances by itself, and pauses on hover, focus and for reduced motion. */
export function useAutoCarousel(delayMs = 6000) {
  const [ref, api] = useEmblaCarousel({ loop: true });
  const [selected, setSelected] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (!api) return;
    const onSelect = () => setSelected(api.selectedScrollSnap());
    onSelect();
    api.on("select", onSelect).on("reInit", onSelect);
    return () => {
      api.off("select", onSelect).off("reInit", onSelect);
    };
  }, [api]);

  useEffect(() => {
    if (!api || paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => api.scrollNext(), delayMs);
    return () => clearInterval(timer);
    // `selected` restarts the timer after a manual move.
  }, [api, paused, delayMs, selected]);

  return {
    ref,
    selected,
    prev: useCallback(() => api?.scrollPrev(), [api]),
    next: useCallback(() => api?.scrollNext(), [api]),
    goTo: useCallback((index: number) => api?.scrollTo(index), [api]),
    pauseHandlers: {
      onMouseEnter: () => setPaused(true),
      onMouseLeave: () => setPaused(false),
      onFocus: () => setPaused(true),
      onBlur: () => setPaused(false),
    },
  };
}

// useCarousel.js
import { useEffect, useRef, useState } from "react";

export function useCarousel(length, {
  autoplay = true,
  interval = 4000
} = {}) {
  const [index, setIndex] = useState(0);
  const startX = useRef(0);
  const timer = useRef(null);

  const next = () => setIndex((i) => (i + 1) % length);
  const prev = () => setIndex((i) => (i - 1 + length) % length);

  // autoplay
  useEffect(() => {
    if (!autoplay) return;
    timer.current = setInterval(next, interval);
    return () => clearInterval(timer.current);
  }, [autoplay, interval]);

  // touch handlers
  const onTouchStart = (e) => {
    startX.current = e.touches[0].clientX;
  };

  const onTouchEnd = (e) => {
    const diff = startX.current - e.changedTouches[0].clientX;
    if (diff > 50) next();
    if (diff < -50) prev();
  };

  return {
    index,
    next,
    prev,
    onTouchStart,
    onTouchEnd,
    setIndex
  };
}

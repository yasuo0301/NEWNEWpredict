import { useState, useEffect, useCallback } from 'react';

export function useCarousel(itemsCount: number, interval = 3000) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const next = useCallback(() => {
    setIsAnimating(true);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % itemsCount);
      setIsAnimating(false);
    }, 300);
  }, [itemsCount]);

  useEffect(() => {
    const timer = setInterval(next, interval);
    return () => clearInterval(timer);
  }, [next, interval]);

  return { currentIndex, isAnimating, setCurrentIndex };
}

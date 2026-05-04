import { useState, useEffect } from 'react';

function getWindowDimensions() {
  const width = window.innerWidth
  const height = window.innerHeight
  return {
    width,
    height
  };
}

export function useWindowDimensions() {
  const [windowDimensions, setWindowDimensions] = useState(getWindowDimensions());
  useEffect(() => {
    function handleResize() {
      setWindowDimensions(getWindowDimensions());
    }
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return windowDimensions;
}

export function useIsDesktop(threshold: number = 1000) {
  const { width } = useWindowDimensions();
  return width > threshold;
}

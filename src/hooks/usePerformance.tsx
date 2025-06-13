
import { useState, useEffect } from 'react';

interface PerformanceMetrics {
  isSlowConnection: boolean;
  prefersReducedMotion: boolean;
  deviceMemory: number | undefined;
}

export const usePerformance = (): PerformanceMetrics => {
  const [metrics, setMetrics] = useState<PerformanceMetrics>({
    isSlowConnection: false,
    prefersReducedMotion: false,
    deviceMemory: undefined
  });

  useEffect(() => {
    // Check connection speed
    const connection = (navigator as any).connection || (navigator as any).mozConnection || (navigator as any).webkitConnection;
    const isSlowConnection = connection ? connection.effectiveType === 'slow-2g' || connection.effectiveType === '2g' : false;

    // Check for reduced motion preference
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Check device memory
    const deviceMemory = (navigator as any).deviceMemory;

    setMetrics({
      isSlowConnection,
      prefersReducedMotion,
      deviceMemory
    });
  }, []);

  return metrics;
};

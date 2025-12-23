'use client';

import { useEffect } from 'react';
import { usePerformanceMonitoring } from '@/lib/performance-monitor';

/**
 * Client-side performance monitoring component
 * Automatically tracks and logs performance metrics
 */
export default function PerformanceMonitorComponent() {
  useEffect(() => {
    usePerformanceMonitoring();
  }, []);

  return null; // This component doesn't render anything
}

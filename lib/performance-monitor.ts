'use client';

/**
 * Performance monitoring and Real User Monitoring (RUM)
 * Tracks Lighthouse metrics: LCP, FID, CLS, FCP, TTFB
 */

interface PerformanceMetrics {
  lcp?: number; // Largest Contentful Paint
  fid?: number; // First Input Delay
  cls?: number; // Cumulative Layout Shift
  fcp?: number; // First Contentful Paint
  ttfb?: number; // Time to First Byte
  fps?: number; // Frames per second
}

class PerformanceMonitor {
  private metrics: PerformanceMetrics = {};
  private fpsFrames: number[] = [];
  private lastFrameTime = performance.now();

  constructor() {
    if (typeof window === 'undefined') return;
    this.initializeObservers();
  }

  private initializeObservers() {
    // Observe Largest Contentful Paint (LCP)
    try {
      const lcpObserver = new PerformanceObserver((list) => {
        const entries = list.getEntries();
        const lastEntry = entries[entries.length - 1] as any;
        this.metrics.lcp = lastEntry.renderTime || lastEntry.loadTime;
        
        if (this.metrics.lcp && this.metrics.lcp > 2500) {
          console.warn(`⚠️ LCP is slow: ${this.metrics.lcp.toFixed(0)}ms (target: <2500ms)`);
        }
      });
      lcpObserver.observe({ entryTypes: ['largest-contentful-paint'] });
    } catch (e) {
      // LCP not supported
    }

    // Observe First Input Delay (FID)
    try {
      const fidObserver = new PerformanceObserver((list) => {
        const entries = list.getEntries();
        entries.forEach((entry: any) => {
          this.metrics.fid = entry.processingStart - entry.startTime;
          
          if (this.metrics.fid && this.metrics.fid > 100) {
            console.warn(`⚠️ FID is slow: ${this.metrics.fid.toFixed(0)}ms (target: <100ms)`);
          }
        });
      });
      fidObserver.observe({ entryTypes: ['first-input'] });
    } catch (e) {
      // FID not supported
    }

    // Observe Cumulative Layout Shift (CLS)
    try {
      let clsValue = 0;
      const clsObserver = new PerformanceObserver((list) => {
        const entries = list.getEntries();
        entries.forEach((entry: any) => {
          if (!entry.hadRecentInput) {
            clsValue += entry.value;
            this.metrics.cls = clsValue;
            
            if (this.metrics.cls && this.metrics.cls > 0.1) {
              console.warn(`⚠️ CLS is high: ${this.metrics.cls.toFixed(3)} (target: <0.1)`);
            }
          }
        });
      });
      clsObserver.observe({ entryTypes: ['layout-shift'] });
    } catch (e) {
      // CLS not supported
    }

    // Observe First Contentful Paint (FCP)
    try {
      const fcpObserver = new PerformanceObserver((list) => {
        const entries = list.getEntries();
        entries.forEach((entry: any) => {
          if (entry.name === 'first-contentful-paint') {
            this.metrics.fcp = entry.startTime;
            
            if (this.metrics.fcp && this.metrics.fcp > 1800) {
              console.warn(`⚠️ FCP is slow: ${this.metrics.fcp.toFixed(0)}ms (target: <1800ms)`);
            }
          }
        });
      });
      fcpObserver.observe({ entryTypes: ['paint'] });
    } catch (e) {
      // FCP not supported
    }

    // Observe Time to First Byte (TTFB)
    try {
      const navigationEntry = performance.getEntriesByType('navigation')[0] as any;
      if (navigationEntry) {
        this.metrics.ttfb = navigationEntry.responseStart - navigationEntry.requestStart;
        
        if (this.metrics.ttfb && this.metrics.ttfb > 600) {
          console.warn(`⚠️ TTFB is slow: ${this.metrics.ttfb.toFixed(0)}ms (target: <600ms)`);
        }
      }
    } catch (e) {
      // TTFB not available
    }

    // Monitor FPS
    this.startFPSMonitoring();
  }

  private startFPSMonitoring() {
    const measureFPS = () => {
      const currentTime = performance.now();
      const deltaTime = currentTime - this.lastFrameTime;
      
      this.fpsFrames.push(1000 / deltaTime);
      
      // Keep only last 60 frames
      if (this.fpsFrames.length > 60) {
        this.fpsFrames.shift();
      }

      // Calculate average FPS
      if (this.fpsFrames.length >= 10) {
        this.metrics.fps = Math.round(
          this.fpsFrames.reduce((a, b) => a + b, 0) / this.fpsFrames.length
        );

        if (this.metrics.fps < 50) {
          console.warn(`⚠️ Low FPS detected: ${this.metrics.fps} (target: 60)`);
        }
      }

      this.lastFrameTime = currentTime;
      requestAnimationFrame(measureFPS);
    };

    requestAnimationFrame(measureFPS);
  }

  public getMetrics(): PerformanceMetrics {
    return { ...this.metrics };
  }

  public logMetrics() {
    console.log('📊 Performance Metrics:', this.metrics);
    
    // Calculate Lighthouse score approximation
    const score = this.calculateLighthouseScore();
    console.log(`🎯 Estimated Performance Score: ${score}/100`);
    
    return this.metrics;
  }

  private calculateLighthouseScore(): number {
    const { lcp = 0, fid = 0, cls = 0, fcp = 0, ttfb = 0 } = this.metrics;
    
    let score = 100;

    // LCP scoring (25% weight)
    if (lcp > 4000) score -= 25;
    else if (lcp > 2500) score -= 15;
    else if (lcp > 1200) score -= 5;

    // FID scoring (25% weight)
    if (fid > 300) score -= 25;
    else if (fid > 100) score -= 15;

    // CLS scoring (25% weight)
    if (cls > 0.25) score -= 25;
    else if (cls > 0.1) score -= 15;

    // FCP scoring (15% weight)
    if (fcp > 3000) score -= 15;
    else if (fcp > 1800) score -= 10;

    // TTFB scoring (10% weight)
    if (ttfb > 1800) score -= 10;
    else if (ttfb > 600) score -= 5;

    return Math.max(0, Math.min(100, score));
  }

  public sendToAnalytics() {
    // Send metrics to analytics service
    // Example: Google Analytics, Vercel Analytics, etc.
    if (typeof window !== 'undefined' && (window as any).gtag) {
      const metrics = this.getMetrics();
      
      Object.entries(metrics).forEach(([key, value]) => {
        if (value !== undefined) {
          (window as any).gtag('event', key, {
            value: Math.round(value),
            metric_id: key,
          });
        }
      });
    }
  }
}

// Singleton instance
export const performanceMonitor = new PerformanceMonitor();

// Export for use in components
export function usePerformanceMonitoring() {
  if (typeof window === 'undefined') return;

  // Log metrics after page load
  if (document.readyState === 'complete') {
    setTimeout(() => {
      performanceMonitor.logMetrics();
      performanceMonitor.sendToAnalytics();
    }, 2000);
  } else {
    window.addEventListener('load', () => {
      setTimeout(() => {
        performanceMonitor.logMetrics();
        performanceMonitor.sendToAnalytics();
      }, 2000);
    });
  }
}

// Warn about slow components
export function measureComponentPerformance(componentName: string, fn: () => void) {
  const start = performance.now();
  fn();
  const end = performance.now();
  const duration = end - start;
  
  if (duration > 16) { // More than one frame
    console.warn(`⚠️ Slow component: ${componentName} took ${duration.toFixed(2)}ms`);
  }
  
  return duration;
}

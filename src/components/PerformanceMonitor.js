import React, { useEffect, useState } from 'react';

// Performance monitoring component for development
const PerformanceMonitor = () => {
  const [metrics, setMetrics] = useState({
    renderTime: 0,
    memoryUsage: 0,
    componentCount: 0
  });

  useEffect(() => {
    // Only run in development mode
    if (process.env.NODE_ENV !== 'development') return;

    const startTime = performance.now();
    
    // Monitor memory usage if available
    const updateMetrics = () => {
      const endTime = performance.now();
      const renderTime = endTime - startTime;
      
      setMetrics(prev => ({
        ...prev,
        renderTime: Math.round(renderTime * 100) / 100,
        memoryUsage: performance.memory ? 
          Math.round(performance.memory.usedJSHeapSize / 1024 / 1024) : 0,
        componentCount: document.querySelectorAll('[data-reactroot]').length
      }));
    };

    // Update metrics after render
    const timeoutId = setTimeout(updateMetrics, 100);

    return () => clearTimeout(timeoutId);
  });

  // Only show in development
  if (process.env.NODE_ENV !== 'development') return null;

  return (
    <div className="fixed bottom-4 right-4 bg-black bg-opacity-75 text-white text-xs p-2 rounded-lg z-50 font-mono">
      <div>Render: {metrics.renderTime}ms</div>
      <div>Memory: {metrics.memoryUsage}MB</div>
      <div>Components: {metrics.componentCount}</div>
    </div>
  );
};

export default PerformanceMonitor;


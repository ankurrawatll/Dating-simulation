'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

export default function RouteCleanup() {
  const pathname = usePathname();

  useEffect(() => {
    // Cleanup HeyGen widget when not on /talk page
    if (pathname !== '/talk') {
      const cleanup = () => {
        try {
          const widget = document.getElementById('heygen-streaming-embed');
          if (widget) {
            if (widget.parentNode) {
              widget.parentNode.removeChild(widget);
            } else {
              widget.remove();
            }
          }
        } catch (error) {
          console.log('Route cleanup error:', error);
        }
      };
      
      // Cleanup immediately
      cleanup();
      
      // Also cleanup after a small delay to catch any late-arriving widgets
      const timeout = setTimeout(cleanup, 100);
      
      return () => clearTimeout(timeout);
    }
  }, [pathname]);

  return null;
}


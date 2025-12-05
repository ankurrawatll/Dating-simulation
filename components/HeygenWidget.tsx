'use client';

import React, { useEffect, useState, useRef } from 'react';
import { usePathname } from 'next/navigation';

interface HeygenWidgetProps {
  script: string;
  avatarName: string;
}

// Cleanup function to remove widget safely
const cleanupWidget = () => {
  try {
    const widget = document.getElementById('heygen-streaming-embed');
    if (widget && widget.parentNode) {
      widget.parentNode.removeChild(widget);
    } else if (widget) {
      widget.remove();
    }
  } catch (error) {
    console.log('Widget cleanup:', error);
  }
};

export default function HeygenWidget({ script, avatarName }: HeygenWidgetProps) {
  const [isExpanded, setIsExpanded] = useState(true); // Start expanded by default
  const [isInitialized, setIsInitialized] = useState(false);
  const [widgetVisible, setWidgetVisible] = useState(false);
  const scriptRef = useRef<HTMLScriptElement | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    // Don't initialize if not on /talk page
    if (pathname !== '/talk') {
      cleanupWidget();
      return;
    }

    if (!script || isInitialized) return;

    // Remove any existing HeyGen widget
    const existingWidget = document.getElementById('heygen-streaming-embed');
    if (existingWidget) {
      cleanupWidget();
    }

    // Create and inject the script - must execute immediately
    // The HeyGen script is an IIFE that needs to execute
    try {
      // Method 1: Create script element with textContent (preferred)
      const scriptElement = document.createElement('script');
      scriptElement.textContent = script;
      scriptElement.type = 'text/javascript';
      // Append to body to execute the script
      document.body.appendChild(scriptElement);
      scriptRef.current = scriptElement;
      setIsInitialized(true);
      
      console.log('HeyGen script injected via script element');
      
      // Give it a moment to execute, then check if widget was created
      setTimeout(() => {
        const widget = document.getElementById('heygen-streaming-embed');
        if (!widget) {
          console.warn('Widget not created after script injection, trying alternative method...');
          // Try executing directly as fallback
          try {
            // Remove the script element first
            if (scriptRef.current && scriptRef.current.parentNode) {
              scriptRef.current.parentNode.removeChild(scriptRef.current);
            }
            // Execute directly using eval (in controlled environment)
            // eslint-disable-next-line no-eval
            eval(script);
            console.log('HeyGen script executed directly');
          } catch (evalError) {
            console.error('Error executing script directly:', evalError);
          }
        }
      }, 100);
    } catch (error) {
      console.error('Error injecting HeyGen script:', error);
      setIsInitialized(true); // Set to prevent infinite retries
    }

    let fallbackTimer: NodeJS.Timeout;
    let checkInterval: NodeJS.Timeout;

    // Fallback: show widget after a short delay if init message doesn't arrive
    fallbackTimer = setTimeout(() => {
      const widget = document.getElementById('heygen-streaming-embed');
      if (widget) {
        if (!widget.classList.contains('show')) {
          widget.classList.add('show');
          setWidgetVisible(true);
        }
        // Auto-expand to fullscreen
        if (!widget.classList.contains('expand')) {
          widget.classList.add('expand');
          setIsExpanded(true);
        }
      }
    }, 2000);

    // Listen for messages from HeyGen to handle show/hide
    const handleMessage = (event: MessageEvent) => {
      // Only handle messages if we're on /talk page
      if (pathname !== '/talk') {
        cleanupWidget();
        return;
      }

      if (event.origin === 'https://labs.heygen.com' && event.data?.type === 'streaming-embed') {
        if (event.data.action === 'init') {
          // Widget initialized - ensure it's visible and expanded
          if (fallbackTimer) clearTimeout(fallbackTimer);
          const widget = document.getElementById('heygen-streaming-embed');
          if (widget) {
            widget.classList.add('show');
            widget.classList.add('expand'); // Auto-expand to fullscreen
            setWidgetVisible(true);
            setIsExpanded(true);
            // Force fullscreen styles
            widget.style.cssText = `
              position: fixed !important;
              left: 0 !important;
              top: 0 !important;
              right: 0 !important;
              bottom: 0 !important;
              width: 100vw !important;
              height: 100vh !important;
              transform: none !important;
              border-radius: 0 !important;
              border: none !important;
              box-shadow: none !important;
              z-index: 9999 !important;
              opacity: 1 !important;
              visibility: visible !important;
              margin: 0 !important;
              padding: 0 !important;
            `;
          }
        } else if (event.data.action === 'show') {
          setIsExpanded(true);
        } else if (event.data.action === 'hide') {
          setIsExpanded(false);
        }
      }
    };

    window.addEventListener('message', handleMessage);

    // Use MutationObserver to immediately catch when widget is created
    const observer = new MutationObserver((mutations) => {
      const widget = document.getElementById('heygen-streaming-embed');
      if (widget) {
        console.log('HeyGen widget detected! Applying fullscreen styles immediately...');
        
        // Immediately apply show and expand classes
        widget.classList.add('show', 'expand');
        setWidgetVisible(true);
        setIsExpanded(true);
        
        // Force fullscreen styles immediately via inline styles
        widget.style.cssText = `
          position: fixed !important;
          left: 0 !important;
          top: 0 !important;
          right: 0 !important;
          bottom: 0 !important;
          width: 100vw !important;
          height: 100vh !important;
          transform: none !important;
          border-radius: 0 !important;
          border: none !important;
          box-shadow: none !important;
          z-index: 9999 !important;
          opacity: 1 !important;
          visibility: visible !important;
          margin: 0 !important;
          padding: 0 !important;
        `;
        
        // Stop observing once widget is found
        observer.disconnect();
        if (checkInterval) clearInterval(checkInterval);
      }
    });

    // Only start observing if we're on /talk page
    if (pathname === '/talk') {
      observer.observe(document.body, {
        childList: true,
        subtree: true
      });
    }

    // Also check periodically if widget exists and make it visible (fallback)
    let checkCount = 0;
    checkInterval = setInterval(() => {
      checkCount++;
      const widget = document.getElementById('heygen-streaming-embed');
      if (widget) {
        console.log('HeyGen widget found via interval! Making it visible and expanding...');
        if (!widget.classList.contains('show')) {
          widget.classList.add('show');
          setWidgetVisible(true);
        }
        // Auto-expand to fullscreen
        if (!widget.classList.contains('expand')) {
          widget.classList.add('expand');
          setIsExpanded(true);
        }
        // Force fullscreen styles
        widget.style.cssText = `
          position: fixed !important;
          left: 0 !important;
          top: 0 !important;
          right: 0 !important;
          bottom: 0 !important;
          width: 100vw !important;
          height: 100vh !important;
          transform: none !important;
          border-radius: 0 !important;
          border: none !important;
          box-shadow: none !important;
          z-index: 9999 !important;
          opacity: 1 !important;
          visibility: visible !important;
          margin: 0 !important;
          padding: 0 !important;
        `;
        clearInterval(checkInterval);
        observer.disconnect();
      } else {
        console.log(`Checking for widget... (attempt ${checkCount})`);
        // Stop checking after 20 attempts (10 seconds)
        if (checkCount >= 20) {
          console.warn('HeyGen widget not found after 10 seconds');
          clearInterval(checkInterval);
          observer.disconnect();
        }
      }
    }, 100); // Check more frequently

    return () => {
      if (fallbackTimer) clearTimeout(fallbackTimer);
      if (checkInterval) clearInterval(checkInterval);
      observer.disconnect();
      window.removeEventListener('message', handleMessage);
      // Clean up script and widget safely
      try {
        if (scriptRef.current && scriptRef.current.parentNode) {
          scriptRef.current.parentNode.removeChild(scriptRef.current);
        }
      } catch (error) {
        console.log('Script cleanup:', error);
      }
      cleanupWidget();
    };
  }, [script, isInitialized, pathname]);

  // Cleanup effect - remove widget when component unmounts or pathname changes
  useEffect(() => {
    // Cleanup function
    return () => {
      cleanupWidget();
    };
  }, [pathname]);

  // Additional cleanup on unmount
  useEffect(() => {
    return () => {
      cleanupWidget();
    };
  }, []);

  const toggleExpand = () => {
    const widget = document.getElementById('heygen-streaming-embed');
    
    // If widget doesn't exist yet, try to show it
    if (!widget) {
      console.log('HeyGen widget not found yet');
      return;
    }
    
    // Ensure widget is visible
    if (!widget.classList.contains('show')) {
      widget.classList.add('show');
      setWidgetVisible(true);
    }
    
    setIsExpanded(!isExpanded);
    
    // Manually trigger expand/collapse on the HeyGen widget
    if (!isExpanded) {
      widget.classList.add('expand');
      // Force fullscreen styles
      widget.style.cssText = `
        position: fixed !important;
        left: 0 !important;
        top: 0 !important;
        right: 0 !important;
        bottom: 0 !important;
        width: 100vw !important;
        height: 100vh !important;
        transform: none !important;
        border-radius: 0 !important;
        border: none !important;
        box-shadow: none !important;
        z-index: 9999 !important;
        opacity: 1 !important;
        visibility: visible !important;
      `;
    } else {
      widget.classList.remove('expand');
      // Apply minimized styles
      widget.style.cssText = `
        position: fixed !important;
        left: 50% !important;
        top: 50% !important;
        transform: translate(-50%, -50%) !important;
        width: min(90vw, 600px) !important;
        height: min(90vh, 800px) !important;
        border-radius: 24px !important;
        border: 2px solid rgba(123, 47, 247, 0.5) !important;
        box-shadow: 0 0 40px rgba(123, 47, 247, 0.6), 0 0 80px rgba(241, 7, 163, 0.4) !important;
        z-index: 9999 !important;
        opacity: 1 !important;
        visibility: visible !important;
      `;
    }
  };

  return (
    <>
      {/* Custom overlay for fullscreen mode - lighter since it's always fullscreen */}
      {isExpanded && (
        <div
          className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[9998] transition-opacity duration-300 pointer-events-none"
        />
      )}

      {/* Loading indicator if widget not yet visible */}
      {!widgetVisible && isInitialized && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center">
          <div className="glass-strong p-8 rounded-2xl flex flex-col items-center gap-4">
            <div className="w-16 h-16 border-4 border-neon-purple border-t-transparent rounded-full animate-spin" />
            <p className="text-white font-semibold">Loading {avatarName}...</p>
          </div>
        </div>
      )}

      {/* Minimize Button - Only show when expanded, positioned top-right */}
      {isExpanded && widgetVisible && (
        <button
          onClick={toggleExpand}
          className={`
            fixed top-6 right-6 z-[10000]
            w-12 h-12 rounded-full
            glass-strong border-2 border-neon-purple/50
            flex items-center justify-center
            transition-all duration-300 ease-in-out
            hover:scale-110 hover:shadow-neon-glow hover:border-neon-purple
            hover:bg-white/20
            shadow-lg
          `}
          aria-label="Minimize avatar"
          title="Minimize avatar"
        >
          <svg
            className="w-6 h-6 text-white"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>
      )}

      {/* Expand Button - Only show when minimized */}
      {!isExpanded && widgetVisible && (
        <button
          onClick={toggleExpand}
          className={`
            fixed bottom-6 left-6 z-[10000]
            w-16 h-16 rounded-full
            glass-strong border-2 border-neon-purple
            flex items-center justify-center
            transition-all duration-300 ease-in-out
            hover:scale-110 hover:shadow-neon-glow hover:border-neon-violet
            shadow-neon-purple
          `}
          aria-label="Expand avatar"
          title="Expand avatar to fullscreen"
        >
          <svg
            className="w-8 h-8 text-neon-purple"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4"
            />
          </svg>
        </button>
      )}

      {/* Custom styles to override HeyGen default positioning - Fullscreen by default */}
      <style jsx global>{`
        /* Force fullscreen immediately when widget is created */
        #heygen-streaming-embed {
          position: fixed !important;
          left: 0 !important;
          top: 0 !important;
          right: 0 !important;
          bottom: 0 !important;
          width: 100vw !important;
          height: 100vh !important;
          z-index: 9999 !important;
          transition: all 0.3s ease-in-out !important;
          transform: none !important;
          border-radius: 0 !important;
          border: none !important;
          box-shadow: none !important;
          opacity: 1 !important;
          visibility: visible !important;
        }
        
        /* Ensure widget is visible when it has the 'show' class */
        #heygen-streaming-embed.show {
          opacity: 1 !important;
          visibility: visible !important;
        }
        
        /* Fullscreen mode - default state (redundant but ensures it stays fullscreen) */
        #heygen-streaming-embed.expand {
          position: fixed !important;
          left: 0 !important;
          top: 0 !important;
          right: 0 !important;
          bottom: 0 !important;
          width: 100vw !important;
          height: 100vh !important;
          transform: none !important;
          border-radius: 0 !important;
          border: none !important;
          box-shadow: none !important;
        }
        
        /* Minimized mode - small widget in corner (only when expand class is removed) */
        #heygen-streaming-embed:not(.expand) {
          position: fixed !important;
          left: 50% !important;
          top: 50% !important;
          transform: translate(-50%, -50%) !important;
          width: min(90vw, 600px) !important;
          height: min(90vh, 800px) !important;
          border-radius: 24px !important;
          border: 2px solid rgba(123, 47, 247, 0.5) !important;
          box-shadow: 0 0 40px rgba(123, 47, 247, 0.6), 0 0 80px rgba(241, 7, 163, 0.4) !important;
        }
        
        @media (max-width: 768px) {
          #heygen-streaming-embed.expand {
            width: 100vw !important;
            height: 100vh !important;
          }
          
          #heygen-streaming-embed:not(.expand) {
            width: 95vw !important;
            height: 85vh !important;
          }
        }
      `}</style>
    </>
  );
}


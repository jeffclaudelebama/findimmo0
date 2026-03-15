'use client'

import { useState, useEffect } from 'react'
import { usePathname } from 'next/navigation'

interface MobileOptimizedProps {
  children: React.ReactNode
}

export default function MobileOptimized({ children }: MobileOptimizedProps) {
  const [isMobile, setIsMobile] = useState(false)
  const [isOnline, setIsOnline] = useState(true)
  const [showInstallPrompt, setShowInstallPrompt] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768)
    }
    
    checkMobile()
    window.addEventListener('resize', checkMobile)
    
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  useEffect(() => {
    const checkOnline = () => {
      setIsOnline(navigator.onLine)
    }
    
    window.addEventListener('online', checkOnline)
    window.addEventListener('offline', checkOnline)
    
    return () => {
      window.removeEventListener('online', checkOnline)
      window.removeEventListener('offline', checkOnline)
    }
  }, [])

  useEffect(() => {
    // Show install prompt for mobile users after some interactions
    if (isMobile && !showInstallPrompt) {
      const timer = setTimeout(() => {
        setShowInstallPrompt(true)
      }, 30000) // Show after 30 seconds
      
      return () => clearTimeout(timer)
    }
  }, [isMobile, showInstallPrompt])

  const handleInstallClick = () => {
    // PWA install prompt
    if ('serviceWorker' in navigator && 'PushManager' in window) {
      // Show native install prompt
      window.dispatchEvent(new Event('beforeinstallprompt'))
    }
    setShowInstallPrompt(false)
  }

  // Add swipe gestures for mobile
  useEffect(() => {
    if (!isMobile) return

    let touchStartX = 0
    let touchEndX = 0

    const handleTouchStart = (e: TouchEvent) => {
      touchStartX = e.changedTouches[0].screenX
    }

    const handleTouchEnd = (e: TouchEvent) => {
      touchEndX = e.changedTouches[0].screenX
      handleSwipe()
    }

    const handleSwipe = () => {
      const swipeThreshold = 50
      const diff = touchStartX - touchEndX

      if (Math.abs(diff) < swipeThreshold) return

      // Handle navigation based on swipe direction
      if (diff > 0) {
        // Swipe left - go forward
        console.log('Swipe left detected')
      } else {
        // Swipe right - go back
        console.log('Swipe right detected')
        window.history.back()
      }
    }

    document.addEventListener('touchstart', handleTouchStart)
    document.addEventListener('touchend', handleTouchEnd)

    return () => {
      document.removeEventListener('touchstart', handleTouchStart)
      document.removeEventListener('touchend', handleTouchEnd)
    }
  }, [isMobile])

  // Add haptic feedback for mobile
  const addHapticFeedback = () => {
    if (isMobile && 'vibrate' in navigator) {
      navigator.vibrate(10) // Light vibration
    }
  }

  return (
    <>
      {/* Install Prompt */}
      {showInstallPrompt && (
        <div className="fixed bottom-20 left-4 right-4 bg-primary text-surface p-4 rounded-xl shadow-lg z-50 transform transition-transform duration-300">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-2xl">download_for_offline</span>
              <div>
                <p className="font-bold text-sm">Installez FIND Immo</p>
                <p className="text-xs opacity-90">Accès rapide hors ligne</p>
              </div>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setShowInstallPrompt(false)}
                className="px-3 py-1 bg-white/20 rounded-full text-xs font-medium"
              >
                Plus tard
              </button>
              <button
                onClick={handleInstallClick}
                className="px-3 py-1 bg-white text-primary rounded-full text-xs font-bold"
              >
                Installer
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Offline Indicator */}
      {!isOnline && (
        <div className="fixed top-20 left-4 right-4 bg-danger text-surface p-3 rounded-lg shadow-lg z-50">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined">wifi_off</span>
            <p className="text-sm font-medium">Hors ligne - Certaines fonctionnalités peuvent être limitées</p>
          </div>
        </div>
      )}

      {/* Mobile Optimized Container */}
      <div className={`min-h-screen ${isMobile ? 'touch-manipulation' : ''}`}>
        {children}
      </div>

      {/* Mobile-specific styles and interactions */}
      {isMobile && (
        <style jsx>{`
          /* Prevent text selection on mobile for better UX */
          * {
            -webkit-tap-highlight-color: transparent;
            -webkit-touch-callout: none;
            -webkit-user-select: none;
            user-select: none;
          }
          
          /* Allow text selection for inputs and text areas */
          input, textarea, [contenteditable] {
            -webkit-user-select: text;
            user-select: text;
          }
          
          /* Smooth scrolling */
          html {
            scroll-behavior: smooth;
            -webkit-overflow-scrolling: touch;
          }
          
          /* Prevent zoom on input focus */
          input[type="text"],
          input[type="email"],
          input[type="password"],
          input[type="number"],
          textarea,
          select {
            font-size: 16px !important;
          }
          
          /* Safe area insets for notched phones */
          @supports (padding: max(0px)) {
            .safe-area-top {
              padding-top: max(20px, env(safe-area-inset-top));
            }
            .safe-area-bottom {
              padding-bottom: max(20px, env(safe-area-inset-bottom));
            }
          }
        `}</style>
      )}

      {/* Performance monitoring for mobile */}
      {isMobile && (
        <script dangerouslySetInnerHTML={{
          __html: `
            // Monitor performance on mobile
            if ('performance' in window) {
              window.addEventListener('load', () => {
                const perfData = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming;
                console.log('Page load time:', perfData.loadEventEnd - perfData.fetchStart, 'ms');
              });
            }
            
            // Preload critical resources
            if ('serviceWorker' in navigator) {
              navigator.serviceWorker.register('/sw.js').catch(console.error);
            }
          `
        }} />
      )}
    </>
  )
}

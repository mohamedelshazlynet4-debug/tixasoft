'use client'

import { useEffect, useState, ReactNode } from 'react'

interface ContentProtectionProps {
  children: ReactNode
}

export default function ContentProtection({ children }: ContentProtectionProps) {
  const [isDevToolsOpen, setIsDevToolsOpen] = useState(false)
  const [showWarning, setShowWarning] = useState(false)

  useEffect(() => {
    // Detect DevTools opening via window size difference
    const checkDevTools = () => {
      const widthThreshold = window.outerWidth - window.innerWidth > 160
      const heightThreshold = window.outerHeight - window.innerHeight > 160
      
      if (widthThreshold || heightThreshold) {
        setIsDevToolsOpen(true)
      } else {
        setIsDevToolsOpen(false)
      }
    }

    // Check periodically
    const interval = setInterval(checkDevTools, 1000)
    checkDevTools()

    // Block keyboard shortcuts for DevTools
    const handleKeyDown = (e: KeyboardEvent) => {
      // F12
      if (e.key === 'F12') {
        e.preventDefault()
        return false
      }
      // Ctrl+Shift+I (DevTools)
      if (e.ctrlKey && e.shiftKey && e.key === 'I') {
        e.preventDefault()
        return false
      }
      // Ctrl+Shift+J (Console)
      if (e.ctrlKey && e.shiftKey && e.key === 'J') {
        e.preventDefault()
        return false
      }
      // Ctrl+Shift+C (Inspect Element)
      if (e.ctrlKey && e.shiftKey && e.key === 'C') {
        e.preventDefault()
        return false
      }
      // Ctrl+U (View Source)
      if (e.ctrlKey && e.key === 'u') {
        e.preventDefault()
        return false
      }
      // Block Print Screen
      if (e.key === 'PrintScreen') {
        e.preventDefault()
        setShowWarning(true)
        setTimeout(() => {
          setShowWarning(false)
        }, 2000)
        return false
      }
    }

    // Disable text selection on protected content
    const handleSelectStart = (e: Event) => {
      const target = e.target as HTMLElement
      if (target.closest('[data-protected]')) {
        e.preventDefault()
      }
    }

    // Disable drag on protected content
    const handleDragStart = (e: DragEvent) => {
      const target = e.target as HTMLElement
      if (target.closest('[data-protected]')) {
        e.preventDefault()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    document.addEventListener('selectstart', handleSelectStart)
    document.addEventListener('dragstart', handleDragStart)

    return () => {
      clearInterval(interval)
      document.removeEventListener('keydown', handleKeyDown)
      document.removeEventListener('selectstart', handleSelectStart)
      document.removeEventListener('dragstart', handleDragStart)
    }
  }, [])

  if (isDevToolsOpen) {
    return (
      <div className="min-h-[400px] flex items-center justify-center" data-protected>
        <div className="text-center p-8 bg-red-500/10 border border-red-500/30 rounded-2xl max-w-md">
          <div className="w-16 h-16 mx-auto mb-4 bg-red-500/20 rounded-full flex items-center justify-center">
            <svg className="w-8 h-8 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          </div>
          <h3 className="text-xl font-bold text-red-500 mb-2 arabic-heading">تم اكتشاف أدوات المطور</h3>
          <p className="text-gray-400 arabic-text text-sm">
            يرجى إغلاق أدوات المطور لعرض المحتوى المحمي
          </p>
        </div>
      </div>
    )
  }

  return (
    <div data-protected className="relative">
      {children}

      {/* Warning overlay when Print Screen is pressed */}
      {showWarning && (
        <div className="fixed inset-0 z-[9999] bg-black/90 flex items-center justify-center">
          <div className="text-center p-8 max-w-md">
            <div className="w-20 h-20 mx-auto mb-6 bg-red-500/20 rounded-full flex items-center justify-center animate-pulse">
              <svg className="w-10 h-10 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-red-500 mb-3 arabic-heading">تم اكتشاف محاولة التقاط</h3>
            <p className="text-gray-400 arabic-text">
              التقاط الشاشة غير مسموح به لحماية المحتوى
            </p>
          </div>
        </div>
      )}
    </div>
  )
}

// Utility to encode/obfuscate sensitive data
export function obfuscateData<T>(data: T): string {
  return btoa(encodeURIComponent(JSON.stringify(data)))
}

// Utility to decode obfuscated data
export function deobfuscateData<T>(encoded: string): T {
  return JSON.parse(decodeURIComponent(atob(encoded)))
}

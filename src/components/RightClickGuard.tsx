'use client'

import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function RightClickGuard() {
  const [showMessage, setShowMessage] = useState(false)

  useEffect(() => {
    const handleContextMenu = (e: MouseEvent) => {
      e.preventDefault()
      setShowMessage(true)
      
      // Auto-hide after 3 seconds
      setTimeout(() => {
        setShowMessage(false)
      }, 3000)
    }

    document.addEventListener('contextmenu', handleContextMenu)
    
    return () => {
      document.removeEventListener('contextmenu', handleContextMenu)
    }
  }, [])

  return (
    <AnimatePresence>
      {showMessage && (
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.9 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
          className="fixed bottom-8 left-1/2 -translate-x-1/2 z-[9999] px-6 py-4 bg-gradient-to-r from-red-600 to-red-700 text-white rounded-xl shadow-2xl flex items-center gap-3"
        >
          <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m0 0v2m0-2h2m-2 0H10m9.364-7.364l-1.414 1.414M6.05 6.05l1.414 1.414M12 2v2m0 16v2M4.929 4.929l1.414 1.414m12.728 12.728l-1.414-1.414M2 12h2m16 0h2" />
            </svg>
          </div>
          <div>
            <p className="font-bold text-sm">غير مسموح</p>
            <p className="text-xs text-white/80">النقر بالزر الأيمن معطل لأسباب أمنية</p>
          </div>
          <button 
            onClick={() => setShowMessage(false)}
            className="mr-2 text-white/60 hover:text-white transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

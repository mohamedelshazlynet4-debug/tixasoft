'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ExternalLink, Sparkles, Zap } from 'lucide-react'
import Link from 'next/link'

export default function AdBanner() {
  const [isVisible, setIsVisible] = useState(true)

  if (!isVisible) return null

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -50 }}
        className="relative bg-gradient-to-r from-cyber-pink via-social-warm to-cyber-blue text-white py-3 px-4 z-50"
      >
        {/* Animated background pattern */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent animate-pulse"></div>
        </div>

        <div className="container mx-auto relative z-10">
          <div className="flex items-center justify-between gap-4">
            {/* Ad Content */}
            <div className="flex items-center gap-3 flex-1">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
              >
                <Sparkles className="text-white" size={20} />
              </motion.div>
              
              <div className="flex items-center gap-2 text-sm md:text-base font-medium">
                <span className="arabic-text">🎉 عرض خاص محدود!</span>
                <span className="hidden sm:inline arabic-text">خصم 50% على جميع منتجات صوفيا شات</span>
                <motion.div
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="bg-white/20 px-2 py-1 rounded-full text-xs font-bold"
                >
                  محدود الوقت
                </motion.div>
              </div>
            </div>

            {/* CTA Button */}
            <div className="flex items-center gap-3">
              <Link
                href="/marketplace"
                className="flex items-center gap-2 bg-white/20 hover:bg-white/30 px-4 py-2 rounded-lg font-bold text-sm transition-all duration-300 backdrop-blur-sm border border-white/20 hover:border-white/40"
              >
                <Zap size={16} />
                <span className="arabic-text">اشتري الآن</span>
                <ExternalLink size={14} />
              </Link>

              {/* Close Button */}
              <button
                onClick={() => setIsVisible(false)}
                className="p-2 hover:bg-white/20 rounded-lg transition-all duration-300"
                aria-label="إغلاق الإعلان"
              >
                <X size={18} />
              </button>
            </div>
          </div>
        </div>

        {/* Animated border */}
        <motion.div
          className="absolute bottom-0 left-0 h-0.5 bg-white/50"
          animate={{ width: ["0%", "100%", "0%"] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.div>
    </AnimatePresence>
  )
}
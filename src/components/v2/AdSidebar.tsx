'use client'

import { motion } from 'framer-motion'
import { Sparkles } from 'lucide-react'

export default function AdSidebar() {
  return (
    <div className="fixed left-0 top-0 h-screen w-[280px] xl:w-[300px] z-40 overflow-hidden">
      {/* Background - Cosmic Theme */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900" />
        <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500/5 via-transparent to-purple-500/8" />
        
        {/* Animated glow effects - Smaller */}
        <motion.div 
          className="absolute top-1/3 left-1/2 -translate-x-1/2 w-40 h-40 bg-cyan-500/8 rounded-full blur-3xl"
          animate={{ 
            scale: [1, 1.15, 1],
            opacity: [0.25, 0.4, 0.25]
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div 
          className="absolute bottom-1/3 left-1/2 -translate-x-1/2 w-32 h-32 bg-purple-500/8 rounded-full blur-3xl"
          animate={{ 
            scale: [1.15, 1, 1.15],
            opacity: [0.25, 0.4, 0.25]
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
        
        {/* Star particles - Fewer */}
        {[...Array(10)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-0.5 h-0.5 bg-white/25 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              opacity: [0.15, 0.6, 0.15],
              scale: [0.8, 1.1, 0.8],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>
      
      {/* Border - Right side gradient line */}
      <div className="absolute top-0 right-0 bottom-0 w-px bg-gradient-to-b from-cyan-400/30 via-purple-400/30 to-pink-400/30" />
      
      {/* Content Container - Compact */}
      <div className="relative z-10 h-full flex flex-col p-4">
        {/* Header - Smaller */}
        <div className="flex items-center gap-2 mb-4">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="relative w-8 h-8 flex items-center justify-center"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/20 to-purple-400/20 rounded-lg blur-sm" />
            <Sparkles size={14} className="text-cyan-400 relative z-10" />
          </motion.div>
          <div>
            <h3 className="text-sm font-semibold text-transparent bg-gradient-to-r from-cyan-300 to-purple-300 bg-clip-text arabic-heading">
              منطقة الإعلانات
            </h3>
            <p className="text-[10px] text-slate-400 arabic-text">عروض حصرية</p>
          </div>
        </div>
        
        {/* Sea-themed Ad Cards */}
        <div className="flex-1 space-y-4">
          {/* Ocean Adventure Ad */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="relative rounded-xl overflow-hidden cursor-pointer group"
          >
            {/* Ocean Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-blue-900/60 via-blue-800/50 to-teal-900/60" />
            <div className="absolute inset-0 bg-gradient-to-t from-blue-950/80 via-transparent to-cyan-500/10" />
            
            {/* Animated waves */}
            <motion.div
              animate={{ 
                x: [-20, 20, -20],
                opacity: [0.3, 0.6, 0.3]
              }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
              className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-blue-600/30 to-transparent"
            />
            
            {/* Content */}
            <div className="relative z-10 p-4 h-32">
              <div className="flex items-start justify-between mb-2">
                <div className="text-2xl">🌊</div>
                <div className="text-xs text-cyan-300 bg-cyan-500/20 px-2 py-1 rounded-full">
                  جديد
                </div>
              </div>
              <h4 className="text-white text-sm font-bold arabic-heading mb-1">
                مغامرة المحيط
              </h4>
              <p className="text-blue-200 text-xs arabic-text mb-2">
                اكتشف عجائب البحر العميق
              </p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="text-xs bg-gradient-to-r from-cyan-500 to-blue-500 text-white px-3 py-1 rounded-lg font-medium"
              >
                استكشف الآن
              </motion.button>
            </div>
            
            {/* Floating bubbles */}
            {[...Array(3)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-2 h-2 bg-cyan-300/30 rounded-full"
                style={{
                  left: `${20 + i * 25}%`,
                  bottom: `${10 + i * 15}%`,
                }}
                animate={{
                  y: [-10, -30, -10],
                  opacity: [0.3, 0.8, 0.3],
                  scale: [0.8, 1.2, 0.8],
                }}
                transition={{
                  duration: 3 + i,
                  repeat: Infinity,
                  delay: i * 0.5,
                }}
              />
            ))}
          </motion.div>

          {/* Marine Life Ad */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="relative rounded-xl overflow-hidden cursor-pointer group"
          >
            {/* Coral Reef Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-teal-800/60 via-emerald-700/50 to-blue-800/60" />
            <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/80 via-transparent to-teal-400/10" />
            
            {/* Content */}
            <div className="relative z-10 p-4 h-32">
              <div className="flex items-start justify-between mb-2">
                <div className="text-2xl">🐠</div>
                <div className="text-xs text-emerald-300 bg-emerald-500/20 px-2 py-1 rounded-full">
                  حصري
                </div>
              </div>
              <h4 className="text-white text-sm font-bold arabic-heading mb-1">
                عالم الأسماك
              </h4>
              <p className="text-emerald-200 text-xs arabic-text mb-2">
                تعرف على الحياة البحرية المذهلة
              </p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="text-xs bg-gradient-to-r from-emerald-500 to-teal-500 text-white px-3 py-1 rounded-lg font-medium"
              >
                اكتشف المزيد
              </motion.button>
            </div>
            
            {/* Swimming fish animation */}
            <motion.div
              animate={{ 
                x: [0, 60, 0],
                rotate: [0, 10, 0]
              }}
              transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-1/2 left-2 text-lg opacity-60"
            >
              🐟
            </motion.div>
          </motion.div>

          {/* Ocean Conservation Ad */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="relative rounded-xl overflow-hidden cursor-pointer group"
          >
            {/* Deep Sea Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-900/60 via-blue-900/50 to-slate-800/60" />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-blue-500/10" />
            
            {/* Content */}
            <div className="relative z-10 p-4 h-28">
              <div className="flex items-start justify-between mb-2">
                <div className="text-2xl">🐋</div>
                <div className="text-xs text-blue-300 bg-blue-500/20 px-2 py-1 rounded-full">
                  مهم
                </div>
              </div>
              <h4 className="text-white text-sm font-bold arabic-heading mb-1">
                حماية المحيطات
              </h4>
              <p className="text-blue-200 text-xs arabic-text mb-2">
                ساهم في الحفاظ على البيئة البحرية
              </p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="text-xs bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-3 py-1 rounded-lg font-medium"
              >
                انضم إلينا
              </motion.button>
            </div>
          </motion.div>
        </div>
        
        {/* Footer - Smaller */}
        <div className="mt-3 pt-2 border-t border-slate-700/40">
          <p className="text-center text-slate-500 text-[9px] arabic-text">
            إعلانات مدعومة
          </p>
        </div>
      </div>
    </div>
  )
}

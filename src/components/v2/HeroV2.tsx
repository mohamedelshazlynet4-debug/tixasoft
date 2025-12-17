'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowLeft, Users, Sparkles, MessageCircle, Globe, Wifi } from 'lucide-react'

export default function HeroV2() {
  return (
    <section className="pt-24 pb-14 px-6 relative overflow-hidden min-h-[70vh] flex items-center">
      {/* Floating Decorative Elements - Smaller */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="floating-element w-72 h-72 bg-cyber-pink/15 top-10 -right-16" style={{ animationDelay: '0s' }}></div>
        <div className="floating-element w-60 h-60 bg-social-warm/10 bottom-16 -left-16" style={{ animationDelay: '5s' }}></div>
        <div className="floating-element w-48 h-48 bg-cyber-purple/10 top-1/2 right-1/4" style={{ animationDelay: '10s' }}></div>
        
        {/* Floating communication icons - Smaller */}
        <motion.div
          animate={{ y: [-8, 8, -8], rotate: [0, 4, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-28 right-16 text-cyber-pink/25"
        >
          <Globe size={40} />
        </motion.div>
        
        <motion.div
          animate={{ y: [8, -8, 8], rotate: [0, -4, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute top-40 left-28 text-social-warm/25"
        >
          <MessageCircle size={32} fill="currentColor" />
        </motion.div>
        
        <motion.div
          animate={{ y: [-10, 10, -10], rotate: [0, 8, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute bottom-32 right-28 text-cyber-purple/25"
        >
          <Wifi size={30} />
        </motion.div>
        
        <motion.div
          animate={{ y: [4, -10, 4], rotate: [0, -6, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
          className="absolute bottom-48 left-16 text-cyber-pink/25"
        >
          <Users size={36} />
        </motion.div>
      </div>

      {/* Content aligned with header navigation */}
      <div className="w-full max-w-[1400px] mx-auto px-6 relative z-10">
        <div className="text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="mb-4"
          >
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-cyber-pink/10 border border-cyber-pink/20 text-xs text-gray-300 arabic-text backdrop-blur-sm">
              <Globe className="text-cyber-pink" size={12} />
              تواصل عالمي بلا حدود
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl md:text-5xl font-bold text-white mb-4 arabic-heading"
          >
            اتصل بالعالم
            <br />
            <span className="gradient-text glow-text">من أي مكان</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-base md:text-lg text-gray-300 mb-8 max-w-3xl mx-auto arabic-text leading-relaxed"
          >
            تيكساسوفت تربط الناس من مختلف الثقافات والبلدان. 
            تطبيقاتنا تجمع العرب والأوروبيين في منصة واحدة للتواصل والتفاعل.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-3 justify-center"
          >
            <Link
              href="/portfolio"
              className="group relative bg-gradient-to-l from-cyber-blue via-cyber-pink to-social-warm text-white px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 flex items-center justify-center overflow-hidden arabic-text hover:shadow-lg hover:shadow-cyber-blue/30"
            >
              <span className="relative z-10 flex items-center">
                <ArrowLeft className="mr-1.5 group-hover:-translate-x-1 transition-transform" size={16} />
                استعرض أعمالنا
              </span>
            </Link>
            
            <Link
              href="/v2/marketplace"
              className="group border border-cyber-blue/50 text-white px-5 py-2.5 rounded-full text-sm font-medium hover:bg-cyber-blue/10 hover:border-cyber-blue transition-all duration-300 flex items-center justify-center arabic-text backdrop-blur-sm"
            >
              متجر صوفيا شات
              <Sparkles className="mr-1.5 group-hover:rotate-12 transition-transform text-social-warm" size={16} />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
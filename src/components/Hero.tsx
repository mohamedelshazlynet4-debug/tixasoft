'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowLeft, Users, Sparkles, MessageCircle, Globe, Wifi } from 'lucide-react'
import { useLanguage } from '@/contexts/LanguageContext'

export default function Hero() {
  const { t, language } = useLanguage()
  
  return (
    <section className="pt-32 pb-20 px-8 relative overflow-hidden min-h-[80vh] flex items-center">
      {/* Floating Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="floating-element w-96 h-96 bg-cyber-pink/20 top-10 -right-20" style={{ animationDelay: '0s' }}></div>
        <div className="floating-element w-80 h-80 bg-social-warm/15 bottom-20 -left-20" style={{ animationDelay: '5s' }}></div>
        <div className="floating-element w-64 h-64 bg-cyber-purple/15 top-1/2 right-1/4" style={{ animationDelay: '10s' }}></div>
        
        {/* Floating communication icons */}
        <motion.div
          animate={{ y: [-10, 10, -10], rotate: [0, 5, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-32 right-20 text-cyber-pink/30"
        >
          <Globe size={60} />
        </motion.div>
        
        <motion.div
          animate={{ y: [10, -10, 10], rotate: [0, -5, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute top-48 left-32 text-social-warm/30"
        >
          <MessageCircle size={50} fill="currentColor" />
        </motion.div>
        
        <motion.div
          animate={{ y: [-15, 15, -15], rotate: [0, 10, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute bottom-40 right-32 text-cyber-purple/30"
        >
          <Wifi size={45} />
        </motion.div>
        
        <motion.div
          animate={{ y: [5, -15, 5], rotate: [0, -8, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
          className="absolute bottom-60 left-20 text-cyber-pink/30"
        >
          <Users size={55} />
        </motion.div>
      </div>

      <div className="container mx-auto max-w-7xl relative z-10">
        <div className="text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="mb-6"
          >
            <span className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-cyber-pink/10 border border-cyber-pink/20 text-sm text-gray-300 backdrop-blur-sm ${language === 'ar' ? 'arabic-text' : ''}`}>
              <Globe className="text-cyber-pink" size={16} />
              {t('globalConnection')}
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className={`text-5xl md:text-7xl font-bold text-white mb-6 ${language === 'ar' ? 'arabic-heading' : ''}`}
          >
            {t('heroSubtitle')}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className={`text-xl md:text-2xl text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed ${language === 'ar' ? 'arabic-text' : ''}`}
          >
            {t('heroDescription')}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            {/* Primary action - Blue accent */}
            <Link
              href="/portfolio"
              className={`group relative bg-gradient-to-l from-cyber-blue via-cyber-pink to-social-warm text-white px-8 py-4 rounded-full font-semibold transition-all duration-300 flex items-center justify-center overflow-hidden hover:shadow-lg hover:shadow-cyber-blue/30 ${language === 'ar' ? 'arabic-text' : ''}`}
            >
              <span className="relative z-10 flex items-center">
                <ArrowLeft className={`${language === 'ar' ? 'mr-2' : 'ml-2'} group-hover:-translate-x-1 transition-transform`} size={20} />
                {t('getStarted')}
              </span>
            </Link>
            
            {/* Secondary action - Blue border */}
            <Link
              href="/marketplace"
              className={`group border-2 border-cyber-blue/50 text-white px-8 py-4 rounded-full font-semibold hover:bg-cyber-blue/10 hover:border-cyber-blue transition-all duration-300 flex items-center justify-center backdrop-blur-sm ${language === 'ar' ? 'arabic-text' : ''}`}
            >
              {t('learnMore')}
              <Sparkles className={`${language === 'ar' ? 'mr-2' : 'ml-2'} group-hover:rotate-12 transition-transform text-social-warm`} size={20} />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

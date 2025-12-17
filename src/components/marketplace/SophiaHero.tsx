'use client'

import { motion } from 'framer-motion'
import { Download, ShoppingCart, Smartphone } from 'lucide-react'
import Link from 'next/link'
import { useState, useEffect } from 'react'
import Image from 'next/image'
import { useLanguage } from '@/contexts/LanguageContext'

export default function SophiaHero() {
  const { t, language } = useLanguage()
  const [activeImageIndex, setActiveImageIndex] = useState(0)

  // App screenshots - actual images
  const phoneImages = [
    { src: '/screenshots/screen1.jpg', alt: 'شاشة المتابعة' },
    { src: '/screenshots/screen2.jpg', alt: 'شاشة اللحظة' },
    { src: '/screenshots/screen3.jpg', alt: 'شاشة الاكتشاف' },
    { src: '/screenshots/screen4.jpg', alt: 'شاشة الملف الشخصي' },
    { src: '/screenshots/screen5.jpg', alt: 'شاشة الفيديوهات' },
    { src: '/screenshots/screen6.jpg', alt: 'شاشة الحفلة' },
  ]

  // Auto-rotate images every 4 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveImageIndex((prev) => (prev + 1) % phoneImages.length)
    }, 4000)
    return () => clearInterval(interval)
  }, [phoneImages.length])



  return (
    <section className="pt-20 pb-12 px-8 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
          className="absolute -top-40 -right-40 w-80 h-80 bg-cyber-pink/5 rounded-full blur-3xl"
        />
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 80, repeat: Infinity, ease: 'linear' }}
          className="absolute -bottom-40 -left-40 w-80 h-80 bg-cyber-blue/5 rounded-full blur-3xl"
        />
      </div>

      <div className="container mx-auto max-w-7xl relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-cyber-pink/10 border border-cyber-pink/20 text-xs text-gray-300 backdrop-blur-sm mb-4 ${language === 'ar' ? 'arabic-text' : ''}`}
            >
              <Smartphone className="text-cyber-pink" size={14} />
              {t('smartApp')}
            </motion.div>

            {/* Title */}
            <h1 className={`text-3xl md:text-4xl font-bold text-white mb-3 leading-tight ${language === 'ar' ? 'arabic-heading' : ''}`}>
              {language === 'ar' ? 'تطبيق' : language === 'de' ? '' : ''} <span className="gradient-text glow-text">{language === 'ar' ? 'صوفيا شات' : 'Sophia Chat'}</span> {language !== 'ar' ? (language === 'de' ? 'App' : 'App') : ''}
            </h1>

            {/* Description */}
            <p className={`text-gray-400 text-base mb-6 leading-relaxed ${language === 'ar' ? 'arabic-text' : ''}`}>
              {t('sophiaDescription')}
            </p>

            {/* Features List */}
            <div className="space-y-2 mb-6">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 }}
                className={`flex items-center gap-2 text-gray-300 text-sm ${language === 'ar' ? 'arabic-text' : ''}`}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-cyber-green flex-shrink-0"></span>
                {t('smartConversations')}
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className={`flex items-center gap-2 text-gray-300 text-sm ${language === 'ar' ? 'arabic-text' : ''}`}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-cyber-green flex-shrink-0"></span>
                {t('modernInterface')}
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
                className={`flex items-center gap-2 text-gray-300 text-sm ${language === 'ar' ? 'arabic-text' : ''}`}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-cyber-green flex-shrink-0"></span>
                {t('multiLanguage')}
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 }}
                className={`flex items-center gap-2 text-gray-300 text-sm ${language === 'ar' ? 'arabic-text' : ''}`}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-cyber-green flex-shrink-0"></span>
                {t('safeExperience')}
              </motion.div>
            </div>

            {/* CTA Buttons - All 3 buttons in a single row */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex flex-col sm:flex-row gap-3"
            >
              {/* Download Button */}
              <button className={`flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-bold transition-all duration-300 bg-gradient-to-l from-cyber-green to-cyber-blue text-white hover:shadow-lg hover:shadow-cyber-green/30 text-base group ${language === 'ar' ? 'arabic-text' : ''}`}>
                <Download size={18} className="group-hover:animate-bounce" />
                {t('downloadApp')}
              </button>

              {/* Buy Button */}
              <Link
                href="/marketplace"
                className={`flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-bold transition-all duration-300 bg-white/10 border border-white/20 text-white hover:bg-white/20 hover:border-cyber-pink/40 text-base group ${language === 'ar' ? 'arabic-text' : ''}`}
              >
                <ShoppingCart size={18} className="group-hover:scale-110 transition-transform" />
                {t('buyNow')}
              </Link>

              {/* Scroll to Store Products Button */}
              <motion.button
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => {
                  const storeSection = document.getElementById('store-products-section')
                  if (storeSection) {
                    storeSection.scrollIntoView({ 
                      behavior: 'smooth',
                      block: 'start'
                    })
                  }
                }}
                className={`scroll-to-store-btn flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-bold transition-all duration-300 bg-gradient-to-r from-cyber-pink/20 to-social-warm/20 hover:from-cyber-pink/30 hover:to-social-warm/30 text-white border border-cyber-pink/30 hover:border-cyber-pink/50 text-base group shadow-lg hover:shadow-cyber-pink/20 ${language === 'ar' ? 'arabic-text' : ''}`}
              >
                <span>{t('scrollToProducts')}</span>
                <motion.div
                  animate={{ y: [0, 5, 0] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                  className="scroll-indicator"
                >
                  <svg 
                    className="w-5 h-5 text-cyber-pink group-hover:text-white transition-colors" 
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                  </svg>
                </motion.div>
              </motion.button>
            </motion.div>
          </motion.div>

          {/* Right Side - Phone with Animated Images */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="flex justify-center items-center"
          >
            <div className="relative w-64">
              {/* Phone Frame - Realistic Modern Design */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="relative"
              >
                {/* Outer Shadow/Depth */}
                <div className="absolute inset-0 rounded-[2.5rem] bg-gradient-to-br from-black/40 to-black/20 blur-2xl -z-10 scale-105"></div>

                {/* Phone Body - Premium Look */}
                <div className="relative bg-gradient-to-br from-gray-950 to-black rounded-[2.5rem] overflow-hidden shadow-2xl shadow-cyber-pink/30 border border-gray-800">
                  {/* Camera Notch - Dynamic Island Style */}
                  <div className="absolute top-3 left-1/2 -translate-x-1/2 w-32 h-6 bg-black rounded-full z-20 border border-gray-800/50"></div>

                  {/* Screen Bezel */}
                  <div className="relative bg-black rounded-[2.3rem] m-2 overflow-hidden aspect-[9/19.5]">
                    {/* Screen Content */}
                    <div className="w-full h-full bg-gradient-to-br from-gray-900 to-black relative overflow-hidden">
                      {/* Image Carousel - cropped to hide bottom nav bar */}
                      <div className="w-full h-full relative overflow-hidden rounded-[1.8rem]">
                        {phoneImages.map((image, index) => (
                          <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 1.1 }}
                            animate={{
                              opacity: activeImageIndex === index ? 1 : 0,
                              scale: activeImageIndex === index ? 1 : 1.1,
                            }}
                            transition={{ duration: 0.7, ease: 'easeInOut' }}
                            className="absolute inset-0 pb-12"
                          >
                            <Image
                              src={image.src}
                              alt={image.alt}
                              fill
                              className="object-cover object-top rounded-[1.8rem]"
                              priority={index === 0}
                            />
                          </motion.div>
                        ))}
                      </div>

                      {/* Image Indicators */}
                      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5 z-10">
                        {phoneImages.map((_, index) => (
                          <motion.button
                            key={index}
                            onClick={() => setActiveImageIndex(index)}
                            animate={{
                              scale: activeImageIndex === index ? 1.3 : 1,
                              backgroundColor: activeImageIndex === index ? '#FF1493' : 'rgba(255,255,255,0.25)',
                            }}
                            className="w-1.5 h-1.5 rounded-full transition-all duration-300"
                          />
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Bottom Speaker Grill */}
                  <div className="flex justify-center py-2">
                    <div className="w-24 h-1 bg-gradient-to-r from-transparent via-gray-700 to-transparent rounded-full"></div>
                  </div>
                </div>

                {/* Realistic Glow Effect */}
                <div className="absolute inset-0 rounded-[2.5rem] bg-gradient-to-br from-cyber-pink/15 to-cyber-blue/15 blur-3xl -z-20 opacity-60"></div>
              </motion.div>

              {/* Floating Accent Elements */}
              <motion.div
                animate={{ rotate: 360, scale: [1, 1.1, 1] }}
                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                className="absolute -top-12 -right-12 w-24 h-24 border border-cyber-pink/20 rounded-full opacity-50"
              />
              <motion.div
                animate={{ rotate: -360, scale: [1, 0.9, 1] }}
                transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
                className="absolute -bottom-12 -left-12 w-24 h-24 border border-cyber-blue/20 rounded-full opacity-50"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

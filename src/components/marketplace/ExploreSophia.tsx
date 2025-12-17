'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { useState, useEffect } from 'react'
import { useLanguage } from '@/contexts/LanguageContext'

export default function ExploreSophia() {
  const { t, language } = useLanguage()
  const [activeImageIndex, setActiveImageIndex] = useState(0)

  const phoneImages = [
    {
      src: '/screenshots/screen1.jpg',
      alt: t('screenFollow'),
      title: t('screenFollow'),
      description: t('screenFollowDesc'),
      icon: '👥',
    },
    {
      src: '/screenshots/screen2.jpg',
      alt: t('screenMoment'),
      title: t('screenMoment'),
      description: t('screenMomentDesc'),
      icon: '⏱️',
    },
    {
      src: '/screenshots/screen3.jpg',
      alt: t('screenDiscover'),
      title: t('screenDiscover'),
      description: t('screenDiscoverDesc'),
      icon: '🔍',
    },
    {
      src: '/screenshots/screen4.jpg',
      alt: t('screenProfile'),
      title: t('screenProfile'),
      description: t('screenProfileDesc'),
      icon: '👤',
    },
    {
      src: '/screenshots/screen5.jpg',
      alt: t('screenVideos'),
      title: t('screenVideos'),
      description: t('screenVideosDesc'),
      icon: '🎥',
    },
    {
      src: '/screenshots/screen6.jpg',
      alt: t('screenParty'),
      title: t('screenParty'),
      description: t('screenPartyDesc'),
      icon: '🎉',
    },
  ]

  // Auto-rotate images every 4 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveImageIndex((prev) => (prev + 1) % phoneImages.length)
    }, 4000)
    return () => clearInterval(interval)
  }, [phoneImages.length])

  return (
    <section className="py-20 px-8 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
          className="absolute -top-40 -left-40 w-80 h-80 bg-cyber-pink/5 rounded-full blur-3xl"
        />
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 80, repeat: Infinity, ease: 'linear' }}
          className="absolute -bottom-40 -right-40 w-80 h-80 bg-cyber-blue/5 rounded-full blur-3xl"
        />
      </div>

      <div className="container mx-auto max-w-7xl relative z-10">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className={`text-3xl md:text-4xl font-bold text-white mb-3 ${language === 'ar' ? 'arabic-heading' : ''}`}>
            {language === 'ar' ? 'استكشف' : language === 'de' ? 'Entdecke' : 'Explore'} <span className="gradient-text glow-text">{language === 'ar' ? 'صوفيا شات' : 'Sophia Chat'}</span>
          </h2>
          <p className={`text-gray-400 text-base max-w-2xl mx-auto ${language === 'ar' ? 'arabic-text' : ''}`}>
            {t('exploreDescription')}
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-12 items-center">
          {/* Left Side - Dynamic Content Cards */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2 order-2 lg:order-1"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Main Feature Card - Changes with Image */}
              <motion.div
                key={`main-${activeImageIndex}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
                className="sm:col-span-2 group relative"
              >
                {/* Card Background */}
                <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-white/0 rounded-xl border border-cyber-pink/30 group-hover:border-cyber-pink/50 transition-all duration-300 shadow-lg shadow-cyber-pink/10"></div>

                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-cyber-pink/10 to-social-warm/5 rounded-xl opacity-50"></div>

                {/* Card Content */}
                <div className="relative p-5 h-full flex flex-col">
                  {/* Icon and Title Row */}
                  <div className="flex items-center gap-3 mb-3">
                    <motion.div
                      animate={{ scale: [1, 1.1, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="text-3xl"
                    >
                      {phoneImages[activeImageIndex].icon}
                    </motion.div>
                    <div>
                      <h3 className={`text-lg font-bold text-white ${language === 'ar' ? 'arabic-heading' : ''}`}>
                        {phoneImages[activeImageIndex].title}
                      </h3>
                    </div>
                  </div>

                  {/* Description */}
                  <p className={`text-gray-300 text-sm leading-relaxed flex-grow ${language === 'ar' ? 'arabic-text' : ''}`}>
                    {phoneImages[activeImageIndex].description}
                  </p>

                  {/* Bottom Accent */}
                  <div className="mt-3 pt-3 border-t border-white/10">
                    <motion.div
                      whileHover={{ x: 5 }}
                      className={`flex items-center gap-2 text-cyber-pink text-xs font-medium cursor-pointer ${language === 'ar' ? 'arabic-text' : ''}`}
                    >
                      <span>{t('discoverFeature')}</span>
                      <span>←</span>
                    </motion.div>
                  </div>
                </div>
              </motion.div>

              {/* Secondary Feature Cards - Static */}
              {[
                {
                  titleKey: 'smartChats',
                  descKey: 'naturalInteraction',
                  icon: '💬',
                  color: 'from-cyber-blue to-cyber-purple',
                },
                {
                  titleKey: 'activeCommunity',
                  descKey: 'connectWithOthers',
                  icon: '👥',
                  color: 'from-social-warm to-cyber-green',
                },
                {
                  titleKey: 'protectedSecurity',
                  descKey: 'protectPrivacy',
                  icon: '🔒',
                  color: 'from-cyber-purple to-cyber-pink',
                },
                {
                  titleKey: 'superSpeed',
                  descKey: 'highPerformance',
                  icon: '⚡',
                  color: 'from-cyber-green to-cyber-blue',
                },
              ].map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ y: -3 }}
                  className="group relative"
                >
                  {/* Card Background */}
                  <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-white/0 rounded-xl border border-white/10 group-hover:border-white/20 transition-all duration-300"></div>

                  {/* Card Content */}
                  <div className="relative p-4 h-full flex flex-col">
                    {/* Icon */}
                    <motion.div
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      className="text-3xl mb-2"
                    >
                      {feature.icon}
                    </motion.div>

                    {/* Title */}
                    <h3 className={`text-sm font-bold text-white mb-1 ${language === 'ar' ? 'arabic-heading' : ''}`}>
                      {t(feature.titleKey)}
                    </h3>

                    {/* Description */}
                    <p className={`text-gray-400 text-xs leading-relaxed flex-grow ${language === 'ar' ? 'arabic-text' : ''}`}>
                      {t(feature.descKey)}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right Side - Phone Mockup */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="flex justify-center items-center lg:col-span-1 order-1 lg:order-2"
          >
            <div className="relative w-56">
              {/* Phone Frame */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="relative"
              >
                {/* Outer Shadow */}
                <div className="absolute inset-0 rounded-[2.5rem] bg-gradient-to-br from-black/40 to-black/20 blur-2xl -z-10 scale-105"></div>

                {/* Phone Body */}
                <div className="relative bg-gradient-to-br from-gray-950 to-black rounded-[2.5rem] overflow-hidden shadow-2xl shadow-cyber-pink/30 border border-gray-800">
                  {/* Camera Notch */}
                  <div className="absolute top-3 left-1/2 -translate-x-1/2 w-32 h-6 bg-black rounded-full z-20 border border-gray-800/50"></div>

                  {/* Screen Bezel */}
                  <div className="relative bg-black rounded-[2.3rem] m-2 overflow-hidden aspect-[9/19.5]">
                    {/* Screen Content */}
                    <div className="w-full h-full bg-gradient-to-br from-gray-900 to-black relative overflow-hidden">
                      {/* Image Carousel */}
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

                {/* Glow Effect */}
                <div className="absolute inset-0 rounded-[2.5rem] bg-gradient-to-br from-cyber-pink/15 to-cyber-blue/15 blur-3xl -z-20 opacity-60"></div>
              </motion.div>

              {/* Floating Accents */}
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

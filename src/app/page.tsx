'use client'

import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { Apple, Star } from 'lucide-react'
import Header from '@/components/Header'
import FloatingAd from '@/components/FloatingAd'
import Hero from '@/components/Hero'
import Features from '@/components/Features'
import Stats from '@/components/Stats'
import Portfolio from '@/components/Portfolio'
import ExploreSophia from '@/components/marketplace/ExploreSophia'
import About from '@/components/About'
import Footer from '@/components/Footer'
import ScrollOpacitySection from '@/components/ScrollOpacitySection'
import { useLanguage } from '@/contexts/LanguageContext'

// Country flags with their flag image URLs (using flagcdn.com for circular flags)
const countryFlags = [
  { code: 'sa', name: 'Saudi Arabia', glowColor: 'rgba(0, 150, 0, 0.4)' },
  { code: 'ae', name: 'UAE', glowColor: 'rgba(0, 150, 0, 0.4)' },
  { code: 'eg', name: 'Egypt', glowColor: 'rgba(200, 50, 50, 0.4)' },
  { code: 'jo', name: 'Jordan', glowColor: 'rgba(0, 150, 0, 0.4)' },
  { code: 'kw', name: 'Kuwait', glowColor: 'rgba(0, 150, 0, 0.4)' },
  { code: 'qa', name: 'Qatar', glowColor: 'rgba(150, 50, 80, 0.4)' },
  { code: 'bh', name: 'Bahrain', glowColor: 'rgba(200, 50, 50, 0.4)' },
  { code: 'om', name: 'Oman', glowColor: 'rgba(200, 50, 50, 0.4)' },
  { code: 'ma', name: 'Morocco', glowColor: 'rgba(200, 50, 50, 0.4)' },
  { code: 'tn', name: 'Tunisia', glowColor: 'rgba(200, 50, 50, 0.4)' },
  { code: 'dz', name: 'Algeria', glowColor: 'rgba(0, 150, 0, 0.4)' },
  { code: 'lb', name: 'Lebanon', glowColor: 'rgba(200, 50, 50, 0.4)' },
  { code: 'gb', name: 'United Kingdom', glowColor: 'rgba(50, 50, 200, 0.4)' },
  { code: 'fr', name: 'France', glowColor: 'rgba(50, 50, 200, 0.4)' },
  { code: 'de', name: 'Germany', glowColor: 'rgba(200, 180, 0, 0.4)' },
  { code: 'it', name: 'Italy', glowColor: 'rgba(0, 150, 0, 0.4)' },
  { code: 'es', name: 'Spain', glowColor: 'rgba(200, 150, 0, 0.4)' },
  { code: 'nl', name: 'Netherlands', glowColor: 'rgba(255, 100, 0, 0.4)' },
  { code: 'be', name: 'Belgium', glowColor: 'rgba(200, 180, 0, 0.4)' },
  { code: 'se', name: 'Sweden', glowColor: 'rgba(0, 100, 200, 0.4)' },
  { code: 'tr', name: 'Turkey', glowColor: 'rgba(200, 50, 50, 0.4)' },
  { code: 'pk', name: 'Pakistan', glowColor: 'rgba(0, 150, 0, 0.4)' },
]

// Optimized star generation - reduced count for better performance
function generateStars() {
  const stars: Array<{
    id: number
    left: string
    top: string
    type: 'tiny' | 'small' | 'medium' | 'bright'
    color?: 'blue' | 'golden'
    duration: number
    delay: number
  }> = []
  
  // Tiny stars (reduced to 25)
  for (let i = 0; i < 25; i++) {
    stars.push({
      id: i,
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      type: 'tiny',
      duration: 6 + Math.random() * 2,
      delay: Math.random() * 4,
    })
  }
  
  // Small stars (reduced to 10)
  for (let i = 25; i < 35; i++) {
    stars.push({
      id: i,
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      type: 'small',
      duration: 5 + Math.random() * 2,
      delay: Math.random() * 3,
    })
  }
  
  // Medium stars (reduced to 5)
  for (let i = 35; i < 40; i++) {
    stars.push({
      id: i,
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      type: 'medium',
      color: Math.random() > 0.7 ? 'blue' : undefined,
      duration: 4 + Math.random() * 2,
      delay: Math.random() * 2,
    })
  }
  
  // Bright stars (reduced to 3)
  for (let i = 40; i < 43; i++) {
    stars.push({
      id: i,
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      type: 'bright',
      color: Math.random() > 0.5 ? 'blue' : undefined,
      duration: 4 + Math.random() * 2,
      delay: Math.random() * 2,
    })
  }
  
  return stars
}

// Optimized planet generation - reduced to 4 planets
function generatePlanets() {
  const shuffled = [...countryFlags].sort(() => Math.random() - 0.5)
  const selectedFlags = shuffled.slice(0, 4)
  
  const positions = [
    { left: 8, top: 15, size: 50 },
    { left: 85, top: 10, size: 45 },
    { left: 12, top: 70, size: 40 },
    { left: 80, top: 75, size: 42 },
  ]
  
  return selectedFlags.map((flag, i) => ({
    ...flag,
    id: i,
    left: positions[i].left,
    top: positions[i].top,
    size: positions[i].size,
    floatDuration: 30 + Math.random() * 10,
    delay: i * 0.5,
    flagUrl: `https://flagcdn.com/w80/${flag.code}.png`,
  }))
}

export default function Home() {
  const [stars, setStars] = useState<ReturnType<typeof generateStars>>([])
  const [planets, setPlanets] = useState<ReturnType<typeof generatePlanets>>([])
  const [mounted, setMounted] = useState(false)
  const { t, language } = useLanguage()

  useEffect(() => {
    // Load background elements immediately
    setStars(generateStars())
    setPlanets(generatePlanets())
    setMounted(true)
  }, [])

  return (
    <main className="min-h-screen relative">
        {/* Realistic Night Sky Background */}
        <div className="night-sky"></div>
        <div className="milky-way"></div>
        <div className="nebula"></div>
      
      {/* Optimized Twinkling Stars */}
      {mounted && (
        <div className="stars-layer">
          {stars.map((star) => (
            <div
              key={star.id}
              className={`star ${star.type} ${star.color || ''}`}
              style={{
                left: star.left,
                top: star.top,
                '--duration': `${star.duration}s`,
                '--delay': `${star.delay}s`,
              } as React.CSSProperties}
            />
          ))}
          
          {/* Reduced Shooting Stars */}
          <div 
            className="shooting-star" 
            style={{ 
              top: '25%', 
              right: '15%',
              '--duration': '6s',
              '--delay': '5s',
            } as React.CSSProperties}
          />
          <div 
            className="shooting-star" 
            style={{ 
              top: '65%', 
              right: '25%',
              '--duration': '7s',
              '--delay': '12s',
            } as React.CSSProperties}
          />
        </div>
      )}

      {/* Optimized Flag Planets */}
      {mounted && (
        <div className="planets-container">
          {planets.map((planet) => (
            <motion.div
              key={planet.id}
              className="flag-planet"
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 0.85, scale: 1 }}
              transition={{ 
                delay: planet.delay * 0.15, 
                duration: 1.5,
                ease: "easeOut"
              }}
              style={{
                left: `${planet.left}%`,
                top: `${planet.top}%`,
                width: planet.size,
                height: planet.size,
                '--float-duration': `${planet.floatDuration}s`,
                '--delay': `${planet.delay}s`,
                '--glow-color': planet.glowColor,
              } as React.CSSProperties}
              title={planet.name}
            >
              {/* Atmosphere glow */}
              <div 
                className="planet-atmosphere"
                style={{ '--atmosphere-color': planet.glowColor } as React.CSSProperties}
              />
              {/* Flag image */}
              <img 
                src={planet.flagUrl} 
                alt={planet.name}
                loading="lazy"
                style={{
                  position: 'relative',
                  zIndex: 1,
                }}
              />
            </motion.div>
          ))}
        </div>
      )}

      {/* Content */}
      <div className="relative z-10">
        <Header />
        
        <ScrollOpacitySection>
          <Hero />
        </ScrollOpacitySection>
        
        <ScrollOpacitySection>
          <Features />
        </ScrollOpacitySection>
        
        <ScrollOpacitySection>
          <Stats />
        </ScrollOpacitySection>
        
        <ScrollOpacitySection>
          <ExploreSophia />
        </ScrollOpacitySection>
        
        {/* Download App Button Section */}
        <ScrollOpacitySection>
            <section className="py-16 px-8 relative overflow-hidden">
          <div className="container mx-auto max-w-7xl px-8 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="flex flex-col items-center justify-center text-center"
            >
              {/* Download Card */}
              <motion.div
                whileHover={{ y: -5 }}
                className="relative bg-gradient-to-br from-white/5 to-white/0 rounded-2xl border border-cyber-pink/30 p-8 shadow-2xl shadow-cyber-pink/20 backdrop-blur-sm max-w-md w-full"
              >
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-cyber-pink/10 to-social-warm/5 rounded-2xl opacity-50"></div>

                {/* Content */}
                <div className="relative z-10">
                  {/* Title with emoji */}
                  <div className="flex items-center justify-center gap-2 mb-4">
                    <h3 className={`text-2xl font-bold text-white ${language === 'ar' ? 'arabic-heading' : ''}`}>{t('downloadAppNow')}</h3>
                    <span className="text-3xl">✨</span>
                  </div>

                  {/* Subtitle */}
                  <p className={`text-gray-300 text-sm mb-6 ${language === 'ar' ? 'arabic-text' : ''}`}>
                    {t('availableOn')}
                  </p>

                  {/* Download Buttons */}
                  <div className="flex gap-4 mb-6 justify-center flex-col sm:flex-row">
                    {/* Android Button */}
                    <motion.a
                      href="#"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex items-center justify-center gap-3 px-8 py-4 bg-gradient-to-r from-[#3DDC84] to-[#2BA76F] text-white rounded-xl font-bold text-base hover:shadow-lg hover:shadow-[#3DDC84]/40 transition-all duration-300"
                    >
                      <svg className="w-7 h-7" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M17.6915026,0.192399844 C18.1624823,0.192399844 18.5563168,0.535535469 18.5563168,0.968727344 L18.5563168,5.29909957 C18.5563168,5.73229144 18.1624823,6.075427 17.6915026,6.075427 C17.2205229,6.075427 16.8266883,5.73229144 16.8266883,5.29909957 L16.8266883,0.968727344 C16.8266883,0.535535469 17.2205229,0.192399844 17.6915026,0.192399844 Z M6.30849741,0.192399844 C6.77947712,0.192399844 7.17331158,0.535535469 7.17331158,0.968727344 L7.17331158,5.29909957 C7.17331158,5.73229144 6.77947712,6.075427 6.30849741,6.075427 C5.83751771,6.075427 5.44368325,5.73229144 5.44368325,5.29909957 L5.44368325,0.968727344 C5.44368325,0.535535469 5.83751771,0.192399844 6.30849741,0.192399844 Z M19.3859649,2.29220156 L19.3859649,5.29909957 C19.3859649,6.42157625 18.5563168,7.33849844 17.6915026,7.33849844 C16.8266883,7.33849844 16.0970402,6.42157625 16.0970402,5.29909957 L16.0970402,2.29220156 L7.90295982,2.29220156 L7.90295982,5.29909957 C7.90295982,6.42157625 7.07331158,7.33849844 6.20849741,7.33849844 C5.34368325,7.33849844 4.61403509,6.42157625 4.61403509,5.29909957 L4.61403509,2.29220156 L3.68217054,2.29220156 C2.40575622,2.29220156 1.38596491,3.26220156 1.38596491,4.46220156 L1.38596491,20.9822016 C1.38596491,22.1822016 2.40575622,23.1522016 3.68217054,23.1522016 L20.3178295,23.1522016 C21.5942438,23.1522016 22.6140351,22.1822016 22.6140351,20.9822016 L22.6140351,4.46220156 C22.6140351,3.26220156 21.5942438,2.29220156 20.3178295,2.29220156 L19.3859649,2.29220156 Z M20.3178295,4.46220156 L20.3178295,20.9822016 L3.68217054,20.9822016 L3.68217054,4.46220156 L20.3178295,4.46220156 Z"/>
                      </svg>
                      Android
                    </motion.a>

                    {/* iOS Button */}
                    <motion.a
                      href="#"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex items-center justify-center gap-3 px-8 py-4 bg-gradient-to-r from-gray-700 to-gray-900 text-white rounded-xl font-bold text-base hover:shadow-lg hover:shadow-gray-700/40 transition-all duration-300"
                    >
                      <Apple size={24} />
                      iOS
                    </motion.a>
                  </div>

                  {/* Rating */}
                  <div className="flex items-center justify-center gap-2 pt-4 border-t border-white/10">
                    <div className="flex gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={16} className="fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                    <span className={`text-gray-300 text-xs ${language === 'ar' ? 'arabic-text' : ''}`}>
                      4.8 <span className="text-gray-500">(+50,000 {t('rating')})</span>
                    </span>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
            </section>
        </ScrollOpacitySection>

        <ScrollOpacitySection>
          <Portfolio />
        </ScrollOpacitySection>
        
        <ScrollOpacitySection>
          <About />
        </ScrollOpacitySection>
        
        <ScrollOpacitySection>
          <Footer />
        </ScrollOpacitySection>
      </div>
      
      {/* Floating Advertisement */}
      <FloatingAd />
    </main>
  )
}

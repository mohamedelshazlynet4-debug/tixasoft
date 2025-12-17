'use client'

import { motion } from 'framer-motion'
import { Globe, Users, MessageCircle, Smartphone, Sparkles } from 'lucide-react'
import { useLanguage } from '@/contexts/LanguageContext'

export default function Features() {
  const { t, language } = useLanguage()
  
  const features = [
    {
      icon: Globe,
      titleKey: 'globalComm',
      descKey: 'globalCommDesc',
      gradient: 'from-cyber-pink to-social-warm',
      iconBg: 'from-cyber-pink/30 to-social-warm/20',
      iconBorder: 'border-cyber-pink/20',
      iconColor: 'text-cyber-pink',
      dotColor: 'bg-social-warm',
    },
    {
      icon: Users,
      titleKey: 'diverseComm',
      descKey: 'diverseCommDesc',
      gradient: 'from-social-warm to-cyber-purple',
      iconBg: 'from-social-warm/30 to-cyber-purple/20',
      iconBorder: 'border-social-warm/20',
      iconColor: 'text-social-warm',
      dotColor: 'bg-cyber-purple',
    },
    {
      icon: MessageCircle,
      titleKey: 'instantChat',
      descKey: 'instantChatDesc',
      gradient: 'from-cyber-purple to-cyber-pink',
      iconBg: 'from-cyber-purple/30 to-cyber-pink/20',
      iconBorder: 'border-cyber-purple/20',
      iconColor: 'text-cyber-purple',
      dotColor: 'bg-cyber-pink',
    },
    {
      icon: Smartphone,
      titleKey: 'readyApps',
      descKey: 'readyAppsDesc',
      gradient: 'from-cyber-pink to-social-warm',
      iconBg: 'from-cyber-pink/30 to-social-warm/20',
      iconBorder: 'border-cyber-pink/20',
      iconColor: 'text-cyber-pink',
      dotColor: 'bg-social-warm',
    },
  ]

  return (
    <section id="features" className="py-20 px-8 relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="floating-element w-72 h-72 bg-cyber-pink/10 top-20 -right-10" style={{ animationDelay: '3s' }}></div>
        <div className="floating-element w-56 h-56 bg-social-warm/10 bottom-10 -left-10" style={{ animationDelay: '8s' }}></div>
      </div>

      <div className="container mx-auto max-w-7xl relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <motion.span
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/5 border border-white/10 text-sm text-gray-300 backdrop-blur-sm mb-6 ${language === 'ar' ? 'arabic-text' : ''}`}
          >
            <Sparkles className="text-cyber-pink" size={16} />
            {t('ourFeatures')}
          </motion.span>
          
          <h2 className={`text-4xl md:text-5xl font-bold text-white mb-6 ${language === 'ar' ? 'arabic-heading' : ''}`}>
            {t('featuresTitle')}
          </h2>
          <p className={`text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed ${language === 'ar' ? 'arabic-text' : ''}`}>
            {t('featuresSubtitle')}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 max-w-6xl mx-auto">
          {features.map((feature, index) => {
            const IconComponent = feature.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="glass-card-strong p-7 text-center group relative overflow-hidden"
              >
                <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${feature.gradient} opacity-60`}></div>
                <div className="relative mb-5 inline-block">
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.iconBg} flex items-center justify-center group-hover:scale-110 transition-transform duration-300 border ${feature.iconBorder}`}>
                    <IconComponent className={feature.iconColor} size={30} />
                  </div>
                  <motion.div
                    animate={{ scale: [1, 1.3, 1], opacity: [0.5, 1, 0.5] }}
                    transition={{ duration: 2, repeat: Infinity, delay: index * 0.5 }}
                    className={`absolute -top-1 -right-1 w-4 h-4 ${feature.dotColor} rounded-full`}
                  />
                </div>
                <h3 className={`text-lg font-bold text-white mb-2 ${language === 'ar' ? 'arabic-heading' : ''}`}>{t(feature.titleKey)}</h3>
                <p className={`text-gray-400 text-sm leading-relaxed ${language === 'ar' ? 'arabic-text' : ''}`}>{t(feature.descKey)}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

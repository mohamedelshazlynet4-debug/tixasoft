'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Target, Users, Zap, Award, Heart, MessageCircle, Shield, Rocket } from 'lucide-react'
import { useLanguage } from '@/contexts/LanguageContext'

export default function About() {
  const { t, language } = useLanguage()
  
  const values = [
    {
      icon: Target,
      titleKey: 'focusedApproach',
      descKey: 'focusedApproachDesc',
      color: 'cyber-pink',
      gradient: 'from-cyber-pink to-social-warm'
    },
    {
      icon: Users,
      titleKey: 'humanFirst',
      descKey: 'humanFirstDesc',
      color: 'social-warm',
      gradient: 'from-social-warm to-cyber-purple'
    },
    {
      icon: Zap,
      titleKey: 'innovation',
      descKey: 'innovationDesc',
      color: 'cyber-blue',
      gradient: 'from-cyber-purple to-cyber-pink'
    },
    {
      icon: Award,
      titleKey: 'quality',
      descKey: 'qualityDesc',
      color: 'cyber-purple',
      gradient: 'from-cyber-pink to-social-warm'
    },
    {
      icon: Shield,
      titleKey: 'security',
      descKey: 'securityDesc',
      color: 'cyber-green',
      gradient: 'from-cyber-green to-cyber-purple'
    },
    {
      icon: Rocket,
      titleKey: 'evolution',
      descKey: 'evolutionDesc',
      color: 'social-warm',
      gradient: 'from-social-warm to-cyber-pink'
    }
  ]
  return (
    <section id="about" className="py-20 px-8 relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="floating-element w-72 h-72 bg-cyber-pink/10 top-20 -left-20" style={{ animationDelay: '3s' }}></div>
        <div className="floating-element w-56 h-56 bg-social-warm/10 bottom-40 -right-10" style={{ animationDelay: '8s' }}></div>
      </div>

      <div className="container mx-auto max-w-7xl relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <motion.span
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/5 border border-white/10 text-sm text-gray-300 backdrop-blur-sm mb-6 ${language === 'ar' ? 'arabic-text' : ''}`}
          >
            <Heart className="text-cyber-pink" size={16} />
            {t('ourStory')}
          </motion.span>
          
          <h2 className={`text-4xl md:text-5xl font-bold text-white mb-6 ${language === 'ar' ? 'arabic-heading' : ''}`}>
            {language === 'ar' ? 'عن' : language === 'de' ? 'Über' : 'About'} <span className="gradient-text glow-text">{t('heroTitle')}</span>
          </h2>
          <p className={`text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed ${language === 'ar' ? 'arabic-text' : ''}`}>
            {t('aboutDescription')}
          </p>
        </motion.div>

        {/* Mission Card - Large Featured */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <div className="glass-card-strong p-10 relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-cyber-pink via-social-warm to-cyber-blue"></div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
              <div>
                <h3 className={`text-3xl font-bold text-white mb-6 flex items-center gap-3 ${language === 'ar' ? 'arabic-heading' : ''}`}>
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-social-warm/30 to-cyber-pink/20 flex items-center justify-center border border-social-warm/20">
                    <MessageCircle className="text-social-warm" size={24} />
                  </div>
                  {t('ourMission')}
                </h3>
                <p className={`text-gray-300 text-lg mb-6 leading-relaxed ${language === 'ar' ? 'arabic-text' : ''}`}>
                  {t('missionText')}
                </p>
                <p className={`text-gray-300 text-lg leading-relaxed ${language === 'ar' ? 'arabic-text' : ''}`}>
                  {t('missionText2')}
                </p>
              </div>
              
              {/* Stats in Mission Card */}
              <div className="grid grid-cols-2 gap-4">
                <div className="glass-card p-6 text-center">
                  <div className="text-4xl font-bold text-cyber-pink mb-2">5+</div>
                  <div className={`text-gray-400 ${language === 'ar' ? 'arabic-text' : ''}`}>{t('yearsExperience')}</div>
                </div>
                <div className="glass-card p-6 text-center">
                  <div className="text-4xl font-bold text-social-warm mb-2">10+</div>
                  <div className={`text-gray-400 ${language === 'ar' ? 'arabic-text' : ''}`}>{t('apps')}</div>
                </div>
                <div className="glass-card p-6 text-center">
                  <div className="text-4xl font-bold text-cyber-blue mb-2">50+</div>
                  <div className={`text-gray-400 ${language === 'ar' ? 'arabic-text' : ''}`}>{t('teamMembers')}</div>
                </div>
                <div className="glass-card p-6 text-center">
                  <div className="text-4xl font-bold text-cyber-purple mb-2">24/7</div>
                  <div className={`text-gray-400 ${language === 'ar' ? 'arabic-text' : ''}`}>{t('support')}</div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Values Grid - Enhanced Cards */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h3 className={`text-2xl font-bold text-white mb-8 text-center ${language === 'ar' ? 'arabic-heading' : ''}`}>{t('ourValues')}</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -6, scale: 1.02 }}
                className="glass-card-strong p-7 group relative overflow-hidden"
              >
                <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${value.gradient} opacity-60`}></div>
                
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${value.gradient} bg-opacity-20 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform border border-white/10`}>
                  <value.icon className={`text-${value.color}`} size={26} />
                </div>
                <h4 className={`text-lg font-bold text-white mb-2 group-hover:text-cyber-pink transition-colors ${language === 'ar' ? 'arabic-heading' : ''}`}>{t(value.titleKey)}</h4>
                <p className={`text-gray-400 text-sm leading-relaxed ${language === 'ar' ? 'arabic-text' : ''}`}>{t(value.descKey)}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CTA Section - Enhanced Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="glass-card-accent p-10 text-center relative overflow-hidden">
            {/* Gradient accent */}
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-cyber-pink via-social-warm to-cyber-blue"></div>
            
            {/* Decorative corners */}
            <div className="absolute top-4 left-4 w-10 h-10 border-t-2 border-l-2 border-cyber-pink/30 rounded-tl-xl"></div>
            <div className="absolute top-4 right-4 w-10 h-10 border-t-2 border-r-2 border-cyber-pink/30 rounded-tr-xl"></div>
            <div className="absolute bottom-4 left-4 w-10 h-10 border-b-2 border-l-2 border-cyber-pink/30 rounded-bl-xl"></div>
            <div className="absolute bottom-4 right-4 w-10 h-10 border-b-2 border-r-2 border-cyber-pink/30 rounded-br-xl"></div>
            
            <h3 className={`text-2xl font-bold text-white mb-4 ${language === 'ar' ? 'arabic-heading' : ''}`}>{t('readyToExplore')}</h3>
            <p className={`text-gray-300 mb-8 max-w-2xl mx-auto leading-relaxed ${language === 'ar' ? 'arabic-text' : ''}`}>
              {t('exploreText')}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/portfolio"
                className={`group relative bg-gradient-to-l from-cyber-blue to-cyber-purple text-white px-8 py-3.5 rounded-full font-semibold transition-all duration-300 overflow-hidden ${language === 'ar' ? 'arabic-text' : ''}`}
              >
                <span className="relative z-10">{t('viewPortfolio')}</span>
                <div className="absolute inset-0 bg-gradient-to-l from-cyber-purple to-cyber-blue opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </Link>
              <Link
                href="/marketplace"
                className={`border-2 border-white/20 text-white px-8 py-3.5 rounded-full font-semibold hover:bg-white/5 hover:border-cyber-pink/50 transition-all duration-300 backdrop-blur-sm ${language === 'ar' ? 'arabic-text' : ''}`}
              >
                {t('visitStore')}
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

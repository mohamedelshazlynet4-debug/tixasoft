'use client'

import { motion } from 'framer-motion'
import { TrendingUp } from 'lucide-react'
import { useLanguage } from '@/contexts/LanguageContext'

export default function Stats() {
  const { t, language } = useLanguage()
  
  const stats = [
    { value: '5M+', labelKey: 'activeUsers' },
    { value: '150+', labelKey: 'countries' },
    { value: '10M+', labelKey: 'dailyMessages' },
    { value: '98%', labelKey: 'userSatisfaction' },
  ]

  return (
    <section id="stats" className="py-20 px-8 relative overflow-hidden">
      <div className="container mx-auto max-w-7xl relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <motion.span
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/5 border border-white/10 text-sm text-gray-300 backdrop-blur-sm mb-6 ${language === 'ar' ? 'arabic-text' : ''}`}
          >
            <TrendingUp className="text-social-warm" size={16} />
            {t('ourAchievements')}
          </motion.span>
          
          <h2 className={`text-4xl md:text-5xl font-bold text-white mb-6 ${language === 'ar' ? 'arabic-heading' : ''}`}>
            {t('statsTitle')}
          </h2>
          <p className={`text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed ${language === 'ar' ? 'arabic-text' : ''}`}>
            {t('statsSubtitle')}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              className="glass-card p-5 text-center"
            >
              <div className="text-3xl font-bold text-white mb-1">{stat.value}</div>
              <div className={`text-gray-400 text-sm ${language === 'ar' ? 'arabic-text' : ''}`}>{t(stat.labelKey)}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

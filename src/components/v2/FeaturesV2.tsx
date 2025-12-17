'use client'

import { motion } from 'framer-motion'
import { Globe, Users, MessageCircle, Smartphone, Sparkles } from 'lucide-react'

const features = [
  {
    icon: Globe,
    title: 'تواصل عالمي',
    description: 'تواصل مع أشخاص من 150+ دولة حول العالم',
    gradient: 'from-cyber-pink to-social-warm',
    iconBg: 'from-cyber-pink/30 to-social-warm/20',
    iconBorder: 'border-cyber-pink/20',
    iconColor: 'text-cyber-pink',
    dotColor: 'bg-social-warm',
  },
  {
    icon: Users,
    title: 'مجتمعات متنوعة',
    description: 'انضم لمجتمعات عربية وأوروبية متفاعلة',
    gradient: 'from-social-warm to-cyber-purple',
    iconBg: 'from-social-warm/30 to-cyber-purple/20',
    iconBorder: 'border-social-warm/20',
    iconColor: 'text-social-warm',
    dotColor: 'bg-cyber-purple',
  },
  {
    icon: MessageCircle,
    title: 'محادثات فورية',
    description: 'دردشة صوتية ونصية بجودة عالية',
    gradient: 'from-cyber-purple to-cyber-pink',
    iconBg: 'from-cyber-purple/30 to-cyber-pink/20',
    iconBorder: 'border-cyber-purple/20',
    iconColor: 'text-cyber-purple',
    dotColor: 'bg-cyber-pink',
  },
  {
    icon: Smartphone,
    title: 'تطبيقات جاهزة',
    description: 'حلول متكاملة جاهزة للاستخدام الفوري',
    gradient: 'from-cyber-pink to-social-warm',
    iconBg: 'from-cyber-pink/30 to-social-warm/20',
    iconBorder: 'border-cyber-pink/20',
    iconColor: 'text-cyber-pink',
    dotColor: 'bg-social-warm',
  },
]

export default function FeaturesV2() {
  return (
    <section className="py-12 px-8 relative overflow-hidden">
      {/* Background decorations - Smaller */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="floating-element w-48 h-48 bg-cyber-purple/8 top-16 -left-8" style={{ animationDelay: '2s' }}></div>
        <div className="floating-element w-64 h-64 bg-social-warm/8 bottom-8 -right-16" style={{ animationDelay: '7s' }}></div>
      </div>

      {/* Content aligned with header navigation */}
      <div className="w-full max-w-[1400px] mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-10"
        >
          <div className="flex items-center justify-center gap-1.5 mb-3">
            <Sparkles className="text-cyber-pink" size={16} />
            <span className="text-cyber-pink text-xs font-medium arabic-text">مميزاتنا</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-3 arabic-heading">
            لماذا <span className="gradient-text">تيكساسوفت</span>؟
          </h2>
          <p className="text-sm text-gray-300 max-w-2xl mx-auto arabic-text">
            نقدم حلولاً تقنية متطورة تربط بين الثقافات وتسهل التواصل العالمي
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              whileHover={{ y: -3 }}
              className="group relative"
            >
              <div className="glass-card p-4 h-full relative overflow-hidden rounded-xl">
                {/* Gradient overlay on hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-400`}></div>
                
                {/* Icon - Smaller */}
                <div className={`relative w-10 h-10 rounded-xl bg-gradient-to-br ${feature.iconBg} border ${feature.iconBorder} flex items-center justify-center mb-3 group-hover:scale-105 transition-transform duration-300`}>
                  <feature.icon className={`${feature.iconColor} group-hover:scale-105 transition-transform duration-300`} size={18} />
                  
                  {/* Animated dot - Smaller */}
                  <motion.div
                    animate={{ scale: [1, 1.2, 1], opacity: [0.7, 1, 0.7] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className={`absolute -top-0.5 -right-0.5 w-2 h-2 ${feature.dotColor} rounded-full`}
                  />
                </div>

                {/* Content - Smaller text */}
                <h3 className="text-sm font-semibold text-white mb-2 arabic-heading group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-gray-200 group-hover:bg-clip-text transition-all duration-300">
                  {feature.title}
                </h3>
                <p className="text-xs text-gray-400 arabic-text leading-relaxed group-hover:text-gray-300 transition-colors duration-300">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
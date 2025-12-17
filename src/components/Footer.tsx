'use client'

import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { Mail, Phone, MapPin, Twitter, Github, Linkedin, Heart } from 'lucide-react'
import { useLanguage } from '@/contexts/LanguageContext'

export default function Footer() {
  const { t, language } = useLanguage()
  
  return (
    <footer className="relative overflow-hidden">
      {/* Wave Divider */}
      <div className="wave-divider"></div>
      
      {/* Main Footer */}
      <div className="bg-night-800/80 backdrop-blur-xl border-t border-cyber-pink/10 pt-16 pb-8">
        <div className="container mx-auto max-w-7xl px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
            {/* Company Info */}
            <div>
              <Link href="/" className={`flex items-center gap-3 text-2xl font-bold text-white mb-6 group ${language === 'ar' ? 'arabic-heading' : ''}`}>
                <span>
                  {t('heroTitle')}
                </span>
                <motion.div 
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  className="w-10 h-10 relative group-hover:drop-shadow-2xl group-hover:drop-shadow-yellow-400/60 transition-all duration-300"
                >
                  <Image
                    src="/ts-coin-logo.png"
                    alt="TS Coin Logo"
                    width={40}
                    height={40}
                    className="w-full h-full object-contain"
                  />
                </motion.div>
              </Link>
              <p className={`text-gray-400 mb-6 leading-relaxed ${language === 'ar' ? 'arabic-text' : ''}`}>
                {t('footerDescription')}
              </p>
              <div className="flex gap-3">
                <a href="#" className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-cyber-blue hover:border-cyber-blue/50 hover:bg-cyber-blue/10 transition-all duration-300">
                  <Twitter size={18} />
                </a>
                <a href="#" className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-cyber-pink hover:border-cyber-pink/50 hover:bg-cyber-pink/10 transition-all duration-300">
                  <Github size={18} />
                </a>
                <a href="#" className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-cyber-purple hover:border-cyber-purple/50 hover:bg-cyber-purple/10 transition-all duration-300">
                  <Linkedin size={18} />
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className={`text-white font-semibold mb-6 text-lg ${language === 'ar' ? 'arabic-heading' : ''}`}>{t('quickLinks')}</h3>
              <ul className="space-y-3">
                <li>
                  <Link href="/" className={`text-gray-400 hover:text-cyber-pink transition-colors flex items-center gap-2 group ${language === 'ar' ? 'arabic-text' : ''}`}>
                    <span className="w-1.5 h-1.5 rounded-full bg-cyber-pink/50 group-hover:bg-cyber-pink transition-colors"></span>
                    {t('home')}
                  </Link>
                </li>
                <li>
                  <Link href="/portfolio" className={`text-gray-400 hover:text-social-warm transition-colors flex items-center gap-2 group ${language === 'ar' ? 'arabic-text' : ''}`}>
                    <span className="w-1.5 h-1.5 rounded-full bg-social-warm/50 group-hover:bg-social-warm transition-colors"></span>
                    {t('portfolio')}
                  </Link>
                </li>
                <li>
                  <Link href="/marketplace" className={`text-gray-400 hover:text-cyber-blue transition-colors flex items-center gap-2 group ${language === 'ar' ? 'arabic-text' : ''}`}>
                    <span className="w-1.5 h-1.5 rounded-full bg-cyber-blue/50 group-hover:bg-cyber-blue transition-colors"></span>
                    {t('marketplace')}
                  </Link>
                </li>
                <li>
                  <Link href="/#about" className={`text-gray-400 hover:text-cyber-purple transition-colors flex items-center gap-2 group ${language === 'ar' ? 'arabic-text' : ''}`}>
                    <span className="w-1.5 h-1.5 rounded-full bg-cyber-purple/50 group-hover:bg-cyber-purple transition-colors"></span>
                    {t('about')}
                  </Link>
                </li>
              </ul>
            </div>

            {/* Products */}
            <div>
              <h3 className={`text-white font-semibold mb-6 text-lg ${language === 'ar' ? 'arabic-heading' : ''}`}>{t('products')}</h3>
              <ul className="space-y-3">
                <li>
                  <Link href="/marketplace" className={`text-gray-400 hover:text-cyber-pink transition-colors flex items-center gap-2 group ${language === 'ar' ? 'arabic-text' : ''}`}>
                    <span className="w-1.5 h-1.5 rounded-full bg-cyber-pink/50 group-hover:bg-cyber-pink transition-colors"></span>
                    Sophia Chat
                  </Link>
                </li>
                <li>
                  <a href="#" className={`text-gray-400 hover:text-social-warm transition-colors flex items-center gap-2 group ${language === 'ar' ? 'arabic-text' : ''}`}>
                    <span className="w-1.5 h-1.5 rounded-full bg-social-warm/50 group-hover:bg-social-warm transition-colors"></span>
                    ConnectHub
                  </a>
                </li>
                <li>
                  <a href="#" className={`text-gray-400 hover:text-cyber-blue transition-colors flex items-center gap-2 group ${language === 'ar' ? 'arabic-text' : ''}`}>
                    <span className="w-1.5 h-1.5 rounded-full bg-cyber-blue/50 group-hover:bg-cyber-blue transition-colors"></span>
                    TaskFlow Pro
                  </a>
                </li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h3 className={`text-white font-semibold mb-6 text-lg ${language === 'ar' ? 'arabic-heading' : ''}`}>{t('contact')}</h3>
              <ul className="space-y-4">
                <li className="flex items-center gap-3 text-gray-400 group">
                  <div className="w-9 h-9 rounded-lg bg-cyber-pink/10 flex items-center justify-center group-hover:bg-cyber-pink/20 transition-colors">
                    <Mail size={16} className="text-cyber-pink" />
                  </div>
                  <span className="text-sm">contact@tixasoft.com</span>
                </li>
                <li className="flex items-center gap-3 text-gray-400 group">
                  <div className="w-9 h-9 rounded-lg bg-social-warm/10 flex items-center justify-center group-hover:bg-social-warm/20 transition-colors">
                    <Phone size={16} className="text-social-warm" />
                  </div>
                  <span className="text-sm">+1 (555) 123-4567</span>
                </li>
                <li className="flex items-center gap-3 text-gray-400 group">
                  <div className="w-9 h-9 rounded-lg bg-cyber-blue/10 flex items-center justify-center group-hover:bg-cyber-blue/20 transition-colors">
                    <MapPin size={16} className="text-cyber-blue" />
                  </div>
                  <span className="text-sm">San Francisco, CA</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="border-t border-white/5 pt-8">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <p className={`text-gray-500 text-sm flex items-center gap-2 ${language === 'ar' ? 'arabic-text' : ''}`}>
                © 2024 {t('heroTitle')}. {t('madeWith')} 
                <Heart size={14} className="text-cyber-pink fill-cyber-pink" />
                {t('footerRights')}.
              </p>
              <div className="flex gap-6 text-sm">
                <a href="#" className={`text-gray-500 hover:text-cyber-pink transition-colors ${language === 'ar' ? 'arabic-text' : ''}`}>{t('privacyPolicy')}</a>
                <a href="#" className={`text-gray-500 hover:text-social-warm transition-colors ${language === 'ar' ? 'arabic-text' : ''}`}>{t('termsOfService')}</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

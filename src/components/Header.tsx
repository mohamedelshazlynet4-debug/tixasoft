'use client'

import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import Image from 'next/image'
import { Menu, X, ShoppingCart, Globe, ChevronDown } from 'lucide-react'
import { useLanguage, Language } from '@/contexts/LanguageContext'

// Sophia Chat Logo Component
const SophiaChatLogo = ({ size = 20 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Background circle */}
    <circle cx="50" cy="50" r="48" fill="url(#sophiaGradient)" />
    {/* Chat bubble shape */}
    <path d="M25 35 Q25 25 35 25 L65 25 Q75 25 75 35 L75 55 Q75 65 65 65 L45 65 L35 75 L35 65 L35 65 Q25 65 25 55 Z" fill="white" opacity="0.95"/>
    {/* S letter */}
    <path d="M42 38 Q42 35 48 35 Q54 35 54 38 Q54 42 48 44 Q42 46 42 50 Q42 54 48 54 Q54 54 54 50" 
          stroke="url(#sophiaGradient)" strokeWidth="4" strokeLinecap="round" fill="none"/>
    {/* Decorative dots */}
    <circle cx="60" cy="40" r="3" fill="#00D9A3"/>
    <circle cx="65" cy="48" r="2" fill="#00D9A3" opacity="0.7"/>
    <defs>
      <linearGradient id="sophiaGradient" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#00D9A3" />
        <stop offset="100%" stopColor="#00B386" />
      </linearGradient>
    </defs>
  </svg>
)

// TS Logo Component - Using actual coin image
const TSLogo = () => (
  <div className="w-12 h-12 relative">
    <Image
      src="/ts-coin-logo.png"
      alt="TS Coin Logo"
      width={48}
      height={48}
      className="w-full h-full object-contain"
    />
  </div>
)

interface HeaderProps {
  cartItemCount?: number
  onCartClick?: () => void
}

export default function Header({ cartItemCount = 0, onCartClick }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [showLanguageDropdown, setShowLanguageDropdown] = useState(false)
  const { language, setLanguage, t } = useLanguage()
  const dropdownRef = useRef<HTMLDivElement>(null)

  const languages: { code: Language; name: string; flag: string }[] = [
    { code: 'ar', name: t('arabic'), flag: '🇸🇦' },
    { code: 'en', name: t('english'), flag: '🇺🇸' },
    { code: 'de', name: t('german'), flag: '🇩🇪' }
  ]

  const currentLanguage = languages.find(lang => lang.code === language)

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowLanguageDropdown(false)
      }
    }

    if (showLanguageDropdown) {
      document.addEventListener('mousedown', handleClickOutside)
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [showLanguageDropdown])

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 w-full z-50 transition-all duration-500 ${
        isScrolled 
          ? 'bg-night-800/90 backdrop-blur-xl border-b border-cyber-pink/10 shadow-lg shadow-black/20' 
          : 'bg-transparent'
      }`}
    >
      <div className="container mx-auto max-w-7xl px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-reverse space-x-6 arabic-text">
            <Link href="/" className="text-white/90 hover:text-cyber-pink transition-all duration-300 relative group py-2">
              {t('home')}
              <span className="absolute bottom-0 right-0 w-0 h-0.5 bg-gradient-to-l from-cyber-pink to-social-warm transition-all duration-300 group-hover:w-full rounded-full"></span>
            </Link>
            <Link href="/portfolio" className="text-white/90 hover:text-social-warm transition-all duration-300 relative group py-2">
              {t('portfolio')}
              <span className="absolute bottom-0 right-0 w-0 h-0.5 bg-gradient-to-l from-social-warm to-cyber-blue transition-all duration-300 group-hover:w-full rounded-full"></span>
            </Link>
            <Link href="/#about" className="text-white/90 hover:text-cyber-purple transition-all duration-300 relative group py-2">
              {t('about')}
              <span className="absolute bottom-0 right-0 w-0 h-0.5 bg-gradient-to-l from-cyber-purple to-cyber-pink transition-all duration-300 group-hover:w-full rounded-full"></span>
            </Link>
            
            {onCartClick && (
              <button
                onClick={onCartClick}
                className="relative p-2.5 text-white/90 hover:text-cyber-pink transition-all duration-300 bg-white/5 rounded-xl hover:bg-white/10 border border-white/5 hover:border-cyber-pink/30"
              >
                <ShoppingCart size={20} />
                {cartItemCount > 0 && (
                  <span className="absolute -top-1.5 -left-1.5 bg-gradient-to-r from-cyber-pink to-social-warm text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-bold">
                    {cartItemCount}
                  </span>
                )}
              </button>
            )}

            {/* Sophia Chat Store Button - Prominent */}
            <Link 
              href="/marketplace" 
              className="flex items-center gap-2 px-4 py-2 bg-gradient-to-l from-[#00D9A3] to-[#00B386] text-white rounded-xl hover:shadow-lg hover:shadow-[#00D9A3]/30 transition-all duration-300 hover:scale-105 font-medium text-sm"
            >
              <SophiaChatLogo size={22} />
              {t('marketplace')}
            </Link>

            {/* Language Dropdown */}
            <div className="relative" ref={dropdownRef}>
              <motion.button
                onClick={() => setShowLanguageDropdown(!showLanguageDropdown)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-2 px-3 py-2 bg-white/5 hover:bg-white/10 text-white rounded-xl transition-all duration-300 border border-white/10 hover:border-cyber-pink/30 font-medium text-sm"
              >
                <Globe size={16} className="text-cyber-pink" />
                <span className="flex items-center gap-1">
                  {currentLanguage?.flag} {currentLanguage?.name}
                </span>
                <ChevronDown size={14} className={`transition-transform duration-200 ${showLanguageDropdown ? 'rotate-180' : ''}`} />
              </motion.button>

              {/* Language Dropdown Menu */}
              <AnimatePresence>
                {showLanguageDropdown && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95, y: -10 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: -10 }}
                    className="absolute top-full right-0 mt-2 w-48 bg-slate-900/95 backdrop-blur-xl rounded-xl border border-white/10 shadow-2xl z-50"
                  >
                    {languages.map((lang) => (
                      <button
                        key={lang.code}
                        onClick={() => {
                          setLanguage(lang.code)
                          setShowLanguageDropdown(false)
                        }}
                        className={`w-full flex items-center gap-3 px-4 py-3 text-left transition-all duration-200 first:rounded-t-xl last:rounded-b-xl ${
                          language === lang.code 
                            ? 'bg-cyber-pink/20 text-cyber-pink border-l-2 border-cyber-pink' 
                            : 'text-white/90 hover:bg-white/5 hover:text-white'
                        }`}
                      >
                        <span className="text-lg">{lang.flag}</span>
                        <span className="font-medium">{lang.name}</span>
                        {language === lang.code && (
                          <span className="ml-auto text-cyber-pink text-xs">✓</span>
                        )}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-white p-2.5 rounded-xl bg-white/5 hover:bg-white/10 transition-all duration-300 border border-white/5"
          >
            {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>

          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 text-2xl font-bold text-white arabic-heading group">
            {t('heroTitle')}
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="group-hover:drop-shadow-2xl group-hover:drop-shadow-yellow-400/60 transition-all duration-300"
            >
              <TSLogo />
            </motion.div>
          </Link>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden mt-4 pb-4 border-t border-white/5"
          >
            <div className="flex flex-col space-y-2 pt-4 arabic-text">
              <Link 
                href="/" 
                onClick={() => setIsMenuOpen(false)}
                className="text-white/90 hover:text-cyber-pink transition-colors p-3 rounded-xl hover:bg-white/5 flex items-center gap-2"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-cyber-pink"></span>
                {t('home')}
              </Link>
              <Link 
                href="/portfolio" 
                onClick={() => setIsMenuOpen(false)}
                className="text-white/90 hover:text-social-warm transition-colors p-3 rounded-xl hover:bg-white/5 flex items-center gap-2"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-social-warm"></span>
                {t('portfolio')}
              </Link>
              <Link 
                href="/#about" 
                onClick={() => setIsMenuOpen(false)}
                className="text-white/90 hover:text-cyber-purple transition-colors p-3 rounded-xl hover:bg-white/5 flex items-center gap-2"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-cyber-purple"></span>
                {t('about')}
              </Link>
              {/* Sophia Chat Store - Prominent Mobile Button */}
              <Link 
                href="/marketplace" 
                onClick={() => setIsMenuOpen(false)}
                className="flex items-center justify-center gap-2 p-3 mt-2 bg-gradient-to-l from-[#00D9A3] to-[#00B386] text-white rounded-xl font-medium"
              >
                <SophiaChatLogo size={22} />
                {t('marketplace')}
              </Link>

              {/* Language Selection - Mobile */}
              <div className="mt-2 space-y-1">
                <div className="text-xs text-slate-400 px-3 py-1">{t('chooseLanguage') || 'Choose Language'}</div>
                {languages.map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => {
                      setLanguage(lang.code)
                      setIsMenuOpen(false)
                    }}
                    className={`w-full flex items-center gap-3 p-3 rounded-xl transition-all duration-300 ${
                      language === lang.code 
                        ? 'bg-cyber-pink/20 text-cyber-pink border border-cyber-pink/30' 
                        : 'bg-white/5 hover:bg-white/10 text-white border border-white/10'
                    }`}
                  >
                    <span className="text-lg">{lang.flag}</span>
                    <span>{lang.name}</span>
                    {language === lang.code && (
                      <span className="ml-auto text-cyber-pink">✓</span>
                    )}
                  </button>
                ))}
              </div>
            </div>
          </motion.nav>
        )}
      </div>
    </motion.header>
  )
}

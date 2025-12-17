'use client'

import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import { Star, Download, ArrowLeft, Sparkles, Heart, Users, Smartphone, ChevronLeft, ChevronRight, ExternalLink, ShoppingCart, X } from 'lucide-react'
import { useLanguage } from '@/contexts/LanguageContext'

const apps = [
  {
    id: 1,
    slug: 'sofia-chat',
    name: 'صوفيا شات',
    nameEn: 'Sofia Chat',
    description: 'تطبيق محادثة صوتية متميز بجودة صوت فائقة الوضوح وميزات اجتماعية',
    category: 'التواصل',
    rating: 4.8,
    downloads: '50K+',
    image: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=400&h=300&fit=crop',
    status: 'متاح',
    gradient: 'from-cyber-pink to-social-warm',
    icon: Heart
  },
  {
    id: 2,
    slug: 'connect-hub',
    name: 'كونكت هاب',
    nameEn: 'ConnectHub',
    description: 'منصة شبكات اجتماعية مصممة للاتصالات المهنية والشخصية',
    category: 'اجتماعي',
    rating: 4.6,
    downloads: '25K+',
    image: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=400&h=300&fit=crop',
    status: 'متاح',
    gradient: 'from-social-warm to-cyber-purple',
    icon: Users
  },
  {
    id: 3,
    slug: 'taskflow-pro',
    name: 'تاسك فلو برو',
    nameEn: 'TaskFlow Pro',
    description: 'أداة إدارة مشاريع متقدمة مع ميزات التعاون الجماعي',
    category: 'الإنتاجية',
    rating: 4.9,
    downloads: '15K+',
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=400&h=300&fit=crop',
    status: 'قريباً',
    gradient: 'from-cyber-blue to-cyber-purple',
    icon: Smartphone
  },
  {
    id: 4,
    slug: 'sofia-chat',
    name: 'ميديا بلس',
    nameEn: 'Media Plus',
    description: 'تطبيق مشاركة الوسائط المتعددة مع ميزات التحرير المتقدمة',
    category: 'الوسائط',
    rating: 4.7,
    downloads: '30K+',
    image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=400&h=300&fit=crop',
    status: 'متاح',
    gradient: 'from-cyber-purple to-cyber-pink',
    icon: Heart
  },
  {
    id: 5,
    slug: 'connect-hub',
    name: 'سمارت لايف',
    nameEn: 'Smart Life',
    description: 'تطبيق إدارة الحياة اليومية والمهام الشخصية بذكاء',
    category: 'نمط الحياة',
    rating: 4.5,
    downloads: '20K+',
    image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=400&h=300&fit=crop',
    status: 'متاح',
    gradient: 'from-cyber-blue to-social-warm',
    icon: Smartphone
  },
  {
    id: 6,
    slug: 'taskflow-pro',
    name: 'تيم ورك',
    nameEn: 'TeamWork',
    description: 'منصة تعاون الفرق مع أدوات التواصل والإدارة المتكاملة',
    category: 'الأعمال',
    rating: 4.8,
    downloads: '35K+',
    image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=400&h=300&fit=crop',
    status: 'متاح',
    gradient: 'from-social-warm to-cyber-blue',
    icon: Users
  }
]

function SummaryCard({ app, index }: { app: typeof apps[0]; index: number }) {
  const { t, language } = useLanguage()
  const [isHovered, setIsHovered] = useState(false)
  const [showDownloadPopup, setShowDownloadPopup] = useState(false)
  const popupRef = useRef<HTMLDivElement>(null)
  const IconComponent = app.icon

  // Close popup when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (popupRef.current && !popupRef.current.contains(event.target as Node)) {
        setShowDownloadPopup(false)
      }
    }

    if (showDownloadPopup) {
      document.addEventListener('mousedown', handleClickOutside)
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [showDownloadPopup])

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.15 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      whileHover={{ y: -8, scale: 1.02 }}
      className="overflow-hidden group relative rounded-2xl border border-white/10 h-[480px] flex flex-col"
    >
      {/* Image Section - Fixed Height */}
      <div className="relative h-44 overflow-hidden flex-shrink-0">
        <img
          src={app.image}
          alt={app.name}
          className="w-full h-full object-cover"
        />

        {/* Status Badge */}
        <div className="absolute top-4 left-4 z-10">
          <span className={`px-3 py-1.5 rounded-full text-xs font-medium ${language === 'ar' ? 'arabic-text' : ''} ${
            app.status === 'متاح' 
              ? 'bg-emerald-900 text-cyber-green border border-cyber-green/50'
              : 'bg-orange-900 text-social-warm border border-social-warm/50'
          }`}>
            {app.status === 'متاح' ? t('available') : t('comingSoon')}
          </span>
        </div>
        
        {/* Category Badge */}
        <div className="absolute top-4 right-4 z-10">
          <span className={`px-3 py-1.5 bg-slate-900 text-white text-xs rounded-full border border-white/20 ${language === 'ar' ? 'arabic-text' : ''}`}>
            {app.category}
          </span>
        </div>

        {/* Icon Badge */}
        <div className="absolute bottom-4 right-4 z-10">
          <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${app.gradient} flex items-center justify-center shadow-lg border border-white/20`}>
            <IconComponent size={22} className="text-white" />
          </div>
        </div>
      </div>

      {/* Content Section - 30% Transparent Background */}
      <div className="p-5 flex-1 flex flex-col bg-[#0a1628]/70">
        <h3 className={`text-lg font-bold text-white mb-2 group-hover:text-cyber-pink transition-colors line-clamp-1 ${language === 'ar' ? 'arabic-heading' : ''}`}>{language === 'ar' ? app.name : app.nameEn}</h3>
        <p className={`text-gray-400 text-sm mb-3 line-clamp-2 leading-relaxed ${language === 'ar' ? 'arabic-text' : ''}`}>{app.description}</p>

        <div className="flex items-center gap-4 mb-4">
          <div className="flex items-center gap-1.5">
            <Star className="text-social-warm fill-social-warm" size={16} />
            <span className="text-white font-medium">{app.rating}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Download className="text-gray-400" size={16} />
            <span className="text-gray-400 text-sm">{app.downloads}</span>
          </div>
        </div>

        {/* 3 Buttons */}
        <div className="flex flex-col gap-2 mt-auto relative">
          {/* تحميل التطبيق */}
          <button
            onClick={() => app.status === 'متاح' && setShowDownloadPopup(true)}
            className={`w-full py-2.5 px-4 rounded-xl font-medium transition-all duration-300 text-center flex items-center justify-center gap-2 text-sm ${language === 'ar' ? 'arabic-text' : ''} ${
              app.status === 'متاح'
                ? 'bg-gradient-to-l from-cyber-pink to-social-warm text-white hover:shadow-lg hover:shadow-cyber-pink/30'
                : 'bg-white/10 text-gray-400 cursor-not-allowed'
            }`}
            disabled={app.status !== 'متاح'}
          >
            <Download size={16} />
            {app.status === 'متاح' ? t('downloadApp') : t('comingSoon')}
          </button>

          {/* Download Popup */}
          <AnimatePresence>
            {showDownloadPopup && (
              <motion.div
                ref={popupRef}
                initial={{ opacity: 0, scale: 0.9, y: -10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: -10 }}
                className="absolute bottom-full left-0 right-0 mb-2 p-4 bg-[#0d1f35] rounded-xl border border-cyber-pink/30 z-50 shadow-xl"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className={`text-white font-medium text-sm ${language === 'ar' ? 'arabic-text' : ''}`}>{t('chooseOS')}</span>
                  <button
                    onClick={() => setShowDownloadPopup(false)}
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    <X size={18} />
                  </button>
                </div>
                <div className="flex gap-3">
                  {/* iOS Button - Dark Gray */}
                  <a
                    href="#"
                    className="flex-1 py-3 px-4 rounded-xl font-medium transition-all duration-300 bg-[#374151] hover:bg-[#4b5563] text-white flex items-center justify-center gap-2 text-sm"
                  >
                    iOS
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
                    </svg>
                  </a>
                  {/* Android Button - Green */}
                  <a
                    href="#"
                    className="flex-1 py-3 px-4 rounded-xl font-medium transition-all duration-300 bg-[#22c55e] hover:bg-[#16a34a] text-white flex items-center justify-center gap-2 text-sm"
                  >
                    Android
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M17.523 15.341c-.5 0-.961-.169-1.381-.507-.42-.338-.63-.761-.63-1.269 0-.508.21-.931.63-1.269.42-.338.881-.507 1.381-.507.5 0 .961.169 1.381.507.42.338.63.761.63 1.269 0 .508-.21.931-.63 1.269-.42.338-.881.507-1.381.507zm-11.046 0c-.5 0-.961-.169-1.381-.507-.42-.338-.63-.761-.63-1.269 0-.508.21-.931.63-1.269.42-.338.881-.507 1.381-.507.5 0 .961.169 1.381.507.42.338.63.761.63 1.269 0 .508-.21.931-.63 1.269-.42.338-.881.507-1.381.507zM18.008 8.2l1.6-2.769c.089-.154.037-.35-.117-.439-.154-.089-.35-.037-.439.117l-1.62 2.803C15.96 7.33 14.32 7 12.5 7c-1.82 0-3.46.33-4.932.912L5.948 5.109c-.089-.154-.285-.206-.439-.117-.154.089-.206.285-.117.439l1.6 2.769C4.03 9.684 2 12.238 2 15.25h21c0-3.012-2.03-5.566-4.992-7.05z"/>
                    </svg>
                  </a>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="flex gap-2">
            {/* شراء التطبيق */}
            <button
              className={`flex-1 py-2.5 px-3 rounded-xl font-medium transition-all duration-300 text-center flex items-center justify-center gap-1.5 text-sm ${language === 'ar' ? 'arabic-text' : ''} ${
                app.status === 'متاح'
                  ? 'bg-cyber-pink/20 text-cyber-pink border border-cyber-pink/40 hover:bg-cyber-pink/30 hover:border-cyber-pink'
                  : 'bg-white/5 border border-white/10 text-gray-500 cursor-not-allowed'
              }`}
              disabled={app.status !== 'متاح'}
            >
              <ShoppingCart size={14} />
              {t('buyApp')}
            </button>
            
            {/* عرض التفاصيل */}
            <Link
              href={`/portfolio/${app.slug}`}
              className={`flex-1 py-2.5 px-3 rounded-xl font-medium transition-all duration-300 text-center border border-social-warm/50 text-social-warm hover:bg-social-warm/10 hover:border-social-warm flex items-center justify-center gap-1.5 text-sm ${language === 'ar' ? 'arabic-text' : ''}`}
            >
              <ExternalLink size={14} />
              {t('viewDetails')}
            </Link>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default function Portfolio() {
  const { t, language } = useLanguage()
  const scrollContainerRef = useRef<HTMLDivElement>(null)
  // Card width (380px) + gap (24px) = 404px per scroll
  const cardWidth = 404

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const newScrollLeft = direction === 'left' 
        ? scrollContainerRef.current.scrollLeft + cardWidth
        : scrollContainerRef.current.scrollLeft - cardWidth
      scrollContainerRef.current.scrollTo({ left: newScrollLeft, behavior: 'smooth' })
    }
  }

  return (
    <section id="portfolio" className="py-20 relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="floating-element w-64 h-64 bg-cyber-pink/10 top-10 right-10" style={{ animationDelay: '2s' }}></div>
        <div className="floating-element w-48 h-48 bg-social-warm/10 bottom-20 left-20" style={{ animationDelay: '7s' }}></div>
      </div>

      <div className="relative z-10">
        <div className="container mx-auto max-w-7xl px-8">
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
              {t('ourApps')}
            </motion.span>
            
            <h2 className={`text-4xl md:text-5xl font-bold text-white mb-6 ${language === 'ar' ? 'arabic-heading' : ''}`}>
              {language === 'ar' ? 'معرض' : language === 'de' ? 'Unser' : 'Our'} <span className="gradient-text glow-text">{language === 'ar' ? 'أعمالنا' : 'Portfolio'}</span>
            </h2>
            <p className={`text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed ${language === 'ar' ? 'arabic-text' : ''}`}>
              {t('portfolioSubtitle')}
            </p>
          </motion.div>
        </div>

        {/* Scroll Container with Arrows */}
        <div className="relative mb-12">
          {/* Left Arrow - Closer to cards */}
          <button
            onClick={() => scroll('left')}
            className="absolute left-[calc(50%-620px)] top-1/2 -translate-y-1/2 z-30 w-12 h-12 rounded-full bg-[#0d1f35] border border-cyber-pink/30 flex items-center justify-center text-white hover:bg-cyber-pink/20 hover:border-cyber-pink transition-all shadow-lg"
          >
            <ChevronLeft size={24} />
          </button>

          {/* Right Arrow - Closer to cards */}
          <button
            onClick={() => scroll('right')}
            className="absolute right-[calc(50%-620px)] top-1/2 -translate-y-1/2 z-30 w-12 h-12 rounded-full bg-[#0d1f35] border border-cyber-pink/30 flex items-center justify-center text-white hover:bg-cyber-pink/20 hover:border-cyber-pink transition-all shadow-lg"
          >
            <ChevronRight size={24} />
          </button>

          {/* Scrollable Cards Container - larger cards with fade effect on edges */}
          <div
            ref={scrollContainerRef}
            className="flex gap-6 overflow-x-auto scrollbar-hide py-4 scroll-smooth portfolio-scroll-container"
            style={{ 
              scrollbarWidth: 'none', 
              msOverflowStyle: 'none',
              paddingLeft: 'calc(50% - 600px)',
              paddingRight: 'calc(50% - 600px)'
            }}
          >
            {apps.map((app, index) => (
              <div key={app.id} className="flex-shrink-0 w-[380px]">
                <SummaryCard app={app} index={index} />
              </div>
            ))}
          </div>
        </div>

        <div className="container mx-auto max-w-7xl px-8">

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <Link
              href="/portfolio"
              className={`group inline-flex items-center gap-3 bg-gradient-to-l from-cyber-blue to-cyber-purple text-white py-4 px-10 rounded-full font-semibold transition-all duration-300 relative overflow-hidden hover:shadow-lg hover:shadow-cyber-blue/25 ${language === 'ar' ? 'arabic-text' : ''}`}
            >
              <span className="relative z-10">{t('viewAllApps')}</span>
              <ArrowLeft className="relative z-10 transition-transform group-hover:-translate-x-1" size={20} />
              <div className="absolute inset-0 bg-gradient-to-l from-cyber-purple to-cyber-blue opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

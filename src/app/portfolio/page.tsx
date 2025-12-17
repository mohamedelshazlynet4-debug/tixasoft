'use client'

import { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { Star, Download, ExternalLink, Sparkles, Heart, Users, Smartphone, ArrowLeft, X } from 'lucide-react'
import { AnimatePresence } from 'framer-motion'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

const apps = [
  {
    id: 1,
    slug: 'sofia-chat',
    name: 'صوفيا شات',
    nameEn: 'Sofia Chat',
    description: 'تطبيق محادثة صوتية متميز بجودة صوت فائقة الوضوح وميزات اجتماعية',
    fullDescription: 'تطبيق محادثة صوتية متميز يوفر جودة صوت فائقة الوضوح مع مجموعة واسعة من الميزات الاجتماعية. يتضمن غرف صوتية جماعية، قوالب متميزة، وتجربة مستخدم سلسة.',
    category: 'التواصل',
    rating: 4.8,
    downloads: '50K+',
    images: [
      'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=400&h=300&fit=crop',
      'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=300&fit=crop',
      'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=400&h=300&fit=crop',
      'https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?w=400&h=300&fit=crop',
    ],
    features: ['المحادثة الصوتية', 'الغرف الجماعية', 'الميزات الاجتماعية', 'القوالب المتميزة'],
    price: 'مجاني مع مميزات مدفوعة',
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
    fullDescription: 'منصة شبكات اجتماعية متكاملة تجمع بين الاتصالات المهنية والشخصية. توفر أدوات للتواصل، إدارة الأحداث، وبطاقات العمل الرقمية.',
    category: 'اجتماعي',
    rating: 4.6,
    downloads: '25K+',
    images: [
      'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=400&h=300&fit=crop',
      'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=400&h=300&fit=crop',
      'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=400&h=300&fit=crop',
      'https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=300&fit=crop',
    ],
    features: ['الشبكات', 'المراسلة', 'الأحداث', 'بطاقات العمل'],
    price: '$299',
    status: 'متاح',
    gradient: 'from-cyber-pink to-cyber-purple',
    icon: Users
  },
  {
    id: 3,
    slug: 'taskflow-pro',
    name: 'تاسك فلو برو',
    nameEn: 'TaskFlow Pro',
    description: 'أداة إدارة مشاريع متقدمة مع ميزات التعاون الجماعي',
    fullDescription: 'أداة إدارة مشاريع احترافية توفر ميزات متقدمة للتعاون الجماعي، تتبع المهام، والتحليلات المفصلة. مثالية للفرق من جميع الأحجام.',
    category: 'الإنتاجية',
    rating: 4.9,
    downloads: '15K+',
    images: [
      'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=400&h=300&fit=crop',
      'https://images.unsplash.com/photo-1507925921958-8a62f3d1a50d?w=400&h=300&fit=crop',
      'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=400&h=300&fit=crop',
      'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=400&h=300&fit=crop',
    ],
    features: ['إدارة المشاريع', 'التعاون الجماعي', 'التحليلات', 'التكاملات'],
    price: '$499',
    status: 'قريباً',
    gradient: 'from-cyber-blue to-cyber-purple',
    icon: Smartphone
  }
]

function PortfolioCard({ app, index }: { app: typeof apps[0]; index: number }) {
  const [isHovered, setIsHovered] = useState(false)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [showDownloadPopup, setShowDownloadPopup] = useState(false)
  const intervalRef = useRef<NodeJS.Timeout | null>(null)
  const popupRef = useRef<HTMLDivElement>(null)
  const IconComponent = app.icon

  useEffect(() => {
    if (isHovered) {
      intervalRef.current = setInterval(() => {
        setCurrentImageIndex((prev) => (prev + 1) % app.images.length)
      }, 1200)
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
      setCurrentImageIndex(0)
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
    }
  }, [isHovered, app.images.length])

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
      whileHover={{ y: -8 }}
      className="glass-card-strong overflow-hidden group flex flex-col h-full relative"
    >
      {/* Top Gradient Line */}
      <div className={`absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r ${app.gradient} opacity-70 z-10`}></div>
      
      {/* Image Slideshow */}
      <div className="relative h-60 flex-shrink-0 overflow-hidden">
        {app.images.map((image, imgIndex) => (
          <img
            key={imgIndex}
            src={image}
            alt={`${app.name} - ${imgIndex + 1}`}
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${
              imgIndex === currentImageIndex 
                ? 'opacity-100' 
                : 'opacity-0'
            }`}
          />
        ))}
        
        {/* Image Indicators */}
        {isHovered && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-10"
          >
            {app.images.map((_, imgIndex) => (
              <div
                key={imgIndex}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  imgIndex === currentImageIndex 
                    ? 'bg-white w-6' 
                    : 'bg-white/40 w-1.5'
                }`}
              />
            ))}
          </motion.div>
        )}

        {/* Status Badge */}
        <div className="absolute top-4 left-4 z-10">
          <span className={`px-3 py-1.5 rounded-full text-xs font-medium arabic-text backdrop-blur-md ${
            app.status === 'متاح' 
              ? 'bg-cyber-green/20 text-cyber-green border border-cyber-green/30'
              : 'bg-social-warm/20 text-social-warm border border-social-warm/30'
          }`}>
            {app.status}
          </span>
        </div>
        
        {/* Category Badge */}
        <div className="absolute top-4 right-4 z-10">
          <span className="px-3 py-1.5 bg-black/40 text-white text-xs rounded-full arabic-text backdrop-blur-md border border-white/10">
            {app.category}
          </span>
        </div>

        {/* Icon */}
        <div className="absolute bottom-4 right-4 z-10">
          <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${app.gradient} flex items-center justify-center shadow-lg border border-white/20`}>
            <IconComponent size={22} className="text-white" />
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col flex-grow">
        <div className="mb-3">
          <h3 className="text-xl font-bold text-white arabic-heading">{app.name}</h3>
        </div>

        <p className="text-gray-400 mb-4 arabic-text leading-relaxed text-sm">{app.fullDescription}</p>

        <div className="flex items-center gap-4 mb-5">
          <div className="flex items-center gap-1.5">
            <Star className="text-cyber-blue fill-cyber-blue" size={16} />
            <span className="text-white font-medium">{app.rating}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Download className="text-gray-400" size={16} />
            <span className="text-gray-400">{app.downloads}</span>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 mb-6">
          {app.features.map((feature, idx) => (
            <span
              key={idx}
              className={`px-3 py-1.5 rounded-full text-xs border arabic-text transition-colors ${
                isHovered 
                  ? 'bg-cyber-pink/10 text-cyber-pink border-cyber-pink/30' 
                  : 'bg-white/5 text-gray-300 border-white/10'
              }`}
            >
              {feature}
            </span>
          ))}
        </div>

        <div className="flex flex-col gap-3 mt-auto relative">
          {/* Primary Button - تحميل التطبيق */}
          <button
            onClick={() => app.status === 'متاح' && setShowDownloadPopup(true)}
            className={`w-full py-3 px-4 rounded-xl font-medium transition-all duration-300 text-center arabic-text flex items-center justify-center gap-2 ${
              app.status === 'متاح'
                ? 'bg-gradient-to-l from-cyber-pink to-social-warm text-white hover:shadow-lg hover:shadow-cyber-pink/30'
                : 'bg-white/10 text-gray-400 cursor-not-allowed'
            }`}
            disabled={app.status !== 'متاح'}
          >
            <Download size={18} />
            {app.status === 'متاح' ? 'تحميل التطبيق' : 'قريباً'}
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
                  <span className="text-white font-medium arabic-text">اختر نظام التشغيل</span>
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
                    className="flex-1 py-3 px-4 rounded-xl font-medium transition-all duration-300 bg-[#374151] hover:bg-[#4b5563] text-white flex items-center justify-center gap-2"
                  >
                    iOS
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
                    </svg>
                  </a>
                  {/* Android Button - Green */}
                  <a
                    href="#"
                    className="flex-1 py-3 px-4 rounded-xl font-medium transition-all duration-300 bg-[#22c55e] hover:bg-[#16a34a] text-white flex items-center justify-center gap-2"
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
          
          <div className="flex gap-3">
            {/* Secondary Button - شراء التطبيق */}
            <button
              className={`flex-1 py-3 px-4 rounded-xl font-medium transition-all duration-300 text-center arabic-text ${
                app.status === 'متاح'
                  ? 'bg-cyber-pink/20 text-cyber-pink border border-cyber-pink/40 hover:bg-cyber-pink/30 hover:border-cyber-pink hover:shadow-md hover:shadow-cyber-pink/20'
                  : 'bg-white/5 border border-white/10 text-gray-500 cursor-not-allowed'
              }`}
              disabled={app.status !== 'متاح'}
            >
              شراء التطبيق
            </button>
            
            {/* Third Button - عرض التفاصيل */}
            <Link
              href={`/portfolio/${app.slug}`}
              className="flex-1 py-3 px-4 rounded-xl font-medium transition-all duration-300 text-center arabic-text border border-social-warm/50 text-social-warm hover:bg-social-warm/10 hover:border-social-warm flex items-center justify-center gap-2"
            >
              <ExternalLink size={16} />
              عرض التفاصيل
            </Link>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default function PortfolioPage() {
  return (
    <main className="min-h-screen relative">
      {/* Night Sky Background */}
      <div className="night-sky"></div>
      <div className="milky-way"></div>
      <div className="nebula"></div>

      <div className="relative z-10">
        <Header />
        
        <section className="pt-36 pb-20 px-8">
          <div className="container mx-auto max-w-7xl">
            {/* Hero Section */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center mb-16"
            >
              <motion.span
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.1 }}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/5 border border-white/10 text-sm text-gray-300 arabic-text backdrop-blur-sm mb-6"
              >
                <Sparkles className="text-cyber-pink" size={16} />
                اكتشف تطبيقاتنا
              </motion.span>
              
              <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 arabic-heading">
                معرض <span className="gradient-text glow-text">أعمالنا</span>
              </h1>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto arabic-text leading-relaxed">
                اكتشف مجموعة تطبيقاتنا الجاهزة، كل منها مصمم بعناية مع التركيز على الابتكار وتجربة المستخدم
              </p>
            </motion.div>

            {/* Apps Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {apps.map((app, index) => (
                <PortfolioCard key={app.id} app={app} index={index} />
              ))}
            </div>

            {/* Back to Home */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mt-16"
            >
              <Link
                href="/"
                className="inline-flex items-center gap-2 text-gray-400 hover:text-cyber-pink transition-colors arabic-text"
              >
                <ArrowLeft size={18} />
                العودة للرئيسية
              </Link>
            </motion.div>
          </div>
        </section>

        <Footer />
      </div>
    </main>
  )
}

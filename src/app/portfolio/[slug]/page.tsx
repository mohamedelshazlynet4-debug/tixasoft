'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { useParams } from 'next/navigation'
import { 
  Star, Download, ExternalLink, ArrowLeft, ArrowRight, 
  Heart, Users, Smartphone, Check, Shield, Zap, Globe,
  MessageCircle, Video, Mic, Gift, Crown, Sparkles, X
} from 'lucide-react'
import { AnimatePresence } from 'framer-motion'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

const apps = [
  {
    id: 1,
    slug: 'sofia-chat',
    name: 'صوفيا شات',
    nameEn: 'Sofia Chat',
    tagline: 'تواصل بلا حدود',
    description: 'تطبيق محادثة صوتية متميز بجودة صوت فائقة الوضوح وميزات اجتماعية',
    fullDescription: 'تطبيق صوفيا شات هو منصة تواصل اجتماعي متكاملة تجمع بين المحادثات الصوتية عالية الجودة والميزات الاجتماعية المتقدمة. يوفر التطبيق تجربة فريدة للمستخدمين العرب والأوروبيين للتواصل والتفاعل.',
    category: 'التواصل',
    rating: 4.8,
    reviews: 12500,
    downloads: '50K+',
    version: '3.2.1',
    size: '45 MB',
    lastUpdate: '2024-01-15',
    developer: 'تيكساسوفت',
    images: [
      'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?w=800&h=600&fit=crop',
    ],
    features: [
      { icon: Mic, title: 'محادثات صوتية HD', desc: 'جودة صوت فائقة الوضوح' },
      { icon: Video, title: 'مكالمات فيديو', desc: 'تواصل وجهاً لوجه' },
      { icon: MessageCircle, title: 'غرف جماعية', desc: 'انضم لآلاف الغرف' },
      { icon: Gift, title: 'هدايا افتراضية', desc: 'أرسل هدايا لأصدقائك' },
      { icon: Crown, title: 'VIP مميزات', desc: 'امتيازات حصرية' },
      { icon: Shield, title: 'خصوصية تامة', desc: 'حماية بياناتك' },
    ],
    highlights: ['المحادثة الصوتية', 'الغرف الجماعية', 'الميزات الاجتماعية', 'القوالب المتميزة', 'الهدايا', 'VIP'],
    price: 'مجاني',
    hasInAppPurchases: true,
    status: 'متاح',
    gradient: 'from-cyber-pink to-social-warm',
    icon: Heart,
    platforms: ['Android', 'iOS'],
    languages: ['العربية', 'English', 'Türkçe', 'Deutsch'],
    requirements: 'Android 6.0+ / iOS 13.0+',
    storeLinks: { android: '#', ios: '#' }
  },
  {
    id: 2,
    slug: 'connect-hub',
    name: 'كونكت هاب',
    nameEn: 'ConnectHub',
    tagline: 'شبكتك المهنية',
    description: 'منصة شبكات اجتماعية مصممة للاتصالات المهنية والشخصية',
    fullDescription: 'كونكت هاب هي منصة شبكات اجتماعية متكاملة تجمع بين الاتصالات المهنية والشخصية. توفر أدوات متقدمة للتواصل، إدارة الأحداث، وبطاقات العمل الرقمية.',
    category: 'اجتماعي',
    rating: 4.6,
    reviews: 8200,
    downloads: '25K+',
    version: '2.1.0',
    size: '38 MB',
    lastUpdate: '2024-01-10',
    developer: 'تيكساسوفت',
    images: [
      'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=600&fit=crop',
    ],
    features: [
      { icon: Users, title: 'شبكات مهنية', desc: 'تواصل مع المحترفين' },
      { icon: MessageCircle, title: 'مراسلة فورية', desc: 'تواصل سريع وآمن' },
      { icon: Globe, title: 'أحداث عالمية', desc: 'اكتشف الفعاليات' },
      { icon: Zap, title: 'بطاقات رقمية', desc: 'شارك معلوماتك بسهولة' },
      { icon: Shield, title: 'تحقق الهوية', desc: 'حسابات موثقة' },
      { icon: Star, title: 'توصيات ذكية', desc: 'اقتراحات مخصصة' },
    ],
    highlights: ['الشبكات', 'المراسلة', 'الأحداث', 'بطاقات العمل', 'التحقق', 'التوصيات'],
    price: '$299',
    hasInAppPurchases: false,
    status: 'متاح',
    gradient: 'from-cyber-pink to-cyber-purple',
    icon: Users,
    platforms: ['Android', 'iOS', 'Web'],
    languages: ['العربية', 'English', 'Français'],
    requirements: 'Android 7.0+ / iOS 14.0+',
    storeLinks: { android: '#', ios: '#' }
  },
  {
    id: 3,
    slug: 'taskflow-pro',
    name: 'تاسك فلو برو',
    nameEn: 'TaskFlow Pro',
    tagline: 'إنتاجية بلا حدود',
    description: 'أداة إدارة مشاريع متقدمة مع ميزات التعاون الجماعي',
    fullDescription: 'تاسك فلو برو هي أداة إدارة مشاريع احترافية توفر ميزات متقدمة للتعاون الجماعي، تتبع المهام، والتحليلات المفصلة. مثالية للفرق من جميع الأحجام.',
    category: 'الإنتاجية',
    rating: 4.9,
    reviews: 5600,
    downloads: '15K+',
    version: '1.5.0',
    size: '52 MB',
    lastUpdate: '2024-01-20',
    developer: 'تيكساسوفت',
    images: [
      'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1507925921958-8a62f3d1a50d?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=800&h=600&fit=crop',
    ],
    features: [
      { icon: Zap, title: 'إدارة المهام', desc: 'تنظيم ذكي للمهام' },
      { icon: Users, title: 'تعاون جماعي', desc: 'اعمل مع فريقك' },
      { icon: Globe, title: 'تكاملات', desc: 'ربط مع أدواتك' },
      { icon: Star, title: 'تحليلات', desc: 'تقارير مفصلة' },
      { icon: Shield, title: 'أمان متقدم', desc: 'حماية بياناتك' },
      { icon: MessageCircle, title: 'تعليقات', desc: 'تواصل داخل المهام' },
    ],
    highlights: ['إدارة المشاريع', 'التعاون الجماعي', 'التحليلات', 'التكاملات', 'الأمان', 'التقارير'],
    price: '$499',
    hasInAppPurchases: false,
    status: 'قريباً',
    gradient: 'from-cyber-blue to-cyber-purple',
    icon: Smartphone,
    platforms: ['Android', 'iOS', 'Web', 'Desktop'],
    languages: ['العربية', 'English'],
    requirements: 'Android 8.0+ / iOS 15.0+',
    storeLinks: { android: '#', ios: '#' }
  }
]

export default function AppDetailPage() {
  const params = useParams()
  const [currentImage, setCurrentImage] = useState(0)
  const [app, setApp] = useState<typeof apps[0] | null>(null)
  const [showDownloadPopup, setShowDownloadPopup] = useState(false)

  useEffect(() => {
    const foundApp = apps.find(a => a.slug === params.slug)
    setApp(foundApp || null)
  }, [params.slug])

  useEffect(() => {
    if (!app) return
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % app.images.length)
    }, 4000)
    return () => clearInterval(interval)
  }, [app])

  if (!app) {
    return (
      <main className="min-h-screen relative">
        <div className="night-sky"></div>
        <div className="milky-way"></div>
        <div className="nebula"></div>
        <div className="relative z-10">
          <Header />
          <div className="pt-36 pb-24 px-6 text-center">
            <h1 className="text-4xl font-bold text-white mb-4 arabic-heading">التطبيق غير موجود</h1>
            <Link href="/portfolio" className="text-cyber-pink hover:underline arabic-text">
              العودة لمعرض الأعمال
            </Link>
          </div>
          <Footer />
        </div>
      </main>
    )
  }

  const IconComponent = app.icon

  return (
    <main className="min-h-screen relative">
      <div className="night-sky"></div>
      <div className="milky-way"></div>
      <div className="nebula"></div>

      <div className="relative z-10">
        <Header />
        
        <section className="pt-28 pb-24 px-6">
          <div className="container mx-auto max-w-6xl">
            {/* Breadcrumb */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-center gap-2 text-sm text-gray-400 mb-8 arabic-text"
            >
              <Link href="/" className="hover:text-cyber-pink transition-colors">الرئيسية</Link>
              <span>/</span>
              <Link href="/portfolio" className="hover:text-cyber-pink transition-colors">معرض الأعمال</Link>
              <span>/</span>
              <span className="text-white">{app.name}</span>
            </motion.div>

            {/* Hero Section */}
            <div className="grid lg:grid-cols-2 gap-12 mb-16">
              {/* Image Gallery */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
              >
                <div className="relative rounded-3xl overflow-hidden glass-card-strong">
                  <div className={`absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r ${app.gradient} z-10`}></div>
                  
                  {/* Main Image */}
                  <div className="relative h-80 md:h-96">
                    {app.images.map((img, idx) => (
                      <img
                        key={idx}
                        src={img}
                        alt={`${app.name} - ${idx + 1}`}
                        className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${
                          idx === currentImage ? 'opacity-100' : 'opacity-0'
                        }`}
                      />
                    ))}
                  </div>

                  {/* Thumbnails */}
                  <div className="p-4 flex gap-3">
                    {app.images.map((img, idx) => (
                      <button
                        key={idx}
                        onClick={() => setCurrentImage(idx)}
                        className={`relative w-20 h-14 rounded-lg overflow-hidden transition-all ${
                          idx === currentImage ? 'ring-2 ring-cyber-pink scale-105' : 'opacity-60 hover:opacity-100'
                        }`}
                      >
                        <img src={img} alt="" className="w-full h-full object-cover" />
                      </button>
                    ))}
                  </div>
                </div>
              </motion.div>

              {/* App Info */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="flex flex-col"
              >
                {/* App Header */}
                <div className="flex items-start gap-5 mb-6">
                  <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${app.gradient} flex items-center justify-center shadow-lg`}>
                    <IconComponent size={36} className="text-white" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h1 className="text-3xl md:text-4xl font-bold text-white arabic-heading">{app.name}</h1>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium arabic-text ${
                        app.status === 'متاح' 
                          ? 'bg-cyber-green/20 text-cyber-green border border-cyber-green/30'
                          : 'bg-social-warm/20 text-social-warm border border-social-warm/30'
                      }`}>
                        {app.status}
                      </span>
                    </div>
                    <p className="text-gray-400 arabic-text">{app.tagline}</p>
                  </div>
                </div>

                {/* Rating & Downloads */}
                <div className="flex items-center gap-6 mb-6 p-4 glass-card rounded-xl">
                  <div className="flex items-center gap-2">
                    <Star className="text-social-warm fill-social-warm" size={20} />
                    <span className="text-white font-bold text-lg">{app.rating}</span>
                    <span className="text-gray-400 text-sm">({app.reviews.toLocaleString()} تقييم)</span>
                  </div>
                  <div className="w-px h-8 bg-white/10"></div>
                  <div className="flex items-center gap-2">
                    <Download className="text-cyber-blue" size={20} />
                    <span className="text-white font-bold">{app.downloads}</span>
                    <span className="text-gray-400 text-sm">تحميل</span>
                  </div>
                </div>

                {/* Description */}
                <p className="text-gray-300 arabic-text leading-relaxed mb-6">{app.fullDescription}</p>

                {/* Price */}
                <div className="flex items-center gap-4 mb-6">
                  <span className={`text-3xl font-bold bg-gradient-to-l ${app.gradient} bg-clip-text text-transparent`}>
                    {app.price}
                  </span>
                  {app.hasInAppPurchases && (
                    <span className="text-sm text-gray-400 arabic-text">• يتضمن عمليات شراء داخل التطبيق</span>
                  )}
                </div>

                {/* CTA Buttons */}
                <div className="flex flex-col gap-3 mb-8 relative">
                  {/* Primary Button - تحميل التطبيق */}
                  <button
                    onClick={() => app.status === 'متاح' && setShowDownloadPopup(true)}
                    className={`w-full py-4 px-6 rounded-xl font-semibold transition-all duration-300 text-center arabic-text flex items-center justify-center gap-2 ${
                      app.status === 'متاح'
                        ? 'bg-gradient-to-l from-cyber-pink to-social-warm text-white hover:shadow-lg hover:shadow-cyber-pink/30'
                        : 'bg-white/10 text-gray-400 cursor-not-allowed'
                    }`}
                    disabled={app.status !== 'متاح'}
                  >
                    <Download size={20} />
                    {app.status === 'متاح' ? 'تحميل التطبيق' : 'قريباً'}
                  </button>

                  {/* Download Popup */}
                  <AnimatePresence>
                    {showDownloadPopup && (
                      <motion.div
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
                          <a
                            href={app.storeLinks.android}
                            className="flex-1 py-3 px-4 rounded-xl font-medium transition-all duration-300 text-center arabic-text bg-gradient-to-l from-green-500 to-green-600 text-white hover:shadow-lg hover:shadow-green-500/30 flex items-center justify-center gap-2"
                          >
                            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                              <path d="M17.523 15.341c-.5 0-.961-.169-1.381-.507-.42-.338-.63-.761-.63-1.269 0-.508.21-.931.63-1.269.42-.338.881-.507 1.381-.507.5 0 .961.169 1.381.507.42.338.63.761.63 1.269 0 .508-.21.931-.63 1.269-.42.338-.881.507-1.381.507zm-11.046 0c-.5 0-.961-.169-1.381-.507-.42-.338-.63-.761-.63-1.269 0-.508.21-.931.63-1.269.42-.338.881-.507 1.381-.507.5 0 .961.169 1.381.507.42.338.63.761.63 1.269 0 .508-.21.931-.63 1.269-.42.338-.881.507-1.381.507zM18.008 8.2l1.6-2.769c.089-.154.037-.35-.117-.439-.154-.089-.35-.037-.439.117l-1.62 2.803C15.96 7.33 14.32 7 12.5 7c-1.82 0-3.46.33-4.932.912L5.948 5.109c-.089-.154-.285-.206-.439-.117-.154.089-.206.285-.117.439l1.6 2.769C4.03 9.684 2 12.238 2 15.25h21c0-3.012-2.03-5.566-4.992-7.05z"/>
                            </svg>
                            Android
                          </a>
                          <a
                            href={app.storeLinks.ios}
                            className="flex-1 py-3 px-4 rounded-xl font-medium transition-all duration-300 text-center arabic-text bg-gradient-to-l from-gray-700 to-gray-800 text-white hover:shadow-lg hover:shadow-gray-500/30 flex items-center justify-center gap-2 border border-gray-600"
                          >
                            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                              <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
                            </svg>
                            iOS
                          </a>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Secondary Button - شراء التطبيق */}
                  <button
                    className={`w-full py-4 px-6 rounded-xl font-semibold transition-all duration-300 text-center arabic-text ${
                      app.status === 'متاح'
                        ? 'bg-cyber-pink/20 text-cyber-pink border border-cyber-pink/40 hover:bg-cyber-pink/30 hover:border-cyber-pink hover:shadow-md hover:shadow-cyber-pink/20'
                        : 'bg-white/5 border border-white/10 text-gray-500 cursor-not-allowed'
                    }`}
                    disabled={app.status !== 'متاح'}
                  >
                    شراء التطبيق
                  </button>
                </div>

                {/* App Details */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="glass-card p-4 rounded-xl">
                    <span className="text-gray-400 text-sm arabic-text">الإصدار</span>
                    <p className="text-white font-medium">{app.version}</p>
                  </div>
                  <div className="glass-card p-4 rounded-xl">
                    <span className="text-gray-400 text-sm arabic-text">الحجم</span>
                    <p className="text-white font-medium">{app.size}</p>
                  </div>
                  <div className="glass-card p-4 rounded-xl">
                    <span className="text-gray-400 text-sm arabic-text">المتطلبات</span>
                    <p className="text-white font-medium text-sm">{app.requirements}</p>
                  </div>
                  <div className="glass-card p-4 rounded-xl">
                    <span className="text-gray-400 text-sm arabic-text">المطور</span>
                    <p className="text-white font-medium">{app.developer}</p>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Features Section */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-16"
            >
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-8 arabic-heading text-center">
                مميزات <span className="gradient-text">التطبيق</span>
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {app.features.map((feature, idx) => {
                  const FeatureIcon = feature.icon
                  return (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: idx * 0.1 }}
                      className="glass-card p-6 rounded-2xl hover:border-cyber-pink/30 transition-all group"
                    >
                      <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${app.gradient} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                        <FeatureIcon size={24} className="text-white" />
                      </div>
                      <h3 className="text-lg font-bold text-white mb-2 arabic-heading">{feature.title}</h3>
                      <p className="text-gray-400 arabic-text text-sm">{feature.desc}</p>
                    </motion.div>
                  )
                })}
              </div>
            </motion.div>

            {/* Highlights */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-16"
            >
              <div className="glass-card-strong p-8 rounded-3xl">
                <h3 className="text-xl font-bold text-white mb-6 arabic-heading">الكلمات المفتاحية</h3>
                <div className="flex flex-wrap gap-3">
                  {app.highlights.map((highlight, idx) => (
                    <span
                      key={idx}
                      className={`px-4 py-2 rounded-full text-sm arabic-text bg-gradient-to-l ${app.gradient} bg-opacity-10 text-white border border-white/10`}
                    >
                      {highlight}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Platforms & Languages */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="grid md:grid-cols-2 gap-6 mb-16"
            >
              <div className="glass-card p-6 rounded-2xl">
                <h3 className="text-lg font-bold text-white mb-4 arabic-heading flex items-center gap-2">
                  <Smartphone size={20} className="text-cyber-pink" />
                  المنصات المتاحة
                </h3>
                <div className="flex flex-wrap gap-2">
                  {app.platforms.map((platform, idx) => (
                    <span key={idx} className="px-4 py-2 bg-white/5 rounded-lg text-gray-300 text-sm">
                      {platform}
                    </span>
                  ))}
                </div>
              </div>
              
              <div className="glass-card p-6 rounded-2xl">
                <h3 className="text-lg font-bold text-white mb-4 arabic-heading flex items-center gap-2">
                  <Globe size={20} className="text-cyber-blue" />
                  اللغات المدعومة
                </h3>
                <div className="flex flex-wrap gap-2">
                  {app.languages.map((lang, idx) => (
                    <span key={idx} className="px-4 py-2 bg-white/5 rounded-lg text-gray-300 text-sm">
                      {lang}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Navigation */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex items-center justify-between"
            >
              <Link
                href="/portfolio"
                className="inline-flex items-center gap-2 text-gray-400 hover:text-cyber-pink transition-colors arabic-text"
              >
                <ArrowRight size={18} />
                العودة لمعرض الأعمال
              </Link>
              
              {app.slug === 'sofia-chat' && (
                <Link
                  href="/marketplace"
                  className={`inline-flex items-center gap-2 bg-gradient-to-l ${app.gradient} text-white px-6 py-3 rounded-full font-semibold arabic-text hover:shadow-lg transition-all`}
                >
                  <Sparkles size={18} />
                  زيارة المتجر
                </Link>
              )}
            </motion.div>
          </div>
        </section>

        <Footer />
      </div>
    </main>
  )
}

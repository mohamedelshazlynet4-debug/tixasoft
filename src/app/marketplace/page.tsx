'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import Header from '@/components/Header'
import SophiaHero from '@/components/marketplace/SophiaHero'
import { ProductCard, allProducts, ContentProtection } from '@/components/marketplace/ProductGrid'
import ShoppingCart from '@/components/marketplace/ShoppingCart'
import DiscountPopup from '@/components/marketplace/DiscountPopup'
import Footer from '@/components/Footer'
import { Search, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react'
import { useLanguage } from '@/contexts/LanguageContext'

interface CartItem {
  id: number
  name: string
  price: number
  quantity: number
  image: string
}

// Category and tag keys for translation
const categoryKeys = ['catAll', 'catVisualEffects', 'catRoyalAccessories', 'catSeasonalCharacters', 'catMythicalCreatures', 'catNatureAnimals']
const tagKeys = ['tagAll', 'tagNationalDay', 'tagChristmas', 'tagNewYear', 'tagEidAdha', 'tagLove', 'tagWeddings']

export default function Marketplace() {
  const { t, language } = useLanguage()
  
  // Translated categories and tags
  const categories = categoryKeys.map(key => ({ key, label: t(key) }))
  const tags = tagKeys.map(key => ({ key, label: t(key) }))
  const [cartItems, setCartItems] = useState<CartItem[]>([])
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [selectedCategory, setSelectedCategory] = useState('catAll')
  const [selectedTag, setSelectedTag] = useState('tagAll')
  const [searchQuery, setSearchQuery] = useState('')
  const [currentPage, setCurrentPage] = useState(1)
  const [goToPage, setGoToPage] = useState('')
  const [showDiscountPopup, setShowDiscountPopup] = useState(false)
  const itemsPerPage = 25

  // Show discount popup when component mounts
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowDiscountPopup(true)
    }, 1500) // Show after page loads

    return () => clearTimeout(timer)
  }, [])

  let filteredProducts = selectedCategory === 'catAll' 
    ? allProducts 
    : allProducts.filter(p => p.catKey === selectedCategory)
  
  if (searchQuery.trim()) {
    const query = searchQuery.toLowerCase()
    filteredProducts = filteredProducts.filter(p => 
      t(p.nameKey).toLowerCase().includes(query) || 
      t(p.descKey).toLowerCase().includes(query)
    )
  }

  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const paginatedProducts = filteredProducts.slice(startIndex, startIndex + itemsPerPage)

  useEffect(() => { setCurrentPage(1) }, [selectedCategory, searchQuery])

  const addToCart = (product: any) => {
    setCartItems(prev => {
      const existing = prev.find((item: any) => item.id === product.id)
      if (existing) return prev.map((item: any) => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item)
      return [...prev, { ...product, quantity: 1 }]
    })
  }

  const handleGoToPage = () => {
    const page = parseInt(goToPage)
    if (page >= 1 && page <= totalPages) { setCurrentPage(page); setGoToPage('') }
  }

  const getPageNumbers = () => {
    const pages: (number | string)[] = []
    if (totalPages <= 7) { for (let i = 1; i <= totalPages; i++) pages.push(i) }
    else {
      if (currentPage <= 4) { for (let i = 1; i <= 5; i++) pages.push(i); pages.push('...'); pages.push(totalPages) }
      else if (currentPage >= totalPages - 3) { pages.push(1); pages.push('...'); for (let i = totalPages - 4; i <= totalPages; i++) pages.push(i) }
      else { pages.push(1); pages.push('...'); for (let i = currentPage - 1; i <= currentPage + 1; i++) pages.push(i); pages.push('...'); pages.push(totalPages) }
    }
    return pages
  }

  // Floating gift items for background decoration
  const floatingGifts = [
    { emoji: '👑', size: 'text-4xl', top: '15%', left: '5%', delay: 0, duration: 20 },
    { emoji: '💎', size: 'text-3xl', top: '25%', right: '8%', delay: 2, duration: 18 },
    { emoji: '🚗', size: 'text-4xl', top: '45%', left: '3%', delay: 4, duration: 22 },
    { emoji: '🎁', size: 'text-3xl', top: '60%', right: '5%', delay: 1, duration: 19 },
    { emoji: '🏆', size: 'text-4xl', top: '75%', left: '7%', delay: 3, duration: 21 },
    { emoji: '💍', size: 'text-3xl', top: '35%', right: '3%', delay: 5, duration: 17 },
    { emoji: '🎀', size: 'text-2xl', top: '85%', right: '10%', delay: 2.5, duration: 23 },
    { emoji: '⭐', size: 'text-3xl', top: '10%', right: '15%', delay: 1.5, duration: 16 },
    { emoji: '🌹', size: 'text-3xl', top: '55%', left: '10%', delay: 3.5, duration: 20 },
    { emoji: '✨', size: 'text-2xl', top: '70%', right: '12%', delay: 4.5, duration: 18 },
    { emoji: '🎭', size: 'text-3xl', top: '20%', left: '12%', delay: 0.5, duration: 19 },
    { emoji: '🦋', size: 'text-3xl', top: '40%', right: '15%', delay: 2, duration: 21 },
  ]

  return (
    <main className="min-h-screen select-none relative overflow-hidden">
      {/* Night Sky Background */}
      <div className="night-sky"></div>
      <div className="milky-way"></div>
      <div className="nebula"></div>

      {/* Floating Gift Icons Background */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        {floatingGifts.map((gift, index) => (
          <motion.div
            key={index}
            className={`absolute ${gift.size} opacity-10 select-none`}
            style={{
              top: gift.top,
              left: gift.left,
              right: gift.right,
            }}
            animate={{
              y: [0, -30, 0],
              x: [0, 15, 0],
              rotate: [0, 10, -10, 0],
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: gift.duration,
              delay: gift.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            {gift.emoji}
          </motion.div>
        ))}
      </div>

      <div className="relative z-10">
        <Header cartItemCount={cartItems.length} onCartClick={() => setIsCartOpen(true)} />
        
        {/* Sophia Chat Hero Section */}
        <SophiaHero />

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-cyber-pink/30 to-transparent"></div>
        
        {/* Header Section */}
        <section className="pt-28 pb-10">
          <div className="container mx-auto max-w-7xl px-8">
            {/* Title */}
            <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-8">
              <h1 className={`text-3xl md:text-4xl font-bold text-white ${language === 'ar' ? 'arabic-heading' : ''}`}>
                {language === 'ar' ? 'متجر' : ''} <span className="gradient-text glow-text">{language === 'ar' ? 'صوفيا شات' : 'Sophia Chat'}</span> {language !== 'ar' ? 'Store' : ''}
              </h1>
              <p className={`text-gray-400 text-sm mt-3 max-w-lg mx-auto ${language === 'ar' ? 'arabic-text' : ''}`}>{t('marketplaceSubtitle')}</p>
            </motion.div>

            {/* Filters Container */}
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="glass-card p-6"
            >
              {/* Search Bar */}
              <div className="flex justify-end mb-5">
                <div className="relative w-full max-w-md">
                  <Search className="absolute right-4 top-1/2 -translate-y-1/2 text-cyber-pink" size={18} />
                  <input
                    type="text"
                    placeholder={t('searchPlaceholder')}
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className={`w-full pr-12 pl-4 py-3 text-sm text-white placeholder-gray-500 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-cyber-pink/40 transition-colors ${language === 'ar' ? 'arabic-text text-right' : ''}`}
                  />
                </div>
              </div>

              {/* Tags Row */}
              <div className="mb-4">
                <h2 className={`text-xs text-cyber-pink/70 mb-2 font-medium ${language === 'ar' ? 'arabic-text text-right' : ''}`}>{t('productTags')}</h2>
                <div className={`flex flex-wrap gap-2 ${language === 'ar' ? 'justify-end' : ''}`}>
                  {tags.map((tag) => (
                    <button
                      key={tag.key}
                      onClick={() => setSelectedTag(tag.key)}
                      className={`px-3 py-1.5 text-[11px] rounded-lg border transition-all duration-300 ${language === 'ar' ? 'arabic-text' : ''} ${
                        selectedTag === tag.key 
                          ? 'bg-cyber-pink/15 border-cyber-pink/40 text-cyber-pink' 
                          : 'bg-white/5 border-white/10 text-gray-400 hover:border-cyber-pink/30 hover:text-gray-300'
                      }`}
                    >
                      {tag.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Categories Row */}
              <div>
                <h2 className={`text-xs text-social-warm/70 mb-2 font-medium ${language === 'ar' ? 'arabic-text text-right' : ''}`}>{t('categories')}</h2>
                <div className={`flex flex-wrap gap-2 ${language === 'ar' ? 'justify-end' : ''}`}>
                  {categories.map((category) => (
                    <button
                      key={category.key}
                      onClick={() => setSelectedCategory(category.key)}
                      className={`px-3 py-1.5 text-[11px] rounded-lg border transition-all duration-300 ${language === 'ar' ? 'arabic-text' : ''} ${
                        selectedCategory === category.key 
                          ? 'bg-social-warm/15 border-social-warm/40 text-social-warm' 
                          : 'bg-white/5 border-white/10 text-gray-400 hover:border-social-warm/30 hover:text-gray-300'
                      }`}
                    >
                      {category.label}
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Products Section */}
        <section id="store-products-section" className="py-10 px-8">
          <div className="container mx-auto max-w-7xl">
            {/* Results Info */}
            <div className="flex justify-between items-center mb-4 px-1">
              <span className={`text-gray-500 text-xs ${language === 'ar' ? 'arabic-text' : ''}`}>{t('page')} {currentPage} {t('of')} {totalPages}</span>
              <span className={`text-gray-500 text-xs ${language === 'ar' ? 'arabic-text' : ''}`}>{filteredProducts.length} {t('product')}</span>
            </div>

            {/* Products Grid - with padding to prevent hover overflow */}
            <ContentProtection>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 lg:gap-8 py-4">
                {paginatedProducts.map((product, index) => (
                  <ProductCard key={product.id} product={product} onAddToCart={addToCart} index={index} />
                ))}
              </div>
            </ContentProtection>

            {/* Pagination */}
            {totalPages > 1 && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10">
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                    disabled={currentPage === 1}
                    className="p-2 rounded-lg bg-white/5 border border-white/10 disabled:opacity-30 hover:border-cyber-pink/30 transition-colors"
                  >
                    <ChevronRight size={14} className="text-cyber-pink" />
                  </button>

                  {getPageNumbers().map((page, idx) => (
                    <button
                      key={idx}
                      onClick={() => typeof page === 'number' && setCurrentPage(page)}
                      disabled={page === '...'}
                      className={`min-w-[32px] h-8 text-xs font-medium rounded-lg border transition-all duration-300 ${
                        page === currentPage 
                          ? 'bg-cyber-pink/15 border-cyber-pink/40 text-cyber-pink' 
                          : page === '...' 
                            ? 'border-transparent text-gray-500 cursor-default' 
                            : 'bg-white/5 border-white/10 text-gray-400 hover:border-cyber-pink/30'
                      }`}
                    >
                      {page}
                    </button>
                  ))}

                  <button
                    onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                    disabled={currentPage === totalPages}
                    className="p-2 rounded-lg bg-white/5 border border-white/10 disabled:opacity-30 hover:border-cyber-pink/30 transition-colors"
                  >
                    <ChevronLeft size={14} className="text-cyber-pink" />
                  </button>
                </div>

                {/* Go to Page */}
                <div className="flex items-center gap-2">
                  <span className={`text-gray-500 text-xs ${language === 'ar' ? 'arabic-text' : ''}`}>{t('goTo')}:</span>
                  <input
                    type="number"
                    min="1"
                    max={totalPages}
                    value={goToPage}
                    onChange={(e) => setGoToPage(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleGoToPage()}
                    placeholder={currentPage.toString()}
                    className="w-12 px-2 py-1 text-xs text-white text-center bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-cyber-pink/40"
                  />
                  <button 
                    onClick={handleGoToPage} 
                    className={`px-3 py-1 text-[10px] bg-cyber-pink/10 border border-cyber-pink/30 text-cyber-pink rounded-lg hover:bg-cyber-pink/20 transition-colors ${language === 'ar' ? 'arabic-text' : ''}`}
                  >
                    {t('go')}
                  </button>
                </div>
              </motion.div>
            )}
          </div>
        </section>

        <ShoppingCart 
          items={cartItems}
          isOpen={isCartOpen}
          onClose={() => setIsCartOpen(false)}
          onUpdateQuantity={(id, quantity) => {
            setCartItems(prev => prev.map((item: any) => item.id === id ? { ...item, quantity } : item).filter((item: any) => item.quantity > 0))
          }}
        />

        {/* Install App Button */}
        <motion.button
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5, type: 'spring', stiffness: 100 }}
          className={`fixed bottom-6 right-6 bg-gradient-to-l from-cyber-blue to-cyber-purple text-white px-6 py-3 rounded-xl shadow-2xl shadow-cyber-blue/20 hover:shadow-cyber-blue/40 transition-all duration-300 flex items-center gap-3 z-50 text-sm font-bold hover:scale-105 ${language === 'ar' ? 'arabic-text' : ''}`}
        >
          <Sparkles size={18} />
          {t('installApp')}
        </motion.button>

        <Footer />
      </div>

      {/* Discount Popup */}
      <DiscountPopup 
        isOpen={showDiscountPopup}
        onClose={() => setShowDiscountPopup(false)}
      />
    </main>
  )
}

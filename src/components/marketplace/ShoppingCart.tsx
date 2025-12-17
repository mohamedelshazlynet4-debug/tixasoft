'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { X, Plus, Minus, CreditCard, ShoppingBag, Sparkles } from 'lucide-react'
import Link from 'next/link'
import { useLanguage } from '@/contexts/LanguageContext'

interface CartItem {
  id: number
  name: string
  price: number
  quantity: number
  image: string
}

interface ShoppingCartProps {
  items: CartItem[]
  isOpen: boolean
  onClose: () => void
  onUpdateQuantity: (id: number, quantity: number) => void
}

export default function ShoppingCart({ items, isOpen, onClose, onUpdateQuantity }: ShoppingCartProps) {
  const { t, language } = useLanguage()
  const total = items.reduce((sum, item) => sum + (item.price * item.quantity), 0)



  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
            onClick={onClose}
          />
          
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 h-full w-full max-w-md bg-ocean-deep/95 backdrop-blur-xl border-l border-white/10 z-50 overflow-y-auto"
          >
            {/* Header */}
            <div className="sticky top-0 bg-ocean-deep/90 backdrop-blur-xl border-b border-white/5 p-6 z-10">
              <div className="flex items-center justify-between">
                <h2 className={`text-xl font-bold text-white flex items-center gap-2 ${language === 'ar' ? 'arabic-heading' : ''}`}>
                  <ShoppingBag className="text-cyber-pink" size={22} />
                  {t('cart')}
                </h2>
                <button
                  onClick={onClose}
                  className="p-2 text-gray-400 hover:text-white transition-colors rounded-xl hover:bg-white/10 border border-white/5"
                >
                  <X size={20} />
                </button>
              </div>
            </div>

            <div className="p-6">
              {items.length === 0 ? (
                <div className="text-center py-16">
                  <div className="w-20 h-20 rounded-2xl bg-white/5 flex items-center justify-center mx-auto mb-4">
                    <ShoppingBag className="text-gray-500" size={32} />
                  </div>
                  <p className={`text-gray-400 text-lg mb-2 ${language === 'ar' ? 'arabic-text' : ''}`}>{t('emptyCart')}</p>
                  <p className={`text-gray-500 text-sm ${language === 'ar' ? 'arabic-text' : ''}`}>{language === 'ar' ? 'أضف بعض العناصر من المتجر!' : language === 'de' ? 'Fügen Sie einige Artikel aus dem Store hinzu!' : 'Add some items from the store!'}</p>
                </div>
              ) : (
                <>
                  <div className="space-y-4 mb-6">
                    {items.map((item) => (
                      <motion.div 
                        key={item.id} 
                        layout
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, x: 100 }}
                        className="glass-card p-4"
                      >
                        <div className="flex items-center gap-4">
                          <div className="relative">
                            <img
                              src={item.image}
                              alt={item.name}
                              className="w-16 h-16 object-cover rounded-xl"
                            />
                            <div className="absolute inset-0 rounded-xl border border-white/10"></div>
                          </div>
                          <div className="flex-1">
                            <h3 className={`text-white font-medium text-sm ${language === 'ar' ? 'arabic-heading' : ''}`}>{item.name}</h3>
                            <p className="text-cyber-pink font-semibold">${item.price.toFixed(2)}</p>
                          </div>
                        </div>
                        
                        <div className="flex items-center justify-between mt-4">
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                              className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 text-gray-400 hover:text-white hover:border-cyber-pink/30 transition-all flex items-center justify-center"
                            >
                              <Minus size={14} />
                            </button>
                            <span className="text-white font-medium w-8 text-center">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                              className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 text-gray-400 hover:text-white hover:border-cyber-pink/30 transition-all flex items-center justify-center"
                            >
                              <Plus size={14} />
                            </button>
                          </div>
                          <span className="text-white font-semibold">
                            ${(item.price * item.quantity).toFixed(2)}
                          </span>
                        </div>
                      </motion.div>
                    ))}
                  </div>

                  {/* Total & Checkout */}
                  <div className="glass-card p-6">
                    <div className="flex items-center justify-between mb-6">
                      <span className={`text-lg font-semibold text-white ${language === 'ar' ? 'arabic-text' : ''}`}>{t('total')}:</span>
                      <span className="text-2xl font-bold text-white">${total.toFixed(2)}</span>
                    </div>

                    <Link
                      href="/payment"
                      onClick={onClose}
                      className={`w-full bg-gradient-to-l from-cyber-pink to-social-warm text-white py-4 px-6 rounded-xl font-semibold hover:shadow-lg hover:shadow-cyber-pink/25 transition-all duration-300 flex items-center justify-center gap-2 ${language === 'ar' ? 'arabic-text' : ''}`}
                    >
                      <CreditCard size={20} />
                      {t('checkout')}
                    </Link>

                    <p className={`text-gray-500 text-xs text-center mt-4 flex items-center justify-center gap-1 ${language === 'ar' ? 'arabic-text' : ''}`}>
                      <Sparkles size={12} className="text-social-warm" />
                      {language === 'ar' ? 'دفع آمن مدعوم بـ Stripe' : language === 'de' ? 'Sichere Zahlung mit Stripe' : 'Secure payment powered by Stripe'}
                    </p>
                  </div>
                </>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}

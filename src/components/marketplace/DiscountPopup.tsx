'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { X, Sparkles, Crown, Zap } from 'lucide-react'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useLanguage } from '@/contexts/LanguageContext'

interface DiscountPopupProps {
  isOpen: boolean
  onClose: () => void
}

export default function DiscountPopup({ isOpen, onClose }: DiscountPopupProps) {
  const { t, language } = useLanguage()
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
            onClick={onClose}
          />

          {/* Popup Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 50 }}
            transition={{ type: "spring", duration: 0.5 }}
            className="fixed inset-0 flex items-center justify-center z-50 p-4"
          >
            <div className="relative bg-white rounded-2xl shadow-2xl max-w-md w-full overflow-hidden">
              {/* Close Button */}
              <button
                onClick={onClose}
                className="absolute top-4 right-4 z-10 w-8 h-8 bg-gray-100 hover:bg-gray-200 rounded-full flex items-center justify-center transition-colors"
              >
                <X size={16} className="text-gray-600" />
              </button>

              {/* Header with Gradient */}
              <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white p-6 pb-8 relative overflow-hidden">
                {/* Animated Background Elements */}
                <div className="absolute inset-0 opacity-20">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    className="absolute -top-4 -right-4 w-16 h-16"
                  >
                    <Sparkles size={64} />
                  </motion.div>
                  <motion.div
                    animate={{ rotate: -360 }}
                    transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                    className="absolute -bottom-4 -left-4 w-12 h-12"
                  >
                    <Crown size={48} />
                  </motion.div>
                </div>

                {/* Content */}
                <div className="relative z-10 text-center">
                  <motion.div
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="inline-flex items-center justify-center w-16 h-16 bg-white/20 rounded-full mb-4"
                  >
                    <Zap size={32} className="text-yellow-300" />
                  </motion.div>
                  
                  <h2 className={`text-2xl font-bold mb-2 ${language === 'ar' ? 'arabic-heading' : ''}`}>
                    {t('specialOffer')}
                  </h2>
                  <p className={`text-white/90 text-sm ${language === 'ar' ? 'arabic-text' : ''}`}>
                    {language === 'ar' ? 'خصم حصري على الاشتراك الشهري' : language === 'de' ? 'Exklusiver Rabatt auf monatliche Abonnements' : 'Exclusive discount on monthly subscriptions'}
                  </p>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                {/* Discount Badge */}
                <div className="text-center mb-6">
                  <motion.div
                    animate={{ scale: [1, 1.05, 1] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                    className="inline-block bg-gradient-to-r from-red-500 to-orange-500 text-white px-6 py-3 rounded-full font-bold text-xl shadow-lg"
                  >
                    {language === 'ar' ? 'خصم 50%' : '50% OFF'}
                  </motion.div>
                  <p className={`text-gray-600 text-sm mt-2 ${language === 'ar' ? 'arabic-text' : ''}`}>
                    {language === 'ar' ? 'على جميع الاشتراكات الشهرية' : language === 'de' ? 'Auf alle monatlichen Abonnements' : 'On all monthly subscriptions'}
                  </p>
                </div>

                {/* Features */}
                <div className="space-y-3 mb-6">
                  <div className="flex items-center gap-3 text-sm">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span className={`text-gray-700 ${language === 'ar' ? 'arabic-text' : ''}`}>{language === 'ar' ? 'وصول غير محدود لجميع المحتويات' : language === 'de' ? 'Unbegrenzter Zugang zu allen Inhalten' : 'Unlimited access to all content'}</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span className={`text-gray-700 ${language === 'ar' ? 'arabic-text' : ''}`}>{language === 'ar' ? 'دعم فني على مدار الساعة' : language === 'de' ? '24/7 technischer Support' : '24/7 technical support'}</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span className={`text-gray-700 ${language === 'ar' ? 'arabic-text' : ''}`}>{language === 'ar' ? 'تحديثات مجانية مدى الحياة' : language === 'de' ? 'Kostenlose lebenslange Updates' : 'Free lifetime updates'}</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span className={`text-gray-700 ${language === 'ar' ? 'arabic-text' : ''}`}>{language === 'ar' ? 'إلغاء الاشتراك في أي وقت' : language === 'de' ? 'Jederzeit kündbar' : 'Cancel anytime'}</span>
                  </div>
                </div>

                {/* Pricing */}
                <div className="bg-gray-50 rounded-lg p-4 mb-6 text-center">
                  <div className="flex items-center justify-center gap-2 mb-2">
                    <span className="text-2xl font-bold text-gray-800">{language === 'ar' ? '99 ريال' : '$9.99'}</span>
                    <span className="text-lg text-gray-500 line-through">{language === 'ar' ? '199 ريال' : '$19.99'}</span>
                  </div>
                  <p className={`text-sm text-gray-600 ${language === 'ar' ? 'arabic-text' : ''}`}>{language === 'ar' ? 'شهرياً' : language === 'de' ? 'monatlich' : 'monthly'}</p>
                </div>

                {/* CTA Buttons */}
                <div className="space-y-3">
                  <Link
                    href="/checkout"
                    className={`block w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-bold py-3 px-6 rounded-lg transition-all duration-300 text-center ${language === 'ar' ? 'arabic-text' : ''}`}
                  >
                    {t('getDiscount')}
                  </Link>
                  
                  <button
                    onClick={onClose}
                    className={`block w-full bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold py-2 px-6 rounded-lg transition-colors text-center ${language === 'ar' ? 'arabic-text' : ''}`}
                  >
                    {t('noThanks')}
                  </button>
                </div>

                {/* Timer */}
                <div className="mt-4 text-center">
                  <p className={`text-xs text-gray-500 ${language === 'ar' ? 'arabic-text' : ''}`}>
                    {t('limitedTime')}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
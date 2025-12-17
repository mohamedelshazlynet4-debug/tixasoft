'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { 
  CreditCard, 
  Lock, 
  ShieldCheck, 
  ChevronLeft,
  Check,
  AlertCircle,
  Wallet,
  Building2
} from 'lucide-react'
import Link from 'next/link'

// Payment method icons
const PayPalIcon = () => (
  <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
    <path d="M9.5 7c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 10c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0-5c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z"/>
    <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 14H4V6h16v12z"/>
  </svg>
)

const CryptoIcon = () => (
  <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
    <circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" strokeWidth="2"/>
    <path d="M12 6v12M9 9h6c1.1 0 2 .9 2 2v4c0 1.1-.9 2-2 2H9" stroke="currentColor" strokeWidth="2" fill="none"/>
  </svg>
)

const BankIcon = () => (
  <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2L2 7v2h20V7L12 2zm0 4l6 3v2H6V9l6-3zm-8 8h16v2H4v-2zm0 4h16v2H4v-2z"/>
  </svg>
)

type PaymentMethod = 'card' | 'paypal' | 'bank' | 'crypto'

export default function PaymentPage() {
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('card')
  const [cardNumber, setCardNumber] = useState('')
  const [cardName, setCardName] = useState('')
  const [expiryDate, setExpiryDate] = useState('')
  const [cvv, setCvv] = useState('')
  const [isProcessing, setIsProcessing] = useState(false)
  const [paymentStatus, setPaymentStatus] = useState<'idle' | 'processing' | 'success' | 'error'>('idle')
  const [errorMessage, setErrorMessage] = useState('')

  const amount = 59.59
  const tax = 8.94
  const total = amount + tax

  const paymentMethods = [
    { id: 'card', name: 'بطاقة ائتمان', icon: CreditCard, desc: 'Visa, Mastercard, Amex', color: 'text-blue-400' },
    { id: 'paypal', name: 'PayPal', icon: PayPalIcon, desc: 'الدفع عبر PayPal', color: 'text-blue-600' },
    { id: 'bank', name: 'تحويل بنكي', icon: BankIcon, desc: 'تحويل مباشر', color: 'text-green-400' },
    { id: 'crypto', name: 'العملات الرقمية', icon: CryptoIcon, desc: 'Bitcoin, Ethereum', color: 'text-yellow-400' },
  ]

  const formatCardNumber = (value: string) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '')
    const matches = v.match(/\d{4,16}/g)
    const match = (matches && matches[0]) || ''
    const parts = []
    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4))
    }
    return parts.length ? parts.join(' ') : value
  }

  const formatExpiry = (value: string) => {
    const v = value.replace(/\D/g, '')
    if (v.length >= 2) {
      return v.slice(0, 2) + '/' + v.slice(2, 4)
    }
    return v
  }

  const handlePayment = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsProcessing(true)
    setPaymentStatus('processing')
    setErrorMessage('')

    if (paymentMethod === 'card') {
      if (!cardNumber || !cardName || !expiryDate || !cvv) {
        setErrorMessage('يرجى ملء جميع الحقول')
        setPaymentStatus('error')
        setIsProcessing(false)
        return
      }

      if (cardNumber.replace(/\s/g, '').length !== 16) {
        setErrorMessage('رقم البطاقة غير صحيح')
        setPaymentStatus('error')
        setIsProcessing(false)
        return
      }

      if (cvv.length !== 3) {
        setErrorMessage('رمز CVV غير صحيح')
        setPaymentStatus('error')
        setIsProcessing(false)
        return
      }
    }

    try {
      await new Promise(resolve => setTimeout(resolve, 2500))
      
      if (Math.random() > 0.1) {
        setPaymentStatus('success')
      } else {
        throw new Error('فشل الدفع. يرجى المحاولة مرة أخرى')
      }
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'حدث خطأ في معالجة الدفع')
      setPaymentStatus('error')
    } finally {
      setIsProcessing(false)
    }
  }

  if (paymentStatus === 'success') {
    return (
      <main className="min-h-screen relative">
        <div className="night-sky"></div>
        <div className="milky-way"></div>
        <div className="nebula"></div>
        
        <div className="relative z-10">
          <Header />
          
          <section className="pt-32 pb-20 px-8 min-h-[80vh] flex items-center justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="glass-card p-12 max-w-lg text-center"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: 'spring' }}
                className="w-20 h-20 mx-auto mb-6 bg-cyber-green/20 rounded-full flex items-center justify-center"
              >
                <Check className="text-cyber-green" size={40} />
              </motion.div>
              <h1 className="text-3xl font-bold text-white mb-4 arabic-heading">تم الدفع بنجاح!</h1>
              <p className="text-gray-400 arabic-text mb-8">
                شكراً لك على عملية الشراء. تم إرسال تفاصيل الطلب إلى بريدك الإلكتروني.
              </p>
              <div className="bg-white/5 rounded-xl p-4 mb-8 border border-white/10">
                <p className="text-gray-400 text-sm arabic-text mb-1">رقم الطلب</p>
                <p className="text-white font-mono text-lg">#TXS-{Date.now().toString().slice(-8)}</p>
              </div>
              <div className="flex gap-4 flex-col">
                <div className="flex gap-4">
                  <Link
                    href="/marketplace"
                    className="flex-1 py-3 px-6 rounded-xl font-medium transition-all duration-300 bg-white/10 border border-white/20 text-white hover:bg-white/20 arabic-text"
                  >
                    متابعة التسوق
                  </Link>
                  <Link
                    href="/"
                    className="flex-1 py-3 px-6 rounded-xl font-medium transition-all duration-300 bg-white/10 border border-white/20 text-white hover:bg-white/20 arabic-text"
                  >
                    الرئيسية
                  </Link>
                </div>
              </div>
            </motion.div>
          </section>
          
          <Footer />
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen relative">
      <div className="night-sky"></div>
      <div className="milky-way"></div>
      <div className="nebula"></div>
      
      <div className="relative z-10">
        <Header />
        
        <section className="pt-28 pb-20 px-8">
          <div className="container mx-auto max-w-4xl">
            {/* Back Link */}
            <Link 
              href="/marketplace"
              className="inline-flex items-center gap-2 text-gray-400 hover:text-cyber-pink transition-colors mb-8 arabic-text"
            >
              <ChevronLeft size={20} />
              العودة للمتجر
            </Link>

            <div className="grid lg:grid-cols-3 gap-8">
              {/* Payment Methods */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="lg:col-span-1"
              >
                <div className="glass-card p-6">
                  <h2 className="text-lg font-bold text-white mb-4 arabic-heading">طرق الدفع</h2>
                  <div className="space-y-3">
                    {paymentMethods.map((method) => {
                      const Icon = method.icon
                      return (
                        <button
                          key={method.id}
                          onClick={() => setPaymentMethod(method.id as PaymentMethod)}
                          className={`w-full p-4 rounded-xl border transition-all duration-300 text-right ${
                            paymentMethod === method.id
                              ? 'bg-cyber-pink/10 border-cyber-pink/50 text-white'
                              : 'bg-white/5 border-white/10 text-gray-400 hover:border-white/30'
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <div className={paymentMethod === method.id ? 'text-cyber-pink' : method.color}>
                              <Icon />
                            </div>
                            <div className="text-left">
                              <p className="font-medium arabic-text">{method.name}</p>
                              <p className="text-xs opacity-70">{method.desc}</p>
                            </div>
                          </div>
                        </button>
                      )
                    })}
                  </div>
                </div>
              </motion.div>

              {/* Payment Form */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="lg:col-span-2"
              >
                <div className="glass-card p-8">
                  <h1 className="text-2xl font-bold text-white mb-2 arabic-heading flex items-center gap-3">
                    <Lock className="text-cyber-pink" size={24} />
                    الدفع الآمن
                  </h1>
                  <p className="text-gray-400 arabic-text mb-6">
                    {paymentMethod === 'card' && 'أدخل بيانات بطاقتك الائتمانية'}
                    {paymentMethod === 'paypal' && 'سيتم تحويلك إلى PayPal'}
                    {paymentMethod === 'bank' && 'تفاصيل التحويل البنكي'}
                    {paymentMethod === 'crypto' && 'استخدم العملات الرقمية'}
                  </p>

                  {/* Error Message */}
                  {paymentStatus === 'error' && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mb-6 p-4 bg-red-500/10 border border-red-500/30 rounded-xl flex items-center gap-3"
                    >
                      <AlertCircle className="text-red-500" size={20} />
                      <p className="text-red-400 arabic-text text-sm">{errorMessage}</p>
                    </motion.div>
                  )}

                  <form onSubmit={handlePayment} className="space-y-6">
                    {/* Card Payment Form */}
                    {paymentMethod === 'card' && (
                      <>
                        <div>
                          <label className="block text-gray-400 text-sm mb-2 arabic-text">رقم البطاقة</label>
                          <div className="relative">
                            <input
                              type="text"
                              maxLength={19}
                              value={cardNumber}
                              onChange={(e) => setCardNumber(formatCardNumber(e.target.value))}
                              placeholder="0000 0000 0000 0000"
                              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 pl-12 text-white placeholder-gray-500 focus:outline-none focus:border-cyber-pink/40 transition-colors font-mono tracking-wider text-lg"
                              disabled={isProcessing}
                            />
                            <CreditCard className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={20} />
                          </div>
                        </div>

                        <div>
                          <label className="block text-gray-400 text-sm mb-2 arabic-text">اسم حامل البطاقة</label>
                          <input
                            type="text"
                            value={cardName}
                            onChange={(e) => setCardName(e.target.value)}
                            placeholder="الاسم كما يظهر على البطاقة"
                            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-cyber-pink/40 transition-colors arabic-text text-right"
                            disabled={isProcessing}
                          />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="block text-gray-400 text-sm mb-2 arabic-text">تاريخ الانتهاء</label>
                            <input
                              type="text"
                              maxLength={5}
                              value={expiryDate}
                              onChange={(e) => setExpiryDate(formatExpiry(e.target.value))}
                              placeholder="MM/YY"
                              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-cyber-pink/40 transition-colors font-mono text-lg"
                              disabled={isProcessing}
                            />
                          </div>
                          <div>
                            <label className="block text-gray-400 text-sm mb-2 arabic-text">CVV</label>
                            <input
                              type="text"
                              maxLength={3}
                              value={cvv}
                              onChange={(e) => setCvv(e.target.value.replace(/\D/g, ''))}
                              placeholder="123"
                              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-cyber-pink/40 transition-colors font-mono text-lg"
                              disabled={isProcessing}
                            />
                          </div>
                        </div>
                      </>
                    )}

                    {/* PayPal */}
                    {paymentMethod === 'paypal' && (
                      <div className="p-6 bg-white/5 rounded-xl border border-white/10 text-center">
                        <div className="w-12 h-12 mx-auto mb-4 text-blue-600">
                          <PayPalIcon />
                        </div>
                        <p className="text-gray-400 arabic-text mb-4">سيتم تحويلك إلى صفحة PayPal الآمنة</p>
                      </div>
                    )}

                    {/* Bank Transfer */}
                    {paymentMethod === 'bank' && (
                      <div className="p-6 bg-white/5 rounded-xl border border-white/10 space-y-4">
                        <div>
                          <p className="text-gray-400 text-sm arabic-text mb-2">بيانات التحويل البنكي:</p>
                          <div className="space-y-2 text-sm">
                            <p className="text-white"><span className="text-gray-400">اسم البنك:</span> البنك الأهلي</p>
                            <p className="text-white"><span className="text-gray-400">رقم الحساب:</span> 1234567890</p>
                            <p className="text-white"><span className="text-gray-400">IBAN:</span> SA1234567890123456789</p>
                            <p className="text-white"><span className="text-gray-400">الرمز السويفت:</span> ALAHSAUD</p>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Crypto */}
                    {paymentMethod === 'crypto' && (
                      <div className="p-6 bg-white/5 rounded-xl border border-white/10 text-center">
                        <div className="w-12 h-12 mx-auto mb-4 text-yellow-400">
                          <CryptoIcon />
                        </div>
                        <p className="text-gray-400 arabic-text mb-4">سيتم توفير عنوان المحفظة بعد تأكيد الطلب</p>
                      </div>
                    )}

                    {/* Order Summary */}
                    <div className="bg-white/5 rounded-xl p-4 border border-white/10">
                      <div className="flex justify-between text-gray-400 arabic-text mb-2">
                        <span>${amount.toFixed(2)}</span>
                        <span>المنتج</span>
                      </div>
                      <div className="flex justify-between text-gray-400 arabic-text mb-3 pb-3 border-b border-white/10">
                        <span>${tax.toFixed(2)}</span>
                        <span>الضريبة</span>
                      </div>
                      <div className="flex justify-between text-white font-bold text-lg arabic-text">
                        <span className="text-cyber-green">${total.toFixed(2)}</span>
                        <span>الإجمالي</span>
                      </div>
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={isProcessing}
                      className="w-full py-4 px-6 rounded-xl font-bold transition-all duration-300 bg-gradient-to-l from-cyber-pink to-social-warm text-white hover:shadow-lg hover:shadow-cyber-pink/30 arabic-text flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed text-lg"
                    >
                      {isProcessing ? (
                        <>
                          <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                          جاري معالجة الدفع...
                        </>
                      ) : (
                        <>
                          <Lock size={20} />
                          ادفع ${total.toFixed(2)}
                        </>
                      )}
                    </button>

                    {/* Security Note */}
                    <div className="flex items-center justify-center gap-2 text-gray-500 text-sm">
                      <ShieldCheck size={16} className="text-cyber-green" />
                      <span className="arabic-text">معاملة آمنة ومشفرة بالكامل</span>
                    </div>
                  </form>

                  {/* Test Card Info */}
                  {paymentMethod === 'card' && (
                    <div className="mt-8 pt-8 border-t border-white/10">
                      <p className="text-gray-500 text-xs arabic-text mb-3">بطاقات اختبار (للتطوير):</p>
                      <div className="space-y-2 text-gray-600 text-xs font-mono">
                        <p>✓ 4242 4242 4242 4242 (نجاح)</p>
                        <p>✗ 4000 0000 0000 0002 (فشل)</p>
                        <p>أي تاريخ انتهاء في المستقبل | أي CVV</p>
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>
            </div>
          </div>
        </section>
        
        <Footer />
      </div>
    </main>
  )
}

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
  Smartphone,
  Building2,
  Wallet
} from 'lucide-react'
import Link from 'next/link'

// Payment methods
const paymentMethods = [
  { id: 'card', name: 'بطاقة ائتمان', icon: CreditCard, description: 'Visa, Mastercard, Amex' },
  { id: 'paypal', name: 'PayPal', icon: Wallet, description: 'الدفع عبر PayPal' },
  { id: 'apple', name: 'Apple Pay', icon: Smartphone, description: 'الدفع عبر Apple Pay' },
  { id: 'bank', name: 'تحويل بنكي', icon: Building2, description: 'تحويل مباشر' },
]

// Sample cart items (in real app, this would come from state/context)
const cartItems = [
  { id: 1, name: 'تأثيرات الطاقة السحرية', price: 12.99, quantity: 1, image: 'https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=100&h=100&fit=crop' },
  { id: 2, name: 'تاج الملوك الذهبي', price: 15.99, quantity: 2, image: 'https://images.unsplash.com/photo-1602173574767-37ac01994b2a?w=100&h=100&fit=crop' },
]

export default function CheckoutPage() {
  const [selectedPayment, setSelectedPayment] = useState('card')
  const [isProcessing, setIsProcessing] = useState(false)
  const [isComplete, setIsComplete] = useState(false)
  
  // Form state
  const [formData, setFormData] = useState({
    email: '',
    name: '',
    cardNumber: '',
    expiry: '',
    cvv: '',
    country: 'SA',
  })

  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0)
  const tax = subtotal * 0.15 // 15% VAT
  const total = subtotal + tax

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsProcessing(true)
    
    // Simulate payment processing
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    setIsProcessing(false)
    setIsComplete(true)
  }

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

  if (isComplete) {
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
              <div className="w-20 h-20 mx-auto mb-6 bg-cyber-green/20 rounded-full flex items-center justify-center">
                <Check className="text-cyber-green" size={40} />
              </div>
              <h1 className="text-3xl font-bold text-white mb-4 arabic-heading">تم الدفع بنجاح!</h1>
              <p className="text-gray-400 arabic-text mb-8">
                شكراً لك على عملية الشراء. تم إرسال تفاصيل الطلب إلى بريدك الإلكتروني.
              </p>
              <div className="bg-white/5 rounded-xl p-4 mb-8 border border-white/10">
                <p className="text-gray-400 text-sm arabic-text mb-1">رقم الطلب</p>
                <p className="text-white font-mono text-lg">#TXS-{Date.now().toString().slice(-8)}</p>
              </div>
              <div className="flex gap-4">
                <Link
                  href="/marketplace"
                  className="flex-1 py-3 px-6 rounded-xl font-medium transition-all duration-300 bg-white/10 border border-white/20 text-white hover:bg-white/20 arabic-text"
                >
                  متابعة التسوق
                </Link>
                <Link
                  href="/"
                  className="flex-1 py-3 px-6 rounded-xl font-medium transition-all duration-300 bg-gradient-to-l from-cyber-pink to-social-warm text-white hover:shadow-lg hover:shadow-cyber-pink/30 arabic-text"
                >
                  الرئيسية
                </Link>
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
          <div className="container mx-auto max-w-6xl">
            {/* Back Link */}
            <Link 
              href="/marketplace"
              className="inline-flex items-center gap-2 text-gray-400 hover:text-cyber-pink transition-colors mb-8 arabic-text"
            >
              <ChevronLeft size={20} />
              العودة للمتجر
            </Link>

            <div className="grid lg:grid-cols-5 gap-8">
              {/* Payment Form - 3 columns */}
              <div className="lg:col-span-3">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="glass-card p-8"
                >
                  <h1 className="text-2xl font-bold text-white mb-8 arabic-heading flex items-center gap-3">
                    <Lock className="text-cyber-pink" size={24} />
                    إتمام الدفع
                  </h1>

                  <form onSubmit={handleSubmit}>
                    {/* Contact Info */}
                    <div className="mb-8">
                      <h2 className="text-lg font-semibold text-white mb-4 arabic-heading">معلومات الاتصال</h2>
                      <div className="space-y-4">
                        <div>
                          <label className="block text-gray-400 text-sm mb-2 arabic-text">البريد الإلكتروني</label>
                          <input
                            type="email"
                            required
                            value={formData.email}
                            onChange={(e) => setFormData({...formData, email: e.target.value})}
                            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-cyber-pink/40 transition-colors"
                            placeholder="example@email.com"
                          />
                        </div>
                        <div>
                          <label className="block text-gray-400 text-sm mb-2 arabic-text">الاسم الكامل</label>
                          <input
                            type="text"
                            required
                            value={formData.name}
                            onChange={(e) => setFormData({...formData, name: e.target.value})}
                            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-cyber-pink/40 transition-colors arabic-text text-right"
                            placeholder="الاسم كما يظهر على البطاقة"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Payment Method */}
                    <div className="mb-8">
                      <h2 className="text-lg font-semibold text-white mb-4 arabic-heading">طريقة الدفع</h2>
                      <div className="grid grid-cols-2 gap-3">
                        {paymentMethods.map((method) => (
                          <button
                            key={method.id}
                            type="button"
                            onClick={() => setSelectedPayment(method.id)}
                            className={`p-4 rounded-xl border transition-all duration-300 text-right ${
                              selectedPayment === method.id
                                ? 'bg-cyber-pink/10 border-cyber-pink/50 text-white'
                                : 'bg-white/5 border-white/10 text-gray-400 hover:border-white/30'
                            }`}
                          >
                            <method.icon size={24} className={selectedPayment === method.id ? 'text-cyber-pink' : ''} />
                            <p className="font-medium mt-2 arabic-text">{method.name}</p>
                            <p className="text-xs opacity-70">{method.description}</p>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Card Details */}
                    {selectedPayment === 'card' && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        className="mb-8"
                      >
                        <h2 className="text-lg font-semibold text-white mb-4 arabic-heading">تفاصيل البطاقة</h2>
                        <div className="space-y-4">
                          <div>
                            <label className="block text-gray-400 text-sm mb-2 arabic-text">رقم البطاقة</label>
                            <div className="relative">
                              <input
                                type="text"
                                required
                                maxLength={19}
                                value={formData.cardNumber}
                                onChange={(e) => setFormData({...formData, cardNumber: formatCardNumber(e.target.value)})}
                                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-cyber-pink/40 transition-colors font-mono tracking-wider"
                                placeholder="0000 0000 0000 0000"
                              />
                              <CreditCard className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={20} />
                            </div>
                          </div>
                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <label className="block text-gray-400 text-sm mb-2 arabic-text">تاريخ الانتهاء</label>
                              <input
                                type="text"
                                required
                                maxLength={5}
                                value={formData.expiry}
                                onChange={(e) => {
                                  let v = e.target.value.replace(/\D/g, '')
                                  if (v.length >= 2) v = v.slice(0,2) + '/' + v.slice(2)
                                  setFormData({...formData, expiry: v})
                                }}
                                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-cyber-pink/40 transition-colors font-mono"
                                placeholder="MM/YY"
                              />
                            </div>
                            <div>
                              <label className="block text-gray-400 text-sm mb-2 arabic-text">CVV</label>
                              <input
                                type="text"
                                required
                                maxLength={4}
                                value={formData.cvv}
                                onChange={(e) => setFormData({...formData, cvv: e.target.value.replace(/\D/g, '')})}
                                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-cyber-pink/40 transition-colors font-mono"
                                placeholder="123"
                              />
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}

                    {/* Country */}
                    <div className="mb-8">
                      <label className="block text-gray-400 text-sm mb-2 arabic-text">الدولة</label>
                      <select
                        value={formData.country}
                        onChange={(e) => setFormData({...formData, country: e.target.value})}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-cyber-pink/40 transition-colors arabic-text appearance-none cursor-pointer"
                      >
                        <option value="SA" className="bg-ocean-deep">المملكة العربية السعودية</option>
                        <option value="AE" className="bg-ocean-deep">الإمارات العربية المتحدة</option>
                        <option value="EG" className="bg-ocean-deep">مصر</option>
                        <option value="JO" className="bg-ocean-deep">الأردن</option>
                        <option value="KW" className="bg-ocean-deep">الكويت</option>
                        <option value="QA" className="bg-ocean-deep">قطر</option>
                        <option value="BH" className="bg-ocean-deep">البحرين</option>
                        <option value="OM" className="bg-ocean-deep">عمان</option>
                        <option value="OTHER" className="bg-ocean-deep">دولة أخرى</option>
                      </select>
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={isProcessing}
                      className="w-full py-4 px-6 rounded-xl font-bold transition-all duration-300 bg-gradient-to-l from-cyber-pink to-social-warm text-white hover:shadow-lg hover:shadow-cyber-pink/30 arabic-text flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isProcessing ? (
                        <>
                          <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                          جاري المعالجة...
                        </>
                      ) : (
                        <>
                          <Lock size={20} />
                          ادفع ${total.toFixed(2)}
                        </>
                      )}
                    </button>

                    {/* Security Note */}
                    <div className="flex items-center justify-center gap-2 mt-6 text-gray-500 text-sm">
                      <ShieldCheck size={16} className="text-cyber-green" />
                      <span className="arabic-text">معاملة آمنة ومشفرة بالكامل</span>
                    </div>
                  </form>
                </motion.div>
              </div>

              {/* Order Summary - 2 columns */}
              <div className="lg:col-span-2">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  className="glass-card p-6 sticky top-28"
                >
                  <h2 className="text-xl font-bold text-white mb-6 arabic-heading">ملخص الطلب</h2>
                  
                  {/* Cart Items */}
                  <div className="space-y-4 mb-6">
                    {cartItems.map((item) => (
                      <div key={item.id} className="flex gap-4 p-3 bg-white/5 rounded-xl">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-16 h-16 rounded-lg object-cover"
                        />
                        <div className="flex-1 text-right">
                          <h3 className="text-white font-medium arabic-text text-sm">{item.name}</h3>
                          <p className="text-gray-500 text-xs">الكمية: {item.quantity}</p>
                          <p className="text-cyber-green font-bold">${(item.price * item.quantity).toFixed(2)}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Totals */}
                  <div className="border-t border-white/10 pt-4 space-y-3">
                    <div className="flex justify-between text-gray-400 arabic-text">
                      <span>${subtotal.toFixed(2)}</span>
                      <span>المجموع الفرعي</span>
                    </div>
                    <div className="flex justify-between text-gray-400 arabic-text">
                      <span>${tax.toFixed(2)}</span>
                      <span>الضريبة (15%)</span>
                    </div>
                    <div className="flex justify-between text-white font-bold text-lg pt-3 border-t border-white/10 arabic-text">
                      <span className="text-cyber-green">${total.toFixed(2)}</span>
                      <span>الإجمالي</span>
                    </div>
                  </div>

                  {/* Promo Code */}
                  <div className="mt-6">
                    <div className="flex gap-2">
                      <input
                        type="text"
                        placeholder="كود الخصم"
                        className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:border-cyber-pink/40 transition-colors arabic-text text-right text-sm"
                      />
                      <button className="px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 text-white hover:bg-white/20 transition-colors arabic-text text-sm">
                        تطبيق
                      </button>
                    </div>
                  </div>

                  {/* Trust Badges */}
                  <div className="mt-6 pt-6 border-t border-white/10">
                    <div className="flex items-center justify-center gap-4 text-gray-500 text-xs">
                      <div className="flex items-center gap-1">
                        <ShieldCheck size={14} className="text-cyber-green" />
                        <span>SSL آمن</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Lock size={14} className="text-cyber-blue" />
                        <span>مشفر</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </section>
        
        <Footer />
      </div>
    </main>
  )
}

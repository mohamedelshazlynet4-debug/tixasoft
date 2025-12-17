'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { 
  Package,
  Truck,
  CheckCircle,
  Clock,
  Search,
  ChevronLeft,
  MapPin,
  Calendar
} from 'lucide-react'
import Link from 'next/link'

interface PaymentStatus {
  id: string
  orderNumber: string
  status: 'pending' | 'processing' | 'shipped' | 'delivered'
  amount: number
  date: string
  items: number
  estimatedDelivery: string
  trackingNumber: string
  location: string
}

const mockPayments: PaymentStatus[] = [
  {
    id: '1',
    orderNumber: 'TXS-12345678',
    status: 'delivered',
    amount: 59.59,
    date: '2024-12-10',
    items: 2,
    estimatedDelivery: '2024-12-15',
    trackingNumber: 'TRACK-98765432',
    location: 'السعودية'
  },
  {
    id: '2',
    orderNumber: 'TXS-87654321',
    status: 'shipped',
    amount: 89.99,
    date: '2024-12-12',
    items: 3,
    estimatedDelivery: '2024-12-18',
    trackingNumber: 'TRACK-11223344',
    location: 'الإمارات'
  },
  {
    id: '3',
    orderNumber: 'TXS-55555555',
    status: 'processing',
    amount: 45.50,
    date: '2024-12-13',
    items: 1,
    estimatedDelivery: '2024-12-20',
    trackingNumber: 'TRACK-55667788',
    location: 'مصر'
  }
]

const statusConfig = {
  pending: {
    label: 'قيد الانتظار',
    color: 'text-yellow-400',
    bgColor: 'bg-yellow-500/10',
    borderColor: 'border-yellow-500/30',
    icon: Clock
  },
  processing: {
    label: 'قيد المعالجة',
    color: 'text-blue-400',
    bgColor: 'bg-blue-500/10',
    borderColor: 'border-blue-500/30',
    icon: Package
  },
  shipped: {
    label: 'تم الشحن',
    color: 'text-purple-400',
    bgColor: 'bg-purple-500/10',
    borderColor: 'border-purple-500/30',
    icon: Truck
  },
  delivered: {
    label: 'تم التسليم',
    color: 'text-cyber-green',
    bgColor: 'bg-cyber-green/10',
    borderColor: 'border-cyber-green/30',
    icon: CheckCircle
  }
}

export default function TrackPaymentPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedPayment, setSelectedPayment] = useState<PaymentStatus | null>(null)

  const filteredPayments = mockPayments.filter(payment =>
    payment.orderNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
    payment.trackingNumber.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const getStatusConfig = (status: string) => {
    return statusConfig[status as keyof typeof statusConfig] || statusConfig.pending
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

            {/* Header */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-8"
            >
              <h1 className="text-3xl font-bold text-white mb-2 arabic-heading flex items-center gap-3">
                <Package className="text-cyber-pink" size={32} />
                تتبع الطلبات
              </h1>
              <p className="text-gray-400 arabic-text">ابحث عن طلباتك وتابع حالة الشحن</p>
            </motion.div>

            {/* Search Bar */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="mb-8"
            >
              <div className="relative">
                <input
                  type="text"
                  placeholder="ابحث برقم الطلب أو رقم التتبع..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-4 pl-14 text-white placeholder-gray-500 focus:outline-none focus:border-cyber-pink/40 transition-colors arabic-text text-right"
                />
                <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-500" size={20} />
              </div>
            </motion.div>

            {/* Orders List */}
            <div className="space-y-4">
              {filteredPayments.length > 0 ? (
                filteredPayments.map((payment, index) => {
                  const config = getStatusConfig(payment.status)
                  const StatusIcon = config.icon
                  
                  return (
                    <motion.div
                      key={payment.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      onClick={() => setSelectedPayment(payment)}
                      className="glass-card p-6 cursor-pointer hover:border-cyber-pink/50 transition-all duration-300 group"
                    >
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-3">
                          <div className={`p-3 rounded-lg ${config.bgColor} border ${config.borderColor}`}>
                            <StatusIcon className={config.color} size={24} />
                          </div>
                          <div className="text-right">
                            <h3 className="text-white font-bold arabic-heading">{payment.orderNumber}</h3>
                            <p className="text-gray-500 text-sm arabic-text">{payment.trackingNumber}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className={`font-bold text-lg ${config.color}`}>{config.label}</p>
                          <p className="text-gray-500 text-sm arabic-text">${payment.amount.toFixed(2)}</p>
                        </div>
                      </div>

                      <div className="grid grid-cols-4 gap-4 pt-4 border-t border-white/10">
                        <div className="text-center">
                          <p className="text-gray-500 text-xs arabic-text mb-1">التاريخ</p>
                          <p className="text-white text-sm font-medium">{payment.date}</p>
                        </div>
                        <div className="text-center">
                          <p className="text-gray-500 text-xs arabic-text mb-1">المنتجات</p>
                          <p className="text-white text-sm font-medium">{payment.items}</p>
                        </div>
                        <div className="text-center">
                          <p className="text-gray-500 text-xs arabic-text mb-1">التسليم المتوقع</p>
                          <p className="text-white text-sm font-medium">{payment.estimatedDelivery}</p>
                        </div>
                        <div className="text-center">
                          <p className="text-gray-500 text-xs arabic-text mb-1">الموقع</p>
                          <p className="text-white text-sm font-medium">{payment.location}</p>
                        </div>
                      </div>

                      <div className="mt-4 flex items-center justify-between">
                        <ChevronLeft className="text-gray-500 group-hover:text-cyber-pink transition-colors" size={20} />
                        <button className="text-cyber-pink text-sm font-medium arabic-text hover:text-cyber-pink/80 transition-colors">
                          عرض التفاصيل
                        </button>
                      </div>
                    </motion.div>
                  )
                })
              ) : (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="glass-card p-12 text-center"
                >
                  <Package className="w-16 h-16 mx-auto mb-4 text-gray-500 opacity-50" />
                  <p className="text-gray-400 arabic-text">لم يتم العثور على طلبات</p>
                </motion.div>
              )}
            </div>

            {/* Detail Modal */}
            {selectedPayment && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedPayment(null)}
                className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4"
              >
                <motion.div
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  onClick={(e) => e.stopPropagation()}
                  className="glass-card p-8 max-w-lg w-full"
                >
                  <div className="flex items-center justify-between mb-6">
                    <button
                      onClick={() => setSelectedPayment(null)}
                      className="text-gray-400 hover:text-white transition-colors"
                    >
                      ✕
                    </button>
                    <h2 className="text-2xl font-bold text-white arabic-heading">تفاصيل الطلب</h2>
                  </div>

                  <div className="space-y-4">
                    {/* Order Number */}
                    <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl border border-white/10">
                      <span className="text-gray-400 arabic-text">رقم الطلب</span>
                      <span className="text-white font-mono font-bold">{selectedPayment.orderNumber}</span>
                    </div>

                    {/* Tracking Number */}
                    <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl border border-white/10">
                      <span className="text-gray-400 arabic-text">رقم التتبع</span>
                      <span className="text-white font-mono font-bold">{selectedPayment.trackingNumber}</span>
                    </div>

                    {/* Status */}
                    <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl border border-white/10">
                      <span className="text-gray-400 arabic-text">الحالة</span>
                      <span className={`font-bold ${getStatusConfig(selectedPayment.status).color}`}>
                        {getStatusConfig(selectedPayment.status).label}
                      </span>
                    </div>

                    {/* Amount */}
                    <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl border border-white/10">
                      <span className="text-gray-400 arabic-text">المبلغ</span>
                      <span className="text-cyber-green font-bold">${selectedPayment.amount.toFixed(2)}</span>
                    </div>

                    {/* Date */}
                    <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl border border-white/10">
                      <span className="text-gray-400 arabic-text">تاريخ الطلب</span>
                      <span className="text-white flex items-center gap-2">
                        <Calendar size={16} className="text-cyber-pink" />
                        {selectedPayment.date}
                      </span>
                    </div>

                    {/* Estimated Delivery */}
                    <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl border border-white/10">
                      <span className="text-gray-400 arabic-text">التسليم المتوقع</span>
                      <span className="text-white flex items-center gap-2">
                        <Truck size={16} className="text-social-warm" />
                        {selectedPayment.estimatedDelivery}
                      </span>
                    </div>

                    {/* Location */}
                    <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl border border-white/10">
                      <span className="text-gray-400 arabic-text">الموقع</span>
                      <span className="text-white flex items-center gap-2">
                        <MapPin size={16} className="text-cyber-blue" />
                        {selectedPayment.location}
                      </span>
                    </div>

                    {/* Items Count */}
                    <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl border border-white/10">
                      <span className="text-gray-400 arabic-text">عدد المنتجات</span>
                      <span className="text-white font-bold">{selectedPayment.items}</span>
                    </div>
                  </div>

                  {/* Timeline */}
                  <div className="mt-8 pt-8 border-t border-white/10">
                    <h3 className="text-white font-bold mb-4 arabic-heading">حالة الشحن</h3>
                    <div className="space-y-4">
                      {['pending', 'processing', 'shipped', 'delivered'].map((status, index) => {
                        const isCompleted = ['pending', 'processing', 'shipped', 'delivered'].indexOf(selectedPayment.status) >= index
                        const config = getStatusConfig(status)
                        const Icon = config.icon
                        
                        return (
                          <div key={status} className="flex items-center gap-4">
                            <div className={`w-10 h-10 rounded-full flex items-center justify-center ${isCompleted ? config.bgColor + ' border ' + config.borderColor : 'bg-white/5 border border-white/10'}`}>
                              <Icon className={isCompleted ? config.color : 'text-gray-500'} size={20} />
                            </div>
                            <div>
                              <p className={`font-medium ${isCompleted ? 'text-white' : 'text-gray-500'} arabic-text`}>
                                {config.label}
                              </p>
                            </div>
                          </div>
                        )
                      })}
                    </div>
                  </div>

                  {/* Close Button */}
                  <button
                    onClick={() => setSelectedPayment(null)}
                    className="w-full mt-8 py-3 px-6 rounded-xl font-medium transition-all duration-300 bg-gradient-to-l from-cyber-pink to-social-warm text-white hover:shadow-lg hover:shadow-cyber-pink/30 arabic-text"
                  >
                    إغلاق
                  </button>
                </motion.div>
              </motion.div>
            )}
          </div>
        </section>
        
        <Footer />
      </div>
    </main>
  )
}
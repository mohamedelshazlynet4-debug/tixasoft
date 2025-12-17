import type { Metadata } from 'next'
import { Cairo, Tajawal } from 'next/font/google'
import './globals.css'
import { LanguageProvider } from '@/contexts/LanguageContext'

const cairo = Cairo({ 
  subsets: ['arabic', 'latin'],
  weight: ['300', '400', '500', '600', '700', '800'],
  variable: '--font-cairo'
})

const tajawal = Tajawal({ 
  subsets: ['arabic', 'latin'],
  weight: ['300', '400', '500', '700', '800'],
  variable: '--font-tajawal'
})

export const metadata: Metadata = {
  title: 'تيكساسوفت - شركة تداول التطبيقات الرقمية',
  description: 'المزود الرائد للتطبيقات الجاهزة والحلول الرقمية. اكتشف مجموعة تطبيقاتنا المبتكرة ومتجر صوفيا شات.',
  keywords: 'التطبيقات الرقمية، التطبيقات الجاهزة، صوفيا شات، تطبيق المحادثة الصوتية، المتجر الرقمي',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ar" dir="rtl">
      <body className={`${cairo.variable} ${tajawal.variable} font-cairo`}>
        <LanguageProvider>
          {children}
        </LanguageProvider>
      </body>
    </html>
  )
}
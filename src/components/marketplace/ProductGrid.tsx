'use client'

import { useState, useRef, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ShoppingCart, Volume2, VolumeX, Maximize, X, Play, Pause } from 'lucide-react'
import ContentProtection, { obfuscateData, deobfuscateData } from './ContentProtection'
import { useGlobalVideoAudio } from '../../hooks/useGlobalVideoAudio'
import { useLanguage } from '@/contexts/LanguageContext'

// Product data with translation keys
const baseProductsData = [
  { nameKey: 'prod1Name', descKey: 'prod1Desc', catKey: 'catVisualEffects', badgeKey: 'badgePopular', price: 12.99, oldPrice: 18.99 },
  { nameKey: 'prod2Name', descKey: 'prod2Desc', catKey: 'catRoyalAccessories', badgeKey: 'badgeFeatured', price: 15.99 },
  { nameKey: 'prod3Name', descKey: 'prod3Desc', catKey: 'catSeasonalCharacters', badgeKey: 'badgeNew', price: 8.99 },
  { nameKey: 'prod4Name', descKey: 'prod4Desc', catKey: 'catMythicalCreatures', price: 14.00 },
  { nameKey: 'prod5Name', descKey: 'prod5Desc', catKey: 'catRoyalAccessories', badgeKey: 'badgeExclusive', price: 300.00 },
  { nameKey: 'prod6Name', descKey: 'prod6Desc', catKey: 'catRoyalAccessories', price: 44.00 },
  { nameKey: 'prod7Name', descKey: 'prod7Desc', catKey: 'catNatureAnimals', price: 23.00 },
  { nameKey: 'prod8Name', descKey: 'prod8Desc', catKey: 'catSeasonalCharacters', price: 14.00 },
  { nameKey: 'prod9Name', descKey: 'prod9Desc', catKey: 'catSeasonalCharacters', badgeKey: 'badgeNew', price: 9.99 },
  { nameKey: 'prod10Name', descKey: 'prod10Desc', catKey: 'catVisualEffects', price: 11.99 },
  { nameKey: 'prod11Name', descKey: 'prod11Desc', catKey: 'catMythicalCreatures', badgeKey: 'badgeExclusive', price: 45.00 },
  { nameKey: 'prod12Name', descKey: 'prod12Desc', catKey: 'catMythicalCreatures', price: 35.00 },
  { nameKey: 'prod13Name', descKey: 'prod13Desc', catKey: 'catNatureAnimals', price: 18.00 },
  { nameKey: 'prod14Name', descKey: 'prod14Desc', catKey: 'catNatureAnimals', badgeKey: 'badgeFeatured', price: 28.00 },
  { nameKey: 'prod15Name', descKey: 'prod15Desc', catKey: 'catNatureAnimals', price: 16.00 },
  { nameKey: 'prod16Name', descKey: 'prod16Desc', catKey: 'catVisualEffects', price: 22.00 },
]

// Generate 125 products for pagination
const generateProducts = () => {
  const baseProducts = baseProductsData
  
  const images = [
    'https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=300&h=300&fit=crop',
    'https://images.unsplash.com/photo-1602173574767-37ac01994b2a?w=300&h=300&fit=crop',
    'https://images.unsplash.com/photo-1509557965043-6b9f3d7beddd?w=300&h=300&fit=crop',
    'https://images.unsplash.com/photo-1550684376-efcbd6e3f031?w=300&h=300&fit=crop',
    'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=300&h=300&fit=crop',
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop',
    'https://images.unsplash.com/photo-1444927714506-8492d94b5ba0?w=300&h=300&fit=crop',
    'https://images.unsplash.com/photo-1558636508-e0db3814bd1d?w=300&h=300&fit=crop',
  ]

  const videos = [
    '/videos/ad-video.mp4',
    '/videos/ad-video2.mp4',
    '/videos/ad-video3.mp4',
    '/videos/ad-video5.mp4',
    '/videos/ad-video6.mp4',
    '/videos/coffee-ad.mp4',
  ]

  const products = []
  for (let i = 0; i < 125; i++) {
    const base = baseProducts[i % baseProducts.length]
    products.push({
      id: i + 1,
      nameKey: base.nameKey,
      descKey: base.descKey,
      price: base.price + (i * 0.3),
      originalPrice: base.oldPrice,
      image: images[i % images.length],
      video: videos[i % videos.length],
      catKey: base.catKey,
      badgeKey: base.badgeKey,
    })
  }
  return products
}

const products = generateProducts()

// Obfuscated product data - stored encoded
const obfuscatedProducts = obfuscateData(products)

// Hook to get decoded products (only in memory, not in DOM)
export function useProtectedProducts() {
  return useMemo(() => deobfuscateData<typeof products>(obfuscatedProducts), [])
}

function ProductCard({ product, onAddToCart, index }: { product: any; onAddToCart: (p: any) => void; index: number }) {
  const { t, language } = useLanguage()
  const [isHovered, setIsHovered] = useState(false)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [fullscreenPlaying, setFullscreenPlaying] = useState(true)
  const [fullscreenMuted, setFullscreenMuted] = useState(true) // Start muted
  const [isPlaying, setIsPlaying] = useState(false)
  const [isMuted, setIsMuted] = useState(true) // Start muted by default
  
  // Global audio management for this product
  const productVideoAudio = useGlobalVideoAudio(`product-${product.id}`)
  const fullscreenVideoAudio = useGlobalVideoAudio(`product-fullscreen-${product.id}`)
  
  const videoRef = useRef<HTMLVideoElement>(null)
  const fullscreenVideoRef = useRef<HTMLVideoElement>(null)
  
  // Get translated product data
  const productName = t(product.nameKey) || product.nameKey
  const productDesc = t(product.descKey) || product.descKey
  const productCategory = t(product.catKey) || product.catKey
  const productBadge = product.badgeKey ? t(product.badgeKey) : null

  const handleMouseEnter = () => {
    setIsHovered(true)
    if (videoRef.current) {
      productVideoAudio.setVideoRef(videoRef.current)
      videoRef.current.currentTime = 0 // Start from beginning
      videoRef.current.muted = true // Always start muted
      videoRef.current.play().catch(() => {})
      setIsPlaying(true)
    }
  }

  const handleMouseLeave = () => {
    setIsHovered(false)
    if (videoRef.current) {
      productVideoAudio.pause()
      videoRef.current.pause()
      videoRef.current.currentTime = 0
      setIsPlaying(false)
    }
  }

  const handleMuteClick = (e: React.MouseEvent) => {
    e.stopPropagation()
    if (videoRef.current) {
      const newMuted = !isMuted
      setIsMuted(newMuted)
      // Directly set muted property on the video element
      videoRef.current.muted = newMuted
      // Set volume to max when unmuting
      if (!newMuted) {
        videoRef.current.volume = 1.0
        productVideoAudio.claimAudio()
        videoRef.current.play().catch(console.error)
      }
    }
  }

  const handlePlayPauseClick = (e: React.MouseEvent) => {
    e.stopPropagation()
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause()
        setIsPlaying(false)
      } else {
        videoRef.current.play().catch(() => {})
        setIsPlaying(true)
      }
    }
  }

  const handleFullscreenClick = (e: React.MouseEvent) => {
    e.stopPropagation()
    setIsFullscreen(true)
    setFullscreenPlaying(true)
    setFullscreenMuted(true) // Start fullscreen muted
  }

  const closeFullscreen = () => {
    setIsFullscreen(false)
    setFullscreenPlaying(true)
    setFullscreenMuted(true)
    fullscreenVideoAudio.releaseAudio()
  }

  const toggleFullscreenPlayPause = (e: React.MouseEvent) => {
    e.stopPropagation()
    if (fullscreenVideoRef.current) {
      if (fullscreenPlaying) {
        fullscreenVideoRef.current.pause()
        setFullscreenPlaying(false)
      } else {
        fullscreenVideoRef.current.play().catch(() => {})
        setFullscreenPlaying(true)
      }
    }
  }

  const toggleFullscreenMute = (e: React.MouseEvent) => {
    e.stopPropagation()
    if (fullscreenVideoRef.current) {
      const newMuted = !fullscreenMuted
      setFullscreenMuted(newMuted)
      // Directly set muted property on the video element
      fullscreenVideoRef.current.muted = newMuted
      // Set volume to max when unmuting
      if (!newMuted) {
        fullscreenVideoRef.current.volume = 1.0
        fullscreenVideoAudio.claimAudio()
        fullscreenVideoRef.current.play().catch(console.error)
      }
    }
  }

  const getBadgeColor = (badgeKey: string) => {
    switch (badgeKey) {
      case 'badgePopular': return 'bg-gradient-to-r from-social-warm to-cyber-pink text-white'
      case 'badgeNew': return 'bg-gradient-to-r from-cyber-green to-cyber-blue text-white'
      case 'badgeExclusive': return 'bg-gradient-to-r from-cyber-purple to-cyber-pink text-white'
      case 'badgeFeatured': return 'bg-gradient-to-r from-cyber-pink to-social-warm text-white'
      default: return 'bg-gradient-to-r from-cyber-pink to-social-warm text-white'
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.015, duration: 0.2 }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="group cursor-pointer relative"
    >
      {/* Card Container */}
      <div className="glass-card-strong overflow-visible transition-all duration-500 relative">
        {/* Video/Image Section - Protrudes like a screen on hover */}
        <div className={`relative aspect-square transition-all duration-500 ${
          isHovered 
            ? 'z-20 -mx-1 -mt-1 rounded-xl shadow-lg shadow-black/30' 
            : 'rounded-t-[28px]'
        }`}>
          <div className="relative w-full h-full overflow-hidden rounded-[inherit]">
          {/* Static Image */}
          <img
            src={product.image}
            alt={product.name}
            className={`w-full h-full object-cover transition-all duration-500 ${
              isHovered ? 'opacity-0 scale-110' : 'opacity-100'
            }`}
            draggable="false"
            onContextMenu={(e) => e.preventDefault()}
          />
          
          {/* Video Preview */}
          <div className={`absolute inset-0 transition-all duration-500 ${
            isHovered ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
          }`}>
            <video
              ref={videoRef}
              src={product.video}
              className="w-full h-full object-cover"
              loop
              playsInline
              preload="metadata"
              onLoadedMetadata={(e) => {
                // Start muted when video loads
                const video = e.target as HTMLVideoElement
                video.muted = true
                video.volume = 1.0
              }}
              onTimeUpdate={(e) => {
                // Limit preview to 2 minutes (120 seconds)
                const video = e.target as HTMLVideoElement
                if (video.currentTime >= 120) {
                  video.currentTime = 0 // Loop back to start
                }
              }}
            />
            
            {/* Subtle screen reflection */}
            <div className={`absolute inset-0 bg-gradient-to-br from-white/5 via-transparent to-transparent pointer-events-none transition-opacity duration-500 ${
              isHovered ? 'opacity-100' : 'opacity-0'
            }`}></div>
          </div>

          {/* Category Badge - Top Right */}
          <div className={`absolute top-2 right-2 z-20 transition-opacity duration-300 ${isHovered ? 'opacity-0' : 'opacity-100'}`}>
            <span className={`px-2.5 py-1.5 bg-black/60 backdrop-blur-sm text-white text-[10px] font-medium rounded-lg border border-white/20 ${language === 'ar' ? 'arabic-text' : ''}`}>
              {productCategory}
            </span>
          </div>

          {/* Special Badge */}
          {productBadge && (
            <div className={`absolute top-2 left-2 z-20 transition-opacity duration-300 ${isHovered ? 'opacity-0' : 'opacity-100'}`}>
              <span className={`px-2 py-1 text-[9px] font-bold rounded-lg ${getBadgeColor(product.badgeKey)} ${language === 'ar' ? 'arabic-text' : ''}`}>
                {productBadge}
              </span>
            </div>
          )}

          {/* Gradient overlay */}
          <div className={`absolute inset-0 bg-gradient-to-t from-ocean-deep via-transparent to-transparent transition-opacity duration-300 pointer-events-none ${isHovered ? 'opacity-0' : 'opacity-100'}`}></div>
          
          {/* Watermark Logo */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10">
            <div className="text-center opacity-40">
              <p className={`text-white text-[10px] font-bold drop-shadow-lg ${language === 'ar' ? 'arabic-heading' : ''}`}>{language === 'ar' ? 'تيكساسوفت' : 'TIXASoft'}</p>
              <p className="text-white text-[8px] font-semibold tracking-wider drop-shadow-lg">TIXASOFT</p>
            </div>
          </div>
          
          {/* Video Controls */}
          {isHovered && (
            <div className="absolute bottom-3 right-3 z-30 flex gap-2">
              <div
                onClick={handlePlayPauseClick}
                className="p-2 bg-black/70 backdrop-blur-sm rounded-full text-white hover:bg-black/90 transition-all border border-white/20 cursor-pointer"
              >
                {isPlaying ? <Pause size={14} /> : <Play size={14} />}
              </div>
              <div
                onClick={handleFullscreenClick}
                className="p-2 bg-black/70 backdrop-blur-sm rounded-full text-white hover:bg-black/90 transition-all border border-white/20 cursor-pointer"
              >
                <Maximize size={14} />
              </div>
              <div
                onClick={handleMuteClick}
                className={`p-2 ${!isMuted ? 'bg-cyan-500/70 border-cyan-400/60' : 'bg-black/70 border-white/20'} backdrop-blur-sm rounded-full text-white hover:bg-black/90 transition-all border cursor-pointer`}
              >
                {isMuted ? <VolumeX size={14} /> : <Volume2 size={14} />}
              </div>
            </div>
          )}
          </div>

        </div>

        {/* Info Section */}
        <div className="p-3">
          <h3 className={`text-[11px] font-bold text-white mb-1 truncate group-hover:text-cyber-pink transition-colors ${language === 'ar' ? 'arabic-heading text-right' : 'text-left'}`}>{productName}</h3>
          <p className={`text-[9px] text-gray-400 mb-2 line-clamp-2 leading-relaxed ${language === 'ar' ? 'arabic-text text-right' : 'text-left'}`}>{productDesc}</p>
          
          {/* Price Row */}
          <div className="flex items-center justify-end gap-2 mb-2">
            <div className="px-3 py-1.5 bg-gradient-to-l from-cyber-green/20 to-cyber-green/10 border border-cyber-green/30 rounded-lg">
              <span className="text-cyber-green text-sm font-bold">${product.price.toFixed(0)}</span>
            </div>
            {product.originalPrice && (
              <span className="text-gray-500 text-[10px] line-through">${product.originalPrice}</span>
            )}
          </div>
          
          {/* Add to Cart Button */}
          <button
            onClick={(e) => { e.stopPropagation(); onAddToCart(product) }}
            className={`w-full py-2.5 text-[10px] font-bold bg-gradient-to-l from-cyber-pink/10 to-social-warm/10 border border-cyber-pink/30 text-cyber-pink rounded-xl hover:from-cyber-pink/20 hover:to-social-warm/20 hover:border-cyber-pink/50 transition-all duration-300 flex items-center justify-center gap-2 ${language === 'ar' ? 'arabic-text' : ''}`}
          >
            <ShoppingCart size={12} />
            {t('addToCart')}
          </button>
        </div>
      </div>

      {/* Fullscreen Video Modal with Watermark */}
      <AnimatePresence>
        {isFullscreen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[9999] bg-black flex items-center justify-center"
            onClick={closeFullscreen}
          >
            {/* Video */}
            <video
              ref={fullscreenVideoRef}
              src={product.video}
              className="w-full h-full object-contain"
              autoPlay
              loop
              playsInline
              onLoadedMetadata={(e) => {
                // Start muted when video loads
                const video = e.target as HTMLVideoElement
                video.muted = true
                video.volume = 1.0
              }}
              onTimeUpdate={(e) => {
                // Limit fullscreen video to 2 minutes (120 seconds)
                const video = e.target as HTMLVideoElement
                if (video.currentTime >= 120) {
                  video.currentTime = 0 // Loop back to start
                }
              }}
            />
            
            {/* Watermark Logo - Center */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="text-center opacity-30">
                <p className={`text-white text-4xl font-bold drop-shadow-lg ${language === 'ar' ? 'arabic-heading' : ''}`}>{language === 'ar' ? 'تيكساسوفت' : 'TIXASoft'}</p>
                <p className="text-white text-2xl font-semibold tracking-widest drop-shadow-lg mt-2">TIXASOFT</p>
              </div>
            </div>

            {/* Close Button */}
            <button
              onClick={closeFullscreen}
              className="absolute top-4 right-4 p-3 bg-black/50 backdrop-blur-sm rounded-full text-white hover:bg-black/70 transition-all border border-white/20 hover:border-white/40"
            >
              <X size={24} />
            </button>

            {/* Controls */}
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-4">
              <button
                onClick={toggleFullscreenPlayPause}
                className="p-4 bg-black/50 backdrop-blur-sm rounded-full text-white hover:bg-black/70 transition-all border border-white/20 hover:border-white/40"
              >
                {fullscreenPlaying ? <Pause size={24} /> : <Play size={24} />}
              </button>
              <button
                onClick={toggleFullscreenMute}
                className={`p-4 ${!fullscreenMuted ? 'bg-cyan-500/50 border-cyan-400/60' : 'bg-black/50 border-white/20'} backdrop-blur-sm rounded-full text-white hover:bg-black/70 transition-all border hover:border-white/40`}
              >
                {fullscreenMuted ? <VolumeX size={24} /> : <Volume2 size={24} />}
              </button>
            </div>

            {/* Product Name */}
            <div className={`absolute bottom-8 right-8 ${language === 'ar' ? 'text-right' : 'text-left'}`}>
              <p className={`text-white text-lg font-bold ${language === 'ar' ? 'arabic-heading' : ''}`}>{productName}</p>
              <p className="text-cyber-green text-xl font-bold">${product.price.toFixed(0)}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export { ProductCard, ContentProtection }
export const allProducts = products
export { obfuscatedProducts }

'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { Play, Pause, VolumeX, Volume2, Maximize, Minimize, X, Download } from 'lucide-react'
import { useState, useRef, useEffect } from 'react'
import { useLanguage } from '@/contexts/LanguageContext'

export default function FloatingAd() {
  const [isPlaying, setIsPlaying] = useState(true)
  const [isMuted, setIsMuted] = useState(true)
  const [showSkipButton, setShowSkipButton] = useState(false)
  const [isMinimized, setIsMinimized] = useState(false)
  const [isAnimating, setIsAnimating] = useState(false)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [timeLeft, setTimeLeft] = useState(30)
  const [currentAdIndex, setCurrentAdIndex] = useState(0)
  const [isReopened, setIsReopened] = useState(false)
  const [savedVideoTime, setSavedVideoTime] = useState(0)
  const [savedAdIndex, setSavedAdIndex] = useState(0)
  const [isVisible, setIsVisible] = useState(false)
  const [showDownloadPopup, setShowDownloadPopup] = useState(false)
  const { t, language } = useLanguage()
  
  // Video refs for better performance
  const videoRef = useRef<HTMLVideoElement>(null)
  const tabletVideoRef = useRef<HTMLVideoElement>(null)
  const miniVideoRef = useRef<HTMLVideoElement>(null)
  const fullscreenVideoRef = useRef<HTMLVideoElement>(null)
  const popupRef = useRef<HTMLDivElement>(null)

  // Lazy load the ad after 1 second to improve initial page load
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true)
    }, 1000)
    return () => clearTimeout(timer)
  }, [])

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

  // Multiple ad variations - Using local video
  const adVariations = [
    {
      video: '/videos/ad-video.mp4',
      title: t('adTitle'),
      description: t('adDescription'),
      action: t('adAction'),
      duration: 15
    },
    {
      video: '/videos/ad-video.mp4',
      title: t('adTitle'),
      description: t('adDescription'),
      action: t('adAction'),
      duration: 15
    },
    {
      video: '/videos/ad-video.mp4',
      title: t('adTitle'),
      description: t('adDescription'),
      action: t('adAction'),
      duration: 15
    }
  ]

  const currentAd = adVariations[currentAdIndex]

  // Timer for skip button
  useEffect(() => {
    if (!isMinimized) {
      setTimeLeft(currentAd.duration)
      setShowSkipButton(false)
      
      const timer = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            setShowSkipButton(true)
            clearInterval(timer)
            return 0
          }
          return prev - 1
        })
      }, 1000)

      return () => clearInterval(timer)
    }
  }, [currentAdIndex, isMinimized, currentAd.duration])

  // Video controls
  useEffect(() => {
    if (!isVisible) return

    const allVideoRefs = [videoRef, tabletVideoRef, miniVideoRef, fullscreenVideoRef]

    allVideoRefs.forEach((ref) => {
      if (ref.current) {
        if (ref === videoRef && isReopened && currentAdIndex === savedAdIndex && savedVideoTime > 0) {
          ref.current.currentTime = savedVideoTime
          setIsReopened(false)
        }
        
        if (isPlaying) {
          ref.current.play().catch(() => {})
        } else {
          ref.current.pause()
        }
        
        ref.current.muted = isMuted
      }
    })
  }, [isPlaying, isMuted, currentAdIndex, isReopened, savedVideoTime, savedAdIndex, isMinimized, isVisible])

  const togglePlayPause = () => {
    setIsPlaying(!isPlaying)
  }

  const toggleMute = () => {
    setIsMuted(!isMuted)
  }
  const handleSkipAd = () => {
    if (videoRef.current) {
      setSavedVideoTime(videoRef.current.currentTime)
      setSavedAdIndex(currentAdIndex)
    }
    
    setIsAnimating(true)
    // Shorter, smoother transition
    setTimeout(() => {
      setIsMinimized(true)
      setIsAnimating(false)
    }, 800)
  }

  const handleReopenAd = () => {
    setIsMinimized(false)
    setIsReopened(true)
    setShowSkipButton(false)
    setTimeLeft(currentAd.duration)
  }

  const toggleFullscreen = () => {
    setIsFullscreen(!isFullscreen)
  }

  if (!isVisible) {
    return null
  }

  return (
    <>
      {/* Floating Ad Card */}
      <AnimatePresence mode="wait">
      {!isMinimized && (
        <motion.div
          initial={{ opacity: 0, x: 120, scale: 0.8, y: 20 }}
          animate={{ 
            opacity: isAnimating ? 0 : 1,
            x: isAnimating ? 100 : 0,
            y: isAnimating ? -200 : 0,
            scale: isAnimating ? 0.3 : 1,
            rotate: isAnimating ? 8 : 0,
          }}
          exit={{
            opacity: 0,
            x: 100,
            y: -200,
            scale: 0.3,
            rotate: 8,
            transition: {
              duration: 0.8,
              ease: [0.4, 0, 0.2, 1]
            }
          }}
          whileHover={{ 
            scale: isAnimating ? 0.3 : 1.02,
            y: isAnimating ? -200 : -6,
            transition: { duration: 0.3, ease: "easeOut" }
          }}
          transition={{ 
            delay: isAnimating ? 0 : 0.3, 
            duration: isAnimating ? 0.8 : 0.8,
            ease: [0.4, 0, 0.2, 1],
          }}
          className="fixed bottom-6 right-6 z-30 w-[360px] max-w-[calc(100vw-3rem)]"
          style={{
            transformOrigin: "top right"
          }}
        >
          <motion.div className="relative group">
            {/* Music App Background */}
            <div className="absolute inset-0 rounded-2xl overflow-hidden">
              {/* Base gradient - Music themed purple/pink */}
              <div className="absolute inset-0 bg-gradient-to-br from-purple-900/95 via-pink-900/90 to-violet-900/95" />
              
              {/* Music-themed decorative elements */}
              <div className="absolute inset-0">
                {/* Vinyl record effect - Smaller */}
                <div className="absolute -top-8 -right-8 w-32 h-32 rounded-full bg-gradient-to-br from-slate-800/30 to-slate-900/50 border-2 border-slate-700/20">
                  <div className="absolute inset-3 rounded-full bg-gradient-to-br from-purple-600/15 to-pink-600/15 border border-purple-500/15"></div>
                  <div className="absolute inset-[45%] rounded-full bg-slate-900/60"></div>
                </div>
                
                {/* Sound wave lines - Smaller */}
                <div className="absolute bottom-0 left-0 right-0 h-16 flex items-end justify-center gap-1 opacity-15">
                  {[...Array(15)].map((_, i) => (
                    <motion.div
                      key={i}
                      className="w-1 bg-gradient-to-t from-pink-400 to-purple-400 rounded-full"
                      animate={{ height: [8, 24 + Math.random() * 32, 8] }}
                      transition={{ duration: 0.8 + Math.random() * 0.5, repeat: Infinity, delay: i * 0.05 }}
                    />
                  ))}
                </div>
                
                {/* Music notes floating - Smaller */}
                <motion.div 
                  className="absolute top-16 left-6 text-lg opacity-15"
                  animate={{ y: [-3, 3, -3], rotate: [-3, 3, -3] }}
                  transition={{ duration: 3, repeat: Infinity }}
                >
                  ♪
                </motion.div>
                <motion.div 
                  className="absolute top-24 right-8 text-base opacity-10"
                  animate={{ y: [3, -3, 3], rotate: [3, -3, 3] }}
                  transition={{ duration: 4, repeat: Infinity }}
                >
                  ♫
                </motion.div>
              </div>
              
              {/* Overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-purple-900/40" />
            </div>

            {/* Border with glow */}
            <div className="absolute inset-0 rounded-2xl border border-purple-500/30" />
            <div className="absolute inset-0 rounded-2xl shadow-[0_0_30px_rgba(168,85,247,0.15)]" />

            {/* Content */}
            <div className="relative rounded-2xl bg-gradient-to-br from-purple-900/20 via-pink-900/10 to-violet-900/20 backdrop-blur-xl">
              
              {/* Header */}
              <div className="relative z-20 p-4 pb-2">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-2">
                    {/* Music icon */}
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-pink-500 to-purple-600 flex items-center justify-center shadow-lg">
                      <span className="text-white text-sm">🎵</span>
                    </div>
                    <h2 className={`text-xl font-bold text-transparent bg-gradient-to-r from-pink-300 via-purple-300 to-violet-300 bg-clip-text ${language === 'ar' ? 'arabic-heading' : ''}`}>
                      {currentAd.title}
                    </h2>
                  </div>
                  
                  {showSkipButton ? (
                    <motion.button
                      onClick={handleSkipAd}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className={`px-3 py-1.5 text-xs text-slate-300 hover:text-white bg-slate-800/60 hover:bg-slate-700/80 rounded-lg border border-slate-600/40 hover:border-slate-500/60 transition-all duration-200 font-medium backdrop-blur-sm ${language === 'ar' ? 'arabic-text' : ''}`}
                    >
                      {t('adSkip')}
                    </motion.button>
                  ) : (
                    <div className={`px-3 py-1.5 text-xs text-slate-400 bg-slate-800/40 rounded-lg border border-slate-700/40 font-medium ${language === 'ar' ? 'arabic-text' : ''}`}>
                      {timeLeft}s
                    </div>
                  )}
                </div>
              </div>

              {/* Content Layout */}
              <div className="relative z-10 px-4 pb-4">
                {/* Tablet Mockup - Full Width */}
                <div className="w-full mb-3">
                  <motion.div 
                    className="relative group/mockup"
                    whileHover={{ 
                      scale: 1.01,
                      transition: { duration: 0.3, ease: "easeOut" }
                    }}
                  >
                    {/* Tablet Frame */}
                    <div 
                      className="relative w-full bg-gradient-to-br from-slate-700/95 via-slate-600/90 to-slate-800/95 rounded-xl p-1 shadow-xl border border-slate-500/40"
                      style={{ 
                        boxShadow: '0 25px 50px rgba(0, 0, 0, 0.5), 0 0 30px rgba(6, 182, 212, 0.1), inset 0 1px 0 rgba(255,255,255,0.1)'
                      }}
                    >
                      {/* Camera notch */}
                      <div className="absolute top-2 left-1/2 transform -translate-x-1/2 w-1.5 h-1.5 bg-slate-900/80 rounded-full border border-slate-600/50 z-20">
                        <div className="absolute inset-0.5 bg-slate-700/50 rounded-full"></div>
                      </div>
                      
                      {/* Screen */}
                      <div className="w-full aspect-video bg-gradient-to-br from-slate-900/98 to-black/98 rounded-lg overflow-hidden relative border border-slate-700/40">
                        {/* Status Bar */}
                        <div className="absolute top-0 left-0 right-0 h-4 bg-slate-900/70 z-10 flex items-center justify-between px-2 backdrop-blur-sm">
                          <div className="flex items-center gap-1">
                            <div className="w-1 h-1 bg-cyan-400 rounded-full" />
                            <div className="w-1 h-1 bg-purple-400 rounded-full" />
                            <div className="w-1 h-1 bg-pink-400 rounded-full" />
                          </div>
                          <div className="text-slate-300 text-[8px] font-medium">9:41</div>
                          <div className="flex items-center gap-1.5">
                            <div className="text-slate-400 text-[7px]">WiFi</div>
                            <div className="w-4 h-2 border border-green-400/60 rounded-sm bg-gradient-to-r from-green-400/80 to-cyan-400/80"></div>
                          </div>
                        </div>
                        
                        {/* Video Content */}
                        <div className="absolute inset-0 top-4">
                          <video
                            ref={tabletVideoRef}
                            src={currentAd.video}
                            className="w-full h-full object-cover"
                            loop
                            playsInline
                            autoPlay
                            key={`tablet-${currentAdIndex}`}
                          />
                          
                          {/* Video Controls - Left Side with Hover Effect */}
                          <div className="absolute bottom-3 left-2 flex flex-col items-center gap-1.5 bg-black/60 backdrop-blur-sm rounded-full px-1.5 py-1.5 border border-white/20 shadow-lg transition-all duration-300 ease-out group-hover/mockup:px-2 group-hover/mockup:py-2 group-hover/mockup:gap-2">
                            <div
                              onClick={togglePlayPause}
                              className="w-6 h-6 group-hover/mockup:w-7 group-hover/mockup:h-7 bg-black/70 hover:bg-black/90 rounded-full flex items-center justify-center transition-all duration-300 border border-white/20 hover:border-white/40 cursor-pointer"
                            >
                              {isPlaying ? (
                                <Pause className="w-3 h-3 group-hover/mockup:w-3.5 group-hover/mockup:h-3.5 text-white transition-all duration-300" />
                              ) : (
                                <Play className="w-3 h-3 group-hover/mockup:w-3.5 group-hover/mockup:h-3.5 text-white ml-0.5 transition-all duration-300" />
                              )}
                            </div>
                            <div
                              onClick={toggleMute}
                              className={`w-6 h-6 group-hover/mockup:w-7 group-hover/mockup:h-7 ${!isMuted ? 'bg-cyan-500/70 border-cyan-400/60' : 'bg-black/70 border-white/20'} hover:bg-black/90 rounded-full flex items-center justify-center transition-all duration-300 border hover:border-white/40 cursor-pointer`}
                            >
                              {isMuted ? (
                                <VolumeX className="w-3 h-3 group-hover/mockup:w-3.5 group-hover/mockup:h-3.5 text-white transition-all duration-300" />
                              ) : (
                                <Volume2 className="w-3 h-3 group-hover/mockup:w-3.5 group-hover/mockup:h-3.5 text-white transition-all duration-300" />
                              )}
                            </div>
                            <div
                              onClick={toggleFullscreen}
                              className="w-6 h-6 group-hover/mockup:w-7 group-hover/mockup:h-7 bg-black/70 hover:bg-black/90 rounded-full flex items-center justify-center transition-all duration-300 border border-white/20 hover:border-white/40 cursor-pointer"
                            >
                              <Maximize className="w-3 h-3 group-hover/mockup:w-3.5 group-hover/mockup:h-3.5 text-white transition-all duration-300" />
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      {/* Home Button/Indicator */}
                      <div className="absolute bottom-1.5 left-1/2 transform -translate-x-1/2 w-12 h-0.5 bg-gradient-to-r from-slate-500/60 via-slate-400/80 to-slate-500/60 rounded-full"></div>
                    </div>
                  </motion.div>
                </div>
                
                {/* Description Text - Below Mockup */}
                <div className="mb-3">
                  <p className={`text-slate-300 text-xs leading-relaxed opacity-90 text-center ${language === 'ar' ? 'arabic-text' : ''}`}>
                    {currentAd.description}
                  </p>
                </div>



                {/* Full-width Action Button */}
                <div className="relative">
                  <motion.button
                    onClick={() => setShowDownloadPopup(true)}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="relative flex items-center justify-center gap-2 w-full bg-gradient-to-r from-pink-500/25 to-purple-500/25 hover:from-pink-500/35 hover:to-purple-500/35 text-white text-sm font-bold py-3 px-4 rounded-lg transition-all duration-300 group backdrop-blur-sm border border-pink-400/30 hover:border-pink-400/50 overflow-hidden shadow-lg hover:shadow-pink-400/20"
                  >
                    <Download size={16} className="group-hover:scale-110 transition-transform text-pink-400 relative z-10" />
                    <span className={`relative z-10 ${language === 'ar' ? 'arabic-text' : ''}`}>{currentAd.action}</span>
                  </motion.button>

                  {/* Download Popup */}
                  <AnimatePresence>
                    {showDownloadPopup && (
                      <motion.div
                        ref={popupRef}
                        initial={{ opacity: 0, scale: 0.9, y: -10 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: -10 }}
                        className="absolute bottom-full left-0 right-0 mb-2 p-3 bg-slate-900/95 rounded-lg border border-cyan-400/30 z-50 shadow-2xl backdrop-blur-xl"
                      >
                        <div className="flex items-center justify-between mb-2">
                          <span className={`text-white font-medium text-sm ${language === 'ar' ? 'arabic-text' : ''}`}>{t('chooseOS')}</span>
                          <button
                            onClick={() => setShowDownloadPopup(false)}
                            className="text-gray-400 hover:text-white transition-colors"
                          >
                            <X size={18} />
                          </button>
                        </div>
                        <div className="flex gap-2">
                          <motion.a
                            href="#"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="flex-1 py-2 px-3 rounded-lg font-medium transition-all duration-300 bg-gradient-to-r from-[#3DDC84] to-[#2BA76F] hover:from-[#45E394] hover:to-[#35B77F] text-white flex items-center justify-center gap-1 shadow-lg hover:shadow-[#3DDC84]/30 text-sm"
                          >
                            Android
                          </motion.a>
                          <motion.a
                            href="#"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="flex-1 py-2 px-3 rounded-lg font-medium transition-all duration-300 bg-gradient-to-r from-gray-700 to-gray-900 hover:from-gray-600 hover:to-gray-800 text-white flex items-center justify-center gap-1 shadow-lg hover:shadow-gray-700/30 text-sm"
                          >
                            iOS
                          </motion.a>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
      </AnimatePresence>
      {/* Minimized Ad Card - Smaller with Mockup */}
      <AnimatePresence>
      {isMinimized && (
        <motion.div
          initial={{ opacity: 0, x: 50, scale: 0.5, y: 50 }}
          animate={{ opacity: 0.95, x: 0, scale: 1, y: 0 }}
          exit={{ opacity: 0, x: 50, scale: 0.5 }}
          transition={{ 
            duration: 0.6, 
            ease: [0.4, 0, 0.2, 1],
            delay: 0.1
          }}
          whileHover={{ 
            opacity: 1, 
            scale: 1.05, 
            y: -3,
            transition: { duration: 0.2, ease: "easeOut" }
          }}
          className="fixed top-20 right-4 z-30 w-32"
        >
          <motion.div className="relative group/mini">
            {/* Music App Background */}
            <div className="absolute inset-0 rounded-lg overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-900/90 via-pink-900/85 to-violet-900/90"></div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-purple-900/30"></div>
            </div>

            {/* Border with glow */}
            <div className="absolute inset-0 rounded-lg border border-purple-500/30"></div>

            {/* Content */}
            <motion.div className="relative rounded-lg backdrop-blur-sm p-2">
              {/* Header - Compact */}
              <div className="flex items-center gap-1 mb-1.5">
                <span className="text-xs">🎵</span>
                <span className={`text-[10px] text-transparent bg-gradient-to-r from-pink-300 to-purple-300 bg-clip-text font-semibold truncate ${language === 'ar' ? 'arabic-heading' : ''}`}>
                  {currentAd.title}
                </span>
              </div>

              {/* Mini Phone Mockup */}
              <div className="relative mb-1.5">
                <div className="relative w-full bg-gradient-to-br from-slate-700/95 via-slate-600/90 to-slate-800/95 rounded-md p-0.5 shadow-lg border border-slate-500/40">
                  {/* Camera notch */}
                  <div className="absolute top-1 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-slate-900/80 rounded-full z-20"></div>
                  
                  {/* Screen */}
                  <div className="w-full aspect-video bg-slate-900/98 rounded-sm overflow-hidden relative">
                    <video
                      ref={miniVideoRef}
                      src={currentAd.video}
                      className="w-full h-full object-cover"
                      loop
                      muted
                      playsInline
                      autoPlay
                      key={`mini-${currentAdIndex}`}
                    />
                  </div>
                  
                  {/* Home indicator */}
                  <div className="absolute bottom-0.5 left-1/2 transform -translate-x-1/2 w-6 h-0.5 bg-slate-400/60 rounded-full"></div>
                </div>
              </div>

              {/* Video Controls - Under Mockup */}
              <div className="flex items-center justify-center gap-1.5 mb-1.5">
                <div
                  onClick={togglePlayPause}
                  className="w-5 h-5 bg-black/70 hover:bg-black/90 rounded-full flex items-center justify-center transition-all duration-200 border border-white/20 hover:border-white/40 cursor-pointer"
                >
                  {isPlaying ? (
                    <Pause className="w-2.5 h-2.5 text-white" />
                  ) : (
                    <Play className="w-2.5 h-2.5 text-white ml-0.5" />
                  )}
                </div>
                <div
                  onClick={toggleMute}
                  className={`w-5 h-5 ${!isMuted ? 'bg-cyan-500/70 border-cyan-400/60' : 'bg-black/70 border-white/20'} hover:bg-black/90 rounded-full flex items-center justify-center transition-all duration-200 border hover:border-white/40 cursor-pointer`}
                >
                  {isMuted ? (
                    <VolumeX className="w-2.5 h-2.5 text-white" />
                  ) : (
                    <Volume2 className="w-2.5 h-2.5 text-white" />
                  )}
                </div>
                <div
                  onClick={toggleFullscreen}
                  className="w-5 h-5 bg-black/70 hover:bg-black/90 rounded-full flex items-center justify-center transition-all duration-200 border border-white/20 hover:border-white/40 cursor-pointer"
                >
                  <Maximize className="w-2.5 h-2.5 text-white" />
                </div>
              </div>

              {/* Action Buttons - Compact */}
              <div className="space-y-1">
                <button
                  onClick={() => setShowDownloadPopup(true)}
                  className={`flex items-center justify-center gap-1 w-full bg-gradient-to-r from-pink-500/30 to-purple-500/30 hover:from-pink-500/40 hover:to-purple-500/40 text-white text-[9px] font-semibold py-1.5 px-2 rounded transition-all duration-200 border border-pink-400/35 hover:border-pink-400/55 ${language === 'ar' ? 'arabic-text' : ''}`}
                >
                  <Download size={10} className="text-pink-400" />
                  {currentAd.action}
                </button>
                
                <button
                  onClick={handleReopenAd}
                  className={`block w-full bg-slate-800/50 hover:bg-slate-700/70 text-slate-300 hover:text-white text-[8px] font-medium py-1 px-2 rounded transition-all duration-200 text-center border border-slate-600/35 hover:border-slate-500/55 ${language === 'ar' ? 'arabic-text' : ''}`}
                >
                  {t('adReopen')}
                </button>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      )}
      </AnimatePresence>

      {/* Fullscreen Modal */}
      {isFullscreen && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="fixed inset-0 z-50 bg-gradient-to-br from-black via-slate-900/95 to-black flex items-center justify-center"
        >
          <div className="relative w-full h-full flex">
            <div className="relative flex-1 flex items-center justify-center">
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.2, duration: 0.5 }}
                className="relative w-full h-full max-w-5xl max-h-[80vh] rounded-2xl overflow-hidden shadow-2xl"
              >
                <video
                  ref={fullscreenVideoRef}
                  src={currentAd.video}
                  className="w-full h-full object-cover"
                  loop
                  muted
                  playsInline
                  autoPlay
                  controls={false}
                />
              </motion.div>
            </div>
          </div>

          {/* Close Button */}
          <button
            onClick={toggleFullscreen}
            className="absolute top-4 right-4 p-3 bg-black/50 backdrop-blur-sm rounded-full text-white hover:bg-black/70 transition-all border border-white/20 hover:border-white/40"
          >
            <X size={24} />
          </button>

          {/* Controls */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-4">
            <button
              onClick={togglePlayPause}
              className="p-4 bg-black/50 backdrop-blur-sm rounded-full text-white hover:bg-black/70 transition-all border border-white/20 hover:border-white/40"
            >
              {isPlaying ? <Pause size={24} /> : <Play size={24} />}
            </button>
            <button
              onClick={toggleMute}
              className={`p-4 ${!isMuted ? 'bg-cyan-500/50 border-cyan-400/60' : 'bg-black/50 border-white/20'} backdrop-blur-sm rounded-full text-white hover:bg-black/70 transition-all border hover:border-white/40`}
            >
              {isMuted ? <VolumeX size={24} /> : <Volume2 size={24} />}
            </button>
          </div>
        </motion.div>
      )}
    </>
  )
}
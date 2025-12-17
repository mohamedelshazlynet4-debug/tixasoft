'use client'

import { useState, useEffect, useRef, useCallback } from 'react'

// Global state for video audio management
let globalActiveVideoId: string | null = null
let globalAudioListeners: Set<(activeId: string | null) => void> = new Set()

export function useGlobalVideoAudio(videoId: string) {
  const [isActiveAudio, setIsActiveAudio] = useState(false)
  const videoRef = useRef<HTMLVideoElement>(null)
  const listenerRef = useRef<(activeId: string | null) => void>()

  // Create listener function
  useEffect(() => {
    const listener = (activeId: string | null) => {
      setIsActiveAudio(activeId === videoId)
    }
    listenerRef.current = listener
    globalAudioListeners.add(listener)
    
    // Set initial state
    setIsActiveAudio(globalActiveVideoId === videoId)

    return () => {
      if (listenerRef.current) {
        globalAudioListeners.delete(listenerRef.current)
      }
    }
  }, [videoId])

  // Function to claim audio for this video
  const claimAudio = useCallback(() => {
    if (globalActiveVideoId !== videoId) {
      globalActiveVideoId = videoId
      // Notify all listeners
      globalAudioListeners.forEach(listener => listener(videoId))
    }
  }, [videoId])

  // Function to release audio
  const releaseAudio = useCallback(() => {
    if (globalActiveVideoId === videoId) {
      globalActiveVideoId = null
      // Notify all listeners
      globalAudioListeners.forEach(listener => listener(null))
    }
  }, [videoId])

  // Function to set video ref
  const setVideoRef = useCallback((video: HTMLVideoElement | null) => {
    if (videoRef.current) {
      videoRef.current = null
    }
    if (video) {
      videoRef.current = video
    }
  }, [])

  // Function to play with audio
  const playWithAudio = useCallback(() => {
    if (videoRef.current) {
      claimAudio()
      videoRef.current.muted = false
      videoRef.current.play().catch(() => {})
    }
  }, [claimAudio])

  // Function to play without audio
  const playMuted = useCallback(() => {
    if (videoRef.current) {
      videoRef.current.muted = true
      videoRef.current.play().catch(() => {})
    }
  }, [])

  // Function to pause
  const pause = useCallback(() => {
    if (videoRef.current) {
      videoRef.current.pause()
      if (isActiveAudio) {
        releaseAudio()
      }
    }
  }, [isActiveAudio, releaseAudio])

  // Function to toggle mute
  const toggleMute = useCallback(() => {
    if (videoRef.current) {
      if (videoRef.current.muted) {
        claimAudio()
        videoRef.current.muted = false
      } else {
        videoRef.current.muted = true
        if (isActiveAudio) {
          releaseAudio()
        }
      }
    }
  }, [claimAudio, releaseAudio, isActiveAudio])

  return {
    isActiveAudio,
    setVideoRef,
    playWithAudio,
    playMuted,
    pause,
    toggleMute,
    claimAudio,
    releaseAudio
  }
}
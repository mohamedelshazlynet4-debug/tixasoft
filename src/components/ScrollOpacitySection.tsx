'use client'

import { ReactNode } from 'react'
import { useScrollOpacity } from '@/hooks/useScrollOpacity'

interface ScrollOpacitySectionProps {
  children: ReactNode
  className?: string
}

export default function ScrollOpacitySection({ children, className = '' }: ScrollOpacitySectionProps) {
  const { opacity, elementRef } = useScrollOpacity()

  return (
    <div
      ref={elementRef}
      style={{ opacity }}
      className={`transition-opacity duration-300 ${className}`}
    >
      {children}
    </div>
  )
}

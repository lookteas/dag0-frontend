'use client'

import { useState, useEffect } from 'react'
import { useLanguage } from '@/contexts/LanguageContext'
import { ArrowUp } from 'lucide-react'

export default function BackToTop() {
  const { t } = useLanguage()
  const [isVisible, setIsVisible] = useState(false)
  const [isNearBottom, setIsNearBottom] = useState(false)

  useEffect(() => {
    const toggleVisibility = () => {
      const scrolled = window.pageYOffset
      const windowHeight = window.innerHeight
      const documentHeight = document.documentElement.scrollHeight
      
      // Show button when user has scrolled down 300px
      setIsVisible(scrolled > 300)
      
      // Show button when user is near bottom (within 200px of bottom)
      setIsNearBottom(scrolled + windowHeight > documentHeight - 200)
    }

    window.addEventListener('scroll', toggleVisibility)
    return () => window.removeEventListener('scroll', toggleVisibility)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    })
  }

  if (!isVisible) return null

  return (
    <button
      onClick={scrollToTop}
      className={`fixed z-50 p-3 bg-gradient-to-r from-dag-blue to-dag-green text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 active:scale-95 ${
        isNearBottom 
          ? 'bottom-20 right-6 md:bottom-8 md:right-8' 
          : 'bottom-8 right-6 md:bottom-8 md:right-8'
      }`}
      aria-label={t('backToTop')}
    >
      <ArrowUp size={24} />
    </button>
  )
}
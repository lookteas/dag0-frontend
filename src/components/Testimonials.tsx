'use client'

import { useState, useEffect } from 'react'
import { useLanguage } from '@/contexts/LanguageContext'
import { ChevronLeft, ChevronRight } from 'lucide-react'

const testimonials = [
  {
    name: "Alex Chen",
    role: "Full Stack Developer",
    company: "TechCorp",
    avatar: "https://avatars.githubusercontent.com/u/1?v=4",
    content: "dag0 transformed my career. Within 3 months, I went from Web2 developer to building DeFi protocols. The bridge approach made all the difference."
  },
  {
    name: "Sarah Liu",
    role: "Blockchain Engineer",
    company: "CryptoStartup",
    avatar: "https://avatars.githubusercontent.com/u/2?v=4",
    content: "The hands-on approach with real projects gave me the confidence to apply for Web3 jobs. Now I'm building the future of finance."
  },
  {
    name: "Mike Zhang",
    role: "Smart Contract Developer",
    company: "DAO Labs",
    avatar: "https://avatars.githubusercontent.com/u/3?v=4",
    content: "From zero blockchain knowledge to deploying production contracts. The DAG structure kept me motivated throughout the journey."
  }
]

function TypingText({ text, speed = 50 }: { text: string; speed?: number }) {
  const [displayText, setDisplayText] = useState('')
  const [showCursor, setShowCursor] = useState(true)

  useEffect(() => {
    let currentIndex = 0
    setDisplayText('')
    
    const interval = setInterval(() => {
      if (currentIndex <= text.length) {
        setDisplayText(text.slice(0, currentIndex))
        currentIndex++
      } else {
        clearInterval(interval)
        setShowCursor(false)
      }
    }, speed)

    return () => clearInterval(interval)
  }, [text, speed])

  return (
    <span>
      {displayText}
      {showCursor && <span className="animate-pulse">|</span>}
    </span>
  )
}

export default function Testimonials() {
  const { t } = useLanguage()
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isTyping, setIsTyping] = useState(true)

  const nextTestimonial = () => {
    setIsTyping(false)
    setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length)
      setIsTyping(true)
    }, 300)
  }

  const prevTestimonial = () => {
    setIsTyping(false)
    setTimeout(() => {
      setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
      setIsTyping(true)
    }, 300)
  }

  const currentTestimonial = testimonials[currentIndex]

  return (
    <section id="testimonials" className="py-20 px-6 bg-dag-black">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16 scroll-animate">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">{t('testimonials.title')}</h2>
          <p className="text-xl text-gray-400">{t('testimonials.subtitle')}</p>
        </div>

        <div className="relative">
          <div className="card text-center scroll-animate">
            {/* Avatar */}
            <div className="flex justify-center mb-6">
              <img
                src={currentTestimonial.avatar}
                alt={currentTestimonial.name}
                className="w-20 h-20 rounded-full border-2 border-dag-blue"
              />
            </div>

            {/* Content */}
            <div className="mb-6">
              <p className="text-lg text-gray-300 italic min-h-[120px]">
                {isTyping ? (
                  <TypingText text={currentTestimonial.content} />
                ) : (
                  currentTestimonial.content
                )}
              </p>
            </div>

            {/* Author Info */}
            <div>
              <h4 className="text-xl font-semibold text-dag-blue">{currentTestimonial.name}</h4>
              <p className="text-gray-400">{currentTestimonial.role}</p>
              <p className="text-sm text-gray-500">{currentTestimonial.company}</p>
            </div>
          </div>

          {/* Navigation Buttons */}
          <button
            onClick={prevTestimonial}
            className="absolute left-0 top-1/2 transform -translate-y-1/2 -translate-x-12 p-2 rounded-full bg-dag-black border border-gray-800 hover:border-dag-blue transition-colors"
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <button
            onClick={nextTestimonial}
            className="absolute right-0 top-1/2 transform -translate-y-1/2 translate-x-12 p-2 rounded-full bg-dag-black border border-gray-800 hover:border-dag-blue transition-colors"
            aria-label="Next testimonial"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>

        {/* Dots Indicator */}
        <div className="flex justify-center mt-8 space-x-2">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => {
                setIsTyping(false)
                setTimeout(() => {
                  setCurrentIndex(index)
                  setIsTyping(true)
                }, 300)
              }}
              className={`w-2 h-2 rounded-full transition-all duration-200 ${
                index === currentIndex
                  ? 'bg-dag-blue w-8'
                  : 'bg-gray-600 hover:bg-gray-400'
              }`}
              aria-label={`Go to testimonial ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
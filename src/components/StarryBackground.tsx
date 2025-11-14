'use client'

import { useEffect, useRef } from 'react'

interface Star {
  x: number
  y: number
  radius: number
  opacity: number
  speed: number
  twinkleSpeed: number
}

export default function StarryBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const starsRef = useRef<Star[]>([])
  const animationRef = useRef<number>()

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const resizeCanvas = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
      generateStars()
    }

    const generateStars = () => {
      const starCount = Math.floor((canvas.width * canvas.height) / 8000) // Density control
      starsRef.current = []
      
      for (let i = 0; i < starCount; i++) {
        starsRef.current.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          radius: Math.random() * 1.5 + 0.5,
          opacity: Math.random() * 0.8 + 0.2,
          speed: Math.random() * 0.5 + 0.1,
          twinkleSpeed: Math.random() * 0.02 + 0.01
        })
      }
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      
      // Draw stars with twinkling effect
      starsRef.current.forEach((star) => {
        // Update twinkling
        star.opacity += star.twinkleSpeed
        if (star.opacity >= 1 || star.opacity <= 0.2) {
          star.twinkleSpeed = -star.twinkleSpeed
        }
        
        // Draw star
        ctx.beginPath()
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(255, 255, 255, ${star.opacity})`
        ctx.fill()
        
        // Add glow effect for larger stars
        if (star.radius > 1) {
          ctx.beginPath()
          ctx.arc(star.x, star.y, star.radius * 2, 0, Math.PI * 2)
          ctx.fillStyle = `rgba(56, 189, 248, ${star.opacity * 0.3})`
          ctx.fill()
        }
        
        // Subtle movement
        star.x -= star.speed
        if (star.x < -10) {
          star.x = canvas.width + 10
        }
      })
      
      // Draw connecting lines between nearby stars occasionally
      if (Math.random() < 0.1) { // 10% chance each frame
        for (let i = 0; i < starsRef.current.length; i++) {
          for (let j = i + 1; j < starsRef.current.length; j++) {
            const star1 = starsRef.current[i]
            const star2 = starsRef.current[j]
            const distance = Math.sqrt(
              Math.pow(star1.x - star2.x, 2) + Math.pow(star1.y - star2.y, 2)
            )
            
            if (distance < 100) {
              ctx.beginPath()
              ctx.moveTo(star1.x, star1.y)
              ctx.lineTo(star2.x, star2.y)
              ctx.strokeStyle = `rgba(56, 189, 248, ${0.1 * (1 - distance / 100)})`
              ctx.lineWidth = 0.5
              ctx.stroke()
            }
          }
        }
      }
      
      animationRef.current = requestAnimationFrame(animate)
    }

    resizeCanvas()
    window.addEventListener('resize', resizeCanvas)
    animate()

    return () => {
      window.removeEventListener('resize', resizeCanvas)
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-0 pointer-events-none"
      style={{ background: 'radial-gradient(ellipse at bottom, #0f172a 0%, #020617 100%)' }}
    />
  )
}
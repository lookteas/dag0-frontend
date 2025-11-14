'use client'

import { useLanguage } from '@/contexts/LanguageContext'

export default function Hero() {
  const { t } = useLanguage()

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Particle Background */}
      <div className="absolute inset-0 z-0">
        <svg className="w-full h-full" viewBox="0 0 1000 1000" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="particles" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
              <circle cx="20" cy="20" r="1" fill="#38bdf8" opacity="0.3">
                <animate attributeName="opacity" values="0.3;0.8;0.3" dur="3s" repeatCount="indefinite"/>
              </circle>
              <circle cx="80" cy="40" r="1.5" fill="#10b981" opacity="0.4">
                <animate attributeName="opacity" values="0.4;0.9;0.4" dur="4s" repeatCount="indefinite"/>
              </circle>
              <circle cx="50" cy="80" r="1" fill="#38bdf8" opacity="0.2">
                <animate attributeName="opacity" values="0.2;0.7;0.2" dur="2.5s" repeatCount="indefinite"/>
              </circle>
              <circle cx="90" cy="90" r="0.8" fill="#10b981" opacity="0.3">
                <animate attributeName="opacity" values="0.3;0.8;0.3" dur="3.5s" repeatCount="indefinite"/>
              </circle>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#particles)"/>
        </svg>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 text-center animate-fade-in">
        <div className="opacity-0 animate-fade-in-up" style={{animationDelay: '0.2s'}}>
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            {t('hero.title')}
            <span className="text-dag-blue ml-2">→</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto">
            {t('hero.subtitle')}
          </p>
          
          <p className="text-lg text-gray-400 mb-12 max-w-2xl mx-auto">
            {t('hero.description')}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center opacity-0 animate-fade-in-up" style={{animationDelay: '0.4s'}}>
          <button className="btn-primary text-lg hover:scale-105 transition-transform">
            {t('hero.enrollNow')}
          </button>
          <button className="btn-secondary text-lg hover:scale-105 transition-transform">
            {t('hero.watchDemo')}
          </button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-dag-blue rounded-full flex justify-center">
          <div className="w-1 h-3 bg-dag-blue rounded-full mt-2"></div>
        </div>
      </div>
    </section>
  )
}
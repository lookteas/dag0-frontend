'use client'
import { useLanguage } from '@/contexts/LanguageContext'

export default function CTA() {
  const { t } = useLanguage()
  return (
    <section id="cta" className="py-20 px-6 bg-gradient-to-r from-dag-black via-slate-900 to-dag-black">
      <div className="max-w-4xl mx-auto text-center">
        <div className="scroll-animate">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">{t('cta.title')}</h2>
          
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">{t('cta.description')}</p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <button
              className="btn-primary text-lg px-8 py-4 transition-transform duration-200 hover:scale-105 active:scale-95"
            >
              {t('cta.enrollNow')}
            </button>
            
            <button
              className="btn-secondary text-lg px-8 py-4 transition-transform duration-200 hover:scale-105 active:scale-95"
            >
              {t('cta.watchDemo')}
            </button>
          </div>

          <div className="text-sm text-gray-500">
            <p>{t('cta.features')}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
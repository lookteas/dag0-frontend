'use client'

import { CheckCircle, Zap, Briefcase } from 'lucide-react'
import { useLanguage } from '@/contexts/LanguageContext'

export default function WhyBridge() {
  const { t } = useLanguage()

  const features = [
    {
      icon: CheckCircle,
      title: t('whyBridge.noScratch.title'),
      description: t('whyBridge.noScratch.desc'),
      color: "text-dag-blue"
    },
    {
      icon: Zap,
      title: t('whyBridge.intuition.title'),
      description: t('whyBridge.intuition.desc'),
      color: "text-dag-green"
    },
    {
      icon: Briefcase,
      title: t('whyBridge.career.title'),
      description: t('whyBridge.career.desc'),
      color: "text-dag-blue"
    }
  ]

  return (
    <section id="why-bridge" className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 scroll-animate">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">{t('whyBridge.title')}</h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            {t('whyBridge.subtitle')}
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <div
                key={index}
                className="card text-center scroll-animate hover:scale-105 transition-transform"
                style={{animationDelay: `${index * 0.1}s`}}
              >
                <div className="flex justify-center mb-4">
                  <div className={`w-16 h-16 rounded-full bg-dag-black border-2 border-dag-blue flex items-center justify-center`}>
                    <Icon className={`w-8 h-8 ${feature.color}`} />
                  </div>
                </div>
                <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-gray-400">{feature.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
'use client'
import { Github, Twitter, Linkedin, Mail } from 'lucide-react'
import { useLanguage } from '@/contexts/LanguageContext'

export default function Footer() {
  const { t } = useLanguage()
  return (
    <footer className="bg-dag-black border-t border-gray-800 py-12 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center mb-4">
              <div className="w-8 h-8 bg-dag-blue rounded-lg flex items-center justify-center mr-3">
                <span className="text-dag-black font-bold text-lg">D</span>
              </div>
              <h3 className="text-2xl font-bold">dag0</h3>
            </div>
            <p className="text-gray-400 mb-4 max-w-md">{t('hero.description')}</p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-dag-blue transition-colors" aria-label="Twitter">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-dag-blue transition-colors" aria-label="GitHub">
                <Github className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-dag-blue transition-colors" aria-label="LinkedIn">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-dag-blue transition-colors" aria-label="Email">
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">{t('footer.quickLinks')}</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-dag-blue transition-colors">{t('footer.courses')}</a></li>
              <li><a href="#" className="hover:text-dag-blue transition-colors">{t('footer.projects')}</a></li>
              <li><a href="#" className="hover:text-dag-blue transition-colors">{t('footer.community')}</a></li>
              <li><a href="#" className="hover:text-dag-blue transition-colors">{t('footer.blog')}</a></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-lg font-semibold mb-4">{t('footer.support')}</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-dag-blue transition-colors">{t('footer.helpCenter')}</a></li>
              <li><a href="#" className="hover:text-dag-blue transition-colors">{t('footer.contactUs')}</a></li>
              <li><a href="#" className="hover:text-dag-blue transition-colors">{t('footer.discord')}</a></li>
              <li><a href="#" className="hover:text-dag-blue transition-colors">{t('footer.faq')}</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; 2025 dag0. {t('footer.rights')}</p>
          <div className="mt-2 space-x-4">
            <a href="#" className="hover:text-dag-blue transition-colors">{t('footer.privacy')}</a>
            <a href="#" className="hover:text-dag-blue transition-colors">{t('footer.terms')}</a>
            <a href="#" className="hover:text-dag-blue transition-colors">{t('footer.cookies')}</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
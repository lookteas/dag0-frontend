'use client'

import { useState, useEffect } from 'react'
import { Menu, X, User, Globe, ChevronDown } from 'lucide-react'
import { useAuth } from '@/contexts/AuthContext'
import { useLanguage } from '@/contexts/LanguageContext'

export default function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [isLangMenuOpen, setIsLangMenuOpen] = useState(false)
  const { user, isLoggedIn, logout } = useAuth()
  const { language, setLanguage, t } = useLanguage()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Close language menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Element
      if (!target.closest('.lang-menu')) {
        setIsLangMenuOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const navItems = [
    { name: t('nav.home'), href: '#home' },
    { name: t('nav.whyBridge'), href: '#why-bridge' },
    { name: t('nav.courseDAG'), href: '#course-dag' },
    { name: t('nav.works'), href: '#student-works' },
    { name: t('nav.testimonials'), href: '#testimonials' },
    { name: t('nav.enroll'), href: '#cta' }
  ]

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
    setIsMenuOpen(false)
  }

  const handleLogin = () => {
    // Mock login - in real app, this would redirect to auth provider
    const mockUser = {
      id: '1',
      name: 'Web3 Developer',
      email: 'dev@dag0.com',
      avatar: 'https://github.com/avatar.png'
    }
    
    // In a real app, you would integrate with your auth system
    // For now, we'll just show the UI changes
    console.log('Login functionality would be implemented here')
  }

  const languages = [
    { code: 'en', name: 'English', flag: '🇺🇸' },
    { code: 'zh', name: '中文', flag: '🇨🇳' }
  ]

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? 'bg-dag-black/90 backdrop-blur-md border-b border-gray-800' : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="relative flex items-center justify-center">
          {/* Logo */}
          <div className="absolute left-0 top-1/2 -translate-y-1/2 flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-r from-dag-blue to-dag-green rounded-lg flex items-center justify-center">
              <span className="text-dag-black font-bold text-sm">DAG</span>
            </div>
            <span className="text-xl font-bold text-white">dag0</span>
          </div>

          <div className="hidden md:flex items-center justify-center space-x-6 mx-auto">
            {navItems.map((item) => (
              <button
                key={item.name}
                onClick={() => scrollToSection(item.href)}
                className="text-gray-300 hover:text-dag-blue transition-colors duration-200 font-medium"
              >
                {item.name}
              </button>
            ))}
          </div>

          <div className="hidden md:flex items-center space-x-4 absolute right-0 top-1/2 -translate-y-1/2">
            <div className="relative lang-menu">
              <button
                onClick={() => setIsLangMenuOpen(!isLangMenuOpen)}
                className="flex items-center space-x-2 text-gray-300 hover:text-dag-blue transition-colors duration-200"
              >
                <Globe size={18} />
                <span className="text-sm">{languages.find(l => l.code === language)?.flag}</span>
                <ChevronDown size={16} className={`transition-transform duration-200 ${isLangMenuOpen ? 'rotate-180' : ''}`} />
              </button>
              {isLangMenuOpen && (
                <div className="absolute top-full right-0 mt-2 bg-dag-black border border-gray-800 rounded-lg shadow-lg py-2 min-w-[120px]">
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => {
                        setLanguage(lang.code as 'en' | 'zh')
                        setIsLangMenuOpen(false)
                      }}
                      className={`w-full px-3 py-2 text-left text-sm hover:bg-gray-800 transition-colors duration-200 ${
                        language === lang.code ? 'text-dag-blue bg-gray-800' : 'text-gray-300'
                      }`}
                    >
                      <div className="flex items-center space-x-2">
                        <span>{lang.flag}</span>
                        <span>{lang.name}</span>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
            {isLoggedIn ? (
              <div className="flex items-center space-x-3">
                <div className="flex items-center space-x-2">
                  {user?.avatar && (
                    <img 
                      src={user.avatar} 
                      alt={user.name}
                      className="w-8 h-8 rounded-full border-2 border-dag-blue"
                    />
                  )}
                  <span className="text-gray-300 text-sm font-medium">{user?.name}</span>
                </div>
                <button
                  onClick={logout}
                  className="text-gray-400 hover:text-white transition-colors duration-200 text-sm"
                >
                  {t('nav.logout')}
                </button>
              </div>
            ) : (
              <button
                onClick={handleLogin}
                className="flex items-center space-x-2 bg-dag-blue text-black px-4 py-2 rounded-lg hover:bg-dag-blue/90 transition-colors duration-200 font-medium"
              >
                <User size={18} />
                <span>{t('nav.login')}</span>
              </button>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden absolute right-0 top-1/2 -translate-y-1/2 flex items-center space-x-2">
            {/* Mobile Language Selector */}
            <div className="relative lang-menu">
              <button
                onClick={() => setIsLangMenuOpen(!isLangMenuOpen)}
                className="flex items-center space-x-1 text-gray-300 hover:text-dag-blue transition-colors duration-200"
              >
                <span className="text-sm">{languages.find(l => l.code === language)?.flag}</span>
              </button>
              
              {isLangMenuOpen && (
                <div className="absolute top-full right-0 mt-2 bg-dag-black border border-gray-800 rounded-lg shadow-lg py-2 min-w-[100px]">
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => {
                        setLanguage(lang.code as 'en' | 'zh')
                        setIsLangMenuOpen(false)
                      }}
                      className={`w-full px-3 py-2 text-left text-sm hover:bg-gray-800 transition-colors duration-200 ${
                        language === lang.code ? 'text-dag-blue bg-gray-800' : 'text-gray-300'
                      }`}
                    >
                      <div className="flex items-center space-x-2">
                        <span>{lang.flag}</span>
                        <span>{lang.name}</span>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-white hover:text-dag-blue transition-colors duration-200"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 pb-4 border-t border-gray-800">
            <div className="flex flex-col space-y-4 pt-4">
              {navItems.map((item) => (
                <button
                  key={item.name}
                  onClick={() => scrollToSection(item.href)}
                  className="text-gray-300 hover:text-dag-blue transition-colors duration-200 font-medium text-left"
                >
                  {item.name}
                </button>
              ))}
              
              {/* Mobile Login/User Section */}
              <div className="border-t border-gray-800 pt-4">
                {isLoggedIn ? (
                  <div className="flex flex-col space-y-3">
                    <div className="flex items-center space-x-3">
                      {user?.avatar && (
                        <img 
                          src={user.avatar} 
                          alt={user.name}
                          className="w-8 h-8 rounded-full border-2 border-dag-blue"
                        />
                      )}
                      <span className="text-gray-300 font-medium">{user?.name}</span>
                    </div>
                    <button
                      onClick={logout}
                      className="text-gray-400 hover:text-white transition-colors duration-200 text-left"
                    >
                      {t('nav.logout')}
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={handleLogin}
                    className="flex items-center space-x-2 bg-dag-blue text-black px-4 py-2 rounded-lg hover:bg-dag-blue/90 transition-colors duration-200 font-medium"
                  >
                    <User size={18} />
                    <span>{t('nav.login')}</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
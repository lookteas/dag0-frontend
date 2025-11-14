import './globals.css'
import { Inter } from 'next/font/google'
import Script from 'next/script'
import { LanguageProvider } from '@/contexts/LanguageContext'
import { AuthProvider } from '@/contexts/AuthContext'
import Navigation from '@/components/Navigation'
import BackToTop from '@/components/BackToTop'
import StarryBackground from '@/components/StarryBackground'

const inter = Inter({ subsets: ['latin'] })

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-dag-black text-white`}>
        <LanguageProvider>
          <AuthProvider>
            <StarryBackground />
            <Navigation />
            <main className="relative z-10">
              {children}
            </main>
            <BackToTop />
          </AuthProvider>
        </LanguageProvider>
        <Script src="/scroll-animations.js" strategy="afterInteractive" />
        <Script src="/test-functionality.js" strategy="afterInteractive" />
      </body>
    </html>
  )
}
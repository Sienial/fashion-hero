import type { Metadata } from 'next'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { PostHogProvider } from './providers'
import PostHogPageView from './PostHogPageView'

export const metadata: Metadata = {
  title: 'FashionHero — Your Style. Their Craft.',
  description: 'Discover 4,000+ verified sellers on FashionHero, the leading Polish fashion marketplace.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pl">
      <body className="font-sans antialiased bg-white text-gray-900">
        <PostHogProvider>
          <PostHogPageView />
          <Header />
          <main>{children}</main>
          <Footer />
        </PostHogProvider>
      </body>
    </html>
  )
}

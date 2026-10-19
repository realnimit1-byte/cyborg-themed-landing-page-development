import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { JetBrains_Mono, Syncopate } from 'next/font/google'
import './globals.css'

const display = Syncopate({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-display-stack',
  display: 'swap',
})

const mono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['300', '400', '500', '700'],
  variable: '--font-mono-stack',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'CYBORG // The Human–Machine Frontier — Techfest, IIT Bombay 2026–27',
  description:
    'Where human imagination meets machine intelligence. An interactive cybernetic experience for Techfest, IIT Bombay 2026–27 — exploring AI, robotics, augmentation and the human–machine frontier.',
  generator: 'v0.app',
  authors: [{ name: 'Nimit — Campus Ambassador, Techfest IIT Bombay 2026–27' }],
  keywords: ['Techfest', 'IIT Bombay', 'Cyborg', 'Human–Machine', 'AI', 'Robotics', 'Technology Festival'],
  openGraph: {
    title: 'CYBORG // The Human–Machine Frontier',
    description: 'Techfest, IIT Bombay 2026–27 — where human imagination meets machine intelligence.',
    images: ['/images/cyborg-hero.png'],
    type: 'website',
  },
  icons: {
    icon: [{ url: '/icon.svg', type: 'image/svg+xml' }],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#04060a',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${display.variable} ${mono.variable} bg-background`}>
      <body className="noise antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}

import type { Metadata } from 'next'
import { IBM_Plex_Mono, Bebas_Neue } from 'next/font/google'
import './globals.css'

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  variable: '--font-mono',
})

const bebasNeue = Bebas_Neue({
  subsets: ['latin'],
  weight: ['400'],
  variable: '--font-display',
})

export const metadata: Metadata = {
  title: 'Discover Your Role — Solana Ecosystem Talent',
  description: 'Enter three things you love. Find your place in the Solana ecosystem.',
  applicationName: 'Discover Your Role',
  openGraph: {
    title: 'Discover Your Role — Solana Ecosystem Talent',
    description: 'Enter three things you love. Find your place in the Solana ecosystem.',
    siteName: 'Discover Your Role',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Discover Your Role — Solana Ecosystem Talent',
    description: 'Enter three things you love. Find your place in the Solana ecosystem.',
    creator: '@luacantu',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://api.fontshare.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://api.fontshare.com/v2/css?f[]=satoshi@700,500,400&display=swap"
        />
      </head>
      <body
        className={`${ibmPlexMono.variable} ${bebasNeue.variable} bg-st-dark text-white font-body antialiased overflow-x-hidden`}
      >
        {children}
      </body>
    </html>
  )
}

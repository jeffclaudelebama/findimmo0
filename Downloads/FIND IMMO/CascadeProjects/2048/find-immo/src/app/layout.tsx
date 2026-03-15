import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { SessionProvider } from 'next-auth/react'
import { NotificationSystem } from '@/components/NotificationSystem'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'FIND Immo - Plateforme Immobilière Gabonaise',
  description: 'Trouvez votre futur logement au Gabon. Maisons, appartements et terrains vérifiés au meilleur prix.',
  keywords: 'immobilier gabon location vente maison appartement libreville',
  authors: [{ name: 'FIND Immo' }],
  creator: 'FIND Immo',
  publisher: 'FIND Immo',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr" className="font-display">
      <body className="min-h-screen bg-background text-text">
        <SessionProvider>
          {children}
          <NotificationSystem />
        </SessionProvider>
      </body>
    </html>
  )
}

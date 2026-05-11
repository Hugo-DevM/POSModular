import type { Metadata } from 'next'
import { Inter, Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google'
import './globals.css'

const inter = Inter({ variable: '--font-inter', subsets: ['latin'], display: 'swap' })
const jakarta = Plus_Jakarta_Sans({ variable: '--font-jakarta', subsets: ['latin'], display: 'swap' })
const jetbrains = JetBrains_Mono({ variable: '--font-mono-jetbrains', subsets: ['latin'], display: 'swap' })

export const metadata: Metadata = {
  title: 'NEXO POS — El punto de venta que se adapta a tu negocio',
  description: 'Un núcleo inteligente. Módulos especializados para cada giro. El POS que realmente entiende tu negocio.',
  openGraph: {
    title: 'NEXO POS — El POS modular del futuro',
    description: 'Un sistema POS que se adapta a cualquier negocio con módulos especializados. Early access disponible.',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${inter.variable} ${jakarta.variable} ${jetbrains.variable}`}>
      <body className="min-h-screen">{children}</body>
    </html>
  )
}

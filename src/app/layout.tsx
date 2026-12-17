import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { SessionProvider } from 'next-auth/react'
import { auth } from '@/lib/auth'

export const viewport = { width: 'device-width', initialScale: 1, viewportFit: 'cover' }

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Schema Clinic Pro',
  description: 'Plataforma clínica para Schema Therapy — YSQ-S3',
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const session = await auth()

  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body className={`${inter.className}`} suppressHydrationWarning>
        <SessionProvider session={session}>
          {children}
        </SessionProvider>
      </body>
    </html>
  )
}

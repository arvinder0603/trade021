import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Assignment - 021Trade',
  description: 'Marketwatch and UI Implementation',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}


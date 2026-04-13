import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Daily Check-In — Action for Happiness',
  description: 'A gentle daily practice to breathe, reflect, express gratitude, and set your intention.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=Plus+Jakarta+Sans:wght@400;500;600&display=swap" rel="stylesheet" />
      </head>
      <body style={{ background: '#FEFDF9', fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{children}</body>
    </html>
  )
}

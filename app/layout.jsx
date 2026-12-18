import './globals.css'
import Shell from '../components/Shell'

export const metadata = {
  title: 'MM Enterprises | Premium Granite Manufacturer & Exporter',
  description: 'MM Enterprises is a granite manufacturer and exporter supplying blocks, slabs, tiles, monuments and kerb stones worldwide.',
  icons: {
    icon: [
      { url: '/favicon-16x16.png?v=9', type: 'image/png', sizes: '16x16' },
      { url: '/favicon-32x32.png?v=9', type: 'image/png', sizes: '32x32' },
      { url: '/favicon-48x48.png?v=9', type: 'image/png', sizes: '48x48' },
      { url: '/icon-192.png?v=9', type: 'image/png', sizes: '192x192' },
    ],
    shortcut: '/favicon-32x32.png?v=9',
    apple: '/apple-touch-icon.png?v=9',
  },
}
export const viewport = { themeColor: '#9a2d1f', width: 'device-width', initialScale: 1 }

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link rel="preload" as="image" href="/hero-bg.jpg" fetchPriority="high" />
        <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600;700&family=Inter:wght@400;500;600&display=swap" rel="stylesheet" />
      </head>
      <body><Shell>{children}</Shell></body>
    </html>
  )
}

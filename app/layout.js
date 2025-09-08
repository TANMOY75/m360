import './globals.css'

export const metadata = {
  title: 'Monastery360 - Digital Heritage Platform for Sikkim\'s Monasteries',
  description: 'Immerse yourself in the spiritual and cultural heritage of Sikkim\'s monasteries through virtual tours, digital archives, and AI-powered exploration.',
  keywords: 'Sikkim monasteries, Buddhist heritage, virtual tours, digital archive, Himalayan culture',
  openGraph: {
    title: 'Monastery360 - Digital Heritage Platform',
    description: 'Explore Sikkim\'s sacred monasteries through immersive virtual experiences',
    images: ['/monastery-hero.jpg'],
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link 
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Playfair+Display:wght@400;500;600;700&display=swap" 
          rel="stylesheet" 
        />
        <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" />
      </head>
      <body className="min-h-screen bg-background text-foreground antialiased">
        {children}
      </body>
    </html>
  )
}
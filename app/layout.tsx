
import type { Metadata } from 'next'
import './globals.css'
import Navbar from '../app/components/Navbar'
import Footer from '../app/components/Footer'

export const metadata: Metadata = {
  title: 'Edu Site',
  description: 'Learn with our blog and resources',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col antialiased">
        <Navbar />
        <main className="w-full flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}

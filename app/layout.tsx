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
      <body className="flex min-h-screen flex-col bg-slate-50 text-slate-800 antialiased">
        <Navbar />
        <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-10">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
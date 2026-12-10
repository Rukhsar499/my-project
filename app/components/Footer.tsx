
'use client'

import { useEffect, useState } from 'react'

export default function Footer() {
  const [year, setYear] = useState<number | null>(null)

  useEffect(() => {
    setYear(new Date().getFullYear())
  }, [])

  return (
    <footer className="border-t bg-white py-6 text-center text-sm text-gray-600">
      © {year ?? '2026'} Edu Site. All rights reserved.
    </footer>
  )
}

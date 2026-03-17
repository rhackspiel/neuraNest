'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'

const links = [
  { href: '/#services', label: 'Services' },
  { href: '/#preise', label: 'Preise' },
  { href: '/ueber-uns', label: 'Über uns' },
  { href: '/kontakt', label: 'Kontakt' },
]

export default function Header() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  return (
    <header className="border-b border-gray-100 sticky top-0 bg-white/90 backdrop-blur z-50">
      <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link href="/" className="font-serif text-3xl tracking-tight">
          Neura<em className="text-emerald-600 not-italic">Nest</em>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex gap-8 text-sm text-gray-500">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`hover:text-gray-900 transition-colors ${
                pathname === l.href ? 'text-gray-900 font-medium' : ''
              }`}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <Link
          href="/kontakt"
          className="hidden md:block bg-emerald-600 text-white text-sm font-medium px-5 py-2 rounded-lg hover:bg-emerald-700 transition-colors"
        >
          Beratung anfragen
        </Link>

        {/* Mobile hamburger */}
        <button
          className="md:hidden text-gray-500"
          onClick={() => setOpen(!open)}
          aria-label="Menü"
        >
          {open ? (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          ) : (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden border-t border-gray-100 bg-white px-6 py-4 flex flex-col gap-4">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="text-sm text-gray-600 hover:text-gray-900"
            >
              {l.label}
            </Link>
          ))}
          <Link
            href="/kontakt"
            onClick={() => setOpen(false)}
            className="bg-emerald-600 text-white text-sm font-medium px-5 py-2 rounded-lg text-center"
          >
            Beratung anfragen
          </Link>
        </div>
      )}
    </header>
  )
}

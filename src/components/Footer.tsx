import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-100">
      <div className="max-w-5xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <Link href="/" className="font-serif text-lg tracking-tight">
            Neura<em className="text-emerald-600 not-italic">Nest</em>
          </Link>
          <p className="text-sm text-gray-400 mt-2 leading-relaxed">
            Lokale KI-Infrastruktur für kleine und mittlere Unternehmen.<br />
            Ihre Daten. Ihr Server. Ihre Kontrolle.
          </p>
        </div>
        <div>
          <p className="text-xs font-medium uppercase tracking-widest text-gray-400 mb-3">Navigation</p>
          <div className="flex flex-col gap-2 text-sm text-gray-500">
            <Link href="/#services" className="hover:text-gray-800 transition-colors">Services</Link>
            <Link href="/#preise" className="hover:text-gray-800 transition-colors">Preise</Link>
            <Link href="/ueber-uns" className="hover:text-gray-800 transition-colors">Über uns</Link>
            <Link href="/kontakt" className="hover:text-gray-800 transition-colors">Kontakt</Link>
          </div>
        </div>
        <div>
          <p className="text-xs font-medium uppercase tracking-widest text-gray-400 mb-3">Rechtliches</p>
          <div className="flex flex-col gap-2 text-sm text-gray-500">
            <Link href="/impressum" className="hover:text-gray-800 transition-colors">Impressum</Link>
            <Link href="/datenschutz" className="hover:text-gray-800 transition-colors">Datenschutz</Link>
          </div>
        </div>
      </div>
      <div className="border-t border-gray-100">
        <div className="max-w-5xl mx-auto px-6 py-4">
          <p className="text-xs text-gray-400">© {new Date().getFullYear()} NeuraNest. Alle Rechte vorbehalten.</p>
        </div>
      </div>
    </footer>
  )
}

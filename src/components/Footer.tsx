import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-emerald-950 text-white">
      <div className="max-w-5xl mx-auto px-6 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_auto] gap-12 mb-12">
          <div>
            <Link href="/" className="font-serif text-2xl tracking-tight">
              Neura<em className="text-emerald-400 not-italic">Nest</em>
            </Link>
            <p className="text-sm text-emerald-300 mt-3 leading-relaxed max-w-xs">
              Lokale KI-Infrastruktur für KMUs.<br />
              Ihre Daten. Ihr Server. Ihre Kontrolle.
            </p>
          </div>

          <div>
            <p className="text-xs font-medium uppercase tracking-widest text-emerald-500 mb-4">Navigation</p>
            <div className="flex flex-col gap-3 text-sm text-emerald-300">
              <Link href="/#services" className="hover:text-white transition-colors">Services</Link>
              <Link href="/#preise" className="hover:text-white transition-colors">Preise</Link>
              <Link href="/ueber-uns" className="hover:text-white transition-colors">Über uns</Link>
              <Link href="/kontakt" className="hover:text-white transition-colors">Kontakt</Link>
            </div>
          </div>

          <div>
            <p className="text-xs font-medium uppercase tracking-widest text-emerald-500 mb-4">Rechtliches</p>
            <div className="flex flex-col gap-3 text-sm text-emerald-300">
              <Link href="/impressum" className="hover:text-white transition-colors">Impressum</Link>
              <Link href="/datenschutz" className="hover:text-white transition-colors">Datenschutz</Link>
            </div>
          </div>
        </div>

        <div className="border-t border-emerald-900 pt-6">
          <p className="text-xs text-emerald-600">© {new Date().getFullYear()} NeuraNest. Alle Rechte vorbehalten.</p>
        </div>
      </div>
    </footer>
  )
}

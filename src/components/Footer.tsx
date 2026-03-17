import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="border-t border-gray-100 mt-16">
      <div className="max-w-5xl mx-auto px-6 py-8 flex flex-col md:flex-row justify-between items-center gap-4">
        <Link href="/" className="font-serif text-lg tracking-tight">
          Neura<em className="text-emerald-600 not-italic">Nest</em>
        </Link>
        <div className="flex gap-6 text-sm text-gray-400">
          <Link href="/impressum" className="hover:text-gray-600 transition-colors">Impressum</Link>
          <Link href="/datenschutz" className="hover:text-gray-600 transition-colors">Datenschutz</Link>
          <Link href="/kontakt" className="hover:text-gray-600 transition-colors">Kontakt</Link>
        </div>
        <p className="text-sm text-gray-400">© {new Date().getFullYear()} NeuraNest</p>
      </div>
    </footer>
  )
}

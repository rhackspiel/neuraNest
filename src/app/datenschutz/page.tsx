import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Datenschutz – NeuraNest',
}

const sections = [
  {
    title: 'Grundsätze der Datenverarbeitung',
    content: 'Der Schutz Ihrer persönlichen Daten ist uns ein besonderes Anliegen. Wir verarbeiten Ihre Daten ausschließlich auf Grundlage der gesetzlichen Bestimmungen (DSGVO, DSG). Diese Website verwendet keine Cookies und kein Tracking – Ihre Daten bleiben bei Ihnen.',
  },
  {
    title: 'Kontaktformular',
    subsections: [
      { title: 'Verarbeitete Daten', content: 'Vor- und Nachname, E-Mail-Adresse, Unternehmen (optional), Art des Anliegens sowie Ihre Nachricht.' },
      { title: 'Rechtsgrundlage', content: 'Art. 6 Abs. 1 lit. b DSGVO (Vertragsanbahnung) sowie Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse an der Beantwortung von Anfragen).' },
      { title: 'Speicherdauer', content: 'Die Daten werden gelöscht, sobald Ihre Anfrage abschließend bearbeitet wurde und keine gesetzlichen Aufbewahrungspflichten entgegenstehen.' },
    ],
  },
  {
    title: 'Hosting (Vercel)',
    subsections: [
      { title: 'Verarbeitete Daten', content: 'IP-Adresse, Datum und Uhrzeit des Abrufs, aufgerufene Seite, Browser und Betriebssystem (Server-Logfiles).' },
      { title: 'Rechtsgrundlage', content: 'Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse am sicheren und stabilen Betrieb der Website).' },
      { title: 'Datenübermittlung in die USA', content: 'Vercel ist nach dem EU-US Data Privacy Framework zertifiziert. Weitere Informationen: vercel.com/legal/privacy-policy' },
    ],
  },
  {
    title: 'Cookies',
    content: 'Diese Website verwendet keine Cookies. Es werden keine Tracking- oder Analyse-Tools eingesetzt.',
  },
  {
    title: 'Ihre Rechte',
    subsections: [
      { title: 'Auskunft, Berichtigung & Löschung', content: 'Sie haben das Recht auf Auskunft (Art. 15 DSGVO), Berichtigung (Art. 16 DSGVO) sowie Löschung (Art. 17 DSGVO) Ihrer Daten.' },
      { title: 'Einschränkung & Widerspruch', content: 'Sie können die Verarbeitung einschränken lassen (Art. 18 DSGVO) oder widersprechen (Art. 21 DSGVO).' },
      { title: 'Datenübertragbarkeit', content: 'Sie haben das Recht, Ihre Daten in einem maschinenlesbaren Format zu erhalten (Art. 20 DSGVO).' },
      { title: 'Beschwerde', content: 'Sie haben das Recht, sich bei der österreichischen Datenschutzbehörde zu beschweren: dsb.gv.at' },
    ],
  },
]

export default function Datenschutz() {
  return (
    <main className="max-w-5xl mx-auto px-6 py-16">

      <p className="text-xs font-medium tracking-widest uppercase text-emerald-700 mb-4">Rechtliches</p>
      <h1 className="font-serif text-5xl leading-tight tracking-tight mb-2">Datenschutzerklärung</h1>
      <p className="text-sm text-gray-400 mb-12">Stand: März 2026</p>

      {/* Verantwortlicher */}
      <div className="mb-10 pb-10 border-b border-gray-100">
        <h2 className="font-serif text-xl mb-6">Verantwortlicher</h2>
        <table className="w-full">
          <tbody>
            {[
              { label: 'Name', value: 'Raffael Hackspiel' },
              { label: 'Unternehmensbezeichnung', value: 'NeuraNest' },
              { label: 'Adresse', value: 'Pausingergasse 35A, 1140 Wien, Österreich' },
              { label: 'E-Mail', value: 'hackspiel@mailbox.org', href: 'mailto:hackspiel@mailbox.org' },
              { label: 'Telefon', value: '+43 676 3828700', href: 'tel:+436763828700' },
            ].map((row) => (
              <tr key={row.label} className="border-b border-gray-100 last:border-0">
                <td className="py-5 pr-16 text-sm text-gray-400 w-64 align-top">{row.label}</td>
                <td className="py-5 text-sm text-gray-600">
                  {row.href ? (
                    <a href={row.href} className="text-emerald-700 hover:underline">{row.value}</a>
                  ) : row.value}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {sections.map((section) => (
        <div key={section.title} className="mb-10 pb-10 border-b border-gray-100 last:border-0">
          <h2 className="font-serif text-xl mb-4">{section.title}</h2>
          {'content' in section && (
            <p className="text-sm text-gray-500 leading-relaxed">{section.content}</p>
          )}
          {'subsections' in section && section.subsections && (
            <div className="space-y-4">
              {section.subsections.map((sub) => (
                <div key={sub.title}>
                  <h3 className="text-sm font-medium text-gray-700 mb-1">{sub.title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{sub.content}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      ))}

      <div className="bg-gray-50 border border-gray-200 rounded-xl px-6 py-4 text-sm text-gray-500">
        Hinweis: Diese Datenschutzerklärung wurde nach bestem Wissen erstellt, ersetzt jedoch keine Rechtsberatung. Bei Unklarheiten empfiehlt sich die Konsultation eines Rechtsanwalts oder Datenschutzexperten.
      </div>

    </main>
  )
}

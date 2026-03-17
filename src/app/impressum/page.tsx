import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Impressum – NeuraNest',
}

export default function Impressum() {
  const rows = [
    { label: 'Name', value: 'Raffael Hackspiel' },
    { label: 'Unternehmensbezeichnung', value: 'NeuraNest' },
    { label: 'Adresse', value: 'Pausingergasse 35A, 1140 Wien, Österreich' },
    { label: 'E-Mail', value: 'hackspiel@mailbox.org', href: 'mailto:hackspiel@mailbox.org' },
    { label: 'Telefon', value: '+43 676 3828700', href: 'tel:+436763828700' },
  ]

  return (
    <main>

      {/* ── HEADER ── */}
      <section className="border-b border-gray-100 py-16">
        <div className="max-w-3xl mx-auto px-6">
          <p className="text-xs font-medium tracking-widest uppercase text-gray-400 mb-4">Rechtliches</p>
          <h1 className="font-serif text-5xl leading-tight tracking-tight">Impressum</h1>
        </div>
      </section>

      {/* ── INHALT ── */}
      <section className="py-16">
        <div className="max-w-3xl mx-auto px-6 space-y-12">

          <div>
            <h2 className="font-serif text-xl mb-6">Angaben gemäß § 5 ECG</h2>
            <table className="w-full">
              <tbody>
                {rows.map((row) => (
                  <tr key={row.label} className="border-b border-gray-100 last:border-0">
                    <td className="py-4 pr-12 text-sm text-gray-400 w-56 align-top">{row.label}</td>
                    <td className="py-4 text-sm text-gray-700">
                      {row.href ? (
                        <a href={row.href} className="text-emerald-700 hover:underline">{row.value}</a>
                      ) : row.value}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {[
            {
              title: 'Unternehmensgegenstand',
              content: 'Installation, Konfiguration und Betreuung lokaler KI-Systeme für kleine und mittlere Unternehmen. Hardware-Beratung, technischer Support sowie Schulung im Bereich künstliche Intelligenz und Large Language Models.',
            },
            {
              title: 'Anwendbares Recht & Gerichtsstand',
              content: 'Es gilt österreichisches Recht. Gerichtsstand ist Wien, Österreich.',
            },
            {
              title: 'Haftungsausschluss',
              content: 'Die Inhalte dieser Website wurden mit größtmöglicher Sorgfalt erstellt. Für die Richtigkeit, Vollständigkeit und Aktualität der Inhalte kann jedoch keine Gewähr übernommen werden. Als Diensteanbieter sind wir gemäß § 17 ECG für eigene Inhalte auf diesen Seiten nach den allgemeinen Gesetzen verantwortlich. Für externe Links zu fremden Webseiten, deren Inhalte wir keinen Einfluss haben, wird keine Haftung übernommen.',
            },
            {
              title: 'Urheberrecht',
              content: 'Die durch den Betreiber dieser Seite erstellten Inhalte und Werke unterliegen dem österreichischen Urheberrecht. Die Vervielfältigung, Bearbeitung, Verbreitung und jede Art der Verwertung außerhalb der Grenzen des Urheberrechts bedürfen der schriftlichen Zustimmung des jeweiligen Autors.',
            },
          ].map((section) => (
            <div key={section.title} className="border-t border-gray-100 pt-8">
              <h2 className="font-serif text-xl mb-3">{section.title}</h2>
              <p className="text-sm text-gray-500 leading-relaxed">{section.content}</p>
            </div>
          ))}

          <div className="border-t border-gray-100 pt-8">
            <p className="text-xs text-gray-400 leading-relaxed">
              Hinweis: Dieses Impressum wurde nach bestem Wissen erstellt, ersetzt jedoch keine Rechtsberatung.
            </p>
          </div>

        </div>
      </section>

    </main>
  )
}

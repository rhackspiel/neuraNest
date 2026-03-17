import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Über uns – NeuraNest',
  description: 'Raffael Hackspiel – 7 Jahre Erfahrung in der Einführung neuer Technologien. Lokale KI für KMUs.',
}

export default function UeberUns() {
  return (
    <main>

      {/* ── HERO ── dunkel */}
      <section className="bg-emerald-950 text-white py-28">
        <div className="max-w-5xl mx-auto px-6">
          <p className="text-xs font-medium tracking-widest uppercase text-emerald-400 mb-4">Über NeuraNest</p>
          <h1 className="font-serif text-5xl md:text-6xl leading-tight tracking-tight max-w-2xl">
            Technik, die ich{' '}
            <em className="text-emerald-400 not-italic">verstehe</em> –<br />
            KI, die ich{' '}
            <em className="text-emerald-400 not-italic">für Sie</em> zum Laufen bringe
          </h1>
        </div>
      </section>

      {/* ── PROFIL ── hell */}
      <section className="py-24">
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-[200px_1fr] gap-16 items-start">
            <div className="flex flex-col items-center md:items-start">
              <div className="w-44 h-44 rounded-2xl overflow-hidden border border-gray-200 mb-4 shadow-sm">
                <Image
                  src="/raffael.png"
                  alt="Raffael Hackspiel"
                  width={176}
                  height={176}
                  className="object-cover object-top w-full h-full"
                />
              </div>
              <p className="font-medium text-sm">Raffael Hackspiel</p>
              <p className="text-xs text-gray-400 mt-1">Gründer, NeuraNest</p>
            </div>

            <div>
              <h2 className="font-serif text-3xl tracking-tight mb-6 leading-snug">
                Neue Technologien in die Praxis bringen
              </h2>
              <p className="text-gray-500 leading-relaxed mb-4">
                Ich beschäftige mich seit vielen Jahren intensiv damit, wie Technologie im echten
                Arbeitsalltag funktioniert – nicht im Labor, sondern dort, wo sie gebraucht wird. Als{' '}
                <span className="text-emerald-700 font-medium">Application Manager bei der LGT</span>,
                der größten Privatbank der Welt, habe ich neue Systeme in gewachsene Strukturen
                eingeführt, Teams geschult und dafür gesorgt, dass Technologie Menschen befähigt
                statt überfordert.
              </p>
              <p className="text-gray-500 leading-relaxed">
                Parallel dazu hat mich das Thema KI und Large Language Models nie losgelassen.
                Ich habe erkannt, dass{' '}
                <span className="text-emerald-700 font-medium">lokale KI für KMUs ein echter Gamechanger</span>{' '}
                ist: volle Kontrolle, keine Cloud-Abhängigkeit, keine laufenden API-Kosten.
                Genau das bringe ich jetzt als Service zu Unternehmen.
              </p>

              <div className="flex flex-wrap gap-2 mt-8">
                {[
                  'Large Language Models',
                  'Ollama · LM Studio',
                  'Local AI Deployment',
                  'Application Management',
                  'Hardware-Konfiguration',
                  'M.Sc. Information Systems',
                ].map((skill) => (
                  <span key={skill} className="text-xs text-gray-500 bg-white border border-gray-200 px-3 py-1.5 rounded-full">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── WERTE ── cremig */}
      <section className="bg-warm-card border-y border-gray-100 py-24">
        <div className="max-w-5xl mx-auto px-6">
          <p className="text-xs font-medium tracking-widest uppercase text-emerald-600 mb-4">Grundsätze</p>
          <h2 className="font-serif text-4xl tracking-tight mb-16 max-w-xs leading-tight">
            Wofür ich stehe
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: 'Datensouveränität',
                desc: 'Ihre Daten gehören Ihnen. Kein Modell, kein Anbieter, keine Cloud bekommt Einblick in Ihre Geschäftsinformationen – was lokal läuft, bleibt lokal.',
                icon: (
                  <svg className="w-5 h-5 stroke-emerald-600" viewBox="0 0 24 24" fill="none" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                  </svg>
                ),
              },
              {
                title: 'Verständlichkeit',
                desc: 'KI muss nicht kompliziert sein. Ich erkläre, was ich tue – und stelle sicher, dass Sie danach selbst damit arbeiten können, ohne auf mich angewiesen zu sein.',
                icon: (
                  <svg className="w-5 h-5 stroke-emerald-600" viewBox="0 0 24 24" fill="none" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10"/><path d="M12 8v4l3 3"/>
                  </svg>
                ),
              },
              {
                title: 'Langfristige Partnerschaft',
                desc: 'Kein einmaliges Setup und tschüss. Ich bin Ihr Ansprechpartner – auch wenn sechs Monate später Fragen auftauchen oder neue Modelle interessant werden.',
                icon: (
                  <svg className="w-5 h-5 stroke-emerald-600" viewBox="0 0 24 24" fill="none" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/>
                    <path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>
                  </svg>
                ),
              },
            ].map((v) => (
              <div key={v.title} className="bg-white border border-gray-200 rounded-2xl p-7">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center mb-5">
                  {v.icon}
                </div>
                <h3 className="font-medium text-base mb-2">{v.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── dunkel */}
      <section className="bg-emerald-950 py-28">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <p className="text-xs font-medium tracking-widest uppercase text-emerald-400 mb-6">Jetzt starten</p>
          <h2 className="font-serif text-4xl md:text-5xl tracking-tight text-white mb-6 max-w-xl mx-auto leading-tight">
            Bereit für KI auf Ihrem Server?
          </h2>
          <p className="text-emerald-300 mb-10 max-w-md mx-auto">
            Kostenloses Erstgespräch – unverbindlich und ohne Verpflichtung.
          </p>
          <Link href="/kontakt" className="inline-block bg-white text-emerald-900 px-8 py-4 rounded-xl text-sm font-medium hover:bg-emerald-50 transition-colors">
            Erstgespräch anfragen →
          </Link>
        </div>
      </section>

    </main>
  )
}

import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Über uns – NeuraNest',
  description: 'Raffael Hackspiel – 7 Jahre Erfahrung in der Einführung neuer Technologien. Lokale KI für KMUs.',
}

export default function UeberUns() {
  return (
    <main className="max-w-5xl mx-auto px-6 py-16">

      {/* Page header */}
      <p className="text-xs font-medium tracking-widest uppercase text-emerald-700 mb-4">Über NeuraNest</p>
      <h1 className="font-serif text-5xl leading-tight tracking-tight mb-12 max-w-xl">
        Technik, die ich{' '}
        <em className="text-emerald-600 not-italic">verstehe</em> –<br />
        KI, die ich{' '}
        <em className="text-emerald-600 not-italic">für Sie</em> zum Laufen bringe
      </h1>

      {/* Profile */}
      <div className="grid grid-cols-1 md:grid-cols-[220px_1fr] gap-16 items-start mb-16 pb-16 border-b border-gray-100">
        <div>
          <div className="w-48 h-48 rounded-full overflow-hidden border-4 border-emerald-50 mb-4">
            <Image
              src="/raffael.png"
              alt="Raffael Hackspiel"
              width={192}
              height={192}
              className="object-cover object-top w-full h-full"
            />
          </div>
          <p className="font-medium text-sm text-center">Raffael Hackspiel</p>
          <p className="text-xs text-gray-400 text-center mt-1">Gründer von NeuraNest</p>
        </div>

        <div>
          <h2 className="font-serif text-2xl tracking-tight mb-5 leading-snug">
            Neue Technologien in die Praxis bringen
          </h2>
          <p className="text-gray-500 text-base leading-relaxed mb-4">
            Ich beschäftige mich seit vielen Jahren intensiv damit, wie Technologie im echten
            Arbeitsalltag funktioniert – nicht im Labor, sondern dort, wo sie gebraucht wird. Als{' '}
            <span className="text-emerald-700 font-medium">Application Manager bei der LGT</span>,
            der größten Privatbank der Welt, habe ich neue Systeme in gewachsene Strukturen
            eingeführt, Teams geschult und dafür gesorgt, dass Technologie Menschen befähigt
            statt überfordert.
          </p>
          <p className="text-gray-500 text-base leading-relaxed">
            Parallel dazu hat mich das Thema KI und Large Language Models nie losgelassen.
            Ich verfolge die Entwicklung seit Jahren aktiv, experimentiere mit Modellen und
            Setups – und habe erkannt, dass{' '}
            <span className="text-emerald-700 font-medium">lokale KI für KMUs ein echter Gamechanger</span>{' '}
            ist: volle Kontrolle, keine Cloud-Abhängigkeit, keine laufenden API-Kosten.
            Genau das bringe ich jetzt als Service zu Unternehmen.
          </p>
        </div>
      </div>

      {/* Values */}
      <div className="mb-16">
        <h2 className="font-serif text-3xl tracking-tight mb-8">Wofür ich stehe</h2>
        <div className="space-y-0">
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
          ].map((v, i) => (
            <div key={v.title} className={`flex gap-6 py-6 ${i > 0 ? 'border-t border-gray-100' : ''}`}>
              <div className="w-9 h-9 rounded-lg bg-emerald-50 flex items-center justify-center flex-shrink-0 mt-0.5">
                {v.icon}
              </div>
              <div>
                <h3 className="font-medium text-base mb-1">{v.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{v.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Expertise */}
      <div className="mb-16 pt-8 border-t border-gray-100">
        <h2 className="font-serif text-3xl tracking-tight mb-6">Meine Expertise</h2>
        <div className="flex flex-wrap gap-2">
          {[
            'Large Language Models',
            'Ollama · LM Studio',
            'Local AI Deployment',
            'Application Management',
            'Change Management',
            'Hardware-Konfiguration',
            'Web Development',
            'M.Sc. Information Systems',
          ].map((skill) => (
            <span key={skill} className="text-sm text-gray-500 bg-gray-50 border border-gray-200 px-4 py-1.5 rounded-full">
              {skill}
            </span>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="bg-gray-50 border border-gray-200 rounded-xl p-10 flex flex-col md:flex-row justify-between items-center gap-6">
        <div>
          <h2 className="font-serif text-2xl tracking-tight mb-1">Bereit für lokale KI?</h2>
          <p className="text-sm text-gray-500">Lassen Sie uns in einem kostenlosen Erstgespräch herausfinden, was für Ihr Unternehmen möglich ist.</p>
        </div>
        <Link href="/kontakt" className="bg-emerald-600 text-white px-6 py-3 rounded-lg text-sm font-medium hover:bg-emerald-700 transition-colors whitespace-nowrap">
          Erstgespräch anfragen →
        </Link>
      </div>

    </main>
  )
}

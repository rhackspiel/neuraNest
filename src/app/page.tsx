import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'NeuraNest – Lokale KI für KMUs',
  description: 'Wir installieren, konfigurieren und betreuen lokale KI-Systeme für KMUs. Ihre Daten bleiben auf Ihrem Server.',
}

export default function Home() {
  return (
    <main>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 hero-dots opacity-40" />
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-emerald-100 rounded-full blur-3xl opacity-30 translate-x-1/3 -translate-y-1/4" />
        <div className="relative max-w-5xl mx-auto px-6 pt-20 pb-20">
          <span className="inline-block text-xs font-medium tracking-widest uppercase text-emerald-700 bg-emerald-50 border border-emerald-100 px-3 py-1 rounded-full mb-8">
            100% lokal · 100% privat
          </span>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="font-serif text-5xl leading-tight tracking-tight mb-5">
                KI, die{' '}
                <em className="text-emerald-600 not-italic">bei Ihnen</em>{' '}
                läuft –<br />nicht in der Cloud
              </h1>
              <p className="text-gray-500 text-lg leading-relaxed mb-8">
                Wir installieren, konfigurieren und betreuen lokale KI-Systeme
                für KMUs. Ihre Daten bleiben, wo sie hingehören: auf Ihrem Server.
              </p>
              <div className="flex gap-4 items-center flex-wrap">
                <Link href="#services" className="bg-emerald-600 text-white px-6 py-3 rounded-lg text-sm font-medium hover:bg-emerald-700 transition-colors shadow-sm shadow-emerald-200">
                  Services entdecken →
                </Link>
                <Link href="#preise" className="text-sm text-gray-500 underline hover:text-gray-700">
                  Preise ansehen
                </Link>
              </div>
            </div>

            <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
              <p className="text-xs text-gray-400 uppercase tracking-widest mb-4">Installierte Modelle</p>
              {[
                { name: 'Llama 3.3', size: '70B · läuft lokal', bright: true },
                { name: 'Mistral', size: '7B · läuft lokal', bright: true },
                { name: 'Phi-3 Mini', size: '3.8B · läuft lokal', bright: false },
              ].map((m) => (
                <div key={m.name} className="flex items-center gap-3 bg-warm-card border border-gray-100 rounded-lg px-4 py-3 mb-2">
                  <span className={`w-2 h-2 rounded-full flex-shrink-0 ${m.bright ? 'bg-emerald-500' : 'bg-emerald-200'}`} />
                  <span className="text-sm font-medium flex-1">{m.name}</span>
                  <span className="text-xs text-gray-400">{m.size}</span>
                </div>
              ))}
              <div className="flex items-center gap-2 mt-4 text-xs text-emerald-700 bg-emerald-50 rounded-lg px-3 py-2">
                <span className="w-4 h-4 rounded-full bg-emerald-100 flex items-center justify-center flex-shrink-0">✓</span>
                Keine Daten verlassen Ihr Netzwerk
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="max-w-5xl mx-auto px-6 py-6 mb-8">
        <div className="grid grid-cols-3 divide-x divide-gray-200 border border-gray-200 rounded-2xl overflow-hidden bg-white shadow-sm">
          {[
            { value: '100%', label: 'Datensouveränität' },
            { value: '48h', label: 'Ø Installationszeit' },
            { value: '0€', label: 'Laufende API-Kosten' },
          ].map((s) => (
            <div key={s.label} className="py-8 text-center">
              <p className="font-serif text-3xl text-emerald-600 mb-1">{s.value}</p>
              <p className="text-xs text-gray-500">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="bg-white border-y border-gray-100 py-20 mb-8">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="font-serif text-3xl tracking-tight mb-2">So einfach geht's</h2>
          <p className="text-gray-500 mb-12">In drei Schritten zur eigenen KI-Infrastruktur.</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            <div className="hidden md:block absolute top-6 left-[calc(16.6%+1rem)] right-[calc(16.6%+1rem)] h-px bg-gray-200" />
            {[
              {
                step: '01',
                title: 'Kostenloses Erstgespräch',
                desc: 'Wir analysieren Ihren Bedarf, Ihre Hardware und Ihre Anforderungen – unverbindlich und kostenlos.',
              },
              {
                step: '02',
                title: 'Installation & Einrichtung',
                desc: 'Unser Team richtet die KI-Infrastruktur direkt bei Ihnen ein. Fertig in 48 Stunden.',
              },
              {
                step: '03',
                title: 'Laufender Betrieb',
                desc: 'Wir kümmern uns um Updates, Monitoring und Support – Sie konzentrieren sich auf Ihr Geschäft.',
              },
            ].map((item) => (
              <div key={item.step} className="flex flex-col items-start">
                <div className="w-12 h-12 rounded-full bg-emerald-50 border border-emerald-100 flex items-center justify-center mb-4 relative z-10">
                  <span className="font-serif text-emerald-700 text-sm">{item.step}</span>
                </div>
                <h3 className="font-medium text-base mb-2">{item.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="max-w-5xl mx-auto px-6 py-8 mb-8">
        <h2 className="font-serif text-3xl tracking-tight mb-2">Unsere Services</h2>
        <p className="text-gray-500 mb-8">Von der Beratung bis zum laufenden Betrieb – alles aus einer Hand.</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            {
              title: 'Installation & Setup',
              desc: 'Wir installieren Ollama, LM Studio oder Open WebUI direkt auf Ihrer Hardware – fertig in 48 Stunden.',
              icon: (
                <svg className="w-5 h-5 stroke-emerald-600" viewBox="0 0 24 24" fill="none" strokeWidth="1.5" strokeLinecap="round">
                  <rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/>
                </svg>
              ),
            },
            {
              title: 'Hardware-Beratung',
              desc: 'Wir empfehlen die optimale GPU, RAM und Server-Konfiguration – passend zu Budget und Anforderungen.',
              icon: (
                <svg className="w-5 h-5 stroke-emerald-600" viewBox="0 0 24 24" fill="none" strokeWidth="1.5" strokeLinecap="round">
                  <path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/>
                </svg>
              ),
            },
            {
              title: 'Wartung & Support',
              desc: 'Monatliches Abo mit Updates, Monitoring und direktem Ansprechpartner – damit alles reibungslos läuft.',
              icon: (
                <svg className="w-5 h-5 stroke-emerald-600" viewBox="0 0 24 24" fill="none" strokeWidth="1.5" strokeLinecap="round">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                </svg>
              ),
            },
          ].map((s) => (
            <div key={s.title} className="bg-white border border-gray-200 rounded-2xl p-6 hover:border-emerald-200 hover:shadow-sm transition-all">
              <div className="w-9 h-9 rounded-lg bg-emerald-50 flex items-center justify-center mb-4">
                {s.icon}
              </div>
              <h3 className="font-medium text-base mb-2">{s.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-white border-y border-gray-100 py-20 mb-8">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="font-serif text-3xl tracking-tight mb-2">Was unsere Kunden sagen</h2>
          <p className="text-gray-500 mb-10">Unternehmen, die bereits auf lokale KI setzen.</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                quote: 'Seit der Installation läuft unsere interne Dokumentensuche vollautomatisch. Die Einrichtung war unkompliziert und der Support ist erstklassig.',
                name: 'Markus R.',
                role: 'Geschäftsführer, Logistik-KMU',
              },
              {
                quote: 'Endlich eine KI-Lösung, bei der ich nicht das Gefühl habe, dass meine Kundendaten irgendwo in der Cloud landen. Volle Kontrolle, volle Leistung.',
                name: 'Sandra K.',
                role: 'IT-Leiterin, Steuerberatung',
              },
              {
                quote: 'Das Team hat uns nicht nur installiert, sondern auch wirklich verstanden, was wir brauchen. Die Hardware-Empfehlung hat uns viel Geld gespart.',
                name: 'Thomas B.',
                role: 'CTO, Mittelständler',
              },
            ].map((t) => (
              <div key={t.name} className="bg-warm-card border border-gray-100 rounded-2xl p-6 flex flex-col gap-4">
                <p className="text-sm text-gray-600 leading-relaxed flex-1">„{t.quote}"</p>
                <div className="border-t border-gray-200 pt-4">
                  <p className="text-sm font-medium text-gray-800">{t.name}</p>
                  <p className="text-xs text-gray-400">{t.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="preise" className="max-w-5xl mx-auto px-6 py-8 mb-8">
        <h2 className="font-serif text-3xl tracking-tight mb-2">Transparente Preise</h2>
        <p className="text-gray-500 mb-8">Einmalige Einrichtung oder monatlicher Support – Sie wählen.</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            {
              name: 'Starter', price: '490€', period: 'einmalig',
              features: ['Installation auf Ihrer Hardware', '1 Modell Ihrer Wahl', 'Einweisung (2h)'],
              featured: false,
            },
            {
              name: 'Business', price: '890€', period: 'einmalig + 149€/Monat Support',
              features: ['Installation & Konfiguration', 'Bis zu 3 Modelle', 'Hardware-Beratung inklusive', 'Monatlicher Support & Updates'],
              featured: true,
            },
            {
              name: 'Enterprise', price: 'Auf Anfrage', period: 'individuell',
              features: ['Maßgeschneiderte Lösung', 'Fine-Tuning auf Ihre Daten', 'SLA & dedizierter Support'],
              featured: false,
            },
          ].map((plan) => (
            <div key={plan.name} className={`relative bg-white rounded-2xl p-6 overflow-hidden flex flex-col shadow-sm ${plan.featured ? 'border-2 border-emerald-500' : 'border border-gray-200'}`}>
              {plan.featured && (
                <div className="absolute top-0 right-0 w-16 h-16 overflow-hidden">
                  <div className="absolute top-3 right-[-20px] bg-emerald-500 text-white text-[9px] font-medium px-8 py-1 rotate-45 tracking-wide">
                    Empfohlen
                  </div>
                </div>
              )}
              <p className="text-sm text-gray-400 mb-1">{plan.name}</p>
              <p className="font-serif text-3xl mb-1">{plan.price}</p>
              <p className="text-xs text-gray-400 mb-5">{plan.period}</p>
              <ul className="border-t border-gray-100 pt-4 mb-5 space-y-2.5 flex-1">
                {plan.features.map((f) => (
                  <li key={f} className="text-sm text-gray-500 flex gap-2">
                    <span className="text-emerald-500 flex-shrink-0">✓</span> {f}
                  </li>
                ))}
              </ul>
              <Link href="/kontakt" className={`block text-center text-sm font-medium py-2.5 rounded-lg transition-colors ${plan.featured ? 'bg-emerald-600 text-white hover:bg-emerald-700' : 'border border-gray-200 text-gray-700 hover:border-gray-300 hover:bg-warm-card'}`}>
                Anfragen →
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-5xl mx-auto px-6 pb-24">
        <div className="bg-emerald-700 rounded-2xl p-10 flex flex-col md:flex-row justify-between items-center gap-6 relative overflow-hidden">
          <div className="absolute right-0 top-0 w-72 h-72 bg-emerald-600 rounded-full blur-3xl opacity-50 translate-x-1/2 -translate-y-1/2" />
          <div className="relative">
            <h2 className="font-serif text-2xl tracking-tight mb-1 text-white">Bereit für lokale KI?</h2>
            <p className="text-sm text-emerald-100">Lassen Sie uns in einem kostenlosen Erstgespräch herausfinden, was für Ihr Unternehmen möglich ist.</p>
          </div>
          <Link href="/kontakt" className="relative bg-white text-emerald-700 px-6 py-3 rounded-lg text-sm font-medium hover:bg-emerald-50 transition-colors whitespace-nowrap shadow-sm">
            Erstgespräch anfragen →
          </Link>
        </div>
      </section>

    </main>
  )
}

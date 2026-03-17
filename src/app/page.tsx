import Link from 'next/link'
import type { Metadata } from 'next'
import AnimatedDemo from '@/components/AnimatedDemo'

export const metadata: Metadata = {
  title: 'NeuraNest – Lokale KI für KMUs',
  description: 'Wir installieren, konfigurieren und betreuen lokale KI-Systeme für KMUs. Ihre Daten bleiben auf Ihrem Server.',
}

export default function Home() {
  return (
    <main>

      {/* ── HERO ── hell, viel Luft */}
      <section className="relative overflow-hidden min-h-[90vh] flex items-center">
        <div className="absolute inset-0 hero-dots opacity-30" />
        <div className="absolute -top-32 -right-32 w-[600px] h-[600px] bg-emerald-100 rounded-full blur-3xl opacity-40" />

        <div className="relative max-w-5xl mx-auto px-6 py-24 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

            {/* Left: Text */}
            <div>
              <span className="inline-block text-xs font-medium tracking-widest uppercase text-emerald-700 bg-emerald-50 border border-emerald-100 px-3 py-1 rounded-full mb-10">
                100% lokal · 100% privat
              </span>

              <h1 className="font-serif text-5xl md:text-6xl leading-[1.1] tracking-tight mb-7">
                KI, die{' '}
                <em className="text-emerald-600 not-italic">bei Ihnen</em>{' '}
                läuft –<br />nicht in der Cloud
              </h1>

              <p className="text-gray-500 text-lg leading-relaxed mb-10">
                Wir installieren und betreuen lokale KI-Systeme für KMUs.
                Ihre Daten bleiben auf Ihrem Server.
              </p>

              <div className="flex gap-4 items-center flex-wrap">
                <Link href="/kontakt" className="bg-emerald-600 text-white px-7 py-3.5 rounded-lg text-sm font-medium hover:bg-emerald-700 transition-colors shadow-sm shadow-emerald-200">
                  Kostenloses Erstgespräch →
                </Link>
                <Link href="#services" className="text-sm text-gray-500 hover:text-gray-700 transition-colors">
                  Wie es funktioniert ↓
                </Link>
              </div>

              <div className="flex flex-wrap gap-8 mt-14 pt-8 border-t border-gray-200">
                {[
                  { value: '100%', label: 'Datensouveränität' },
                  { value: '48h', label: 'Ø Installationszeit' },
                  { value: '0€', label: 'API-Kosten' },
                ].map((s) => (
                  <div key={s.label}>
                    <p className="font-serif text-3xl text-emerald-600">{s.value}</p>
                    <p className="text-xs text-gray-400 mt-0.5">{s.label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Live Demo */}
            <div className="hidden lg:block">
              <AnimatedDemo />
            </div>

          </div>
        </div>
      </section>

      {/* ── WIE ES FUNKTIONIERT ── dunkel, Kontrast */}
      <section id="services" className="bg-emerald-950 text-white py-28">
        <div className="max-w-5xl mx-auto px-6">
          <p className="text-xs font-medium tracking-widest uppercase text-emerald-400 mb-4">Ablauf</p>
          <h2 className="font-serif text-4xl md:text-5xl tracking-tight mb-20 max-w-sm leading-tight">
            In drei Schritten zur eigenen KI
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              {
                step: '01',
                title: 'Erstgespräch',
                desc: 'Wir analysieren Ihren Bedarf, Ihre bestehende Hardware und Ihre Anforderungen – kostenlos und unverbindlich.',
              },
              {
                step: '02',
                title: 'Installation',
                desc: 'Unser Team richtet Ollama, Open WebUI und die passenden Modelle direkt bei Ihnen ein. Fertig in 48 Stunden.',
              },
              {
                step: '03',
                title: 'Laufender Betrieb',
                desc: 'Wir kümmern uns um Updates, Monitoring und Support. Sie konzentrieren sich auf Ihr Geschäft.',
              },
            ].map((item, i) => (
              <div key={item.step} className="flex flex-col">
                <span className="font-serif text-6xl text-emerald-800 mb-6 leading-none">{item.step}</span>
                <h3 className="text-lg font-medium mb-3">{item.title}</h3>
                <p className="text-sm text-emerald-200 leading-relaxed">{item.desc}</p>
                {i < 2 && <div className="hidden md:block absolute" />}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SERVICES ── hell */}
      <section className="py-28">
        <div className="max-w-5xl mx-auto px-6">
          <p className="text-xs font-medium tracking-widest uppercase text-emerald-600 mb-4">Leistungen</p>
          <h2 className="font-serif text-4xl md:text-5xl tracking-tight mb-4 max-w-sm leading-tight">
            Alles aus einer Hand
          </h2>
          <p className="text-gray-400 mb-16 max-w-md">Von der Beratung bis zum laufenden Betrieb.</p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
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
              <div key={s.title} className="group bg-white border border-gray-200 rounded-2xl p-7 hover:border-emerald-300 hover:shadow-md transition-all duration-200">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center mb-5">
                  {s.icon}
                </div>
                <h3 className="font-medium text-base mb-2">{s.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIAL ── cremig, einzelnes großes Zitat */}
      <section className="bg-warm-card border-y border-gray-100 py-28">
        <div className="max-w-5xl mx-auto px-6">
          <div className="md:grid md:grid-cols-3 md:gap-16 items-start">
            <div className="mb-10 md:mb-0">
              <p className="text-xs font-medium tracking-widest uppercase text-gray-400 mb-4">Kundenstimmen</p>
              <p className="text-sm text-gray-500 leading-relaxed">
                Unternehmen, die bereits auf lokale KI-Infrastruktur setzen.
              </p>
            </div>
            <div className="md:col-span-2 space-y-6">
              {[
                {
                  quote: 'Seit der Installation läuft unsere interne Dokumentensuche vollautomatisch. Die Einrichtung war unkompliziert und der Support ist erstklassig.',
                  name: 'Markus R.',
                  role: 'Geschäftsführer, Logistik-KMU',
                },
                {
                  quote: 'Endlich eine KI-Lösung, bei der ich nicht das Gefühl habe, dass meine Kundendaten irgendwo in der Cloud landen.',
                  name: 'Sandra K.',
                  role: 'IT-Leiterin, Steuerberatung',
                },
              ].map((t) => (
                <div key={t.name} className="bg-white border border-gray-200 rounded-2xl p-7">
                  <p className="text-gray-700 leading-relaxed mb-5">&bdquo;{t.quote}&ldquo;</p>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center text-xs font-medium text-emerald-700">
                      {t.name[0]}
                    </div>
                    <div>
                      <p className="text-sm font-medium">{t.name}</p>
                      <p className="text-xs text-gray-400">{t.role}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── PRICING ── hell */}
      <section id="preise" className="py-28">
        <div className="max-w-5xl mx-auto px-6">
          <p className="text-xs font-medium tracking-widest uppercase text-emerald-600 mb-4">Preise</p>
          <h2 className="font-serif text-4xl md:text-5xl tracking-tight mb-4 max-w-sm leading-tight">
            Transparent & fair
          </h2>
          <p className="text-gray-400 mb-16">Einmalige Einrichtung oder monatlicher Support – Sie wählen.</p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              {
                name: 'Starter', price: '490€', period: 'einmalig',
                features: ['Installation auf Ihrer Hardware', '1 Modell Ihrer Wahl', 'Einweisung (2h)'],
                featured: false,
              },
              {
                name: 'Business', price: '890€', period: 'einmalig + 149€/Monat',
                features: ['Installation & Konfiguration', 'Bis zu 3 Modelle', 'Hardware-Beratung', 'Support & Updates'],
                featured: true,
              },
              {
                name: 'Enterprise', price: 'Auf Anfrage', period: 'individuell',
                features: ['Maßgeschneiderte Lösung', 'Fine-Tuning', 'SLA & dedizierter Support'],
                featured: false,
              },
            ].map((plan) => (
              <div key={plan.name} className={`relative flex flex-col rounded-2xl p-7 ${plan.featured ? 'bg-emerald-950 text-white' : 'bg-white border border-gray-200'}`}>
                {plan.featured && (
                  <span className="absolute -top-3 left-6 bg-emerald-500 text-white text-[10px] font-medium px-3 py-1 rounded-full tracking-wide">
                    Empfohlen
                  </span>
                )}
                <p className={`text-sm mb-1 ${plan.featured ? 'text-emerald-400' : 'text-gray-400'}`}>{plan.name}</p>
                <p className={`font-serif text-4xl mb-1 ${plan.featured ? 'text-white' : 'text-gray-900'}`}>{plan.price}</p>
                <p className={`text-xs mb-7 ${plan.featured ? 'text-emerald-400' : 'text-gray-400'}`}>{plan.period}</p>
                <ul className={`border-t pt-6 mb-7 space-y-3 flex-1 ${plan.featured ? 'border-emerald-800' : 'border-gray-100'}`}>
                  {plan.features.map((f) => (
                    <li key={f} className={`text-sm flex gap-2.5 ${plan.featured ? 'text-emerald-100' : 'text-gray-500'}`}>
                      <span className={`flex-shrink-0 ${plan.featured ? 'text-emerald-400' : 'text-emerald-500'}`}>✓</span>
                      {f}
                    </li>
                  ))}
                </ul>
                <Link href="/kontakt" className={`block text-center text-sm font-medium py-3 rounded-xl transition-colors ${plan.featured ? 'bg-emerald-500 text-white hover:bg-emerald-400' : 'border border-gray-200 text-gray-700 hover:border-gray-300 hover:bg-gray-50'}`}>
                  Anfragen →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── Card floating in light section */}
      <section className="px-6 pt-8 pb-16">
        <div className="max-w-5xl mx-auto">
          <div className="relative bg-emerald-950 rounded-3xl px-8 md:px-16 py-20 text-center overflow-hidden">
            {/* Subtle radial glow */}
            <div className="absolute inset-0 opacity-50" style={{ background: 'radial-gradient(ellipse 80% 60% at 50% 100%, #065f46, transparent)' }} />
            <div className="relative">
              <p className="text-xs font-medium tracking-widest uppercase text-emerald-400 mb-6">Jetzt starten</p>
              <h2 className="font-serif text-4xl md:text-5xl tracking-tight text-white mb-6 max-w-xl mx-auto leading-tight">
                Bereit für KI auf Ihrem Server?
              </h2>
              <p className="text-emerald-300 mb-10 max-w-md mx-auto">
                Kostenloses Erstgespräch – wir finden heraus, was für Ihr Unternehmen möglich ist.
              </p>
              <Link href="/kontakt" className="inline-block bg-white text-emerald-900 px-8 py-4 rounded-xl text-sm font-medium hover:bg-emerald-50 transition-colors">
                Erstgespräch anfragen →
              </Link>
            </div>
          </div>
        </div>
      </section>

    </main>
  )
}

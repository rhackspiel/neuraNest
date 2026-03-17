'use client'

import { useState } from 'react'

export default function Kontakt() {
  const [sent, setSent] = useState(false)

  return (
    <main>

      {/* ── HERO ── dunkel */}
      <section className="bg-emerald-950 text-white py-28">
        <div className="max-w-5xl mx-auto px-6">
          <p className="text-xs font-medium tracking-widest uppercase text-emerald-400 mb-4">Kontakt</p>
          <h1 className="font-serif text-5xl md:text-6xl leading-tight tracking-tight max-w-xl">
            Lassen Sie uns{' '}
            <em className="text-emerald-400 not-italic">sprechen</em>
          </h1>
          <p className="text-emerald-200 text-lg mt-6 max-w-md leading-relaxed">
            Haben Sie Fragen zu lokaler KI oder möchten Sie ein unverbindliches Erstgespräch vereinbaren?
          </p>
        </div>
      </section>

      {/* ── FORMULAR ── hell */}
      <section className="py-24">
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-[260px_1fr] gap-16">

            {/* Contact info */}
            <div>
              <p className="text-xs font-medium tracking-widest uppercase text-gray-400 mb-8">Direkt erreichen</p>
              <div className="space-y-8">
                {[
                  { label: 'E-Mail', value: 'hackspiel@mailbox.org', href: 'mailto:hackspiel@mailbox.org' },
                  { label: 'Telefon', value: '+43 676 3828700', href: 'tel:+436763828700' },
                  { label: 'Standort', value: 'Wien, Österreich', href: null },
                  { label: 'Antwortzeit', value: 'In der Regel innerhalb von 24 Stunden', href: null },
                ].map((item) => (
                  <div key={item.label} className="border-b border-gray-100 pb-6 last:border-0">
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1.5">{item.label}</p>
                    {item.href ? (
                      <a href={item.href} className="text-sm text-emerald-700 hover:underline">{item.value}</a>
                    ) : (
                      <p className="text-sm text-gray-600">{item.value}</p>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Form */}
            {!sent ? (
              <div className="bg-white border border-gray-200 rounded-2xl p-8 shadow-sm">
                <h2 className="font-serif text-2xl tracking-tight mb-6">Nachricht schreiben</h2>
                <div className="space-y-5">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs text-gray-500 mb-1.5">Vorname</label>
                      <input type="text" placeholder="Max" className="w-full bg-warm border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-emerald-400 transition-colors" />
                    </div>
                    <div>
                      <label className="block text-xs text-gray-500 mb-1.5">Nachname</label>
                      <input type="text" placeholder="Mustermann" className="w-full bg-warm border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-emerald-400 transition-colors" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs text-gray-500 mb-1.5">E-Mail</label>
                    <input type="email" placeholder="max@firma.at" className="w-full bg-warm border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-emerald-400 transition-colors" />
                  </div>
                  <div>
                    <label className="block text-xs text-gray-500 mb-1.5">Unternehmen <span className="text-gray-400">(optional)</span></label>
                    <input type="text" placeholder="Musterfirma GmbH" className="w-full bg-warm border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-emerald-400 transition-colors" />
                  </div>
                  <div>
                    <label className="block text-xs text-gray-500 mb-1.5">Ihr Anliegen</label>
                    <select className="w-full bg-warm border border-gray-200 rounded-lg px-4 py-2.5 text-sm text-gray-600 focus:outline-none focus:border-emerald-400 transition-colors">
                      <option value="">Bitte wählen...</option>
                      <option>Installation & Setup</option>
                      <option>Hardware-Beratung</option>
                      <option>Wartung & Support</option>
                      <option>Allgemeine Anfrage</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs text-gray-500 mb-1.5">Nachricht</label>
                    <textarea rows={5} placeholder="Beschreiben Sie kurz Ihr Vorhaben oder Ihre Frage..." className="w-full bg-warm border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-emerald-400 transition-colors resize-none" />
                  </div>
                  <button
                    onClick={() => setSent(true)}
                    className="w-full bg-emerald-600 text-white px-6 py-3 rounded-xl text-sm font-medium hover:bg-emerald-700 transition-colors"
                  >
                    Nachricht senden →
                  </button>
                </div>
              </div>
            ) : (
              <div className="bg-emerald-950 rounded-2xl p-12 flex flex-col items-start justify-center">
                <div className="w-12 h-12 rounded-full bg-emerald-800 flex items-center justify-center mb-6 text-emerald-300 text-xl">✓</div>
                <p className="text-white font-serif text-2xl mb-2">Vielen Dank!</p>
                <p className="text-emerald-300 text-sm leading-relaxed">Raffael meldet sich in der Regel innerhalb von 24 Stunden bei Ihnen.</p>
              </div>
            )}
          </div>
        </div>
      </section>

    </main>
  )
}

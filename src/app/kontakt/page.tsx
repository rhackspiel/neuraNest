'use client'

import { useState } from 'react'

export default function Kontakt() {
  const [sent, setSent] = useState(false)

  return (
    <main className="max-w-5xl mx-auto px-6 py-16">

      <p className="text-xs font-medium tracking-widest uppercase text-emerald-700 mb-4">Kontakt</p>
      <h1 className="font-serif text-5xl leading-tight tracking-tight mb-4">
        Lassen Sie uns <em className="text-emerald-600 not-italic">sprechen</em>
      </h1>
      <p className="text-gray-500 text-lg mb-12 max-w-md">
        Haben Sie Fragen zu lokaler KI oder möchten Sie ein unverbindliches Erstgespräch vereinbaren? Ich freue mich auf Ihre Nachricht.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-[280px_1fr] gap-16">

        {/* Contact info */}
        <div className="space-y-8">
          {[
            { label: 'E-Mail', value: 'hackspiel@mailbox.org', href: 'mailto:hackspiel@mailbox.org' },
            { label: 'Telefon', value: '+43 676 3828700', href: 'tel:+436763828700' },
            { label: 'Standort', value: 'Wien, Österreich', href: null },
            { label: 'Antwortzeit', value: 'In der Regel innerhalb von 24 Stunden', href: null },
          ].map((item, i) => (
            <div key={item.label}>
              {i > 0 && <div className="border-t border-gray-100 mb-8" />}
              <p className="text-xs text-gray-400 uppercase tracking-widest mb-1">{item.label}</p>
              {item.href ? (
                <a href={item.href} className="text-sm text-emerald-700 hover:underline">{item.value}</a>
              ) : (
                <p className="text-sm text-gray-600">{item.value}</p>
              )}
            </div>
          ))}
        </div>

        {/* Form */}
        {!sent ? (
          <div className="space-y-5">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs text-gray-500 mb-1.5">Vorname</label>
                <input type="text" placeholder="Max" className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-emerald-400 transition-colors" />
              </div>
              <div>
                <label className="block text-xs text-gray-500 mb-1.5">Nachname</label>
                <input type="text" placeholder="Mustermann" className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-emerald-400 transition-colors" />
              </div>
            </div>
            <div>
              <label className="block text-xs text-gray-500 mb-1.5">E-Mail</label>
              <input type="email" placeholder="max@firma.at" className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-emerald-400 transition-colors" />
            </div>
            <div>
              <label className="block text-xs text-gray-500 mb-1.5">Unternehmen <span className="text-gray-400">(optional)</span></label>
              <input type="text" placeholder="Musterfirma GmbH" className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-emerald-400 transition-colors" />
            </div>
            <div>
              <label className="block text-xs text-gray-500 mb-1.5">Ihr Anliegen</label>
              <select className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm text-gray-600 focus:outline-none focus:border-emerald-400 transition-colors bg-white">
                <option value="">Bitte wählen...</option>
                <option>Installation & Setup</option>
                <option>Hardware-Beratung</option>
                <option>Wartung & Support</option>
                <option>Allgemeine Anfrage</option>
              </select>
            </div>
            <div>
              <label className="block text-xs text-gray-500 mb-1.5">Nachricht</label>
              <textarea rows={5} placeholder="Beschreiben Sie kurz Ihr Vorhaben oder Ihre Frage..." className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-emerald-400 transition-colors resize-none" />
            </div>
            <button
              onClick={() => setSent(true)}
              className="bg-emerald-600 text-white px-6 py-3 rounded-lg text-sm font-medium hover:bg-emerald-700 transition-colors"
            >
              Nachricht senden →
            </button>
          </div>
        ) : (
          <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-8">
            <p className="text-emerald-800 font-medium mb-1">Vielen Dank für Ihre Nachricht!</p>
            <p className="text-sm text-emerald-700">Raffael meldet sich in der Regel innerhalb von 24 Stunden bei Ihnen.</p>
          </div>
        )}
      </div>
    </main>
  )
}

'use client'

import { useState, useEffect } from 'react'

const examples = [
  {
    query: 'Fasse diese Rechnung in 3 Sätzen zusammen.',
    response: 'Die Rechnung von Lieferant GmbH über 4.820 € umfasst IT-Hardware für März 2026. Zahlungsziel ist 30 Tage netto. Skonto von 2 % bei Zahlung innerhalb von 10 Tagen.',
    model: 'Llama 3.3',
  },
  {
    query: 'Welche Risiken hat dieser Vertragsentwurf?',
    response: 'Ich habe 2 kritische Klauseln gefunden: Der Haftungsausschluss in §7 ist sehr weitreichend. Die Kündigungsfrist in §12 beträgt nur 14 Tage – das ist ungewöhnlich kurz.',
    model: 'Mistral',
  },
  {
    query: 'Erstelle eine Mahnung für Rechnung Nr. 2024-089.',
    response: 'Sehr geehrte Damen und Herren, wir erlauben uns, Sie an die offene Rechnung Nr. 2024-089 vom 15. Februar in Höhe von 3.200 € zu erinnern. Bitte überweisen Sie den Betrag bis zum 31. März.',
    model: 'Llama 3.3',
  },
]

type Phase = 'typing-query' | 'thinking' | 'typing-response' | 'done'

export default function AnimatedDemo() {
  const [index, setIndex] = useState(0)
  const [phase, setPhase] = useState<Phase>('typing-query')
  const [queryText, setQueryText] = useState('')
  const [responseText, setResponseText] = useState('')
  const [dots, setDots] = useState('.')

  const ex = examples[index]

  // Reset on new example
  useEffect(() => {
    setQueryText('')
    setResponseText('')
    setPhase('typing-query')
  }, [index])

  // Typewriter & phase logic
  useEffect(() => {
    if (phase === 'typing-query') {
      if (queryText.length < ex.query.length) {
        const t = setTimeout(() => setQueryText(ex.query.slice(0, queryText.length + 1)), 38)
        return () => clearTimeout(t)
      } else {
        const t = setTimeout(() => setPhase('thinking'), 600)
        return () => clearTimeout(t)
      }
    }
    if (phase === 'thinking') {
      const t = setTimeout(() => setPhase('typing-response'), 1400)
      return () => clearTimeout(t)
    }
    if (phase === 'typing-response') {
      if (responseText.length < ex.response.length) {
        const t = setTimeout(() => setResponseText(ex.response.slice(0, responseText.length + 1)), 18)
        return () => clearTimeout(t)
      } else {
        const t = setTimeout(() => setPhase('done'), 400)
        return () => clearTimeout(t)
      }
    }
    if (phase === 'done') {
      const t = setTimeout(() => setIndex((i) => (i + 1) % examples.length), 3200)
      return () => clearTimeout(t)
    }
  }, [phase, queryText, responseText, ex])

  // Animated dots
  useEffect(() => {
    if (phase !== 'thinking') return
    const t = setInterval(() => setDots((d) => (d.length >= 3 ? '.' : d + '.')), 350)
    return () => clearInterval(t)
  }, [phase])

  return (
    <div className="bg-emerald-950 rounded-2xl overflow-hidden shadow-xl shadow-emerald-900/20 border border-emerald-900">

      {/* Window bar */}
      <div className="flex items-center gap-2 px-4 py-3 border-b border-emerald-900">
        <span className="w-2.5 h-2.5 rounded-full bg-emerald-800" />
        <span className="w-2.5 h-2.5 rounded-full bg-emerald-800" />
        <span className="w-2.5 h-2.5 rounded-full bg-emerald-800" />
        <span className="ml-3 text-xs text-emerald-500 font-medium">{ex.model} · läuft lokal</span>
        <span className="ml-auto flex items-center gap-1.5 text-xs text-emerald-500">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          online
        </span>
      </div>

      {/* Chat */}
      <div className="p-5 space-y-4 min-h-[260px] flex flex-col justify-end">

        {/* User message */}
        <div className="flex justify-end">
          <div className="bg-emerald-800 text-white text-sm px-4 py-2.5 rounded-2xl rounded-tr-sm max-w-[85%] leading-relaxed">
            {queryText}
            {phase === 'typing-query' && (
              <span className="inline-block w-0.5 h-4 bg-emerald-300 ml-0.5 animate-pulse align-middle" />
            )}
          </div>
        </div>

        {/* Thinking */}
        {(phase === 'thinking' || phase === 'typing-response' || phase === 'done') && (
          <div className="flex items-start gap-2.5">
            <div className="w-7 h-7 rounded-full bg-emerald-800 flex items-center justify-center flex-shrink-0 mt-0.5">
              <svg className="w-3.5 h-3.5 stroke-emerald-300" viewBox="0 0 24 24" fill="none" strokeWidth="1.5" strokeLinecap="round">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z"/>
                <path d="M8 12h8M12 8v8"/>
              </svg>
            </div>
            <div className="bg-emerald-900 border border-emerald-800 text-emerald-100 text-sm px-4 py-2.5 rounded-2xl rounded-tl-sm max-w-[85%] leading-relaxed">
              {phase === 'thinking' ? (
                <span className="text-emerald-400">{dots}</span>
              ) : (
                <>
                  {responseText}
                  {phase === 'typing-response' && (
                    <span className="inline-block w-0.5 h-4 bg-emerald-400 ml-0.5 animate-pulse align-middle" />
                  )}
                </>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Footer bar */}
      <div className="px-5 pb-4">
        <div className="flex items-center gap-2 bg-emerald-900 border border-emerald-800 rounded-xl px-4 py-2.5">
          <span className="text-xs text-emerald-600 flex-1">Nachricht eingeben...</span>
          <svg className="w-4 h-4 stroke-emerald-600" viewBox="0 0 24 24" fill="none" strokeWidth="1.5" strokeLinecap="round">
            <path d="M22 2L11 13M22 2L15 22l-4-9-9-4 20-7z"/>
          </svg>
        </div>
        <p className="text-[10px] text-emerald-700 mt-2 text-center">
          Keine Daten verlassen Ihr Netzwerk
        </p>
      </div>
    </div>
  )
}

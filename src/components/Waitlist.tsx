'use client'

import { useState } from 'react'
import emailjs from '@emailjs/browser'

const PERKS = [
  'Acceso beta privada',
  'Precio early adopter',
  'Onboarding personalizado',
  'Influencia en el roadmap',
]

const COUNTERS = [
  { val: '342', label: 'negocios en lista' },
  { val: 'Q3',  label: 'Lanzamiento 2026' },
  { val: '50',  label: 'Plazas beta restantes' },
]

export default function Waitlist() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Ingresa un email válido.')
      setTimeout(() => setError(null), 2500)
      return
    }
    setLoading(true)
    try {
      await emailjs.send(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!,
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID!,
        { user_email: email, date: new Date().toLocaleString('es-MX') },
        { publicKey: process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY! },
      )
      setSubmitted(true)
    } catch {
      setError('Algo salió mal. Intenta de nuevo.')
      setTimeout(() => setError(null), 3000)
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="py-32 relative overflow-hidden" id="waitlist">
      {/* BG */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0A0A0F] via-[#0F172A] to-[#1E293B]" />
      <div className="absolute inset-0"
        style={{
          backgroundImage: 'radial-gradient(circle, rgba(71,85,105,.25) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
          maskImage: 'radial-gradient(ellipse 80% 80% at 50% 50%, black 30%, transparent 100%)',
        }}
      />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] pointer-events-none"
        style={{ background: 'radial-gradient(ellipse, rgba(71,85,105,.2) 0%, transparent 70%)' }}
      />

      <div className="relative z-10 mx-auto max-w-6xl px-6 text-center">

        <div className="mb-5">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-widest uppercase text-white/50 bg-white/6 border border-white/10 px-3 py-1 rounded-full">
            <span className="w-1.5 h-1.5 rounded-full bg-white/50 animate-pulse-dot" />
            Acceso anticipado · Plazas limitadas
          </span>
        </div>

        <h2 className="font-[family-name:var(--font-jakarta)] font-extrabold tracking-tight text-[2.8rem] text-white leading-[1.15] mb-4">
          Sé de los primeros en{' '}
          <span className="text-gradient">transformar tu negocio.</span>
        </h2>
        <p className="text-lg text-white/55 max-w-[520px] mx-auto mb-12 leading-relaxed">
          Los early adopters obtienen acceso prioritario, precios especiales
          y la oportunidad de moldear el producto con nosotros.
        </p>

        {/* Form */}
        {submitted ? (
          <div className="inline-flex items-center gap-3 bg-white/6 border border-white/12 rounded-2xl px-8 py-5 text-[15px] font-semibold text-white mb-8">
            <span className="w-7 h-7 rounded-full bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400 font-bold text-[13px]">
              ✓
            </span>
            ¡Listo! Te avisaremos antes que nadie.
            <span className="text-white/40 font-normal">{email}</span>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mb-4">
            <div className={`inline-flex max-w-[480px] w-full bg-white/6 border rounded-2xl p-2 backdrop-blur-sm gap-2 transition-colors ${
              error ? 'border-rose-500/50' : 'border-white/12'
            }`}>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="tu@negocio.com"
                className="flex-1 bg-transparent border-none outline-none text-white text-[15px] placeholder:text-white/30 px-3"
              />
              <button
                type="submit"
                disabled={loading}
                className="inline-flex items-center gap-2 bg-gradient-to-r from-slate-700 to-slate-600 text-white font-semibold text-[14px] px-5 py-3 rounded-xl shadow-[0_4px_14px_rgba(51,65,85,.4)] hover:-translate-y-px hover:shadow-[0_6px_20px_rgba(51,65,85,.5)] transition-all flex-shrink-0 disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {loading ? 'Enviando...' : 'Unirme ahora'}
                {!loading && (
                  <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
                    <path d="M2 6.5h9M7.5 3l3.5 3.5-3.5 3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                )}
              </button>
            </div>
            {error && (
              <p className="text-rose-400 text-[12px] font-medium mt-2">{error}</p>
            )}
          </form>
        )}

        <p className="text-[12px] text-white/35 mb-12">
          Sin tarjeta de crédito. Sin compromisos. Solo tu lugar asegurado.
        </p>

        {/* Perks */}
        <div className="flex flex-wrap items-center justify-center gap-6 mb-14">
          {PERKS.map((perk) => (
            <div key={perk} className="flex items-center gap-2 text-[13px] font-medium text-white/55">
              <span className="w-5 h-5 rounded-full bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400 font-bold text-[10px]">✓</span>
              {perk}
            </div>
          ))}
        </div>

        {/* Counters */}
        <div className="inline-flex flex-wrap justify-center gap-px bg-white/8 border border-white/10 rounded-2xl overflow-hidden">
          {COUNTERS.map(({ val, label }, i) => (
            <div key={label} className={`flex flex-col items-center px-10 py-5 bg-white/3 ${i < COUNTERS.length - 1 ? 'border-r border-white/8' : ''}`}>
              <span className="font-[family-name:var(--font-jakarta)] text-[2rem] font-extrabold text-white tracking-tight leading-none">{val}</span>
              <span className="text-[12px] text-white/35 font-medium mt-1">{label}</span>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}

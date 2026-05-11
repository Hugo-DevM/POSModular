'use client'

import { useEffect, useRef, useState } from 'react'

const SPEED_BARS = [
  { label: 'Carga',   val: '0.4s', pct: 95 },
  { label: 'Venta',   val: '0.8s', pct: 90 },
  { label: 'Sync',    val: '1.1s', pct: 85 },
  { label: 'Reporte', val: '0.2s', pct: 98 },
]

export default function UXSection() {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true) },
      { threshold: 0.3 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section className="py-24 bg-[#FAFAFA]">
      <div className="mx-auto max-w-6xl px-6">

        <div className="text-center mb-4">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-widest uppercase text-slate-700 bg-slate-100 border border-slate-200 px-3 py-1 rounded-full">
            Experiencia
          </span>
        </div>
        <h2 className="font-[family-name:var(--font-jakarta)] font-extrabold tracking-tight text-[2.6rem] text-[#0A0A0F] text-center leading-[1.15] mb-4">
          Rápido. Silencioso.{' '}
          <span className="text-gradient">Siempre contigo.</span>
        </h2>
        <p className="text-center text-lg text-[#6B7280] max-w-[520px] mx-auto mb-14 leading-relaxed">
          Un sistema que desaparece. Que no molesta, no interrumpe, no falla.
          Solo hace su trabajo — perfectamente.
        </p>

        <div ref={ref} className="grid grid-cols-1 lg:grid-cols-2 gap-4">

          {/* Dark performance card */}
          <div className="bg-gradient-to-br from-[#0A0A0F] to-[#0F172A] border border-slate-600/20 rounded-[24px] p-10 flex flex-col justify-between gap-8">
            <div>
              <div className="text-[11px] font-bold tracking-widest uppercase text-slate-500 mb-3">Performance</div>
              <h3 className="font-[family-name:var(--font-jakarta)] text-[1.4rem] font-bold text-white mb-3 leading-snug">
                Diseñado para<br/>la velocidad pico.
              </h3>
              <p className="text-[14px] text-white/50 leading-[1.7]">
                Cada interacción optimizada para las horas más exigentes.
                Cola de tickets, procesamiento paralelo, respuesta sub-segundo.
              </p>
            </div>

            {/* Speed bars */}
            <div className="space-y-3">
              {SPEED_BARS.map(({ label, val, pct }) => (
                <div key={label} className="flex items-center gap-3">
                  <span className="text-[11px] font-semibold text-white/40 w-16 text-right flex-shrink-0">{label}</span>
                  <div className="flex-1 h-1.5 bg-white/8 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-slate-600 to-slate-500 origin-left transition-transform duration-[1400ms] ease-out"
                      style={{
                        transform: visible ? 'scaleX(1)' : 'scaleX(0)',
                        width: `${pct}%`,
                      }}
                    />
                  </div>
                  <span className="font-[family-name:var(--font-mono-jetbrains)] text-[11px] text-white/35 w-9 flex-shrink-0">{val}</span>
                </div>
              ))}

              <div className="mt-4 inline-flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/20 rounded-full px-4 py-2 text-[12px] font-semibold text-emerald-400">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse-dot" />
                Operando offline · 47 ventas en cola · Sincronizará al reconectar
              </div>
            </div>
          </div>

          {/* Right column */}
          <div className="flex flex-col gap-4">
            <div className="bg-white border border-[#E5E7EB] rounded-[24px] p-8 hover:border-slate-300 hover:shadow-md transition-all duration-200">
              <div className="text-[11px] font-bold tracking-widest uppercase text-slate-700 mb-3">Usabilidad</div>
              <h3 className="font-[family-name:var(--font-jakarta)] text-[1.2rem] font-bold text-[#0A0A0F] mb-3 leading-snug">
                Zero curva<br/>de aprendizaje.
              </h3>
              <p className="text-[14px] text-[#6B7280] leading-[1.7]">
                Tus empleados van a entender el sistema el primer día.
                Diseñamos cada pantalla eliminando todo lo que no es esencial.
              </p>
            </div>

            <div className="bg-white border border-[#E5E7EB] rounded-[24px] p-8 hover:border-slate-300 hover:shadow-md transition-all duration-200">
              <div className="text-[11px] font-bold tracking-widest uppercase text-slate-700 mb-3">Personalización</div>
              <h3 className="font-[family-name:var(--font-jakarta)] text-[1.2rem] font-bold text-[#0A0A0F] mb-3 leading-snug">
                Tu negocio,<br/>tu flujo.
              </h3>
              <p className="text-[14px] text-[#6B7280] leading-[1.7]">
                NEXO se configura según tu operación — no al revés.
                Ajusta permisos, pantallas y flujos sin necesitar a un técnico.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

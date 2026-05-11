const OLD_ITEMS = [
  'Funciones genéricas que no aplican a tu negocio',
  'Pagas por módulos que nunca usarás',
  'Interfaz diseñada para todo, perfecta para nada',
  'Depende 100% de internet para funcionar',
  'Curva de aprendizaje larga y costosa',
  'Soporte lento, actualizaciones esporádicas',
]

const NEW_ITEMS = [
  'Módulos especializados para tu giro exacto',
  'Solo pagas por lo que realmente usas',
  'Interfaz adaptada a tu operación específica',
  'Opera 100% offline, sincroniza al reconectar',
  'Adopción en horas, no en semanas',
  'Actualizaciones continuas y soporte dedicado',
]

export default function Comparison() {
  return (
    <section className="py-24 bg-white">
      <div className="mx-auto max-w-6xl px-6">

        <div className="text-center mb-4">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-widest uppercase text-slate-700 bg-slate-100 border border-slate-200 px-3 py-1 rounded-full">
            Diferenciación
          </span>
        </div>
        <h2 className="font-[family-name:var(--font-jakarta)] font-extrabold tracking-tight text-[2.6rem] text-[#0A0A0F] text-center leading-[1.15] mb-4">
          Hecho para{' '}
          <span className="text-gradient">tu negocio.</span>
          <br />
          No para el negocio promedio.
        </h2>
        <p className="text-center text-lg text-[#6B7280] max-w-[520px] mx-auto mb-14 leading-relaxed">
          Los POS tradicionales te dan un sistema genérico. NEXO te da un sistema que entiende cómo operas.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

          {/* Old */}
          <div className="bg-[#FAFAFA] border border-[#E5E7EB] rounded-[24px] p-10">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-9 h-9 rounded-[10px] bg-[#F3F4F6] flex items-center justify-center">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <rect x="2" y="2" width="12" height="12" rx="2" stroke="#9CA3AF" strokeWidth="1.5"/>
                </svg>
              </div>
              <div>
                <div className="text-[10px] font-bold tracking-widest uppercase text-[#9CA3AF] mb-0.5">POS tradicional</div>
                <div className="text-[15px] font-bold text-[#9CA3AF]">El sistema para todos</div>
              </div>
            </div>
            <ul className="space-y-3.5">
              {OLD_ITEMS.map((item) => (
                <li key={item} className="flex items-start gap-3 text-[14px] text-[#9CA3AF] leading-[1.6]">
                  <span className="w-5 h-5 rounded-full bg-rose-50 flex items-center justify-center text-rose-500 font-bold text-[11px] flex-shrink-0 mt-0.5">✕</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* New */}
          <div className="bg-gradient-to-br from-[#0F172A] to-[#1E293B] border border-slate-600/25 rounded-[24px] p-10 relative overflow-hidden">
            <div className="absolute -top-20 -right-16 w-64 h-64 rounded-full pointer-events-none"
              style={{ background: 'radial-gradient(circle, rgba(100,116,139,.2), transparent 70%)' }} />
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-9 h-9 rounded-[10px] bg-slate-600/20 flex items-center justify-center">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <rect x="1.5" y="1.5" width="5.5" height="5.5" rx="1.5" fill="#CBD5E1"/>
                    <rect x="9" y="1.5" width="5.5" height="5.5" rx="1.5" fill="#CBD5E1" fillOpacity=".5"/>
                    <rect x="1.5" y="9" width="5.5" height="5.5" rx="1.5" fill="#CBD5E1" fillOpacity=".5"/>
                    <rect x="9" y="9" width="5.5" height="5.5" rx="1.5" fill="#CBD5E1"/>
                  </svg>
                </div>
                <div>
                  <div className="text-[10px] font-bold tracking-widest uppercase text-slate-400/60 mb-0.5">NEXO POS</div>
                  <div className="text-[15px] font-bold text-white">El sistema para ti</div>
                </div>
              </div>
              <ul className="space-y-3.5">
                {NEW_ITEMS.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-[14px] text-white/75 leading-[1.6]">
                    <span className="w-5 h-5 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-400 font-bold text-[11px] flex-shrink-0 mt-0.5">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}

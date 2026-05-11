const STEPS = [
  {
    num: '01',
    title: 'El núcleo universal',
    desc: 'Todo parte de un núcleo robusto: ventas, caja, inventario, clientes, empleados, cortes y reportes. La base que cualquier negocio necesita, lista desde el primer día.',
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
        <rect x="3" y="3" width="7" height="7" rx="2" stroke="currentColor" strokeWidth="1.5"/>
        <rect x="12" y="3" width="7" height="7" rx="2" stroke="currentColor" strokeWidth="1.5"/>
        <rect x="3" y="12" width="7" height="7" rx="2" stroke="currentColor" strokeWidth="1.5"/>
        <rect x="12" y="12" width="7" height="7" rx="2" stroke="currentColor" strokeWidth="1.5"/>
      </svg>
    ),
  },
  {
    num: '02',
    title: 'Instalas tu módulo',
    desc: 'Seleccionas el módulo que corresponde a tu tipo de negocio. Cafetería, barbería, retail, farmacia. Cada módulo agrega exactamente las funciones que tu operación requiere.',
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
        <path d="M11 3v4M11 15v4M3 11h4M15 11h4M5.6 5.6l2.8 2.8M13.6 13.6l2.8 2.8M5.6 16.4l2.8-2.8M13.6 8.4l2.8-2.8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    num: '03',
    title: 'Tu POS, listo',
    desc: 'El sistema se configura para tu operación exacta. Sin funciones de más. Sin pantallas que no entiendes. Solo lo que necesitas, exactamente como lo necesitas.',
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
        <path d="M5 11l5 5 8-9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
]

export default function HowItWorks() {
  return (
    <section className="py-24 bg-white" id="sistema">
      <div className="mx-auto max-w-6xl px-6">

        <div className="text-center mb-4">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-widest uppercase text-slate-700 bg-slate-100 border border-slate-200 px-3 py-1 rounded-full">
            Cómo funciona
          </span>
        </div>
        <h2 className="font-[family-name:var(--font-jakarta)] font-extrabold tracking-tight text-[2.6rem] text-[#0A0A0F] text-center leading-[1.15] mb-4">
          Un sistema. Tu negocio.{' '}
          <span className="text-gradient">Sin compromisos.</span>
        </h2>
        <p className="text-center text-lg text-[#6B7280] max-w-[520px] mx-auto mb-16 leading-relaxed">
          NEXO combina un núcleo universal con módulos especializados que se instalan según tu giro.
          Sin pagar por lo que no necesitas.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-[#E5E7EB] rounded-[24px] overflow-hidden shadow-[0_4px_16px_rgba(0,0,0,.08)]">
          {STEPS.map(({ num, title, desc, icon }) => (
            <div key={num} className="bg-white p-10">
              <span className="font-[family-name:var(--font-mono-jetbrains)] text-[11px] font-semibold text-slate-700 tracking-widest uppercase block mb-5">
                {num}
              </span>
              <div className="w-12 h-12 rounded-[12px] bg-slate-100 flex items-center justify-center mb-5 text-slate-700">
                {icon}
              </div>
              <h3 className="font-[family-name:var(--font-jakarta)] text-[1.05rem] font-bold text-[#0A0A0F] mb-3">
                {title}
              </h3>
              <p className="text-[14px] text-[#6B7280] leading-[1.7]">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

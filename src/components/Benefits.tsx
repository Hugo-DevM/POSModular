type Benefit = {
  title: string
  desc: string
  iconBg: string
  icon: React.ReactNode
}

const BENEFITS: Benefit[] = [
  {
    title: 'Velocidad extrema',
    iconBg: 'bg-slate-100 text-slate-700',
    desc: 'Cada venta en menos de un segundo. Interfaz diseñada para fluidez táctil, accesos rápidos y flujos mínimos. Menos toques, más ventas.',
    icon: <svg width="22" height="22" viewBox="0 0 22 22" fill="none"><path d="M11 3l2.5 5 5.5.8-4 3.9.9 5.5L11 15.5l-4.9 2.7.9-5.5L3 8.8l5.5-.8L11 3z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/></svg>,
  },
  {
    title: '100% offline',
    iconBg: 'bg-emerald-50 text-emerald-600',
    desc: 'Sin internet, sin problemas. NEXO opera completamente offline y sincroniza todo en cuanto recuperas señal. Tu negocio no para.',
    icon: <svg width="22" height="22" viewBox="0 0 22 22" fill="none"><path d="M3 11c0 4.4 3.6 8 8 8s8-3.6 8-8-3.6-8-8-8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/><path d="M3 11h4M15 11h4M11 7v4l2 2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  },
  {
    title: 'Multi-sucursal',
    iconBg: 'bg-blue-50 text-blue-600',
    desc: 'Una sola plataforma para todas tus sucursales. Reportes consolidados, inventario en tiempo real y control total desde donde estés.',
    icon: <svg width="22" height="22" viewBox="0 0 22 22" fill="none"><path d="M7 11h8M11 7l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/><circle cx="11" cy="11" r="8" stroke="currentColor" strokeWidth="1.5"/></svg>,
  },
  {
    title: 'Modular y escalable',
    iconBg: 'bg-amber-50 text-amber-600',
    desc: 'Empieza con lo básico. Agrega módulos conforme creces. Tu POS evoluciona con tu negocio, sin migraciones ni cambios de plataforma.',
    icon: <svg width="22" height="22" viewBox="0 0 22 22" fill="none"><rect x="3" y="3" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.5"/><rect x="12" y="3" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.5"/><rect x="3" y="12" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.5"/><path d="M12 15.5h7M15.5 12v7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>,
  },
  {
    title: 'Sin curva de aprendizaje',
    iconBg: 'bg-teal-50 text-teal-600',
    desc: 'Diseñada para personas, no para ingenieros. Tus empleados aprenden el sistema en minutos, no en semanas. Adopción inmediata.',
    icon: <svg width="22" height="22" viewBox="0 0 22 22" fill="none"><path d="M7 11h8M11 7l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/><rect x="3" y="4" width="16" height="10" rx="2" stroke="currentColor" strokeWidth="1.5"/><path d="M8 18h6M11 14v4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>,
  },
  {
    title: 'Inteligencia integrada',
    iconBg: 'bg-rose-50 text-rose-600',
    desc: 'Reportes automáticos, alertas de inventario, predicciones de demanda y estadísticas que te ayudan a tomar mejores decisiones cada día.',
    icon: <svg width="22" height="22" viewBox="0 0 22 22" fill="none"><path d="M8.5 17h5M9.5 19.5h3M11 3C7.7 3 5 5.7 5 9c0 2.4 1.4 4.5 3.5 5.5V17h5v-2.5C15.6 13.5 17 11.4 17 9c0-3.3-2.7-6-6-6z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/></svg>,
  },
]

export default function Benefits() {
  return (
    <section className="py-24 bg-[#FAFAFA]" id="beneficios">
      <div className="mx-auto max-w-6xl px-6">

        <div className="text-center mb-4">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-widest uppercase text-slate-700 bg-slate-100 border border-slate-200 px-3 py-1 rounded-full">
            Beneficios
          </span>
        </div>
        <h2 className="font-[family-name:var(--font-jakarta)] font-extrabold tracking-tight text-[2.6rem] text-[#0A0A0F] text-center leading-[1.15] mb-4">
          Construido para la{' '}
          <span className="text-gradient">operación real.</span>
        </h2>
        <p className="text-center text-lg text-[#6B7280] max-w-[520px] mx-auto mb-14 leading-relaxed">
          No para demos. Para las horas pico, las fallas de internet y los días más exigentes de tu negocio.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-[#E5E7EB] rounded-[24px] overflow-hidden shadow-[0_4px_16px_rgba(0,0,0,.08)]">
          {BENEFITS.map(({ title, desc, iconBg, icon }) => (
            <div
              key={title}
              className="bg-white hover:bg-[#FAFAFF] transition-colors p-10 flex items-start gap-5"
            >
              <div className={`w-12 h-12 rounded-[12px] flex items-center justify-center flex-shrink-0 ${iconBg}`}>
                {icon}
              </div>
              <div>
                <h4 className="font-[family-name:var(--font-jakarta)] text-[1rem] font-bold text-[#0A0A0F] mb-2">{title}</h4>
                <p className="text-[14px] text-[#6B7280] leading-[1.7]">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

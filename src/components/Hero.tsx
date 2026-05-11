'use client'

import { motion } from 'framer-motion'

const AVATARS = [
  { init: 'JL', grad: 'from-slate-700 to-slate-600' },
  { init: 'MR', grad: 'from-emerald-600 to-green-400' },
  { init: 'CS', grad: 'from-amber-500 to-yellow-400' },
  { init: 'AR', grad: 'from-rose-600 to-pink-400' },
  { init: '+',  grad: 'from-blue-500 to-indigo-400' },
]

const SIDEBAR_ITEMS = [
  { icon: '▣', label: 'Panel',      active: true },
  { icon: '◈', label: 'Ventas',     active: false },
  { icon: '◫', label: 'Inventario', active: false },
  { icon: '◉', label: 'Clientes',   active: false },
  { icon: '◎', label: 'Empleados',  active: false },
  { icon: '◐', label: 'Reportes',   active: false },
]

const STATS = [
  { val: '$14,820', label: 'Ventas hoy', change: '↑ +18.4%' },
  { val: '247',     label: 'Tickets',    change: '↑ +12.1%' },
]

const CHART_BARS = [40, 55, 35, 70, 60, 90, 75]

const PRODUCTS = [
  { name: 'Latte',     cat: 'Bebidas',   price: '$85' },
  { name: 'Croissant', cat: 'Alimentos', price: '$52' },
  { name: 'Frappe',    cat: 'Bebidas',   price: '$95' },
]

function fade(delay = 0) {
  return {
    initial:    { opacity: 0, y: 24 },
    animate:    { opacity: 1, y: 0 },
    transition: { duration: 0.7, delay, ease: [0.25, 0.46, 0.45, 0.94] as const },
  }
}

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden bg-[#FAFAFA]">

      {/* BG */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="dot-grid absolute inset-0" />
        <div className="animate-blob absolute -top-40 -left-32 w-[600px] h-[600px] rounded-full"
          style={{ background: 'radial-gradient(ellipse, rgba(71,85,105,.10) 0%, transparent 65%)' }} />
        <div className="animate-blob animation-delay-4000 absolute -bottom-40 -right-32 w-[500px] h-[500px] rounded-full"
          style={{ background: 'radial-gradient(ellipse, rgba(100,116,139,.07) 0%, transparent 65%)' }} />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-6 grid lg:grid-cols-2 gap-16 items-center w-full">

        {/* ── Copy ── */}
        <div>
          <motion.div {...fade(0)}>
            <div className="inline-flex items-center gap-2 mb-7 px-1.5 pr-4 py-1 bg-white border border-slate-300/80 rounded-full shadow-sm backdrop-blur-sm">
              <span className="bg-gradient-to-r from-slate-700 to-slate-600 text-white text-[10px] font-bold tracking-widest uppercase px-2.5 py-1 rounded-full">
                Próximamente
              </span>
              <span className="text-[11px] font-semibold text-slate-700">
                Acceso anticipado abierto — Únete ahora
              </span>
            </div>
          </motion.div>

          <motion.h1
            {...fade(0.1)}
            className="font-[family-name:var(--font-jakarta)] font-extrabold tracking-tight leading-[1.1] text-5xl lg:text-[3.8rem] text-[#0A0A0F] mb-6"
          >
            El POS que se{' '}
            <br className="hidden sm:block" />
            <span className="text-gradient">adapta a ti.</span>
            <br />
            No al revés.
          </motion.h1>

          <motion.p {...fade(0.2)} className="text-lg text-[#6B7280] leading-relaxed max-w-[500px] mb-10">
            Un núcleo inteligente. Módulos especializados para tu giro.
            Un sistema de punto de venta construido para el negocio real —
            no para el negocio promedio.
          </motion.p>

          <motion.div {...fade(0.3)} className="flex flex-wrap gap-3 mb-12">
            <a
              href="#waitlist"
              className="inline-flex items-center gap-2 bg-[#0A0A0F] text-white font-semibold text-[15px] px-7 py-4 rounded-2xl shadow-[0_2px_8px_rgba(0,0,0,.2),0_4px_16px_rgba(0,0,0,.12)] hover:-translate-y-px hover:shadow-[0_6px_24px_rgba(0,0,0,.2)] transition-all duration-200"
            >
              Reservar mi acceso anticipado
              <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
                <path d="M2 7.5h11M8.5 3l4.5 4.5-4.5 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
            <a
              href="#sistema"
              className="inline-flex items-center gap-2 text-[#6B7280] font-semibold text-[15px] px-7 py-4 rounded-2xl border border-[#E5E7EB] hover:bg-white hover:text-[#0A0A0F] hover:-translate-y-px hover:shadow-sm transition-all duration-200"
            >
              Ver cómo funciona
            </a>
          </motion.div>

          <motion.div {...fade(0.45)} className="flex items-center gap-4">
            <div className="flex">
              {AVATARS.map(({ init, grad }, i) => (
                <span
                  key={i}
                  className={`w-8 h-8 rounded-full border-2 border-white bg-gradient-to-br ${grad} flex items-center justify-center text-[10px] font-bold text-white ${i > 0 ? '-ml-2' : ''}`}
                >
                  {init}
                </span>
              ))}
            </div>
            <p className="text-sm text-[#6B7280]">
              <span className="font-bold text-[#0A0A0F]">+340 negocios</span> ya en lista de espera.
              <br />
              Lanzamiento Q3 2026.
            </p>
          </motion.div>
        </div>

        {/* ── Mockup ── */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="hidden lg:block"
        >
          <div className="animate-float bg-white border border-[#E5E7EB] rounded-[28px] p-5 shadow-[0_20px_60px_rgba(0,0,0,.10),0_8px_20px_rgba(0,0,0,.06)] relative">
            <div className="absolute inset-[-1px] rounded-[29px] bg-gradient-to-br from-slate-200/30 via-transparent to-slate-300/15 pointer-events-none" />

            {/* Window bar */}
            <div className="flex items-center gap-2 mb-4 pb-4 border-b border-[#F3F4F6]">
              <span className="w-2.5 h-2.5 rounded-full bg-[#FC5F57]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#FDBB2E]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#27C840]" />
              <span className="ml-auto font-[family-name:var(--font-mono-jetbrains)] text-[10px] text-[#9CA3AF] bg-[#F3F4F6] px-3 py-0.5 rounded-full">
                nexo-pos · dashboard
              </span>
            </div>

            <div className="grid grid-cols-[140px_1fr] gap-3 min-h-[340px]">
              {/* Sidebar */}
              <div className="bg-[#F3F4F6] rounded-xl p-3 flex flex-col gap-1.5">
                {SIDEBAR_ITEMS.map(({ icon, label, active }) => (
                  <div
                    key={label}
                    className={`flex items-center gap-2 px-2.5 py-2 rounded-lg text-[11px] font-semibold transition-colors ${
                      active ? 'bg-white text-[#0A0A0F] shadow-sm' : 'text-[#9CA3AF]'
                    }`}
                  >
                    <span className={`text-[12px] ${active ? '' : 'opacity-40'}`}>{icon}</span>
                    {label}
                  </div>
                ))}
                <div className="mt-auto bg-slate-100 border border-slate-200 rounded-lg p-2">
                  <div className="text-[9px] font-bold text-slate-700 tracking-widest uppercase mb-1">Módulo activo</div>
                  <div className="text-[11px] font-semibold text-[#0A0A0F]">☕ Cafetería</div>
                </div>
              </div>

              {/* Main */}
              <div className="flex flex-col gap-2.5">
                <div className="flex items-center justify-between">
                  <span className="font-[family-name:var(--font-jakarta)] text-[13px] font-bold text-[#0A0A0F]">Resumen del día</span>
                  <span className="text-[9px] font-bold tracking-widest uppercase text-slate-700 bg-slate-100 px-2 py-0.5 rounded-full">En vivo</span>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  {STATS.map(({ val, label, change }) => (
                    <div key={label} className="bg-[#F3F4F6] rounded-xl p-3">
                      <div className="font-[family-name:var(--font-jakarta)] text-lg font-extrabold text-[#0A0A0F]">{val}</div>
                      <div className="text-[10px] text-[#9CA3AF] font-medium mt-0.5">{label}</div>
                      <div className="text-[10px] font-bold text-emerald-500 mt-1">{change}</div>
                    </div>
                  ))}
                </div>

                {/* Chart */}
                <div className="bg-[#F3F4F6] rounded-xl p-3 flex items-end gap-1.5 h-20">
                  {CHART_BARS.map((h, i) => (
                    <div
                      key={i}
                      className={`flex-1 rounded-t-[3px] ${
                        i === 5
                          ? 'bg-gradient-to-t from-slate-700 to-slate-500 shadow-[0_3px_10px_rgba(51,65,85,.3)]'
                          : 'bg-slate-300/40'
                      }`}
                      style={{ height: `${h}%` }}
                    />
                  ))}
                </div>

                {/* Products */}
                {PRODUCTS.map(({ name, cat, price }) => (
                  <div key={name} className="flex items-center justify-between bg-[#F3F4F6] rounded-xl px-3 py-2 text-[11px]">
                    <span className="font-semibold text-[#0A0A0F]">{name}</span>
                    <span className="text-[#9CA3AF] ml-1 flex-1 ml-2">{cat}</span>
                    <span className="font-bold text-[#0A0A0F] font-[family-name:var(--font-mono-jetbrains)]">{price}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  )
}

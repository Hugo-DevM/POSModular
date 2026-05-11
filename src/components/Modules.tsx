type Module = {
  emoji: string
  title: string
  features: string[]
  iconBg: string
}

const MODULES: Module[] = [
  {
    emoji: '☕', title: 'Cafetería',
    iconBg: 'bg-amber-50 text-amber-600',
    features: ['Comandas por mesa', 'Pantalla de cocina (KDS)', 'Modificadores de bebidas', 'Variantes y extras', 'Impresión por área'],
  },
  {
    emoji: '🍽️', title: 'Restaurante',
    iconBg: 'bg-rose-50 text-rose-600',
    features: ['Gestión de mesas', 'Órdenes por mesero', 'División de cuentas', 'Propinas digitales', 'Menú por temporada'],
  },
  {
    emoji: '✂️', title: 'Barbería',
    iconBg: 'bg-blue-50 text-blue-600',
    features: ['Agenda de citas', 'Gestión de estilistas', 'Servicios por duración', 'Comisiones automáticas', 'Recordatorios SMS'],
  },
  {
    emoji: '🏪', title: 'Retail',
    iconBg: 'bg-slate-100 text-slate-700',
    features: ['Variantes de producto', 'Código de barras', 'Promociones y descuentos', 'Tallas y colores', 'Gestión de proveedores'],
  },
  {
    emoji: '💊', title: 'Farmacia',
    iconBg: 'bg-emerald-50 text-emerald-600',
    features: ['Control de lotes', 'Fechas de caducidad', 'Medicamentos controlados', 'Alerta de stock mínimo', 'Historial por cliente'],
  },
]

const CORE_PILLS = [
  'Ventas & Caja', 'Inventario', 'Clientes', 'Empleados',
  'Reportes', 'Cortes de caja', 'Multi-sucursal', 'Modo offline',
  'Sincronización en nube', 'Estadísticas',
]

export default function Modules() {
  return (
    <section className="py-24 bg-[#FAFAFA]" id="modulos">
      <div className="mx-auto max-w-6xl px-6">

        <div className="text-center mb-4">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-widest uppercase text-slate-700 bg-slate-100 border border-slate-200 px-3 py-1 rounded-full">
            Sistema modular
          </span>
        </div>
        <h2 className="font-[family-name:var(--font-jakarta)] font-extrabold tracking-tight text-[2.6rem] text-[#0A0A0F] text-center leading-[1.15] mb-4">
          Diseñado para cada giro.{' '}
          <span className="text-gradient">Listo para escalar.</span>
        </h2>
        <p className="text-center text-lg text-[#6B7280] max-w-[520px] mx-auto mb-14 leading-relaxed">
          El núcleo es universal. Los módulos, específicos. Cada uno construido
          con profundo conocimiento del negocio que atiende.
        </p>

        <div className="flex flex-col gap-4">

          {/* Core card */}
          <div className="rounded-[24px] bg-gradient-to-br from-[#0F172A] to-[#1E293B] border border-slate-600/20 p-10">
            <div className="grid lg:grid-cols-[1fr_2fr] gap-8 items-center">
              <div>
                <div className="w-12 h-12 rounded-[12px] bg-white/10 flex items-center justify-center text-2xl mb-5">⬡</div>
                <h3 className="font-[family-name:var(--font-jakarta)] text-xl font-bold text-white mb-3">Núcleo NEXO</h3>
                <p className="text-[14px] text-white/50 leading-[1.7] max-w-[260px]">
                  La base de todo. Disponible en cada instancia del sistema, sin importar el módulo activo.
                </p>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {CORE_PILLS.map((pill) => (
                  <div key={pill} className="flex items-center gap-2.5 bg-white/8 border border-white/10 rounded-xl px-3.5 py-2.5 text-[13px] font-semibold text-white/80">
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-500 flex-shrink-0" />
                    {pill}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Module cards grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {MODULES.map(({ emoji, title, features, iconBg }) => (
              <div
                key={title}
                className="group bg-white border border-[#E5E7EB] rounded-[20px] p-7 hover:-translate-y-1 hover:border-slate-300 hover:shadow-[0_8px_24px_rgba(0,0,0,.08),0_0_0_1px_rgba(71,85,105,.1)] transition-all duration-200 relative overflow-hidden"
              >
                <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-slate-700 to-slate-600 opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
                <div className={`w-11 h-11 rounded-[10px] flex items-center justify-center text-xl mb-4 ${iconBg}`}>
                  {emoji}
                </div>
                <h4 className="font-[family-name:var(--font-jakarta)] text-[15px] font-bold text-[#0A0A0F] mb-3">{title}</h4>
                <ul className="space-y-1.5">
                  {features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-[13px] text-[#6B7280]">
                      <span className="w-1 h-1 rounded-full bg-slate-500 flex-shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
                <div className="mt-4">
                  <span className="text-[11px] font-semibold text-[#9CA3AF] border border-[#E5E7EB] px-2.5 py-1 rounded-full">
                    Módulo especializado
                  </span>
                </div>
              </div>
            ))}

            {/* Coming soon */}
            <div className="bg-white border border-dashed border-[#D1D5DB] rounded-[20px] p-7 flex flex-col items-center justify-center text-center min-h-[240px]">
              <span className="text-2xl mb-3 text-[#D1D5DB]">+</span>
              <h4 className="font-[family-name:var(--font-jakarta)] text-[15px] font-bold text-[#9CA3AF] mb-2">Más módulos</h4>
              <p className="text-[12px] text-[#9CA3AF] leading-relaxed">
                Ferretería, Panadería,<br />Veterinaria, Boutique y más
              </p>
              <div className="mt-4 inline-flex items-center gap-1.5 text-[11px] font-semibold text-amber-600 bg-amber-50 border border-amber-100 px-3 py-1 rounded-full">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse-dot" />
                En desarrollo
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

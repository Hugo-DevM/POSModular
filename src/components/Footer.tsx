const LINKS = {
  Producto: [
    { label: 'Cómo funciona', href: '#sistema' },
    { label: 'Módulos',       href: '#modulos' },
    { label: 'Beneficios',    href: '#beneficios' },
    { label: 'Early Access',  href: '#waitlist' },
  ],
  Empresa: [
    { label: 'Nosotros',  href: '#' },
    { label: 'Blog',      href: '#' },
    { label: 'Changelog', href: '#' },
    { label: 'Contacto',  href: '#' },
  ],
  Legal: [
    { label: 'Privacidad',     href: '#' },
    { label: 'Términos de uso', href: '#' },
    { label: 'Seguridad',      href: '#' },
    { label: 'Cookies',        href: '#' },
  ],
}

export default function Footer() {
  return (
    <footer className="bg-[#0A0A0F] text-white/45 pt-14 pb-10">
      <div className="mx-auto max-w-6xl px-6">

        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-7 h-7 rounded-[8px] bg-gradient-to-br from-slate-700 to-slate-600 flex items-center justify-center">
                <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
                  <rect x="1.5" y="1.5" width="5" height="5" rx="1.5" fill="white" fillOpacity=".9"/>
                  <rect x="8.5" y="1.5" width="5" height="5" rx="1.5" fill="white" fillOpacity=".5"/>
                  <rect x="1.5" y="8.5" width="5" height="5" rx="1.5" fill="white" fillOpacity=".5"/>
                  <rect x="8.5" y="8.5" width="5" height="5" rx="1.5" fill="white" fillOpacity=".9"/>
                </svg>
              </div>
              <span className="font-[family-name:var(--font-jakarta)] font-extrabold text-[1rem] tracking-tight text-white">
                NEXO
              </span>
            </div>
            <p className="text-[13px] leading-[1.65] max-w-[220px]">
              El sistema POS modular e inteligente diseñado para cada tipo de negocio.
            </p>
            <div className="mt-4">
              <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold tracking-widest uppercase text-white/25 bg-white/4 border border-white/8 px-3 py-1 rounded-full">
                <span className="w-1.5 h-1.5 rounded-full bg-white/25 animate-pulse-dot" />
                En desarrollo activo
              </span>
            </div>
          </div>

          {/* Links */}
          {Object.entries(LINKS).map(([title, items]) => (
            <div key={title}>
              <div className="text-[10px] font-bold tracking-widest uppercase text-white/20 mb-4">{title}</div>
              <ul className="space-y-2.5">
                {items.map(({ label, href }) => (
                  <li key={label}>
                    <a
                      href={href}
                      className="text-[13px] text-white/40 hover:text-white/80 transition-colors duration-150"
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-white/6 pt-7 flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="text-[12px]">© 2026 NEXO POS. Todos los derechos reservados.</span>
          <div className="flex items-center gap-2 text-[12px] text-white/35">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shadow-[0_0_6px_rgba(52,211,153,.8)] animate-pulse-dot" />
            Todos los sistemas operando correctamente
          </div>
        </div>
      </div>
    </footer>
  )
}

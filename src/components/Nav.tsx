import Link from "next/link";

export default function Nav() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-[#E5E7EB]/60 bg-[#FAFAFA]/85 backdrop-blur-xl">
      <div className="mx-auto max-w-6xl px-6 flex items-center justify-between h-16">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 no-underline">
          <div className="w-8 h-8 rounded-[9px] bg-gradient-to-br from-slate-700 to-slate-600 flex items-center justify-center shadow-[0_2px_8px_rgba(51,65,85,.25)]">
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <rect
                x="2"
                y="2"
                width="6"
                height="6"
                rx="2"
                fill="white"
                fillOpacity=".9"
              />
              <rect
                x="10"
                y="2"
                width="6"
                height="6"
                rx="2"
                fill="white"
                fillOpacity=".5"
              />
              <rect
                x="2"
                y="10"
                width="6"
                height="6"
                rx="2"
                fill="white"
                fillOpacity=".5"
              />
              <rect
                x="10"
                y="10"
                width="6"
                height="6"
                rx="2"
                fill="white"
                fillOpacity=".9"
              />
            </svg>
          </div>
          <span className="font-[family-name:var(--font-jakarta)] font-extrabold text-[1.1rem] tracking-tight text-[#0A0A0F]">
            NEXO
          </span>
        </Link>

        {/* Links — hidden on mobile */}
        <nav className="hidden md:flex items-center gap-1">
          {[
            { href: "#sistema", label: "Sistema" },
            { href: "#modulos", label: "Módulos" },
            { href: "#beneficios", label: "Beneficios" },
            { href: "#faq", label: "FAQ" },
          ].map(({ href, label }) => (
            <a
              key={href}
              href={href}
              className="text-sm font-medium text-[#6B7280] px-3.5 py-1.5 rounded-lg hover:bg-[#F3F4F6] hover:text-[#0A0A0F] transition-colors"
            >
              {label}
            </a>
          ))}
        </nav>

        {/* CTAs */}
        <div className="flex items-center gap-2">
          {/* <a
            href="#waitlist"
            className="hidden sm:inline-flex text-sm font-semibold text-[#6B7280] px-4 py-2 rounded-xl border border-[#E5E7EB] hover:bg-white hover:text-[#0A0A0F] transition-all"
          >
            Iniciar sesión
          </a> */}
          <a
            href="#waitlist"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-white px-4 py-2 rounded-xl bg-gradient-to-r from-slate-700 to-slate-600 shadow-[0_4px_14px_rgba(51,65,85,.3)] hover:-translate-y-0.5 hover:shadow-[0_6px_20px_rgba(51,65,85,.4)] transition-all"
          >
            Unirme a la lista
            <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
              <path
                d="M2 6.5h9M7.5 3l3.5 3.5-3.5 3.5"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>
        </div>
      </div>
    </header>
  );
}

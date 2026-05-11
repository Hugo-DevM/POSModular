const STATS = [
  { value: '< 0.8s', label: 'Tiempo promedio de venta' },
  { value: '100%',   label: 'Funcional sin internet' },
  { value: '12+',    label: 'Módulos especializados' },
  { value: '∞',      label: 'Sucursales sincronizadas' },
]

export default function TrustBar() {
  return (
    <div className="bg-white border-b border-[#E5E7EB]">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4">
          {STATS.map(({ value, label }, i) => (
            <div
              key={label}
              className={`flex flex-col items-center gap-1 py-8 text-center ${
                i < STATS.length - 1 ? 'border-r border-[#E5E7EB]' : ''
              } ${i < 2 ? 'border-b lg:border-b-0 border-[#E5E7EB]' : ''}`}
            >
              <span className="font-[family-name:var(--font-jakarta)] text-[1.85rem] font-extrabold tracking-tight text-[#0A0A0F]">
                {value}
              </span>
              <span className="text-[13px] font-medium text-[#6B7280]">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

const GIROS = [
  'Cafeterías', 'Restaurantes', 'Barberías', 'Tiendas Retail',
  'Farmacias', 'Refaccionarias', 'Boutiques', 'Ferreterías',
  'Panaderías', 'Veterinarias', 'Spas & Estéticas', 'Papelerías',
]

export default function MarqueeSection() {
  const items = [...GIROS, ...GIROS] // duplicate for infinite loop

  return (
    <div className="py-5 bg-[#F3F4F6] border-y border-[#E5E7EB] overflow-hidden">
      <div className="animate-marquee flex w-max">
        {items.map((giro, i) => (
          <span
            key={i}
            className="inline-flex items-center gap-2.5 px-10 text-[13px] font-semibold text-[#6B7280] whitespace-nowrap border-r border-[#E5E7EB] last:border-r-0"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-slate-600 flex-shrink-0" />
            {giro}
          </span>
        ))}
      </div>
    </div>
  )
}

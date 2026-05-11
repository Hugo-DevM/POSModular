'use client'

import { useState } from 'react'

const QUESTIONS = [
  {
    q: '¿Cuándo estará disponible NEXO POS?',
    a: 'Estamos en fase de desarrollo activo con lanzamiento estimado para Q3 2026. Los miembros de la lista de espera recibirán acceso beta privada antes del lanzamiento general, con capacidad para configurar y probar el sistema con sus propios datos.',
  },
  {
    q: '¿Cómo funciona el sistema de módulos?',
    a: 'NEXO tiene un núcleo central con todas las funciones esenciales de un POS. Sobre ese núcleo, instalas el módulo especializado de tu giro de negocio. El módulo añade funciones específicas sin complicar la interfaz para quienes no las necesitan. Puedes tener múltiples módulos activos si tienes un negocio mixto.',
  },
  {
    q: '¿Funciona sin conexión a internet?',
    a: 'Sí, completamente. NEXO opera en modo offline sin ninguna limitación funcional. Todas las ventas, inventario y operaciones quedan guardadas localmente y se sincronizan automáticamente en cuanto se restablece la conexión. Tu negocio no se detiene por una falla de internet.',
  },
  {
    q: '¿Puedo manejar múltiples sucursales?',
    a: 'Sí. NEXO está diseñado multi-sucursal desde su núcleo. Puedes tener todas tus sucursales en una sola plataforma, con inventario centralizado o independiente por ubicación, reportes consolidados y control de acceso por sucursal.',
  },
  {
    q: '¿Cuánto costará NEXO POS?',
    a: 'Los detalles de precios se anunciarán antes del lanzamiento beta. Los early adopters que se unan a la lista de espera tendrán acceso a precios especiales bloqueados. El modelo será por suscripción mensual — base del núcleo más módulos adicionales. Sin contratos anuales forzosos ni costos ocultos.',
  },
  {
    q: '¿En qué dispositivos funciona?',
    a: 'NEXO está diseñado principalmente para tablets y dispositivos touch, aunque también es compatible con computadoras de escritorio. Compatible con Windows, macOS, Android e iOS para diferentes roles dentro del negocio.',
  },
  {
    q: '¿Qué pasa con mis datos si cancelo?',
    a: 'Tus datos son tuyos. Siempre. Puedes exportar todo tu historial, inventario y base de clientes en cualquier momento en formatos estándar (CSV, Excel, PDF). Si decides cancelar, tienes 90 días para exportar toda tu información antes de que se elimine permanentemente de nuestros servidores.',
  },
]

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(null)

  return (
    <section className="py-24 bg-white" id="faq">
      <div className="mx-auto max-w-6xl px-6">

        <div className="text-center mb-4">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-widest uppercase text-[#6B7280] bg-[#F3F4F6] border border-[#E5E7EB] px-3 py-1 rounded-full">
            Preguntas frecuentes
          </span>
        </div>
        <h2 className="font-[family-name:var(--font-jakarta)] font-extrabold tracking-tight text-[2.6rem] text-[#0A0A0F] text-center leading-[1.15] mb-4">
          Todo lo que<br/>necesitas saber.
        </h2>
        <p className="text-center text-lg text-[#6B7280] max-w-[400px] mx-auto mb-14 leading-relaxed">
          Sin letra chica. Sin sorpresas.
        </p>

        <div className="max-w-[680px] mx-auto space-y-2">
          {QUESTIONS.map(({ q, a }, i) => {
            const isOpen = open === i
            return (
              <div key={i} className={`border rounded-2xl overflow-hidden transition-colors duration-200 ${isOpen ? 'border-slate-300' : 'border-[#E5E7EB]'}`}>
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="w-full text-left bg-white px-6 py-5 flex items-center justify-between gap-4 hover:bg-[#FAFAFA] transition-colors duration-150"
                >
                  <span className="text-[15px] font-semibold text-[#0A0A0F]">{q}</span>
                  <span className={`w-6 h-6 rounded-full flex items-center justify-center text-[13px] font-bold flex-shrink-0 transition-all duration-200 ${
                    isOpen
                      ? 'bg-slate-100 text-slate-700 rotate-45'
                      : 'bg-[#F3F4F6] text-[#6B7280]'
                  }`}>
                    +
                  </span>
                </button>
                <div className={`overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-96' : 'max-h-0'}`}>
                  <p className="px-6 pb-6 pt-0 text-[14px] text-[#6B7280] leading-[1.75] bg-[#FAFAFA]">
                    {a}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

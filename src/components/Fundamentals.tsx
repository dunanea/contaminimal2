import { motion } from 'motion/react';
import { Book, Lightbulb, Target, Sparkles, Layers, Brain } from 'lucide-react';
import PageBanner from './PageBanner';

const FUNDAMENTALS = [
  {
    titulo: "¿Qué es la contabilidad?",
    contenido: "Es un sistema que registra y organiza la información económica de una empresa para saber qué tiene, qué debe y cómo evoluciona.",
    clave: "Sirve para tomar decisiones, no solo para guardar datos."
  },
  {
    titulo: "Patrimonio",
    contenido: "Todo lo que tiene la empresa (activo), lo que debe (pasivo) y lo que es suyo (patrimonio neto).",
    ejemplo: "Dinero en banco (activo), préstamo (pasivo), dinero propio (neto)."
  },
  {
    titulo: "La Ecuación Contable",
    contenido: "Nada aparece de la nada: todo recurso tiene un origen. ACTIVO = PASIVO + PATRIMONIO NETO.",
    clave: "El balance siempre debe estar equilibrado."
  },
  {
    titulo: "Principios Contables (PGC)",
    contenido: "Empresa en funcionamiento, Devengo, Uniformidad, Prudencia, No compensación e Importancia relativa.",
    clave: "Garantizan la 'imagen fiel' del patrimonio."
  },
  {
    titulo: "Objetivo de la contabilidad",
    contenido: "Mostrar la situación real de la empresa para el control y cumplimiento legal.",
    lista: [
      "Registrar operaciones",
      "Informar situación financiera",
      "Controlar recursos",
      "Cumplir la ley"
    ]
  },
  {
    titulo: "Tipos de contabilidad",
    contenido: "Existen diferentes ramas según el objetivo:",
    lista: [
      "Financiera: externa (obligatoria)",
      "Costes: interna (producción)",
      "Administrativa: gestión estratégica",
      "Fiscal: tributos e impuestos"
    ]
  },
  {
    titulo: "Las Cuentas",
    contenido: "Son etiquetas para organizar el dinero: caja, bancos, clientes, proveedores...",
    ejemplo: "Cada movimiento afecta a al menos dos cuentas."
  },
  {
    titulo: "Hechos contables",
    contenido: "Solo se registra lo que afecta cuantitativamente al patrimonio.",
    ejemplo: "Contratar no es contable. Pagar la nómina sí."
  },
  {
    titulo: "¿Qué es el Debe y el Haber?",
    contenido: "Son las dos columnas (izquierda y derecha) donde se registran los movimientos.",
    clave: "Debe (Entradas/Aplicaciones) | Haber (Salidas/Orígenes)"
  },
  {
    titulo: "Funcionamiento de Cuentas",
    contenido: "Mecánica básica según la naturaleza de la cuenta:",
    lista: [
      "ACTIVO: Aumentan Debe, disminuyen Haber",
      "PASIVO/NETO: Aumentan Haber, disminuyen Debe",
      "GASTOS: Funcionan como Activos",
      "INGRESOS: Funcionan como Pasivos"
    ]
  },
  {
    titulo: "Partida Doble",
    contenido: "Toda operación tiene doble efecto: no hay deudor sin acreedor.",
    clave: "Suma DEBE = Suma HABER"
  },
  {
    titulo: "Tipos de Saldo",
    contenido: "Diferencia entre la suma del Debe y la del Haber.",
    lista: [
      "Deudor: Debe > Haber",
      "Acreedor: Haber > Debe",
      "Saldo Cero: Debe = Haber"
    ]
  },
  {
    titulo: "El Ciclo Contable",
    contenido: "Proceso anual que va desde la apertura hasta el cierre de cuentas.",
    clave: "Termina con la obtención del Balance y PyG."
  }
];

const FREQUENT_CONCEPTS = [
  {
    category: "Bancos e Impuestos",
    icon: Sparkles,
    items: [
      { label: "Comisiones Bancarias", note: "Servicios bancarios (626)" },
      { label: "Intereses de Préstamo", note: "Intereses de deudas (662)" },
      { label: "Liquidación de IVA", note: "Cuentas (472/477/4750)" },
      { label: "Pago de IRPF", note: "H.P. acreedora por retenciones (4751)" }
    ]
  },
  {
    category: "Compras y Gastos",
    icon: Book,
    items: [
      { label: "Compra de Mercaderías", note: "Compras (600)" },
      { label: "Material de Oficina", note: "Otros servicios (629)" },
      { label: "Primas de Seguros", note: "Seguros (625)" },
      { label: "Publicidad y Marketing", note: "Publicidad (627)" }
    ]
  },
  {
    category: "Inmuebles y Mantenimiento",
    icon: Lightbulb,
    items: [
      { label: "Alquiler Mensual", note: "Arrendamientos (621)" },
      { label: "Cuota de Comunidad", note: "Otros servicios (629)" },
      { label: "Mantenimiento de Equipos", note: "Conservación (622)" },
      { label: "Reparaciones Básicas", note: "Reparaciones (622)" }
    ]
  },
  {
    category: "Personal",
    icon: Brain,
    items: [
      { label: "Anticipos a Empleados", note: "Anticipos de remuneraciones (460)" },
      { label: "Formación y Cursos", note: "Otros gastos sociales (649)" },
      { label: "Pago de Nómina", note: "Sueldos y salarios (640)" },
      { label: "Seguridad Social", note: "Seguridad Social a cargo de empresa (642)" }
    ]
  },
  {
    category: "Suministros y Servicios",
    icon: Layers,
    items: [
      { label: "Pago Recibo de Agua", note: "Gasto de suministros (628)" },
      { label: "Pago Recibo de Luz", note: "Gasto de suministros (628)" },
      { label: "Recibo de Telefonía e Internet", note: "Otros servicios (629)" },
      { label: "Servicio de Limpieza", note: "Otros servicios (629)" },
      { label: "Suscripciones y Software", note: "Otros servicios (629)" }
    ]
  },
  {
    category: "Transporte y Viajes",
    icon: Target,
    items: [
      { label: "Billetes de Tren / Avión", note: "Otros servicios (629)" },
      { label: "Parking / Estacionamiento", note: "Otros servicios (629)" },
      { label: "Repostaje Combustible", note: "Otros servicios (629)" },
      { label: "Tickets de Taxi / VTC", note: "Otros servicios (629)" }
    ]
  }
].sort((a, b) => a.category.localeCompare(b.category)).map(cat => ({
  ...cat,
  items: [...cat.items].sort((a, b) => a.label.localeCompare(b.label))
}));

export default function Fundamentals({ onStartExercise, onNavigate }: { onStartExercise: (id: string) => void; onNavigate?: (tab: any) => void }) {
  return (
    <div className="space-y-6 pb-20">
      <PageBanner 
        title="Fundamentos Contables" 
        subtitle="Repasa las bases esenciales y los conceptos más frecuentes de la contabilidad financiera." 
        icon={Sparkles} 
      />
      
      <div className="space-y-4">
        <h2 className="text-xl font-black text-slate-900 uppercase tracking-widest pl-2 border-l-4 border-indigo-500">Teoría General</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {FUNDAMENTALS.map((item: any, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="bg-white p-4 rounded-xl border border-slate-200 flex flex-col h-full shadow-sm"
            >
              <div className="flex gap-2 items-start mb-2">
                <div className="w-8 h-8 bg-indigo-50 rounded-lg flex items-center justify-center shrink-0 border border-indigo-100 text-indigo-600">
                   {item.clave ? <Target size={16} /> : <Book size={16} />}
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900 mb-0.5 tracking-tight">{item.titulo}</h3>
                  {item.contenido && (
                    <p className="text-sm text-slate-600 leading-relaxed font-medium">
                      {item.contenido}
                    </p>
                  )}
                </div>
              </div>

              {item.lista && (
                <ul className="mt-2 space-y-1 mb-2">
                  {item.lista.map((li: string, j: number) => (
                    <li key={j} className="flex items-center gap-2 text-[13px] text-slate-500 font-medium">
                      <div className="w-1 h-1 rounded-full bg-indigo-400" />
                      {li}
                    </li>
                  ))}
                </ul>
              )}

              {item.ejemplo && (
                <div className="mt-2 bg-slate-50 p-2.5 rounded-lg border border-slate-100 italic text-xs text-slate-500">
                  <span className="font-bold text-slate-700 not-italic uppercase text-[10px] mr-1">Ejemplo:</span> {item.ejemplo}
                </div>
              )}

              <div className="mt-auto pt-3">
                {item.clave && (
                  <div className="flex items-start gap-2 bg-indigo-50/50 p-3 rounded-lg border border-indigo-100/50">
                    <Lightbulb size={14} className="text-indigo-600 mt-0.5 shrink-0" />
                    <p className="text-xs font-bold text-indigo-800 leading-tight">
                      <span className="uppercase text-indigo-400 mr-1 tracking-tighter">Nota:</span> {item.clave}
                    </p>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="space-y-4 pt-4">
        <h2 className="text-xl font-black text-slate-900 uppercase tracking-widest pl-2 border-l-4 border-amber-500">Conceptos Frecuentes</h2>
        <p className="text-sm text-slate-500 mb-4 pl-2">Selección práctica de operaciones habituales para ejercicios y simulaciones contables.</p>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {FREQUENT_CONCEPTS.map((section, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 + idx * 0.1 }}
              className="bg-white border-2 border-slate-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="bg-slate-50 px-4 py-3 border-b border-slate-100 flex items-center gap-2">
                <section.icon size={16} className="text-indigo-600" />
                <h3 className="font-black text-[11px] uppercase tracking-wider text-slate-700">{section.category}</h3>
              </div>
              <div className="p-4 space-y-3">
                {section.items.map((item, i) => (
                  <div key={i} className="flex flex-col gap-0.5 group">
                    <span className="text-[13px] font-bold text-slate-800 group-hover:text-indigo-600 transition-colors">{item.label}</span>
                    <span className="text-[10px] font-medium text-slate-400 italic font-mono">{item.note}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="bg-amber-50 border-2 border-amber-100 rounded-2xl p-6 mt-8">
           <div className="flex items-start gap-4">
             <div className="bg-amber-100 p-3 rounded-xl text-amber-600">
               <Brain size={24} />
             </div>
             <div>
               <h4 className="text-amber-900 font-bold mb-1 uppercase tracking-tight">Uso Recomendado</h4>
               <p className="text-sm text-amber-800/80 leading-relaxed">
                 Utiliza estos conceptos como referencia rápida en tus prácticas del <strong>Libro Diario</strong>. Cada concepto está asociado a las cuentas estándar del Plan General Contable (PGC) para facilitar tus asientos.
               </p>
             </div>
           </div>
        </div>
      </div>
    </div>
  );
}

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BookOpen, 
  ChevronDown, 
  ChevronUp, 
  Layers, 
  Target, 
  CircleDot, 
  CheckCircle2,
  ArrowRight,
  Lightbulb,
  BookMarked,
  Brain,
  Lock
} from 'lucide-react';
import PageBanner from './PageBanner';

interface Topic {
  id: number;
  title: string;
  explanation: string;
  points: string[];
  keyIdea: string;
}

const SYLLABUS_TOPICS: Topic[] = [
  {
    id: 1,
    title: "¿Qué es la Contabilidad?",
    explanation: "Es la ciencia que permite identificar, medir y comunicar la realidad económica de una empresa para facilitar la toma de decisiones informadas.",
    points: [
      "Muestra la imagen fiel del patrimonio empresarial.",
      "Separa la estática (situación en un momento) de la dinámica (flujo diario).",
      "Sirve a usuarios internos (gestión) y externos (Hacienda, bancos)."
    ],
    keyIdea: "La contabilidad es el lenguaje que traduce los hechos de la empresa en información útil para decidir."
  },
  {
    id: 2,
    title: "El Patrimonio (Activo, Pasivo y Neto)",
    explanation: "Representa el conjunto de bienes, derechos y obligaciones que forman la estructura económica y financiera de la sociedad.",
    points: [
      "Activo: Bienes y derechos de cobro controlado por la empresa (Inversión).",
      "Pasivo: Obligaciones actuales surgidas de hechos pasados (Financiación ajena).",
      "Patrimonio Neto: Parte residual de los activos una vez deducidos los pasivos (Recursos propios)."
    ],
    keyIdea: "La estructura se rige por la ecuación fundamental: Activo = Pasivo + Patrimonio Neto."
  },
  {
    id: 3,
    title: "Las Cuentas y el Mecanismo Debe/Haber",
    explanation: "Instrumento contable que representa la evolución de cada elemento patrimonial mediante el registro sistematizado de sus variaciones.",
    points: [
      "Debe (izq): Registra entradas de bienes/derechos y nacimientos de gastos.",
      "Haber (der): Registra salidas de bienes/derechos y nacimientos de ingresos/deudas.",
      "Partida Doble: Todo cargo en el Debe conlleva un abono en el Haber por igual importe."
    ],
    keyIdea: "El sistema de partida doble garantiza que la contabilidad esté siempre equilibrada cual 'balanza'."
  },
  {
    id: 4,
    title: "El Plan General Contable (PGC)",
    explanation: "Es el texto legal que regula la contabilidad en España, estableciendo criterios uniformes de registro y valoración para todas las empresas.",
    points: [
      "Estructura obligatoria: Cuadro de cuentas, Normas de valoración y Cuentas anuales.",
      "Codificación decimal: Grupos (1 dígito), Subgrupos (2), Cuentas (3) y Subcuentas (4).",
      "Divide la realidad en 7 grupos (Financiación, Inmovilizado, Existencias, Compras, etc.)."
    ],
    keyIdea: "El PGC asegura que todas las empresas utilicen el mismo lenguaje y normas para ser comparables."
  },
  {
    id: 5,
    title: "Compras y Gastos",
    explanation: "Representan el consumo de recursos o servicios necesarios para que la empresa pueda operar y generar actividad.",
    points: [
      "Se registran en el Grupo 6 del PGC cuando se devengan (cuando ocurren).",
      "Gastos de explotación: Sueldos, suministros, arrendamientos y tributos.",
      "A diferencia de una inversión, el gasto se consume en el ejercicio actual."
    ],
    keyIdea: "Un gasto reduce el patrimonio neto pero es el 'combustible' necesario para generar ingresos."
  },
  {
    id: 6,
    title: "Ventas e Ingresos",
    explanation: "Aumentos en el patrimonio neto derivados de la venta de bienes o prestación de servicios objeto del tráfico de la empresa.",
    points: [
      "Se registran en el Grupo 7 del PGC coincidiendo con la entrega del bien.",
      "El ingreso se produce independientemente del momento del cobro real.",
      "Se valoran por el valor razonable de la contraprestación recibida."
    ],
    keyIdea: "Los ingresos son la fuente principal de riqueza y rentabilidad de cualquier modelo de negocio."
  },
  {
    id: 7,
    title: "Regularización de Existencias y Proceso Contable",
    explanation: "Procedimiento que se realiza al final del ejercicio para ajustar el valor de las existencias en el almacén y determinar el resultado real del periodo.",
    points: [
      "Las existencias (Grupo 3) son bienes destinados a la venta, transformación o consumo.",
      "No se mueven durante el ejercicio; las compras van al Grupo 6 y las ventas al Grupo 7.",
      "Al cierre, se eliminan las existencias iniciales y se registran las finales contra cuentas de variación.",
      "La valoración inicial se hace por el precio de adquisición o coste de producción."
    ],
    keyIdea: "La variación de existencias permite corregir el gasto por compras para reflejar únicamente lo consumido en el año."
  },
  {
    id: 8,
    title: "El IVA en la Contabilidad",
    explanation: "Impuesto indirecto sobre el consumo donde la empresa actúa como recaudadora e intermediaria con la Administración Tributaria.",
    points: [
      "IVA Soportado: Derecho de cobro generado al comprar (Activo).",
      "IVA Repercutido: Obligación de pago generada al vender (Pasivo).",
      "Liquidación: Si el Repercutido es mayor al Soportado, se debe pagar la diferencia a Hacienda."
    ],
    keyIdea: "La empresa no 'paga' IVA, simplemente gestiona el flujo del impuesto entre clientes y el Estado."
  },
  {
    id: 9,
    title: "Derechos de Cobro (Clientes y Deudores)",
    explanation: "Créditos a favor de la empresa que nacen por haber realizado una venta o servicio cuyo cobro ha sido aplazado.",
    points: [
      "Clientes: Relacionados estrictamente con la actividad principal.",
      "Deudores: Créditos por servicios que no son la actividad principal.",
      "Aparecen en el Activo Corriente del Balance por su disponibilidad a corto plazo."
    ],
    keyIdea: "Un derecho de cobro es una promesa de efectivo futuro que ya forma parte de tu activo hoy."
  },
  {
    id: 10,
    title: "Impuesto sobre Beneficios y Cuentas Anuales",
    explanation: "Tributo directo sobre la renta y estados financieros finales que muestran la imagen fiel de la empresa al cierre del ciclo.",
    points: [
      "Ajustes fiscales: Diferencias temporales y permanentes en el Impuesto de Sociedades.",
      "Las 5 Cuentas Anuales: Balance, PyG, ECPN, EFE y Memoria.",
      "Registro de la liquidación del impuesto y asientos de cierre de ejercicio.",
      "CASO PRÁCTICO: Liquidación del IS ContaPro, S.L. (Ajustes y BINs)."
    ],
    keyIdea: "El cierre combina la normativa contable con la fiscal para presentar la situación real y cumplir con Hacienda."
  },
  {
    id: 11,
    title: "Constitución de la Empresa",
    explanation: "Proceso contable y legal mediante el cual se dota a la empresa de los recursos necesarios (capital) para iniciar su actividad.",
    points: [
      "Capital Social: Aportaciones de los socios (572, 210) a cambio de participaciones o acciones.",
      "Gastos de constitución: Notarios, registros y publicidad se imputan directamente a Reservas (113).",
      "Diferenciación: Los gastos de primer establecimiento sí van a Pérdidas y Ganancias como gasto del año."
    ],
    keyIdea: "La constitución marca el nacimiento de la sociedad, integrando la financiación propia en el Patrimonio Neto de forma estable."
  },
  {
    id: 12,
    title: "Distribución de Beneficios",
    explanation: "Gestión del resultado positivo del ejercicio: qué parte se queda en la empresa y qué parte se reparte a los socios.",
    points: [
      "Aplicación del beneficio: Propuesta que se aprueba en los 6 meses siguientes al cierre.",
      "Reserva Legal: Obligación de dotar el 10% del beneficio hasta el 20% del Capital Social.",
      "Dividendos: Retribución a los dueños que solo puede pagarse si el Patrimonio Neto es suficiente."
    ],
    keyIdea: "El beneficio no es dinero libre; su distribución está estrictamente regulada para proteger la solvencia de la empresa."
  },
  {
    id: 13,
    title: "Fuentes de Financiación",
    explanation: "Vías para obtener los recursos necesarios para mantener y expandir la actividad empresarial.",
    points: [
      "Financiación propia: Capital y autofinanciación (reservas) que no deben devolverse.",
      "Financiación ajena: Deudas con bancos (negociada) o con proveedores (espontánea).",
      "Autofinanciación: Por mantenimiento (amortizaciones) o por enriquecimiento (retención de beneficios)."
    ],
    keyIdea: "Un equilibrio adecuado entre fondos propios y ajenos es vital para la supervivencia y autonomía de la empresa."
  },
  {
    id: 14,
    title: "Las Ampliaciones de Capital",
    explanation: "Incremento de los recursos propios mediante la emisión de nuevas acciones o participaciones.",
    points: [
      "Tipos de emisión: A la par (valor nominal) o Sobre la par (incluye prima de emisión).",
      "Derecho de suscripción: Protección para los socios actuales para mantener su cuota de control.",
      "Asiento de inscripción: Formalización mercantil que traspasa las acciones suscritas al Capital Social (100)."
    ],
    keyIdea: "Ampliar capital es una inyección de fondos propios que diluye la participación si no se ejercen los derechos de suscripción."
  },
  {
    id: 15,
    title: "Pasivo Exigible: Préstamos y Pólizas",
    explanation: "Financiación ajena obtenida de entidades de crédito que genera la obligación de devolver el principal y pagar intereses.",
    points: [
      "Préstamos a LP/CP: Deudas con vencimiento superior o inferior a un año.",
      "Pólizas de crédito: Límites de dinero disponible del que solo se pagan intereses por la parte dispuesta.",
      "Intereses: Gasto financiero (662) que se contabiliza por el principio de devengo."
    ],
    keyIdea: "La financiación ajena permite apalancar la empresa pero conlleva un coste financiero y compromiso de devolución."
  },
  {
    id: 16,
    title: "Leasing (Arrendamiento Financiero)",
    explanation: "Contrato que permite el uso de un bien a cambio de cuotas periódicas, con una opción de compra final.",
    points: [
      "Tratamiento contable: Se registra como si fuera un activo propio y una deuda financiera.",
      "Cuotas: Se dividen en recuperación del coste (baja deuda) y carga financiera (gasto).",
      "Opción de compra: Derecho a adquirir el bien por un valor residual al final del contrato."
    ],
    keyIdea: "El leasing es una forma eficiente de financiar activos fijos sin desembolsar el total del precio inicialmente."
  },
  {
    id: 17,
    title: "El Inmovilizado Material e Intangible",
    explanation: "Comprende los activos material e intangible destinados a la actividad productiva de forma permanente (más de un año).",
    points: [
      "Inmovilizado Material: Tierras, construcciones, maquinaria y otros elementos físicos.",
      "Inmovilizado Intangible: Marcas, patentes, aplicaciones informáticas y fondo de comercio.",
      "Ciclo de vida: Valoración inicial, amortización sistemática y bajas por venta o deterioro."
    ],
    keyIdea: "El inmovilizado representa la estructura productiva y técnica sobre la que se asienta el negocio."
  },
  {
    id: 18,
    title: "Subvenciones y Donaciones",
    explanation: "Fondos recibidos de terceros (Públicos o Privados) sin obligación de devolución directa.",
    points: [
      "Subvenciones de capital: Financian activos de larga duración y se imputan a neto inicialmente.",
      "Traspaso a resultados: Se llevan a ingresos (746) en proporción a la amortización del bien financiado.",
      "Explotación: Subvenciones para cubrir gastos corrientes que van directamente a ingresos del año."
    ],
    keyIdea: "Las subvenciones de capital no son ingresos inmediatos, sino que se reparten en la vida útil del activo."
  },
  {
    id: 19,
    title: "Activos No Corrientes Mantenidos para la Venta",
    explanation: "Activos cuyo valor contable se recuperará fundamentalmente a través de su venta en lugar de su uso continuo.",
    points: [
      "Requisitos: Disponibilidad inmediata para la venta y que ésta sea altamente probable.",
      "Valoración: Se valoran al menor entre su valor contable y su valor razonable menos costes de venta.",
      "Efecto: Se interrumpe la amortización desde que se clasifican en este apartado."
    ],
    keyIdea: "Clasificar un activo para la venta alerta de un cambio de estrategia y ajusta su valor a la realidad del mercado."
  },
  {
    id: 20,
    title: "Inversiones Financieras",
    explanation: "Activos financieros como acciones o bonos adquiridos con el fin de obtener rentabilidad o control.",
    points: [
      "Cartera de negociación: Mantenidos para vender a corto plazo (valor razonable con cambios en PyG).",
      "Inversiones a vencimiento: Activos con cobros determinables y vencimiento fijo.",
      "Dividendos e intereses: Rentabilidad generada por la tenencia de estos instrumentos financieros."
    ],
    keyIdea: "La tesorería excedente se optimiza mediante inversiones que generan ingresos financieros adicionales."
  },
  {
    id: 21,
    title: "Créditos Concedidos",
    explanation: "Préstamos otorgados por la empresa a terceros, como empleados o empresas asociadas.",
    points: [
      "Naturaleza: Representan un derecho de cobro que devenga intereses a favor de la empresa.",
      "Clasificación: Diferencia entre créditos comerciales (clientes) y no comerciales (préstamos).",
      "Intereses devengados: Se registran como ingresos financieros independientemente del cobro."
    ],
    keyIdea: "Cualquier crédito concedido debe estar formalizado y su rentabilidad registrada correctamente."
  },
  {
    id: 22,
    title: "Moneda Extranjera y Periodificación",
    explanation: "Ajustes necesarios al cierre para reflejar deudas en divisas y delimitar ingresos/gastos al ejercicio correcto.",
    points: [
      "Diferencias de cambio: Valoración al tipo de cierre de las partidas monetarias en moneda extranjera.",
      "Gasto/Ingreso anticipado: Ajuste por devengo de importes pagados o cobrados que pertencen al año siguiente.",
      "Partidas monetarias: Dinero o activos/pasivos que se recibirán o pagarán en una cantidad determinada."
    ],
    keyIdea: "La periodificación asegura que cada año soporte solo los gastos y obtenga los ingresos que le corresponden."
  },
  {
    id: 23,
    title: "Confección de las Cuentas Anuales",
    explanation: "Proceso final de elaboración de los estados financieros que muestran la imagen fiel de la empresa.",
    points: [
      "Los 5 Documentos: Balance, PyG, ECPN, EFE y Memoria forman una unidad.",
      "Plazos Legales: 3 meses para formular, 6 para aprobar y 1 para depositar tras aprobación.",
      "Imagen Fiel: Objetivo supremo de la información contable para ser útil a los usuarios."
    ],
    keyIdea: "Todo el sistema contable culmina en las Cuentas Anuales, la síntesis oficial de la realidad empresarial."
  },
  {
    id: 24,
    title: "Gastos e Ingresos imputados al Patrimonio Neto",
    explanation: "Partidas que por norma no pasan por la cuenta de resultados inicial, sino que van directo al Neto.",
    points: [
      "Grupos 8 y 9: Reservados para gastos e ingresos reconocidos directamente en el patrimonio.",
      "ECPN: Documento donde se reflejan estos cambios de valor y su futura transferencia a resultados.",
      "Transferencias: Muchos de estos importes acabarán en PyG en ejercicios posteriores (p. ej. subvenciones)."
    ],
    keyIdea: "No todo incremento o reducción de valor pasa por la cuenta de beneficios; algunos afectan directamente al Patrimonio Neto."
  }
];

export default function Syllabus({ onNavigate, completedQuizzes = [], isUACompleted, getUAProgress }: { 
  onNavigate?: (tab: any, filter?: string) => void, 
  completedQuizzes?: string[],
  isUACompleted?: (ua: string) => boolean,
  getUAProgress?: (ua: string) => number
}) {
  const [expandedTopic, setExpandedTopic] = useState<number | null>(1);

  const getQuizTab = (id: number) => {
    const map: Record<number, string> = {
      1: 'test',
      2: 'quiz',
      3: 'accounts-quiz',
      4: 'pgc-quiz',
      5: 'purchases-quiz',
      6: 'sales-income-quiz',
      7: 'regularization-quiz',
      8: 'vat-quiz',
      9: 'credits-quiz',
      10: 'statements-quiz',
      11: 'ua11-quiz',
      12: 'ua12-quiz',
      13: 'ua13-quiz',
      14: 'ua14-quiz',
      15: 'ua15-quiz',
      16: 'ua16-quiz',
      17: 'ua17-quiz',
      18: 'ua18-quiz',
      19: 'ua19-quiz',
      20: 'ua20-quiz',
      21: 'ua21-quiz',
      22: 'ua22-quiz',
      23: 'ua23-quiz',
      24: 'ua24-quiz'
    };
    return map[id] || 'quizzes-hub';
  };

  const getPracticeFilter = (id: number) => {
    const map: Record<number, string> = {
      1: 'UA1',
      2: 'UA2',
      3: 'UA3',
      4: 'UA4',
      5: 'UA5',
      6: 'UA6',
      7: 'UA7',
      8: 'UA8',
      9: 'UA9',
      10: 'UA10', 
      11: 'UA11',
      12: 'UA12',
      13: 'UA13',
      14: 'UA14',
      15: 'UA15',
      16: 'UA16',
      17: 'UA17',
      18: 'UA18',
      19: 'UA19',
      20: 'UA20',
      21: 'UA21',
      22: 'UA22',
      23: 'UA23',
      24: 'UA24'
    };
    return map[id];
  };

  const getPracticeTab = (id: number) => {
    return 'practices-hub';
  };

  const toggleTopic = (id: number) => {
    setExpandedTopic(expandedTopic === id ? null : id);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <PageBanner 
        title="Temario del Curso" 
        subtitle="Explora la estructura completa de la Contabilidad Financiera paso a paso a través de 25 temas fundamentales." 
        icon={BookMarked} 
      />

      <div className="grid gap-2">
        {SYLLABUS_TOPICS.map((topic) => {
          const quizTab = getQuizTab(topic.id);
          const uaCode = getPracticeFilter(topic.id);
          const quizCompleted = completedQuizzes.includes(quizTab);
          const uaCompleted = isUACompleted?.(uaCode || '') || false;
          const progress = getUAProgress?.(uaCode || '') || 0;
          const topicCompleted = quizCompleted || uaCompleted;
          
          return (
            <div 
              key={topic.id}
              className={`border rounded-2xl transition-all duration-300 overflow-hidden ${
                expandedTopic === topic.id 
                  ? 'bg-white border-indigo-200 shadow-md scale-[1.01]' 
                  : (topicCompleted ? 'bg-emerald-50/50 border-emerald-200 hover:bg-emerald-50' : 'bg-slate-50/50 border-slate-200 hover:border-indigo-100 hover:bg-white')
              }`}
            >
              <button
                onClick={() => toggleTopic(topic.id)}
                className="w-full px-5 py-4 flex items-center gap-3 text-left group"
              >
                <div className={`w-7 h-7 rounded-lg flex items-center justify-center font-black text-[10px] transition-colors ${
                  topicCompleted 
                    ? 'bg-emerald-500 text-white shadow-sm'
                    : (expandedTopic === topic.id ? 'bg-indigo-600 text-white shadow-sm' : 'bg-slate-200 text-slate-500 group-hover:bg-indigo-100 group-hover:text-indigo-600')
                }`}>
                  {topicCompleted ? <CheckCircle2 size={16} /> : topic.id}
                </div>
                
                <div className="flex-1 flex flex-col">
                  <div className="flex items-center gap-2">
                    <h3 className={`font-bold text-lg tracking-tight transition-colors ${
                      topicCompleted 
                        ? 'text-emerald-700'
                        : (expandedTopic === topic.id ? 'text-slate-900' : 'text-slate-600 group-hover:text-indigo-600')
                    }`}>
                      {topic.title}
                    </h3>
                    {topicCompleted && (
                      <div className="flex flex-wrap gap-1">
                        {uaCompleted ? (
                          <span className="bg-emerald-500 text-white text-[8px] font-black uppercase tracking-widest px-2 py-0.5 rounded-md border border-emerald-600 shadow-sm">
                            UA Completada
                          </span>
                        ) : (
                          <>
                            {quizCompleted && (
                              <span className="bg-blue-50 text-blue-600 text-[8px] font-black uppercase tracking-widest px-2 py-0.5 rounded-md border border-blue-100/50">
                                Teoría OK
                              </span>
                            )}
                            {progress > 0 && (
                              <span className="bg-amber-50 text-amber-600 text-[8px] font-black uppercase tracking-widest px-2 py-0.5 rounded-md border border-amber-100">
                                Práctica en Curso
                              </span>
                            )}
                          </>
                        )}
                      </div>
                    )}
                  </div>
                  {progress > 0 && progress < 100 && (
                    <div className="mt-1 flex items-center gap-2">
                      <div className="h-1 w-20 bg-slate-100 rounded-full overflow-hidden">
                        <div className="h-full bg-indigo-500" style={{ width: `${progress}%` }} />
                      </div>
                      <span className="text-[9px] font-bold text-slate-400 capitalize">{progress}% Práctica</span>
                    </div>
                  )}
                </div>

                <div className={`transition-transform duration-300 ${
                  expandedTopic === topic.id ? 'rotate-180 text-indigo-500' : (topicCompleted ? 'text-emerald-400' : 'text-slate-400')
                }`}>
                  <ChevronDown size={18} />
                </div>
              </button>

            <AnimatePresence>
              {expandedTopic === topic.id && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: 'easeInOut' }}
                >
                  <div className="px-5 pb-5 pt-1 space-y-4">
                    <div className="relative pl-3 border-l-2 border-indigo-100">
                      <p className="text-base text-slate-700 font-medium leading-relaxed italic">
                        "{topic.explanation}"
                      </p>
                    </div>

                    <div className="grid grid-cols-1 gap-2">
                      {topic.points.map((point, idx) => (
                        <div key={idx} className="flex items-start gap-3 bg-slate-50 p-3 rounded-xl border border-slate-100">
                          <CircleDot size={14} className="text-indigo-500 mt-1 shrink-0" />
                          <p className="text-[15px] font-semibold text-slate-800 leading-snug">
                            {point}
                          </p>
                        </div>
                      ))}
                    </div>

                    <div className="bg-gradient-to-br from-indigo-600 to-indigo-700 rounded-xl p-5 shadow-lg shadow-indigo-100">
                      <div className="flex items-center gap-2 mb-2">
                        <Lightbulb size={16} className="text-indigo-200" />
                        <span className="text-[10px] font-black text-indigo-200 uppercase tracking-widest">Idea Clave</span>
                      </div>
                      <p className="text-sm font-bold text-white leading-relaxed">
                        {topic.keyIdea}
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-3 pt-2">
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          onNavigate?.(getQuizTab(topic.id));
                        }}
                        className="flex items-center justify-center gap-2 py-3 bg-white border-2 border-slate-100 text-slate-600 rounded-xl text-[11px] font-black uppercase tracking-widest hover:border-indigo-600 hover:bg-slate-50 transition-all active:scale-95"
                      >
                        <Target size={14} /> Cuestionario
                      </button>
                      {(() => {
                        const requiredQuiz = getQuizTab(topic.id);
                        const isLocked = !completedQuizzes.includes(requiredQuiz);
                        return (
                          <button 
                            disabled={isLocked}
                            onClick={(e) => {
                              e.stopPropagation();
                              if (!isLocked) onNavigate?.(getPracticeTab(topic.id), getPracticeFilter(topic.id));
                            }}
                            className={`flex items-center justify-center gap-2 py-3 rounded-xl text-[11px] font-black uppercase tracking-widest transition-all ${
                              isLocked 
                                ? 'bg-slate-100 border-2 border-slate-100 text-slate-400 cursor-not-allowed opacity-70' 
                                : 'bg-white border-2 border-slate-100 text-slate-600 hover:border-slate-300 hover:bg-slate-50 active:scale-95'
                            }`}
                            title={isLocked ? "Completa primero el cuestionario" : ""}
                          >
                            {isLocked ? <Lock size={14} /> : <Brain size={14} />} 
                            Práctica
                          </button>
                        );
                      })()}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  </div>
);
}

import React from 'react';
import { motion } from 'motion/react';
import { Scale, BarChart3, BookOpen, AlertCircle, Lightbulb } from 'lucide-react';

interface AnalysisAndNormativeProps {
  uaId: string;
}

const ANALYSIS_DATA: Record<string, { normativa: string[]; analisis: string[] }> = {
  'UA1': {
    normativa: [
      "Marco Conceptual del PGC: Definición de hechos económicos.",
      "Principio de Imagen Fiel: La contabilidad debe reflejar la realidad.",
      "Principio de Entidad: Diferenciación entre socios y empresa."
    ],
    analisis: [
      "La importancia de la medición en moneda para la comparabilidad.",
      "Diferencia crítica entre flujo de caja (dinero) y flujo económico (ingresos/gastos).",
      "Uso de la información por stakeholders externos (Bancos, Estado)."
    ]
  },
  'UA2': {
    normativa: [
      "NRV 10ª: Criterios básicos sobre valoración de activos.",
      "NRV 18ª: Registro contable en el momento del nacimiento de la obligación.",
      "Definición de Patrimonio Neto como parte residual de los activos."
    ],
    analisis: [
      "El equilibrio patrimonial (A = P + PN) como garantía de solvencia.",
      "Análisis de liquidez inmediata tras la constitución.",
      "Importancia de la cuenta de Capital Social como cifra de garantía ante terceros."
    ]
  },
  'UA3': {
    normativa: [
      "Convenio de cargo y abono según la naturaleza de la cuenta.",
      "Método de la Partida Doble: No hay deudor sin acreedor."
    ],
    analisis: [
      "Interpretación del saldo: ¿Qué nos dice un saldo deudor en un cliente?",
      "Detección de errores mediante el descuadre de saldos."
    ]
  },
  'UA4': {
    normativa: [
      "Estructura del PGC: 5 partes (Marco Conceptual, Normas de Registro, Cuentas Anuales...).",
      "El Cuadro de Cuentas: Propuesta no obligatoria pero estándar en España.",
      "Definiciones y Relaciones Contables."
    ],
    analisis: [
      "La importancia de seguir una codificación homogénea para facilitar la agregación.",
      "El PGC como lenguaje común para todos los agentes económicos.",
      "Flexibilidad: El PGC permite crear subcuentas según la necesidad de la empresa."
    ]
  },
  'UA5': {
    normativa: [
      "NRV 10ª: Existencias. El precio de adquisición incluye transporte y seguros.",
      "Tratamiento de los descuentos en facturas de compras.",
      "Registro de envases y embalajes retornables."
    ],
    analisis: [
      "Efecto de los gastos de compra en el margen de beneficio por producto.",
      "Interpretación de la cuenta (600) Mercaderías frente al flujo de caja.",
      "Diferencia entre gasto (Grupo 6) y pago (salida de dinero)."
    ]
  },
  'UA10': {
    normativa: [
      "NRV 12ª: Impuesto sobre Beneficios. Registro de activos y pasivos por impuesto diferido.",
      "Cuentas Anuales (NRV 13ª): Obligatoriedad de imagen fiel.",
      "Plazo: 25 de julio para la declaración del IS."
    ],
    analisis: [
      "Diferencia entre gasto contable y gasto fiscal (Base Imponible).",
      "Interpretación estratégica del Diferimiento de Impuestos.",
      "Importancia de la Auditoría en las Cuentas Anuales."
    ]
  },
  'UA11': {
    normativa: [
      "Código de Comercio: La constitución requiere escritura pública e inscripción.",
      "Registro Mercantil: Publicidad de la composición del capital.",
      "Gastos de Constitución: NRV sobre Patrimonio Neto."
    ],
    analisis: [
      "La cifra de Capital Social como garantía mínima legal ante acreedores.",
      "Impacto contable de las aportaciones no dinerarias.",
      "Diferencia entre suscripción y desembolso efectivo."
    ]
  },
  'UA12': {
    normativa: [
      "Ley de Sociedades de Capital: Orden de prelación en el reparto.",
      "Reserva Legal: Dotación obligatoria del 10% del beneficio.",
      "Limitaciones: No repartir dividendos si el PN es menor al CS."
    ],
    analisis: [
      "Efecto de la autofinanciación (reservas) en el crecimiento futuro.",
      "Conflictos de agencia: Socios vs Acreedores en el reparto de beneficios.",
      "Análisis del pay-out y su atractivo para el accionista."
    ]
  },
  'UA13': {
    normativa: [
      "Clasificación PGC: Financiación propia vs Financiación ajena.",
      "NRV 9ª: Pasivos financieros. Valoración al coste amortizado."
    ],
    analisis: [
      "Coste de oportunidad de los recursos propios frente a la deuda bancaria.",
      "Estructura de capital óptima y apalancamiento financiero.",
      "Ventajas de la autofinanciación por mantenimiento (amortización)."
    ]
  },
  'UA14': {
    normativa: [
      "NRV 9ª: Instrumentos de capital representativos de participaciones en la empresa.",
      "Tratamiento de la Prima de Emisión.",
      "Derechos de suscripción preferente y su valoración."
    ],
    analisis: [
      "Efecto de la dilución en el valor de las acciones antiguas.",
      "Impacto de las ampliaciones liberadas en las reservas.",
      "Interpretación de la emisión 'sobre la par' como protección al socio antiguo."
    ]
  },
  'UA15': {
    normativa: [
      "NRV 9ª: Pasivos financieros por préstamos y pólizas.",
      "Diferenciación entre deudas a corto y largo plazo.",
      "Tratamiento de las comisiones de apertura."
    ],
    analisis: [
      "El coste efectivo de la financiación bancaria.",
      "Ventajas de las pólizas de crédito para la tesorería circulante.",
      "El riesgo de apalancamiento excesivo."
    ]
  },
  'UA16': {
    normativa: [
      "NRV 8ª: Arrendamientos. Calificación como financiero (Leasing) u operativo (Renting).",
      "Reconocimiento de la opción de compra y valor residual.",
      "Amortización del bien objeto de leasing."
    ],
    analisis: [
      "Comparativa financiera: ¿Comprar o realizar Leasing?",
      "Impacto fiscal de las cuotas de leasing.",
      "Evolución del balance: Deuda vs Activo en el contrato de leasing."
    ]
  },
  'UA17': {
    normativa: [
      "NRV 2ª: Inmovilizado Material. Valoración inicial al coste.",
      "NRV 3ª: Normas particulares sobre inmovilizado material.",
      "Criterio de amortización: Sistemático y racional según vida útil.",
      "Bajas: Por venta o desguace, reconociendo pérdidas o beneficios."
    ],
    analisis: [
      "Importancia de la amortización para autofinanciar la renovación de activos.",
      "Relación entre inversión en inmovilizado y capacidad productiva.",
      "El Valor Neto Contable como indicador del envejecimiento del parque tecnológico."
    ]
  },
  'UA18': {
    normativa: [
      "NRV 18ª: Subvenciones, donaciones y legados recibidos.",
      "Criterio de imputación a resultados por amortización.",
      "Reconocimiento inicial en Patrimonio Neto (Grupo 13)."
    ],
    analisis: [
      "Efecto de la subvención en la rentabilidad neta del activo financiado.",
      "Diferencia entre flujo de caja (cobro total) e ingreso contable (traspaso gradual).",
      "Impacto fiscal de las subvenciones recibidas."
    ]
  },
  'UA19': {
    normativa: [
      "NRV 7ª: Activos no corrientes y pasivos asociados mantenidos para la venta.",
      "Cese de la amortización sistemática.",
      "Valoración al menor entre valor contable y valor razonable neto."
    ],
    analisis: [
      "Interpretación estratégica de la desinversión de activos.",
      "Impacto en la liquidez y solvencia al reclasificar inmovilizado a corriente.",
      "Ajuste de valor por deterioro en la reclasificación."
    ]
  },
  'UA20': {
    normativa: [
      "NRV 9ª: Instrumentos financieros - Activos (Acciones, Bonos).",
      "Clasificaciones: Valor razonable, Coste amortizado.",
      "Tratamiento de dividendos y cupones devengados."
    ],
    analisis: [
      "Gestión de excedentes de tesorería y búsqueda de rentabilidad.",
      "Riesgo de mercado en inversiones financieras de negociación.",
      "Diferencia entre control (filiales) e inversión financiera especulativa."
    ]
  },
  'UA21': {
    normativa: [
      "NRV 9ª: Préstamos y partidas a cobrar.",
      "Devengo de intereses: Método del tipo de interés efectivo.",
      "Evaluación del riesgo de crédito y deterioro."
    ],
    analisis: [
      "Relación entre coste de oportunidad y concesión de créditos a terceros.",
      "Importancia de la diversificación de riesgos en la cartera de créditos.",
      "Seguimiento de la solvencia del deudor."
    ]
  },
  'UA22': {
    normativa: [
      "NRV 11ª: Moneda extranjera. Diferencias de cambio al cierre.",
      "NRV de Periodificación: Ajustes por ingresos/gastos anticipados.",
      "Valoración al tipo de cambio de la fecha de la transacción."
    ],
    analisis: [
      "Efecto de la volatilidad de divisas en el resultado financiero.",
      "Importancia de la periodificación para la imagen fiel de cada ejercicio.",
      "Garantizar que solo se registran beneficios realizados en divisas, pero pérdidas probables."
    ]
  },
  'UA23': {
    normativa: [
      "PGC: Normas de elaboración de las cuentas anuales.",
      "Plazos mercantiles: Formulación (3 meses) y Aprobación (6 meses).",
      "Unidad y coherencia entre Balance, PyG, Memoria, ECPN y EFE."
    ],
    analisis: [
      "La auditoría como mecanismo de confianza para terceros.",
      "Interpretación de la Memoria para entender matices que los números no explican.",
      "Evaluación global de la rentabilidad y situación patrimonial."
    ]
  },
  'UA24': {
    normativa: [
      "Grupos 8 y 9: Gastos e ingresos imputados directamente al Patrimonio Neto.",
      "Estado de Cambios en el Patrimonio Neto (ECPN).",
      "Efecto impositivo de las variaciones patrimoniales."
    ],
    analisis: [
      "Diferencia entre resultado del ejercicio y 'Resultado Total' o Global.",
      "Impacto de los cambios de valor en la solvencia estructural.",
      "Seguimiento de la evolución de las reservas y subvenciones pendientes."
    ]
  },
  'UA6': {
    normativa: [
      "NRV 14ª: Ingresos por ventas y prestación de servicios.",
      "Tratamiento de los descuentos (comerciales, Rappels, pronto pago)."
    ],
    analisis: [
      "Impacto de las devoluciones de ventas en el margen comercial.",
      "Seguimiento de la rentabilidad bruta por operación."
    ]
  },
  'UA7': {
    normativa: [
      "NRV 10ª: Existencias. Valoración inicial al precio de adquisición.",
      "Métodos de asignación de valor: FIFO o Precio Medio Ponderado.",
      "Correcciones valorativas por deterioro de existencias."
    ],
    analisis: [
      "La regularización como ajuste necesario para no sobrevalorar el beneficio.",
      "Impacto de la rotación de stock en la tesorería de la empresa."
    ]
  },
  'UA8': {
    normativa: [
      "Ley del IGIC: Neutralidad del impuesto para el empresario en Canarias.",
      "Diferenciación entre IGIC Soportado e IGIC Repercutido."
    ],
    analisis: [
      "El riesgo de liquidez al pagar el IGIC antes de haber cobrado la factura.",
      "Conciliación de las liquidaciones de IGIC con el libro diario."
    ]
  },
  'UA9': {
    normativa: [
      "NRV 9ª: Activos financieros. Valoración de créditos comerciales.",
      "Registro de deterioros por insolvencia de clientes."
    ],
    analisis: [
      "El periodo medio de cobro y su relación con el coste financiero.",
      "Análisis de la calidad de la cartera de clientes."
    ]
  }
};

export default function AnalysisAndNormative({ uaId }: AnalysisAndNormativeProps) {
  const normalizedUa = uaId.toUpperCase();
  const data = ANALYSIS_DATA[normalizedUa] || ANALYSIS_DATA['UA1'];
  
  // Extract number from UA (e.g., "UA1" -> 1)
  const uaNumber = parseInt(normalizedUa.replace(/\D/g, '')) || 0;
  
  // Determine level of detail
  const level = uaNumber <= 2 ? 1 : (uaNumber <= 4 ? 2 : 3);

  // Content blocks based on level
  const ideaKey = data.normativa[0];
  const interpretacionSimple = data.analisis[0];
  
  const showNormativa = level >= 2;
  const showAnalisisCompleto = level === 3;
  const normativaItems = level === 2 ? [data.normativa[1] || data.normativa[0]] : data.normativa;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white border-2 border-indigo-100 rounded-3xl overflow-hidden shadow-xl shadow-indigo-50/50"
    >
      <div className="bg-indigo-600 p-4 text-white flex items-center justify-between">
        <div className="flex items-center gap-3">
          <BookOpen size={20} />
          <h4 className="text-sm font-black uppercase tracking-widest">Análisis y Normativa (Refuerzo UA)</h4>
        </div>
        <span className="bg-white/20 px-3 py-1 rounded-full text-[10px] font-black">{normalizedUa}</span>
      </div>

      <div className="p-6 space-y-6">
        {/* Idea Clave - Always visible (Block ideaKey) */}
        <div className="bg-indigo-50 p-4 rounded-2xl border-l-4 border-indigo-500">
           <div className="flex items-center gap-2 text-indigo-700 mb-1">
             <Lightbulb size={16} />
             <h5 className="text-[10px] font-black uppercase tracking-widest">Idea Clave</h5>
           </div>
           <p className="text-sm font-bold text-indigo-900 leading-tight">
             {ideaKey}
           </p>
        </div>

        <div className={`grid grid-cols-1 ${showAnalisisCompleto ? 'md:grid-cols-2' : ''} gap-8`}>
          {/* Bloque Normativa - Conditional */}
          {showNormativa && (
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-indigo-600">
                <Scale size={18} />
                <h5 className="text-[11px] font-black uppercase tracking-wider">Marco Legal / PGC</h5>
              </div>
              <ul className="space-y-3">
                {normativaItems.map((item, idx) => (
                  <li key={idx} className="flex gap-3 items-start">
                    <div className="w-1.5 h-1.5 rounded-full bg-indigo-400 mt-1.5 shrink-0" />
                    <p className="text-xs font-bold text-slate-700 leading-relaxed">{item}</p>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Bloque Análisis - Controlled by level */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-emerald-600">
              <BarChart3 size={18} />
              <h5 className="text-[11px] font-black uppercase tracking-wider">
                {showAnalisisCompleto ? 'Análisis Crítico' : 'Interpretación'}
              </h5>
            </div>
            
            {showAnalisisCompleto ? (
              <ul className="space-y-3">
                {data.analisis.map((item, idx) => (
                  <li key={idx} className="flex gap-3 items-start">
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-1.5 shrink-0" />
                    <p className="text-xs font-bold text-slate-700 leading-relaxed">{item}</p>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="flex gap-3 items-start p-3 bg-emerald-50 rounded-xl border border-emerald-100">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-1.5 shrink-0" />
                <p className="text-xs font-bold text-emerald-900 leading-relaxed">{interpretacionSimple}</p>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="bg-slate-50 p-4 border-t border-indigo-50 flex items-center gap-3">
        <AlertCircle size={16} className="text-indigo-400 shrink-0" />
        <p className="text-[10px] font-bold text-slate-500 italic">
          Recuerda: El conocimiento teórico es el que permite interpretar las cifras y tomar decisiones estratégicas.
        </p>
      </div>
    </motion.div>
  );
}



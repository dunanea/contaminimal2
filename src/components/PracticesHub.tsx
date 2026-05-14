import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Calculator, 
  CheckCircle2, 
  ClipboardList, 
  ChevronRight,
  Target,
  PenTool,
  Layers,
  Zap,
  BookOpen,
  ShieldCheck,
  TrendingUp,
  ArrowRight,
  Brain,
  CreditCard,
  FileText,
  Coins,
  UserPlus,
  Landmark,
  Gift,
  ArrowRightLeft,
  Handshake,
  Globe,
  Trophy,
  Lock,
  RefreshCw,
  DollarSign,
  Award,
  Book
} from 'lucide-react';
import PageBanner from './PageBanner';

interface PracticesHubProps {
  onSelectPractice: (id: string | any) => void;
  uaFilter?: string | null;
  onFilterChange?: (ua: string | null) => void;
  completedQuizzes?: string[];
  completedExerciseIds?: string[];
}

type SkillCategory = 'TODOS' | 'REGISTROS' | 'ANÁLISIS' | 'NORMATIVA';

export default function PracticesHub({ onSelectPractice, uaFilter, onFilterChange, completedQuizzes = [], completedExerciseIds = [] }: PracticesHubProps) {
  const [selectedSkill, setSelectedSkill] = useState<SkillCategory>('TODOS');

  const practices = [
    {
      id: 'ua1-practice',
      ua: 'UA1',
      title: '¿Qué es la Contabilidad?',
      desc: 'Entiende la verdadera utilidad de la contabilidad: identificación de hechos y funciones básicas.',
      icon: Brain,
      color: 'bg-indigo-600',
      textColor: 'text-indigo-600',
      bgColor: 'bg-indigo-50',
      level: 'Básico',
      category: 'ANÁLISIS'
    },
    {
      id: 'ua1-supuesto',
      ua: 'UA1',
      title: 'Supuesto Básico: Luna S.L.',
      desc: 'Primeros pasos: identifica hechos contables y clasifica movimientos en un caso real.',
      icon: FileText,
      color: 'bg-indigo-600',
      textColor: 'text-indigo-600',
      bgColor: 'bg-indigo-50',
      level: 'Básico',
      category: 'REGISTROS'
    },
    {
      id: 'practice-ua2',
      ua: 'UA2',
      title: 'El Patrimonio',
      desc: 'Cálculo de patrimonio neto y clasificación detallada de elementos patrimoniales.',
      icon: Layers,
      color: 'bg-indigo-600',
      textColor: 'text-indigo-600',
      bgColor: 'bg-indigo-50',
      level: 'Básico',
      category: 'ANÁLISIS'
    },
    {
      id: 'ex-ua2-apolo-asientos',
      ua: 'UA2',
      title: 'Asientos: Apolo, S.L.',
      desc: 'Practica el registro de la aportación de socios, movimientos de tesorería y compras de activos.',
      icon: PenTool,
      color: 'bg-indigo-600',
      textColor: 'text-indigo-600',
      bgColor: 'bg-indigo-50',
      level: 'Básico',
      category: 'REGISTROS'
    },
    {
      id: 't-account-practice',
      ua: 'UA3',
      title: 'Cuentas en T',
      desc: 'Dinámica de cargos y abonos. Aprende a controlar el flujo de las cuentas.',
      icon: Calculator,
      color: 'bg-indigo-500',
      textColor: 'text-indigo-600',
      bgColor: 'bg-indigo-50',
      level: 'Intermedio',
      category: 'REGISTROS'
    },
    {
      id: 'review-ua4',
      ua: 'UA4',
      title: 'Plan General Contable',
      desc: 'Clasificación de elementos patrimoniales según la normativa vigente.',
      icon: CheckCircle2,
      color: 'bg-emerald-500',
      textColor: 'text-emerald-600',
      bgColor: 'bg-emerald-50',
      level: 'Avanzado',
      category: 'NORMATIVA'
    },
    {
      id: 'review-ua5',
      ua: 'UA5',
      title: 'Compras y Gastos',
      desc: 'Registro de asientos compuestos y operativa diaria del Grupo 6.',
      icon: ClipboardList,
      color: 'bg-amber-500',
      textColor: 'text-amber-600',
      bgColor: 'bg-amber-50',
      level: 'Maestría',
      category: 'REGISTROS'
    },
    {
      id: 'review',
      ua: 'UA1',
      title: 'Repaso Conceptos',
      desc: 'Ejercicios de consolidación de fundamentales contables.',
      icon: BookOpen,
      color: 'bg-slate-500',
      textColor: 'text-slate-600',
      bgColor: 'bg-slate-50',
      level: 'Básico',
      category: 'ANÁLISIS'
    },
    {
      id: 'ex-ua6-horizonte',
      ua: 'UA6',
      title: 'Librería Horizonte, S.L.',
      desc: 'Registro de ventas al contado, a crédito, devoluciones e ingresos excepcionales.',
      icon: DollarSign,
      color: 'bg-indigo-600',
      textColor: 'text-indigo-600',
      bgColor: 'bg-indigo-50',
      level: 'Intermedio',
      category: 'REGISTROS'
    },
    {
      id: 'ex-ua6-arcoiris',
      ua: 'UA8',
      title: 'Caso Arcoiris, S.L.',
      desc: 'Registro de ventas, cobros y compras diarias. Especial enfoque en el Grupo 7.',
      icon: TrendingUp,
      color: 'bg-emerald-600',
      textColor: 'text-emerald-600',
      bgColor: 'bg-emerald-50',
      level: 'Intermedio',
      category: 'REGISTROS'
    },
    {
      id: 'ex-ua6-apolo',
      ua: 'UA8',
      title: 'Apertura Apolo, S.L.',
      desc: 'Desde la aportación de socios hasta las primeras facturas de venta y activos.',
      icon: Zap,
      color: 'bg-amber-600',
      textColor: 'text-amber-600',
      bgColor: 'bg-amber-50',
      level: 'Básico',
      category: 'REGISTROS'
    },
    {
      id: 'ex-ua7-delta',
      ua: 'UA7',
      title: 'Regularización de Stock',
      desc: 'Paso a paso: anulación de existencias iniciales y alta de finales. Caso Delta, S.L.',
      icon: Layers,
      color: 'bg-indigo-600',
      textColor: 'text-indigo-600',
      bgColor: 'bg-indigo-50',
      level: 'Básico',
      category: 'REGISTROS'
    },
    {
      id: 'ex-ua7-valoracion',
      ua: 'UA7',
      title: 'Valoración y Deterioro',
      desc: 'Cálculo de coste de producción y registro de pérdidas por deterioro de valor.',
      icon: Calculator,
      color: 'bg-emerald-600',
      textColor: 'text-emerald-600',
      bgColor: 'bg-emerald-50',
      level: 'Intermedio',
      category: 'REGISTROS'
    },
    {
      id: 'ex-ua7-barca',
      ua: 'UA7',
      title: 'Ciclo La Barca, S.L.',
      desc: 'Supuesto integrador: del asiento de apertura a la regularización final de existencias.',
      icon: ClipboardList,
      color: 'bg-rose-600',
      textColor: 'text-rose-600',
      bgColor: 'bg-rose-50',
      level: 'Avanzado',
      category: 'REGISTROS'
    },
    {
      id: 'review-ua8',
      ua: 'UA8',
      title: 'Casos Examen: IGIC',
      desc: 'Liquidación trimestral y asientos avanzados de IVA/IGIC con enfoque en examen.',
      icon: ShieldCheck,
      color: 'bg-indigo-800',
      textColor: 'text-indigo-800',
      bgColor: 'bg-indigo-50',
      level: 'Maestría',
      category: 'REGISTROS'
    },
    {
      id: 'review-ua9',
      ua: 'UA9',
      title: 'Créditos y Derechos',
      desc: 'Clasificación de deudores, clientes y asientos de insolvencia comercial.',
      icon: CreditCard,
      color: 'bg-indigo-600',
      textColor: 'text-indigo-600',
      bgColor: 'bg-indigo-50',
      level: 'Nivel Examen',
      category: 'REGISTROS'
    },
    {
      id: 'review-ua17',
      ua: 'UA17',
      title: 'El Inmovilizado',
      desc: 'Adquisición, amortización y bajas de inmovilizado (+ IGIC) con supuestos prácticos de examen.',
      icon: Layers,
      color: 'bg-indigo-700',
      textColor: 'text-indigo-700',
      bgColor: 'bg-indigo-50',
      level: 'Avanzado',
      category: 'REGISTROS'
    },
    {
      id: 'review-ua10',
      ua: 'UA10',
      title: 'Cierre IS: Caso ContaPro, S.L.',
      desc: 'Liquidación del Impuesto sobre Sociedades: Resultado contable, ajustes (DP/DT) y compensación de BINs.',
      icon: FileText,
      color: 'bg-indigo-950',
      textColor: 'text-indigo-950',
      bgColor: 'bg-indigo-50',
      level: 'Intermedio',
      category: 'REGISTROS'
    },
    {
      id: 'review-ua11',
      ua: 'UA11',
      title: 'Repaso: Constitución',
      desc: 'Revisa el proceso de fundación, aportaciones dinerarias y en especie, e inscripción registral.',
      icon: Zap,
      color: 'bg-indigo-700',
      textColor: 'text-indigo-700',
      bgColor: 'bg-indigo-50',
      level: 'Avanzado',
      category: 'REGISTROS'
    },
    {
      id: 'ex-ua11-completa',
      ua: 'UA11',
      title: 'Ciclo de Constitución',
      desc: 'Proceso completo: emisión, suscripción (monetaria/especie), inscripción y dividendos pasivos.',
      icon: Zap,
      color: 'bg-indigo-600',
      textColor: 'text-indigo-600',
      bgColor: 'bg-indigo-50',
      level: 'Avanzado',
      category: 'REGISTROS'
    },
    {
      id: 'ex-ua12-distribucion',
      ua: 'UA12',
      title: 'Reparto de Beneficio',
      desc: 'Cálculo y registro de reserva legal, reservas voluntarias y pago de dividendos.',
      icon: TrendingUp,
      color: 'bg-emerald-600',
      textColor: 'text-emerald-600',
      bgColor: 'bg-emerald-50',
      level: 'Intermedio',
      category: 'CIERRE'
    },
    {
      id: 'ex-ua12-saneamiento',
      ua: 'UA12',
      title: 'Saneamiento de Pérdidas',
      desc: 'Compensación de resultados negativos anteriores y reparto del beneficio neto restante.',
      icon: TrendingUp,
      color: 'bg-emerald-600',
      textColor: 'text-emerald-600',
      bgColor: 'bg-emerald-50',
      level: 'Avanzado',
      category: 'CIERRE'
    },
    {
      id: 'ex-ua13-financiacion',
      ua: 'UA13',
      title: 'Fuentes de Financiación',
      desc: 'Registro de aportación de socios, préstamos, intereses, crédito de proveedores y subvenciones.',
      icon: Coins,
      color: 'bg-indigo-600',
      textColor: 'text-indigo-600',
      bgColor: 'bg-indigo-50',
      level: 'Intermedio',
      category: 'FINANCIACIÓN'
    },
    {
      id: 'ex-ua14-ampliacion-completa',
      ua: 'UA14',
      title: 'Ciclo de Ampliación',
      desc: 'Proceso integral: emisión con prima, desembolsos parciales, inscripción y reclasificación técnica.',
      icon: UserPlus,
      color: 'bg-indigo-600',
      textColor: 'text-indigo-600',
      bgColor: 'bg-indigo-50',
      level: 'Avanzado',
      category: 'FINANCIACIÓN'
    },
    {
      id: 'ex-ua15-concesion',
      ua: 'UA15',
      title: 'UA15: Concesión',
      desc: 'Registro inicial de un préstamo bancario y su entrada en cuenta corriente.',
      icon: TrendingUp,
      color: 'bg-emerald-600',
      textColor: 'text-emerald-600',
      bgColor: 'bg-emerald-50',
      level: 'Básico',
      category: 'REGISTROS'
    },
    {
      id: 'ex-ua15-pago-cuota',
      ua: 'UA15',
      title: 'UA15: Pago de Cuota',
      desc: 'Contabilización de una cuota de préstamo desglosando capital e intereses.',
      icon: CreditCard,
      color: 'bg-emerald-600',
      textColor: 'text-emerald-600',
      bgColor: 'bg-emerald-50',
      level: 'Medio',
      category: 'REGISTROS'
    },
    {
      id: 'ex-ua15-reclasificacion',
      ua: 'UA15',
      title: 'UA15: Reclasificación',
      desc: 'Ajuste cronológico de deuda de largo plazo a corto plazo al cierre.',
      icon: RefreshCw,
      color: 'bg-emerald-600',
      textColor: 'text-emerald-600',
      bgColor: 'bg-emerald-50',
      level: 'Medio',
      category: 'REGISTROS'
    },
    {
      id: 'ex-ua15-gastos-apertura',
      ua: 'UA15',
      title: 'UA15: Gastos Apertura',
      desc: 'Registro de comisiones y gastos de formalización de préstamos bancarios.',
      icon: DollarSign,
      color: 'bg-emerald-600',
      textColor: 'text-emerald-600',
      bgColor: 'bg-emerald-50',
      level: 'Medio',
      category: 'REGISTROS'
    },
    {
      id: 'ex-ua15-poliza-credito',
      ua: 'UA15',
      title: 'UA15: Póliza de Crédito',
      desc: 'Gestión de disposiciones y liquidación de intereses en pólizas.',
      icon: Zap,
      color: 'bg-emerald-600',
      textColor: 'text-emerald-600',
      bgColor: 'bg-emerald-50',
      level: 'Difícil',
      category: 'REGISTROS'
    },
    {
      id: 'ex-ua15-caso-completo',
      ua: 'UA15',
      title: 'UA15: Ciclo Préstamo',
      desc: 'Ejercicio integral que abarca desde la concesión hasta la reclasificación.',
      icon: Award,
      color: 'bg-emerald-600',
      textColor: 'text-emerald-600',
      bgColor: 'bg-emerald-50',
      level: 'Avanzado',
      category: 'REGISTROS'
    },
    {
      id: 'ex-ua16-completo',
      ua: 'UA16',
      title: 'Contratación de Leasing',
      desc: 'Registro de arrendamiento financiero, pago de cuotas con IVA y amortización del inmovilizado.',
      icon: Calculator,
      color: 'bg-slate-700',
      textColor: 'text-slate-700',
      bgColor: 'bg-slate-50',
      level: 'Avanzado',
      category: 'REGISTROS'
    },
    {
      id: 'ex-ua17-completo',
      ua: 'UA17',
      title: 'El Inmovilizado',
      desc: 'Adquisición de activos tangibles e intangibles (+ IGIC), amortizaciones y procesos de baja por venta.',
      icon: Layers,
      color: 'bg-indigo-600',
      textColor: 'text-indigo-600',
      bgColor: 'bg-indigo-50',
      level: 'Intermedio',
      category: 'REGISTROS'
    },
    {
      id: 'ex-ua18-completo',
      ua: 'UA18',
      title: 'Subvenciones y Donaciones',
      desc: 'Registro de subvenciones de capital y explotación, imputación de ingresos y subvenciones reintegrables.',
      icon: Gift,
      color: 'bg-indigo-600',
      textColor: 'text-indigo-600',
      bgColor: 'bg-indigo-50',
      level: 'Avanzado',
      category: 'REGISTROS'
    },
    {
      id: 'ex-ua19-completo',
      ua: 'UA19',
      title: 'Activos para la Venta',
      desc: 'Reclasificación de inmovilizado, valoración por el menor valor y registro de resultados por enajenación.',
      icon: ArrowRightLeft,
      color: 'bg-indigo-600',
      textColor: 'text-indigo-600',
      bgColor: 'bg-indigo-50',
      level: 'Avanzado',
      category: 'REGISTROS'
    },
    {
      id: 'ex-ua20-completo',
      ua: 'UA20',
      title: 'Inversiones Financieras',
      desc: 'Registro de compra de activos, valoración posterior (coste vs valor razonable) y cobro de dividendos e intereses.',
      icon: TrendingUp,
      color: 'bg-emerald-600',
      textColor: 'text-emerald-600',
      bgColor: 'bg-emerald-50',
      level: 'Avanzado',
      category: 'REGISTROS'
    },
    {
      id: 'ex-ua21-completo',
      ua: 'UA21',
      title: 'Créditos Concedidos',
      desc: 'Ciclo completo: concesión del préstamo, devengo de intereses con retención y devolución final.',
      icon: Handshake,
      color: 'bg-indigo-600',
      textColor: 'text-indigo-600',
      bgColor: 'bg-indigo-50',
      level: 'Avanzado',
      category: 'REGISTROS'
    },
    {
      id: 'ex-ua22-completo',
      ua: 'UA22',
      title: 'Moneda y Devengo',
      desc: 'Ajustes por tipo de cambio al cierre de ejercicio y periodificación de ingresos y gastos (cuentas 480/485).',
      icon: Globe,
      color: 'bg-indigo-600',
      textColor: 'text-indigo-600',
      bgColor: 'bg-indigo-50',
      level: 'Avanzado',
      category: 'REGISTROS'
    },
    {
      id: 'ex-ua23-completo',
      ua: 'UA23',
      title: 'Cuentas Anuales',
      desc: 'Análisis global: cálculo de patrimonio neto, resultados y cumplimiento de plazos legales de depósito.',
      icon: ClipboardList,
      color: 'bg-indigo-600',
      textColor: 'text-indigo-600',
      bgColor: 'bg-indigo-50',
      level: 'Avanzado',
      category: 'REGISTROS'
    },
    {
      id: 'ex-ua24-completo',
      ua: 'UA24',
      title: 'Patrimonio Neto',
      desc: 'Ingresos y gastos imputados directamente al neto (grupos 8/9). Subvenciones y diferencias de conversión.',
      icon: Layers,
      color: 'bg-indigo-600',
      textColor: 'text-indigo-600',
      bgColor: 'bg-indigo-50',
      level: 'Avanzado',
      category: 'REGISTROS'
    },
    {
      id: 'ex-global-master',
      ua: 'UA25',
      title: 'SUPUESTO GLOBAL: SEGURA S.L.',
      desc: 'El reto final. Integra constitución, compras, ventas, préstamos, amortizaciones, subvenciones y ajustes de PN.',
      icon: Trophy,
      color: 'bg-amber-600',
      textColor: 'text-amber-600',
      bgColor: 'bg-amber-50',
      level: 'Maestro',
      category: 'GLOBAL'
    }
  ];

  const filteredPractices = practices.filter(p => {
    const matchesSkill = selectedSkill === 'TODOS' || p.category === selectedSkill;
    const matchesUA = !uaFilter || p.ua === uaFilter;
    return matchesSkill && matchesUA;
  }).sort((a, b) => {
    const uaNumA = parseInt(a.ua?.replace(/\D/g, '') || '0');
    const uaNumB = parseInt(b.ua?.replace(/\D/g, '') || '0');
    if (uaNumA !== uaNumB) return uaNumA - uaNumB;
    return a.title.localeCompare(b.title);
  });

  const quizMap: Record<string, string> = {
    'UA1': 'test',
    'UA2': 'quiz',
    'UA3': 'accounts-quiz',
    'UA4': 'pgc-quiz',
    'UA5': 'purchases-quiz',
    'UA6': 'sales-income-quiz',
    'UA7': 'regularization-quiz',
    'UA8': 'vat-quiz',
    'UA9': 'credits-quiz',
    'UA10': 'statements-quiz',
    'UA11': 'ua11-quiz',
    'UA12': 'ua12-quiz',
    'UA13': 'ua13-quiz',
    'UA14': 'ua14-quiz',
    'UA15': 'ua15-quiz',
    'UA16': 'ua16-quiz',
    'UA17': 'ua17-quiz',
    'UA18': 'ua18-quiz',
    'UA19': 'ua19-quiz',
    'UA20': 'ua20-quiz',
    'UA21': 'ua21-quiz',
    'UA22': 'ua22-quiz',
    'UA23': 'ua23-quiz',
    'UA24': 'ua24-quiz',
  };

  const isPracticeLocked = (ua: string) => {
    return false; // Deshabilitado para evitar bloqueos según solicitud
  };

  const isPracticeCompleted = (practiceId: string) => {
    if (completedExerciseIds.includes(practiceId)) return true;
    
    // Additional mappings for Review exercises
    if (practiceId === 'review') {
      return completedExerciseIds.some(id => 
        id.startsWith('ex-basic-') || 
        id.startsWith('ex-patrimonio-') || 
        id.startsWith('ex-01') || 
        id.startsWith('ex-02') || 
        id.startsWith('ex-03')
      );
    }
    
    // Map specific preloaded exercises to their hub IDs if they differ
    const mappings: Record<string, string[]> = {
      'review-ua4': ['ex-ua4-global'],
      'review-ua8': ['ex-ua8-práctico'],
      'review-ua9': ['ex-ua9-software', 'ex-ua9-prestamo'],
      'review-ua10': ['ex-ua10-liquidacion', 'ex-ua10-diferencias'],
      'review-ua11': ['ex-ua11-completa'],
      'review-ua15': ['ex-ua15-concesion', 'ex-ua15-pago-cuota', 'ex-ua15-reclasificacion', 'ex-ua15-gastos-apertura', 'ex-ua15-poliza-credito', 'ex-ua15-caso-completo'],
      'review-ua17': ['ex-ua17-completo']
    };
    
    if (mappings[practiceId]) {
      return mappings[practiceId].some(id => completedExerciseIds.includes(id));
    }
    
    return false;
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6 pb-20">
      <PageBanner 
        title="Domina la técnica contable" 
        subtitle="La contabilidad se aprende haciendo. Resuelve supuestos prácticos diseñados para cada etapa." 
        icon={PenTool} 
      />

      {/* Skills Filtering Section */}
      <div className="bg-white rounded-2xl p-4 flex flex-col md:flex-row items-center justify-between gap-4 border border-slate-200 shadow-sm">
        <div className="flex flex-wrap items-center gap-3">
          <div className="bg-slate-100 p-1 rounded-xl flex gap-1">
            {[
              { label: 'TODOS', icon: PenTool },
              { label: 'REGISTROS', icon: Zap },
              { label: 'ANÁLISIS', icon: Layers },
              { label: 'NORMATIVA', icon: Target }
            ].map(skill => (
              <button 
                key={skill.label} 
                onClick={() => setSelectedSkill(skill.label as SkillCategory)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all duration-300 ${
                  selectedSkill === skill.label 
                    ? 'bg-white text-indigo-600 shadow-sm font-black' 
                    : 'text-slate-400 hover:text-slate-600 font-bold'
                }`}
              >
                <skill.icon size={12} className={selectedSkill === skill.label ? 'text-indigo-600' : 'text-slate-300'} />
                <span className="text-[9px] uppercase tracking-widest">{skill.label}</span>
              </button>
            ))}
          </div>
        </div>
        <div className="text-center md:text-right">
          <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">
            Filtrando por: <span className="text-indigo-600">{selectedSkill}</span>
          </p>
        </div>
      </div>

      {/* UA Filter Header */}
      {uaFilter && (
        <div className="bg-gradient-to-br from-indigo-800 to-indigo-950 rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-lg shadow-indigo-100 relative overflow-hidden ring-1 ring-white/10">
          <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(circle_at_80%_20%,rgba(255,255,255,0.05),transparent)] pointer-events-none" />
          <div className="flex items-center gap-3 relative z-10">
            <div className="w-10 h-10 bg-white/10 backdrop-blur-md rounded-xl flex items-center justify-center text-white border border-white/20">
              <BookOpen size={20} />
            </div>
            <div>
              <h3 className="text-white font-black text-sm uppercase tracking-tight">Ejercicios de {uaFilter}</h3>
              <p className="text-indigo-200 text-[10px] font-medium mt-0.5">Mostrando solo prácticas de esta unidad</p>
            </div>
          </div>
          <div className="flex gap-2 relative z-10">
            <button 
              onClick={() => onFilterChange?.(null)}
              className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-lg font-black text-[9px] uppercase tracking-widest transition-all border border-white/20 backdrop-blur-md"
            >
              Ver todas
            </button>
          </div>
        </div>
      )}

      {/* Grid of Practices */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <AnimatePresence mode="popLayout">
          {filteredPractices.map((practice, index) => {
            const locked = isPracticeLocked(practice.ua);
            return (
              <motion.div
                key={practice.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.2, delay: index * 0.05 }}
                whileHover={locked ? {} : { y: -4 }}
                onClick={() => !locked && onSelectPractice(practice.id)}
                className={`group flex flex-col items-start relative overflow-hidden border rounded-2xl p-5 shadow-sm transition-all ${
                  locked 
                    ? 'bg-slate-50 border-slate-200 cursor-not-allowed grayscale' 
                    : 'bg-white border-slate-200 cursor-pointer hover:shadow-md hover:border-indigo-100'
                }`}
              >
                <div className="flex items-center justify-between w-full mb-4 relative z-10">
                  <div className={`w-12 h-12 ${locked ? 'bg-slate-200 text-slate-400' : practice.bgColor + ' ' + practice.textColor} rounded-xl flex items-center justify-center transition-transform group-hover:rotate-3 duration-500`}>
                    {locked ? <Lock size={24} /> : <practice.icon size={24} />}
                  </div>
                  <div className="flex flex-col items-end">
                    <div className="flex items-center gap-2 mb-1">
                      {isPracticeCompleted(practice.id) ? (
                        <span className="text-emerald-500 text-[8px] font-black uppercase tracking-widest flex items-center gap-1">
                          <CheckCircle2 size={10} /> Completado
                        </span>
                      ) : (
                        <span className="text-[8px] font-black text-slate-400 uppercase tracking-[0.2em]">{practice.ua}</span>
                      )}
                    </div>
                    <div className="flex gap-1.5 flex-wrap justify-end">
                      {locked && (
                        <span className="text-[7px] font-black uppercase tracking-widest px-2 py-0.5 rounded-md bg-rose-50 text-rose-500 border border-rose-100 flex items-center gap-1">
                          <Lock size={8} /> Bloqueado
                        </span>
                      )}
                      <span className="text-[7px] font-black uppercase tracking-widest px-2 py-0.5 rounded-md border border-slate-100 bg-slate-50 text-slate-400">
                        {practice.category}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="relative z-10 mb-4">
                  <h3 className={`text-lg font-black mb-1.5 tracking-tight transition-colors ${
                    locked ? 'text-slate-400' : 'text-slate-900 group-hover:text-indigo-600'
                  }`}>
                    {practice.title}
                  </h3>
                  <p className={`text-xs font-medium leading-relaxed line-clamp-2 ${
                    locked ? 'text-slate-400' : 'text-slate-500'
                  }`}>
                    {locked 
                      ? 'Debes superar el cuestionario de esta unidad para desbloquear la práctica.' 
                      : practice.desc}
                  </p>
                </div>

                {locked ? (
                  <div className="w-full mt-auto relative z-10">
                    <div className="h-1 bg-slate-200 rounded-full overflow-hidden">
                      <div className="h-full bg-slate-300 w-0" />
                    </div>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-3 text-center">
                      Primero completa el cuestionario
                    </p>
                  </div>
                ) : (
                  <div className="w-full mt-auto relative z-10 flex items-center justify-between">
                    <span className={`text-[7px] font-black uppercase tracking-widest px-2 py-0.5 rounded-md border ${
                      practice.level === 'Básico' ? 'bg-slate-50 text-slate-500 border-slate-100' :
                      practice.level === 'Intermedio' ? 'bg-indigo-50 text-indigo-500 border-indigo-100' :
                      practice.level === 'Avanzado' ? 'bg-emerald-50 text-emerald-500 border-emerald-100' :
                      'bg-amber-50 text-amber-500 border-amber-100'
                    }`}>
                      {practice.level}
                    </span>
                    <button className="text-indigo-600 group-hover:translate-x-1 transition-transform">
                      <ArrowRight size={16} />
                    </button>
                  </div>
                )}

                {/* Background design */}
                {!locked && <div className={`absolute -bottom-10 -right-10 w-32 h-32 ${practice.bgColor} opacity-10 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700 pointer-events-none`} />}
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      {/* Empty State */}
      {filteredPractices.length === 0 && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="py-20 text-center bg-slate-50 rounded-2xl border border-dashed border-slate-200"
        >
          <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-sm">
            <ClipboardList className="text-slate-300" />
          </div>
          <h3 className="text-slate-900 font-black text-sm uppercase tracking-widest mb-1">Sin ejercicios</h3>
          <p className="text-slate-400 text-[10px] font-bold uppercase tracking-tighter">Próximamente más contenido para {selectedSkill}</p>
        </motion.div>
      )}

      {/* Stats/Badge footer */}
      <div className="bg-slate-900 rounded-2xl p-6 flex flex-col md:flex-row items-center justify-between gap-4 border border-slate-800">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-indigo-500/20">
            <Zap size={20} />
          </div>
          <div>
            <h4 className="text-white text-xs font-black uppercase tracking-tight">Potencia tus habilidades</h4>
            <p className="text-slate-400 text-[9px] font-bold uppercase tracking-widest">Entorno real con validación instantánea</p>
          </div>
        </div>
        <div className="flex gap-2">
          {['PRÁCTICA ACTIVA', 'SIMULACIÓN REAL', 'FEEDBACK 1:1'].map(badge => (
            <span key={badge} className="px-3 py-1.5 bg-white/5 border border-white/10 rounded-lg text-white font-black text-[8px] uppercase tracking-widest">
              {badge}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

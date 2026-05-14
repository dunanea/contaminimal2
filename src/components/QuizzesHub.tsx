import React from 'react';
import { motion } from 'motion/react';
import { 
  HelpCircle, 
  Trophy, 
  Brain, 
  Book, 
  ShoppingCart, 
  ChevronRight,
  GraduationCap,
  Clock,
  CheckCircle2,
  Lock,
  TrendingUp,
  ShieldCheck,
  CreditCard,
  FileText,
  Building2,
  PieChart,
  Coins,
  UserPlus,
  Landmark,
  Calculator,
  Layers,
  Gift,
  ArrowRightLeft,
  Handshake,
  Globe,
  ClipboardList
} from 'lucide-react';
import PageBanner from './PageBanner';

interface QuizzesHubProps {
  onSelectQuiz: (id: string) => void;
  completedQuizzes?: string[];
  quizScores?: Record<string, number>;
}

interface Quiz {
  id: string;
  ua: string;
  title: string;
  desc: string;
  icon: any;
  color: string;
  textColor: string;
  bgColor: string;
  questions: number;
  minScore: number;
  isUpcoming?: boolean;
}

export default function QuizzesHub({ onSelectQuiz, completedQuizzes = [], quizScores = {} }: QuizzesHubProps) {
  const quizzes: Quiz[] = [
    {
      id: 'test',
      ua: 'UA 1',
      title: 'Conceptos Básicos',
      desc: 'Fundamentos de la contabilidad, usuarios y la profesión contable.',
      icon: HelpCircle,
      color: 'bg-blue-500',
      textColor: 'text-blue-600',
      bgColor: 'bg-blue-50',
      questions: 12,
      minScore: 6
    },
    {
      id: 'quiz',
      ua: 'UA 2',
      title: 'El Patrimonio',
      desc: 'Masas patrimoniales, el balance de situación y la ecuación contable.',
      icon: Trophy,
      color: 'bg-emerald-500',
      textColor: 'text-emerald-600',
      bgColor: 'bg-emerald-50',
      questions: 12,
      minScore: 6
    },
    {
      id: 'accounts-quiz',
      ua: 'UA 3',
      title: 'Las Cuentas',
      desc: 'Teoría del cargo y el abono, funcionamiento de cuentas de activo y pasivo.',
      icon: Brain,
      color: 'bg-purple-500',
      textColor: 'text-purple-600',
      bgColor: 'bg-purple-50',
      questions: 12,
      minScore: 6
    },
    {
      id: 'pgc-quiz',
      ua: 'UA 4',
      title: 'Plan General Contable',
      desc: 'Estructura del PGC, principios contables y cuadro de cuentas.',
      icon: Book,
      color: 'bg-amber-500',
      textColor: 'text-amber-600',
      bgColor: 'bg-amber-50',
      questions: 12,
      minScore: 6
    },
    {
      id: 'purchases-quiz',
      ua: 'UA 5',
      title: 'Compras y Gastos',
      desc: 'Registro de adquisiciones, facturación y operativa del Grupo 6.',
      icon: ShoppingCart,
      color: 'bg-rose-500',
      textColor: 'text-rose-600',
      bgColor: 'bg-rose-50',
      questions: 12,
      minScore: 6
    },
    {
      id: 'sales-income-quiz',
      ua: 'UA 6',
      title: 'Ventas e Ingresos',
      desc: 'Reconocimiento de ventas, ingresos de gestión y operativa del Grupo 7.',
      icon: TrendingUp,
      color: 'bg-indigo-500',
      textColor: 'text-indigo-600',
      bgColor: 'bg-indigo-50',
      questions: 12,
      minScore: 6
    },
    {
      id: 'regularization-quiz',
      ua: 'UA 7',
      title: 'Regularización',
      desc: 'Proceso de ajuste de existencias, variación de stock y valoración final.',
      icon: Trophy,
      color: 'bg-emerald-600',
      textColor: 'text-emerald-700',
      bgColor: 'bg-emerald-50',
      questions: 12,
      minScore: 6
    },
    {
      id: 'vat-quiz',
      ua: 'UA 8',
      title: 'Fiscalidad e IVA',
      desc: 'Funcionamiento del IVA, IGIC, tipos impositivos y su registro en el Libro Diario.',
      icon: ShieldCheck,
      color: 'bg-indigo-600',
      textColor: 'text-indigo-700',
      bgColor: 'bg-indigo-50',
      questions: 12,
      minScore: 6
    },
    {
      id: 'credits-quiz',
      ua: 'UA 9',
      title: 'Créditos Comerciales',
      desc: 'Derechos de cobro, clientes, deudores y provisiones por insolvencias.',
      icon: CreditCard,
      color: 'bg-indigo-700',
      textColor: 'text-indigo-800',
      bgColor: 'bg-indigo-50',
      questions: 12,
      minScore: 6
    },
    {
      id: 'statements-quiz',
      ua: 'UA 10',
      title: 'IS y Cuentas Anuales',
      desc: 'Liquidación del Impuesto de Sociedades, ajustes fiscales y formulación de estados financieros.',
      icon: FileText,
      color: 'bg-indigo-900',
      textColor: 'text-indigo-900',
      bgColor: 'bg-indigo-50',
      questions: 12,
      minScore: 6
    },
    {
      id: 'ua11-quiz',
      ua: 'UA 11',
      title: 'Constitución',
      desc: 'Capital social, fondo social, empresarios individuales y gastos de constitución.',
      icon: Building2,
      color: 'bg-indigo-800',
      textColor: 'text-indigo-800',
      bgColor: 'bg-indigo-50',
      questions: 12,
      minScore: 6
    },
    {
      id: 'ua12-quiz',
      ua: 'UA 12',
      title: 'Reparto de Beneficios',
      desc: 'Resultado del ejercicio, reserva legal, dividendos y plazos de aprobación.',
      icon: PieChart,
      color: 'bg-indigo-800',
      textColor: 'text-indigo-800',
      bgColor: 'bg-indigo-50',
      questions: 12,
      minScore: 6
    },
    {
      id: 'ua13-quiz',
      ua: 'UA 13',
      title: 'Financiación',
      desc: 'Fuentes de financiación propias, ajenas, autofinanciación y subvenciones.',
      icon: Coins,
      color: 'bg-indigo-800',
      textColor: 'text-indigo-800',
      bgColor: 'bg-indigo-50',
      questions: 12,
      minScore: 6
    },
    {
      id: 'ua14-quiz',
      ua: 'UA 14',
      title: 'Ampliaciones',
      desc: 'Emisiones a la par, con prima, acciones liberadas y derechos de suscripción.',
      icon: UserPlus,
      color: 'bg-indigo-800',
      textColor: 'text-indigo-800',
      bgColor: 'bg-indigo-50',
      questions: 12,
      minScore: 6
    },
    {
      id: 'ua15-quiz',
      ua: 'UA 15',
      title: 'Préstamos y Pólizas',
      desc: 'Diferencias entre préstamos y pólizas, scoring bancario, amortización y contabilidad de deudas.',
      icon: Landmark,
      color: 'bg-indigo-800',
      textColor: 'text-indigo-800',
      bgColor: 'bg-indigo-50',
      questions: 12,
      minScore: 6
    },
    {
      id: 'ua16-quiz',
      ua: 'UA 16',
      title: 'Leasing Financiero',
      desc: 'Concepto de arrendamiento financiero, características principales, ventajas fiscales y registro contable.',
      icon: Calculator,
      color: 'bg-slate-700',
      textColor: 'text-slate-700',
      bgColor: 'bg-slate-50',
      questions: 12,
      minScore: 6
    },
    {
      id: 'ua17-quiz',
      ua: 'UA 17',
      title: 'El Inmovilizado',
      desc: 'Clasificación del inmovilizado, valoración inicial, amortización y baja de activos.',
      icon: Layers,
      color: 'bg-indigo-600',
      textColor: 'text-indigo-600',
      bgColor: 'bg-indigo-50',
      questions: 12,
      minScore: 6
    },
    {
      id: 'ua18-quiz',
      ua: 'UA 18',
      title: 'Subvenciones y Donaciones',
      desc: 'Tratamiento contable de subvenciones reintegrables y no reintegrables, de capital y explotación.',
      icon: Gift,
      color: 'bg-rose-600',
      textColor: 'text-rose-600',
      bgColor: 'bg-rose-50',
      questions: 12,
      minScore: 6
    },
    {
      id: 'ua19-quiz',
      ua: 'UA 19',
      title: 'Activos mantenidos para la venta',
      desc: 'Requisitos de reclasificación, valoración por el menor valor y cese de amortización.',
      icon: ArrowRightLeft,
      color: 'bg-indigo-600',
      textColor: 'text-indigo-600',
      bgColor: 'bg-indigo-50',
      questions: 12,
      minScore: 6
    },
    {
      id: 'ua20-quiz',
      ua: 'UA 20',
      title: 'Inversiones financieras',
      desc: 'Renta fija y variable, categorías contables (negociar, coste amortizado) y valoración.',
      icon: TrendingUp,
      color: 'bg-emerald-600',
      textColor: 'text-emerald-600',
      bgColor: 'bg-emerald-50',
      questions: 12,
      minScore: 6
    },
    {
      id: 'ua21-quiz',
      ua: 'UA 21',
      title: 'Créditos concedidos',
      desc: 'Naturaleza de activo, devengo de intereses (762) y cobro del capital prestado.',
      icon: Handshake,
      color: 'bg-indigo-600',
      textColor: 'text-indigo-600',
      bgColor: 'bg-indigo-50',
      questions: 12,
      minScore: 6
    },
    {
      id: 'ua22-quiz',
      ua: 'UA 22',
      title: 'Moneda extranjera y Periodificación',
      desc: 'Riesgo de cambio (668/768), valoración de partidas y principio de devengo.',
      icon: Globe,
      color: 'bg-indigo-600',
      textColor: 'text-indigo-600',
      bgColor: 'bg-indigo-50',
      questions: 12,
      minScore: 6
    },
    {
      id: 'ua23-quiz',
      ua: 'UA 23',
      title: 'Cuentas Anuales',
      desc: 'Documentos, plazos de formulación/aprobación y requisitos para modelos abreviados.',
      icon: ClipboardList,
      color: 'bg-indigo-600',
      textColor: 'text-indigo-600',
      bgColor: 'bg-indigo-50',
      questions: 12,
      minScore: 6
    },
    {
      id: 'ua24-quiz',
      ua: 'UA 24',
      title: 'Gastos e Ingresos en PN',
      desc: 'Cuentas de los grupos 8 y 9, regularización y Estado de Cambios en el Patrimonio Neto (ECPN).',
      icon: Layers,
      color: 'bg-indigo-600',
      textColor: 'text-indigo-600',
      bgColor: 'bg-indigo-50',
      questions: 12,
      minScore: 6
    }
  ];

  // Logic to find the next recommended quiz
  let foundRecommended = false;
  const quizStatuses = quizzes.map((quiz, index) => {
    const isCompleted = completedQuizzes.includes(quiz.id);
    const score = quizScores[quiz.id];
    
    // If it's upcoming, it's upcoming
    if (quiz.isUpcoming) return { status: 'upcoming' as const };

    if (isCompleted) {
      return { status: 'completed' as const, score };
    }

    // First one not completed is the recommended one
    if (!foundRecommended) {
      foundRecommended = true;
      return { status: 'recommended' as const };
    }

    // All others are locked
    return { status: 'locked' as const };
  });

  return (
    <div className="max-w-6xl mx-auto space-y-8 pb-20">
      <PageBanner 
        title="Centro de Evaluación" 
        subtitle="Tu progreso en cuestionarios para validar el aprendizaje UA por UA." 
        icon={GraduationCap} 
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {quizzes.map((quiz, index) => {
          const { status, score } = quizStatuses[index];
          const isRecommended = status === 'recommended';
          const isLocked = status === 'locked' || status === 'upcoming';
          const isCompleted = status === 'completed';

          return (
            <motion.div
              key={quiz.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              whileHover={!isLocked ? { y: -5 } : {}}
              onClick={() => !isLocked && onSelectQuiz(quiz.id)}
              className={`group flex flex-col items-start p-6 rounded-2xl border-2 transition-all relative overflow-hidden ${
                isRecommended 
                  ? 'bg-white border-indigo-600 shadow-xl shadow-indigo-100 ring-4 ring-indigo-50 cursor-pointer' 
                  : isLocked
                  ? 'bg-slate-50/50 border-slate-100 opacity-70 cursor-not-allowed'
                  : 'bg-white border-slate-100 shadow-sm hover:shadow-md hover:border-indigo-200 cursor-pointer'
              }`}
            >
              {/* Recommended Badge */}
              {isRecommended && (
                <div className="absolute top-0 right-0 bg-indigo-600 text-white px-4 py-1 rounded-bl-2xl text-[9px] font-black uppercase tracking-widest z-20">
                  Recomendado
                </div>
              )}

              {/* Icon & UA */}
              <div className="flex items-center justify-between w-full mb-5 z-10">
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-500 shadow-sm ${
                  isRecommended ? 'bg-indigo-600 text-white scale-110 shadow-indigo-200' : `${quiz.bgColor} ${quiz.textColor}`
                }`}>
                  {isRecommended ? <Brain size={24} /> : status === 'upcoming' ? <Lock size={22} className="text-slate-300" /> : <quiz.icon size={22} />}
                </div>
                <div className={`text-[10px] font-black px-3 py-1 rounded-xl uppercase tracking-widest border transition-colors ${
                  isRecommended ? 'bg-indigo-50 text-indigo-700 border-indigo-100' : isCompleted ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : 'bg-slate-50 text-slate-400 border-slate-100'
                }`}>
                  {quiz.ua}
                </div>
              </div>

              {/* Main Content */}
              <div className="flex-1 w-full z-10">
                <h3 className={`text-lg font-black tracking-tight mb-2 transition-colors ${
                  isRecommended ? 'text-indigo-900 font-black' : isLocked ? 'text-slate-400' : 'text-slate-900 group-hover:text-indigo-600'
                }`}>
                  {quiz.title}
                </h3>
                <p className={`text-[12px] font-medium leading-relaxed mb-6 line-clamp-2 ${
                  isLocked ? 'text-slate-300' : 'text-slate-500'
                }`}>
                  {quiz.desc}
                </p>
              </div>

              {/* Status footer */}
              <div className={`w-full pt-5 border-t z-10 flex items-center justify-between ${
                isRecommended ? 'border-indigo-50' : 'border-slate-50'
              }`}>
                <div className="flex items-center gap-4">
                  <div className={`flex items-center gap-1.5 text-[9px] font-black uppercase tracking-[0.1em] ${isLocked ? 'text-slate-300' : 'text-slate-400'}`}>
                    <Clock size={12} />
                    {quiz.questions * 1}m
                  </div>
                  <div className={`flex items-center gap-1.5 text-[9px] font-black uppercase tracking-[0.1em] ${isLocked ? 'text-slate-300' : 'text-slate-400'}`}>
                    <CheckCircle2 size={12} />
                    {quiz.questions} q
                  </div>
                </div>

                {isCompleted ? (
                   <div className="flex items-center gap-1.5 bg-emerald-50 text-emerald-600 px-3 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest border border-emerald-100">
                      <CheckCircle2 size={14} /> {score}/{quiz.questions}
                   </div>
                ) : isRecommended ? (
                  <div className="w-8 h-8 rounded-full bg-indigo-600 text-white flex items-center justify-center shadow-lg shadow-indigo-100 animate-pulse">
                    <ChevronRight size={18} />
                  </div>
                ) : isLocked ? (
                  <div className="flex items-center gap-1 text-[9px] font-black text-slate-300 uppercase tracking-widest">
                    {status === 'upcoming' ? 'Próximamente' : 'Bloqueado'}
                  </div>
                ) : (
                  <div className="w-8 h-8 rounded-full bg-slate-50 text-slate-400 flex items-center justify-center group-hover:bg-indigo-600 group-hover:text-white transition-all">
                    <ChevronRight size={18} />
                  </div>
                )}
              </div>

              {/* Status Header Overlay for Completed */}
              {isCompleted && (
                <div className="absolute top-0 left-0 w-1 h-full bg-emerald-500 z-30" />
              )}

              {/* Background gradient on hover */}
              {!isLocked && (
                <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity bg-gradient-to-br ${isRecommended ? 'from-indigo-50/10 via-white to-white' : 'from-white via-white to-indigo-50/30'} pointer-events-none`} />
              )}
            </motion.div>
          );
        })}
      </div>

      {/* Quick Summary Bar */}
      <div className="bg-gradient-to-br from-indigo-800 to-indigo-950 p-6 rounded-2xl text-white flex flex-col md:flex-row items-center justify-between gap-8 shadow-2xl shadow-indigo-900/10 border border-white/10 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-white/5 to-transparent pointer-events-none" />
        <div className="flex items-center gap-6 relative z-10">
          <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center backdrop-blur-md border border-white/10">
            <Trophy size={32} className="text-amber-400" />
          </div>
          <div>
            <h3 className="text-xl font-black tracking-tight mb-1">Tu Nivel Contable</h3>
            <p className="text-indigo-100/70 text-xs font-medium">Continúa completando cuestionarios para desbloquear nuevos temas.</p>
          </div>
        </div>
        <div className="flex items-center gap-12 shrink-0 relative z-10">
          <div className="text-center">
            <p className="text-[10px] font-bold text-indigo-300 uppercase tracking-widest mb-2">Completados</p>
            <p className="text-3xl font-black">{completedQuizzes.length} <span className="text-sm opacity-50">/ {quizzes.filter(q => !q.isUpcoming).length}</span></p>
          </div>
          <div className="h-10 w-px bg-white/10" />
          <div className="text-center pr-4">
            <p className="text-[10px] font-bold text-indigo-300 uppercase tracking-widest mb-2">Próxima UA</p>
            <p className="text-xl font-black text-white">{quizzes.find((q, index) => quizStatuses[index].status === 'recommended')?.ua || '---'}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

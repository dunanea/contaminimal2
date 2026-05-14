import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  CheckCircle2, 
  RotateCcw, 
  ChevronRight, 
  Calculator,
  PenTool,
  Trophy,
  Info,
  CreditCard,
  Plus,
  ArrowRight,
  TrendingUp,
  Brain,
  Users,
  AlertCircle
} from 'lucide-react';
import PageBanner from './PageBanner';
import { PGC_ACCOUNTS } from '../constants/pgc';
import AnalysisAndNormative from './AnalysisAndNormative';
import { Account } from '../types';

type Block = 1 | 2 | 3 | 4;

interface ReviewUA9Props {
  accounts: Account[];
  onAddManualAccount?: (acc: Account) => void;
  onComplete?: () => void;
}

export default function ReviewUA9({ accounts, onAddManualAccount, onComplete }: ReviewUA9Props) {
  const [activeBlock, setActiveBlock] = useState<Block>(1);
  const [completedBlocks, setCompletedBlocks] = useState<Record<Block, boolean>>(() => {
    const saved = localStorage.getItem('contabilidad_ua9_blocks');
    return saved ? JSON.parse(saved) : { 1: false, 2: false, 3: false, 4: false };
  });

  React.useEffect(() => {
    localStorage.setItem('contabilidad_ua9_blocks', JSON.stringify(completedBlocks));
  }, [completedBlocks]);

  const allBlocksDone = Object.values(completedBlocks).every(v => v === true);

  const [showSolution, setShowSolution] = useState(false);
  const [selectedOptions, setSelectedOptions] = useState<Record<string, number>>({});

  const handleOptionSelect = (questionId: string, optionIndex: number) => {
    if (showSolution) return;
    setSelectedOptions(prev => ({ ...prev, [questionId]: optionIndex }));
  };

  const exercises = [
    {
      id: 1,
      level: 'Básico',
      title: 'Ejercicio 1: Clasificación de Derechos',
      desc: 'Clasifica correctamente los siguientes hechos económicos según el PGC.',
      objective: 'Identificar la cuenta contable correcta para evitar errores de registro.',
      accounts: ['430', '440', '436'],
      questions: [
        {
          id: 'q1_1',
          label: '1. Venta de mercancías (actividad principal):',
          options: [
            { text: 'Clientes', isCorrect: true, justification: 'Correcto. Esta cuenta registra las deudas con compradores de mercaderías y demás bienes o servicios que constituyen la actividad principal.' },
            { text: 'Deudores', isCorrect: false, justification: 'Incorrecto. Esta cuenta se reserva para deudas de compradores de servicios que NO son la actividad principal.' },
            { text: 'Bancos', isCorrect: false, justification: 'Incoherente. El enunciado implica un derecho de cobro (crédito), no una entrada inmediata de efectivo.' }
          ]
        },
        {
          id: 'q1_2',
          label: '2. Venta de una furgoneta usada por parte de una tienda de ropa:',
          options: [
            { text: 'Clientes', isCorrect: false, justification: 'Incorrecto. La venta de inmovilizado no es la actividad principal de una tienda de ropa.' },
            { text: 'Deudores', isCorrect: true, justification: 'Correcto. Se utiliza para créditos con compradores de inmovilizado o servicios ajenos a la actividad habitual.' },
            { text: 'Elementos de transporte', isCorrect: false, justification: 'Incoherente. Esta es una cuenta de Activo No Corriente que representa el bien, no el derecho de cobro sobre el comprador.' }
          ]
        },
        {
          id: 'q1_3',
          label: '3. Un cliente habitual tiene dificultades financieras y dudamos del cobro:',
          options: [
            { text: 'Clientes', isCorrect: false, justification: 'Insuficiente. Debemos reclasificar la cuenta para reflejar el riesgo real de impago.' },
            { text: 'Clientes de dudoso cobro', isCorrect: true, justification: 'Correcto. Refleja la reclasificación reglamentaria cuando la solvencia del cliente es cuestionable.' },
            { text: 'Pérdidas de créditos incobrables', isCorrect: false, justification: 'Prematuro. Solo se usa cuando la pérdida ya es definitiva e irreversible.' }
          ]
        }
      ],
      solution: {
        calculation: 'La clave es diferenciar entre ACTIVIDAD PRINCIPAL y ACTIVIDAD NO HABITUAL.',
        entry: [
          { code: '430', name: 'Clientes' },
          { code: '440', name: 'Deudores' },
          { code: '436', name: 'Clientes dudoso cobro' }
        ]
      },
      isClassification: true
    },
    {
      id: 2,
      level: 'Nivel Examen',
      title: 'Ejercicio 2: Asiento de Venta a Crédito',
      desc: 'Venta de mercaderías por 2.000 € a crédito.',
      objective: 'Registrar correctamente el nacimiento del derecho de cobro.',
      accounts: ['430', '700'],
      questions: [
        {
          id: 'q2_1',
          label: '¿Qué cuenta nace en el DEBE para reflejar el derecho?',
          options: [
            { text: 'Clientes', isCorrect: true, justification: 'Correcto. Refleja el aumento de un activo (derecho de cobro) por la venta principal.' },
            { text: 'Bancos', isCorrect: false, justification: 'Error de flujo. El enunciado especifica "A CRÉDITO", por lo que no hay entrada de dinero aún.' },
            { text: 'Ventas', isCorrect: false, justification: 'Error de posición. Las ventas son ingresos (Haber), no activos (Debe).' }
          ]
        }
      ],
      solution: {
        calculation: 'Venta a crédito = Nace derecho de cobro (Activo) contra Ingreso.',
        entry: [
          { code: '430', name: 'Clientes', debit: 2000, credit: 0 },
          { code: '700', name: 'Ventas de mercaderías', debit: 0, credit: 2000 }
        ]
      }
    },
    {
      id: 3,
      level: 'Nivel Examen',
      title: 'Ejercicio 3: Anticipo de Sueldo',
      desc: 'Se entregan 500 € a un empleado a cuenta de su sueldo en efectivo.',
      objective: 'Registrar el derecho de cobro sobre la nómina futura.',
      accounts: ['460', '570'],
      questions: [
        {
          id: 'q3_1',
          label: 'Selecciona la cuenta deudora (DEBE):',
          options: [
            { text: 'Anticipos de remuneraciones', isCorrect: true, justification: 'Correcto. Es un activo que representa el derecho a descontar este importe de la nómina futura.' },
            { text: 'Sueldos y salarios', isCorrect: false, justification: 'Incorrecto. Esto registraría el gasto total del mes, pero el anticipo es un movimiento de tesorería previo.' },
            { text: 'Remun. pendientes de pago', isCorrect: false, justification: 'Incoherente. Esta es una cuenta de pasivo para deudas con empleados, justo lo contrario a un anticipo.' }
          ]
        }
      ],
      solution: {
        calculation: 'Entrega de efectivo que genera un derecho de cobro compensable en nómina.',
        entry: [
          { code: '460', name: 'Anticipos de remuneraciones', debit: 500, credit: 0 },
          { code: '570', name: 'Caja, euros', debit: 0, credit: 500 }
        ]
      }
    },
    {
      id: 4,
      level: 'Maestría',
      title: 'Ejercicio 4: Caso Mixto Comercial',
      desc: 'Vendemos: Mercaderías (3.000 €) y una Estantería usada (500 €), ambos a crédito.',
      objective: 'Separar derechos comerciales de derechos por enajenación de activos.',
      accounts: ['430', '700', '440', '771'],
      questions: [
        {
          id: 'q4_1',
          label: '¿Cómo registramos los 500 € de la estantería?',
          options: [
            { text: 'Clientes', isCorrect: false, justification: 'Error de clasificación. La estantería es inmovilizado, no mercadería.' },
            { text: 'Deudores', isCorrect: true, justification: 'Correcto. Representa créditos por venta de inmovilizado (actividad no habitual).' },
            { text: 'Ventas', isCorrect: false, justification: 'Error contable. No se "vende" inmovilizado como mercancía, se registra la baja y el posible beneficio/pérdida.' }
          ]
        }
      ],
      solution: {
        calculation: 'Mercaderías = Actividad Principal | Estantería = Actividad No Habitual.',
        entry: [
          { code: '430', name: 'Clientes', debit: 3000, credit: 0 },
          { code: '700', name: 'Ventas de mercaderías', debit: 0, credit: 3000 },
          { code: '440', name: 'Deudores', debit: 500, credit: 0 },
          { code: '771', name: 'Bficios. proced. del inmov. material', debit: 0, credit: 500 }
        ]
      }
    }
  ];

  const currentExercise = exercises[activeBlock - 1];

  const handleNext = () => {
    setCompletedBlocks(prev => ({ ...prev, [activeBlock]: true }));
    setShowSolution(false);
    setSelectedOptions({});
    if (activeBlock < 4) {
      setActiveBlock((activeBlock + 1) as Block);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      onComplete?.();
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8 pb-20">
      <PageBanner 
        title="Práctica UA9: Créditos y Derechos" 
        subtitle="Diferencias clave entre clientes, deudores y el registro de la insolvencia comercial." 
        icon={CreditCard} 
      />

      {allBlocksDone && (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-emerald-600 text-white p-8 rounded-3xl shadow-xl shadow-emerald-100 flex flex-col md:flex-row items-center justify-between gap-6"
        >
          <div className="flex items-center gap-4 text-center md:text-left">
            <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center shrink-0">
              <Trophy size={32} className="text-white" />
            </div>
            <div>
              <h3 className="text-2xl font-black tracking-tight">¡Módulo Comercial Completado!</h3>
              <p className="text-emerald-50 font-bold opacity-80 uppercase text-[10px] tracking-widest mt-1">Has demostrado maestría en la gestión de derechos de cobro</p>
            </div>
          </div>
          <button 
            onClick={() => onComplete && onComplete()}
            className="px-8 py-4 bg-white text-emerald-600 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-emerald-50 transition-all shadow-lg active:scale-95"
          >
            Confirmar y Finalizar UA
          </button>
        </motion.div>
      )}

      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm overflow-hidden text-center">
        <h3 className="text-[9px] font-black uppercase tracking-widest text-slate-400 mb-4 text-center">Circuito de Créditos Comerciales</h3>
        <div className="flex bg-slate-50 p-1.5 rounded-xl border border-slate-100 overflow-x-auto justify-center scrollbar-hide">
          {( [1, 2, 3, 4] as Block[]).map((b) => (
            <button
              key={b}
              onClick={() => { setActiveBlock(b); setShowSolution(false); setSelectedOptions({}); }}
              className={`px-6 py-2.5 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all flex items-center gap-2 whitespace-nowrap ${
                activeBlock === b 
                  ? 'bg-white text-indigo-600 shadow-md ring-1 ring-slate-200/50' 
                  : 'text-slate-400 hover:text-slate-600 hover:bg-slate-100/50'
              }`}
            >
              {completedBlocks[b] && <CheckCircle2 size={12} className="text-emerald-500" />}
              Ejercicio {b}
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={activeBlock}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="bg-white rounded-2xl border border-slate-200 shadow-2xl shadow-indigo-100/20 overflow-hidden"
        >
          <div className="p-8 space-y-8">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-slate-100 pb-6">
              <div>
                <h2 className="text-2xl font-black text-slate-900 tracking-tight">{currentExercise.title}</h2>
                <div className="flex items-center gap-2 mt-1">
                  <span className={`px-2 py-0.5 ${currentExercise.level === 'Maestría' ? 'bg-amber-50 text-amber-600 border-amber-100' : 'bg-indigo-50 text-indigo-600 border-indigo-100'} text-[8px] font-black uppercase tracking-widest rounded-md border`}>
                    {currentExercise.level}
                  </span>
                  <span className="text-[10px] font-bold text-slate-400">UA9: Créditos Comerciales</span>
                </div>
              </div>
              <div className={`w-12 h-12 ${currentExercise.level === 'Maestría' ? 'bg-amber-50 text-amber-600' : 'bg-indigo-50 text-indigo-600'} rounded-xl flex items-center justify-center`}>
                <CreditCard size={24} />
              </div>
            </div>

            <div className="grid lg:grid-cols-2 gap-10">
              <div className="space-y-6">
                <div className="bg-slate-50 border border-indigo-100 rounded-xl p-4 border-dashed">
                  <h4 className="text-[10px] font-bold text-indigo-600 uppercase tracking-widest mb-3 flex items-center gap-1.5">
                    <Calculator size={12} />
                    Cuentas disponibles para este ejercicio
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {currentExercise.accounts?.map(code => {
                      const acc = accounts.find(a => a.code === code) || PGC_ACCOUNTS.find(a => a.code === code);
                      return acc ? (
                        <div key={code} className="px-3 py-1.5 bg-white border border-indigo-100 rounded-lg text-[10px] font-bold text-slate-700 shadow-sm">
                          <span className="text-indigo-600 mr-2">({code})</span>
                          {acc.name}
                        </div>
                      ) : null;
                    })}
                  </div>
                </div>

                <div className="p-6 bg-slate-50 border border-slate-100 rounded-2xl relative overflow-hidden group">
                  <div className="absolute top-0 left-0 w-1 h-full bg-indigo-600 opacity-20" />
                  <h4 className="text-xs font-black text-indigo-600 uppercase tracking-widest mb-3 flex items-center gap-2">
                    <Info size={14} /> Enunciado
                  </h4>
                  <p className="text-lg font-bold text-slate-800 leading-tight italic">
                    "{currentExercise.desc}"
                  </p>
                </div>

                <div className="p-6 bg-emerald-50/30 border border-emerald-100 rounded-2xl">
                  <h4 className="text-xs font-black text-emerald-600 uppercase tracking-widest mb-3 flex items-center gap-2">
                    <PenTool size={14} /> Objetivo
                  </h4>
                  <p className="text-sm font-bold text-slate-700 leading-relaxed">
                    {currentExercise.objective}
                  </p>
                </div>

                <div className="p-6 bg-white border border-slate-200 rounded-2xl space-y-6">
                  <h4 className="text-xs font-black text-slate-900 uppercase tracking-widest flex items-center gap-2">
                    <Brain size={14} className="text-indigo-600" /> Analiza y Responde:
                  </h4>
                  
                  <div className="space-y-8">
                    {currentExercise.questions.map((q) => (
                      <div key={q.id} className="space-y-4">
                        <p className="text-xs font-bold text-slate-600 pb-1 border-b border-slate-50">{q.label}</p>
                        <div className="grid gap-3">
                          {q.options.map((opt, idx) => {
                            const isSelected = selectedOptions[q.id] === idx;
                            const showResult = isSelected || showSolution;
                            
                            return (
                              <button
                                key={idx}
                                onClick={() => handleOptionSelect(q.id, idx)}
                                disabled={showSolution}
                                className={`w-full text-left p-4 rounded-xl border-2 transition-all group ${
                                  isSelected
                                    ? opt.isCorrect 
                                      ? 'bg-emerald-50 border-emerald-500 shadow-emerald-100 shadow-inner'
                                      : 'bg-rose-50 border-rose-500 shadow-rose-100 shadow-inner'
                                    : 'bg-slate-50 border-slate-100 hover:border-indigo-300 hover:bg-white'
                                }`}
                              >
                                <div className="flex items-center justify-between">
                                  <span className={`text-[11px] font-bold ${isSelected ? (opt.isCorrect ? 'text-emerald-700' : 'text-rose-700') : 'text-slate-700'}`}>
                                    {opt.text}
                                  </span>
                                  {isSelected && (
                                    opt.isCorrect ? <CheckCircle2 size={16} className="text-emerald-500" /> : <AlertCircle size={16} className="text-rose-500" />
                                  )}
                                </div>
                                {isSelected && (
                                  <motion.div 
                                    initial={{ opacity: 0, height: 0 }}
                                    animate={{ opacity: 1, height: 'auto' }}
                                    className="mt-3 pt-3 border-t border-current/10"
                                  >
                                    <p className={`text-[10px] font-medium leading-relaxed ${opt.isCorrect ? 'text-emerald-600' : 'text-rose-600'}`}>
                                      {opt.justification}
                                    </p>
                                  </motion.div>
                                )}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </div>

                  {!showSolution ? (
                    <div className="flex gap-4">
                      <button 
                        onClick={() => setShowSolution(true)}
                        className="flex-1 py-4 rounded-xl font-black uppercase tracking-widest text-[10px] transition-all flex items-center justify-center gap-3 bg-indigo-600 text-white hover:bg-indigo-700 shadow-xl shadow-indigo-100"
                      >
                        Ver Solución Directamente <ChevronRight size={14} />
                      </button>
                    </div>
                  ) : (
                    <div className="pt-6 border-t border-slate-100 animate-in fade-in slide-in-from-top-2 duration-500">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="w-8 h-8 bg-emerald-100 text-emerald-600 rounded-lg flex items-center justify-center">
                          <Trophy size={16} />
                        </div>
                        <h4 className="text-xs font-black text-emerald-900 uppercase tracking-widest">Resumen Técnico</h4>
                      </div>
                      
                      <div className="bg-emerald-50/50 p-4 rounded-xl border border-emerald-100 mb-6">
                        <p className="text-[11px] font-bold text-emerald-800 leading-relaxed italic">
                          "{currentExercise.solution.calculation}"
                        </p>
                      </div>

                      <div className="space-y-2">
                         <p className="text-[9px] font-black text-emerald-600 uppercase tracking-widest ml-1 mb-2">
                           Asiento Final / Cuentas:
                         </p>
                         {currentExercise.solution.entry.map((line: any, idx: number) => (
                           <div key={idx} className="flex items-center justify-between p-3 bg-white rounded-xl border border-emerald-100 shadow-sm text-[10px]">
                             <div className="flex items-center gap-3">
                               <span className="font-black text-indigo-600 w-8">{line.code}</span>
                               <span className="font-bold text-slate-700">{line.name}</span>
                             </div>
                             {!currentExercise.isClassification && (
                               <div className="flex gap-4">
                                 <div className="w-16 text-right font-mono font-bold text-slate-900">{line.debit > 0 ? `${line.debit} €` : '-'}</div>
                                 <div className="w-16 text-right font-mono font-bold text-slate-900">{line.credit > 0 ? `${line.credit} €` : '-'}</div>
                               </div>
                             )}
                           </div>
                         ))}
                      </div>

                      <button 
                        onClick={handleNext}
                        className="w-full mt-8 py-4 bg-slate-900 text-white rounded-xl font-black uppercase tracking-widest text-[10px] hover:bg-emerald-600 transition-all flex items-center justify-center gap-2"
                      >
                        {activeBlock === 4 ? 'Finalizar Práctica' : 'Siguiente Paso'} <ArrowRight size={14} />
                      </button>
                    </div>
                  )}
                </div>
              </div>


              <div className="hidden lg:block space-y-6">
                <div className="bg-slate-900 rounded-3xl p-8 text-white relative overflow-hidden shadow-2xl">
                  <div className="absolute top-0 right-0 w-48 h-48 bg-indigo-600/10 rounded-full blur-3xl -mr-24 -mt-24" />
                  <div className="relative z-10 space-y-6">
                    <div className="flex items-center gap-3">
                      <Users className="text-indigo-400" size={24} />
                      <h3 className="font-black text-sm uppercase tracking-widest">Glosario de Derechos</h3>
                    </div>
                    <ul className="space-y-4">
                      {[
                        'Clientes: Compradores de la actividad comercial habitual.',
                        'Deudores: Compradores de servicios u otros ajenos a la actividad principal.',
                        'Anticipos: Entregas a cuenta de nóminas futuras a empleados.',
                        'Dudoso Cobro: Cuando el cliente presenta riesgos de impago.'
                      ].map((tip, i) => (
                        <li key={i} className="flex items-start gap-3">
                          <CheckCircle2 size={14} className="text-emerald-400 shrink-0 mt-0.5" />
                          <p className="text-[11px] font-medium text-slate-300 leading-relaxed">{tip}</p>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="p-6 bg-indigo-50 border border-indigo-100 rounded-3xl text-center">
                   <TrendingUp className="mx-auto text-indigo-600 mb-2" size={24} />
                   <p className="text-[10px] font-black text-slate-800 uppercase tracking-widest mb-1">Dato Clave</p>
                   <p className="text-[11px] font-bold text-indigo-600 leading-tight">
                     Los derechos de cobro son activos y siempre nacen por el DEBE cuando se genera el derecho.
                   </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {Object.values(completedBlocks).every(v => v === true) && (
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-gradient-to-br from-indigo-800 to-indigo-950 rounded-2xl p-10 text-center text-white shadow-2xl"
        >
          <Trophy size={64} className="mx-auto mb-6 text-indigo-300" />
          <h3 className="text-3xl font-black tracking-tight mb-2 uppercase">¡Experto en Créditos UA9!</h3>
          <p className="text-indigo-200 font-medium mb-8 max-w-md mx-auto">Has dominado la clasificación y el registro de los principales derechos de cobro de la empresa.</p>
          
          <div className="max-w-xl mx-auto text-left mb-10 text-slate-900">
            <AnalysisAndNormative uaId="UA9" />
          </div>

          <div className="flex justify-center gap-4">
             <button 
               onClick={() => {
                 setActiveBlock(1);
                 setCompletedBlocks({ 1: false, 2: false, 3: false, 4: false });
                 setShowSolution(false);
               }}
               className="px-10 py-4 bg-white text-indigo-900 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-slate-100 transition-all flex items-center gap-2"
             >
               <RotateCcw size={16} /> Reiniciar
             </button>
             <button 
               className="px-10 py-4 bg-indigo-600 text-white rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-indigo-500 transition-all flex items-center gap-2 shadow-lg shadow-black/20"
             >
               <Brain size={16} /> Test UA9
             </button>
          </div>
        </motion.div>
      )}
    </div>
  );
}

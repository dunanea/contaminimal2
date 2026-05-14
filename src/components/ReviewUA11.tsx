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
  Building2,
  Gem,
  Plus,
  ArrowRight,
  TrendingUp,
  Brain,
  AlertCircle,
  FileCheck
} from 'lucide-react';
import PageBanner from './PageBanner';
import { PGC_ACCOUNTS } from '../constants/pgc';
import AnalysisAndNormative from './AnalysisAndNormative';

type Block = 1 | 2 | 3 | 4;

interface ReviewUA11Props {
  onComplete?: () => void;
}

export default function ReviewUA11({ onComplete }: ReviewUA11Props) {
  const [activeBlock, setActiveBlock] = useState<Block>(1);
  const [completedBlocks, setCompletedBlocks] = useState<Record<Block, boolean>>(() => {
    const saved = localStorage.getItem('contabilidad_ua11_blocks');
    return saved ? JSON.parse(saved) : { 1: false, 2: false, 3: false, 4: false };
  });

  React.useEffect(() => {
    localStorage.setItem('contabilidad_ua11_blocks', JSON.stringify(completedBlocks));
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
      level: 'Nivel Examen',
      title: 'Ejercicio 1: Constitución con Aportación Monetaria',
      desc: 'Se constituye una S.A. con un capital de 100.000 € (10.000 acciones de 10 € nominales). Los socios suscriben el 100% y desembolsan el mínimo legal del 25% en el momento de la escritura.',
      objective: 'Registrar la emisión, suscripción y desembolso inicial.',
      accounts: ['190', '194', '572', '100', '103'],
      questions: [
        {
          id: 'q11_1_1',
          label: '¿Qué cuenta recoge el capital suscrito pero aún no registrado en el Registro Mercantil?',
          options: [
            { text: '(100) Capital Social', isCorrect: false, justification: 'Incoherente. El capital solo se lleva a la (100) tras la inscripción en el registro.' },
            { text: '(194) Capital emitido pendiente de inscripción', isCorrect: true, justification: 'Correcto. Refleja el compromiso suscrito antes de la formalización jurídica.' },
            { text: '(572) Bancos', isCorrect: false, justification: 'Incorrecto. Bancos recoge el dinero, no el concepto de capital suscrito.' }
          ]
        },
        {
          id: 'q11_1_2',
          label: '¿Cuál es el importe de los dividendos pasivos (capital no desembolsado)?',
          options: [
            { text: '25.000 €', isCorrect: false, justification: 'Incorrecto. Ese es el importe desembolsado (25%).' },
            { text: '75.000 €', isCorrect: true, justification: 'Correcto. 100.000 (total) - 25.000 (pagado) = 75.000 pendiente.' }
          ]
        }
      ],
      solution: {
        calculation: 'Capital = 100.000 € | Desembolso (25%) = 25.000 € | Pendiente (75%) = 75.000 €',
        entry: [
          { code: '572', name: 'Bancos e inst de crédito', debit: 25000, credit: 0 },
          { code: '103', name: 'Socios por desembolsos no exigidos', debit: 75000, credit: 0 },
          { code: '100', name: 'Capital Social (Tras inscripción)', debit: 0, credit: 100000 }
        ]
      }
    },
    {
      id: 2,
      level: 'Avanzado',
      title: 'Ejercicio 2: Gastos de Constitución',
      desc: 'La empresa paga por banco 3.000 € en concepto de notaría y registro por la escritura de constitución.',
      objective: 'Registrar correctamente los gastos de constitución según el PGC 2008.',
      accounts: ['113', '572', '472'],
      questions: [
        {
          id: 'q11_2_1',
          label: '¿Cuál es el tratamiento contable de los gastos de constitución?',
          options: [
            { text: 'Se activan como inmovilizado intangible', isCorrect: false, justification: 'Incorrecto. Según el PGC 2008, no pueden activarse como activos.' },
            { text: 'Se cargan directamente a reservas (Patrimonio Neto)', isCorrect: true, justification: 'Correcto. Se llevan a la cuenta (113) Reservas Voluntarias netos de impuestos.' },
            { text: 'Se consideran gastos de explotación del año', isCorrect: false, justification: 'Incorrecto. Son gastos de constitución, no de primer establecimiento.' }
          ]
        }
      ],
      solution: {
        calculation: 'Importe Notaría: 3.000 €',
        entry: [
          { code: '113', name: 'Reservas voluntarias', debit: 3000, credit: 0 },
          { code: '572', name: 'Bancos e inst de crédito', debit: 0, credit: 3000 }
        ]
      }
    }
  ];

  const currentExercise = exercises[activeBlock - 1] || exercises[0];

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <PageBanner 
        title="Casos Prácticos: Constitución" 
        subtitle="Domina el registro contable del capital, las aportaciones y los gastos de formalización mercantil." 
        icon={Building2}
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Sidebar Navigation */}
        <div className="lg:col-span-3 space-y-4">
          <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm">
            <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4 px-2">Bloques de Aplicación</h3>
            <div className="space-y-2">
              {[1, 2, 3, 4].map((block) => (
                <button
                  key={block}
                  onClick={() => {
                    setActiveBlock(block as Block);
                    setShowSolution(false);
                    setSelectedOptions({});
                  }}
                  className={`w-full flex items-center justify-between p-3 rounded-xl border transition-all ${
                    activeBlock === block
                      ? 'bg-indigo-600 border-indigo-600 text-white shadow-lg shadow-indigo-100 scale-[1.02]'
                      : completedBlocks[block as Block]
                        ? 'bg-emerald-50 border-emerald-100 text-emerald-700'
                        : 'bg-white border-slate-100 text-slate-600 hover:border-indigo-200'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-black opacity-50">{block}</span>
                    <span className="text-[13px] font-bold">
                      {block === 1 && 'Suscripción'}
                      {block === 2 && 'Gastos Const.'}
                      {block === 3 && 'Aport. No Mon.'}
                      {block === 4 && 'Diferencias'}
                    </span>
                  </div>
                  {completedBlocks[block as Block] && <CheckCircle2 size={14} />}
                </button>
              ))}
            </div>
          </div>

          <AnalysisAndNormative uaId="UA11" />
        </div>

        {/* Content Area */}
        <div className="lg:col-span-9">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeBlock}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden"
            >
              {/* Exercise Header */}
              <div className="bg-slate-50 border-b border-slate-200 p-8">
                <div className="flex items-center justify-between mb-4">
                  <span className="px-3 py-1 bg-indigo-100 text-indigo-700 text-[10px] font-black uppercase tracking-widest rounded-full">
                    {currentExercise.level}
                  </span>
                  <div className="flex items-center gap-2 text-slate-400">
                    <Calculator size={16} />
                    <span className="text-[11px] font-bold">Enfoque: Registro de Capital</span>
                  </div>
                </div>
                <h2 className="text-2xl font-black text-slate-900 mb-3">{currentExercise.title}</h2>
                <p className="text-slate-600 font-medium leading-relaxed italic border-l-4 border-indigo-200 pl-4 py-1">
                  "{currentExercise.desc}"
                </p>
              </div>

              {/* Exercise Content */}
              <div className="p-8 space-y-8">
                <div className="bg-indigo-50/50 rounded-2xl p-6 border border-indigo-50">
                  <h4 className="text-[10px] font-black text-indigo-600 uppercase tracking-widest mb-4 flex items-center gap-2">
                    <Trophy size={14} /> Objetivo del Caso
                  </h4>
                  <p className="text-slate-800 font-bold leading-relaxed">
                    {currentExercise.objective}
                  </p>
                </div>

                <div className="space-y-6">
                  {currentExercise.questions.map((q) => (
                    <div key={q.id} className="space-y-3">
                      <h5 className="text-[13px] font-black text-slate-900 flex items-center gap-2">
                        <ChevronRight size={16} className="text-indigo-500" />
                        {q.label}
                      </h5>
                      <div className="grid grid-cols-1 gap-2">
                        {q.options.map((opt, idx) => (
                          <button
                            key={idx}
                            onClick={() => handleOptionSelect(q.id, idx)}
                            className={`p-4 rounded-xl border text-left transition-all ${
                              selectedOptions[q.id] === idx
                                ? 'border-indigo-600 bg-indigo-50/30'
                                : 'border-slate-100 hover:border-slate-200 bg-white'
                            }`}
                          >
                            <div className="flex justify-between items-center">
                              <span className={`text-[14px] font-bold ${selectedOptions[q.id] === idx ? 'text-indigo-700' : 'text-slate-700'}`}>
                                {opt.text}
                              </span>
                              {showSolution && opt.isCorrect && (
                                <CheckCircle2 size={16} className="text-emerald-500" />
                              )}
                            </div>
                            {showSolution && selectedOptions[q.id] === idx && (
                              <p className={`mt-2 text-[11px] font-bold ${opt.isCorrect ? 'text-emerald-600' : 'text-rose-600'}`}>
                                {opt.justification}
                              </p>
                            )}
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                  <button
                    onClick={() => setShowSolution(!showSolution)}
                    disabled={Object.keys(selectedOptions).length < currentExercise.questions.length}
                    className={`flex items-center gap-2 px-6 py-3 rounded-xl font-black text-[11px] uppercase tracking-widest transition-all ${
                      Object.keys(selectedOptions).length < currentExercise.questions.length
                        ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
                        : 'bg-slate-900 text-white hover:bg-black shadow-lg shadow-slate-200'
                    }`}
                  >
                    {showSolution ? <RotateCcw size={16} /> : <Calculator size={16} />}
                    {showSolution ? 'Ocultar Solución' : 'Ver Solución Técnica'}
                  </button>

                  <button
                    onClick={() => {
                      setCompletedBlocks(prev => ({ ...prev, [activeBlock]: true }));
                      if (activeBlock < 4) {
                        setActiveBlock((activeBlock + 1) as Block);
                        setShowSolution(false);
                        setSelectedOptions({});
                      } else if (onComplete) {
                        onComplete();
                      }
                    }}
                    className={`flex items-center gap-2 px-6 py-3 rounded-xl font-black text-[11px] uppercase tracking-widest transition-all ${
                      showSolution
                        ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                        : 'bg-slate-100 text-slate-400 cursor-not-allowed'
                    }`}
                    disabled={!showSolution}
                  >
                    {activeBlock === 4 ? 'Finalizar UA' : 'Siguiente Bloque'}
                    <ArrowRight size={16} />
                  </button>
                </div>

                {showSolution && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="space-y-4"
                  >
                    <div className="p-6 bg-slate-900 rounded-2xl text-white">
                      <div className="flex items-center gap-2 mb-4">
                        <PenTool size={16} className="text-indigo-400" />
                        <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Asiento Contable</span>
                      </div>
                      <div className="space-y-2">
                        {currentExercise.solution.entry.map((line, idx) => (
                          <div key={idx} className="flex justify-between items-center text-[13px] border-b border-white/5 py-2">
                            <div className="flex gap-4">
                              <span className="font-mono text-indigo-300 w-12">{line.code}</span>
                              <span className={`font-bold ${line.debit > 0 ? '' : 'pl-8'}`}>{line.name}</span>
                            </div>
                            <div className="flex gap-4 w-32 justify-end font-mono">
                              <span className="text-emerald-400">{line.debit > 0 ? line.debit.toLocaleString() : ''}</span>
                              <span className="text-rose-400">{line.credit > 0 ? line.credit.toLocaleString() : ''}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

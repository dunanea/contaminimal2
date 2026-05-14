import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  CheckCircle2, 
  RotateCcw, 
  ChevronRight, 
  ChevronLeft,
  BookOpen,
  LayoutGrid,
  Calculator,
  PenTool,
  Trophy,
  Info,
  ArrowRight,
  X,
  HelpCircle,
  Book,
  ArrowUpCircle,
  ArrowDownCircle,
  Save,
  Trash2,
  Plus,
  ShoppingBag
} from 'lucide-react';
import { PGC_ACCOUNTS } from '../constants/pgc';
import SearchableAccountSelector from './SearchableAccountSelector';
import PageBanner from './PageBanner';
import AnalysisAndNormative from './AnalysisAndNormative';
import { Account } from '../types';

type Block = 1 | 2 | 3 | 4;

interface ReviewUA5Props {
  onAddManualAccount?: (acc: Account) => void;
  onComplete?: () => void;
}

export default function ReviewUA5({ onAddManualAccount, onComplete }: ReviewUA5Props) {
  const [activeBlock, setActiveBlock] = useState<Block>(1);
  const [completedBlocks, setCompletedBlocks] = useState<Record<Block, boolean>>(() => {
    const saved = localStorage.getItem('contabilidad_ua5_blocks');
    return saved ? JSON.parse(saved) : { 1: false, 2: false, 3: false, 4: false };
  });

  React.useEffect(() => {
    localStorage.setItem('contabilidad_ua5_blocks', JSON.stringify(completedBlocks));
  }, [completedBlocks]);

  const allBlocksDone = completedBlocks[4] === true;

  const [showPGCModal, setShowPGCModal] = useState(false);
  const [showHelpModal, setShowHelpModal] = useState(false);

  // --- BLOCK 1: CLASIFICACIÓN (CO vs GA vs IN) ---
  const [currentClassIndex, setCurrentClassIndex] = useState(0);
  const [classHistory, setClassHistory] = useState<string[]>([]);
  const [classError, setClassError] = useState<string | null>(null);

  const classificationItems = [
    { id: 'mob', concept: 'Compra de 5 estanterías para la tienda', type: 'Inmovilizado', explanation: 'El mobiliario es un bien duradero que permanecerá en la empresa más de un año.' },
    { id: 'mer', concept: 'Compra de 100 libros para vender', type: 'Compra', explanation: 'Los bienes adquiridos para ser vendidos sin transformación se consideran compras de mercaderías.' },
    { id: 'luz', concept: 'Factura mensual de electricidad', type: 'Gasto', explanation: 'Los suministros son consumos necesarios para la actividad que no se recuperan ni son bienes físicos duraderos.' },
    { id: 'repa', concept: 'Reparación de una persiana rota', type: 'Gasto', explanation: 'Las reparaciones y conservación son gastos de mantenimiento de la estructura actual.' },
    { id: 'van', concept: 'Compra de una furgoneta de reparto', type: 'Inmovilizado', explanation: 'Los elementos de transporte son activos fijos destinados a la actividad a largo plazo.' }
  ];

  const handleClassification = (choice: string) => {
    const current = classificationItems[currentClassIndex];
    if (choice === current.type) {
      setClassError(null);
      if (currentClassIndex < classificationItems.length - 1) {
        setCurrentClassIndex(prev => prev + 1);
        setClassHistory(prev => [...prev, choice]);
      } else {
        setCompletedBlocks(prev => ({ ...prev, 1: true }));
      }
    } else {
      setClassError(current.explanation);
    }
  };

  // --- BLOCK 2: REGLA DE ORO ---
  const [ruleConfirmed, setRuleConfirmed] = useState(false);

  // --- BLOCK 3: ASIENTOS SIMPLES ---
  const [simpleEntryIdx, setSimpleEntryIdx] = useState(0);
  const [simpleEntryLines, setSimpleEntryLines] = useState<any[]>([
    { accountId: '', debit: '', credit: '' },
    { accountId: '', debit: '', credit: '' }
  ]);
  const [simpleEntryError, setSimpleEntryError] = useState<string | null>(null);

  const simpleExercises = [
    { 
      title: 'Pago de Suministros',
      desc: 'Pagamos la factura de la luz (300 €) en efectivo.',
      accounts: ['628', '570'],
      correct: [
        { code: '628', debit: 300, credit: 0 },
        { code: '570', debit: 0, credit: 300 }
      ]
    },
    {
      title: 'Compra de Mercaderías',
      desc: 'Compramos libros por 1.000 € y los pagamos en efectivo.',
      accounts: ['600', '570'],
      correct: [
        { code: '600', debit: 1000, credit: 0 },
        { code: '570', debit: 0, credit: 1000 }
      ]
    }
  ];

  const validateSimpleEntry = () => {
    const current = simpleExercises[simpleEntryIdx];
    const userLines = simpleEntryLines.filter(l => l.accountId);

    if (userLines.length !== 2) {
      setSimpleEntryError("El asiento debe tener al menos dos partidas.");
      return;
    }

    // Checking if all values match
    const isValid = current.correct.every(correctItem => {
      return userLines.some(ul => {
        const acc = PGC_ACCOUNTS.find(a => a.id === ul.accountId);
        return acc?.code === correctItem.code && 
               Number(ul.debit || 0) === correctItem.debit && 
               Number(ul.credit || 0) === correctItem.credit;
      });
    });

    if (isValid) {
      setSimpleEntryError(null);
      if (simpleEntryIdx < simpleExercises.length - 1) {
        setSimpleEntryIdx(prev => prev + 1);
        setSimpleEntryLines([{ accountId: '', debit: '', credit: '' }, { accountId: '', debit: '', credit: '' }]);
      } else {
        setCompletedBlocks(prev => ({ ...prev, 3: true }));
      }
      return;
    }

    // Detailed error analysis
    const usedAccounts = userLines.map(l => PGC_ACCOUNTS.find(a => a.id === l.accountId)?.code);
    const missingAccounts = current.correct.filter(c => !usedAccounts.includes(c.code)).map(c => c.code);
    
    if (missingAccounts.length > 0) {
      setSimpleEntryError(`Faltan cuentas clave: ${missingAccounts.join(', ')}. Revisa el enunciado.`);
      return;
    }

    const wrongBalances = userLines.filter(ul => {
      const acc = PGC_ACCOUNTS.find(a => a.id === ul.accountId);
      const correctLine = current.correct.find(c => c.code === acc?.code);
      return correctLine && (Number(ul.debit || 0) !== correctLine.debit || Number(ul.credit || 0) !== correctLine.credit);
    });

    if (wrongBalances.length > 0) {
      setSimpleEntryError("Los importes o la posición (Debe/Haber) no coinciden con la realidad económica de la transacción.");
      return;
    }

    setSimpleEntryError("Revisa las cuentas o los importes. Recuerda que los gastos (Grupo 6) van al DEBE.");
  };

  // --- BLOCK 4: ASIENTOS COMPLEJOS ---
  const [complexEntryIdx, setComplexEntryIdx] = useState(0);
  const [complexEntryLines, setComplexEntryLines] = useState<any[]>([
    { accountId: '', debit: '', credit: '' },
    { accountId: '', debit: '', credit: '' },
    { accountId: '', debit: '', credit: '' }
  ]);
  const [complexEntryError, setComplexEntryError] = useState<string | null>(null);

  const complexExercises = [
    {
      title: 'Compra Combinada',
      desc: 'Compramos mercaderías por 2.000 €. Pagamos 500 € por banco y el resto queda pendiente con el proveedor.',
      accounts: ['600', '572', '400'],
      correct: [
        { code: '600', debit: 2000, credit: 0 },
        { code: '572', debit: 0, credit: 500 },
        { code: '400', debit: 0, credit: 1500 }
      ]
    },
    {
      title: 'Alquiler y Fianza',
      desc: 'Pagamos el alquiler del mes (800 €) y una fianza (800 €). Todo por banco.',
      accounts: ['621', '260', '572'],
      correct: [
        { code: '621', debit: 800, credit: 0 },
        { code: '260', debit: 800, credit: 0 },
        { code: '572', debit: 0, credit: 1600 }
      ]
    }
  ];

  const validateComplexEntry = () => {
    const current = complexExercises[complexEntryIdx];
    const userLines = complexEntryLines.filter(l => l.accountId);

    const isValid = current.correct.every(correctItem => {
      return userLines.some(ul => {
        const acc = PGC_ACCOUNTS.find(a => a.id === ul.accountId);
        return acc?.code === correctItem.code && 
               Number(ul.debit || 0) === correctItem.debit && 
               Number(ul.credit || 0) === correctItem.credit;
      });
    });

    if (isValid && userLines.length === current.correct.length) {
      setComplexEntryError(null);
      if (complexEntryIdx < complexExercises.length - 1) {
        setComplexEntryIdx(prev => prev + 1);
        setComplexEntryLines([{ accountId: '', debit: '', credit: '' }, { accountId: '', debit: '', credit: '' }, { accountId: '', debit: '', credit: '' }]);
      } else {
        setCompletedBlocks(prev => ({ ...prev, 4: true }));
      }
      return;
    }

    // Detailed error analysis
    const usedAccounts = userLines.map(l => PGC_ACCOUNTS.find(a => a.id === l.accountId)?.code);
    const missingAccounts = current.correct.filter(c => !usedAccounts.includes(c.code)).map(c => c.code);
    
    if (missingAccounts.length > 0) {
      setComplexEntryError(`Faltan cuentas necesarias para este asiento compuesto: ${missingAccounts.join(', ')}.`);
      return;
    }

    if (userLines.length !== current.correct.length) {
      setComplexEntryError(`El asiento debe tener exactamente ${current.correct.length} líneas contables.`);
      return;
    }

    setComplexEntryError("Algunas cuentas o importes no son correctos. Revisa si has puesto el gasto en el DEBE y los pagos en el HABER.");
  };

  const currentClassificationItem = classificationItems[currentClassIndex];

  return (
    <div className="max-w-6xl mx-auto space-y-8 pb-20">
      <PageBanner 
        title="Práctica: Compras y Gastos" 
        subtitle="Metodología de registro y análisis del Grupo 6 para una gestión contable eficiente." 
        icon={ShoppingBag} 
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
              <h3 className="text-2xl font-black tracking-tight">¡Práctica UA5 Completada!</h3>
              <p className="text-emerald-50 font-bold opacity-80 uppercase text-[10px] tracking-widest mt-1">Has dominado el registro de gastos y compras comerciales</p>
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

      {/* STEPS NAVIGATION */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
        <div className="flex bg-slate-50 p-1.5 rounded-xl border border-slate-100 overflow-x-auto justify-center">
            {( [1, 2, 3, 4] as Block[]).map((b) => (
              <button
                key={b}
                onClick={() => setActiveBlock(b)}
                className={`px-5 py-2.5 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all flex items-center gap-2 whitespace-nowrap ${
                  activeBlock === b 
                    ? 'bg-white text-indigo-600 shadow-md ring-1 ring-slate-200/50' 
                    : 'text-slate-400 hover:text-slate-600 hover:bg-slate-100/50'
                }`}
              >
                {completedBlocks[b] && <CheckCircle2 size={12} className="text-emerald-500" />}
                Fase {b}: {
                  b === 1 ? 'Clasificación' :
                  b === 2 ? 'Regla de Oro' :
                  b === 3 ? 'Asientos Simples' : 'Asientos Complejos'
                }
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
          {/* FASE 1: CLASIFICACIÓN */}
          {activeBlock === 1 && !completedBlocks[1] && (
            <div className="p-6 space-y-6">
              <div className="text-center space-y-1">
                <h2 className="text-xl font-black text-slate-900 tracking-tight">¿Es Compra, Gasto o Inmovilizado?</h2>
                <p className="text-slate-500 font-medium text-xs max-w-lg mx-auto">Antes de registrar, debemos saber qué estamos adquiriendo para el negocio.</p>
              </div>

              <div className="max-w-2xl mx-auto">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex gap-1">
                    {classificationItems.map((_, idx) => (
                      <div 
                        key={idx} 
                        className={`h-1.5 rounded-full transition-all ${idx === currentClassIndex ? 'w-6 bg-indigo-600' : idx < currentClassIndex ? 'w-2 bg-emerald-500' : 'w-2 bg-slate-200'}`} 
                      />
                    ))}
                  </div>
                  <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Paso {currentClassIndex + 1} / {classificationItems.length}</span>
                </div>

                <motion.div 
                  key={currentClassificationItem.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-gradient-to-br from-indigo-800 to-indigo-950 p-6 rounded-2xl text-center shadow-xl relative overflow-hidden"
                >
                  <div className="absolute top-0 right-0 w-32 h-32 bg-white/[0.03] rounded-full blur-3xl -mr-16 -mt-16" />
                  <p className="text-indigo-400 text-[9px] font-black uppercase tracking-[0.3em] mb-4 relative">Analizando transacción...</p>
                  <h3 className="text-xl font-black text-white tracking-tight leading-tight relative">{currentClassificationItem.concept}</h3>
                  <button 
                    onClick={() => setCompletedBlocks(prev => ({ ...prev, 1: true }))}
                    className="absolute bottom-2 right-4 p-2 text-[8px] font-black text-white/20 hover:text-white/60 uppercase tracking-widest transition-all z-10"
                  >
                    Saltar Fase
                  </button>
                </motion.div>

                <div className="grid grid-cols-3 gap-4 mt-8">
                  {['Compra', 'Gasto', 'Inmovilizado'].map(type => (
                    <button
                      key={type}
                      onClick={() => handleClassification(type)}
                      className="group p-6 bg-white border-2 border-slate-100 rounded-2xl text-center hover:border-indigo-500 hover:bg-indigo-50/50 transition-all active:scale-95 shadow-sm"
                    >
                      <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center text-slate-400 group-hover:bg-white group-hover:text-indigo-600 mx-auto mb-3 border border-slate-100 transition-colors">
                        {type === 'Compra' && <BookOpen size={20} />}
                        {type === 'Gasto' && <PenTool size={20} />}
                        {type === 'Inmovilizado' && <Calculator size={20} />}
                      </div>
                      <span className="text-[10px] font-black uppercase tracking-widest text-slate-600 group-hover:text-indigo-600">{type}</span>
                    </button>
                  ))}
                </div>

                {classError && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-8 p-6 bg-rose-50 border border-rose-100 rounded-xl flex items-start gap-4"
                  >
                    <Info size={20} className="text-rose-500 shrink-0 mt-1" />
                    <div>
                      <p className="text-xs font-black text-rose-900 uppercase tracking-widest mb-1">¡Un momento!</p>
                      <p className="text-sm text-rose-700 font-bold">{classError}</p>
                    </div>
                  </motion.div>
                )}
              </div>
            </div>
          )}

          {activeBlock === 1 && completedBlocks[1] && (
            <div className="p-20 text-center space-y-6">
              <div className="w-24 h-24 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600 mx-auto mb-4">
                <CheckCircle2 size={48} />
              </div>
              <h2 className="text-3xl font-black text-slate-900">¡Perfecto!</h2>
              <p className="text-slate-500 font-medium max-w-sm mx-auto">Ya sabes diferenciar la naturaleza de las adquisiciones. Pasemos a la regla técnica.</p>
              <button 
                onClick={() => setActiveBlock(2)}
                className="px-12 py-5 bg-indigo-600 text-white rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-indigo-700 shadow-xl shadow-indigo-100 transition-all"
              >
                Continuar a Fase 2 <ArrowRight size={16} className="inline ml-2" />
              </button>
            </div>
          )}

          {/* FASE 2: REGLA DE ORO */}
          {activeBlock === 2 && (
            <div className="p-20 text-center space-y-12">
               <div className="space-y-4">
                 <h2 className="text-[10px] font-black text-indigo-600 uppercase tracking-[0.4em]">La Regla de Oro</h2>
                 <motion.div 
                   animate={{ scale: [1, 1.05, 1] }}
                   transition={{ repeat: Infinity, duration: 4 }}
                   className="text-6xl font-black text-slate-900 leading-tight"
                 >
                   Compras y Gastos se registran siempre en el <span className="text-indigo-600">DEBE</span>
                 </motion.div>
               </div>

               <div className="grid md:grid-cols-2 gap-8 max-w-3xl mx-auto">
                 <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100 text-left">
                   <ArrowUpCircle className="text-indigo-600 mb-4" size={32} />
                   <h3 className="font-black text-sm uppercase text-slate-800 mb-2">Nacimiento</h3>
                   <p className="text-xs text-slate-500 font-medium leading-relaxed">
                     Cada vez que compramos bienes para vender (Grupo 60) o consumimos suministros (Grupo 62), lo anotamos a la izquierda (Debe).
                   </p>
                 </div>
                 <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100 text-left">
                   <ArrowDownCircle className="text-rose-500 mb-4" size={32} />
                   <h3 className="font-black text-sm uppercase text-slate-800 mb-2">Pago de Factura</h3>
                   <p className="text-xs text-slate-500 font-medium leading-relaxed">
                     La contrapartida (tesorería o deuda) se anotará a la derecha (Haber) para equilibrar el asiento.
                   </p>
                 </div>
               </div>

               <button 
                 onClick={() => {
                   setRuleConfirmed(true);
                   setActiveBlock(3);
                   setCompletedBlocks(prev => ({ ...prev, 2: true }));
                 }}
                 className="px-12 py-5 bg-gradient-to-br from-indigo-800 to-indigo-950 text-white rounded-2xl font-black uppercase tracking-widest text-xs hover:from-indigo-700 hover:to-indigo-900 transition-all shadow-xl shadow-indigo-100"
               >
                 He comprendido la regla <ChevronRight size={16} className="inline ml-2" />
               </button>
            </div>
          )}

          {/* FASE 3: ASIENTOS SIMPLES */}
          {activeBlock === 3 && !completedBlocks[3] && (
            <div className="p-10 space-y-10">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-black text-slate-900">Construcción de Asientos Simples</h2>
                  <p className="text-slate-500 font-medium text-sm">Registra estas operaciones básicas usando solo dos cuentas.</p>
                </div>
                <div className="px-4 py-2 bg-indigo-50 text-indigo-600 rounded-full text-[10px] font-black uppercase tracking-widest border border-indigo-100">
                  Ejercicio {simpleEntryIdx + 1} / {simpleExercises.length}
                </div>
              </div>

              <div className="bg-slate-50 border border-indigo-100 rounded-xl p-3 border-dashed">
                <h4 className="text-[10px] font-bold text-indigo-600 uppercase tracking-widest mb-2 flex items-center gap-1.5">
                  <Calculator size={12} />
                  Cuentas disponibles para este ejercicio
                </h4>
                <div className="flex flex-wrap gap-2">
                  {simpleExercises[simpleEntryIdx].accounts.map(code => {
                    const acc = PGC_ACCOUNTS.find(a => a.code === code);
                    return acc ? (
                      <div key={code} className="px-3 py-1.5 bg-white border border-indigo-100 rounded-lg text-[10px] font-bold text-slate-700 shadow-sm">
                        <span className="text-indigo-600 mr-2">({code})</span>
                        {acc.name}
                      </div>
                    ) : null;
                  })}
                </div>
              </div>

              <div className="p-6 bg-indigo-50 border-2 border-indigo-100 rounded-2xl text-center">
                 <h4 className="text-xs font-black text-indigo-400 uppercase tracking-widest mb-2">{simpleExercises[simpleEntryIdx].title}</h4>
                 <p className="text-xl font-bold text-indigo-900 tracking-tight leading-tight">{simpleExercises[simpleEntryIdx].desc}</p>
              </div>

              <div className="space-y-4">
                <div className="grid grid-cols-12 gap-4 px-4">
                   <div className="col-span-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">Cuenta PGC</div>
                   <div className="col-span-3 text-[10px] font-black text-slate-400 uppercase tracking-widest text-right">Debe</div>
                   <div className="col-span-3 text-[10px] font-black text-slate-400 uppercase tracking-widest text-right">Haber</div>
                </div>

                <div className="space-y-2">
                  {simpleEntryLines.map((line, idx) => (
                    <div key={idx} className="grid grid-cols-12 gap-4 items-center bg-white border border-slate-200 p-2 rounded-2xl">
                      <div className="col-span-6">
                        <SearchableAccountSelector 
                          accounts={PGC_ACCOUNTS.filter(a => simpleExercises[simpleEntryIdx].accounts.includes(a.code))}
                          value={line.accountId}
                          onChange={(val) => {
                            const newLines = [...simpleEntryLines];
                            newLines[idx].accountId = val;
                            setSimpleEntryLines(newLines);
                          }}
                          onAddManual={(acc) => {
                            onAddManualAccount?.(acc);
                            const newLines = [...simpleEntryLines];
                            newLines[idx].accountId = acc.id;
                            setSimpleEntryLines(newLines);
                          }}
                        />
                      </div>
                      <div className="col-span-3">
                        <input 
                          type="number"
                          placeholder="0.00"
                          value={line.debit}
                          onChange={(e) => {
                            const newLines = [...simpleEntryLines];
                            newLines[idx].debit = e.target.value;
                            newLines[idx].credit = '';
                            setSimpleEntryLines(newLines);
                          }}
                          className="w-full bg-transparent text-right font-mono font-bold text-sm text-indigo-600 outline-none"
                        />
                      </div>
                      <div className="col-span-3">
                        <input 
                          type="number"
                          placeholder="0.00"
                          value={line.credit}
                          onChange={(e) => {
                            const newLines = [...simpleEntryLines];
                            newLines[idx].credit = e.target.value;
                            newLines[idx].debit = '';
                            setSimpleEntryLines(newLines);
                          }}
                          className="w-full bg-transparent text-right font-mono font-bold text-sm text-slate-900 outline-none"
                        />
                      </div>
                    </div>
                  ))}
                </div>

                {simpleEntryError && (
                  <p className="text-xs font-bold text-rose-500 text-center animate-bounce">{simpleEntryError}</p>
                )}

                  <div className="pt-10 flex flex-col items-center gap-4">
                    <button 
                      onClick={validateSimpleEntry}
                      className="px-12 py-5 bg-gradient-to-br from-indigo-800 to-indigo-950 text-white rounded-2xl font-black uppercase tracking-widest text-xs hover:from-indigo-700 hover:to-indigo-900 transition-all flex items-center gap-3 shadow-xl shadow-indigo-100"
                    >
                      Validar Asiento <CheckCircle2 size={18} className="text-emerald-400" />
                    </button>
                    {completedBlocks[3] && (
                      <button 
                        onClick={() => setActiveBlock(4)}
                        className="px-8 py-3 bg-emerald-600 text-white rounded-xl font-black uppercase tracking-widest text-[10px] hover:bg-emerald-700 transition-all flex items-center gap-2"
                      >
                         Siguiente: Reto Avanzado <ArrowRight size={14} />
                      </button>
                    )}
                  </div>
              </div>
            </div>
          )}

          {activeBlock === 3 && completedBlocks[3] && (
            <div className="p-20 text-center space-y-6">
              <div className="w-24 h-24 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-600 mx-auto mb-4 scale-110">
                <Trophy size={48} className="text-amber-500" />
              </div>
              <h2 className="text-3xl font-black text-slate-900">¡Asientos Dominados!</h2>
              <p className="text-slate-500 font-medium max-w-sm mx-auto">Ya dominas la mecánica básica. Vamos a por el reto final: asientos con múltiples contrapartidas.</p>
              <button 
                onClick={() => setActiveBlock(4)}
                className="px-12 py-5 bg-indigo-600 text-white rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-indigo-700 shadow-xl shadow-indigo-100 transition-all"
              >
                Reto Final: Asientos Complejos <ArrowRight size={16} className="inline ml-2" />
              </button>
            </div>
          )}

          {/* FASE 4: ASIENTOS COMPLEJOS */}
          {activeBlock === 4 && !completedBlocks[4] && (
            <div className="p-10 space-y-10">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-black text-slate-900">Reto: Asientos con Múltiples Cuentas</h2>
                  <p className="text-slate-500 font-medium text-sm">Combina varios medios de pago o conceptos en un solo registro diario.</p>
                </div>
                <div className="px-4 py-2 bg-amber-50 text-amber-600 rounded-full text-[10px] font-black uppercase tracking-widest border border-amber-100">
                  Ejercicio {complexEntryIdx + 1} / {complexExercises.length}
                </div>
              </div>

              <div className="bg-slate-50 border border-indigo-100 rounded-xl p-3 border-dashed">
                <h4 className="text-[10px] font-bold text-indigo-600 uppercase tracking-widest mb-2 flex items-center gap-1.5">
                  <Calculator size={12} />
                  Cuentas disponibles para este ejercicio
                </h4>
                <div className="flex flex-wrap gap-2">
                  {complexExercises[complexEntryIdx].accounts.map(code => {
                    const acc = PGC_ACCOUNTS.find(a => a.code === code);
                    return acc ? (
                      <div key={code} className="px-3 py-1.5 bg-white border border-indigo-100 rounded-lg text-[10px] font-bold text-slate-700 shadow-sm">
                        <span className="text-indigo-600 mr-2">({code})</span>
                        {acc.name}
                      </div>
                    ) : null;
                  })}
                </div>
              </div>

              <div className="p-6 bg-amber-50 border-2 border-amber-100 rounded-2xl text-center">
                 <h4 className="text-xs font-black text-amber-400 uppercase tracking-widest mb-2">{complexExercises[complexEntryIdx].title}</h4>
                 <p className="text-xl font-bold text-amber-900 tracking-tight leading-tight">{complexExercises[complexEntryIdx].desc}</p>
              </div>

              <div className="space-y-4">
                <div className="grid grid-cols-12 gap-4 px-4">
                   <div className="col-span-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">Cuenta PGC</div>
                   <div className="col-span-3 text-[10px] font-black text-slate-400 uppercase tracking-widest text-right">Debe</div>
                   <div className="col-span-3 text-[10px] font-black text-slate-400 uppercase tracking-widest text-right">Haber</div>
                </div>

                <div className="space-y-2">
                  {complexEntryLines.map((line, idx) => (
                    <div key={idx} className="grid grid-cols-12 gap-4 items-center bg-white border border-slate-200 p-2 rounded-2xl">
                      <div className="col-span-6">
                        <SearchableAccountSelector 
                          accounts={PGC_ACCOUNTS.filter(a => complexExercises[complexEntryIdx].accounts.includes(a.code))}
                          value={line.accountId}
                          onChange={(val) => {
                            const newLines = [...complexEntryLines];
                            newLines[idx].accountId = val;
                            setComplexEntryLines(newLines);
                          }}
                          onAddManual={(acc) => {
                            onAddManualAccount?.(acc);
                            const newLines = [...complexEntryLines];
                            newLines[idx].accountId = acc.id;
                            setComplexEntryLines(newLines);
                          }}
                        />
                      </div>
                      <div className="col-span-3">
                        <input 
                          type="number"
                          placeholder="0.00"
                          value={line.debit}
                          onChange={(e) => {
                            const newLines = [...complexEntryLines];
                            newLines[idx].debit = e.target.value;
                            newLines[idx].credit = '';
                            setComplexEntryLines(newLines);
                          }}
                          className="w-full bg-transparent text-right font-mono font-bold text-sm text-indigo-600 outline-none"
                        />
                      </div>
                      <div className="col-span-3">
                        <input 
                          type="number"
                          placeholder="0.00"
                          value={line.credit}
                          onChange={(e) => {
                            const newLines = [...complexEntryLines];
                            newLines[idx].credit = e.target.value;
                            newLines[idx].debit = '';
                            setComplexEntryLines(newLines);
                          }}
                          className="w-full bg-transparent text-right font-mono font-bold text-sm text-slate-900 outline-none"
                        />
                      </div>
                    </div>
                  ))}
                </div>

                {complexEntryError && (
                  <p className="text-xs font-bold text-rose-500 text-center animate-bounce">{complexEntryError}</p>
                )}

                  <div className="pt-10 flex flex-col items-center gap-4">
                    <button 
                      onClick={validateComplexEntry}
                      className="px-12 py-5 bg-gradient-to-br from-indigo-800 to-indigo-950 text-white rounded-2xl font-black uppercase tracking-widest text-xs hover:from-indigo-700 hover:to-indigo-900 transition-all flex items-center gap-3 shadow-xl shadow-indigo-100"
                    >
                      Validar Asiento <CheckCircle2 size={18} className="text-emerald-400" />
                    </button>
                    {completedBlocks[4] && (
                      <button 
                        onClick={() => setActiveBlock(1)}
                        className="px-8 py-3 bg-emerald-600 text-white rounded-xl font-black uppercase tracking-widest text-[10px] hover:bg-emerald-700 transition-all flex items-center gap-2"
                      >
                         Revisar Resultados <Trophy size={14} />
                      </button>
                    )}
                  </div>
              </div>
            </div>
          )}

          {activeBlock === 4 && completedBlocks[4] && (
            <div className="p-12 text-center space-y-8 bg-white relative overflow-hidden">
               <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(circle_at_50%_-20%,rgba(99,102,241,0.05),transparent)] pointer-events-none" />
               <div className="w-24 h-24 bg-gradient-to-br from-indigo-800 to-indigo-950 rounded-2xl flex items-center justify-center text-white mx-auto shadow-2xl shadow-indigo-100 rotate-6 mb-8 relative z-10">
                  <Trophy size={48} />
               </div>
               <div className="space-y-2 relative z-10">
                 <h2 className="text-2xl font-black text-slate-900 tracking-tight">¡Enhorabuena, Contador!</h2>
                 <p className="text-slate-500 font-medium text-sm max-w-sm mx-auto">Has completado la UA5 con éxito. Ya eres capaz de registrar cualquier gasto de la empresa.</p>
               </div>
               <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 inline-block relative z-10 mb-8">
                 <p className="text-[10px] font-black text-indigo-600 uppercase tracking-widest mb-1">Logro UA5 Desbloqueado</p>
                 <p className="text-[9px] font-bold text-slate-400">Metodología de Registro Grupo 6</p>
               </div>

               <div className="max-w-2xl mx-auto text-left relative z-10">
                 <AnalysisAndNormative uaId="UA5" />
               </div>

               <div className="pt-10">
                 <button 
                   onClick={() => {
                     const empty = { 1: false, 2: false, 3: false, 4: false };
                     setCompletedBlocks(empty);
                     localStorage.setItem('contabilidad_ua5_blocks', JSON.stringify(empty));
                     setActiveBlock(1);
                   }}
                   className="text-xs font-black text-indigo-600 uppercase tracking-widest hover:text-indigo-800 transition-colors flex items-center gap-2 mx-auto"
                 >
                   <RotateCcw size={16} /> Reiniciar UA5 y borrar progreso
                 </button>
               </div>
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      <div className="flex flex-col md:flex-row items-center justify-between gap-6 px-10">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-400">
            <Info size={16} />
          </div>
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
            UA5: Compras y Gastos - Contabilidad Financiera de Gestión
          </p>
        </div>
        <div className="flex gap-4">
          <button 
            onClick={() => setShowPGCModal(true)}
            className="text-[10px] font-black text-indigo-600 uppercase tracking-widest bg-indigo-50 px-4 py-2 rounded-full hover:bg-indigo-100 transition-colors"
          >
            Ver PGC Completo
          </button>
          <button 
            onClick={() => setShowHelpModal(true)}
            className="text-[10px] font-black text-slate-400 uppercase tracking-widest hover:text-slate-600 transition-colors"
          >
            Ayuda al Alumno
          </button>
        </div>
      </div>

      {/* PGC MODAL */}
      <AnimatePresence>
        {showPGCModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowPGCModal(false)}
              className="absolute inset-0 bg-indigo-950/40 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-4xl bg-white rounded-2xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
            >
              <div className="p-8 border-b border-slate-100 flex items-center justify-between bg-indigo-50/30">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white">
                    <Book size={20} />
                  </div>
                  <div>
                    <h3 className="text-xl font-black text-slate-900 tracking-tight">Plan General Contable</h3>
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Grupo 6: Compras y Gastos</p>
                  </div>
                </div>
                <button 
                  onClick={() => setShowPGCModal(false)}
                  className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-400 hover:text-rose-500 hover:border-rose-200 transition-all"
                >
                  <X size={20} />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto p-8 space-y-8">
                {[6, 4, 5, 2].map(groupNum => {
                  const groupAccounts = PGC_ACCOUNTS.filter(acc => acc.code.startsWith(groupNum.toString()));
                  const groupNames: Record<number, string> = {
                    6: 'Compras y Gastos',
                    4: 'Acreedores y Deudores (Proveedores)',
                    5: 'Cuentas Financieras (Tesorería)',
                    2: 'Inmovilizado'
                  };
                  return (
                    <div key={groupNum} className="space-y-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-800 to-indigo-950 flex items-center justify-center text-white text-xs font-black shadow-inner">
                          {groupNum}
                        </div>
                        <h4 className="font-black text-slate-800 uppercase tracking-widest text-sm">{groupNames[groupNum]}</h4>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                        {groupAccounts.map(acc => (
                          <div key={acc.id} className="p-3 bg-slate-50 rounded-xl border border-slate-100 flex items-center gap-3">
                            <span className="text-[10px] font-black text-indigo-600 bg-white px-2 py-1 rounded-md border border-indigo-100 min-w-[40px] text-center">{acc.code}</span>
                            <span className="text-[11px] font-bold text-slate-600 truncate">{acc.name}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showHelpModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowHelpModal(false)}
              className="absolute inset-0 bg-indigo-900/40 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-lg bg-white rounded-2xl shadow-2xl overflow-hidden"
            >
              <div className="p-8 border-b border-slate-100 flex items-center justify-between bg-emerald-50/50">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-emerald-600 rounded-xl flex items-center justify-center text-white">
                    <HelpCircle size={20} />
                  </div>
                  <div>
                    <h3 className="text-xl font-black text-slate-900 tracking-tight">Ayuda al Alumno</h3>
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">UA5: Compras y Gastos</p>
                  </div>
                </div>
                <button 
                  onClick={() => setShowHelpModal(false)}
                  className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-400"
                >
                   <X size={20} />
                </button>
              </div>
              <div className="p-8 space-y-6">
                <div className="p-6 bg-gradient-to-br from-indigo-800 to-indigo-950 rounded-2xl shadow-xl shadow-indigo-100">
                  <h4 className="text-indigo-400 text-[10px] font-black uppercase tracking-widest mb-2">Claves del registro</h4>
                  <p className="text-sm font-bold text-indigo-50/80 leading-relaxed">
                    Recuerda que en el diario, anotamos las cuentas que van al DEBE primero. Las de gastos siempre aparecerán ahí.
                  </p>
                </div>
                <div className="space-y-4">
                  <div className="flex gap-4">
                    <div className="w-8 h-8 rounded-lg bg-indigo-100 flex items-center justify-center shrink-0 text-indigo-600 font-bold">A</div>
                    <p className="text-[11px] text-slate-600 font-medium">Asiento Simple: Una cuenta al debe y otra al haber.</p>
                  </div>
                  <div className="flex gap-4">
                    <div className="w-8 h-8 rounded-lg bg-amber-100 flex items-center justify-center shrink-0 text-amber-600 font-bold">B</div>
                    <p className="text-[11px] text-slate-600 font-medium">Asiento Compuesto: Varias cuentas en un mismo lado o en ambos.</p>
                  </div>
                </div>
                <button 
                  onClick={() => setShowHelpModal(false)}
                  className="w-full py-4 bg-gradient-to-br from-indigo-800 to-indigo-950 text-white rounded-2xl font-black uppercase tracking-widest text-[10px] hover:from-indigo-700 hover:to-indigo-900 transition-all shadow-xl shadow-indigo-100"
                >
                  Entendido
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

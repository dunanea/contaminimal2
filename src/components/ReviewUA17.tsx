import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  CheckCircle2, 
  RotateCcw, 
  ChevronRight, 
  ChevronLeft,
  Calculator,
  PenTool,
  Trophy,
  Info,
  Layers,
  Plus,
  ArrowRight,
  TrendingUp,
  Brain,
  Trash2,
  AlertCircle
} from 'lucide-react';
import PageBanner from './PageBanner';
import { PGC_ACCOUNTS } from '../constants/pgc';
import SearchableAccountSelector from './SearchableAccountSelector';
import AnalysisAndNormative from './AnalysisAndNormative';
import { Account } from '../types';

interface JournalLine {
  accountId: string;
  debit: string;
  credit: string;
}

interface ExerciseSolution {
  entry: {
    code: string;
    debit: number;
    credit: number;
  }[];
  hint?: string;
}

interface PPEExercise {
  id: number;
  level: 'Básico' | 'Intermedio' | 'Maestría';
  title: string;
  desc: string;
  objective: string;
  solution: ExerciseSolution;
  keyData?: string;
  hintTitle?: string;
  hintDesc?: string;
}

const PPE_EXERCISES: PPEExercise[] = [
  {
    id: 1,
    level: 'Básico',
    title: 'Ejercicio 1: Compra de inmovilizado',
    desc: 'La empresa compra un ordenador por 1.000 € (+ 7% IGIC) y paga por banco.',
    objective: 'Registrar la adquisición incluyendo el IGIC soportado.',
    keyData: 'activo ↑ / IGIC ↑ / banco ↓',
    solution: {
      entry: [
        { code: '217', debit: 1000, credit: 0 },
        { code: '4727', debit: 70, credit: 0 },
        { code: '572', debit: 0, credit: 1070 }
      ]
    }
  },
  {
    id: 2,
    level: 'Básico',
    title: 'Ejercicio 2: Compra con gastos asociados',
    desc: 'Compra de maquinaria por 5.000 € + transporte 300 € (ambos + 7% IGIC), pagado por banco.',
    objective: 'El precio de adquisición incluye todos los gastos adicionales. Todo el importe base (5.300) lleva IGIC.',
    keyData: 'Base: 5.300 | IGIC (7%): 371 | Total: 5.671',
    solution: {
      entry: [
        { code: '213', debit: 5300, credit: 0 },
        { code: '4727', debit: 371, credit: 0 },
        { code: '572', debit: 0, credit: 5671 }
      ],
      hint: 'Recuerda: Los gastos de transporte necesarios para la puesta en marcha forman parte del valor del inmovilizado y también están sujetos a IGIC.'
    }
  },
  {
    id: 3,
    level: 'Básico',
    title: 'Ejercicio 3: Amortización anual simple',
    desc: 'Un equipo informático de 1.000 € se amortiza en 4 años (lineal).',
    objective: 'Calcular y registrar amortización anual. Nota: La amortización se calcula sobre la base imponible (sin impuestos).',
    keyData: 'Cálculo: 1.000 € / 4 años = 250 € anuales',
    solution: {
      entry: [
        { code: '6817', debit: 250, credit: 0 },
        { code: '2817', debit: 0, credit: 250 }
      ],
      hint: 'La amortización no lleva IGIC, se calcula sobre el valor contable del activo.'
    }
  },
  {
    id: 4,
    level: 'Intermedio',
    title: 'Ejercicio 4: Amortización con tiempo parcial',
    desc: 'Una máquina de 12.000 € se compra el 1 de julio. Vida útil: 10 años.',
    objective: 'Cálculo de la amortización por prorrateo (tiempo real de uso).',
    keyData: 'Anual: 1.200 € | Solo medio año (Julio-Diciembre): 600 €',
    solution: {
      entry: [
        { code: '6813', debit: 600, credit: 0 },
        { code: '2813', debit: 0, credit: 600 }
      ]
    }
  },
  {
    id: 5,
    level: 'Intermedio',
    title: 'Ejercicio 5: Venta de inmovilizado (sin beneficio)',
    desc: 'Se vende un equipo: Precio compra: 2.000 € | Amortización acumulada: 1.500 € | Precio venta: 500 € (+ 7% IGIC).',
    objective: 'Eliminar el activo y su amortización. El IGIC repercutido se calcula sobre el precio de venta.',
    keyData: 'Venta: 500 | IGIC (7%): 35 | Total cobro: 535',
    solution: {
      entry: [
        { code: '572', debit: 535, credit: 0 },
        { code: '2817', debit: 1500, credit: 0 },
        { code: '217', debit: 0, credit: 2000 },
        { code: '4777', debit: 0, credit: 35 }
      ],
      hint: 'No olvides registrar el IGIC repercutido (4777) al realizar la venta.'
    }
  },
  {
    id: 6,
    level: 'Intermedio',
    title: 'Ejercicio 6: Venta con pérdida',
    desc: 'Datos: Valor contable: 2.000 €, Amort: 1.200 € (VNC: 800 €) | Precio de venta: 600 € (+ 7% IGIC).',
    objective: 'Registrar la venta, el IGIC y reconocer la pérdida sobre el valor neto contable.',
    keyData: 'Cobro: 600 + 42 (IGIC) = 642 | Pérdida: 200 (800 - 600)',
    solution: {
      entry: [
        { code: '572', debit: 642, credit: 0 },
        { code: '2813', debit: 1200, credit: 0 },
        { code: '671', debit: 200, credit: 0 },
        { code: '213', debit: 0, credit: 2000 },
        { code: '4777', debit: 0, credit: 42 }
      ]
    }
  },
  {
    id: 7,
    level: 'Intermedio',
    title: 'Ejercicio 7: Venta con beneficio',
    desc: 'Datos: Valor contable: 2.000 €, Amort: 1.200 € (VNC: 800 €) | Precio de venta: 1.000 € (+ 7% IGIC).',
    objective: 'Registrar la venta, el IGIC y reconocer el beneficio.',
    keyData: 'Cobro: 1.000 + 70 (IGIC) = 1.070 | Beneficio: 200 (1.000 - 800)',
    solution: {
      entry: [
        { code: '572', debit: 1070, credit: 0 },
        { code: '2813', debit: 1200, credit: 0 },
        { code: '213', debit: 0, credit: 2000 },
        { code: '4777', debit: 0, credit: 70 },
        { code: '771', debit: 0, credit: 200 }
      ]
    }
  },
  {
    id: 8,
    level: 'Maestría',
    title: 'Ejercicio 8: Baja por Venta (Ciclo Pro)',
    desc: 'Máquina (Costo: 10.000€ + 500€ transporte) con Vida útil de 5 años. Se vende tras 2 años por 6.000€ (+ 7% IGIC) cobrados por banco.',
    objective: 'Ciclo completo con IGIC en compra y venta. La amortización acumulada es de 4.200€ al momento de la venta.',
    keyData: 'Cobro: 6.000 + 420 (IGIC) = 6.420 | Baja Activo: 10.500',
    solution: {
      entry: [
        { code: '572', debit: 6420, credit: 0 },
        { code: '2813', debit: 4200, credit: 0 },
        { code: '671', debit: 300, credit: 0 },
        { code: '213', debit: 0, credit: 10500 },
        { code: '4777', debit: 0, credit: 420 }
      ],
      hint: 'Pistas: El IGIC de la venta se calcula sobre los 6.000€ cobrados. El resultado de la baja se calcula comparando el VNC con el precio de venta base.'
    }
  }
];

export default function ReviewUA17({ onAddManualAccount, onComplete }: { onAddManualAccount?: (acc: Account) => void, onComplete?: () => void }) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [lines, setLines] = useState<JournalLine[]>([
    { accountId: '', debit: '', credit: '' },
    { accountId: '', debit: '', credit: '' }
  ]);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; message: string } | null>(null);
  const [isCompleted, setIsCompleted] = useState(false);

  const exercise = PPE_EXERCISES[currentIdx];

  const addLine = () => setLines([...lines, { accountId: '', debit: '', credit: '' }]);
  const removeLine = (idx: number) => setLines(lines.filter((_, i) => i !== idx));

  const validate = () => {
    const userEntries = lines.filter(l => l.accountId && (l.debit || l.credit));
    const solEntries = exercise.solution.entry;

    if (userEntries.length === 0) {
      setFeedback({ type: 'error', message: 'El asiento está vacío.' });
      return;
    }

    const totalDebit = userEntries.reduce((sum, l) => sum + (parseFloat(l.debit) || 0), 0);
    const totalCredit = userEntries.reduce((sum, l) => sum + (parseFloat(l.credit) || 0), 0);

    if (Math.abs(totalDebit - totalCredit) > 0.01) {
      setFeedback({ type: 'error', message: 'El asiento no está cuadrado (Debe ≠ Haber).' });
      return;
    }

    // Deep validation
    let allCorrect = true;
    let errorMsg = '';

    // Check if every solution line is present with correct amount
    solEntries.forEach(sol => {
      const userMatch = userEntries.find(u => {
        const uAcc = PGC_ACCOUNTS.find(a => a.id === u.accountId);
        if (!uAcc) return false;
        
        // Match by code (handling subaccounts strictly for tax accounts)
        let matchCode = false;
        const isTaxAccount = sol.code.startsWith('47');
        if (isTaxAccount) {
          matchCode = uAcc.code === sol.code;
        } else {
          matchCode = uAcc.code === sol.code || uAcc.code.startsWith(sol.code) || sol.code.startsWith(uAcc.code);
        }
        
        const matchAmt = sol.debit > 0 
          ? Math.abs(parseFloat(u.debit) - sol.debit) < 0.01 
          : Math.abs(parseFloat(u.credit) - sol.credit) < 0.01;
          
        return matchCode && matchAmt;
      });

      if (!userMatch) {
        allCorrect = false;
        if (!errorMsg) errorMsg = `Revisa la cuenta ${sol.code} y su importe.`;
      }
    });

    // Check for extra lines
    if (allCorrect && userEntries.length > solEntries.length) {
      allCorrect = false;
      errorMsg = 'Hay cuentas en el asiento que no deberían estar.';
    }

    if (allCorrect) {
      setFeedback({ type: 'success', message: '¡Asiento correcto! Buen trabajo.' });
      if (currentIdx === PPE_EXERCISES.length - 1) {
        setIsCompleted(true);
        onComplete?.();
      }
    } else {
      setFeedback({ type: 'error', message: errorMsg || 'Algunos datos del asiento son incorrectos.' });
    }
  };

  const nextExercise = () => {
    if (currentIdx < PPE_EXERCISES.length - 1) {
      setCurrentIdx(currentIdx + 1);
      setLines([
        { accountId: '', debit: '', credit: '' },
        { accountId: '', debit: '', credit: '' }
      ]);
      setFeedback(null);
    }
  };

  const prevExercise = () => {
    if (currentIdx > 0) {
      setCurrentIdx(currentIdx - 1);
      setLines([
        { accountId: '', debit: '', credit: '' },
        { accountId: '', debit: '', credit: '' }
      ]);
      setFeedback(null);
    }
  };

  if (isCompleted) {
    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-4xl mx-auto mt-12 p-12 bg-white rounded-[3rem] shadow-2xl border border-slate-100 text-center"
      >
        <Trophy size={80} className="mx-auto mb-6 text-amber-500" />
        <h2 className="text-4xl font-black text-slate-900 mb-4">¡Maestro del Inmovilizado!</h2>
        <p className="text-xl text-slate-600 mb-8">Has completado todos los ejercicios prácticos de adquisición, amortización y venta.</p>
        <button 
          onClick={() => window.location.reload()}
          className="px-8 py-4 bg-indigo-600 text-white rounded-2xl font-black uppercase tracking-widest hover:bg-indigo-700 transition-all shadow-lg"
        >
          Repetir Práctica
        </button>
      </motion.div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto space-y-8 pb-20">
      <PageBanner 
        title="Práctica UA17: El Inmovilizado" 
        subtitle="Domina el ciclo de vida de los activos material e intangible: compra, amortización y bajas." 
        icon={Layers} 
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Col: Exercise List & Info */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white p-6 rounded-[2.5rem] shadow-xl border border-slate-100">
            <h3 className="text-xs font-black text-indigo-600 uppercase tracking-[0.2em] mb-6 flex items-center gap-2">
              <TrendingUp size={14} /> Progreso de Práctica
            </h3>
            <div className="space-y-3">
              {PPE_EXERCISES.map((ex, i) => (
                <button
                  key={ex.id}
                  onClick={() => {
                    setCurrentIdx(i);
                    setFeedback(null);
                  }}
                  className={`w-full text-left p-4 rounded-2xl border transition-all flex items-center justify-between group ${
                    currentIdx === i 
                      ? 'bg-indigo-50 border-indigo-200 shadow-md translate-x-2' 
                      : 'bg-slate-50 border-transparent hover:bg-white hover:border-slate-200'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center font-black text-xs ${
                      currentIdx === i ? 'bg-indigo-600 text-white' : 'bg-slate-200 text-slate-500'
                    }`}>
                      {ex.id}
                    </div>
                    <span className={`text-[11px] font-bold ${currentIdx === i ? 'text-indigo-900' : 'text-slate-600'}`}>
                      {ex.title}
                    </span>
                  </div>
                  <ChevronRight size={14} className={currentIdx === i ? 'text-indigo-400' : 'text-slate-300 opacity-0 group-hover:opacity-100 transition-opacity'} />
                </button>
              ))}
            </div>
          </div>

          <div className="p-8 bg-slate-900 rounded-[2.5rem] text-white shadow-2xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-110 transition-transform">
              <Calculator size={120} />
            </div>
            <h4 className="text-xl font-black mb-4 flex items-center gap-2">
              <Brain className="text-amber-400" /> Tips de Amortización
            </h4>
            <ul className="space-y-4 relative z-10">
              <li className="flex gap-3 text-xs leading-relaxed text-slate-300">
                <div className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-1.5 shrink-0" />
                <span>El precio de adquisición incluye transporte, aduanas, seguros e instalación.</span>
              </li>
              <li className="flex gap-3 text-xs leading-relaxed text-slate-300">
                <div className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-1.5 shrink-0" />
                <span>La amortización comienza cuando el activo está en condiciones de funcionamiento.</span>
              </li>
              <li className="flex gap-3 text-xs leading-relaxed text-slate-300">
                <div className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-1.5 shrink-0" />
                <span>Al vender, el Valor Neto Contable = Coste Histórico - Amortización Acumulada.</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Right Col: Current Exercise */}
        <div className="lg:col-span-2 space-y-6">
          <motion.div
            key={currentIdx}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white p-8 rounded-[3rem] shadow-xl border border-slate-100"
          >
            <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
              <div className="flex items-center gap-4">
                <div className={`p-3 rounded-2xl ${exercise.level === 'Maestría' ? 'bg-amber-100 text-amber-600' : 'bg-indigo-100 text-indigo-600'}`}>
                  {exercise.level === 'Maestría' ? <Trophy size={24} /> : <PenTool size={24} />}
                </div>
                <div>
                  <h2 className="text-2xl font-black text-slate-900 leading-tight">{exercise.title}</h2>
                  <div className="flex items-center gap-2 mt-1">
                    <span className={`px-2 py-0.5 ${exercise.level === 'Maestría' ? 'bg-amber-50 text-amber-600 border-amber-100' : 'bg-indigo-50 text-indigo-600 border-indigo-100'} text-[8px] font-black uppercase tracking-widest rounded-md border`}>
                      {exercise.level}
                    </span>
                    <span className="text-[10px] font-bold text-slate-400">UA17: Inmovilizado Material e Intangible</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-slate-50 p-6 rounded-3xl border border-slate-100 mb-8 relative group">
              <div className="absolute top-4 right-4 pointer-events-none opacity-5 group-hover:opacity-10 transition-opacity">
                <Info size={40} />
              </div>
              <h4 className="text-[10px] font-black text-indigo-600 uppercase tracking-widest mb-2 flex items-center gap-2">
                <Info size={12} /> Enunciado del Caso
              </h4>
              <p className="text-slate-800 font-bold text-lg leading-relaxed">{exercise.desc}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
              <div className="p-6 bg-emerald-50 border border-emerald-100 rounded-3xl">
                <h4 className="text-[10px] font-black text-emerald-600 uppercase tracking-widest mb-2">Objetivo</h4>
                <p className="text-emerald-900 text-sm font-bold leading-snug">{exercise.objective}</p>
              </div>
              {exercise.keyData && (
                <div className="p-6 bg-amber-50 border border-amber-100 rounded-3xl">
                  <h4 className="text-[10px] font-black text-amber-600 uppercase tracking-widest mb-2">Dato Clave</h4>
                  <p className="text-amber-900 text-xs font-bold leading-snug">{exercise.keyData}</p>
                </div>
              )}
            </div>

            <div className="space-y-4">
               <div className="flex items-center justify-between px-4">
                  <h3 className="text-xs font-black text-slate-400 uppercase tracking-[0.2em] flex items-center gap-2">
                    <PenTool size={14} /> Registro en Libro Diario
                  </h3>
               </div>

               <div className="bg-slate-50 p-4 rounded-[2rem] border border-slate-200">
                  <table className="w-full">
                    <thead>
                      <tr className="text-[10px] uppercase tracking-widest text-slate-400 font-black">
                        <th className="p-4 text-left w-1/2">Cuenta PGC</th>
                        <th className="p-4 text-right">Debe</th>
                        <th className="p-4 text-right">Haber</th>
                        <th className="p-4 w-10"></th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {lines.map((line, idx) => (
                        <tr key={idx} className="group hover:bg-white/50 transition-colors">
                          <td className="p-2">
                            <SearchableAccountSelector 
                              accounts={PGC_ACCOUNTS}
                              value={line.accountId}
                              onChange={(val) => {
                                const nl = [...lines];
                                nl[idx].accountId = val;
                                setLines(nl);
                              }}
                              onAddManual={(acc) => {
                                onAddManualAccount?.(acc);
                                const nl = [...lines];
                                nl[idx].accountId = acc.id;
                                setLines(nl);
                              }}
                              placeholder="Selecciona cuenta..."
                              searchHint={exercise.desc}
                            />
                          </td>
                          <td className="p-2">
                            <input 
                              type="text"
                              value={line.debit}
                              onChange={(e) => {
                                const nl = [...lines];
                                nl[idx].debit = e.target.value;
                                setLines(nl);
                              }}
                              className="w-full text-right p-3 bg-white border border-slate-200 rounded-xl font-mono text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all"
                              placeholder="0,00"
                            />
                          </td>
                          <td className="p-2">
                            <input 
                              type="text"
                              value={line.credit}
                              onChange={(e) => {
                                const nl = [...lines];
                                nl[idx].credit = e.target.value;
                                setLines(nl);
                              }}
                              className="w-full text-right p-3 bg-white border border-slate-200 rounded-xl font-mono text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all"
                              placeholder="0,00"
                            />
                          </td>
                          <td className="p-2">
                            {lines.length > 2 && (
                              <button 
                                onClick={() => removeLine(idx)}
                                className="p-2 text-slate-300 hover:text-rose-500 transition-colors"
                              >
                                <Trash2 size={16} />
                              </button>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  
                  <div className="mt-4 flex justify-center">
                    <button 
                      onClick={addLine}
                      className="flex items-center gap-2 px-6 py-2 bg-white text-indigo-600 rounded-xl font-black text-[10px] uppercase tracking-widest border border-indigo-100 hover:bg-indigo-50 transition-all shadow-sm"
                    >
                      <Plus size={14} /> Añadir Línea
                    </button>
                  </div>
               </div>
            </div>

            <AnimatePresence>
              {feedback && (
                <motion.div 
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className={`mt-6 p-6 rounded-3xl border flex gap-4 ${
                    feedback.type === 'success' ? 'bg-emerald-50 border-emerald-100 text-emerald-800' : 'bg-rose-50 border-rose-100 text-rose-800'
                  }`}
                >
                  {feedback.type === 'success' ? <CheckCircle2 className="shrink-0" /> : <AlertCircle className="shrink-0" />}
                  <div>
                    <h4 className="font-black text-sm uppercase tracking-wide mb-1">
                      {feedback.type === 'success' ? '¡Excelente!' : 'Atención'}
                    </h4>
                    <p className="text-sm font-bold opacity-90">{feedback.message}</p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="mt-10 flex items-center justify-between border-t border-slate-100 pt-8">
              <button 
                onClick={prevExercise}
                disabled={currentIdx === 0}
                className="flex items-center gap-2 px-6 py-3 text-slate-400 font-black text-xs uppercase tracking-widest disabled:opacity-0 hover:text-slate-600 transition-colors"
              >
                <ChevronLeft size={18} /> Anterior
              </button>

              <button 
                onClick={validate}
                className="px-12 py-4 bg-indigo-600 text-white rounded-2xl font-black text-sm uppercase tracking-[0.2em] hover:bg-slate-900 transition-all flex items-center gap-2 shadow-xl hover:scale-[1.02] active:scale-95"
              >
                Validar Asiento <ArrowRight size={18} />
              </button>

              <button 
                onClick={nextExercise}
                disabled={currentIdx === PPE_EXERCISES.length - 1}
                className="flex items-center gap-2 px-6 py-3 text-slate-400 font-black text-xs uppercase tracking-widest disabled:opacity-0 hover:text-indigo-600 transition-colors"
              >
                Siguiente <ChevronRight size={18} />
              </button>
            </div>
          </motion.div>
          
          <AnalysisAndNormative uaId="UA17" />
        </div>
      </div>
    </div>
  );
}

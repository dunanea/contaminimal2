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
  FileText,
  Plus,
  ArrowRight,
  TrendingUp,
  Brain,
  AlertCircle,
  Gavel
} from 'lucide-react';
import PageBanner from './PageBanner';
import { PGC_ACCOUNTS } from '../constants/pgc';
import AnalysisAndNormative from './AnalysisAndNormative';

type Block = 1 | 2 | 3 | 4;

interface ReviewUA10Props {
  onComplete?: () => void;
}

export default function ReviewUA10({ onComplete }: ReviewUA10Props) {
  const [activeBlock, setActiveBlock] = useState<Block>(1);
  const [completedBlocks, setCompletedBlocks] = useState<Record<Block, boolean>>(() => {
    const saved = localStorage.getItem('contabilidad_ua10_blocks');
    return saved ? JSON.parse(saved) : { 1: false, 2: false, 3: false, 4: false };
  });

  React.useEffect(() => {
    localStorage.setItem('contabilidad_ua10_blocks', JSON.stringify(completedBlocks));
  }, [completedBlocks]);

  const allBlocksDone = Object.values(completedBlocks).every(v => v === true);

  const [showSolution, setShowSolution] = useState(false);
  const [selectedOptions, setSelectedOptions] = useState<Record<string, number>>({});

  const handleOptionSelect = (questionId: string, optionIndex: number) => {
    if (showSolution) return;
    setSelectedOptions(prev => ({ ...prev, [questionId]: optionIndex }));
  };

  const [journalEntry, setJournalEntry] = useState<{code: string, debit: number, credit: number}[]>([{code: '', debit: 0, credit: 0}]);
  const [entryError, setEntryError] = useState<string | null>(null);

  const addEntryRow = () => setJournalEntry([...journalEntry, {code: '', debit: 0, credit: 0}]);
  const removeEntryRow = (index: number) => setJournalEntry(journalEntry.filter((_, i) => i !== index));
  const updateEntryRow = (index: number, field: 'code' | 'debit' | 'credit', value: string | number) => {
    const newEntry = [...journalEntry];
    newEntry[index] = { ...newEntry[index], [field]: value };
    setJournalEntry(newEntry);
  };

  const validateJournalEntry = () => {
    // 2. Validación de cuadre y saldo
    const totalDebit = journalEntry.reduce((sum, row) => sum + row.debit, 0);
    const totalCredit = journalEntry.reduce((sum, row) => sum + row.credit, 0);
    
    if (Math.abs(totalDebit - totalCredit) > 0.01 || totalDebit === 0) {
      setEntryError('El asiento no está cuadrado o es nulo.');
      return;
    }

    // Validación inteligente basada en la solución de cada ejercicio
    const usedAccounts = journalEntry.map(e => e.code);
    const expectedEntry = currentExercise.solution.entry;
    
    // Verificar cuentas obligatorias de la solución
    for (const expectedLine of expectedEntry) {
      const row = journalEntry.find(r => r.code === expectedLine.code);
      if (!row) {
        setEntryError(`Falta una cuenta obligatoria: (${expectedLine.code}) ${expectedLine.name}`);
        return;
      }
      
      const expectedAmount = expectedLine.debit > 0 ? expectedLine.debit : expectedLine.credit;
      const actualAmount = expectedLine.debit > 0 ? row.debit : row.credit;
      
      if (Math.abs(actualAmount - expectedAmount) > 0.01) {
        const side = expectedLine.debit > 0 ? 'Debe' : 'Haber';
        setEntryError(`El importe en el ${side} de la cuenta (${expectedLine.code}) es incorrecto.`);
        return;
      }
    }

    setEntryError(null);
    setShowSolution(true);
  };

  const exercises = [
    {
      id: 1,
      level: 'Caso Real',
      type: 'entry',
      title: 'Ejercicio: Cierre del Impuesto sobre Beneficios (ContaPro, S.L.)',
      desc: 'ContaPro, S.L. presenta: Resultado contable 50.000€ | Dif. Permanentes (+): 2.000€ | Dif. Temporarias (-): 3.000€ | BINs a compensar: 5.000€ | Tipo: 25% | Pagos a cuenta (473): 8.000€.',
      objective: 'Sigue el orden lógico: 1. Ajusta el resultado contable (DP, DT y BINs) para hallar la Base Imponible. 2. Calcula las cuotas. 3. Registra el asiento reconociendo el activo diferido por DT.',
      accounts: ['6300', '6301', '4740', '479', '4745', '473', '4752'],
      questions: [
        {
          id: 'q10_1_1',
          label: 'PASO 1: ¿Cuál es la Base Imponible (Resultado Fiscal) final?',
          options: [
            { text: '50.000 €', isCorrect: false, justification: 'Incoherente. Debes aplicar los ajustes extracontables (DP y DT) y restar las BINs.' },
            { text: '44.000 €', isCorrect: true, justification: '¡Correcto! BI = 50.000 (RC) + 2.000 (DP) - 3.000 (DT) - 5.000 (BIN) = 44.000 €.' },
            { text: '47.000 €', isCorrect: false, justification: 'Error de cálculo. No has restado correctamente las diferencias temporarias o las BINs.' }
          ]
        },
        {
          id: 'q10_1_2',
          label: 'PASO 2: Calcula la Cuota Íntegra y la Diferencial.',
          options: [
            { text: 'C. Íntegra: 11.000 € | C. Diferencial: 3.000 € (A ingresar)', isCorrect: true, justification: 'Correcto! CI = 44.000 * 25% = 11.000 €. Diferencial = 11.000 - 8.000 (pagos a cuenta) = 3.000 € a pagar.' },
            { text: 'C. Íntegra: 11.000 € | C. Diferencial: 3.000 € (A devolver)', isCorrect: false, justification: 'Error. Si la cuota es 11.000 y has pagado 8.000, todavía debes ingresar 3.000 €.' }
          ]
        }
      ],
      solution: {
        calculation: 'BI = 44.000 € | C. Íntegra = 11.000 € | C. Diferencial = 3.000 € (A ingresar). El ajuste DT genera un activo diferido de 750 € (3.000 * 25%).',
        entry: [
          { code: '6300', name: 'Impuesto corriente', debit: 11000, credit: 0 },
          { code: '4740', name: 'Activos por dif. temp. deducibles', debit: 750, credit: 0 },
          { code: '6301', name: 'Impuesto diferido', debit: 0, credit: 750 },
          { code: '473', name: 'H.P. retenciones y pagos a cuenta', debit: 0, credit: 8000 },
          { code: '4752', name: 'H.P. acreedora por I.S.', debit: 0, credit: 3000 }
        ]
      }
    },
    {
      id: 2,
      level: 'Nivel Examen',
      type: 'entry',
      title: 'Ejercicio 2: Liquidación (Cuota > Pagos)',
      desc: 'Cuota líquida del impuesto: 20.000 € | Pagos a cuenta realizados durante el año (473): 15.000 €.',
      objective: 'Registra el asiento de liquidación reconociendo la deuda pendiente con Hacienda.',
      accounts: ['6300', '473', '4752'],
      questions: [],
      solution: {
        calculation: '20.000 (CI) - 15.000 (473) = 5.000 € a pagar.',
        entry: [
          { code: '6300', name: 'Impuesto corriente', debit: 20000, credit: 0 },
          { code: '473', name: 'H.P. retenciones y pagos a cuenta', debit: 0, credit: 15000 },
          { code: '4752', name: 'H.P. acreedora por I.S.', debit: 0, credit: 5000 }
        ]
      }
    },
    {
      id: 3,
      level: 'Nivel Examen',
      type: 'entry',
      title: 'Ejercicio 3: Liquidación con Resultado a Devolver',
      desc: 'Cuota líquida: 10.000 € | Pagos a cuenta realizados: 12.000 €.',
      objective: 'Gestiona el derecho de devolución ante la Hacienda Pública.',
      accounts: ['6300', '4709', '473'],
      questions: [],
      solution: {
        calculation: '10.000 (CI) - 12.000 (473) = -2.000 € (A devolver).',
        entry: [
          { code: '6300', name: 'Impuesto corriente', debit: 10000, credit: 0 },
          { code: '4709', name: 'H.P. deudora por devolución de I.S.', debit: 2000, credit: 0 },
          { code: '473', name: 'H.P. retenciones y pagos a cuenta', debit: 0, credit: 12000 }
        ]
      }
    },
    {
      id: 4,
      level: 'Maestría',
      type: 'entry',
      title: 'Ejercicio 4: Asiento Completo y Cierre Fiscal',
      desc: 'Cuota líquida: 8.000 € | Pagos a cuenta: 5.000 €.',
      objective: 'Registra el asiento contable completo para reflejar el gasto y la deuda fiscal.',
      accounts: ['6300', '473', '4752'],
      questions: [],
      solution: {
        calculation: 'Gasto = 8.000 | Pago previo = 5.000 | Deuda pendiente = 3.000 €',
        entry: [
          { code: '6300', name: 'Impuesto corriente', debit: 8000, credit: 0 },
          { code: '473', name: 'H.P. retenciones y pagos a cuenta', debit: 0, credit: 5000 },
          { code: '4752', name: 'HP acreedora por I.S.', debit: 0, credit: 3000 }
        ]
      }
    }
  ];

  const currentExercise = exercises[activeBlock - 1];

  const handleNext = () => {
    setCompletedBlocks(prev => ({ ...prev, [activeBlock]: true }));
    setShowSolution(false);
    setSelectedOptions({});
    setJournalEntry([{code: '', debit: 0, credit: 0}]);
    setEntryError(null);
    if (activeBlock < 4) {
      setActiveBlock((activeBlock + 1) as Block);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8 pb-20">
      <PageBanner 
        title="Casos Prácticos: Impuesto sobre Beneficios (UA10)" 
        subtitle="Domina la liquidación del Impuesto sobre Sociedades, ajustes fiscales y formulación de estados financieros." 
        icon={FileText} 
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
              <h3 className="text-2xl font-black tracking-tight">¡Cierre de Ciclo Completado!</h3>
              <p className="text-emerald-50 font-bold opacity-80 uppercase text-[10px] tracking-widest mt-1">Has finalizado con éxito la formación técnica avanzada</p>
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
        <h3 className="text-[9px] font-black uppercase tracking-widest text-slate-400 mb-4 text-center">Cierre del Ciclo Contable</h3>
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
                  <span className="text-[10px] font-bold text-slate-400">UA10: Impuesto sobre Beneficios</span>
                </div>
              </div>
              <div className={`w-12 h-12 ${currentExercise.level === 'Maestría' ? 'bg-amber-50 text-amber-600' : 'bg-indigo-50 text-indigo-600'} rounded-xl flex items-center justify-center`}>
                <FileText size={24} />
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

                <div className="p-6 bg-slate-50 border border-slate-100 rounded-2xl relative overflow-hidden group">
                  <div className="absolute top-0 left-0 w-1 h-full bg-indigo-600 opacity-20" />
                  <h4 className="text-xs font-black text-indigo-600 uppercase tracking-widest mb-3 flex items-center gap-2">
                    <Info size={14} /> Enunciado del Caso
                  </h4>
                  <p className="text-lg font-bold text-slate-800 leading-tight italic">
                    "{currentExercise.desc}"
                  </p>
                </div>

                <div className="p-6 bg-emerald-50/30 border border-emerald-100 rounded-2xl">
                  <h4 className="text-xs font-black text-emerald-600 uppercase tracking-widest mb-3 flex items-center gap-2">
                    <PenTool size={14} /> Objetivo de Estudio
                  </h4>
                  <p className="text-sm font-bold text-slate-700 leading-relaxed">
                    {currentExercise.objective}
                  </p>
                </div>

                <div className="p-6 bg-white border border-slate-200 rounded-2xl space-y-6">
                  <h4 className="text-xs font-black text-slate-900 uppercase tracking-widest flex items-center gap-2">
                    <PenTool size={14} className="text-indigo-600" /> 
                    {currentExercise.type === 'entry' ? 'Registrar en el Diario:' : 'Analiza y Responde:'}
                  </h4>
                  
                  {currentExercise.type === 'entry' ? (
                    <div className="space-y-6">
                      <div className="p-3 bg-amber-50 border border-amber-100 rounded-xl flex items-center gap-2 text-amber-700 text-[9px] font-bold">
                        <AlertCircle size={14} /> Importante: Selecciona solo las cuentas necesarias. Algunas cuentas sugeridas pueden ser distractores.
                      </div>
                      
                      {/* Preguntas de cálculo previas si existen */}
                      {currentExercise.questions.length > 0 && (
                        <div className="space-y-8 p-6 bg-slate-50 rounded-2xl border border-slate-100">
                          <h5 className="text-[9px] font-black text-indigo-600 uppercase tracking-widest mb-4 flex items-center gap-2">
                            <Calculator size={12} /> Cálculos Previos Obligatorios
                          </h5>
                          {currentExercise.questions.map((q: any) => (
                            <div key={q.id} className="space-y-4">
                              <p className="text-[11px] font-bold text-slate-700">{q.label}</p>
                              <div className="grid gap-2">
                                {q.options.map((opt: any, idx: number) => {
                                  const isSelected = selectedOptions[q.id] === idx;
                                  return (
                                    <button
                                      key={idx}
                                      onClick={() => handleOptionSelect(q.id, idx)}
                                      disabled={showSolution}
                                      className={`w-full text-left p-3 rounded-xl border-2 transition-all text-[10px] font-bold ${
                                        isSelected
                                          ? opt.isCorrect ? 'bg-emerald-50 border-emerald-500 text-emerald-700' : 'bg-rose-50 border-rose-500 text-rose-700'
                                          : 'bg-white border-slate-100 hover:border-indigo-200'
                                      }`}
                                    >
                                      {opt.text}
                                    </button>
                                  );
                                })}
                              </div>
                            </div>
                          ))}
                        </div>
                      )}

                      <div className="bg-slate-900 rounded-xl overflow-hidden shadow-2xl">
                        <table className="w-full text-slate-300 text-[10px]">
                          <thead>
                            <tr className="bg-slate-800 text-slate-400 font-black uppercase tracking-widest border-b border-slate-700">
                              <th className="px-4 py-3 text-left">Código / Cuenta</th>
                              <th className="px-4 py-3 text-right w-24">Debe</th>
                              <th className="px-4 py-3 text-right w-24">Haber</th>
                              <th className="px-4 py-3 w-10"></th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-800">
                            {journalEntry.map((row, idx) => (
                              <tr key={idx} className="group">
                                <td className="p-2">
                                  <select 
                                    value={row.code}
                                    disabled={showSolution}
                                    onChange={(e) => updateEntryRow(idx, 'code', e.target.value)}
                                    className="w-full bg-slate-800 border-none rounded-lg p-2 text-white font-bold focus:ring-1 focus:ring-indigo-500"
                                  >
                                    <option value="">Selecciona cuenta...</option>
                                    {currentExercise.accounts?.map(code => {
                                      const acc = PGC_ACCOUNTS.find(a => a.code === code);
                                      return <option key={code} value={code}>({code}) {acc?.name}</option>
                                    })}
                                  </select>
                                </td>
                                <td className="p-2">
                                  <input 
                                    type="number"
                                    value={row.debit || ''}
                                    disabled={showSolution}
                                    onChange={(e) => updateEntryRow(idx, 'debit', parseFloat(e.target.value) || 0)}
                                    className="w-full bg-slate-800 border-none rounded-lg p-2 text-emerald-400 font-mono font-bold text-right focus:ring-1 focus:ring-emerald-500"
                                  />
                                </td>
                                <td className="p-2">
                                  <input 
                                    type="number"
                                    value={row.credit || ''}
                                    disabled={showSolution}
                                    onChange={(e) => updateEntryRow(idx, 'credit', parseFloat(e.target.value) || 0)}
                                    className="w-full bg-slate-800 border-none rounded-lg p-2 text-rose-400 font-mono font-bold text-right focus:ring-1 focus:ring-rose-500"
                                  />
                                </td>
                                <td className="p-2">
                                  {!showSolution && journalEntry.length > 1 && (
                                    <button onClick={() => removeEntryRow(idx)} className="text-slate-500 hover:text-rose-500 transition-colors">
                                      <RotateCcw size={14} />
                                    </button>
                                  )}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                        {!showSolution && (
                          <button 
                            onClick={addEntryRow}
                            className="w-full py-3 bg-slate-800 hover:bg-slate-700 text-slate-400 font-black text-[9px] uppercase tracking-widest transition-all flex items-center justify-center gap-2"
                          >
                            <Plus size={12} /> Añadir Línea de Asiento
                          </button>
                        )}
                      </div>

                      {entryError && (
                        <div className="p-3 bg-rose-50 border border-rose-100 rounded-xl flex items-center gap-2 text-rose-600 text-[10px] font-bold">
                          <AlertCircle size={14} /> {entryError}
                        </div>
                      )}

                      {!showSolution && (
                        <button 
                          onClick={validateJournalEntry}
                          className="w-full py-4 bg-indigo-600 text-white rounded-xl font-black uppercase tracking-widest text-[10px] hover:bg-indigo-700 shadow-xl shadow-indigo-100 transition-all"
                        >
                          Registrar y Validar Asiento
                        </button>
                      )}
                    </div>
                  ) : (
                    <div className="space-y-8">
                      {currentExercise.questions.map((q: any) => (
                        <div key={q.id} className="space-y-4">
                          <p className="text-xs font-bold text-slate-600 pb-1 border-b border-slate-50">{q.label}</p>
                          <div className="grid gap-3">
                            {q.options.map((opt: any, idx: number) => {
                              const isSelected = selectedOptions[q.id] === idx;
                              
                              return (
                                <button
                                  key={idx}
                                  onClick={() => handleOptionSelect(q.id, idx)}
                                  // @ts-ignore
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

                      {!showSolution && (
                        <button 
                          onClick={() => setShowSolution(true)}
                          disabled={Object.keys(selectedOptions).length < currentExercise.questions.length}
                          className={`w-full py-4 rounded-xl font-black uppercase tracking-widest text-[10px] transition-all flex items-center justify-center gap-3 ${
                            Object.keys(selectedOptions).length < currentExercise.questions.length
                            ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
                            : 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-xl shadow-indigo-100'
                          }`}
                        >
                          Validar con el PGC <ChevronRight size={14} />
                        </button>
                      )}
                    </div>
                  )}

                  {showSolution && (
                    <div className="pt-6 border-t border-slate-100 animate-in fade-in slide-in-from-top-2 duration-500">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="w-8 h-8 bg-emerald-100 text-emerald-600 rounded-lg flex items-center justify-center">
                          <Trophy size={16} />
                        </div>
                        <h4 className="text-xs font-black text-emerald-900 uppercase tracking-widest">Resumen de Liquidación</h4>
                      </div>
                      
                      <div className="bg-emerald-50/50 p-4 rounded-xl border border-emerald-100 mb-6">
                        <p className="text-[11px] font-bold text-emerald-800 leading-relaxed italic">
                          "{currentExercise.solution.calculation}"
                        </p>
                      </div>

                      <div className="space-y-2">
                         <p className="text-[9px] font-black text-emerald-600 uppercase tracking-widest ml-1 mb-2">
                           Asiento Contable de Cierre:
                         </p>
                         {currentExercise.solution.entry.map((line: any, idx: number) => (
                           <div key={idx} className="flex items-center justify-between p-3 bg-white rounded-xl border border-emerald-100 shadow-sm text-[10px]">
                             <div className="flex items-center gap-3">
                               <span className="font-black text-indigo-600 w-8">{line.code}</span>
                               <span className="font-bold text-slate-700">{line.name}</span>
                             </div>
                             <div className="flex gap-4">
                               <div className="w-16 text-right font-mono font-bold text-slate-900">{line.debit > 0 ? `${line.debit} €` : '-'}</div>
                               <div className="w-16 text-right font-mono font-bold text-slate-900">{line.credit > 0 ? `${line.credit} €` : '-'}</div>
                             </div>
                           </div>
                         ))}
                      </div>

                      <button 
                        onClick={handleNext}
                        className="w-full mt-8 py-4 bg-slate-900 text-white rounded-xl font-black uppercase tracking-widest text-[10px] hover:bg-emerald-600 transition-all flex items-center justify-center gap-2"
                      >
                        {activeBlock === 4 ? 'Finalizar Práctica' : 'Siguiente Ejercicio'} <ArrowRight size={14} />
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
                      <Gavel className="text-indigo-400" size={24} />
                      <h3 className="font-black text-sm uppercase tracking-widest">Reglas Fiscales</h3>
                    </div>
                    <ul className="space-y-4">
                      {[
                        'El Impuesto sobre Sociedades es un gasto directo para la empresa.',
                        'Las retenciones y pagos a cuenta son anticipos que restan la deuda final.',
                        'La liquidación final solo contempla la deuda neta pendiente con el fisco.',
                        'Si hay exceso de pagos a cuenta, surge un derecho de devolución.'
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
                   <p className="text-[10px] font-black text-slate-800 uppercase tracking-widest mb-1">Dato Clave UA10</p>
                   <p className="text-[11px] font-bold text-indigo-600 leading-tight">
                     Las Cuentas Anuales son una unidad indivisible: Balance, PyG, ECPN, EFE y Memoria deben firmarse conjuntamente.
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
          className="bg-indigo-900 rounded-2xl p-10 text-center text-white shadow-2xl border border-white/10"
        >
          <Trophy size={64} className="mx-auto mb-6 text-indigo-300 shadow-indigo-500/50" />
          <h3 className="text-3xl font-black tracking-tight mb-2 uppercase">¡Analista Fiscal Certificado!</h3>
          <p className="text-indigo-200 font-medium mb-8 max-w-md mx-auto">Has completado con éxito todos los ejercicios de liquidación y formulación de cuentas anuales de la UA10.</p>
          
          <div className="max-w-xl mx-auto text-left mb-10 text-slate-900">
            <AnalysisAndNormative uaId="UA10" />
          </div>

          <div className="flex justify-center gap-4">
             <button 
               onClick={() => {
                 setActiveBlock(1);
                 setCompletedBlocks({ 1: false, 2: false, 3: false, 4: false });
                 setShowSolution(false);
                 setSelectedOptions({});
               }}
               className="px-10 py-4 bg-white text-indigo-900 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-slate-100 transition-all flex items-center gap-2"
             >
               <RotateCcw size={16} /> Reiniciar Ruta
             </button>
             <button 
               onClick={() => onComplete && onComplete()}
               className="px-10 py-4 bg-emerald-600 text-white rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-emerald-500 transition-all flex items-center gap-2 shadow-lg"
             >
               <Brain size={16} /> Finalizar UA10
             </button>
          </div>
        </motion.div>
      )}
    </div>
  );
}

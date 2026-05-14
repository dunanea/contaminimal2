import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Trophy, 
  BookOpen, 
  Calculator, 
  LineChart, 
  ShieldCheck, 
  ArrowRight, 
  CheckCircle2, 
  XCircle, 
  ChevronRight, 
  ChevronLeft,
  AlertCircle,
  Brain,
  Scale,
  RefreshCcw,
  GraduationCap
} from 'lucide-react';
import { Account, AccountType, JournalLine } from '../types';
import { FINAL_QUESTIONS, FINAL_PRACTICES, FinalQuestion, FinalPractice } from '../constants/finalEvaluation';
import { PGC_ACCOUNTS } from '../constants/pgc';
import { parseAccountingNumber } from '../utils/accounting';
import SearchableAccountSelector from './SearchableAccountSelector';

interface FinalEvaluationProps {
  accounts: Account[];
  onComplete: () => void;
  onAddManualAccount: (acc: Account) => void;
  isCompleted: boolean;
  totalProgress: number;
}

type Step = 'intro' | 'test' | 'practice-1' | 'practice-2' | 'results';

export default function FinalEvaluation({ accounts, onComplete, onAddManualAccount, isCompleted, totalProgress }: FinalEvaluationProps) {
  const [currentStep, setCurrentStep] = useState<Step>('intro');
  const [testAnswers, setTestAnswers] = useState<Record<string, string>>({});
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
  
  // Practice states
  const [practiceStep, setPracticeStep] = useState<number>(0);
  const [selectedOpType, setSelectedOpType] = useState<string>('');
  const [phase2Impacts, setPhase2Impacts] = useState<{ element: string; type: string; effect: string }[]>([]);
  const [practiceEntries, setPracticeEntries] = useState<JournalLine[]>([
    { accountId: '', debit: 0, credit: 0 },
    { accountId: '', debit: 0, credit: 0 }
  ]);
  const [practiceFeedback, setPracticeFeedback] = useState<string | null>(null);
  const [practiceResults, setPracticeResults] = useState<{ pr1: boolean; pr2: boolean }>({ pr1: false, pr2: false });

  const handleManualAccount = (newAccount: Account, lineIndex: number) => {
    onAddManualAccount(newAccount);
    
    const newLines = [...practiceEntries];
    newLines[lineIndex].accountId = newAccount.id;
    setPracticeEntries(newLines);
  };

  const isLocked = totalProgress < 80 && !isCompleted;

  const handleStart = () => setCurrentStep('test');

  const handleAnswerQuestion = (questionId: string, optionId: string) => {
    setTestAnswers(prev => ({ ...prev, [questionId]: optionId }));
    if (currentQuestionIdx < FINAL_QUESTIONS.length - 1) {
      setTimeout(() => setCurrentQuestionIdx(idx => idx + 1), 300);
    }
  };

  const calculateTestScore = () => {
    let correct = 0;
    FINAL_QUESTIONS.forEach(q => {
      if (testAnswers[q.id] === q.correctOptionId) correct++;
    });
    return correct;
  };

  const testScore = calculateTestScore();
  const testPercent = (testScore / FINAL_QUESTIONS.length) * 100;

  // Practice logic
  const currentPractice = currentStep === 'practice-1' ? FINAL_PRACTICES[0] : FINAL_PRACTICES[1];

  const resetPracticeState = () => {
    setPracticeStep(0);
    setSelectedOpType('');
    setPhase2Impacts([]);
    setPracticeEntries([
      { accountId: '', debit: 0, credit: 0 },
      { accountId: '', debit: 0, credit: 0 }
    ]);
    setPracticeFeedback(null);
  };

  const validateImpacts = () => {
    // Basic validation: user must have selected at least 2 impacts for complex entries
    if (phase2Impacts.length < 2) {
      setPracticeFeedback('Debes identificar al menos dos elementos patrimoniales afectados.');
      return false;
    }
    return true;
  };

  const validateEntry = (practice: FinalPractice) => {
    const userDebitCodes = practiceEntries
      .filter(l => (parseAccountingNumber(l.debit) || 0) > 0)
      .map(l => accounts.find(a => a.id === l.accountId)?.code)
      .sort();
    
    const userCreditCodes = practiceEntries
      .filter(l => (parseAccountingNumber(l.credit) || 0) > 0)
      .map(l => accounts.find(a => a.id === l.accountId)?.code)
      .sort();

    const expectedDebits = practice.expectedEntries.debit.map(d => d.code).sort();
    const expectedCredits = practice.expectedEntries.credit.map(c => c.code).sort();

    // Check codes match
    const codesMatch = 
      JSON.stringify(userDebitCodes) === JSON.stringify(expectedDebits) &&
      JSON.stringify(userCreditCodes) === JSON.stringify(expectedCredits);

    // Check balance
    const totalDebit = practiceEntries.reduce((sum, l) => sum + (parseAccountingNumber(l.debit) || 0), 0);
    const totalCredit = practiceEntries.reduce((sum, l) => sum + (parseAccountingNumber(l.credit) || 0), 0);
    const isBalanced = Math.abs(totalDebit - totalCredit) < 0.01 && totalDebit > 0;

    if (!codesMatch) {
      if (isBalanced) {
        setPracticeFeedback(`Buen trabajo cuadrando el asiento. Ten en cuenta que algunas cuentas no estaban previstas en el ejercicio, revisa si son adecuadas según el caso. ${practice.feedback}`);
      } else {
        setPracticeFeedback(`Cuenta no prevista en el ejercicio. Revisa si es adecuada según el caso. ${practice.feedback}`);
      }
    }

    if (!isBalanced) {
      setPracticeFeedback('El asiento no está cuadrado. El Debe debe ser igual al Haber.');
      return false;
    }

    // Nature validation logic
    for (const line of practiceEntries) {
      const account = accounts.find(a => a.id === line.accountId);
      if (!account) continue;

      const code = account.code;
      const isCorrectionExpense = ['606', '607', '608', '609'].some(pre => code.startsWith(pre));
      const isCorrectionRevenue = ['706', '708', '709'].some(pre => code.startsWith(pre));
      
      const isDeudora = code.startsWith('2') || code.startsWith('3') || code.startsWith('43') || code.startsWith('44') || code.startsWith('57') || code.startsWith('6') || isCorrectionRevenue;
      const isAcreedora = code.startsWith('1') || code.startsWith('40') || code.startsWith('41') || code.startsWith('47') || code.startsWith('52') || code.startsWith('7');
      
      const effectiveNature = (isDeudora && !isCorrectionExpense) ? 'Deudora' : 'Acreedora';
      const isCompensadora = code.startsWith('28') || code.startsWith('29') || code.startsWith('121') || code.startsWith('61') || ['470', '472', '473', '474'].includes(code) || isCorrectionExpense || isCorrectionRevenue;

      // Simplificamos la detección de saldo inverso en la evaluación final (solo avisar si es muy evidente)
      // En un ejercicio de asiento único, el balance es simplemente el movimiento.
      const movement = (parseAccountingNumber(line.debit) || 0) - (parseAccountingNumber(line.credit) || 0);
      
      if (effectiveNature === 'Deudora' && !isCompensadora && movement < -0.01) {
         setPracticeFeedback(`Atención: La cuenta ${account.name} es de naturaleza Deudora pero presenta un saldo inverso.`);
      } else if (effectiveNature === 'Acreedora' && !isCompensadora && movement > 0.01) {
         setPracticeFeedback(`Atención: La cuenta ${account.name} es de naturaleza Acreedora pero presenta un saldo inverso.`);
      }

      if (account.code === '100' && movement > 0.01) {
        setPracticeFeedback(`Atención: La cuenta (100) Capital Social es de naturaleza Acreedora pero presenta un saldo inverso.`);
      }
    }

    return true;
  };

  const handleFinishPractice = () => {
    if (validateEntry(currentPractice)) {
      if (currentStep === 'practice-1') {
        setPracticeResults(prev => ({ ...prev, pr1: true }));
        setCurrentStep('practice-2');
        resetPracticeState();
      } else {
        setPracticeResults(prev => ({ ...prev, pr2: true }));
        setCurrentStep('results');
      }
    }
  };

  const isApto = testPercent >= 70 && practiceResults.pr1 && practiceResults.pr2;

  const getFeedbackByBlock = () => {
    const blockScores: Record<string, { correct: number; total: number }> = {};
    FINAL_QUESTIONS.forEach(q => {
      if (!blockScores[q.block]) blockScores[q.block] = { correct: 0, total: 0 };
      blockScores[q.block].total++;
      if (testAnswers[q.id] === q.correctOptionId) {
        blockScores[q.block].correct++;
      }
    });

    const weakBlocks = Object.entries(blockScores)
      .filter(([_, score]) => (score.correct / score.total) < 0.7)
      .map(([name, _]) => name);

    return weakBlocks;
  };

  if (isLocked) {
    return (
      <div className="max-w-4xl mx-auto py-12 px-4 text-center">
        <div className="bg-white rounded-3xl p-12 shadow-sm border border-slate-200">
          <div className="w-20 h-20 bg-slate-100 rounded-2xl flex items-center justify-center mx-auto mb-6 text-slate-400">
            <Lock size={40} />
          </div>
          <h2 className="text-3xl font-black text-slate-800 mb-4">Evaluación Final Bloqueada</h2>
          <p className="text-slate-600 mb-8 max-w-lg mx-auto leading-relaxed">
            Para acceder a la evaluación final y validar tus conocimientos globales, 
            debes completar al menos el **80% del curso**.
          </p>
          <div className="inline-flex items-center gap-4 bg-slate-50 px-6 py-3 rounded-2xl border border-slate-100">
            <div className="flex-1 h-3 bg-slate-200 rounded-full w-48 overflow-hidden">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: `${totalProgress}%` }}
                className="h-full bg-indigo-500 rounded-full"
              />
            </div>
            <span className="text-sm font-bold text-slate-700">{totalProgress}% completado</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto py-8 px-4">
      <AnimatePresence mode="wait">
        {currentStep === 'intro' && (
          <motion.div 
            key="intro"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="bg-white rounded-3xl p-10 shadow-sm border border-slate-100 overflow-hidden relative"
          >
            <div className="absolute top-0 right-0 p-8 opacity-5">
              <Trophy size={140} />
            </div>
            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 bg-indigo-50 text-indigo-700 px-4 py-2 rounded-full text-sm font-bold mb-6">
                <ShieldCheck size={18} />
                CERTIFICACIÓN FINAL
              </div>
              <h1 className="text-4xl font-black text-slate-900 mb-6 leading-tight">
                Validación Global de Razonamiento Contable (UA1–UA24)
              </h1>
              <p className="text-slate-600 text-lg mb-8 leading-relaxed max-w-2xl">
                Has llegado al final del camino. Esta evaluación no busca que recuerdes códigos de memoria, 
                sino que demuestres que **comprendes la lógica** que mueve a las empresas.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
                <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 italic">
                  <p className="text-slate-700 font-medium">
                    "Aquí se valida si comprendes la contabilidad, no si la recuerdas."
                  </p>
                </div>
                <div className="flex flex-col justify-center space-y-3">
                  <div className="flex items-center gap-3 text-slate-700 font-bold">
                    <CheckCircle2 className="text-emerald-500" size={20} />
                    <span>12 Preguntas de Lógica</span>
                  </div>
                  <div className="flex items-center gap-3 text-slate-700 font-bold">
                    <CheckCircle2 className="text-emerald-500" size={20} />
                    <span>2 Supuestos Prácticos</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <button 
                  onClick={handleStart}
                  className="bg-indigo-600 text-white font-bold px-8 py-4 rounded-2xl shadow-lg shadow-indigo-200 hover:bg-indigo-700 transition-all flex items-center justify-center gap-2"
                >
                  Comenzar Evaluación
                  <ArrowRight size={20} />
                </button>
              </div>
            </div>
          </motion.div>
        )}

        {currentStep === 'test' && (
          <motion.div 
            key="test"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-8"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-2xl font-black text-slate-800">Fase 1: Razonamiento Teórico</h2>
                <p className="text-slate-500">Bloque: {FINAL_QUESTIONS[currentQuestionIdx].block} ({FINAL_QUESTIONS[currentQuestionIdx].uaRange})</p>
              </div>
              <div className="bg-white px-4 py-2 rounded-xl border border-slate-200 flex items-center gap-3">
                <div className="h-2 w-32 bg-slate-100 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-indigo-500 transition-all duration-500" 
                    style={{ width: `${((currentQuestionIdx + 1) / FINAL_QUESTIONS.length) * 100}%` }}
                  />
                </div>
                <span className="text-xs font-black text-slate-500 tracking-widest">
                  {currentQuestionIdx + 1} / {FINAL_QUESTIONS.length}
                </span>
              </div>
            </div>

            <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm min-h-[300px] flex flex-col justify-center">
              <h3 className="text-xl font-bold text-slate-800 mb-8 leading-relaxed">
                {FINAL_QUESTIONS[currentQuestionIdx].text}
              </h3>
              
              <div className="grid grid-cols-1 gap-4">
                {FINAL_QUESTIONS[currentQuestionIdx].options.map(option => {
                  const isSelected = testAnswers[FINAL_QUESTIONS[currentQuestionIdx].id] === option.id;
                  return (
                    <button
                      key={option.id}
                      onClick={() => handleAnswerQuestion(FINAL_QUESTIONS[currentQuestionIdx].id, option.id)}
                      className={`text-left p-5 rounded-2xl border transition-all text-sm font-medium leading-relaxed ${
                        isSelected 
                          ? 'bg-indigo-600 border-indigo-600 text-white shadow-md shadow-indigo-100'
                          : 'bg-white border-slate-200 text-slate-700 hover:border-indigo-300 hover:bg-indigo-50/50'
                      }`}
                    >
                      <span className="inline-block w-8 font-black opacity-40 uppercase">{option.id})</span>
                      {option.text}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex justify-between items-center">
              <div className="flex gap-4">
                <button 
                  onClick={() => setCurrentQuestionIdx(i => Math.max(0, i - 1))}
                  disabled={currentQuestionIdx === 0}
                  className="p-4 rounded-2xl border border-slate-200 text-slate-500 hover:bg-slate-50 disabled:opacity-0 transition-all font-bold flex items-center gap-2"
                >
                  <ChevronLeft size={20} />
                  Anterior
                </button>
                
                <button 
                  onClick={() => {
                    // Pre-fill answers with dummy to allow progression if needed, 
                    // or just switch step. The logic check uses keys length.
                    setCurrentStep('practice-1');
                  }}
                  className="p-4 rounded-2xl border border-dashed border-slate-200 text-slate-400 hover:text-indigo-400 font-bold text-xs uppercase tracking-widest transition-all"
                >
                  Saltar a la Práctica
                </button>
              </div>
              
              {Object.keys(testAnswers).length === FINAL_QUESTIONS.length && (
                <button 
                  onClick={() => setCurrentStep('practice-1')}
                  className="bg-emerald-500 text-white font-bold px-8 py-4 rounded-2xl shadow-lg shadow-emerald-100 hover:bg-emerald-600 transition-all flex items-center gap-2"
                >
                  Siguiente Fase: Práctica
                  <ChevronRight size={20} />
                </button>
              )}
            </div>
          </motion.div>
        )}

        {(currentStep === 'practice-1' || currentStep === 'practice-2') && (
          <motion.div 
            key={currentStep}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-8"
          >
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-2xl font-black text-slate-800">
                  Fase {currentStep === 'practice-1' ? '2' : '3'}: Aplicación Práctica
                </h2>
                <p className="text-slate-500">{currentPractice.title}</p>
              </div>
              <div className="flex gap-1">
                {[0, 1, 2].map(s => (
                  <div key={s} className={`w-3 h-3 rounded-full ${practiceStep >= s ? 'bg-indigo-500' : 'bg-slate-200'}`} />
                ))}
              </div>
            </div>

            <div className="bg-indigo-900 text-indigo-50 p-8 rounded-3xl relative overflow-hidden shadow-xl border border-indigo-800">
              <div className="absolute top-0 right-0 p-4 opacity-10">
                <Calculator size={80} />
              </div>
              <p className="text-sm font-black tracking-widest text-indigo-300 uppercase mb-2">SUPUESTO PRÁCTICO</p>
              <p className="text-xl leading-relaxed italic">
                "{currentPractice.description}"
              </p>
            </div>

            {/* Practice Step: Libro Diario (Direct) */}
            <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm">
              <div className="space-y-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-indigo-100 text-indigo-600 rounded-xl flex items-center justify-center">
                    <Calculator size={20} />
                  </div>
                  <h3 className="text-lg font-bold text-slate-800">Registro en el Libro Diario</h3>
                </div>
                
                <div className="space-y-4">
                  <div className="grid grid-cols-12 gap-3 text-[10px] font-black text-slate-400 tracking-widest uppercase pb-2 border-b border-slate-100">
                    <div className="col-span-8">Cuenta Contable</div>
                    <div className="col-span-2 text-right">Debe</div>
                    <div className="col-span-2 text-right">Haber</div>
                  </div>
                  
                  {practiceEntries.map((line, idx) => (
                    <div key={idx} className="grid grid-cols-12 gap-3 items-center group">
                      <div className="col-span-8">
                        <SearchableAccountSelector
                          accounts={accounts}
                          value={line.accountId}
                          onChange={(val) => {
                            const newLines = [...practiceEntries];
                            newLines[idx].accountId = val;
                            setPracticeEntries(newLines);
                          }}
                          onAddManual={(acc) => handleManualAccount(acc, idx)}
                        />
                      </div>
                      <div className="col-span-2">
                        <input
                          type="text"
                          value={line.debit || ''}
                          onChange={(e) => {
                            const newLines = [...practiceEntries];
                            newLines[idx].debit = Number(e.target.value);
                            setPracticeEntries(newLines);
                          }}
                          className="w-full h-11 bg-slate-50 border border-slate-200 rounded-xl text-right text-sm font-bold focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
                        />
                      </div>
                      <div className="col-span-2">
                        <input
                          type="text"
                          value={line.credit || ''}
                          onChange={(e) => {
                            const newLines = [...practiceEntries];
                            newLines[idx].credit = Number(e.target.value);
                            setPracticeEntries(newLines);
                          }}
                          className="w-full h-11 bg-slate-50 border border-slate-200 rounded-xl text-right text-sm font-bold focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
                        />
                      </div>
                    </div>
                  ))}
                </div>

                <button 
                  onClick={() => setPracticeEntries([...practiceEntries, { accountId: '', debit: 0, credit: 0 }])}
                  className="text-xs font-black text-indigo-600 uppercase tracking-widest hover:text-indigo-700 transition-colors"
                >
                  + Añadir línea
                </button>

                {practiceFeedback && (
                  <div className="bg-red-50 text-red-700 p-4 rounded-xl border border-red-100 flex items-start gap-3">
                    <AlertCircle size={18} className="shrink-0 mt-0.5" />
                    <p className="text-sm font-medium">{practiceFeedback}</p>
                  </div>
                )}

                <div className="pt-6 border-t border-slate-100 flex justify-end items-center">
                  <button 
                    onClick={handleFinishPractice}
                    className="bg-emerald-500 text-white px-8 py-4 rounded-2xl font-bold shadow-lg shadow-emerald-100"
                  >
                    Finalizar Caso y Continuar
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {currentStep === 'results' && (
          <motion.div 
            key="results"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="space-y-8"
          >
            <div className={`rounded-3xl p-10 border shadow-2xl relative overflow-hidden ${
              isApto ? 'bg-white border-emerald-100' : 'bg-white border-red-100'
            }`}>
              <div className="absolute top-0 right-0 p-8 opacity-10">
                {isApto ? <GraduationCap size={160} className="text-emerald-500" /> : <XCircle size={160} className="text-red-500" />}
              </div>

              <div className="relative z-10 text-center max-w-2xl mx-auto">
                <div className={`w-24 h-24 rounded-full mx-auto flex items-center justify-center mb-6 shadow-lg ${
                  isApto ? 'bg-emerald-500 text-white' : 'bg-red-500 text-white'
                }`}>
                  {isApto ? <Trophy size={48} /> : <Calculator size={48} />}
                </div>

                <h2 className="text-4xl font-black text-slate-800 mb-2">
                  {isApto ? '¡ENHORABUENA! ERES APTO' : 'NO APTO'}
                </h2>
                <p className="text-slate-500 text-lg mb-8">
                  {isApto 
                    ? 'Has demostrado una comprensión sólida de los fundamentos y la práctica contable.' 
                    : 'Aún necesitas consolidar algunos conceptos de razonamiento contable.'}
                </p>

                <div className="grid grid-cols-2 gap-4 mb-8">
                  <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Teoría</p>
                    <p className={`text-2xl font-black ${testPercent >= 70 ? 'text-emerald-600' : 'text-red-600'}`}>{testScore}/12</p>
                  </div>
                  <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Práctica</p>
                    <p className={`text-2xl font-black ${practiceResults.pr1 && practiceResults.pr2 ? 'text-emerald-600' : 'text-red-600'}`}>
                      {practiceResults.pr1 && practiceResults.pr2 ? '100%' : 'Incompleta'}
                    </p>
                  </div>
                </div>

                {!isApto && (
                  <div className="bg-red-50 p-6 rounded-2xl border border-red-100 text-left mb-8">
                    <div className="flex items-center gap-3 mb-3">
                      <Brain size={20} className="text-red-500" />
                      <h4 className="font-bold text-red-800">Puntos de Mejora Detectados:</h4>
                    </div>
                    <ul className="space-y-2">
                      {getFeedbackByBlock().map(block => (
                        <li key={block} className="flex items-center gap-2 text-sm text-red-700">
                          <div className="w-1.5 h-1.5 rounded-full bg-red-400 shrink-0" />
                          Repasar bloque: **{block}**
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  {isApto ? (
                    <button 
                      onClick={() => {
                        onComplete();
                        window.location.reload();
                      }}
                      className="bg-indigo-600 text-white font-bold px-10 py-5 rounded-2xl shadow-xl shadow-indigo-100 hover:bg-indigo-700 transition-all flex items-center justify-center gap-2"
                    >
                      Finalizar y Guardar Progreso
                    </button>
                  ) : (
                    <button 
                      onClick={() => {
                        setCurrentStep('intro');
                        setTestAnswers({});
                        setCurrentQuestionIdx(0);
                        resetPracticeState();
                        setPracticeResults({ pr1: false, pr2: false });
                      }}
                      className="bg-slate-800 text-white font-bold px-10 py-5 rounded-2xl shadow-xl shadow-slate-100 hover:bg-slate-900 transition-all flex items-center justify-center gap-2"
                    >
                      <RefreshCcw size={20} />
                      Reintentar Evaluación
                    </button>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function Lock({ size }: { size: number }) {
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      width={size} 
      height={size} 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round"
    >
      <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </svg>
  );
}

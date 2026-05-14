import PageBanner from './PageBanner';
import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ClipboardList, 
  CheckCircle2, 
  AlertCircle, 
  Plus, 
  Trash2, 
  ArrowRight,
  Info,
  Trophy,
  Layers,
  HelpCircle,
  ChevronRight,
  RotateCcw,
  BookOpen,
  Calculator,
  Scale as ScaleIcon,
  ArrowUpRight,
  ArrowDownRight,
  Lightbulb
} from 'lucide-react';
import { AccountType, Exercise, Account } from '../types';
import { PGC_ACCOUNTS } from '../constants/pgc';
import SearchableAccountSelector from './SearchableAccountSelector';
import ReviewExerciseVisualizer from './ReviewExerciseVisualizer';
import { parseAccountingNumber } from '../utils/accounting';
import { PRELOADED_EXERCISES } from '../constants/exercises';

interface PracticeLine {
  id: string;
  accountCode: string;
  accountName: string;
  debit: number;
  credit: number;
}

interface PracticeEntry {
  id: string;
  description: string;
  lines: PracticeLine[];
}

interface Topic {
  id: number;
  title: string;
  explanation: string;
  points: string[];
  keyIdea: string;
}

interface ModuleQuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

const PATRIMONIO_DATA = {
  company: "Digital Work S.L.",
  items: [
    { name: "Ordenadores", value: 8000, type: "Bien (Activo)" },
    { name: "Dinero en banco", value: 6000, type: "Bien (Activo)" },
    { name: "Mobiliario", value: 2000, type: "Bien (Activo)" },
    { name: "Clientes", value: 3000, type: "Derecho (Activo)" },
    { name: "Proveedores", value: 2500, type: "Obligación (Pasivo)" },
    { name: "Préstamo bancario L/P", value: 5000, type: "Obligación (Pasivo)" },
  ],
  correctActivo: 19000,
  correctPasivo: 7500,
  correctNeto: 11500
};

const PATRIMONIO_QUIZ: ModuleQuizQuestion[] = [
  {
    id: 101,
    question: "¿Cuál es el total del Activo?",
    options: ["16.000 €", "19.000 €", "17.000 €"],
    correctIndex: 1,
    explanation: "Sumamos Bienes (8.000 + 6.000 + 2.000) y Derechos (3.000) = 19.000 €."
  },
  {
    id: 102,
    question: "¿Cuál es el total del Pasivo?",
    options: ["7.500 €", "6.500 €", "8.000 €"],
    correctIndex: 0,
    explanation: "Sumamos Obligaciones: Proveedores (2.500) + Préstamo (5.000) = 7.500 €."
  },
  {
    id: 103,
    question: "¿Cuál es el Patrimonio Neto?",
    options: ["11.500 €", "10.500 €", "12.000 €"],
    correctIndex: 0,
    explanation: "Aplicamos la ecuación: Activo (19.000) - Pasivo (7.500) = 11.500 €."
  }
];

const QUIZ_QUESTIONS: ModuleQuizQuestion[] = [
  {
    id: 1,
    question: "Cuando una empresa compra un ordenador, ¿qué tipo de cuenta es?",
    options: ["Gasto", "Activo", "Pasivo"],
    correctIndex: 1,
    explanation: "El ordenador es un bien duradero que la empresa controla para su actividad, por lo tanto es un Activo (de larga duración)."
  },
  {
    id: 2,
    question: "Si parte del pago queda pendiente en la compra de inmovilizado, ¿qué aparece?",
    options: ["Un ingreso", "Un activo", "Una deuda"],
    correctIndex: 2,
    explanation: "Al dejar algo a deber, nace una obligación de pago, es decir, una Deuda (Pasivo)."
  },
  {
    id: 3,
    question: "¿Dónde se registra el aumento de valor del inmovilizado (Activo)?",
    options: ["En el Debe", "En el Haber"],
    correctIndex: 0,
    explanation: "Las cuentas de Activo aumentan su valor registrando importes en el Debe."
  },
  {
    id: 4,
    question: "¿La cuenta 'Proveedores de Inmovilizado' es de naturaleza?",
    options: ["Activo", "Pasivo", "Gasto"],
    correctIndex: 1,
    explanation: "Representa una obligación de pago con suministradores de bienes duraderos, por tanto es Pasivo."
  },
  {
    id: 5,
    question: "¿Qué ocurre en la ecuación del balance tras comprar inmovilizado a crédito?",
    options: ["Solo cambia el activo", "Aumenta el activo y el pasivo", "Disminuye el patrimonio neto"],
    correctIndex: 1,
    explanation: "Aumenta el activo (el bien) y aumenta el pasivo (la deuda). El equilibrio se mantiene."
  }
];

import AnalysisAndNormative from './AnalysisAndNormative';

interface ReviewExercisesProps {
  onAddManualAccount?: (acc: Account) => void;
  onCompleteExercise?: (id: string) => void;
  onComplete?: () => void;
  completedExerciseIds?: string[];
}

export default function ReviewExercises({ onAddManualAccount, onCompleteExercise, onComplete, completedExerciseIds = [] }: ReviewExercisesProps) {
  const [selectedLevel, setSelectedLevel] = useState<0 | 1 | 2 | 3 | 4>(0);
  const [activeExerciseIndex, setActiveExerciseIndex] = useState(0);
  const [isReadyToComplete, setIsReadyToComplete] = useState(false);

  // Quiz state
  const [quizAnswers, setQuizAnswers] = useState<Record<string | number, number>>({});
  const [quizResults, setQuizResults] = useState<Record<string | number, boolean>>({});

  // Level 0 Specific State
  const [level0Mode, setLevel0Mode] = useState<'learning' | 'evaluation'>('learning');
  const [level0Inputs, setLevel0Inputs] = useState({ activo: '', pasivo: '', neto: '' });
  const [level0Checked, setLevel0Checked] = useState(false);
  const [attempts, setAttempts] = useState(0);
  
  const currentExercise = useMemo(() => {
    if (selectedLevel === 0) {
      return {
        id: 'ex-patrimonio-0',
        title: 'Maestría en Patrimonio',
        level: 0 as any,
        description: 'Clasificación de elementos patrimoniales y equilibrio del balance.',
        tasks: ['Clasificar correctamente todos los elementos', 'Calcular el total del Activo', 'Calcular el total del Pasivo', 'Determinar el Patrimonio Neto']
      };
    }
    if (selectedLevel === 4) {
      return {
        id: 'ex-logica-4',
        title: 'Test de Lógica Contable',
        level: 2 as any, // Visual level 2
        description: 'Evaluación de conceptos avanzados de inmovilizado y dinámica de cuentas.',
        tasks: ['Responder correctamente todas las preguntas del test']
      };
    }
    const combined = [...(PRELOADED_EXERCISES || [])].sort((a, b) => {
      const uaNumA = parseInt(a.ua?.replace(/\D/g, '') || '0');
      const uaNumB = parseInt(b.ua?.replace(/\D/g, '') || '0');
      if (uaNumA !== uaNumB) return uaNumA - uaNumB;
      return (a.level || 0) - (b.level || 0);
    });
    const levelExercises = combined.filter(ex => ex.level === selectedLevel && ex.ua === 'UA1');
    return levelExercises[activeExerciseIndex] || levelExercises[0];
  }, [selectedLevel, activeExerciseIndex]);

  const isCompleted = useMemo(() => completedExerciseIds.includes(currentExercise.id), [completedExerciseIds, currentExercise.id]);

  // entries state isolated per exercise
  const [allEntries, setAllEntries] = useState<Record<string, PracticeEntry[]>>(() => {
    const saved = localStorage.getItem('review_exercises_entries');
    const parsed = saved ? JSON.parse(saved) : {};
    Object.keys(parsed).forEach(exId => {
      parsed[exId].forEach((entry: PracticeEntry) => {
        entry.lines.forEach((line: any) => {
          const pgcMatch = PGC_ACCOUNTS.find(p => p.code === line.accountCode);
          if (pgcMatch) {
            line.accountName = pgcMatch.name;
          } else if (line.accountName && line.accountName.startsWith('Cuenta manual ')) {
            line.accountName = `Cuenta ${line.accountCode}`;
          }
        });
      });
    });
    return parsed;
  });

  const [manualAccounts, setManualAccounts] = useState<Record<string, Account[]>>(() => {
    const saved = localStorage.getItem('review_exercise_manual_accounts');
    const parsed = saved ? JSON.parse(saved) : {};
    Object.keys(parsed).forEach(exId => {
      parsed[exId] = (parsed[exId] || []).map((acc: Account) => {
        const pgcMatch = PGC_ACCOUNTS.find(p => p.code === acc.code);
        if (pgcMatch) {
          return { ...acc, name: pgcMatch.name };
        }
        if (acc.name.startsWith('Cuenta manual ')) {
           return { ...acc, name: `Cuenta ${acc.code}` };
        }
        return acc;
      });
    });
    return parsed;
  });

  React.useEffect(() => {
    localStorage.setItem('review_exercise_manual_accounts', JSON.stringify(manualAccounts));
  }, [manualAccounts]);

  const entries = useMemo(() => {
    return allEntries[currentExercise.id] || [
      { id: '1', description: 'Primer asiento', lines: [{ id: 'l1', accountCode: '', accountName: '(---) Selecciona una cuenta', debit: 0, credit: 0 }] }
    ];
  }, [allEntries, currentExercise.id]);

  const setEntries = (newEntries: PracticeEntry[] | ((prev: PracticeEntry[]) => PracticeEntry[])) => {
    setAllEntries(prev => {
      const current = prev[currentExercise.id] || [
        { id: '1', description: 'Primer asiento', lines: [{ id: 'l1', accountCode: '', accountName: '(---) Selecciona una cuenta', debit: 0, credit: 0 }] }
      ];
      const updated = typeof newEntries === 'function' ? newEntries(current) : newEntries;
      const newState = { ...prev, [currentExercise.id]: updated };
      localStorage.setItem('review_exercises_entries', JSON.stringify(newState));
      return newState;
    });
  };

  const [activeLine, setActiveLine] = useState<{ entryId: string, lineId: string } | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [warning, setWarning] = useState<string | null>(null);
  const [showVisualizer, setShowVisualizer] = useState(false);
  const [showJustification, setShowJustification] = useState(false);
  const [practiceMode, setPracticeMode] = useState<'learning' | 'evaluation'>('learning');

  const balances = useMemo(() => {
    const accBalances: Record<string, { totalDebit: number; totalCredit: number }> = {};
    entries.forEach(entry => {
      entry.lines.forEach(line => {
        if (!line.accountCode) return;
        if (!accBalances[line.accountCode]) accBalances[line.accountCode] = { totalDebit: 0, totalCredit: 0 };
        accBalances[line.accountCode].totalDebit += (Number(line.debit) || 0);
        accBalances[line.accountCode].totalCredit += (Number(line.credit) || 0);
      });
    });
    return accBalances;
  }, [entries]);

  const { totalAssets, totalLiabilities, totalEquity, resultValue, saldoCaja, saldoBanco } = useMemo(() => {
    const codes = Object.keys(balances);
    let assets = 0, liabilities = 0, equityBase = 0, revenues = 0, expenses = 0;
    let currentCaja = 0, currentBanco = 0;

    codes.forEach(code => {
      const manual = (manualAccounts[currentExercise.id] || []).find(a => a.code === code);
      const standard = PGC_ACCOUNTS.find(a => a.code === code);
      const acc = manual || standard;
      const data = balances[code];
      const diff = data.totalDebit - data.totalCredit;

      if (code === '570' || (acc?.source === 'manual' && acc.code === '570')) currentCaja = diff;
      if (code === '572' || (acc?.source === 'manual' && acc.code === '572')) currentBanco = diff;

      if (acc?.type === AccountType.ASSET) assets += diff;
      else if (acc?.type === AccountType.LIABILITY) liabilities += -diff;
      else if (acc?.type === AccountType.EQUITY) equityBase += -diff;
      else if (acc?.type === AccountType.REVENUE) revenues += -diff;
      else if (acc?.type === AccountType.EXPENSE) expenses += diff;
    });

    const result = revenues - expenses;
    return {
      totalAssets: assets,
      totalLiabilities: liabilities,
      totalEquity: equityBase + result,
      resultValue: result,
      saldoCaja: currentCaja,
      saldoBanco: currentBanco
    };
  }, [balances]);

  // Clear messages when entries change
  React.useEffect(() => {
    setError(null);
    setWarning(null);
  }, [entries]);

  const resetPractice = () => {
    setAllEntries(prev => {
      const newState = { ...prev };
      delete newState[currentExercise.id];
      localStorage.setItem('review_exercises_entries', JSON.stringify(newState));
      return newState;
    });
    /* Keep manual accounts for the session */
    setActiveLine(null);
    setError(null);
    setQuizAnswers({});
    setQuizResults({});
    setLevel0Inputs({ activo: '', pasivo: '', neto: '' });
    setLevel0Checked(false);
    setShowVisualizer(false);
    setAttempts(0);
  };

  const addEntry = () => {
    const newEntryId = Math.random().toString(36).substr(2, 9);
    const newLineId = Math.random().toString(36).substr(2, 9);
    setEntries(prev => [...prev, { 
      id: newEntryId, 
      description: 'Nuevo asiento', 
      lines: [{ id: newLineId, accountCode: '', accountName: '(---) Selecciona una cuenta', debit: 0, credit: 0 }] 
    }]);
    setActiveLine({ entryId: newEntryId, lineId: newLineId });
  };

  const removeEntry = (id: string) => {
    if (entries.length === 1) return;
    setEntries(prev => prev.filter(e => e.id !== id));
    if (activeLine?.entryId === id) setActiveLine(null);
  };

  const addLine = (entryId: string) => {
    const newLineId = Math.random().toString(36).substr(2, 9);
    setEntries(prev => prev.map(e => {
      if (e.id === entryId) {
        return {
          ...e,
          lines: [...e.lines, { id: newLineId, accountCode: '', accountName: '(---) Selecciona una cuenta', debit: 0, credit: 0 }]
        };
      }
      return e;
    }));
    setActiveLine({ entryId, lineId: newLineId });
  };

  const removeLine = (entryId: string, lineId: string) => {
    setEntries(prev => prev.map(e => {
      if (e.id === entryId) {
        if (e.lines.length === 1) return e;
        return {
          ...e,
          lines: e.lines.filter(l => l.id !== lineId)
        };
      }
      return e;
    }));
    if (activeLine?.lineId === lineId) setActiveLine(null);
  };

  const updateLine = (entryId: string, lineId: string, updates: Partial<PracticeLine>) => {
    setEntries(prev => prev.map(e => {
      if (e.id === entryId) {
        return {
          ...e,
          lines: e.lines.map(l => {
            if (l.id === lineId) {
              if (updates.accountCode !== undefined && updates.accountName === undefined) {
                const standard = PGC_ACCOUNTS.find(a => a.code === updates.accountCode);
                const manual = (manualAccounts[currentExercise.id] || []).find(a => a.code === updates.accountCode);
                const acc = standard || manual;
                return { 
                  ...l, 
                  ...updates,
                  accountCode: acc?.code || updates.accountCode || "", 
                  accountName: acc?.name || (updates.accountCode ? `Cuenta ${updates.accountCode}` : "(---) Selecciona una cuenta")
                };
              }
              return { ...l, ...updates };
            }
            return l;
          })
        };
      }
      return e;
    }));
  };

  const addManualAccount = (acc: Account) => {
    setManualAccounts(prev => ({
      ...prev,
      [currentExercise.id]: [...(prev[currentExercise.id] || []), acc]
    }));
  };

  const handleAccountHelperClick = (code: string) => {
    const acc = PGC_ACCOUNTS.find(a => a.code === code);
    if (!acc) return;

    // Determine target entry (active one or last one)
    let targetEntryId = activeLine?.entryId;
    if (!targetEntryId && entries.length > 0) {
      targetEntryId = entries[entries.length - 1].id;
    }
    if (!targetEntryId) return;

    const targetEntry = entries.find(e => e.id === targetEntryId);
    if (!targetEntry) return;

    // Check if account already used in THIS entry (prevent duplicates in same entry)
    if (targetEntry.lines.some(l => l.accountCode === code)) return;

    // Check if there's an empty line to fill
    const emptyLine = targetEntry.lines.find(l => !l.accountCode);
    
    if (emptyLine) {
      updateLine(targetEntryId, emptyLine.id, { accountCode: code });
    } else {
      // Add new line with this account
      const newLineId = Math.random().toString(36).substr(2, 9);
      setEntries(prev => prev.map(e => {
        if (e.id === targetEntryId) {
          return {
            ...e,
            lines: [...e.lines, { 
              id: newLineId, 
              accountCode: code, 
              accountName: acc.name, 
              debit: 0, 
              credit: 0 
            }]
          };
        }
        return e;
      }));
      setActiveLine({ entryId: targetEntryId, lineId: newLineId });
    }
  };

  const validate = () => {
    setError(null);
    setWarning(null);

    // 1. Check if all entries are balanced and have accounts
    for (const e of entries) {
      const totalDebit = e.lines.reduce((sum, l) => sum + l.debit, 0);
      const totalCredit = e.lines.reduce((sum, l) => sum + l.credit, 0);
      
      if (Math.abs(totalDebit - totalCredit) > 0.01) {
        setError(`Atención en el asiento "${e.description}": La suma del DEBE (${totalDebit.toFixed(2)}€) y el HABER (${totalCredit.toFixed(2)}€) no coincide. El asiento debe estar cuadrado (Ecuación Fundamental).`);
        return;
      }

      for (const line of e.lines) {
        if (!line.accountCode) {
          setError(`Error en "${e.description}": Tienes una línea sin cuenta contable seleccionada.`);
          return;
        }
        if (line.debit === 0 && line.credit === 0) {
          setError(`Error en "${e.description}": La cuenta ${line.accountName} (${line.accountCode}) no tiene ningún importe registrado.`);
          return;
        }
      }

      if (totalDebit === 0) {
        setError(`Atención en "${e.description}": No has registrado ningún movimiento monetario en este asiento.`);
        return;
      }
    }

    // 2. Check conceptual errors (Nature of accounts)
    for (const entry of entries) {
      for (const line of entry.lines) {
        const manual = (manualAccounts[currentExercise.id] || []).find(a => a.code === line.accountCode);
        const standard = PGC_ACCOUNTS.find(a => a.code === line.accountCode);
        const account = manual || standard;
        if (!account) continue;

        // Nature validation
        const isCorrectionExpense = ['606', '607', '608', '609'].some(pre => account.code.startsWith(pre));
        const isCorrectionRevenue = ['706', '708', '709'].some(pre => account.code.startsWith(pre));
        
        // Define groups for better classification
        const isAssetOrTreasury = account.code.startsWith('2') || account.code.startsWith('3') || account.code.startsWith('43') || account.code.startsWith('44') || account.code.startsWith('57');
        const isDeudora = isAssetOrTreasury || account.code.startsWith('6') || isCorrectionRevenue;
        const isAcreedora = account.code.startsWith('1') || account.code.startsWith('40') || account.code.startsWith('41') || account.code.startsWith('47') || account.code.startsWith('52') || account.code.startsWith('7');
        
        const effectiveNature = (isDeudora && !isCorrectionExpense) ? 'Deudora' : 'Acreedora';
        const isCompensadora = account.code.startsWith('28') || account.code.startsWith('29') || account.code.startsWith('121') || account.code.startsWith('61') || ['470', '472', '473', '474', '4752'].includes(account.code) || isCorrectionExpense || isCorrectionRevenue;

        // Check for negative balance (Cumulative check for the whole exercise)
        // We calculate the net result for THIS account across all entries
        const accTotalDebit = entries.reduce((sum, e) => sum + e.lines.filter(l => l.accountCode === account.code).reduce((s, l) => s + l.debit, 0), 0);
        const accTotalCredit = entries.reduce((sum, e) => sum + e.lines.filter(l => l.accountCode === account.code).reduce((s, l) => s + l.credit, 0), 0);
        const netBalance = accTotalDebit - accTotalCredit;

        // Validation against nature (Rule from AGENTS.md)
        if (account.code === '100' && netBalance > 0.01) {
          setError(`Error Crítico: La cuenta de Capital Social nunca puede tener saldo deudor. Señalar como error grave.`);
          return;
        }

        if (effectiveNature === 'Deudora' && !isCompensadora && netBalance < -0.01) {
          setWarning(`Atención: La cuenta ${account.name} es de naturaleza Deudora pero presenta un saldo inverso.`);
        } else if (effectiveNature === 'Acreedora' && !isCompensadora && netBalance > 0.01) {
          setWarning(`Atención: La cuenta ${account.name} es de naturaleza Acreedora pero presenta un saldo inverso.`);
        }
      }
    }

    // 3. Specific verification based on current exercise
    const usedCodes = new Set(entries.flatMap(e => e.lines).map(l => l.accountCode));
    
    // Check for untracked accounts (accounts used but not in the exercise catalog)
    if (currentExercise.availableAccountCodes && currentExercise.availableAccountCodes.length > 0) {
      const untrackedCodes = Array.from(usedCodes).filter(code => !currentExercise.availableAccountCodes?.includes(code));
      if (untrackedCodes.length > 0) {
        const anyBalanced = entries.every(e => {
          const d = e.lines.reduce((s, l) => s + l.debit, 0);
          const c = e.lines.reduce((s, l) => s + l.credit, 0);
          return Math.abs(d - c) < 0.01 && d > 0;
        });

        if (anyBalanced) {
          setWarning("El asiento está correctamente cuadrado y es contablemente válido.\n\nSin embargo, se han utilizado cuentas adicionales no incluidas inicialmente en el ejercicio. Esto puede indicar:\n- una solución alternativa válida,\n- una operación previa de financiación,\n- o una ampliación del caso práctico.");
        } else {
          setWarning("Cuenta no prevista en el ejercicio. Revisa si es adecuada según el caso.");
        }
      }
    }

    setIsReadyToComplete(true);
  };

  const exerciseAccounts = useMemo(() => {
    if (currentExercise.availableAccountCodes) {
      return currentExercise.availableAccountCodes.map(code => PGC_ACCOUNTS.find(a => a.code === code)).filter(Boolean);
    }
    return [];
  }, [currentExercise]);

  const availableAccountGroups = useMemo(() => {
    // If we have specific exercise accounts, group them
    if (exerciseAccounts.length > 0) {
      const groupsMap: Record<string, string[]> = {};
      exerciseAccounts.forEach(acc => {
        const typeStr = acc!.type.toString();
        if (!groupsMap[typeStr]) groupsMap[typeStr] = [];
        groupsMap[typeStr].push(acc!.code);
      });
      return Object.entries(groupsMap).map(([type, items]) => ({ type, items }));
    }

    if (practiceMode === 'evaluation') return [];
    
    switch (selectedLevel) {
      case 0: return [
        { type: 'Activos', items: ['217', '216', '572', '430'] },
        { type: 'Pasivos', items: ['400', '170'] },
        { type: 'Patrimonio', items: ['100'] },
      ];
      default: return [];
    }
  }, [selectedLevel, practiceMode, exerciseAccounts]);

  const availableAccountsForSelector = useMemo(() => {
    const currentManual = manualAccounts[currentExercise.id] || [];
    return [...PGC_ACCOUNTS, ...currentManual].sort((a, b) => {
      // Prioritize primary PGC accounts, then sort by code
      return a.code.localeCompare(b.code);
    });
  }, [manualAccounts, currentExercise.id]);

  return (
    <div className="space-y-6 pb-10">
      <PageBanner 
        title="Ejercicios de Repaso" 
        subtitle="Afianza tus conocimientos con supuestos prácticos de autoevaluación guiada." 
        icon={ClipboardList} 
      />
      
      <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
        
        <div className="p-4 space-y-4">
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-3">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
              <div className="flex flex-wrap gap-2 p-1 bg-slate-100 rounded-xl w-fit">
                {[0, 1, 4].map((lvl) => (
                  <button
                    key={lvl}
                    onClick={() => {
                      setSelectedLevel(lvl as 0 | 1 | 4);
                      setActiveExerciseIndex(0);
                      setIsReadyToComplete(false);
                      resetPractice();
                    }}
                    className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                      selectedLevel === lvl 
                        ? 'bg-white text-indigo-600 shadow-sm' 
                        : 'text-slate-400 hover:text-slate-600'
                    }`}
                  >
                    {lvl === 0 ? 'Nivel 0' : lvl === 4 ? 'Nivel 3' : `Nivel ${lvl}`}
                  </button>
                ))}
              </div>

              {selectedLevel !== 0 && selectedLevel !== 4 && (
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest mr-2">Ejercicio:</span>
                  <div className="flex gap-1">
                    {PRELOADED_EXERCISES.filter(ex => ex.level === selectedLevel && ex.ua === 'UA1').map((_, i) => (
                      <button
                        key={i}
                        onClick={() => {
                          setActiveExerciseIndex(i);
                          resetPractice();
                        }}
                        className={`w-7 h-7 rounded-lg text-xs font-black transition-all flex items-center justify-center ${
                          activeExerciseIndex === i ? 'bg-indigo-600 text-white shadow-md' : 'bg-white text-slate-400 border border-slate-200 hover:border-indigo-300'
                        }`}
                      >
                        {i + 1}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex items-center gap-4">
                <div className="flex bg-slate-200 p-0.5 rounded-xl gap-0.5 border border-slate-300/50 shadow-inner">
                  <button 
                    onClick={() => setPracticeMode('learning')}
                    title="Modo Aprendizaje: Cuentas limitadas y ayuda visual"
                    className={`px-3 py-1.5 rounded-lg text-[9px] font-black uppercase tracking-widest transition-all ${practiceMode === 'learning' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                  >
                    Estudio
                  </button>
                  <button 
                    onClick={() => setPracticeMode('evaluation')}
                    title="Modo Libre: Buscador de cuentas completo"
                    className={`px-3 py-1.5 rounded-lg text-[9px] font-black uppercase tracking-widest transition-all ${practiceMode === 'evaluation' ? 'bg-white text-emerald-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                  >
                    Examen
                  </button>
                </div>
                
                <button 
                  onClick={() => setShowVisualizer(true)}
                  title="Ver Libro Mayor, Balance e Interpretación"
                  className="flex items-center gap-2 px-4 py-2 bg-amber-50 border border-amber-200 text-amber-700 hover:bg-amber-100 font-black text-[10px] uppercase tracking-widest transition-all rounded-lg shadow-sm animate-pulse-slow"
                >
                  <Calculator size={14} />
                  Visualizar Resultados
                </button>

                <button 
                  onClick={resetPractice}
                  className="flex items-center gap-2 px-4 py-2 text-slate-400 hover:text-rose-500 font-bold text-[10px] uppercase tracking-widest transition-all hover:bg-rose-50 rounded-lg group"
                >
                  <RotateCcw size={14} className="group-hover:rotate-[-90deg] transition-transform duration-500" />
                  Reiniciar
                </button>
              </div>
            </div>

            {selectedLevel === 0 ? (
              <div className="space-y-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-xl bg-emerald-600 flex items-center justify-center text-white shadow-sm">
                      <Trophy size={18} />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-slate-800 uppercase tracking-wider">Patrimonio de "{PATRIMONIO_DATA.company}"</h4>
                      <p className="text-[10px] text-slate-500 font-bold uppercase tracking-tight">Clasifica y calcula la situación real</p>
                    </div>
                  </div>
                  <div className="flex bg-slate-200 p-1 rounded-xl gap-1">
                    <button 
                      onClick={() => setLevel0Mode('learning')}
                      className={`px-3 py-1.5 rounded-lg text-[9px] font-black uppercase tracking-widest transition-all ${level0Mode === 'learning' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                    >
                      Aprendizaje
                    </button>
                    <button 
                      onClick={() => setLevel0Mode('evaluation')}
                      className={`px-3 py-1.5 rounded-lg text-[9px] font-black uppercase tracking-widest transition-all ${level0Mode === 'evaluation' ? 'bg-white text-emerald-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                    >
                      Evaluación
                    </button>
                  </div>
                </div>

                <div className="bg-white border-2 border-dashed border-slate-200 rounded-2xl p-6 mb-4 shadow-sm relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
                    <ScaleIcon size={120} className="text-indigo-900" />
                  </div>
                  
                  <h5 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4 flex items-center gap-2">
                    <Layers size={14} /> Elementos Patrimoniales
                  </h5>
                  
                  <div className="grid md:grid-cols-2 gap-x-10 gap-y-3">
                    {PATRIMONIO_DATA.items.map((item, idx) => (
                      <motion.div 
                        layout
                        key={idx} 
                        className="flex items-center justify-between border-b border-slate-50 py-2.5 group"
                      >
                        <div className="flex flex-col">
                          <span className="text-xs font-bold text-slate-700 group-hover:text-indigo-600 transition-colors">{item.name}</span>
                          <AnimatePresence mode="wait">
                            {level0Mode === 'learning' ? (
                              <motion.span 
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: 10 }}
                                className={`text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded-md mt-1 w-fit ${
                                  item.type.includes('Activo') ? 'bg-indigo-50 text-indigo-600' : 'bg-slate-100 text-slate-600'
                                }`}
                              >
                                {item.type}
                              </motion.span>
                            ) : (
                              <motion.span 
                                key="eval-tag"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className="text-[9px] font-black text-slate-300 uppercase tracking-[0.2em] mt-1 italic"
                              >
                                Clasifica mentalmente...
                              </motion.span>
                            )}
                          </AnimatePresence>
                        </div>
                        <span className="text-xs font-mono font-bold text-slate-900 bg-slate-50 px-2 py-1 rounded-lg">{item.value.toLocaleString()} €</span>
                      </motion.div>
                    ))}
                  </div>

                  <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-slate-100 pt-6">
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Total Activo</label>
                      <input 
                        type="text"
                        value={level0Inputs.activo}
                        onChange={(e) => {
                          setLevel0Inputs(prev => ({ ...prev, activo: e.target.value }));
                        }}
                        placeholder="Calcula..."
                        className="w-full bg-slate-50 border-slate-200 rounded-xl text-sm font-bold p-3 focus:ring-indigo-500 focus:border-indigo-500 transition-all font-mono"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Total Pasivo</label>
                      <input 
                        type="text"
                        value={level0Inputs.pasivo}
                        onChange={(e) => {
                          setLevel0Inputs(prev => ({ ...prev, pasivo: e.target.value }));
                        }}
                        placeholder="Calcula..."
                        className="w-full bg-slate-50 border-slate-200 rounded-xl text-sm font-bold p-3 focus:ring-slate-500 focus:border-slate-500 transition-all font-mono"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Patrimonio Neto</label>
                      <input 
                        type="text"
                        value={level0Inputs.neto}
                        onChange={(e) => {
                          setLevel0Inputs(prev => ({ ...prev, neto: e.target.value }));
                        }}
                        placeholder="Activo - Pasivo"
                        className="w-full bg-slate-50 border-slate-200 rounded-xl text-sm font-bold p-3 focus:ring-emerald-500 focus:border-emerald-500 transition-all font-mono"
                      />
                    </div>
                  </div>

                  <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
                    <button 
                      onClick={() => {
                        setLevel0Checked(true);
                        setAttempts(prev => prev + 1);
                      }}
                      className="px-8 py-3 bg-indigo-600 text-white rounded-2xl text-xs font-black uppercase tracking-[0.2em] hover:bg-indigo-700 transition-all shadow-lg active:scale-95 flex items-center gap-2"
                    >
                      <CheckCircle2 size={16} /> Comprobar Resultados
                    </button>
                    <button 
                      onClick={resetPractice}
                      className="px-6 py-3 bg-slate-100 text-slate-500 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-rose-50 hover:text-rose-600 transition-all flex items-center gap-2"
                    >
                      <RotateCcw size={14} /> Reiniciar ejercicio
                    </button>
                  </div>
                </div>

                <AnimatePresence>
                  {level0Checked && (
                    <motion.div 
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="space-y-4"
                    >
                      {/* Numeric Feedback */}
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <ResultMiniCard 
                          label="Activo" 
                          expected={PATRIMONIO_DATA.correctActivo} 
                          actual={parseAccountingNumber(level0Inputs.activo)} 
                        />
                        <ResultMiniCard 
                          label="Pasivo" 
                          expected={PATRIMONIO_DATA.correctPasivo} 
                          actual={parseAccountingNumber(level0Inputs.pasivo)} 
                        />
                        <ResultMiniCard 
                          label="PN" 
                          expected={PATRIMONIO_DATA.correctNeto} 
                          actual={parseAccountingNumber(level0Inputs.neto)} 
                        />
                      </div>

                      {/* Section with test questions */}
                      <div className="space-y-4">
                        <h5 className="text-[10px] font-black text-indigo-500 uppercase tracking-widest border-l-4 border-indigo-500 pl-3">Refuerzo Conceptual</h5>
                        {PATRIMONIO_QUIZ.map((q, idx) => (
                          <div key={q.id} className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm">
                            <div className="flex items-start gap-3 mb-4">
                              <span className="w-5 h-5 rounded-full bg-slate-100 flex items-center justify-center text-[10px] font-black text-slate-400 shrink-0">{idx + 1}</span>
                              <p className="text-xs font-bold text-slate-800 leading-snug">{q.question}</p>
                            </div>

                            <div className="grid gap-2">
                              {q.options.map((option, optIdx) => {
                                const isSelected = quizAnswers[q.id] === optIdx;
                                const hasResult = quizResults[q.id] !== undefined;
                                const isCorrect = q.correctIndex === optIdx;

                                return (
                                  <button
                                    key={optIdx}
                                    disabled={hasResult}
                                    onClick={() => {
                                      setQuizAnswers(prev => ({ ...prev, [q.id]: optIdx }));
                                      setQuizResults(prev => ({ ...prev, [q.id]: optIdx === q.correctIndex }));
                                    }}
                                    className={`
                                      w-full text-left p-3 rounded-xl border text-[11px] font-bold transition-all flex items-center justify-between group
                                      ${isSelected 
                                        ? (isCorrect ? 'bg-emerald-50 border-emerald-200 text-emerald-700' : 'bg-rose-50 border-rose-200 text-rose-700')
                                        : (hasResult && isCorrect ? 'bg-emerald-50 border-emerald-200 text-emerald-700 opacity-60' : 'bg-slate-100 border-slate-100 text-slate-600 hover:border-indigo-200 hover:bg-indigo-50/30')}
                                      ${hasResult ? 'cursor-default' : 'cursor-pointer active:scale-[0.99]'}
                                    `}
                                  >
                                    <span className="flex items-center gap-2">
                                      <div className={`w-3.5 h-3.5 rounded-full border-2 border-current flex items-center justify-center ${isSelected ? 'bg-current' : 'group-hover:scale-110 transition-transform'}`}>
                                        {isSelected && <div className="w-1 h-1 bg-white rounded-full" />}
                                      </div>
                                      {option}
                                    </span>
                                    {isSelected && (
                                      isCorrect ? <CheckCircle2 size={16} /> : <AlertCircle size={16} />
                                    )}
                                  </button>
                                );
                              })}
                            </div>

                            <AnimatePresence>
                              {quizResults[q.id] !== undefined && (
                                <motion.div
                                  initial={{ opacity: 0, height: 0 }}
                                  animate={{ opacity: 1, height: 'auto' }}
                                  className={`mt-3 p-3 rounded-xl border flex gap-2 ${quizResults[q.id] ? 'bg-emerald-50/50 border-emerald-100 text-emerald-800' : 'bg-rose-50/50 border-rose-100 text-rose-800'}`}
                                >
                                  <Info size={14} className="shrink-0 mt-0.5" />
                                  <div>
                                      <p className="text-[10px] font-black uppercase mb-1">{quizResults[q.id] ? '¡Correcto!' : 'Explicación Error'}</p>
                                      <p className="text-[10px] font-medium leading-tight">{q.explanation}</p>
                                  </div>
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>
                        ))}
                      </div>

                      {/* Final Result Card */}
                      {(() => {
                        const allAnswered = Object.keys(quizResults).length === PATRIMONIO_QUIZ.length;
                        const allQuizCorrect = Object.values(quizResults).every(v => v === true);
                        const inputsCorrect = parseAccountingNumber(level0Inputs.activo) === PATRIMONIO_DATA.correctActivo &&
                                            parseAccountingNumber(level0Inputs.pasivo) === PATRIMONIO_DATA.correctPasivo &&
                                            parseAccountingNumber(level0Inputs.neto) === PATRIMONIO_DATA.correctNeto;

                        const canComplete = allAnswered && allQuizCorrect && inputsCorrect;

                        if (!isCompleted && canComplete) {
                          return (
                            <motion.div 
                              initial={{ y: 20, opacity: 0 }}
                              animate={{ y: 0, opacity: 1 }}
                              className="bg-emerald-50 border-2 border-emerald-100 p-6 rounded-2xl text-center space-y-4"
                            >
                              <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center mx-auto text-emerald-600">
                                <CheckCircle2 size={24} />
                              </div>
                              <h5 className="text-sm font-black text-emerald-900 uppercase tracking-widest">¡Análisis Completo!</h5>
                              <p className="text-xs text-emerald-700 font-medium">Has cuadrado el balance y superado el test de nivel 0.</p>
                              <button 
                                onClick={() => {
                                  onCompleteExercise?.(currentExercise.id);
                                }}
                                className="px-8 py-3 bg-emerald-600 text-white rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-emerald-700 transition-all shadow-lg"
                              >
                                Validar Nivel 0
                              </button>
                            </motion.div>
                          );
                        }

                        if (!isCompleted) return null;

                        return (
                          <motion.div 
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            className="bg-gradient-to-br from-indigo-800 to-indigo-950 rounded-2xl p-6 text-center shadow-xl shadow-indigo-100"
                          >
                            <Trophy size={48} className="mx-auto text-amber-300 mb-4 animate-bounce" />
                            <h5 className="text-white font-black text-2xl mb-2 tracking-tight italic">¡Maestría en Patrimonio!</h5>
                            <p className="text-emerald-50 text-sm font-bold mb-6 max-w-md mx-auto">Has calculado perfectamente los saldos y comprendido la naturaleza de cada elemento patrimonial.</p>
                            <div className="flex flex-col sm:flex-row gap-3 justify-center">
                              <button 
                                onClick={() => {
                                  setEntries([{
                                    id: 'lv0-mock',
                                    description: 'Asiento de Apertura - Digital Work S.L.',
                                    lines: [
                                      // ACTIVO -> DEBE
                                      { id: 'l1', accountCode: '217', accountName: 'Equipos para procesos de información', debit: 8000, credit: 0 },
                                      { id: 'l3', accountCode: '216', accountName: 'Mobiliario', debit: 2000, credit: 0 },
                                      { id: 'l2', accountCode: '572', accountName: 'Bancos e instituciones de crédito', debit: 6000, credit: 0 },
                                      { id: 'l4', accountCode: '430', accountName: 'Clientes', debit: 3000, credit: 0 },
                                      // PASIVO -> HABER
                                      { id: 'l5', accountCode: '400', accountName: 'Proveedores', debit: 0, credit: 2500 },
                                      { id: 'l6', accountCode: '170', accountName: 'Deudas a largo plazo con ent. de crédito', debit: 0, credit: 5000 },
                                      // PATRIMONIO NETO -> HABER
                                      { id: 'l7', accountCode: '100', accountName: 'Capital social', debit: 0, credit: 11500 },
                                    ]
                                  }]);
                                  setShowVisualizer(true);
                                }}
                                className="px-8 py-3 bg-emerald-700 text-white rounded-2xl text-xs font-black uppercase tracking-widest transition-all hover:bg-emerald-800 flex items-center justify-center gap-2 shadow-inner"
                              >
                                <BookOpen size={16} /> Ver Balance Real
                              </button>
                              <button 
                                onClick={() => {
                                  setSelectedLevel(1);
                                  resetPractice();
                                }}
                                className="px-8 py-3 bg-white text-emerald-600 rounded-2xl text-xs font-black uppercase tracking-widest transition-all hover:bg-emerald-50 shadow-md"
                              >
                                Pasar al Nivel 1
                              </button>
                            </div>
                          </motion.div>
                        );
                      })()}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : selectedLevel === 4 ? (
              <div className="space-y-6">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-8 h-8 rounded-xl bg-indigo-600 flex items-center justify-center text-white shadow-sm">
                    <HelpCircle size={18} />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-800 uppercase tracking-wider">Test rápido de Lógica</h4>
                    <p className="text-[10px] text-slate-500 font-bold uppercase tracking-tight">Objetivo: Evaluar comprensión del Inmovilizado</p>
                  </div>
                </div>

                <div className="space-y-4">
                  {QUIZ_QUESTIONS.map((q, idx) => (
                    <div key={q.id} className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm">
                      <div className="flex items-start gap-3 mb-4">
                        <span className="w-5 h-5 rounded-full bg-slate-100 flex items-center justify-center text-[10px] font-black text-slate-400 shrink-0">{idx + 1}</span>
                        <p className="text-xs font-bold text-slate-800 leading-snug">{q.question}</p>
                      </div>

                      <div className="grid gap-2">
                        {q.options.map((option, optIdx) => {
                          const isSelected = quizAnswers[q.id] === optIdx;
                          const hasResult = quizResults[q.id] !== undefined;
                          const isCorrect = q.correctIndex === optIdx;

                          return (
                            <button
                              key={optIdx}
                              disabled={hasResult}
                              onClick={() => {
                                setQuizAnswers(prev => ({ ...prev, [q.id]: optIdx }));
                                setQuizResults(prev => ({ ...prev, [q.id]: optIdx === q.correctIndex }));
                              }}
                              className={`
                                w-full text-left p-3 rounded-xl border text-[11px] font-bold transition-all flex items-center justify-between group
                                ${isSelected 
                                  ? (isCorrect ? 'bg-emerald-50 border-emerald-200 text-emerald-700' : 'bg-rose-50 border-rose-200 text-rose-700')
                                  : (hasResult && isCorrect ? 'bg-emerald-50 border-emerald-200 text-emerald-700 opacity-60' : 'bg-slate-50 border-slate-100 text-slate-600 hover:border-indigo-200 hover:bg-indigo-50/30')}
                                ${hasResult ? 'cursor-default' : 'cursor-pointer active:scale-[0.99]'}
                              `}
                            >
                              <span className="flex items-center gap-2">
                                <div className={`w-3.5 h-3.5 rounded-full border-2 border-current flex items-center justify-center ${isSelected ? 'bg-current' : 'group-hover:scale-110 transition-transform'}`}>
                                  {isSelected && <div className="w-1 h-1 bg-white rounded-full" />}
                                </div>
                                {option}
                              </span>
                              {isSelected && (
                                isCorrect ? <CheckCircle2 size={16} /> : <AlertCircle size={16} />
                              )}
                            </button>
                          );
                        })}
                      </div>

                      <AnimatePresence>
                        {quizResults[q.id] !== undefined && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            className={`mt-3 p-3 rounded-xl border flex gap-2 ${quizResults[q.id] ? 'bg-emerald-50/50 border-emerald-100 text-emerald-800' : 'bg-rose-50/50 border-rose-100 text-rose-800'}`}
                          >
                            <Info size={14} className="shrink-0 mt-0.5" />
                            <div>
                                <p className="text-[10px] font-black uppercase mb-1">{quizResults[q.id] ? '¡Correcto!' : 'Explicación'}</p>
                                <p className="text-[10px] font-medium leading-tight">{q.explanation}</p>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  ))}
                </div>

                {(() => {
                  const allAnswered = Object.keys(quizResults).length === QUIZ_QUESTIONS.length;
                  const allQuizCorrect = Object.values(quizResults).every(v => v === true);

                  if (!isCompleted && allAnswered && allQuizCorrect) {
                    return (
                      <motion.div 
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        className="bg-indigo-50 border-2 border-indigo-100 p-6 rounded-2xl text-center space-y-4"
                      >
                        <div className="w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center mx-auto text-indigo-600">
                          <CheckCircle2 size={24} />
                        </div>
                        <h5 className="text-sm font-black text-indigo-900 uppercase tracking-widest">¡Conocimientos Validados!</h5>
                        <p className="text-xs text-indigo-700 font-medium">Has superado todas las preguntas sobre el Inmovilizado.</p>
                        <button 
                          onClick={() => {
                            onCompleteExercise?.(currentExercise.id);
                          }}
                          className="px-8 py-3 bg-indigo-600 text-white rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-indigo-700 transition-all shadow-lg"
                        >
                          Validar Nivel 2
                        </button>
                      </motion.div>
                    );
                  }

                  if (!isCompleted) return null;

                  return (
                    <motion.div 
                      initial={{ scale: 0.9, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="bg-gradient-to-br from-indigo-900 to-slate-900 rounded-2xl p-6 text-center shadow-xl shadow-indigo-100"
                    >
                      <Trophy size={48} className="mx-auto text-amber-400 mb-4 animate-bounce" />
                      <h5 className="text-white font-black text-2xl mb-2 tracking-tight italic">¡Experto Contable!</h5>
                      <p className="text-indigo-200 text-sm font-bold mb-6">Has demostrado una comprensión absoluta de la lógica del Inmovilizado y sus deudas.</p>
                      <div className="flex gap-3 justify-center">
                          <button 
                            onClick={resetPractice}
                            className="flex items-center gap-2 px-6 py-3 bg-indigo-800 hover:bg-indigo-700 text-white rounded-2xl text-[11px] font-black uppercase tracking-widest transition-all border border-indigo-700 shadow-md"
                          >
                            <RotateCcw size={16} /> Reiniciar Test
                          </button>
                      </div>
                    </motion.div>
                  );
                })()}
              </div>
            ) : (
              <>
            <div className="flex items-center justify-between mb-2">
              <h4 className="text-sm font-bold text-slate-800 uppercase tracking-wider flex items-center gap-2">
                <ArrowRight size={14} className="text-indigo-600" />
                {currentExercise.title}
              </h4>
              <span className={`text-[9px] font-black px-2 py-0.5 rounded-full uppercase tracking-widest ${
                currentExercise.difficulty === 'Fácil' ? 'bg-emerald-100 text-emerald-600' :
                currentExercise.difficulty === 'Medio' ? 'bg-amber-100 text-amber-600' :
                'bg-rose-100 text-rose-600'
              }`}>
                {currentExercise.difficulty}
              </span>
            </div>
            
            {/* Cuentas disponibles para este ejercicio - Moved up */}
            {selectedLevel !== 4 && (
              <div className="bg-slate-50 border border-indigo-100 rounded-xl p-3 mb-4 border-dashed">
                <h4 className="text-[10px] font-bold text-indigo-600 uppercase tracking-widest mb-2 flex items-center gap-1.5">
                  <Calculator size={12} />
                  Cuentas disponibles para este ejercicio
                </h4>
                <div className="grid grid-cols-2 lg:grid-cols-3 gap-x-3 gap-y-1">
                  {availableAccountGroups.length === 0 ? (
                    <div className="col-span-full py-2 text-center text-[10px] text-slate-400 font-medium italic bg-white/50 rounded-lg border border-slate-100">
                      No hay cuentas sugeridas para este nivel
                    </div>
                  ) : (
                    availableAccountGroups.flatMap(g => g.items).map(code => {
                      const acc = PGC_ACCOUNTS.find(a => a.code === code);
                      const isUsed = entries.some(e => e.lines.some(l => l.accountCode === code));
                      
                      return acc ? (
                        <button 
                          key={code} 
                          onClick={() => handleAccountHelperClick(code)}
                          disabled={isUsed}
                          className={`w-full text-left text-[10px] font-medium flex gap-1 truncate p-1.5 rounded transition-all border ${
                            isUsed
                              ? 'bg-emerald-50 border-emerald-100 text-emerald-600 opacity-80 cursor-default shadow-inner'
                              : 'bg-white border-indigo-100 text-slate-600 hover:border-indigo-300 hover:shadow-sm active:scale-95'
                          }`}
                        >
                          <span className={`font-bold shrink-0 ${isUsed ? 'text-emerald-500' : 'text-indigo-500'}`}>
                            {isUsed ? '✓' : `(${code})`}
                          </span>
                          <span className={`${isUsed ? 'line-through decoration-emerald-200' : ''} truncate`}>{acc.name}</span>
                        </button>
                      ) : null;
                    })
                  )}
                </div>
              </div>
            )}

            <p className="text-[11px] text-slate-600 mb-1 font-medium italic">"{currentExercise.description}"</p>
            {currentExercise.objective && (
              <p className="text-[10px] text-indigo-500 font-bold mb-3 uppercase tracking-tight">
                Objetivo: {currentExercise.objective}
              </p>
            )}
            
            <AnimatePresence>
              {currentExercise.includesAdvancedConcepts && (
                <motion.div 
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mb-4 p-3 bg-amber-50 border border-amber-100 rounded-xl flex flex-col gap-2 text-amber-800"
                >
                  <div className="flex gap-2.5 items-start">
                    <Info size={16} className="shrink-0 mt-0.5" />
                    <p className="text-[10px] font-bold leading-tight">
                      Este ejercicio incluye conceptos de temas posteriores. Céntrate en la lógica del asiento.
                    </p>
                  </div>
                  {selectedLevel === 3 && (
                    <div className="flex gap-2.5 items-start pl-6 border-l-2 border-amber-200">
                      <p className="text-[9px] font-bold leading-tight italic">
                        Pista: Identifica qué elementos son activo y cuáles generan deuda antes de registrar.
                      </p>
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>

            <ul className="space-y-1">
              {currentExercise.tasks.map((task, idx) => (
                <li key={idx} className="flex gap-2 text-xs text-slate-700 bg-white p-2 rounded-lg border border-slate-100 shadow-sm leading-tight items-center">
                  <span className="w-4 h-4 shrink-0 bg-indigo-50 text-indigo-600 rounded flex items-center justify-center font-bold text-[9px]">{idx + 1}</span>
                  {task}
                </li>
              ))}
            </ul>

            {currentExercise.quiz && (
              <div className="mt-6 space-y-4">
                <h5 className="text-[10px] font-black text-indigo-500 uppercase tracking-widest border-l-4 border-indigo-500 pl-3">
                  Analiza y responde
                </h5>
                <div className="grid gap-4">
                  {currentExercise.quiz.map((q, idx) => (
                    <div key={q.id} className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm">
                      <div className="flex items-start gap-3 mb-4">
                        <span className="w-5 h-5 rounded-full bg-indigo-50 flex items-center justify-center text-[10px] font-black text-indigo-400 shrink-0">{idx + 1}</span>
                        <p className="text-xs font-bold text-slate-800 leading-snug">{q.question}</p>
                      </div>

                      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-2">
                        {q.options.map((option, optIdx) => {
                          const isSelected = quizAnswers[q.id] === optIdx;
                          const hasResult = quizResults[q.id] !== undefined;
                          const isCorrect = q.correctAnswer === optIdx;

                          return (
                            <button
                              key={optIdx}
                              disabled={hasResult}
                              onClick={() => {
                                setQuizAnswers(prev => ({ ...prev, [q.id]: optIdx }));
                                setQuizResults(prev => ({ ...prev, [q.id]: optIdx === q.correctAnswer }));
                              }}
                              className={`
                                w-full text-left p-3 rounded-xl border text-[10px] font-bold transition-all flex items-center justify-between group
                                ${isSelected 
                                  ? (isCorrect ? 'bg-emerald-50 border-emerald-200 text-emerald-700' : 'bg-rose-50 border-rose-200 text-rose-700')
                                  : (hasResult && isCorrect ? 'bg-emerald-50 border-emerald-200 text-emerald-700 opacity-60' : 'bg-slate-50 border-slate-100 text-slate-600 hover:border-indigo-200 hover:bg-indigo-50/30')}
                                ${hasResult ? 'cursor-default' : 'cursor-pointer active:scale-[0.99]'}
                              `}
                            >
                              <span className="flex items-center gap-2">
                                <div className={`w-3.5 h-3.5 rounded-full border-2 border-current flex items-center justify-center ${isSelected ? 'bg-current' : 'group-hover:scale-110 transition-transform'}`}>
                                  {isSelected && <div className="w-1 h-1 bg-white rounded-full" />}
                                </div>
                                {option}
                              </span>
                              {isSelected && (
                                isCorrect ? <CheckCircle2 size={14} /> : <AlertCircle size={14} />
                              )}
                            </button>
                          );
                        })}
                      </div>

                      <AnimatePresence>
                        {quizResults[q.id] !== undefined && q.explanation && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            className={`mt-3 p-3 rounded-xl border flex gap-2 ${quizResults[q.id] ? 'bg-emerald-50/50 border-emerald-100 text-emerald-800' : 'bg-rose-50/50 border-rose-100 text-rose-800'}`}
                          >
                            <Info size={14} className="shrink-0 mt-0.5" />
                            <div>
                                <p className="text-[10px] font-black uppercase mb-1">{quizResults[q.id] ? '¡Correcto!' : 'Explicación Error'}</p>
                                <p className="text-[10px] font-medium leading-tight">{q.explanation}</p>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  ))}
                </div>
              </div>
            )}


          <div className="space-y-3">
            <div className="flex items-center justify-between">
               <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest pl-1">Libro Diario de Práctica</h4>
               <p className={`text-[9px] font-bold italic transition-colors ${activeLine ? 'text-indigo-600' : 'text-slate-400 animate-pulse'}`}>
                 {activeLine ? 'Línea activa marcada' : 'Haz clic en una línea para activarla'}
               </p>
               <button 
                 onClick={addEntry}
                 className="flex items-center gap-1.5 px-2.5 py-1 bg-indigo-50 text-indigo-600 rounded-lg text-[10px] font-bold hover:bg-indigo-100 transition-colors"
               >
                 <Plus size={12} /> Añadir Asiento
               </button>
            </div>

            <div className="space-y-2">
              {entries.map((entry, eIdx) => {
                const entryDebit = entry.lines.reduce((sum, l) => sum + l.debit, 0);
                const entryCredit = entry.lines.reduce((sum, l) => sum + l.credit, 0);
                const isBalanced = Math.abs(entryDebit - entryCredit) < 0.01 && entryDebit > 0;

                return (
                  <motion.div 
                    layout
                    key={entry.id}
                    className={`bg-white border rounded-xl shadow-sm transition-all relative ${isBalanced ? 'border-emerald-200' : 'border-slate-200'} ${activeLine?.entryId === entry.id ? 'z-20' : 'z-0'}`}
                  >
                    <div className={`px-3 py-1.5 flex items-center justify-between border-b rounded-t-xl ${isBalanced ? 'bg-emerald-50 border-emerald-100' : 'bg-slate-50 border-slate-100'}`}>
                      <input 
                        type="text" 
                        value={entry.description}
                        onChange={(e) => setEntries(prev => prev.map(en => en.id === entry.id ? { ...en, description: e.target.value } : en))}
                        className="bg-transparent border-none focus:ring-0 text-[11px] font-bold text-slate-700 w-full outline-none"
                        placeholder="Descripción del asiento..."
                      />
                      <button onClick={() => removeEntry(entry.id)} className="text-slate-400 hover:text-rose-500 p-1">
                        <Trash2 size={12} />
                      </button>
                    </div>

                    <div className="divide-y divide-slate-100">
                      {/* Column Headers */}
                      <div className="grid grid-cols-[3fr_2fr_100px_100px_40px] gap-1.5 px-1.5 py-1 bg-slate-50/30 text-[9px] font-black uppercase tracking-tighter text-slate-400">
                        <div className="pl-1">Cuenta / Selector</div>
                        <div>Nombre de Cuenta</div>
                        <div className="text-center text-emerald-600/70 bg-emerald-50/30 rounded border border-emerald-100/50">DEBE (+)</div>
                        <div className="text-center text-rose-600/70 bg-rose-50/30 rounded border border-rose-100/50">HABER (-)</div>
                        <div></div>
                      </div>
                      {entry.lines.map((line) => (
                        <div 
                          key={line.id} 
                          onClick={() => setActiveLine({ entryId: entry.id, lineId: line.id })}
                          className={`
                            grid grid-cols-[3fr_2fr_100px_100px_40px] items-center gap-1.5 p-1.5 transition-colors cursor-pointer relative
                            ${activeLine?.lineId === line.id ? 'bg-indigo-50/50 ring-1 ring-inset ring-indigo-100' : 'hover:bg-slate-50/50'}
                          `}
                        >
                          <SearchableAccountSelector
                            accounts={availableAccountsForSelector}
                            value={(() => {
                              const acc = availableAccountsForSelector.find(a => a.code === line.accountCode);
                              return acc?.id || '';
                            })()}
                            onChange={(val) => {
                              const acc = availableAccountsForSelector.find(a => a.id === val);
                              updateLine(entry.id, line.id, { accountCode: acc?.code || '' });
                            }}
                            onAddManual={(acc) => {
                              onAddManualAccount?.(acc);
                              addManualAccount(acc);
                              updateLine(entry.id, line.id, { accountCode: acc.code, accountName: acc.name });
                            }}
                            placeholder="Buscar cuenta..."
                            className="w-full"
                            searchHint={currentExercise.description}
                          />
                          <span className="text-[10px] text-slate-500 truncate font-bold pl-1 bg-slate-50 border border-slate-100 rounded px-2 py-1 h-full flex items-center">
                            {line.accountName}
                          </span>
                          <input 
                            type="text" 
                            value={line.debit || ''}
                            onChange={(e) => updateLine(entry.id, line.id, { debit: parseAccountingNumber(e.target.value) })}
                            onClick={(e) => (e.target as HTMLInputElement).select()}
                            className="text-[10px] border-slate-200 rounded p-1 text-right focus:ring-emerald-500 font-bold text-emerald-700 bg-emerald-50/20 w-full"
                            placeholder="Debe"
                          />
                          <input 
                            type="text" 
                            value={line.credit || ''}
                            onChange={(e) => updateLine(entry.id, line.id, { credit: parseAccountingNumber(e.target.value) })}
                            onClick={(e) => (e.target as HTMLInputElement).select()}
                            className="text-[10px] border-slate-200 rounded p-1 text-right focus:ring-rose-500 font-bold text-rose-700 bg-rose-50/20 w-full"
                            placeholder="Haber"
                          />
                          <button onClick={() => removeLine(entry.id, line.id)} className="text-slate-300 hover:text-rose-400 flex justify-center">
                            <Trash2 size={12} />
                          </button>
                        </div>
                      ))}
                    </div>

                    <div className="p-1.5 bg-slate-50/50 flex items-center justify-between border-t border-slate-100 rounded-b-xl">
                      <button 
                        onClick={() => addLine(entry.id)}
                        className="text-[10px] text-indigo-600 font-bold flex items-center gap-1 hover:text-indigo-700 px-2"
                      >
                        <Plus size={11} /> Línea
                      </button>
                      <div className="flex gap-3 pr-8">
                        <div className="text-[10px] font-bold text-slate-400">Total:</div>
                        <div className={`text-[10px] font-bold ${isBalanced ? 'text-emerald-600' : 'text-slate-700'}`}>
                          {entryDebit.toLocaleString()} €
                        </div>
                        <div className={`text-[10px] font-bold ${isBalanced ? 'text-rose-600' : 'text-slate-700'}`}>
                          {entryCredit.toLocaleString()} €
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Live Financial Impact Summary */}
            {entries.some(e => e.lines.some(l => l.debit > 0 || l.credit > 0)) && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-8 p-6 bg-slate-50 rounded-2xl border border-slate-200 border-dashed"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white shadow-sm">
                    <Calculator size={16} />
                  </div>
                  <h6 className="text-[10px] font-black text-slate-800 uppercase tracking-widest">Impacto Financiero en Tiempo Real</h6>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="p-3 bg-white rounded-xl border border-slate-100 shadow-sm">
                    <p className="text-[8px] font-black text-slate-400 uppercase tracking-tight mb-1">Resultado Estimado (I - G)</p>
                    <div className="flex items-center justify-between">
                      <span className={`text-xs font-black ${resultValue >= 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
                        {resultValue.toFixed(2)}€
                      </span>
                      {resultValue > 0 ? <ArrowUpRight size={12} className="text-emerald-500" /> : <ArrowDownRight size={12} className="text-rose-500" />}
                    </div>
                  </div>
                  <div className="p-3 bg-white rounded-xl border border-slate-100 shadow-sm">
                    <p className="text-[8px] font-black text-slate-400 uppercase tracking-tight mb-1">Solvencia Actual (Activo/Pasivo)</p>
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-black text-slate-900">
                        {totalLiabilities > 0 ? (totalAssets / totalLiabilities).toFixed(2) : totalAssets > 0 ? '∞' : '0.00'}
                      </span>
                      <ScaleIcon size={12} className="text-indigo-400" />
                    </div>
                  </div>
                  <div className="p-3 bg-white rounded-xl border border-slate-100 shadow-sm">
                    <p className="text-[8px] font-black text-slate-400 uppercase tracking-tight mb-1">Fondo de Maniobra</p>
                    <p className={`text-[9px] font-black uppercase ${totalEquity > 0 ? 'text-emerald-500' : 'text-rose-500'}`}>
                      {totalAssets > totalLiabilities ? 'Positivo' : 'Riesgo Técnico'}
                    </p>
                  </div>
                </div>

                <AnimatePresence>
                  {saldoCaja < -0.01 && (
                    <motion.div 
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="mt-4 p-3 bg-amber-50 border border-amber-100 rounded-xl flex items-start gap-2 overflow-hidden"
                    >
                      <AlertCircle size={14} className="text-amber-500 shrink-0 mt-0.5" />
                      <p className="text-[10px] font-bold text-amber-700 leading-tight">
                        No hay saldo suficiente para esta operación. Puede ser necesario registrar un asiento previo. Revisa si necesitas una aportación de socios, financiación o entrada de efectivo.
                      </p>
                    </motion.div>
                  )}

                  {saldoBanco < -0.01 && (
                    <motion.div 
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="mt-4 p-3 bg-amber-50 border border-amber-100 rounded-xl flex items-start gap-2 overflow-hidden"
                    >
                      <AlertCircle size={14} className="text-amber-500 shrink-0 mt-0.5" />
                      <p className="text-[10px] font-bold text-amber-700 leading-tight">
                        Descubierto bancario: No hay saldo suficiente para esta operación. Puede ser necesario registrar un asiento previo. Revisa si necesitas una aportación de socios, financiación o entrada de efectivo.
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
                
                <button 
                  onClick={() => setShowVisualizer(true)}
                  className="mt-4 w-full py-2.5 bg-white border border-indigo-100 text-indigo-600 hover:bg-indigo-50 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all flex items-center justify-center gap-2 shadow-sm"
                >
                  <Lightbulb size={14} className="text-amber-500" />
                  Ver Análisis Estratégico Completo
                </button>
              </motion.div>
            )}

            {isCompleted && (
              <div className="mt-8">
                <AnalysisAndNormative 
                  uaId={currentExercise?.ua || (selectedLevel === 0 ? 'UA1' : selectedLevel === 4 ? 'UA6' : 'UA2')} 
                />
              </div>
            )}
          </div>

          <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row gap-3">
            {isCompleted ? (
              <div className="flex-1 bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-100 p-4 rounded-2xl flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-emerald-600 rounded-full flex items-center justify-center text-white shadow-lg">
                    <Trophy size={20} />
                  </div>
                  <div>
                    <h5 className="text-[10px] font-black text-emerald-900 uppercase tracking-widest leading-none mb-1">Práctica Superada</h5>
                    <p className="text-[9px] font-bold text-emerald-600 uppercase tracking-tighter">Ejercicio registrado en tu historial</p>
                  </div>
                </div>
                <button 
                  onClick={() => {
                    const levelExercises = PRELOADED_EXERCISES.filter(ex => 
                      ex.level === selectedLevel && ex.ua === 'UA1'
                    );

                    if (activeExerciseIndex < levelExercises.length - 1) {
                      setActiveExerciseIndex(idx => idx + 1);
                    } else {
                      // Fin de los ejercicios del nivel actual
                      if (selectedLevel === 0) {
                        setSelectedLevel(1);
                        setActiveExerciseIndex(0);
                      } else if (selectedLevel === 1) {
                        setSelectedLevel(4);
                        setActiveExerciseIndex(0);
                      } else if (selectedLevel === 4) {
                        // Todos los niveles de UA1 completados
                        onCompleteExercise?.(currentExercise.id);
                        // Trigger final success state within component or redirect
                        setIsReadyToComplete(true);
                      }
                    }
                    resetPractice();
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="px-6 py-2.5 bg-white text-emerald-700 rounded-xl text-[10px] font-black uppercase tracking-widest border border-emerald-200 hover:bg-emerald-100 transition-all shadow-sm"
                >
                  {(selectedLevel === 4 && activeExerciseIndex === PRELOADED_EXERCISES.filter(ex => ex.level === 4 && ex.ua === 'UA1').length - 1) 
                    ? 'Finalizar Repaso UA1' 
                    : 'Siguiente Ejercicio'}
                </button>
              </div>
            ) : isReadyToComplete ? (
              <motion.button 
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                onClick={() => {
                  onCompleteExercise?.(currentExercise.id);
                  onComplete?.();
                  setIsReadyToComplete(false);
                }}
                className="flex-1 bg-emerald-600 text-white py-4 rounded-2xl font-black text-xs uppercase tracking-[0.2em] flex items-center justify-center gap-3 hover:bg-emerald-700 transition-all shadow-2xl shadow-emerald-200 active:scale-95 group"
              >
                <Trophy size={20} className="group-hover:rotate-12 transition-transform" />
                Finalizar Repaso y Volver al Menú
              </motion.button>
            ) : (
              <>
                <button 
                  onClick={() => {
                    validate();
                    setAttempts(prev => prev + 1);
                  }}
                  className="flex-1 bg-slate-900 text-white py-3 rounded-xl font-black text-[11px] uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-slate-800 transition-all shadow-lg active:scale-[0.98]"
                >
                  <CheckCircle2 size={16} /> Comprobar Ejercicio
                </button>
                {attempts >= 2 && !showJustification && (
                  <button 
                    onClick={() => setShowJustification(true)}
                    className="flex-1 bg-amber-50 text-amber-700 border border-amber-200 py-3 rounded-xl font-black text-[11px] uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-amber-100 transition-all"
                  >
                    <Lightbulb size={16} /> Ver Ayuda y Solución
                  </button>
                )}
              </>
            )}
            {!isReadyToComplete && (
              <button 
                onClick={resetPractice}
                className="px-6 py-3 bg-slate-100 text-slate-500 rounded-xl font-black text-[10px] uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-rose-50 hover:text-rose-600 transition-all"
              >
                <RotateCcw size={14} /> Reiniciar ejercicio
              </button>
            )}
          </div>

          <AnimatePresence>
            {warning && !error && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="mt-4 p-4 bg-amber-50 border border-amber-100 rounded-xl flex gap-3 text-amber-700"
              >
                <AlertCircle size={20} className="shrink-0" />
                <p className="text-sm font-bold leading-relaxed whitespace-pre-wrap">{warning}</p>
              </motion.div>
            )}

            {error && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="mt-4 p-4 bg-rose-50 border border-rose-100 rounded-xl flex gap-3 text-rose-700"
              >
                <AlertCircle size={20} className="shrink-0" />
                <p className="text-sm font-bold leading-relaxed">{error}</p>
              </motion.div>
            )}
            
            {showJustification && currentExercise.justification && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="mt-4 p-6 bg-amber-50 border-2 border-amber-200 rounded-2xl space-y-3 relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
                  <Lightbulb size={64} className="text-amber-600" />
                </div>
                <h4 className="text-xs font-black text-amber-600 uppercase tracking-widest flex items-center gap-2">
                   <Info size={14} /> Justificación Técnica
                </h4>
                <p className="text-sm font-bold text-amber-900 leading-relaxed italic">
                  "{currentExercise.justification}"
                </p>
                <div className="pt-2">
                  <p className="text-[10px] font-medium text-amber-700">Recuerda: El PGC exige que la contabilidad refleje la imagen fiel del patrimonio.</p>
                </div>
              </motion.div>
            )}
            {isCompleted && selectedLevel !== 0 && selectedLevel !== 4 && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="mt-4 p-4 bg-emerald-50 border border-emerald-100 rounded-xl flex flex-col gap-3 text-emerald-700"
              >
                <div className="flex gap-3 items-start">
                  <CheckCircle2 size={20} className="shrink-0" />
                  <p className="text-sm font-bold leading-relaxed">¡Buen trabajo! Has completado la lógica del ejercicio propuesto correctamente. Observa cómo han cambiado el Activo, Pasivo y Patrimonio Neto en el balance.</p>
                </div>
                <div className="flex gap-2 pl-8">
                  <button 
                    onClick={() => setShowVisualizer(true)}
                    className="flex items-center gap-1.5 px-4 py-2 bg-emerald-600 text-white rounded-lg text-xs font-black uppercase tracking-widest hover:bg-emerald-700 transition-all shadow-md active:scale-95"
                  >
                     <BookOpen size={14} /> Ver Libro Mayor y Balance
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </>
      )}
            </div>
          </div>
        </div>

      <AnimatePresence>
        {showVisualizer && (
          <ReviewExerciseVisualizer 
            entries={entries} 
            accounts={availableAccountsForSelector}
            onClose={() => setShowVisualizer(false)} 
          />
        )}
      </AnimatePresence>
    </div>
  );
}

function ResultMiniCard({ label, expected, actual }: { label: string; expected: number; actual: number }) {
  const isCorrect = expected === actual;
  return (
    <div className={`p-4 rounded-2xl border transition-all ${isCorrect ? 'bg-emerald-50 border-emerald-100 flex items-center justify-between' : 'bg-rose-50 border-rose-100 flex flex-col justify-center'}`}>
      <div>
        <p className={`text-[9px] font-black uppercase tracking-[0.2em] mb-1 ${isCorrect ? 'text-emerald-600' : 'text-rose-600'}`}>
          {label} {isCorrect ? '✓' : '✗'}
        </p>
        <p className={`text-sm font-black font-mono ${isCorrect ? 'text-emerald-900' : 'text-rose-900'}`}>{actual.toLocaleString()}€</p>
      </div>
      {!isCorrect && (
        <div className="mt-2 pt-2 border-t border-rose-200/50">
          <p className="text-[8px] font-bold text-rose-400 uppercase tracking-tighter italic">Esperado: {expected.toLocaleString()}€</p>
        </div>
      )}
    </div>
  );
}

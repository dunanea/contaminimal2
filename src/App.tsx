/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo, useEffect, useCallback } from 'react';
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
  GraduationCap,
  Award,
  FileText,
  MessageSquare,
  Trash2,
  Book,
  ArrowRightLeft,
  HelpCircle,
  ClipboardList,
  ShoppingCart,
  PenTool,
  Layout,
  Eye
} from 'lucide-react';
import { Account, AccountType, JournalEntry } from './types';
import { PGC_ACCOUNTS } from './constants/pgc';
import { PRELOADED_EXERCISES } from './constants/exercises';
import Fundamentals from './components/Fundamentals';
import JournalEntries from './components/JournalEntries';
import TAccounts from './components/TAccounts';
import FinancialStatements from './components/FinancialStatements';
import AIAssistant from './components/AIAssistant';
import ConceptTest from './components/ConceptTest';
import ReviewExercises from './components/ReviewExercises';
import Syllabus from './components/Syllabus';
import FinalEvaluation from './components/FinalEvaluation';
import { FINAL_QUESTIONS } from './constants/finalEvaluation';
import PatrimonyQuiz from './components/PatrimonyQuiz';
import PGCQuiz from './components/PGCQuiz';
import ReviewUA4 from './components/ReviewUA4';
import ReviewUA5 from './components/ReviewUA5';
import ReviewUA8 from './components/ReviewUA8';
import ReviewUA9 from './components/ReviewUA9';
import ReviewUA10 from './components/ReviewUA10';
import ReviewUA11 from './components/ReviewUA11';
import ReviewUA17 from './components/ReviewUA17';
import PurchasesQuiz from './components/PurchasesQuiz';
import QuizzesHub from './components/QuizzesHub';
import PracticesHub from './components/PracticesHub';
import SummarySection from './components/SummarySection';
import PracticalSummary from './components/PracticalSummary';
import Dashboard from './components/Dashboard';
import TAccountExercise from './components/TAccountExercise';
import PatrimonyPracticeUA2 from './components/PatrimonyPracticeUA2';
import SalesIncomeQuizUA6 from './components/SalesIncomeQuizUA6';
import UA1Practice from './components/UA1Practice';
import UA1SupuestoBasico from './components/UA1SupuestoBasico';
import { UserMenu } from './components/UserMenu';
import { useAuth } from './context/AuthContext';
import { persistenceService } from './services/persistenceService';
import { roundTo2, parseAccountingNumber } from './utils/accounting';

import AccountsQuiz from './components/AccountsQuiz';
import RegularizationQuiz from './components/RegularizationQuiz';
import VATQuiz from './components/VATQuiz';
import CreditsQuiz from './components/CreditsQuiz';
import StatementsQuiz from './components/StatementsQuiz';
import UA11Quiz from './components/UA11Quiz';
import UA12Quiz from './components/UA12Quiz';
import UA13Quiz from './components/UA13Quiz';
import UA14Quiz from './components/UA14Quiz';
import UA15Quiz from './components/UA15Quiz';
import UA16Quiz from './components/UA16Quiz';
import UA17Quiz from './components/UA17Quiz';
import UA18Quiz from './components/UA18Quiz';
import UA19Quiz from './components/UA19Quiz';
import UA20Quiz from './components/UA20Quiz';
import UA21Quiz from './components/UA21Quiz';
import UA22Quiz from './components/UA22Quiz';
import UA23Quiz from './components/UA23Quiz';
import UA24Quiz from './components/UA24Quiz';

export default function App() {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'syllabus' | 'fundamentals' | 'journal' | 'ledgers' | 'statements' | 'ai' | 'test' | 'quiz' | 'pgc-quiz' | 'purchases-quiz' | 'accounts-quiz' | 'regularization-quiz' | 'sales-income-quiz' | 'vat-quiz' | 'credits-quiz' | 'statements-quiz' | 'ua11-quiz' | 'ua12-quiz' | 'ua13-quiz' | 'ua14-quiz' | 'ua15-quiz' | 'ua16-quiz' | 'ua17-quiz' | 'ua18-quiz' | 'ua19-quiz' | 'ua20-quiz' | 'ua21-quiz' | 'ua22-quiz' | 'ua23-quiz' | 'ua24-quiz' | 'quizzes-hub' | 'practices-hub' | 'review' | 'review-ua4' | 'review-ua5' | 'review-ua8' | 'review-ua9' | 'review-ua10' | 'review-ua11' | 'review-ua17' | 'summaries' | 'practical-summary' | 't-account-practice' | 'practice-ua2' | 'ua1-practice' | 'ua1-supuesto' | 'final-evaluation'>('dashboard');
  const [uaFilter, setUaFilter] = useState<string | null>(null);
  const [accounts, setAccounts] = useState<Account[]>(() => {
    const saved = localStorage.getItem('conta_accounts');
    const parsed = saved ? JSON.parse(saved) : PGC_ACCOUNTS;
    return parsed.map((acc: Account) => {
      const pgcMatch = PGC_ACCOUNTS.find(p => p.code === acc.code);
      if (pgcMatch) return { ...acc, name: pgcMatch.name };
      return acc;
    });
  });
  const [entries, setEntries] = useState<JournalEntry[]>(() => {
    const saved = localStorage.getItem('conta_entries');
    let initialEntries: JournalEntry[] = [];
    
    if (saved) {
      initialEntries = JSON.parse(saved);
      // Migration & Parsing: ensure all debits/credits are actual numbers and rounded
      initialEntries.forEach((entry: JournalEntry) => {
        entry.lines.forEach((line: any) => {
          line.debit = parseAccountingNumber(line.debit);
          line.credit = parseAccountingNumber(line.credit);
          
          const pgcMatch = PGC_ACCOUNTS.find(p => p.code === line.accountCode);
          if (pgcMatch) {
            line.accountName = pgcMatch.name;
          } else if (line.accountName && line.accountName.startsWith('Cuenta manual ')) {
            line.accountName = `Cuenta ${line.accountCode}`;
          }
        });
      });
      return initialEntries;
    }
    
    // Initial entry for Capital
    return [{
      id: 'init-1',
      date: new Date().toISOString().split('T')[0],
      description: 'Aportación inicial de capital',
      lines: [
        { accountId: '572', accountCode: '572', accountName: 'Bancos e inst. de crédito', debit: 1000, credit: 0 },
        { accountId: '100', accountCode: '100', accountName: 'Capital social', debit: 0, credit: 1000 }
      ]
    }];
  });
  const [activeExerciseId, setActiveExerciseId] = useState<string | null>(null);
  const [completedExerciseIds, setCompletedExerciseIds] = useState<string[]>(() => {
    const saved = localStorage.getItem('conta_completed');
    return saved ? JSON.parse(saved) : [];
  });
  const [completedQuizzes, setCompletedQuizzes] = useState<Record<string, number>>(() => {
    const saved = localStorage.getItem('conta_completed_quizzes');
    return saved ? JSON.parse(saved) : {};
  });
  const [customAccounts, setCustomAccounts] = useState<(Account & { exerciseId?: string })[]>(() => {
    const saved = localStorage.getItem('conta_custom_accounts');
    const parsed = saved ? JSON.parse(saved) : [];
    return parsed.map((acc: any) => {
      const pgcMatch = PGC_ACCOUNTS.find(p => p.code === acc.code);
      if (pgcMatch) {
        return { ...acc, name: pgcMatch.name };
      }
      return acc;
    });
  });

  // Global Sync: Keep main accounts list updated with custom accounts
  useEffect(() => {
    setAccounts(prev => {
      const newAccounts = [...prev];
      let changed = false;
      customAccounts.forEach(ca => {
        if (!newAccounts.some(a => a.code === ca.code)) {
          newAccounts.push(ca);
          changed = true;
        }
      });
      return changed ? newAccounts : prev;
    });
  }, [customAccounts]);

  // UA practice mapping for progress calculation
  const UA_PRACTICE_MAPPING = useMemo<Record<string, string[]>>(() => ({
    'UA1': ['ua1-practice', 'ua1-supuesto', 'review'],
    'UA2': ['practice-ua2', 'ex-ua2-apolo-asientos'],
    'UA3': ['t-account-practice'],
    'UA4': ['review-ua4'],
    'UA5': ['review-ua5'],
    'UA6': ['ex-ua6-horizonte'],
    'UA7': ['ex-ua7-delta', 'ex-ua7-valoracion', 'ex-ua7-barca'],
    'UA8': ['review-ua8', 'ex-ua6-arcoiris', 'ex-ua6-apolo'],
    'UA9': ['review-ua9'],
    'UA10': ['review-ua10'],
    'UA11': ['review-ua11'],
    'UA12': ['ex-ua12-distribucion', 'ex-ua12-saneamiento'],
    'UA13': ['ex-ua13-financiacion'],
    'UA14': ['ex-ua14-ampliacion-completa'],
    'UA15': ['ex-ua15-concesion', 'ex-ua15-pago-cuota', 'ex-ua15-reclasificacion', 'ex-ua15-gastos-apertura', 'ex-ua15-poliza-credito', 'ex-ua15-caso-completo'],
    'UA16': ['ex-ua16-completo'],
    'UA17': ['review-ua17'],
    'UA18': ['ex-ua18-completo'],
    'UA19': ['ex-ua19-completo'],
    'UA20': ['ex-ua20-completo'],
    'UA21': ['ex-ua21-completo'],
    'UA22': ['ex-ua22-completo'],
    'UA23': ['ex-ua23-completo'],
    'UA24': ['ex-ua24-completo'],
    'UA25': ['ex-global-master'],
  }), []);

  const getUAProgress = useCallback((ua: string) => {
    const practices = UA_PRACTICE_MAPPING[ua] || [];
    if (practices.length === 0) return 0;
    
    const completedCount = practices.filter(id => {
      if (id === 'review') {
        return completedExerciseIds.some(eid => 
          eid.startsWith('ex-basic-') || eid.startsWith('ex-patrimonio-') || 
          eid.startsWith('ex-01') || eid.startsWith('ex-02') || eid.startsWith('ex-03')
        );
      }
      if (id === 'review-ua4' || id === 'ex-ua4-global') {
        return completedExerciseIds.includes('ex-ua4-global') || 
               completedExerciseIds.includes('review-ua4') ||
               completedExerciseIds.includes('ex-ua4-b1') ||
               completedExerciseIds.includes('ex-ua4-b2') ||
               completedExerciseIds.includes('ex-ua4-b3') ||
               completedExerciseIds.includes('ex-ua4-b4') ||
               completedExerciseIds.includes('ex-ua4-b9');
      }
      if (id === 'review-ua8' || id === 'ex-ua8-práctico') {
        return completedExerciseIds.includes('ex-ua8-práctico') || completedExerciseIds.includes('review-ua8');
      }
      if (id === 'review-ua9') return (completedExerciseIds.includes('ex-ua9-software') || completedExerciseIds.includes('ex-ua9-prestamo')) || completedExerciseIds.includes('review-ua9');
      if (id === 'review-ua10') return (completedExerciseIds.includes('ex-ua10-liquidacion') || completedExerciseIds.includes('ex-ua10-diferencias')) || completedExerciseIds.includes('review-ua10');
      if (id === 'review-ua11') return (completedExerciseIds.includes('ex-ua11-completa') || completedExerciseIds.includes('review-ua11'));
      if (id === 'review-ua17') return (completedExerciseIds.includes('ex-ua17-completo') || completedExerciseIds.includes('review-ua17'));
      
      return completedExerciseIds.includes(id);
    }).length;

    return Math.round((completedCount / practices.length) * 100);
  }, [completedExerciseIds, UA_PRACTICE_MAPPING]);

  const isUACompleted = useCallback((ua: string) => {
    return getUAProgress(ua) === 100;
  }, [getUAProgress]);

  // Filtered entries for the active context
  const activeEntries = useMemo(() => {
    if (!activeExerciseId) return entries.filter(e => !e.exerciseId);
    return entries.filter(e => e.exerciseId === activeExerciseId);
  }, [entries, activeExerciseId]);

  const [isResettingAll, setIsResettingAll] = useState(false);

  useEffect(() => {
    updateBalances(entries, activeExerciseId);
  }, [entries, activeExerciseId]);

  useEffect(() => {
    localStorage.setItem('conta_accounts', JSON.stringify(accounts));
    localStorage.setItem('conta_entries', JSON.stringify(entries));
    localStorage.setItem('conta_completed', JSON.stringify(completedExerciseIds));
    localStorage.setItem('conta_completed_quizzes', JSON.stringify(completedQuizzes));
    localStorage.setItem('conta_custom_accounts', JSON.stringify(customAccounts));
  }, [accounts, entries, completedExerciseIds, completedQuizzes, customAccounts]);

  const [globalSuccess, setGlobalSuccess] = useState<{ title: string; message: string } | null>(null);

  const triggerGlobalSuccess = (title: string, message: string, shouldRedirect: boolean = false) => {
    setGlobalSuccess({ title, message });
    setTimeout(() => {
      setGlobalSuccess(null);
      if (shouldRedirect) {
        setActiveTab('practices-hub');
      }
    }, 3000);
  };

  const handleQuizFinish = (quizId: string, score: number) => {
    setCompletedQuizzes(prev => ({ ...prev, [quizId]: score }));
  };

  const addEntry = (entrySnapshot: JournalEntry) => {
    const entry = { 
      ...entrySnapshot, 
      exerciseId: entrySnapshot.exerciseId || activeExerciseId || undefined 
    };
    setEntries(prev => {
      const newEntries = [...prev, entry];
      return newEntries;
    });
  };

  // Check if UA completion finished a UA - manually triggered when needed
  const checkUACompletion = useCallback((uaCode: string, currentCompleted: string[]) => {
    const practices = UA_PRACTICE_MAPPING[uaCode] || [];
    if (practices.length > 0 && practices.every(id => currentCompleted.includes(id))) {
      // Disabled automatic notification per user request for a quieter experience
      // triggerGlobalSuccess(`¡Unidad ${uaCode} Completada!`, `Has finalizado con éxito todas las prácticas de esta unidad.`);
    }
  }, [UA_PRACTICE_MAPPING, triggerGlobalSuccess]);

  const addCustomAccount = (acc: Account) => {
    setCustomAccounts(prev => {
      // Prevent duplicates in custom list AND check against standard PGC list
      if (prev.some(ca => ca.code === acc.code) || PGC_ACCOUNTS.some(p => p.code === acc.code)) return prev;
      const updated = [...prev, { ...acc, exerciseId: undefined }]; // exerciseId undefined makes it global
      localStorage.setItem('conta_custom_accounts', JSON.stringify(updated));
      return updated;
    });
    
    // Also add to the current session's accounts to make it immediately selectable
    setAccounts(prev => {
      if (prev.some(a => a.code === acc.code)) return prev;
      return [...prev, acc];
    });
  };

  const updateBalances = (allEntries: JournalEntry[], filterId: string | null) => {
    // Merge standard and custom accounts, avoiding duplicates by code
    const activeCustom = customAccounts.filter(ca => !ca.exerciseId || ca.exerciseId === filterId);
    
    // Create the base list from PGC
    let newAccounts = [...PGC_ACCOUNTS].map(a => ({ ...a, balance: 0 }));
    
    // Add custom accounts only if they don't already exist in PGC (by code)
    activeCustom.forEach(ca => {
      if (!newAccounts.some(a => a.code === ca.code)) {
        newAccounts.push({ ...ca, balance: 0 });
      }
    });
    
    const activeExercise = PRELOADED_EXERCISES.find(ex => ex.id === filterId);

    // 0. Add initial balances from exercise
    if (activeExercise?.initialBalances) {
      activeExercise.initialBalances.forEach(bal => {
        const accIdx = newAccounts.findIndex(acc => acc.code === bal.code);
        if (accIdx !== -1) {
          const acc = newAccounts[accIdx];
          const val = (Number(bal.debit) || 0) - (Number(bal.credit) || 0);
          if (acc.type === AccountType.ASSET || acc.type === AccountType.EXPENSE) {
            newAccounts[accIdx].balance += val;
          } else {
            newAccounts[accIdx].balance += -val;
          }
        }
      });

      // PEDAGOGICAL PROTECTION: Ensure opening balance is zero sum (A = P + PN)
      // Any difference is attributed to Capital Social (100) or Reserves (110)
      const currentAssetsI = newAccounts.filter(a => a.type === AccountType.ASSET).reduce((s, a) => s + a.balance, 0);
      const currentLiabilitiesI = newAccounts.filter(a => a.type === AccountType.LIABILITY).reduce((s, a) => s + a.balance, 0);
      const currentEquityI = newAccounts.filter(a => a.type === AccountType.EQUITY).reduce((s, a) => s + a.balance, 0);
      
      const openingDiff = currentAssetsI - (currentLiabilitiesI + currentEquityI);
      if (Math.abs(openingDiff) > 0.01) {
        // If positive, we need more Equity (Credit) -> Account 100
        // If negative, we have "Losses" or excessive debt (Debit) -> Account 121
        const targetCode = openingDiff > 0 ? '100' : '121';
        const targetIdx = newAccounts.findIndex(a => a.code === targetCode);
        
        if (targetIdx !== -1) {
          // Both 100 and 121 are EQUITY, so positive balance = Credit, negative = Debit
          newAccounts[targetIdx].balance += openingDiff;
        }
      }
    }

    // Only calculate balances for the current context (isolation)
    const relevantEntries = filterId 
      ? allEntries.filter(e => e.exerciseId === filterId)
      : allEntries.filter(e => !e.exerciseId);

    relevantEntries.forEach(entry => {
      // Create a map for faster lookup if needed, but the current loop is okay for now
      entry.lines.forEach(line => {
        const accIdx = newAccounts.findIndex(acc => acc.id === line.accountId);
        if (accIdx !== -1) {
          const acc = newAccounts[accIdx];
          let balanceChange = 0;
          if (acc.type === AccountType.ASSET || acc.type === AccountType.EXPENSE) {
            balanceChange = roundTo2((Number(line.debit) || 0) - (Number(line.credit) || 0));
          } else {
            balanceChange = roundTo2((Number(line.credit) || 0) - (Number(line.debit) || 0));
          }
          newAccounts[accIdx] = { ...acc, balance: roundTo2(acc.balance + balanceChange) };
        }
      });
    });
    
    setAccounts(newAccounts);
  };

  const deleteEntry = (id: string) => {
    const filteredEntries = entries.filter(e => e.id !== id);
    setEntries(filteredEntries);
    // updateBalances is called via useEffect in main component body
  };

  const resetExercise = (id: string) => {
    setCompletedExerciseIds(prev => prev.filter(eid => eid !== id));
    const filteredEntries = entries.filter(e => e.exerciseId !== id);
    setEntries(filteredEntries);
    setCustomAccounts(prev => prev.filter(ca => ca.exerciseId !== id));
    // updateBalances is called via useEffect(entries, activeExerciseId)
  };

  const completedQuizzesCount = Object.entries(completedQuizzes).filter((entry): entry is [string, number] => typeof entry[1] === 'number' && entry[1] >= 5).length;
  const totalExercises = PRELOADED_EXERCISES.length;
  const totalQuizzes = 24; // Total UAs with quizzes
  const totalSpecial = 1; // Final Evaluation
  const totalItems = totalExercises + totalQuizzes + totalSpecial;
  
  const totalExercisesCompleted = useMemo(() => {
    let count = 0;
    const uaToExercises: Record<string, string[]> = {};
    
    // Map exercises to UAs
    PRELOADED_EXERCISES.forEach(ex => {
      const ua = ex.ua || '';
      if (!uaToExercises[ua]) uaToExercises[ua] = [];
      uaToExercises[ua].push(ex.id);
    });

    PRELOADED_EXERCISES.forEach(ex => {
      const ua = ex.ua || '';
      const isDone = completedExerciseIds.includes(ex.id) || 
                   getUAProgress(ua) === 100;
      
      if (isDone) count++;
    });
    return count;
  }, [completedExerciseIds, UA_PRACTICE_MAPPING]);

  const totalCompleted = totalExercisesCompleted + completedQuizzesCount + (completedExerciseIds.includes('final-evaluation-master') ? 1 : 0);
  
  const progressPercent = totalItems > 0 
    ? Math.round((totalCompleted / totalItems) * 100) 
    : 0;

  const performReset = () => {
    setAccounts(PGC_ACCOUNTS.map(a => ({ ...a, balance: 0 })));
    setEntries([]);
    setCompletedExerciseIds([]);
    setCompletedQuizzes({});
    setActiveExerciseId(null);
    localStorage.clear();
    window.location.reload();
  };

  const toggleExerciseCompleted = (id: string, force?: boolean) => {
    setCompletedExerciseIds(prev => {
      const isCompleted = prev.includes(id);
      if (force === true) return isCompleted ? prev : [...prev, id];
      if (force === false) return prev.filter(eid => eid !== id);
      return isCompleted ? prev.filter(eid => eid !== id) : [...prev, id];
    });
  };

  const loadExercise = (id: string) => {
    setActiveExerciseId(id);
    setActiveTab('journal');
  };

  return (
    <div id="app-root" className="flex h-screen bg-slate-50 text-slate-800 font-sans overflow-hidden">
      <aside className="w-64 bg-white border-r border-slate-200 flex flex-col h-screen sticky top-0 overflow-hidden">
        <div className="p-5 flex-none">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-7 h-7 bg-indigo-600 rounded-lg flex items-center justify-center">
              <span className="text-white text-xs font-bold">C</span>
            </div>
            <h1 className="text-lg font-bold tracking-tight text-slate-900">ContaPro</h1>
          </div>
        </div>

        <nav className="px-5 space-y-0.5 flex-1 overflow-y-auto custom-scrollbar pb-6">
          <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-2 ml-2">Menú Principal</p>
          {[
            { id: 'dashboard', label: 'Inicio', icon: Layout },
            { id: 'syllabus', label: 'Temario', icon: ClipboardList },
            { id: 'fundamentals', label: 'Teoría', icon: BookOpen },
            { id: 'summaries', label: 'Resúmenes', icon: Layout },
            { id: 'practical-summary', label: 'Guía Práctica', icon: Eye },
            { id: 'journal', label: 'Libro Diario', icon: ArrowRightLeft },
            { id: 'ledgers', label: 'Libro Mayor', icon: Calculator },
            { id: 'statements', label: 'Balances', icon: FileText },
            { id: 'quizzes-hub', label: 'Cuestionarios', icon: Brain },
            { id: 'practices-hub', label: 'Prácticas', icon: PenTool },
            { id: 'final-evaluation', label: 'Evaluación Final', icon: Award },
            { id: 'ai', label: 'Consultar IA', icon: MessageSquare },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id as any)}
              className={`w-full flex items-center gap-2.5 px-2.5 py-1.5 rounded-lg transition-all text-sm font-medium ${
                activeTab === item.id 
                  ? 'bg-indigo-50 text-indigo-700' 
                  : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              <item.icon size={14} className={activeTab === item.id ? 'text-indigo-600' : 'text-slate-400'} />
              <span className="text-xs">{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="p-5 border-t border-slate-100 flex-none">
          {isResettingAll ? (
            <div className="mt-6 flex flex-col gap-2 p-3 bg-rose-50 rounded-xl border border-rose-100">
               <p className="text-[9px] font-black text-rose-600 uppercase tracking-widest text-center">¿BORRAR TODO EL PROGRESO?</p>
               <div className="flex gap-2">
                  <button 
                    onClick={performReset}
                    className="flex-1 py-1 bg-rose-600 text-white text-[10px] font-bold rounded-lg uppercase"
                  >
                    SÍ
                  </button>
                  <button 
                    onClick={() => setIsResettingAll(false)}
                    className="flex-1 py-1 bg-slate-200 text-slate-600 text-[10px] font-bold rounded-lg uppercase"
                  >
                    NO
                  </button>
               </div>
            </div>
          ) : (
            <button onClick={() => setIsResettingAll(true)} className="mt-6 w-full flex items-center gap-2 text-[10px] font-bold text-slate-400 hover:text-red-500 transition-colors uppercase tracking-widest pt-4 border-t border-slate-50">
              <Trash2 size={12} /> Reiniciar sesión
            </button>
          )}
        </div>
      </aside>

      <main className="flex-1 overflow-y-auto bg-slate-50">
        <header className="h-16 bg-white border-b border-slate-200 px-8 flex items-center justify-between sticky top-0 z-10">
          <div className="flex items-center gap-4">
            <span className="text-xs font-medium text-slate-400 uppercase tracking-widest">
              {activeTab === 'dashboard' ? 'Panel' : activeTab === 'syllabus' ? 'Curso' : activeTab === 'fundamentals' ? 'Conceptos' : activeTab === 'summaries' ? 'Resumen' : activeTab === 'practical-summary' ? 'Guía' : activeTab === 'journal' ? 'Registro Diario' : activeTab === 'ledgers' ? 'Contabilidad T' : activeTab === 'statements' ? 'Informes' : activeTab === 'test' ? 'Cuentas' : activeTab.includes('quiz') ? 'Cuestionario' : activeTab === 'quizzes-hub' ? 'Evaluación' : activeTab === 'practices-hub' ? 'Prácticas' : activeTab.startsWith('review-ua') ? 'Práctica' : activeTab === 'review' ? 'Práctica' : activeTab === 't-account-practice' ? 'T-Account' : 'Asistencia'}
            </span>
            <span className="text-slate-200">/</span>
            <span className="text-sm font-bold text-slate-800">
              {activeTab === 'dashboard' ? 'Bienvenida y Progreso' : activeTab === 'syllabus' ? 'Temario General' : activeTab === 'fundamentals' ? 'Fundamentos Contables' : activeTab === 'summaries' ? 'Resumen de Temas' : activeTab === 'practical-summary' ? 'Resumen Práctico' : activeTab === 'journal' ? 'Libro Diario' : activeTab === 'ledgers' ? 'Libro Mayor' : activeTab === 'statements' ? 'Balance de Situación' : activeTab === 'test' ? 'Cuestionario UA 1: Conceptos Básicos' : activeTab === 'accounts-quiz' ? 'Cuestionario UA 3: Las Cuentas' : activeTab === 'quiz' ? 'Cuestionario UA 2: El Patrimonio' : activeTab === 'pgc-quiz' ? 'Cuestionario UA 4: Plan General Contable' : activeTab === 'purchases-quiz' ? 'Cuestionario UA 5: Compras y Gastos' : activeTab === 'sales-income-quiz' ? 'Cuestionario UA 6: Ventas e Ingresos' : activeTab === 'vat-quiz' ? 'Cuestionario UA 8: Fiscalidad e IVA' : activeTab === 'credits-quiz' ? 'Cuestionario UA 9: Créditos y Deudores' : activeTab === 'statements-quiz' ? 'Cuestionario UA 10: IS y Cuentas Anuales' : activeTab.startsWith('ua') && activeTab.endsWith('-quiz') ? `Cuestionario ${activeTab.split('-')[0].toUpperCase()}` : activeTab === 'quizzes-hub' ? 'Centro de Cuestionarios' : activeTab === 'practices-hub' ? 'Taller de Prácticas' : activeTab.startsWith('review-ua') ? `Ejercicios ${activeTab.split('-')[1].toUpperCase()}` : activeTab === 'review' ? 'Ejercicios de Repaso' : activeTab === 't-account-practice' ? 'Dinámica de Cuentas' : 'Asistente IA'}
            </span>
          </div>
          <div className="flex items-center gap-3">
            <UserMenu />
          </div>
        </header>

        <div className="max-w-6xl mx-auto p-6 md:p-8 min-h-screen">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
            >
              {activeTab === 'dashboard' && (
                <Dashboard 
                  progressPercent={progressPercent}
                  completedCount={totalCompleted}
                  totalPossible={totalItems}
                  completedIds={completedExerciseIds}
                  onLoadExercise={loadExercise}
                  completedQuizzes={completedQuizzes}
                  onToggleCompleted={toggleExerciseCompleted}
                  getUAProgress={getUAProgress}
                  isUACompleted={isUACompleted}
                  uaPracticeMapping={UA_PRACTICE_MAPPING}
                />
              )}
              {activeTab === 'syllabus' && (
                <Syllabus 
                  completedQuizzes={Object.entries(completedQuizzes).filter((entry): entry is [string, number] => typeof entry[1] === 'number' && entry[1] >= 5).map(([id]) => id)}
                  onNavigate={(id, ua) => {
                    if (ua) setUaFilter(ua);
                    setActiveTab(id as any);
                  }} 
                  getUAProgress={getUAProgress}
                  isUACompleted={isUACompleted}
                />
              )}
              {activeTab === 'fundamentals' && <Fundamentals onStartExercise={loadExercise} onNavigate={setActiveTab} />}
              {activeTab === 'journal' && (
                <JournalEntries 
                  accounts={accounts} 
                  onAddEntry={addEntry} 
                  onDeleteEntry={deleteEntry}
                  onAddManualAccount={addCustomAccount}
                  entries={activeEntries} 
                  activeExerciseId={activeExerciseId} 
                  onResetExercise={resetExercise}
                  completedExerciseIds={completedExerciseIds}
                  onNavigate={setActiveTab}
                  onComplete={(id) => {
                    toggleExerciseCompleted(id, true);
                    const ex = PRELOADED_EXERCISES.find(e => e.id === id);
                    triggerGlobalSuccess(ex?.title || '¡Práctica Finalizada!', 'Has completado todos los registros con éxito.');
                    setActiveTab('practices-hub');
                  }}
                />
              )}
              {activeTab === 'ledgers' && <TAccounts accounts={accounts} entries={activeEntries} activeExerciseId={activeExerciseId} />}
              {activeTab === 'statements' && <FinancialStatements accounts={accounts} />}
              {activeTab === 'summaries' && (
                <SummarySection 
                  onNavigate={(id, ua) => {
                    if (ua) setUaFilter(ua);
                    if (id.startsWith('ex-')) {
                      loadExercise(id);
                    } else {
                      setActiveTab(id as any);
                    }
                  }} 
                />
              )}
              {activeTab === 'practical-summary' && <PracticalSummary onNavigate={setActiveTab} />}
              {activeTab === 'quizzes-hub' && (
                <QuizzesHub 
                  onSelectQuiz={(id) => setActiveTab(id as any)} 
                  completedQuizzes={Object.entries(completedQuizzes).filter((entry): entry is [string, number] => typeof entry[1] === 'number' && entry[1] >= 5).map(([id]) => id)}
                  quizScores={completedQuizzes}
                />
              )}
              {activeTab === 'practices-hub' && (
                <PracticesHub 
                  uaFilter={uaFilter}
                  onFilterChange={setUaFilter}
                  completedQuizzes={Object.entries(completedQuizzes).filter((entry): entry is [string, number] => typeof entry[1] === 'number' && entry[1] >= 5).map(([id]) => id)}
                  completedExerciseIds={completedExerciseIds}
                  onSelectPractice={(id) => {
                    if (id.startsWith('ex-')) {
                      loadExercise(id);
                    } else {
                      setActiveTab(id as any);
                    }
                  }} 
                />
              )}
              {activeTab === 'test' && <ConceptTest onTabChange={setActiveTab} onFinish={(score) => handleQuizFinish('test', score)} />}
              {activeTab === 'accounts-quiz' && <AccountsQuiz onTabChange={setActiveTab} onFinish={(score) => handleQuizFinish('accounts-quiz', score)} />}
              {activeTab === 'regularization-quiz' && <RegularizationQuiz onTabChange={setActiveTab} onFinish={(score) => handleQuizFinish('regularization-quiz', score)} />}
              {activeTab === 'quiz' && <PatrimonyQuiz onTabChange={setActiveTab} onFinish={(score) => handleQuizFinish('quiz', score)} />}
              {activeTab === 'pgc-quiz' && <PGCQuiz onTabChange={setActiveTab} onFinish={(score) => handleQuizFinish('pgc-quiz', score)} />}
              {activeTab === 'purchases-quiz' && <PurchasesQuiz onTabChange={setActiveTab} onFinish={(score) => handleQuizFinish('purchases-quiz', score)} />}
              {activeTab === 'sales-income-quiz' && <SalesIncomeQuizUA6 onTabChange={setActiveTab} onFinish={(score) => handleQuizFinish('sales-income-quiz', score)} />}
              {activeTab === 'vat-quiz' && <VATQuiz onTabChange={setActiveTab} onFinish={(score) => handleQuizFinish('vat-quiz', score)} />}
              {activeTab === 'credits-quiz' && <CreditsQuiz onTabChange={setActiveTab} onFinish={(score) => handleQuizFinish('credits-quiz', score)} />}
              {activeTab === 'statements-quiz' && <StatementsQuiz onTabChange={setActiveTab} onFinish={(score) => handleQuizFinish('statements-quiz', score)} />}
              {activeTab === 'ua11-quiz' && <UA11Quiz onTabChange={setActiveTab} onFinish={(score) => handleQuizFinish('ua11-quiz', score)} />}
              {activeTab === 'ua12-quiz' && <UA12Quiz onTabChange={setActiveTab} onFinish={(score) => handleQuizFinish('ua12-quiz', score)} />}
              {activeTab === 'ua13-quiz' && <UA13Quiz onTabChange={setActiveTab} onFinish={(score) => handleQuizFinish('ua13-quiz', score)} />}
              {activeTab === 'ua14-quiz' && <UA14Quiz onTabChange={setActiveTab} onFinish={(score) => handleQuizFinish('ua14-quiz', score)} />}
              {activeTab === 'ua15-quiz' && <UA15Quiz onTabChange={setActiveTab} onFinish={(score) => handleQuizFinish('ua15-quiz', score)} />}
              {activeTab === 'ua16-quiz' && <UA16Quiz onTabChange={setActiveTab} onFinish={(score) => handleQuizFinish('ua16-quiz', score)} />}
              {activeTab === 'ua17-quiz' && <UA17Quiz onTabChange={setActiveTab} onFinish={(score) => handleQuizFinish('ua17-quiz', score)} />}
              {activeTab === 'ua18-quiz' && <UA18Quiz onTabChange={setActiveTab} onFinish={(score) => handleQuizFinish('ua18-quiz', score)} />}
              {activeTab === 'ua19-quiz' && <UA19Quiz onTabChange={setActiveTab} onFinish={(score) => handleQuizFinish('ua19-quiz', score)} />}
              {activeTab === 'ua20-quiz' && <UA20Quiz onTabChange={setActiveTab} onFinish={(score) => handleQuizFinish('ua20-quiz', score)} />}
              {activeTab === 'ua21-quiz' && <UA21Quiz onTabChange={setActiveTab} onFinish={(score) => handleQuizFinish('ua21-quiz', score)} />}
              {activeTab === 'ua22-quiz' && <UA22Quiz onTabChange={setActiveTab} onFinish={(score) => handleQuizFinish('ua22-quiz', score)} />}
              {activeTab === 'ua23-quiz' && <UA23Quiz onTabChange={setActiveTab} onFinish={(score) => handleQuizFinish('ua23-quiz', score)} />}
              {activeTab === 'ua24-quiz' && <UA24Quiz onTabChange={setActiveTab} onFinish={(score) => handleQuizFinish('ua24-quiz', score)} />}
              {activeTab === 'review-ua4' && (
                <ReviewUA4 
                  accounts={accounts}
                  entries={entries}
                  onAddEntry={addEntry}
                  onDeleteEntry={deleteEntry}
                  onResetExercise={resetExercise}
                  onLoadExercise={loadExercise} 
                  onAddManualAccount={addCustomAccount}
                  onComplete={() => {
                    toggleExerciseCompleted('review-ua4', true);
                    triggerGlobalSuccess('¡UA4 Completada!', 'Has dominado la estructura y normativa del PGC.');
                    setActiveTab('practices-hub');
                  }} 
                />
              )}
              {activeTab === 'review-ua5' && (
                <ReviewUA5 
                  onAddManualAccount={addCustomAccount}
                  onComplete={() => { 
                    toggleExerciseCompleted('review-ua5', true); 
                    triggerGlobalSuccess('¡Compras y Gastos!', 'Has registrado correctamente la operativa del Grupo 6.'); 
                    setActiveTab('practices-hub'); 
                  }} 
                />
              )}
              {activeTab === 'review-ua8' && (
                <ReviewUA8 
                  onAddManualAccount={addCustomAccount}
                  onComplete={() => { 
                    toggleExerciseCompleted('review-ua8', true); 
                    triggerGlobalSuccess('¡Fiscalidad e IGIC!', 'Dominio total de la liquidación de impuestos indirectos.'); 
                    setActiveTab('practices-hub'); 
                  }} 
                />
              )}
              {activeTab === 'review-ua9' && (
                <ReviewUA9 
                  accounts={accounts}
                  onAddManualAccount={addCustomAccount}
                  onComplete={() => { 
                    toggleExerciseCompleted('review-ua9', true); 
                    triggerGlobalSuccess('¡Créditos y Deudores!', 'Gestión experta de insolvencias y derechos de cobro.'); 
                    setActiveTab('practices-hub'); 
                  }} 
                />
              )}
              {activeTab === 'review-ua10' && <ReviewUA10 onComplete={() => { toggleExerciseCompleted('review-ua10', true); triggerGlobalSuccess('¡Cuentas Anuales!', 'Formulación completa de estados financieros.'); setActiveTab('practices-hub'); }} />}
              {activeTab === 'review-ua11' && <ReviewUA11 onComplete={() => { toggleExerciseCompleted('review-ua11', true); triggerGlobalSuccess('¡Constitución!', 'Has dominado el proceso de fundación de sociedades.'); setActiveTab('practices-hub'); }} />}
              {activeTab === 'review-ua17' && (
                <ReviewUA17 
                  onAddManualAccount={addCustomAccount}
                  onComplete={() => { 
                    toggleExerciseCompleted('review-ua17', true); 
                    triggerGlobalSuccess('¡Maestro del Inmovilizado!', 'Adquisición, amortización y bajas completadas.'); 
                    setActiveTab('practices-hub'); 
                  }} 
                />
              )}
              {activeTab === 't-account-practice' && <TAccountExercise onComplete={() => { toggleExerciseCompleted('t-account-practice', true); triggerGlobalSuccess('¡Dinámica de Cuentas!', 'Entiendes perfectamente cómo fluye la información en el Mayor.'); setActiveTab('practices-hub'); }} />}
              {activeTab === 'review' && (
                <ReviewExercises 
                  onAddManualAccount={addCustomAccount}
                  completedExerciseIds={completedExerciseIds} 
                  onCompleteExercise={(id) => {
                    toggleExerciseCompleted(id, true);
                    triggerGlobalSuccess('¡Completado!', 'Has superado el reto con éxito.', false);
                  }} 
                  onComplete={() => {
                    setActiveTab('practices-hub');
                  }}
                />
              )}
              {activeTab === 'practice-ua2' && (
                <PatrimonyPracticeUA2 
                  onComplete={() => {
                    toggleExerciseCompleted('practice-ua2', true);
                    triggerGlobalSuccess('¡Patrimonio Neto!', 'Has clasificado correctamente los elementos patrimoniales.');
                    setActiveTab('practices-hub');
                  }} 
                  onNavigateToQuiz={() => setActiveTab('quiz')}
                />
              )}
              {activeTab === 'ua1-practice' && (
                <UA1Practice 
                  onComplete={() => {
                    toggleExerciseCompleted('ua1-practice', true);
                    triggerGlobalSuccess('¡Bienvenido a Contabilidad!', 'Has completado tu primera práctica de fundamentos.');
                    setActiveTab('practices-hub');
                  }} 
                />
              )}
              {activeTab === 'ua1-supuesto' && (
                <UA1SupuestoBasico 
                  onComplete={() => {
                    toggleExerciseCompleted('ua1-supuesto', true);
                    triggerGlobalSuccess('¡Supuesto Luna S.L.!', 'Has identificado todos los hechos contables con éxito.');
                    setActiveTab('practices-hub');
                  }} 
                />
              )}
              {activeTab === 'final-evaluation' && (
                <FinalEvaluation 
                  accounts={accounts} 
                  totalProgress={progressPercent}
                  onAddManualAccount={addCustomAccount}
                  isCompleted={completedExerciseIds.includes('final-evaluation-master')}
                  onComplete={() => {
                    toggleExerciseCompleted('final-evaluation-master', true);
                    triggerGlobalSuccess('¡CERTIFICACIÓN OBTENIDA!', 'Has superado con éxito la evaluación final global. ¡Felicidades, experto!');
                  }}
                />
              )}
              {activeTab === 'ai' && <AIAssistant />}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>

      <AnimatePresence>
        {globalSuccess && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm"
          >
            <div className="bg-white rounded-3xl p-8 shadow-2xl max-w-sm w-full text-center border border-emerald-100">
              <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 size={40} className="text-emerald-600" />
              </div>
              <h3 className="text-2xl font-black text-slate-900 mb-2">{globalSuccess.title}</h3>
              <p className="text-slate-500 font-medium text-sm">{globalSuccess.message}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}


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
  Lightbulb,
  ExternalLink,
  Table as TableIcon,
  ArrowRight,
  ArrowUpRight,
  X,
  HelpCircle,
  Book,
  FileCode,
  Plus,
  Trash2,
  Save,
  AlertCircle
} from 'lucide-react';
import { PGC_ACCOUNTS } from '../constants/pgc';
import PageBanner from './PageBanner';
import { Account, JournalEntry, JournalLine, AccountType } from '../types';
import SearchableAccountSelector from './SearchableAccountSelector';
import { parseAccountingNumber } from '../utils/accounting';
import AnalysisAndNormative from './AnalysisAndNormative';

type Block = 1 | 2 | 3 | 4;

interface Props {
  onLoadExercise?: (id: string) => void;
  onComplete?: () => void;
  accounts: Account[];
  entries: JournalEntry[];
  onAddEntry: (entry: JournalEntry) => void;
  onDeleteEntry: (id: string) => void;
  onResetExercise: (id: string) => void;
}

const JournalForm = ({ 
  onAdd, 
  onDelete,
  onReset,
  onShowViz,
  onAddManualAccount,
  accounts, 
  exerciseId,
  entries 
}: { 
  onAdd: (e: any) => void, 
  onDelete: (id: string) => void,
  onReset: (id: string) => void,
  onShowViz?: () => void,
  onAddManualAccount?: (acc: Account) => void,
  accounts: Account[], 
  exerciseId: string,
  entries: JournalEntry[]
}) => {
  const [desc, setDesc] = useState('');
  const [formLines, setFormLines] = useState<JournalLine[]>([
    { accountId: '', debit: 0, credit: 0 },
    { accountId: '', debit: 0, credit: 0 }
  ]);

  const exerciseEntries = entries.filter(e => e.exerciseId === exerciseId);

  const tDebit = formLines.reduce((sum, l) => sum + (parseAccountingNumber(l.debit) || 0), 0);
  const tCredit = formLines.reduce((sum, l) => sum + (parseAccountingNumber(l.credit) || 0), 0);
  const balanced = Math.abs(tDebit - tCredit) < 0.01 && tDebit > 0;

  const [error, setError] = useState<string | null>(null);

  const handleSave = () => {
    if (!balanced || !desc) return;
    setError(null);

    // Validation for account nature
    for (const line of formLines) {
      if (!line.accountId) continue;
      const acc = accounts.find(a => a.id === line.accountId);
      if (!acc) continue;

      const isDebit = parseAccountingNumber(line.debit) > 0;
      const isCredit = parseAccountingNumber(line.credit) > 0;

      if (acc.code === '100' && isDebit) {
        setError(`¡Error Crítico! La cuenta de Capital Social (${acc.code}) nunca puede nacer por el DEBE. Es Neto y de naturaleza Acreedora.`);
        return;
      }
      const isVariacion = ['610', '611', '612'].includes(acc.code);
      const isCorrectionExpense = ['606', '607', '608', '609'].includes(acc.code);
      const isCorrectionRevenue = ['706', '708', '709'].includes(acc.code);

      if (acc.code.startsWith('6') && isCredit && !isVariacion && !isCorrectionExpense) {
        setError(`Error de Naturaleza: La cuenta de Gasto "${acc.name}" (${acc.code}) debe registrarse en el DEBE.`);
        return;
      }
      if (acc.code.startsWith('7') && isDebit && !isCorrectionRevenue) {
        setError(`Error de Naturaleza: La cuenta de Ingreso "${acc.name}" (${acc.code}) debe registrarse en el HABER.`);
        return;
      }
    }

    const processed = formLines
      .filter(l => l.accountId && (parseAccountingNumber(l.debit) > 0 || parseAccountingNumber(l.credit) > 0))
      .map(l => ({
        ...l,
        debit: parseAccountingNumber(l.debit),
        credit: parseAccountingNumber(l.credit)
      }));

    onAdd({
      id: Math.random().toString(36).substr(2, 9),
      date: new Date().toISOString().split('T')[0],
      description: desc,
      lines: processed,
      exerciseId
    });
    setDesc('');
    setFormLines([{ accountId: '', debit: 0, credit: 0 }, { accountId: '', debit: 0, credit: 0 }]);
  };

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-6 shadow-sm">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <TableIcon className="text-slate-400" size={20} />
          <h5 className="font-black text-xs uppercase text-slate-800 tracking-widest">Libro Diario Interactivo</h5>
        </div>
        <div className="flex gap-2">
          <button 
            onClick={onShowViz}
            className="px-3 py-2 bg-amber-50 text-amber-700 border border-amber-200 rounded-lg text-[10px] font-black uppercase tracking-widest flex items-center gap-2 hover:bg-amber-100 transition-all"
          >
            <Calculator size={14} /> Visualizar Resultados
          </button>
            {balanced && desc && (
              <button 
                onClick={handleSave}
                className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-[10px] font-black uppercase tracking-widest flex items-center gap-2 hover:bg-indigo-700 shadow-md active:scale-95 transition-all animate-in fade-in zoom-in duration-300"
              >
                <Save size={14} /> Registrar Asiento
              </button>
            )}
          </div>
        </div>

        {error && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-4 p-3 bg-rose-50 border border-rose-100 rounded-xl flex items-center gap-2 text-rose-600 text-[11px] font-bold"
          >
            <AlertCircle size={14} />
            {error}
          </motion.div>
        )}

        <div className="space-y-4">
        <div className="p-4 bg-indigo-50/30 rounded-xl border border-indigo-100 flex flex-col md:flex-row gap-4">
          <div className="flex-1 space-y-1">
            <label className="text-[8px] font-black uppercase tracking-widest text-indigo-400">Concepto del Asiento</label>
            <textarea 
              value={desc}
              onChange={(e) => setDesc(e.target.value)}
              placeholder="Ej: Aportación inicial de socios..."
              rows={1}
              className="w-full bg-transparent border-b border-indigo-100 py-1 text-sm font-bold text-slate-700 outline-none focus:border-indigo-500 transition-colors resize-none overflow-hidden"
              onInput={(e) => {
                const target = e.target as HTMLTextAreaElement;
                target.style.height = 'auto';
                target.style.height = target.scrollHeight + 'px';
              }}
            />
          </div>
          <div className="w-full md:w-52 px-4 py-2 bg-white rounded-xl border border-slate-200 flex flex-col justify-center">
            <div className="flex justify-between text-[8px] font-black text-slate-400 uppercase">
              <span>Debe: {tDebit.toFixed(2)}€</span>
              <span className={!balanced && tCredit > 0 ? 'text-rose-500' : ''}>Haber: {tCredit.toFixed(2)}€</span>
            </div>
            {!balanced && tDebit > 0 && (
              <div className="text-[7px] text-rose-500 font-black uppercase mt-1 animate-pulse">Asiento Descuadrado</div>
            )}
            {balanced && (
              <div className="text-[7px] text-emerald-500 font-black uppercase mt-1 flex items-center gap-1">
                <CheckCircle2 size={8} /> Asiento Cuadrado
              </div>
            )}
          </div>
        </div>

        <div className="border border-slate-100 rounded-xl">
          <div className="">
            <table className="w-full text-left text-[10px]">
              <thead className="bg-slate-50/50 border-b border-slate-100">
                <tr>
                  <th className="px-4 py-2 font-black text-slate-400 uppercase tracking-widest">Cuenta PGC</th>
                  <th className="px-4 py-2 font-black text-slate-400 uppercase tracking-widest text-right w-24">Debe</th>
                  <th className="px-4 py-2 font-black text-slate-400 uppercase tracking-widest text-right w-24">Haber</th>
                  <th className="w-10"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {formLines.map((line, idx) => (
                  <tr key={idx} className="hover:bg-slate-50/30 transition-colors">
                    <td className="px-3 py-1.5">
                      <SearchableAccountSelector 
                        accounts={accounts}
                        value={line.accountId}
                        onChange={(val) => {
                          const nl = [...formLines];
                          nl[idx].accountId = val;
                          setFormLines(nl);
                        }}
                        onAddManual={onAddManualAccount}
                      />
                    </td>
                    <td className="px-3 py-1.5">
                      <input 
                        type="text"
                        value={line.debit || ''}
                        onChange={(e) => {
                          const nl = [...formLines];
                          nl[idx].debit = e.target.value as any;
                          setFormLines(nl);
                        }}
                        className="w-full text-right bg-transparent font-mono font-bold text-indigo-600 outline-none"
                        placeholder="0.00"
                      />
                    </td>
                    <td className="px-3 py-1.5">
                      <input 
                        type="text"
                        value={line.credit || ''}
                        onChange={(e) => {
                          const nl = [...formLines];
                          nl[idx].credit = e.target.value as any;
                          setFormLines(nl);
                        }}
                        className="w-full text-right bg-transparent font-mono font-bold text-slate-900 outline-none"
                        placeholder="0.00"
                      />
                    </td>
                    <td className="px-3 py-1.5 text-center">
                      <button 
                        onClick={() => formLines.length > 2 && setFormLines(formLines.filter((_, i) => i !== idx))} 
                        className="text-slate-300 hover:text-rose-500 transition-colors"
                      >
                        <Trash2 size={12} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <button 
            onClick={() => setFormLines([...formLines, { accountId: '', debit: 0, credit: 0 }])}
            className="w-full py-2 bg-slate-50 text-[8px] font-black text-indigo-600 uppercase tracking-widest hover:bg-slate-100 border-t border-slate-100 flex items-center justify-center gap-1.5 transition-colors"
          >
            <Plus size={10} /> Añadir Línea Contable
          </button>
        </div>
      </div>

      {exerciseEntries.length > 0 && (
        <div className="space-y-3 pt-6 border-t border-slate-100">
          <h6 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Asientos Registrados en este bloque</h6>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {exerciseEntries.map(entry => (
              <div key={entry.id} className="p-3 bg-white rounded-xl border border-slate-200 flex items-center justify-between group hover:border-indigo-200 transition-all shadow-sm">
                <div className="flex-1">
                  <p className="text-xs font-bold text-slate-800">{entry.description}</p>
                  <div className="flex gap-4 mt-1">
                    <div className="flex -space-x-1">
                      {entry.lines.map((l, i) => (
                        <div key={i} className="px-1.5 py-0.5 bg-slate-50 border border-slate-100 rounded text-[7px] font-black text-indigo-600">
                          {accounts.find(a => a.id === l.accountId)?.code}
                        </div>
                      ))}
                    </div>
                    <span className="text-[9px] font-mono font-black text-emerald-600">
                      {entry.lines.reduce((s, l) => s + (Number(l.debit) || 0), 0).toFixed(2)}€
                    </span>
                  </div>
                </div>
                <button 
                  onClick={() => onDelete(entry.id)}
                  className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-300 hover:text-rose-500 hover:bg-rose-50 opacity-0 group-hover:opacity-100 transition-all"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            ))}
          </div>
          <button 
            onClick={() => onReset(exerciseId)}
            className="text-[8px] font-black text-rose-400 uppercase tracking-widest hover:text-rose-600 flex items-center gap-1 mx-auto mt-4"
          >
            <RotateCcw size={10} /> Reiniciar bloque actual
          </button>
        </div>
      )}
    </div>
  );
};

export default function ReviewUA4({ 
  onAddManualAccount,
  onLoadExercise, 
  onComplete,
  accounts,
  entries,
  onAddEntry,
  onDeleteEntry,
  onResetExercise
}: Props & { onAddManualAccount?: (acc: Account) => void }) {
  const [activeBlock, setActiveBlock] = useState<Block>(1);
  const [showTAccounts, setShowTAccounts] = useState(false);
  const [activeVizTab, setActiveVizTab] = useState<'mayor' | 'balance' | 'valoracion'>('mayor');
  const [completedBlocks, setCompletedBlocks] = useState<Record<Block, boolean>>(() => {
    const saved = localStorage.getItem('contabilidad_ua4_blocks');
    return saved ? JSON.parse(saved) : { 1: false, 2: false, 3: false, 4: false };
  });

  React.useEffect(() => {
    localStorage.setItem('contabilidad_ua4_blocks', JSON.stringify(completedBlocks));
  }, [completedBlocks]);

  const allBlocksDone = completedBlocks[1] && completedBlocks[2] && completedBlocks[3] && completedBlocks[4];
  const [showPGCModal, setShowPGCModal] = useState(false);
  const [showHelpModal, setShowHelpModal] = useState(false);

  const blockExerciseId = activeBlock === 2 ? 'ex-ua4-b2' : activeBlock === 3 ? 'ex-ua4-b3' : 'ex-ua4-global';
  const exerciseEntries = entries.filter(e => e.exerciseId === blockExerciseId);

  // --- T-ACCOUNTS & VISUALIZATION LOGIC ---
  const activeExerciseAccounts = accounts.filter(acc => 
    exerciseEntries.some(entry => entry.lines.some(l => String(l.accountId) === String(acc.id)))
  );

  const computeBalances = () => {
    const accBalances: Record<string, { totalDebit: number; totalCredit: number; balance: number; isDebitNature: boolean; isCompensadora: boolean }> = {};
    
    activeExerciseAccounts.forEach(acc => {
      const accEntries = exerciseEntries.filter(e => e.lines.some(l => String(l.accountId) === String(acc.id)));
      const tDebit = accEntries.flatMap(e => e.lines).filter(l => String(l.accountId) === String(acc.id)).reduce((s, l) => s + (Number(l.debit) || 0), 0);
      const tCredit = accEntries.flatMap(e => e.lines).filter(l => String(l.accountId) === String(acc.id)).reduce((s, l) => s + (Number(l.credit) || 0), 0);
      
      const isNaturallyDebitInPasivoPN = [
        '103', '104', '108', '109', '111', '121', '558', '470', '472', '473', '474', '706', '708', '709'
      ].some(pre => acc.code.startsWith(pre));

      const isNaturallyCreditInAsset = [
        '28', '29'
      ].some(pre => acc.code.startsWith(pre));

      const isNaturallyCreditExpense = ['606', '607', '608', '609'].some(pre => acc.code.startsWith(pre));

      const isDebitNature = (acc.type === AccountType.ASSET && !isNaturallyCreditInAsset) || 
                            (acc.type === AccountType.EXPENSE && !isNaturallyCreditExpense) || 
                            isNaturallyDebitInPasivoPN;
      
      const isCompensadora = isNaturallyCreditInAsset || isNaturallyCreditExpense || isNaturallyDebitInPasivoPN || acc.code.startsWith('61');

      accBalances[acc.id] = {
        totalDebit: tDebit,
        totalCredit: tCredit,
        balance: isDebitNature ? tDebit - tCredit : tCredit - tDebit,
        isDebitNature,
        isCompensadora
      };
    });

    return accBalances;
  };

  const vizBalances = computeBalances();
  
  const totalRevenues = activeExerciseAccounts.reduce((sum, acc) => {
    if (acc.type !== AccountType.REVENUE) return sum;
    const b = vizBalances[acc.id];
    return sum + (b.totalCredit - b.totalDebit);
  }, 0);

  const totalExpenses = activeExerciseAccounts.reduce((sum, acc) => {
    if (acc.type !== AccountType.EXPENSE) return sum;
    const b = vizBalances[acc.id];
    return sum + (b.totalDebit - b.totalCredit);
  }, 0);

  const resultValue = totalRevenues - totalExpenses;

  const assets = activeExerciseAccounts.filter(acc => acc.type === AccountType.ASSET).map(acc => ({
    ...acc,
    currentBalance: vizBalances[acc.id].totalDebit - vizBalances[acc.id].totalCredit
  })).filter(a => Math.abs(a.currentBalance) > 0.001);

  const liabilities = activeExerciseAccounts.filter(acc => acc.type === AccountType.LIABILITY).map(acc => ({
    ...acc,
    currentBalance: vizBalances[acc.id].totalCredit - vizBalances[acc.id].totalDebit
  })).filter(a => Math.abs(a.currentBalance) > 0.001);

  const equityBase = activeExerciseAccounts.filter(acc => acc.type === AccountType.EQUITY).map(acc => ({
    ...acc,
    currentBalance: vizBalances[acc.id].totalCredit - vizBalances[acc.id].totalDebit
  })).filter(a => Math.abs(a.currentBalance) > 0.001);

  const totalAssets = assets.reduce((s, a) => s + a.currentBalance, 0);
  const totalLiabilities = liabilities.reduce((s, a) => s + a.currentBalance, 0);
  const totalEquityBase = equityBase.reduce((s, a) => s + a.currentBalance, 0);
  const totalEquity = totalEquityBase + resultValue;

  function DecisionItem({ index, text, type }: { index: number, text: string, type: 'positive' | 'negative' }) {
    const colorClass = type === 'positive' ? 'bg-emerald-100 text-emerald-600' : 'bg-rose-100 text-rose-600';
    return (
      <li className="flex gap-4 items-start bg-white p-3 rounded-xl border border-slate-100 shadow-sm transition-all hover:border-slate-200">
        <div className={`w-6 h-6 ${colorClass} rounded-full flex items-center justify-center text-[10px] font-black shrink-0 shadow-sm`}>
          {index}
        </div>
        <p className="text-[11px] text-slate-600 font-bold leading-tight">{text}</p>
      </li>
    );
  }

  // --- BLOCK 1: CLASIFICACIÓN CONTABLE (RAZONAMIENTO ENCADENADO) ---
  const [currentClassIndex, setCurrentClassIndex] = useState(0);
  const [classStep, setClassStep] = useState<1 | 2 | 3>(1);
  const [classHistory, setClassHistory] = useState<any[]>([]);
  const [classStepError, setClassStepError] = useState<string | null>(null);

  const reasoningItems = [
    { 
      id: 'edificio', 
      concept: 'Edificio', 
      steps: [
        { q: '¿Qué es este elemento?', options: ['Bien', 'Derecho', 'Obligación', 'Gasto'], correct: 'Bien', explanation: 'Un edificio es un objeto físico propiedad de la empresa.' },
        { q: '¿A qué masa pertenece?', options: ['Activo', 'Pasivo', 'Patrimonio Neto', 'Resultado'], correct: 'Activo', explanation: 'Los bienes y derechos forman el Activo.' },
        { q: '¿Cuál es su temporalidad?', options: ['No Corriente (>1 año)', 'Corriente (<1 año)', 'N/A'], correct: 'No Corriente (>1 año)', explanation: 'Un inmueble está destinado a permanecer en la empresa a largo plazo.' }
      ]
    },
    { 
      id: 'clientes', 
      concept: 'Crédito con clientes', 
      steps: [
        { q: '¿Qué es este elemento?', options: ['Bien', 'Derecho', 'Obligación', 'Gasto'], correct: 'Derecho', explanation: 'Es un dinero que nos deben, por tanto, tenemos el derecho a cobrarlo.' },
        { q: '¿A qué masa pertenece?', options: ['Activo', 'Pasivo', 'Patrimonio Neto', 'Resultado'], correct: 'Activo', explanation: 'Los derechos de cobro son parte del Activo.' },
        { q: '¿Cuál es su temporalidad?', options: ['No Corriente (>1 año)', 'Corriente (<1 año)', 'N/A'], correct: 'Corriente (<1 año)', explanation: 'El ciclo comercial normal con clientes es a corto plazo.' }
      ]
    },
    { 
      id: 'deuda_banco', 
      concept: 'Préstamo bancario a 5 años', 
      steps: [
        { q: '¿Qué es este elemento?', options: ['Bien', 'Derecho', 'Obligación', 'Gasto'], correct: 'Obligación', explanation: 'Es una deuda que la empresa debe devolver.' },
        { q: '¿A qué masa pertenece?', options: ['Activo', 'Pasivo', 'Patrimonio Neto', 'Resultado'], correct: 'Pasivo', explanation: 'Las deudas y obligaciones forman el Pasivo.' },
        { q: '¿Cuál es su temporalidad?', options: ['No Corriente (>1 año)', 'Corriente (<1 año)', 'N/A'], correct: 'No Corriente (>1 año)', explanation: 'Al ser a 5 años, supera el ciclo anual.' }
      ]
    },
    { 
      id: 'suministros', 
      concept: 'Factura de luz y agua', 
      steps: [
        { q: '¿Qué es este elemento?', options: ['Bien', 'Derecho', 'Obligación', 'Gasto'], correct: 'Gasto', explanation: 'Es un consumo de recursos necesario para la actividad que no se recupera.' },
        { q: '¿A qué masa pertenece?', options: ['Activo', 'Pasivo', 'Patrimonio Neto', 'Resultado'], correct: 'Resultado', explanation: 'Los gastos e ingresos determinan el resultado del ejercicio.' },
        { q: '¿Cuál es su temporalidad?', options: ['No Corriente (>1 año)', 'Corriente (<1 año)', 'N/A'], correct: 'N/A', explanation: 'Los gastos de gestión no tienen clasificación de corriente/no corriente en el balance.' }
      ]
    }
  ];

  const handleReasoningChoice = (choice: string) => {
    const currentItem = reasoningItems[currentClassIndex];
    const currentStepData = currentItem.steps[classStep - 1];

    if (choice === currentStepData.correct) {
      setClassStepError(null);
      if (classStep < 3) {
        setClassStep(prev => (prev + 1) as 1 | 2 | 3);
      } else {
        // Finalizado el item actual
        if (currentClassIndex < reasoningItems.length - 1) {
          setClassHistory(prev => [...prev, currentItem.id]);
          setCurrentClassIndex(prev => prev + 1);
          setClassStep(1);
        } else {
          setCompletedBlocks(prev => ({ ...prev, 1: true }));
        }
      }
    } else {
      setClassStepError(currentStepData.explanation);
    }
  };

  const currentItem = reasoningItems[currentClassIndex];

  // --- BLOCK 2: TÉCNICA CONTABLE (CASO LA CASA DEL LIBRO) ---
  const [b2Step, setB2Step] = useState(1);
  const b2Transactions = [
    "Aportación socios: 80.000€ ingresados en banco.",
    "Compra ordenador: 2.000€ (paga 1.000€ banco, 1.000€ deuda 3 meses).",
    "Traspaso: 500€ de banco a caja.",
    "Préstamo bancario: 20.000€ a 5 meses en cuenta corriente.",
    "Pago deuda: Se paga la deuda del ordenador (1.000€) por banco.",
    "Mobiliario: Mesa (250€) y 5 sillas (500€). Se paga una parte por banco y el resto en 14 meses.",
    "Devolución: Se devuelve el préstamo de 20.000€.",
    "Compra coche: 6.600€ (3.300€ banco, 3.300€ deuda 1 mes).",
    "Mercaderías: 3.000€ (200€ caja, 300€ cheque, 2.500€ deuda 2 meses)."
  ];
  const b2Accounts = [
    ['100', '572'],
    ['217', '572', '523'],
    ['570', '572'],
    ['572', '520'],
    ['523', '572'],
    ['216', '173', '572'],
    ['520', '572'],
    ['218', '572', '523'],
    ['600', '570', '572', '400']
  ];

  // --- BLOCK 3: SUPUESTO PRÁCTICO GLOBAL ---
  const [b3Step, setB3Step] = useState(1);
  const b3Operations = [
    { t: "1. Constitución", d: "La empresa se constituye con un Capital de 75.000€, desembolsado mediante: 50.000€ en el banco, 10.000€ en caja y el resto en existencias iniciales de mercaderías.", accounts: ['100', '570', '572', '300'] },
    { t: "2. Compras a Crédito", d: "Compra de mercaderías por valor de 10.000€ con pago aplazado (crédito comercial).", accounts: ['600', '400'] },
    { t: "3. Ventas Mixtas", d: "Venta de mercaderías por 15.000€. Se cobra el 73% (11.000€) al contado por caja y el resto queda pendiente de cobro (crédito).", accounts: ['700', '570', '430'] },
    { t: "4. Regularización Coste", d: "El coste de las mercaderías vendidas ascendió a 7.500€. Registra la variación de existencias correspondiente.", accounts: ['610', '300'] },
    { t: "5. Pago de Nóminas", d: "La empresa abona las nóminas del personal por importe de 3.000€ mediante transferencia bancaria.", accounts: ['640', '572'] },
    { t: "6. Portes y Transportes", d: "Se pagan 500€ en efectivo por el servicio de transporte de las ventas realizadas.", accounts: ['624', '570'] },
    { t: "7. Gastos de Suministros", d: "Recibimos y pagamos por banco las facturas de electricidad y agua por un total de 600€.", accounts: ['628', '572'] },
    { t: "8. Cobro a Clientes", d: "El cliente de la venta anterior nos transfiere al banco el importe que nos debía (4.000€).", accounts: ['572', '430'] },
    { t: "9. Traspaso de Fondos", d: "Debido al exceso de efectivo en caja, se decide ingresar 5.000€ en la cuenta bancaria.", accounts: ['572', '570'] }
  ];

  // --- BLOCK 4: EVALUACIÓN ---
  const quizItems = [
    {
      q: "¿Cuál es el objetivo principal de la contabilidad financiera?",
      options: [
        "Pagar menos impuestos legalmente.",
        "Facilitar la toma de decisiones informadas mediante la imagen fiel del patrimonio.",
        "Registrar solo las deudas de la empresa."
      ],
      correct: 1
    },
    {
      q: "El Patrimonio Neto se describe como:",
      options: [
        "La suma de Activo y Pasivo.",
        "La parte residual de los activos una vez deducidos los pasivos.",
        "El dinero que hay en la caja en un momento dado."
      ],
      correct: 1
    },
    {
      q: "Si el Activo es 12.000 € y el Pasivo es 8.000 €, ¿cuál es el PN?",
      options: [
        "20.000 €",
        "4.000 €",
        "12.000 €"
      ],
      correct: 1
    },
    {
      q: "¿Qué cuenta se utiliza habitualmente para registrar el pago de una factura de luz?",
      options: [
        "Clientes",
        "Suministros",
        "Caja"
      ],
      correct: 1
    },
    {
      q: "Al recibir un préstamo bancario de 10.500 €, ¿qué anotación es correcta?",
      options: [
        "Bancos a Deudas C.P.",
        "Deudas C.P. a Bancos",
        "Compras a Proveedores"
      ],
      correct: 0
    },
    {
      q: "¿Qué es el Plan General de Contabilidad (PGC)?",
      options: [
        "Un software de gestión de almacén.",
        "El texto legal que regula la contabilidad en España.",
        "Un listado de los clientes de la empresa."
      ],
      correct: 1
    }
  ];
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({});
  const [showQuizFeedback, setShowQuizFeedback] = useState(false);

  const validateBlock4 = () => {
    const isCorrect = quizItems.every((item, idx) => quizAnswers[idx] === item.correct);
    if (isCorrect) {
      setCompletedBlocks(prev => ({ ...prev, 4: true }));
    }
    setShowQuizFeedback(true);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8 pb-20">
      <PageBanner 
        title="Práctica Profesional: PGC" 
        subtitle="Simulación contable real y metodología aplicada para dominar el Plan General Contable." 
        icon={FileCode} 
      />

      {allBlocksDone && (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-emerald-600 text-white p-8 rounded-3xl shadow-xl shadow-emerald-100 flex flex-col md:flex-row items-center justify-between gap-6 my-6"
        >
          <div className="flex items-center gap-4 text-center md:text-left">
            <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center shrink-0">
              <Trophy size={32} className="text-white" />
            </div>
            <div>
              <h3 className="text-2xl font-black tracking-tight">¡Práctica UA4 Superada!</h3>
              <p className="text-emerald-50 font-bold opacity-80 uppercase text-[10px] tracking-widest mt-1">Has demostrado maestría en la técnica contable y el equilibrio patrimonial</p>
            </div>
          </div>
          <button 
            onClick={() => onComplete && onComplete()}
            className="px-8 py-4 bg-white text-emerald-600 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-emerald-50 transition-all shadow-lg active:scale-95 whitespace-nowrap"
          >
            Confirmar y Finalizar UA
          </button>
        </motion.div>
      )}

      {/* STEPS NAVIGATION */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
        <div className="flex bg-slate-50 p-1.5 rounded-xl border border-slate-100 overflow-x-auto justify-center">
          {([1, 2, 3, 4] as Block[]).map((b) => (
            <button
              key={b}
              onClick={() => {
                setActiveBlock(b);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className={`px-5 py-2.5 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all flex items-center gap-2 whitespace-nowrap ${
                activeBlock === b 
                  ? 'bg-white text-indigo-600 shadow-md ring-1 ring-slate-200/50' 
                  : 'text-slate-400 hover:text-slate-600 hover:bg-slate-100/50'
              }`}
            >
              {completedBlocks[b] && <CheckCircle2 size={12} className="text-emerald-500" />}
              Bloque {b}: {
                b === 1 ? 'Clasificación' :
                b === 2 ? 'Técnica' :
                b === 3 ? 'Supuesto' : 'Evaluación'
              }
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {showTAccounts && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowTAccounts(false)}
              className="absolute inset-0 bg-indigo-950/40 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-5xl bg-slate-50 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
            >
              <div className="p-6 bg-white border-b border-slate-200 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-indigo-100">
                    <Calculator size={20} />
                  </div>
                  <div>
                    <h3 className="text-xl font-black text-slate-900 tracking-tight">Visualización UA4: {activeBlock === 2 ? 'La Casa del Libro' : 'Supuesto Global'}</h3>
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Estado financiero en tiempo real</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="bg-slate-100 p-1 rounded-xl flex gap-1">
                    <button 
                      onClick={() => setActiveVizTab('mayor')}
                      className={`px-4 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all ${activeVizTab === 'mayor' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}
                    >
                      Libro Mayor
                    </button>
                    <button 
                      onClick={() => setActiveVizTab('balance')}
                      className={`px-4 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all ${activeVizTab === 'balance' ? 'bg-white text-emerald-600 shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}
                    >
                      Balance
                    </button>
                    <button 
                      onClick={() => setActiveVizTab('valoracion')}
                      className={`px-4 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all ${activeVizTab === 'valoracion' ? 'bg-white text-amber-600 shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}
                    >
                      Valoración
                    </button>
                  </div>
                  <button 
                    onClick={() => setShowTAccounts(false)}
                    className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 hover:text-rose-500 hover:bg-rose-50 transition-all font-bold"
                  >
                    <X size={20} />
                  </button>
                </div>
              </div>
              
              <div className="flex-1 overflow-y-auto p-6">
                {activeVizTab === 'mayor' && (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {activeExerciseAccounts.length === 0 ? (
                      <div className="col-span-full py-20 text-center space-y-4">
                        <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto text-slate-200 border-2 border-dashed border-slate-200">
                          <Calculator size={32} />
                        </div>
                        <p className="text-slate-400 font-bold uppercase tracking-widest text-xs">No hay movimientos para mostrar aún</p>
                      </div>
                    ) : (
                      activeExerciseAccounts.map((acc) => {
                        const accEntries = exerciseEntries.filter(e => e.lines.some(l => String(l.accountId) === String(acc.id)));
                        const debits = accEntries.flatMap(e => e.lines).filter(l => String(l.accountId) === String(acc.id) && (Number(l.debit) || 0) > 0);
                        const credits = accEntries.flatMap(e => e.lines).filter(l => String(l.accountId) === String(acc.id) && (Number(l.credit) || 0) > 0);
                        
                        const data = vizBalances[acc.id];
                        const balance = data.balance;
                        const isDebitNature = data.isDebitNature;

                        return (
                          <div key={acc.id} className="bg-white rounded-xl border border-slate-200 overflow-hidden flex flex-col shadow-sm">
                            <div className="px-4 py-3 bg-slate-50 border-b border-slate-100 flex justify-between items-center">
                              <span className="text-[10px] font-black text-indigo-600 uppercase tracking-widest">({acc.code}) {acc.name}</span>
                            </div>
                            <div className="flex-1 grid grid-cols-2 divide-x divide-slate-100 min-h-[120px]">
                              <div className="p-3 space-y-1">
                                <p className="text-[7px] font-black text-slate-300 uppercase tracking-widest mb-2 border-b border-slate-50 pb-1">Debe</p>
                                {debits.map((l, i) => (
                                  <div key={i} className="flex justify-between text-[9px] font-bold text-slate-600 font-mono">
                                    <span>{Number(l.debit).toFixed(2)}€</span>
                                  </div>
                                ))}
                                <div className="pt-2 border-t border-slate-100 mt-2 flex justify-between text-[10px] font-black text-indigo-600">
                                  <span>{data.totalDebit.toFixed(2)}€</span>
                                </div>
                              </div>
                              <div className="p-3 space-y-1">
                                <p className="text-[7px] font-black text-slate-300 uppercase tracking-widest mb-2 border-b border-slate-50 pb-1 text-right">Haber</p>
                                {credits.map((l, i) => (
                                  <div key={i} className="flex justify-between text-[9px] font-bold text-slate-900 font-mono flex-row-reverse">
                                    <span>{Number(l.credit).toFixed(2)}€</span>
                                  </div>
                                ))}
                                <div className="pt-2 border-t border-slate-100 mt-2 flex justify-between text-[10px] font-black text-slate-900">
                                  <span className="ml-auto">{data.totalCredit.toFixed(2)}€</span>
                                </div>
                              </div>
                            </div>
                            <div className={`px-4 py-2 border-t border-slate-100 flex flex-col gap-2 ${balance < 0 || (acc.code === '100' && balance < 0) ? 'bg-rose-50' : 'bg-indigo-50/30'}`}>
                              <div className="flex justify-between items-center">
                                <span className={`text-[8px] font-black uppercase tracking-widest ${balance < 0 ? 'text-rose-600' : 'text-slate-400'}`}>
                                  Saldo {balance < 0 ? '(Inverso)' : (isDebitNature ? 'Deudor' : 'Acreedor')}
                                </span>
                                <span className={`text-[10px] font-black font-mono ${balance < 0 ? 'text-rose-600' : 'text-indigo-600'}`}>{Math.abs(balance).toFixed(2)}€</span>
                              </div>
                              {acc.code === '100' && balance < 0 && (
                                <p className="text-[7px] font-black text-rose-600 uppercase leading-tight animate-bounce">
                                  ERROR CRÍTICO: CAPITAL DEUDOR - La cuenta de Capital Social nunca puede tener saldo deudor.
                                </p>
                              )}
                              {balance < -0.01 && acc.code !== '100' && !vizBalances[acc.id].isCompensadora && (
                                <p className="text-[7px] font-black text-rose-500 uppercase leading-tight">
                                  Atención: La cuenta {acc.name} es de naturaleza {isDebitNature ? 'Deudora' : 'Acreedora'} pero presenta un saldo inverso.
                                </p>
                              )}
                            </div>
                          </div>
                        );
                      })
                    )}
                  </div>
                )}

                {activeVizTab === 'balance' && (
                  <div className="max-w-4xl mx-auto space-y-6">
                    <div className="grid grid-cols-3 gap-4">
                      <div className="bg-white border-2 border-indigo-50 p-4 rounded-2xl flex items-center gap-4">
                        <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-indigo-100">
                          <CheckCircle2 size={20} />
                        </div>
                        <div>
                          <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Total Activo</p>
                          <p className="text-sm font-black text-indigo-900">{totalAssets.toFixed(2)}€</p>
                        </div>
                      </div>
                      <div className="bg-white border-2 border-rose-50 p-4 rounded-2xl flex items-center gap-4">
                        <div className="w-10 h-10 bg-rose-400 rounded-xl flex items-center justify-center text-white shadow-lg shadow-rose-100">
                          <RotateCcw size={20} />
                        </div>
                        <div>
                          <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Total Pasivo</p>
                          <p className="text-sm font-black text-rose-900">{totalLiabilities.toFixed(2)}€</p>
                        </div>
                      </div>
                      <div className="bg-white border-2 border-emerald-50 p-4 rounded-2xl flex items-center gap-4">
                        <div className="w-10 h-10 bg-emerald-500 rounded-xl flex items-center justify-center text-white shadow-lg shadow-emerald-100">
                          <Trophy size={20} />
                        </div>
                        <div>
                          <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Patrimonio Neto</p>
                          <p className="text-sm font-black text-emerald-900">{totalEquity.toFixed(2)}€</p>
                        </div>
                      </div>
                    </div>

                    <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-slate-100">
                      <div className="p-6 space-y-6">
                        <div>
                          <h4 className="text-[10px] font-black text-indigo-500 uppercase tracking-[0.2em] mb-4">Activo (Estructura Económica)</h4>
                          <div className="space-y-2">
                             {assets.map(acc => (
                               <div key={acc.id} className="flex justify-between items-center text-xs">
                                 <span className="text-slate-600 font-medium">({acc.code}) {acc.name}</span>
                                 <span className="font-mono font-bold text-slate-900">{acc.currentBalance.toFixed(2)}€</span>
                               </div>
                             ))}
                             {assets.length === 0 && <p className="text-xs text-slate-400 italic">No hay activos registrados</p>}
                          </div>
                        </div>
                        <div className="pt-4 border-t border-slate-100 flex justify-between items-center">
                          <span className="text-[10px] font-black text-slate-900 uppercase">Total Activo</span>
                          <span className="text-sm font-black text-indigo-600">{totalAssets.toFixed(2)}€</span>
                        </div>
                      </div>

                      <div className="flex flex-col">
                        <div className="p-6 flex-1 space-y-6">
                          <div>
                            <h4 className="text-[10px] font-black text-rose-400 uppercase tracking-[0.2em] mb-4">Pasivo (Obligaciones)</h4>
                            <div className="space-y-2">
                               {liabilities.map(acc => (
                                 <div key={acc.id} className="flex justify-between items-center text-xs">
                                   <span className="text-slate-600 font-medium">({acc.code}) {acc.name}</span>
                                   <span className="font-mono font-bold text-slate-900">{acc.currentBalance.toFixed(2)}€</span>
                                 </div>
                               ))}
                               {liabilities.length === 0 && <p className="text-xs text-slate-400 italic">Sin deudas externas</p>}
                            </div>
                          </div>
                          <div className="pt-4 border-t border-slate-100">
                            <h4 className="text-[10px] font-black text-emerald-500 uppercase tracking-[0.2em] mb-4">Patrimonio Neto</h4>
                            <div className="space-y-2">
                               {equityBase.map(acc => (
                                 <div key={acc.id} className="flex justify-between items-center text-xs">
                                   <span className="text-slate-600 font-medium">({acc.code}) {acc.name}</span>
                                   <span className="font-mono font-bold text-slate-900">{acc.currentBalance.toFixed(2)}€</span>
                                 </div>
                               ))}
                               <div className="flex justify-between items-center text-xs pt-1 border-t border-slate-50 italic">
                                 <span className="text-slate-500 font-bold">Resultado ejercicio (I - G)</span>
                                 <span className={`font-mono font-bold ${resultValue >= 0 ? 'text-emerald-600' : 'text-rose-600'}`}>{resultValue.toFixed(2)}€</span>
                               </div>
                            </div>
                          </div>
                        </div>
                        <div className="p-6 bg-slate-50/50 border-t border-slate-100 flex justify-between items-center">
                          <span className="text-[10px] font-black text-slate-900 uppercase">Total Pasivo + PN</span>
                          <span className="text-sm font-black text-emerald-600">{(totalLiabilities + totalEquity).toFixed(2)}€</span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {activeVizTab === 'valoracion' && (
                  <div className="max-w-3xl mx-auto space-y-8">
                    <div className="bg-gradient-to-br from-indigo-800 to-indigo-950 p-8 rounded-3xl text-white shadow-2xl relative overflow-hidden">
                      <div className="absolute top-0 right-0 p-8 opacity-5">
                         <Calculator size={120} />
                      </div>
                      <div className="relative z-10 space-y-6">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-indigo-500/30 rounded-xl flex items-center justify-center backdrop-blur-md">
                            <ArrowRight size={20} className="text-indigo-200" />
                          </div>
                          <h4 className="text-xl font-black italic tracking-tight">Ecuación Fundamental del Balance</h4>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
                          <div className="text-center p-6 bg-white/10 rounded-2xl backdrop-blur-sm border border-white/10">
                            <p className="text-[10px] font-black text-indigo-300 uppercase tracking-widest mb-1">Activo</p>
                            <p className="text-2xl font-black">{totalAssets.toFixed(2)}€</p>
                          </div>
                          <div className="flex justify-center">
                            <span className="text-4xl font-black text-indigo-400">=</span>
                          </div>
                          <div className="text-center p-6 bg-white/10 rounded-2xl backdrop-blur-sm border border-white/10">
                            <p className="text-[10px] font-black text-emerald-300 uppercase tracking-widest mb-1">Pasivo + PN</p>
                            <p className="text-2xl font-black">{(totalLiabilities + totalEquity).toFixed(2)}€</p>
                          </div>
                        </div>

                        <div className={`p-4 rounded-xl border flex items-center gap-3 ${Math.abs(totalAssets - (totalLiabilities + totalEquity)) < 0.01 ? 'bg-emerald-500/20 border-emerald-500/30 text-emerald-200' : 'bg-rose-500/20 border-rose-500/30 text-rose-200'}`}>
                          {Math.abs(totalAssets - (totalLiabilities + totalEquity)) < 0.01 ? (
                            <>
                              <CheckCircle2 size={18} />
                              <p className="text-xs font-bold leading-tight">El balance está perfectamente cuadrado. Los recursos están financiados correctamente.</p>
                            </>
                          ) : (
                            <>
                              <AlertCircle size={18} />
                              <p className="text-xs font-bold leading-tight">El balance está descuadrado por {(totalAssets - (totalLiabilities + totalEquity)).toFixed(2)}€. Revisa los asientos.</p>
                            </>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="bg-white border border-slate-200 p-6 rounded-2xl shadow-sm">
                        <h5 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3 flex items-center gap-2">
                          <ArrowUpRight size={14} className="text-indigo-500" /> Rendimiento
                        </h5>
                        <p className="text-sm font-bold text-slate-800 leading-snug mb-2">
                          {resultValue > 0 
                            ? `¡Enhorabuena! La empresa ha generado un beneficio neto de ${resultValue.toFixed(2)}€.`
                            : resultValue < 0 
                              ? `La empresa presenta pérdidas por valor de ${Math.abs(resultValue).toFixed(2)}€.`
                              : "La empresa se mantiene en el punto de equilibrio (sin beneficios ni pérdidas)."}
                        </p>
                        <p className="text-[10px] text-slate-500 font-medium">Este resultado se calcula restando todos los gastos a todos los ingresos registrados.</p>
                      </div>
                      <div className="bg-white border border-slate-200 p-6 rounded-2xl shadow-sm">
                        <h5 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3 flex items-center gap-2">
                          <Trophy size={14} className="text-emerald-500" /> Valoración Neta
                        </h5>
                        <p className="text-sm font-bold text-slate-800 leading-snug mb-2">
                          Tu valor contable neto es de {totalEquity.toFixed(2)}€.
                        </p>
                        <p className="text-[10px] text-slate-500 font-medium">Representa el valor que quedaría para los socios si la empresa vendiera todos sus activos y pagara todas sus deudas hoy.</p>
                      </div>
                    </div>

                    {/* Nueva sección de Interpretación Estratégica */}
                    <div className="bg-white border border-slate-200 p-8 rounded-3xl shadow-sm space-y-6">
                      <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                        <div>
                          <h5 className="text-[10px] font-black text-slate-800 uppercase tracking-[0.2em] mb-1 flex items-center gap-2">
                            <Lightbulb size={14} className="text-amber-500" /> Interpretación Estratégica
                          </h5>
                          <p className="text-[9px] font-black text-indigo-600/60 uppercase tracking-widest">
                            Nota: Así es como se interpretaría este balance en un entorno real.
                          </p>
                        </div>
                      </div>

                      <div className="space-y-6">
                        <div className="text-xs text-slate-700 leading-relaxed font-semibold italic p-5 bg-slate-50/50 rounded-2xl border border-dashed border-slate-200">
                          {resultValue < 0 
                            ? "Atención: El ejercicio actual muestra que la empresa está en pérdidas. Los gastos superan a los ingresos, erosionando el Patrimonio Neto. Es fundamental analizar la eficiencia de los costes."
                            : resultValue > 0 
                              ? "Resultado Positivo: Estás generando valor neto. Este beneficio se suma a las reservas o al capital, aumentando la solidez financiera para futuras expansiones."
                              : "Estado de Equilibrio: Los ingresos cubren exactamente los gastos. No hay creación ni destrucción de valor neto en este periodo."}
                        </div>
                        
                        <div className="space-y-4">
                          <h6 className="text-[9px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2 pl-2">
                            ¿Qué decisiones deberían tomar los socios?
                          </h6>
                          <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {resultValue < 0 ? (
                              <>
                                <DecisionItem 
                                  index={1} 
                                  text="Ajuste de Gastos: Identificar en el Libro Mayor las cuentas de servicios (Grupo 62) que pueden optimizarse."
                                  type="negative" 
                                />
                                <DecisionItem 
                                  index={2} 
                                  text="Revisión de Márgenes: Evaluar si el precio de venta es suficiente para cubrir los costes de mercaderías y fijos."
                                  type="negative" 
                                />
                                <DecisionItem 
                                  index={3} 
                                  text="Aportaciones Extra: Considerar una nueva inyección de capital (Cuenta 100) para dotar de liquidez inmediata."
                                  type="negative" 
                                />
                                <DecisionItem 
                                  index={4} 
                                  text="Gestión de Tesorería: Si hay mucha deuda a corto plazo, renegociar plazos para que no ahoguen el funcionamiento diario."
                                  type="negative" 
                                />
                              </>
                            ) : (
                              <>
                                <DecisionItem 
                                  index={1} 
                                  text="Capitalización: Reinvertir el beneficio en activos fijos (Maquinaria, Tecnología) para ganar productividad."
                                  type="positive" 
                                />
                                <DecisionItem 
                                  index={2} 
                                  text="Autofinanciación: Usar la liquidez generada para cancelar deudas y reducir gastos financieros futuros."
                                  type="positive" 
                                />
                                <DecisionItem 
                                  index={3} 
                                  text="Reserva de Valor: Mantener parte del beneficio como reserva legal o voluntaria para afrontar ciclos de mercado bajos."
                                  type="positive" 
                                />
                                <DecisionItem 
                                  index={4} 
                                  text="Premio al Riesgo: Evaluar el reparto de una parte del beneficio como dividendos si la solvencia está garantizada."
                                  type="positive" 
                                />
                              </>
                            )}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
              
              <div className="p-6 bg-white border-t border-slate-200">
                <button 
                  onClick={() => setShowTAccounts(false)}
                  className="w-full py-4 bg-gradient-to-br from-indigo-800 to-indigo-950 text-white rounded-xl font-black uppercase tracking-widest text-[10px] hover:from-indigo-700 hover:to-indigo-900 transition-all shadow-xl shadow-indigo-100"
                >
                  Cerrar Visualización
                </button>
              </div>
            </motion.div>
          </div>
        )}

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
                    <h3 className="text-xl font-black text-slate-900 tracking-tight">Plan General Contable Completo</h3>
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Estructura por grupos y cuentas principales</p>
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
                {[1, 2, 3, 4, 5, 6, 7].map(groupNum => {
                  const groupAccounts = PGC_ACCOUNTS.filter(acc => acc.code.startsWith(groupNum.toString()));
                  const groupNames: Record<number, string> = {
                    1: 'Financiación Básica',
                    2: 'Inmovilizado',
                    3: 'Existencias',
                    4: 'Acreedores y Deudores',
                    5: 'Cuentas Financieras',
                    6: 'Compras y Gastos',
                    7: 'Ventas e Ingresos'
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
                  <div className="w-10 h-10 bg-emerald-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-emerald-100">
                    <HelpCircle size={20} />
                  </div>
                  <div>
                    <h3 className="text-xl font-black text-slate-900 tracking-tight">Ayuda al Alumno</h3>
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Guía de razonamiento contable</p>
                  </div>
                </div>
                <button 
                  onClick={() => setShowHelpModal(false)}
                  className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-400 hover:text-emerald-600 hover:border-emerald-200 transition-all"
                >
                   <X size={20} />
                </button>
              </div>
              <div className="p-8 space-y-6">
                {activeBlock === 1 ? (
                  <div className="space-y-4">
                    <div className="p-5 bg-gradient-to-br from-indigo-800 to-indigo-950 rounded-2xl text-center shadow-xl shadow-indigo-100">
                      <p className="text-[10px] font-black text-indigo-400 uppercase tracking-[0.2em] mb-1">Análisis actual</p>
                      <h4 className="text-2xl font-black text-white">{currentItem.concept}</h4>
                    </div>
                    <div className="space-y-4 pt-2">
                       {currentItem.steps.map((step, idx) => (
                         <div key={idx} className={`p-4 rounded-2xl border transition-all ${classStep > idx ? 'bg-emerald-50 border-emerald-100' : 'bg-slate-50 border-slate-100 opacity-60'}`}>
                           <div className="flex items-center gap-3 mb-1">
                             <div className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-black ${classStep > idx ? 'bg-emerald-500 text-white' : 'bg-slate-200 text-slate-400'}`}>
                               {idx + 1}
                             </div>
                             <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{idx === 0 ? 'Naturaleza' : idx === 1 ? 'Masa Patrimonial' : 'Temporalidad'}</p>
                           </div>
                           <p className="text-sm font-bold text-slate-700">{step.explanation}</p>
                         </div>
                       ))}
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4 italic text-slate-500 text-center">
                    <p className="text-sm font-medium">No hay ayuda contextual disponible para este bloque por ahora. Recuerda consultar el Libro Diario y el Balance de Situación para ver ejemplos reales.</p>
                  </div>
                )}
                
                <button 
                  onClick={() => setShowHelpModal(false)}
                  className="w-full py-4 bg-gradient-to-br from-indigo-800 to-indigo-950 text-white rounded-2xl font-black uppercase tracking-widest text-[10px] hover:from-indigo-700 hover:to-indigo-900 shadow-xl shadow-indigo-100 transition-all flex items-center justify-center gap-3"
                >
                  Entendido, ¡gracias!
                </button>
              </div>
            </motion.div>
          </div>
        )}

        <motion.div
          key={activeBlock}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="bg-white rounded-2xl border border-slate-200 shadow-2xl shadow-indigo-100/20 overflow-hidden"
        >
          {/* HEADER DEL BLOQUE */}
          <div className="p-6 border-b border-slate-100 bg-slate-50/30 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center shadow-sm">
                {activeBlock === 1 && <LayoutGrid className="text-indigo-600" />}
                {activeBlock === 2 && <Calculator className="text-indigo-600" />}
                {activeBlock === 3 && <PenTool className="text-indigo-600" />}
                {activeBlock === 4 && <Trophy className="text-indigo-600" />}
              </div>
              <div>
                <h3 className="text-lg font-black text-slate-900 tracking-tight">
                  {activeBlock === 1 && "Clasificación de Conceptos Contables"}
                  {activeBlock === 2 && "Técnica Contable - La Casa del Libro"}
                  {activeBlock === 3 && "Supuesto Práctico Global"}
                  {activeBlock === 4 && "Evaluación Final UA4"}
                </h3>
                <p className="text-xs font-bold text-slate-400">
                  {activeBlock === 1 && "Organiza los elementos según el PGC"}
                  {activeBlock === 2 && "Registro de operaciones y Libro Mayor"}
                  {activeBlock === 3 && "Constitución y operativa mensual"}
                  {activeBlock === 4 && "Valida tus conocimientos teóricos y prácticos"}
                </p>
              </div>
            </div>
          </div>

          <div className="p-10">
            {activeBlock === 1 && !completedBlocks[1] && (
              <div className="max-w-3xl mx-auto space-y-10">
                {/* PROGRESO DEL RAZONAMIENTO */}
                <div className="flex items-center justify-center gap-4">
                  {[1, 2, 3].map(step => (
                    <div key={step} className="flex items-center gap-2">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-[10px] font-black transition-all ${
                        classStep === step ? 'bg-indigo-600 text-white shadow-lg ring-4 ring-indigo-50' : 
                        classStep > step ? 'bg-emerald-500 text-white' : 'bg-slate-100 text-slate-400'
                      }`}>
                        {classStep > step ? <CheckCircle2 size={14} /> : step}
                      </div>
                      {step < 3 && <div className={`w-12 h-1 bg-slate-100 rounded-full overflow-hidden`}>
                        <div className={`h-full bg-indigo-600 transition-all duration-500 ${classStep > step ? 'w-full' : 'w-0'}`} />
                      </div>}
                    </div>
                  ))}
                </div>

                {/* TARJETA DE CONCEPTO */}
                <div className="bg-gradient-to-br from-indigo-800 to-indigo-950 rounded-2xl p-6 text-center relative overflow-hidden shadow-xl shadow-indigo-100">
                  <div className="absolute top-0 right-0 p-4">
                    <span className="text-[10px] font-black text-white/10 uppercase tracking-widest">
                       Elemento {currentClassIndex + 1} / {reasoningItems.length}
                    </span>
                  </div>
                  <button 
                    onClick={() => setCompletedBlocks(prev => ({ ...prev, 1: true }))}
                    className="absolute bottom-2 right-4 p-2 text-[8px] font-black text-white/20 hover:text-white/60 uppercase tracking-widest transition-all z-10"
                  >
                    Saltar Clasificación
                  </button>
                  <motion.h2 
                    key={currentItem.id}
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="text-2xl font-black text-white tracking-tight mb-2 relative"
                  >
                    {currentItem.concept}
                  </motion.h2>
                  <p className="text-indigo-400 font-bold text-[10px] uppercase tracking-widest relative">Analiza este concepto contable</p>
                </div>

                {/* PREGUNTA ACTUAL */}
                <div className="space-y-6">
                  <div className="text-center">
                    <h3 className="text-xl font-bold text-slate-800">
                      {currentItem.steps[classStep - 1].q}
                    </h3>
                  </div>

                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                    {currentItem.steps[classStep - 1].options.map(option => (
                      <button
                        key={option}
                        onClick={() => handleReasoningChoice(option)}
                        className="p-5 bg-white border border-slate-200 rounded-xl text-sm font-bold text-slate-600 hover:border-indigo-500 hover:text-indigo-600 hover:bg-indigo-50/30 transition-all shadow-sm active:scale-95"
                      >
                        {option}
                      </button>
                    ))}
                  </div>

                  {classStepError && (
                    <motion.div 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="bg-rose-50 border border-rose-100 p-6 rounded-xl flex items-start gap-4"
                    >
                      <div className="w-10 h-10 bg-rose-500 rounded-full flex items-center justify-center text-white shrink-0">
                        <Info size={20} />
                      </div>
                      <div>
                        <h4 className="text-xs font-black text-rose-900 uppercase tracking-widest mb-1">Casi correcto, pero...</h4>
                        <p className="text-sm text-rose-700 font-medium">{classStepError}</p>
                      </div>
                    </motion.div>
                  )}
                </div>
              </div>
            )}

            {activeBlock === 1 && completedBlocks[1] && (
              <div className="text-center py-20 space-y-6">
                <div className="w-24 h-24 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600 mx-auto mb-6">
                  <CheckCircle2 size={48} />
                </div>
                <h3 className="text-3xl font-black text-slate-900">Metodología Dominada</h3>
                <p className="text-slate-500 max-w-md mx-auto font-medium">
                  Has demostrado que entiendes la lógica detrás de cada clasificación. Ahora estás listo para la técnica contable avanzada.
                </p>
                <button 
                  onClick={() => setActiveBlock(2)}
                  className="px-10 py-5 bg-indigo-600 text-white rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-indigo-700 shadow-xl shadow-indigo-100 transition-all"
                >
                  Siguiente: Bloque de Técnica <ChevronRight size={16} className="inline ml-2" />
                </button>
              </div>
            )}

            {activeBlock === 2 && (
              <div className="space-y-8">
                <div className="bg-gradient-to-br from-indigo-800 to-indigo-950 rounded-2xl p-6 text-white relative overflow-hidden shadow-xl shadow-indigo-100">
                  <Calculator className="absolute -right-10 -bottom-10 w-40 h-40 text-white/5 rotate-12" />
                  <div className="relative z-10">
                    <h4 className="text-[10px] font-black text-indigo-400 uppercase tracking-widest mb-4">Caso Práctico: La Casa del Libro</h4>
                    <div className="grid md:grid-cols-2 gap-8">
                      <div className="space-y-4">
                        <p className="text-sm font-medium text-indigo-100/60 leading-relaxed italic">
                          "La empresa inicia su actividad con el principio de partida doble como guía absoluta. Debes registrar las operaciones del mes de Enero."
                        </p>
                        <div className="flex gap-3">
                          <div className="px-4 py-2 bg-white/5 rounded-xl border border-white/10 text-xs font-bold text-indigo-100">
                            Ecuación: A = P + PN
                          </div>
                          <div className="px-4 py-2 bg-white/5 rounded-xl border border-white/10 text-xs font-bold text-indigo-100">
                            Enero 2024
                          </div>
                        </div>
                      </div>
                      <div className="bg-white/5 p-4 rounded-2xl border border-white/10">
                        <p className="text-[10px] font-black text-indigo-400 uppercase mb-2">Objetivos del bloque</p>
                        <ul className="text-[11px] font-bold text-slate-400 space-y-2">
                          <li className="flex items-center gap-2"><ArrowRight size={12} className="text-indigo-400" /> Registro en Libro Diario</li>
                          <li className="flex items-center gap-2"><ArrowRight size={12} className="text-indigo-400" /> Traspaso a Cuentas T (Mayor)</li>
                          <li className="flex items-center gap-2"><ArrowRight size={12} className="text-indigo-400" /> Cuadre total de la operación</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="flex items-center justify-between bg-slate-50 p-4 rounded-2xl border border-slate-100">
                    <div className="flex flex-col gap-1">
                      <h5 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Operación {b2Step} de {b2Transactions.length}</h5>
                      <div className="flex gap-1">
                        {b2Transactions.map((_, idx) => (
                          <div 
                            key={idx} 
                            className={`h-1.5 rounded-full transition-all ${idx + 1 === b2Step ? 'w-6 bg-indigo-600' : 'w-2 bg-slate-200'}`} 
                          />
                        ))}
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <button 
                        onClick={() => setB2Step(s => Math.max(1, s - 1))}
                        disabled={b2Step === 1}
                        className="p-2 rounded-lg bg-white border border-slate-200 text-slate-400 hover:text-indigo-600 disabled:opacity-30 transition-all"
                      >
                        <ChevronLeft size={18} />
                      </button>
                      <button 
                        onClick={() => setB2Step(s => Math.min(b2Transactions.length, s + 1))}
                        disabled={b2Step === b2Transactions.length && completedBlocks[2]}
                        className="p-2 rounded-lg bg-white border border-slate-200 text-slate-400 hover:text-indigo-600 disabled:opacity-30 transition-all"
                      >
                        <ChevronRight size={18} />
                      </button>
                    </div>
                  </div>

                  {b2Step === b2Transactions.length && !completedBlocks[2] && (
                    <motion.div 
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="p-6 bg-emerald-50 border-2 border-emerald-100 rounded-2xl text-center space-y-4"
                    >
                      <Trophy size={32} className="text-emerald-500 mx-auto" />
                      <h4 className="text-sm font-black text-emerald-900 uppercase tracking-widest">¡Has revisado todas las operaciones!</h4>
                      <p className="text-xs text-emerald-700 font-medium">Si has registrado todos los asientos correctamente, puedes marcar este bloque como completado.</p>
                      <button 
                        onClick={() => {
                          setCompletedBlocks(prev => ({ ...prev, 2: true }));
                          setActiveBlock(3);
                        }}
                        className="px-8 py-3 bg-emerald-600 text-white rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-emerald-700 transition-all shadow-md shadow-emerald-100"
                      >
                        Finalizar Bloque de Técnica
                      </button>
                    </motion.div>
                  )}

                  <div className="bg-slate-50 border border-indigo-100 rounded-xl p-4 border-dashed space-y-3">
                    <div className="flex items-center justify-between border-b border-indigo-50 pb-2">
                      <h4 className="text-[10px] font-bold text-indigo-600 uppercase tracking-widest flex items-center gap-1.5">
                        <Calculator size={12} />
                        Cuentas sugeridas
                      </h4>
                      <div className="flex gap-2">
                        <button 
                          onClick={() => {
                            setActiveVizTab('mayor');
                            setShowTAccounts(true);
                          }}
                          className="px-3 py-1 bg-white border border-slate-200 rounded-md text-[8px] font-black uppercase text-indigo-600 hover:bg-slate-50 transition-all flex items-center gap-1.5"
                        >
                          <BookOpen size={10} /> Libro Mayor
                        </button>
                        <button 
                          onClick={() => {
                            setActiveVizTab('balance');
                            setShowTAccounts(true);
                          }}
                          className="px-3 py-1 bg-white border border-emerald-200 rounded-md text-[8px] font-black uppercase text-emerald-600 hover:bg-emerald-50 transition-all flex items-center gap-1.5"
                        >
                          <Book size={10} /> Balance
                        </button>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {b2Accounts[b2Step - 1]?.map(code => {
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
                    <p className="text-xl font-bold text-indigo-900 tracking-tight">
                      {b2Transactions[b2Step - 1]}
                    </p>
                  </div>
                </div>

                  <JournalForm 
                    onAdd={(entry) => {
                      onAddEntry(entry);
                      // Feedback Visual y posibilidad de avance automático o sugerido
                    }}
                    onDelete={onDeleteEntry}
                    onReset={onResetExercise}
                    onShowViz={() => {
                      setActiveVizTab('mayor');
                      setShowTAccounts(true);
                    }}
                    onAddManualAccount={onAddManualAccount}
                    accounts={accounts}
                    exerciseId={blockExerciseId}
                    entries={entries}
                  />

                  {/* Botón de Siguiente Paso / Siguiente Operación */}
                  <div className="flex justify-center pt-4">
                    {b2Step < b2Transactions.length ? (
                      <button
                        onClick={() => {
                          setB2Step(prev => prev + 1);
                          window.scrollTo({ top: 400, behavior: 'smooth' }); // Scroll a la zona del ejercicio
                        }}
                        className="px-8 py-4 bg-indigo-600 text-white rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-indigo-700 shadow-xl shadow-indigo-100 transition-all flex items-center gap-2 group"
                      >
                         Siguiente Operación <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                      </button>
                    ) : (
                      !completedBlocks[2] && (
                        <button
                          onClick={() => {
                            setCompletedBlocks(prev => ({ ...prev, 2: true }));
                            setActiveBlock(3);
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                          }}
                          className="px-8 py-4 bg-emerald-600 text-white rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-emerald-700 shadow-xl shadow-emerald-100 transition-all flex items-center gap-2"
                        >
                           Finalizar Bloque y Continuar <ChevronRight size={16} />
                        </button>
                      )
                    )}
                  </div>
                </div>
              )}

            {activeBlock === 3 && (
              <div className="space-y-8">
                {/* CABECERA DINÁMICA DEL SUPUESTO */}
                <div className="bg-gradient-to-br from-indigo-800 to-indigo-950 rounded-3xl p-8 text-white relative overflow-hidden shadow-2xl shadow-indigo-200">
                  <Calculator className="absolute -right-12 -bottom-12 w-64 h-64 text-white/5 rotate-12" />
                  <div className="relative z-10 space-y-6">
                    <div className="flex items-center justify-between border-b border-white/10 pb-4">
                      <div>
                        <h4 className="text-[10px] font-black text-indigo-400 uppercase tracking-[0.2em] mb-1">Supuesto Práctico Global</h4>
                        <h3 className="text-2xl font-black tracking-tight">"La Barca, S.L." - Ciclo Completo</h3>
                      </div>
                      <div className="text-right">
                        <p className="text-[10px] font-black text-white/40 uppercase tracking-widest">Progreso del Caso</p>
                        <div className="flex items-center gap-2 mt-1">
                          <div className="w-32 h-1.5 bg-white/10 rounded-full overflow-hidden">
                            <div 
                              className="h-full bg-emerald-400 transition-all duration-1000" 
                              style={{ width: `${(b3Step / b3Operations.length) * 100}%` }}
                            />
                          </div>
                          <span className="text-xs font-black text-emerald-400">{b3Step}/{b3Operations.length}</span>
                        </div>
                      </div>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8 pt-2">
                      <div className="md:col-span-2 space-y-4">
                        <div className="flex items-start gap-4">
                          <div className="w-12 h-12 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center shrink-0 text-2xl">
                             {b3Step === 1 ? '🏦' : b3Step <= 3 ? '📦' : b3Step <= 6 ? '💼' : '📊'}
                          </div>
                          <div>
                            <p className="text-xs font-black text-indigo-300 uppercase tracking-widest mb-1">Operación Actual: {b3Operations[b3Step - 1].t}</p>
                            <h4 className="text-lg font-bold text-white leading-tight">
                              {b3Operations[b3Step - 1].d}
                            </h4>
                          </div>
                        </div>
                      </div>
                      <div className="bg-white/5 p-5 rounded-2xl border border-white/10 flex flex-col justify-center">
                        <p className="text-[10px] font-black text-indigo-400 uppercase mb-3 tracking-widest">Cuentas Involucradas</p>
                        <div className="flex flex-wrap gap-2">
                           {b3Operations[b3Step - 1].accounts.map(code => {
                             const acc = accounts.find(a => a.code === code);
                             return (
                               <div
                                 key={code}
                                 className="px-2 py-1 bg-indigo-500/20 border border-indigo-500/30 rounded text-[9px] font-black text-indigo-200"
                               >
                                 ({code}) {acc?.name || '?'}
                               </div>
                             );
                           })}
                        </div>
                        <p className="text-[8px] text-indigo-300/40 mt-3 font-medium italic">* Analiza si son Activo, Pasivo, Gasto o Ingreso.</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between mb-2">
                   <div className="flex gap-2">
                      <button 
                        onClick={() => setB3Step(s => Math.max(1, s - 1))}
                        className={`p-3 rounded-xl border transition-all ${b3Step === 1 ? 'bg-slate-50 text-slate-300 border-slate-100 cursor-not-allowed' : 'bg-white border-slate-200 text-slate-600 hover:border-indigo-500 hover:text-indigo-600 active:scale-95 shadow-sm'}`}
                        disabled={b3Step === 1}
                      >
                        <ChevronLeft size={20} />
                      </button>
                      <button 
                        onClick={() => setB3Step(s => Math.min(b3Operations.length, s + 1))}
                        className={`p-3 rounded-xl border transition-all ${b3Step === b3Operations.length ? 'bg-slate-50 text-slate-300 border-slate-100 cursor-not-allowed' : 'bg-white border-slate-200 text-slate-600 hover:border-indigo-500 hover:text-indigo-600 active:scale-95 shadow-sm'}`}
                        disabled={b3Step === b3Operations.length}
                      >
                        <ChevronRight size={20} />
                      </button>
                   </div>
                   
                   <div className="flex gap-3">
                      <button 
                        onClick={() => {
                          setActiveVizTab('mayor');
                          setShowTAccounts(true);
                        }}
                        className="px-4 py-2 bg-white border border-slate-200 rounded-xl text-[10px] font-black uppercase tracking-widest text-indigo-600 hover:bg-slate-50 shadow-sm flex items-center gap-2 transition-all"
                      >
                        <TableIcon size={14} /> Libro Mayor
                      </button>
                      <button 
                        onClick={() => {
                          setActiveVizTab('balance');
                          setShowTAccounts(true);
                        }}
                        className="px-4 py-2 bg-white border border-slate-200 rounded-xl text-[10px] font-black uppercase tracking-widest text-emerald-600 hover:bg-slate-50 shadow-sm flex items-center gap-2 transition-all"
                      >
                        <Book size={14} /> Balance
                      </button>
                   </div>
                </div>

                <JournalForm 
                  onAdd={(entry) => {
                    onAddEntry(entry);
                  }}
                  onDelete={onDeleteEntry}
                  onReset={onResetExercise}
                  onShowViz={() => {
                    setActiveVizTab('mayor');
                    setShowTAccounts(true);
                  }}
                  onAddManualAccount={onAddManualAccount}
                  accounts={accounts}
                  exerciseId={blockExerciseId}
                  entries={entries}
                />

                <div className="flex justify-center pt-4">
                  {b3Step < b3Operations.length ? (
                    <button
                      onClick={() => {
                        setB3Step(prev => prev + 1);
                        window.scrollTo({ top: 400, behavior: 'smooth' });
                      }}
                      className="px-8 py-4 bg-indigo-600 text-white rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-indigo-700 shadow-xl shadow-indigo-100 transition-all flex items-center gap-2 group"
                    >
                       Siguiente Operación <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                    </button>
                  ) : (
                    !completedBlocks[3] && (
                      <button
                        onClick={() => {
                          setCompletedBlocks(prev => ({ ...prev, 3: true }));
                          setActiveBlock(4);
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        className="px-8 py-4 bg-emerald-600 text-white rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-emerald-700 shadow-xl shadow-emerald-100 transition-all flex items-center gap-2"
                      >
                         Finalizar Ciclo y Evaluar <Trophy size={16} />
                      </button>
                    )
                  )}
                </div>

                {exerciseEntries.length > 0 && b3Step === b3Operations.length && !completedBlocks[3] && (
                  <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-10 bg-indigo-600 rounded-3xl text-center text-white space-y-6 shadow-2xl shadow-indigo-200 relative overflow-hidden"
                  >
                    <Trophy className="absolute -left-8 -top-8 w-40 h-40 text-white/10" />
                    <div className="relative z-10 space-y-4">
                      <h4 className="text-2xl font-black tracking-tight">¿Has terminado el Ciclo Contable?</h4>
                      <p className="text-indigo-100 font-medium max-w-lg mx-auto opacity-80 leading-relaxed">
                        Revisa tu Libro Mayor y asegúrate de que el Balance de Situación cuadra. Una vez estés conforme con los resultados, finaliza el bloque para pasar a la evaluación.
                      </p>
                      <button 
                        onClick={() => {
                          setCompletedBlocks(prev => ({ ...prev, 3: true }));
                          setActiveBlock(4);
                        }}
                        className="px-12 py-5 bg-white text-indigo-600 rounded-2xl font-black uppercase tracking-[0.2em] text-[10px] hover:bg-indigo-50 shadow-xl active:scale-95 transition-all"
                      >
                        Finalizar Caso Global y Evaluar
                      </button>
                    </div>
                  </motion.div>
                )}
              </div>
            )}


            {activeBlock === 4 && (
              <div className="space-y-8">
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                   {quizItems.map((item, idx) => (
                     <div key={idx} className="bg-slate-50 p-6 rounded-2xl border border-slate-100 space-y-4">
                       <h5 className="text-sm font-bold text-slate-800 leading-tight">
                         <span className="text-indigo-600 mr-2 opacity-50 italic">Q{idx+1}</span>
                         {item.q}
                       </h5>
                       <div className="space-y-2">
                         {item.options.map((opt, optIdx) => (
                           <button
                             key={optIdx}
                             onClick={() => !showQuizFeedback && setQuizAnswers(prev => ({ ...prev, [idx]: optIdx }))}
                             disabled={showQuizFeedback}
                             className={`w-full text-left p-3 rounded-xl text-[10px] font-bold border transition-all ${
                               quizAnswers[idx] === optIdx
                                ? (showQuizFeedback 
                                    ? (optIdx === item.correct ? 'bg-emerald-500 border-emerald-600 text-white' : 'bg-rose-500 border-rose-600 text-white')
                                    : 'bg-indigo-600 border-indigo-700 text-white shadow-lg')
                                : (showQuizFeedback && optIdx === item.correct 
                                    ? 'bg-emerald-50 border-emerald-200 text-emerald-600' 
                                    : 'bg-white border-slate-200 text-slate-600 hover:border-indigo-300')
                             }`}
                           >
                             {opt}
                           </button>
                         ))}
                       </div>
                     </div>
                   ))}
                </div>

                <div className="flex justify-center pt-6">
                  {!showQuizFeedback ? (
                    <button 
                      onClick={validateBlock4}
                      className="px-12 py-5 bg-gradient-to-br from-indigo-800 to-indigo-950 text-white rounded-xl font-black uppercase tracking-widest text-xs transition-all hover:from-indigo-700 hover:to-indigo-900 shadow-xl shadow-indigo-100 hover:scale-[1.02] active:scale-95 flex items-center gap-3"
                    >
                      Finalizar Evaluación <Trophy size={18} className="text-amber-400" />
                    </button>
                  ) : (
                    <div className="bg-white border border-slate-100 p-8 rounded-2xl text-center max-w-xl mx-auto shadow-xl relative overflow-hidden">
                       <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(circle_at_50%_-20%,rgba(99,102,241,0.05),transparent)] pointer-events-none" />
                       <Trophy size={40} className="mx-auto text-amber-500 mb-4 relative z-10" />
                       <h4 className="text-xl font-black text-slate-800 mb-2 relative z-10">¡Misión Cumplida!</h4>
                       <p className="text-sm text-slate-600 font-medium leading-relaxed relative z-10 mb-6">
                         Has completado la reorganización de la UA4. Ahora posees una base sólida de la técnica contable y el Plan General Contable.
                       </p>
                       <div className="text-left my-8">
                          <AnalysisAndNormative uaId="UA4" />
                       </div>
                       <button 
                        onClick={() => {
                          setShowQuizFeedback(false);
                          setQuizAnswers({});
                          setActiveBlock(1);
                        }}
                        className="mt-6 text-xs font-black text-indigo-600 uppercase tracking-widest flex items-center gap-2 mx-auto hover:text-indigo-800 transition-all"
                       >
                         <RotateCcw size={14} /> Volver al Inicio
                       </button>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </AnimatePresence>

      {/* FOOTER INFO */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-6 px-10">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-400">
            <Info size={16} />
          </div>
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
            UA4: Integración Práctica Basada en Modelos Reales de Empresa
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
    </div>
  );
}

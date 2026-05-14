import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  CheckCircle2, 
  RotateCcw, 
  ChevronRight, 
  Calculator,
  PenTool,
  Trophy,
  Info,
  ShieldCheck,
  Plus,
  ArrowRight,
  TrendingUp,
  Brain,
  X,
  Trash2,
  Table as TableIcon,
  HelpCircle,
  Lightbulb,
  AlertCircle
} from 'lucide-react';
import { PGC_ACCOUNTS } from '../constants/pgc';
import PageBanner from './PageBanner';
import AnalysisAndNormative from './AnalysisAndNormative';
import SearchableAccountSelector from './SearchableAccountSelector';
import { parseAccountingNumber } from '../utils/accounting';
import { Account, AccountType } from '../types';

// Extended accounts for IGIC
const IGIC_ACCOUNTS: Account[] = [
  { id: '4727-igic', code: '4727', name: 'HP IGIC Soportado (7%)', type: AccountType.ASSET, balance: 0 },
  { id: '4777-igic', code: '4777', name: 'HP IGIC Repercutido (7%)', type: AccountType.LIABILITY, balance: 0 },
  { id: '4750-fiscal', code: '4750', name: 'HP, acreedora por conceptos fiscales', type: AccountType.LIABILITY, balance: 0 },
  { id: '4700-fiscal', code: '4700', name: 'HP, deudora por conceptos fiscales', type: AccountType.ASSET, balance: 0 },
];

const ALL_ACCOUNTS = (() => {
  const base = [...PGC_ACCOUNTS];
  // Remove existing versions of IGIC/Tax accounts if they exist in PGC to use the specialized ones here
  const filteredBase = base.filter(a => !['4727', '4777', '4750', '4700'].includes(a.code));
  return [...filteredBase, ...IGIC_ACCOUNTS];
})();

type Block = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;

interface ReviewUA8Props {
  onComplete?: () => void;
}

interface PracticeLine {
  accountId: string;
  debit: string | number;
  credit: string | number;
}

const InteractivePractice = ({ 
  exercise, 
  onAddManualAccount,
  onSuccess 
}: { 
  exercise: any, 
  onAddManualAccount?: (acc: Account) => void,
  onSuccess: () => void 
}) => {
  const [lines, setLines] = useState<PracticeLine[]>([
    { accountId: '', debit: '', credit: '' },
    { accountId: '', debit: '', credit: '' }
  ]);
  const [feedback, setFeedback] = useState<string[]>([]);
  const [showError, setShowError] = useState(false);
  const [manualAccounts, setManualAccounts] = useState<Account[]>([]);

  const addLine = () => setLines([...lines, { accountId: '', debit: '', credit: '' }]);
  const removeLine = (idx: number) => setLines(lines.filter((_, i) => i !== idx));

  const currentAccounts = useMemo(() => [...ALL_ACCOUNTS, ...manualAccounts], [manualAccounts]);

  const filteredAccounts = useMemo(() => {
    return currentAccounts.filter(acc => {
      // ALWAYS show accounts explicitly listed for the exercise - this is the highest priority
      if (exercise.accounts.includes(acc.code)) return true;

      // Always show manually added accounts
      if (manualAccounts.some(m => m.id === acc.id || m.code === acc.code)) return true;

      // Hide generic 475/470 if specific sub-accounts should be used
      if (acc.code === '475' || acc.code === '470') return false;

      // Safe contextual filtering for non-manual, non-explicit accounts
      if (exercise.taxSystem === 'IGIC') {
        return acc.code !== '472' && acc.code !== '477';
      }
      if (exercise.taxSystem === 'IVA') {
        return acc.code !== '4727' && acc.code !== '4777';
      }
      return true;
    });
  }, [exercise.taxSystem, exercise.accounts, currentAccounts, manualAccounts]);

  const validate = () => {
    const errors: string[] = [];
    const solutionEntries = exercise.solution.entry;
    
    // Normalize lines
    const userEntries = lines.filter(l => l.accountId && (parseAccountingNumber(l.debit) > 0 || parseAccountingNumber(l.credit) > 0));

    if (userEntries.length === 0) {
      setFeedback(['Por favor, introduce al menos una línea con cuenta e importe.']);
      setShowError(true);
      return;
    }

    // 1. Check Fiscal Context Consistency
    const isTaxMixError = userEntries.some(l => {
      const acc = currentAccounts.find(a => a.id === l.accountId);
      if (!acc) return false;
      if (exercise.taxSystem === 'IGIC' && (acc.code === '472' || acc.code === '477')) return true;
      if (exercise.taxSystem === 'IVA' && (acc.code === '4727' || acc.code === '4777')) return true;
      return false;
    });

    if (isTaxMixError) {
      errors.push(`Error de Contexto: Estás usando cuentas de ${exercise.taxSystem === 'IGIC' ? 'IVA (472/477)' : 'IGIC (4727/4777)'} en un ejercicio de ${exercise.taxSystem}.`);
    }

    // 2. Check if total debit equals total credit (square)
    const totalDebit = userEntries.reduce((sum, l) => sum + parseAccountingNumber(l.debit), 0);
    const totalCredit = userEntries.reduce((sum, l) => sum + parseAccountingNumber(l.credit), 0);
    
    if (Math.abs(totalDebit - totalCredit) > 0.01 && !isTaxMixError) {
      errors.push('El asiento no está cuadrado (Debe ≠ Haber).');
    }

    // 3. Validate accounts and positions
    const userUnmatched = [...userEntries];

    solutionEntries.forEach((solLine: any) => {
      const userMatchIdx = userLinesMatch(userUnmatched, solLine);
      if (userMatchIdx === -1) {
        // Try to find why it didn't match
        const sameAccIdx = userUnmatched.findIndex(u => {
          const acc = currentAccounts.find(a => a.id === u.accountId);
          return acc?.code === solLine.code;
        });

        if (sameAccIdx !== -1) {
          const sameAcc = userUnmatched[sameAccIdx];
          const uDebit = parseAccountingNumber(sameAcc.debit);
          const uCredit = parseAccountingNumber(sameAcc.credit);
          if ((uDebit > 0 && solLine.credit > 0) || (uCredit > 0 && solLine.debit > 0)) {
            errors.push(`La cuenta ${solLine.code} está en la posición incorrecta.`);
          } else if (Math.abs((uDebit || uCredit) - (solLine.debit || solLine.credit)) > 0.01) {
            errors.push(`El importe de la cuenta ${solLine.code} es incorrecto.`);
          }
          // Remove from unmatched even if values are wrong to avoid "should not be here" error
          userUnmatched.splice(sameAccIdx, 1);
        } else if (!isTaxMixError) {
          errors.push(`Falta la cuenta ${solLine.code} en el asiento.`);
        }
      } else {
        userUnmatched.splice(userMatchIdx, 1);
      }
    });

    if (!isTaxMixError) {
      userUnmatched.forEach(u => {
        const acc = currentAccounts.find(a => a.id === u.accountId);
        if (acc) {
          errors.push(`La cuenta ${acc.code} no debería estar en este asiento.`);
        }
      });
    }

    if (errors.length === 0) {
      onSuccess();
      setFeedback([]);
      setShowError(false);
    } else {
      setFeedback(errors);
      setShowError(true);
    }
  };

  const userLinesMatch = (userLines: any[], solLine: any) => {
    return userLines.findIndex(u => {
      const acc = currentAccounts.find(a => a.id === u.accountId);
      const accMatches = acc?.code === solLine.code;
      const debitMatches = Math.abs(parseAccountingNumber(u.debit) - solLine.debit) < 0.01;
      const creditMatches = Math.abs(parseAccountingNumber(u.credit) - solLine.credit) < 0.01;
      return accMatches && debitMatches && creditMatches;
    });
  };

  return (
    <div className="space-y-6">
      <div className="bg-white border-2 border-slate-100 rounded-2xl shadow-sm">
        <div className="bg-slate-50/50 px-4 py-2 border-b border-slate-100 flex justify-between items-center rounded-t-2xl">
          <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
            <PenTool size={12} /> Registro en Libro Diario
          </span>
          <div className="flex gap-4 text-[9px] font-black uppercase text-slate-400">
             <span className="opacity-0 group-hover:opacity-100 transition-opacity">Pulsa Validar para comprobar el cuadre</span>
          </div>
        </div>
        
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-slate-50 text-[9px] font-black text-slate-400 uppercase tracking-widest">
              <th className="px-4 py-3">Cuenta PGC</th>
              <th className="px-4 py-3 text-right w-28">Debe</th>
              <th className="px-4 py-3 text-right w-28">Haber</th>
              <th className="w-10"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {lines.map((line, idx) => (
              <tr key={idx} className="group hover:bg-slate-50/50 transition-colors">
                <td className="p-2">
                  <SearchableAccountSelector 
                    accounts={filteredAccounts}
                    value={line.accountId}
                    onChange={(val) => {
                      const nl = [...lines];
                      nl[idx].accountId = val;
                      setLines(nl);
                    }}
                    onAddManual={(acc) => {
                      onAddManualAccount?.(acc);
                      setManualAccounts(prev => {
                        if (prev.some(a => a.id === acc.id || a.code === acc.code)) return prev;
                        return [...prev, acc];
                      });
                      const nl = [...lines];
                      nl[idx].accountId = acc.id;
                      setLines(nl);
                    }}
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
                    placeholder="0,00"
                    className="w-full text-right bg-transparent font-mono font-bold text-indigo-600 outline-none text-xs"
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
                    placeholder="0,00"
                    className="w-full text-right bg-transparent font-mono font-bold text-slate-900 outline-none text-xs"
                  />
                </td>
                <td className="p-2 text-center">
                  {lines.length > 2 && (
                    <button onClick={() => removeLine(idx)} className="text-slate-300 hover:text-rose-500 transition-colors opacity-0 group-hover:opacity-100">
                      <Trash2 size={12} />
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <button 
          onClick={addLine}
          className="w-full py-2 bg-slate-50 text-[8px] font-black text-indigo-600 uppercase tracking-widest hover:bg-slate-100 border-t border-slate-100 flex items-center justify-center gap-2 transition-colors"
        >
          <Plus size={10} /> Añadir Línea
        </button>
      </div>

      {showError && feedback.length > 0 && (
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-4 bg-rose-50 border border-rose-100 rounded-xl space-y-2"
        >
          <h5 className="text-[10px] font-black text-rose-600 uppercase tracking-widest flex items-center gap-2">
            <AlertCircle size={14} /> Errores detectados
          </h5>
          <ul className="space-y-1">
            {feedback.map((error, i) => (
              <li key={i} className="text-[11px] font-bold text-rose-700 flex items-center gap-2">
                <div className="w-1 h-1 bg-rose-400 rounded-full" />
                {error}
              </li>
            ))}
          </ul>
        </motion.div>
      )}

      <button 
        onClick={validate}
        className="w-full py-4 bg-gradient-to-br from-indigo-800 to-indigo-950 text-white rounded-2xl font-black uppercase tracking-widest text-[11px] hover:from-indigo-700 hover:to-indigo-900 transition-all shadow-xl shadow-indigo-100/50 flex items-center justify-center gap-3 active:scale-[0.98]"
      >
        Validar Asiento <ArrowRight size={16} />
      </button>
    </div>
  );
};

export default function ReviewUA8({ onAddManualAccount, onComplete }: ReviewUA8Props & { onAddManualAccount?: (acc: Account) => void }) {
  const [activeBlock, setActiveBlock] = useState<Block>(1);
  const [completedBlocks, setCompletedBlocks] = useState<Record<Block, boolean>>(() => {
    const saved = localStorage.getItem('contabilidad_ua8_blocks');
    return saved ? JSON.parse(saved) : { 1: false, 2: false, 3: false, 4: false, 5: false, 6: false, 7: false, 8: false };
  });

  React.useEffect(() => {
    localStorage.setItem('contabilidad_ua8_blocks', JSON.stringify(completedBlocks));
  }, [completedBlocks]);

  const allBlocksDone = Object.values(completedBlocks).every(v => v === true);

  const [showSolution, setShowSolution] = useState(false);

  const exercises = [
    {
      id: 1,
      level: 'Nivel Examen',
      title: 'Ejercicio 1: Compra con IVA',
      desc: 'Una empresa con sede en Madrid compra mercaderías por 1.000 € + 21% IVA y paga a crédito.',
      objective: 'Calcular el IVA soportado y registrar el asiento contable.',
      accounts: ['600', '472', '400'],
      taxSystem: 'IVA',
      solution: {
        calculation: 'IVA = 1.000 × 21% = 210 € | Total deuda = 1.210 €',
        justification: 'Al tratarse de una compra de mercaderías para la actividad, el IVA es soportado y deducible (472). La contrapartida es Proveedores (400) al ser una compra a crédito.',
        entry: [
          { code: '600', name: 'Compras de mercaderías', debit: 1000, credit: 0 },
          { code: '472', name: 'HP, IVA soportado', debit: 210, credit: 0 },
          { code: '400', name: 'Proveedores', debit: 0, credit: 1210 }
        ]
      }
    },
    {
      id: 2,
      level: 'Nivel Examen',
      title: 'Ejercicio 2: Venta con IGIC',
      desc: 'Una empresa con sede en Canarias vende productos por 2.500 € + 7% IGIC, cobrando por banco.',
      objective: 'Calcular el IGIC repercutido y registrar el asiento.',
      accounts: ['572', '700', '4777'],
      taxSystem: 'IGIC',
      solution: {
        calculation: 'IGIC = 2.500 × 7% = 175 € | Total cobrado = 2.675 €',
        justification: 'En las ventas realizadas en Canarias, el impuesto es IGIC repercutido (4777). Como se cobra por banco, cargamos la cuenta 572 por el total de la factura.',
        entry: [
          { code: '572', name: 'Bancos', debit: 2675, credit: 0 },
          { code: '700', name: 'Ventas de mercaderías', debit: 0, credit: 2500 },
          { code: '4777', name: 'HP, IGIC repercutido', debit: 0, credit: 175 }
        ]
      }
    },
    {
      id: 3,
      level: 'Nivel Examen',
      title: 'Ejercicio 3: Liquidación de IGIC',
      desc: 'Durante el trimestre en Canarias: IGIC soportado: 420 € | IGIC repercutido: 900 €',
      objective: 'Resultado de la liquidación y asiento contable.',
      accounts: ['4777', '4727', '4750'],
      taxSystem: 'IGIC',
      solution: {
        calculation: '420 (Soportado) - 900 (Repercutido) = -480 € | Resultado: A INGRESAR',
        justification: 'Al ser el IGIC Repercutido (900) mayor que el Soportado (420), la empresa ha recaudado más de lo que ha pagado, por lo que debe ingresar la diferencia (480) a Hacienda (4750).',
        entry: [
          { code: '4777', name: 'HP, IGIC repercutido', debit: 900, credit: 0 },
          { code: '4727', name: 'HP, IGIC soportado', debit: 0, credit: 420 },
          { code: '4750', name: 'HP, acreedora por conceptos fiscales', debit: 0, credit: 480 }
        ]
      }
    },
    {
      id: 4,
      level: 'Nivel Examen',
      title: 'Ejercicio 4: Caso Integrador IVA',
      desc: 'Durante un trimestre: Compras: 3.000 € + 21% IVA | Ventas: 5.000 € + 21% IVA',
      objective: 'Calcular IVA soportado, repercutido y la liquidación.',
      accounts: ['477', '472', '4750'],
      taxSystem: 'IVA',
      solution: {
        calculation: 'Soportado = 630 € (3.000 × 21%) | Repercutido = 1.050 € (5.000 × 21%) | Liquidación = 630 - 1.050 = -420 € (A ingresar)',
        justification: 'Calculamos el IVA de ambas operaciones y regularizamos las cuentas del grupo 47. El saldo deudor del repercutido (1.050) se anula y el acreedor del soportado (630) también, naciendo la deuda con HP (4750).',
        entry: [
          { code: '477', name: 'HP, IVA repercutido', debit: 1050, credit: 0 },
          { code: '472', name: 'HP, IVA soportado', debit: 0, credit: 630 },
          { code: '4750', name: 'HP, acreedora por conceptos fiscales', debit: 0, credit: 420 }
        ]
      }
    },
    {
      id: 5,
      level: 'Maestría',
      title: 'Ejercicio 5: IGIC + Descuento + Transporte',
      desc: 'Compra mercaderías 4.000 €, Descuento en factura 10%, Gastos transporte 300 €, 7% IGIC, Pago crédito.',
      objective: 'Calcular base imponible correcta, IGIC soportado y registrar el asiento.',
      accounts: ['600', '624', '4727', '400'],
      taxSystem: 'IGIC',
      solution: {
        calculation: 'Base = (4.000 - 400 desc) + 300 transp = 3.900 € | IGIC = 3.900 × 7% = 273 € | Total = 4.173 €',
        justification: 'Los descuentos comerciales reducen la base, mientras que los transportes a cargo del comprador la aumentan. El IGIC se calcula sobre el neto resultante (3.900). Ten en cuenta que los gastos de transporte no forman parte de la cuenta (600), se registran en (624), aunque sí afectan a la base imponible.',
        entry: [
          { code: '600', name: 'Compras de mercaderías', debit: 3600, credit: 0 },
          { code: '624', name: 'Transportes', debit: 300, credit: 0 },
          { code: '4727', name: 'HP, IGIC soportado', debit: 273, credit: 0 },
          { code: '400', name: 'Proveedores', debit: 0, credit: 4173 }
        ]
      }
    },
    {
      id: 6,
      level: 'Maestría',
      title: 'Ejercicio 6: Venta + Anticipo (IVA)',
      desc: 'Anticipo recibió 1.000 € (IVA incl. 21%). Venta final por 5.000 € + IVA.',
      objective: 'Separar IVA anticipo, calcular IVA total y registrar asientos.',
      accounts: ['572', '438', '477', '430', '700'],
      taxSystem: 'IVA',
      solution: {
        calculation: 'Anticipo Base: 826,45 € | IVA: 173,55 € // Venta Final IVA Total: 1.050 €',
        justification: 'El anticipo ya devenga IVA. Al realizar la venta final, se factura por el total y se descuenta el anticipo previo, regularizando el impuesto ya pagado.',
        entry: [
          { code: '572', name: 'Bancos (Anticipo)', debit: 1000, credit: 0 },
          { code: '438', name: 'Anticipos clientes', debit: 0, credit: 826.45 },
          { code: '477', name: 'HP, IVA repercutido', debit: 0, credit: 173.55 },
          { code: '430', name: 'Clientes (Resto)', debit: 5050, credit: 0 },
          { code: '438', name: 'Anticipos clientes (Canc.)', debit: 826.45, credit: 0 },
          { code: '700', name: 'Ventas de mercaderías', debit: 0, credit: 5000 },
          { code: '477', name: 'HP, IVA repercutido (Resto)', debit: 0, credit: 876.45 }
        ]
      }
    },
    {
      id: 7,
      level: 'Maestría',
      title: 'Ejercicio 7: Liquidación con Arrastre (IVA)',
      desc: 'Trimestre: IVA soportado 800 €, IVA repercutido 600 €, Compensación anterior pendiente 150 €.',
      objective: 'Realizar liquidación real y determinar resultado final.',
      accounts: ['477', '472', '4700'],
      taxSystem: 'IVA',
      solution: {
        calculation: 'Liq. Base: 800 - 600 = +200 € (A compensar) | Total compensar: 200 + 150 = 350 €',
        justification: 'Cuando el soportado es mayor, tenemos un crédito frente a HP. Si ya teníamos saldo pendiente (150), se suma al nuevo derecho a compensar (200), totalizando 350 € (4700).',
        entry: [
          { code: '477', name: 'HP, IVA repercutido', debit: 600, credit: 0 },
          { code: '472', name: 'HP, IVA soportado', debit: 0, credit: 800 },
          { code: '4700', name: 'HP, deudora por conceptos fiscales', debit: 200, credit: 0 }
        ]
      }
    },
    {
      id: 8,
      level: 'Maestría',
      title: 'Ejercicio 8: Mezcla de Operaciones (IGIC)',
      desc: 'Mercaderías (Canarias): 2.000 € + 7% IGIC | Maquinaria: 10.000 € + 7% IGIC | Ventas: 3.000 € + 7% IGIC.',
      objective: 'Calcular IGIC soportado total, repercutido y liquidación.',
      accounts: ['4777', '4727', '4700'],
      taxSystem: 'IGIC',
      solution: {
        calculation: 'Soportado: 140 (Merc) + 700 (Maq) = 840 € | Repercutido: 210 € | Liq: 840 - 210 = 630 € (A compensar)',
        justification: 'El IGIC soportado se suma de todas las compras (corrientes e inmovilizado). La liquidación neta arroja un saldo a favor de la empresa de 630 €.',
        entry: [
          { code: '4777', name: 'HP, IGIC repercutido', debit: 210, credit: 0 },
          { code: '4727', name: 'HP, IGIC soportado', debit: 0, credit: 840 },
          { code: '4700', name: 'HP, deudora por conceptos fiscales', debit: 630, credit: 0 }
        ]
      }
    }
  ];

  const currentExercise = exercises[activeBlock - 1];

  const handleNext = () => {
    setCompletedBlocks(prev => ({ ...prev, [activeBlock]: true }));
    setShowSolution(false);
    if (activeBlock < 8) {
      setActiveBlock((activeBlock + 1) as Block);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      onComplete?.();
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8 pb-20">
      <PageBanner 
        title="Práctica UA8: Fiscalidad e IGIC" 
        subtitle="Ejercicios de nivel avanzado para dominar el registro del IVA/IGIC, anticipos y liquidación trimestral." 
        icon={ShieldCheck} 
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
              <h3 className="text-2xl font-black tracking-tight">¡Módulo de Fiscalidad Superado!</h3>
              <p className="text-emerald-50 font-bold opacity-80 uppercase text-[10px] tracking-widest mt-1">Dominas la liquidación de impuestos y el registro de IGIC</p>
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
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm overflow-hidden text-center">
        <h3 className="text-[9px] font-black uppercase tracking-widest text-slate-400 mb-4 text-center">Ruta de Maestría Fiscal</h3>
        <div className="flex bg-slate-50 p-1.5 rounded-xl border border-slate-100 overflow-x-auto justify-center scrollbar-hide">
          {( [1, 2, 3, 4, 5, 6, 7, 8] as Block[]).map((b) => (
            <button
              key={b}
              onClick={() => { setActiveBlock(b); setShowSolution(false); }}
              className={`px-4 py-2.5 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all flex items-center gap-2 whitespace-nowrap ${
                activeBlock === b 
                  ? 'bg-white text-indigo-600 shadow-md ring-1 ring-slate-200/50' 
                  : 'text-slate-400 hover:text-slate-600 hover:bg-slate-100/50'
              }`}
            >
              {completedBlocks[b] && <CheckCircle2 size={12} className="text-emerald-500" />}
              {b}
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
                  <span className="text-[10px] font-bold text-slate-400">UA8: Fiscalidad e Impuestos</span>
                </div>
              </div>
              <div className={`w-12 h-12 ${currentExercise.level === 'Maestría' ? 'bg-amber-50 text-amber-600' : 'bg-indigo-50 text-indigo-600'} rounded-xl flex items-center justify-center`}>
                <Calculator size={24} />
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
                      const acc = ALL_ACCOUNTS.find(a => a.code === code);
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
                  <p className="text-lg font-bold text-slate-800 leading-tight">
                    {currentExercise.desc}
                  </p>
                </div>

                <div className="p-6 bg-amber-50/50 border border-amber-100 rounded-2xl">
                  <h4 className="text-xs font-black text-amber-600 uppercase tracking-widest mb-3 flex items-center gap-2">
                    <Plus size={14} /> Objetivo
                  </h4>
                  <p className="text-sm font-bold text-amber-900 leading-relaxed uppercase tracking-tight">
                    {currentExercise.objective}
                  </p>
                </div>

                {!showSolution ? (
                  <InteractivePractice 
                    exercise={currentExercise} 
                    onAddManualAccount={onAddManualAccount}
                    onSuccess={() => {
                      setShowSolution(true);
                      setCompletedBlocks(prev => ({ ...prev, [activeBlock]: true }));
                    }} 
                  />
                ) : (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="p-6 bg-emerald-50 border border-emerald-100 rounded-2xl space-y-4"
                  >
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-8 h-8 bg-emerald-100 text-emerald-600 rounded-lg flex items-center justify-center">
                        <Trophy size={18} />
                      </div>
                      <h4 className="text-sm font-black text-emerald-900 uppercase tracking-widest">¡Excelente! Asiento Correcto</h4>
                    </div>
                    <div className="bg-white/80 p-4 rounded-xl border border-emerald-100">
                      <h5 className="text-[10px] font-black text-emerald-600 uppercase tracking-widest mb-2">Resolución Técnica:</h5>
                      <p className="font-mono text-xs font-bold text-emerald-700 break-words">
                        {currentExercise.solution.calculation}
                      </p>
                    </div>
                    {(currentExercise.solution as any).justification && (
                      <div className="bg-amber-50 p-4 rounded-xl border border-amber-100 italic">
                        <p className="text-[10px] font-bold text-amber-800 leading-tight">
                          <span className="font-black uppercase tracking-widest mr-2">¿Por qué?</span>
                          {(currentExercise.solution as any).justification}
                        </p>
                      </div>
                    )}
                    <div className="pt-4 border-t border-emerald-100">
                       <p className="text-[10px] font-black text-emerald-600 uppercase tracking-[0.2em] mb-4">Registro Contable Final:</p>
                       <div className="space-y-2">
                         {currentExercise.solution.entry.map((line, idx: number) => (
                           <div key={idx} className="flex items-center justify-between p-3 bg-white rounded-xl border border-emerald-50 shadow-sm text-[10px]">
                             <div className="flex items-center gap-3 shrink-0">
                               <span className="font-black text-indigo-600 w-8">{line.code}</span>
                               <span className="font-bold text-slate-700 truncate max-w-[120px] sm:max-w-none">{line.name}</span>
                             </div>
                             <div className="flex gap-4 shrink-0">
                               <div className="w-16 text-right font-mono font-bold text-slate-900">{line.debit > 0 ? `${line.debit} €` : '-'}</div>
                               <div className="w-16 text-right font-mono font-bold text-slate-900">{line.credit > 0 ? `${line.credit} €` : '-'}</div>
                             </div>
                           </div>
                         ))}
                       </div>
                    </div>
                    
                    <div className="mt-6 border-t border-emerald-100 pt-6">
                      <AnalysisAndNormative uaId="ua8" />
                    </div>

                    <button 
                      onClick={handleNext}
                      className="w-full mt-6 py-4 bg-emerald-600 text-white rounded-xl font-black uppercase tracking-widest text-[10px] hover:bg-emerald-700 transition-all flex items-center justify-center gap-2 shadow-lg"
                    >
                      {activeBlock === 8 ? 'Finalizar Práctica' : 'Siguiente Ejercicio'} <ArrowRight size={14} />
                    </button>
                  </motion.div>
                )}
              </div>

              <div className="hidden lg:block space-y-6">
                <div className="bg-slate-900 rounded-3xl p-8 text-white relative overflow-hidden shadow-2xl">
                  <div className="absolute top-0 right-0 w-48 h-48 bg-indigo-600/10 rounded-full blur-3xl -mr-24 -mt-24" />
                  <div className="relative z-10 space-y-6">
                    <div className="flex items-center gap-3">
                      <ShieldCheck className="text-indigo-400" />
                      <h3 className="font-black text-sm uppercase tracking-widest">Consejos del Auditor</h3>
                    </div>
                    <ul className="space-y-4">
                      {[
                        'El IVA Soportado siempre nace en el Debe de la contabilidad.',
                        'El IVA Repercutido siempre nace en el Haber de la contabilidad.',
                        'Los descuentos y transportes afectan a la Base Imponible.',
                        'Los anticipos obligan a devengar el impuesto en el momento del cobro.',
                        'HP deudora por IVA indica un derecho a compensar en próximos meses.'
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
                     En la UA8 estamos aplicando el IGIC de Canarias (7%), pero la mecánica contable es idéntica al IVA peninsular.
                   </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {Object.values(completedBlocks).every(v => v === true) && (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-emerald-600 rounded-2xl p-8 text-center text-white shadow-2xl shadow-emerald-100 border border-white/10"
        >
          <Trophy size={48} className="mx-auto mb-4 text-emerald-200" />
          <h3 className="text-2xl font-black tracking-tight mb-2">¡Especialista Fiscal en UA8!</h3>
          <p className="text-emerald-100 font-medium mb-6">Has resuelto correctamente todos los ejercicios de nivel avanzado sobre IGIC y liquidación.</p>
          <div className="flex justify-center gap-4">
             <button 
               onClick={() => {
                 setActiveBlock(1);
                 setCompletedBlocks({ 1: false, 2: false, 3: false, 4: false, 5: false, 6: false, 7: false, 8: false });
                 setShowSolution(false);
               }}
               className="px-8 py-3 bg-white text-emerald-600 rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-emerald-50 transition-all flex items-center gap-2"
             >
               <RotateCcw size={14} /> Repetir Práctica
             </button>
             <button 
               className="px-8 py-3 bg-emerald-700 text-white rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-emerald-800 transition-all flex items-center gap-2"
             >
               <Brain size={14} /> Ver Cuestionario UA8
             </button>
          </div>
        </motion.div>
      )}
    </div>
  );
}

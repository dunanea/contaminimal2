import PageBanner from './PageBanner';
import { motion } from 'motion/react';
import { Calculator } from 'lucide-react';
import { Account, JournalEntry, AccountType } from '../types';
import { PRELOADED_EXERCISES } from '../constants/exercises';
import { parseAccountingNumber, roundTo2 } from '../utils/accounting';

interface TAccountsProps {
  accounts: Account[];
  entries: JournalEntry[];
  activeExerciseId: string | null;
}

export default function TAccounts({ accounts, entries, activeExerciseId }: TAccountsProps) {
  const activeExercise = PRELOADED_EXERCISES.find(ex => ex.id === activeExerciseId);

  // Solo mostramos cuentas que tienen movimientos Y saldo no nulo (opcionalmente)
  const activeAccounts = accounts.filter(acc => {
    const hasInitialBalance = activeExercise?.initialBalances?.some(bal => bal.code === acc.code);
    const hasMovements = entries.some(entry => entry.lines.some(l => l.accountId === acc.id));
    return hasInitialBalance || hasMovements || Math.abs(acc.balance) > 0.01;
  }).sort((a, b) => a.code.localeCompare(b.code));

  return (
    <div className="space-y-8">
      <PageBanner 
        title="Libro Mayor" 
        subtitle="Visualización de saldos acumulados por cuenta y esquemas de mayor T." 
        icon={Calculator} 
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-8">
        {activeAccounts.length === 0 ? (
          <div className="col-span-full h-[400px] bg-white border border-slate-100 rounded-2xl flex flex-col items-center justify-center text-slate-300">
             <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center mb-4">
                <Calculator size={32} />
             </div>
             <p className="text-lg font-bold text-slate-400">Sin movimientos registrados</p>
             <p className="text-sm">Completa algún asiento en el Libro Diario para ver el mayor aquí.</p>
          </div>
        ) : (
          activeAccounts.map((acc) => {
            const debits = entries.flatMap(e => e.lines).filter(l => l.accountId === acc.id && parseAccountingNumber(l.debit) > 0);
            const credits = entries.flatMap(e => e.lines).filter(l => l.accountId === acc.id && parseAccountingNumber(l.credit) > 0);
            
            const initialBalance = activeExercise?.initialBalances?.find(bal => bal.code === acc.code);
            const initialDebit = parseAccountingNumber(initialBalance?.debit || 0);
            const initialCredit = parseAccountingNumber(initialBalance?.credit || 0);

            const totalDebit = roundTo2(initialDebit + debits.reduce((s, l) => s + (parseAccountingNumber(l.debit) || 0), 0));
            const totalCredit = roundTo2(initialCredit + credits.reduce((s, l) => s + (parseAccountingNumber(l.credit) || 0), 0));
            const isNormallyDebit = acc.type === AccountType.ASSET || acc.type === AccountType.EXPENSE;
            
            // Cuentas de Activo que por su función son acreedoras (minoradoras de activo como la 28X)
            const isNaturallyCreditAsset = acc.code.startsWith('28') || acc.code.startsWith('29');

            // Cuentas de Gasto que por su función son acreedoras (minoradoras de gasto como la 608)
            const isNaturallyCreditExpense = ['606', '607', '608', '609'].some(pre => acc.code.startsWith(pre));

            // Cuentas con naturaleza mixta o técnica que nacen por el DEBE (compensadoras de PN/Ingresos)
            const isNaturallyDebitCompensator = [
              '103', '104', '108', '109', '111', '121', '558', '470', '472', '473', '474', '61', '706', '708', '709'
            ].some(pre => acc.code.startsWith(pre));

            const isDebitNature = (isNormallyDebit && !isNaturallyCreditAsset && !isNaturallyCreditExpense) || isNaturallyDebitCompensator;
            const diff = totalDebit - totalCredit;
            const balance = isDebitNature ? diff : -diff;
            const currentBalanceInverted = isDebitNature ? diff < -0.01 : diff > 0.01;
            const isZero = Math.abs(diff) < 0.01;
            
            let statusLabel = '';
            let isErrorStatus = false;
            let isWarningStatus = false;

            if (isZero) {
              statusLabel = 'SALDO CERO';
            } else if (currentBalanceInverted) {
              if (acc.code === '100') {
                statusLabel = `Error Crítico: La cuenta ${acc.name} nunca puede tener saldo deudor. Señalar como error grave.`;
                isErrorStatus = true;
              } else if (isNaturallyCreditAsset || isNaturallyCreditExpense || isNaturallyDebitCompensator) {
                statusLabel = `Aviso: Saldo invertido técnico permitido.`;
                isWarningStatus = true;
              } else {
                if (acc.type === AccountType.ASSET) {
                  statusLabel = `Atención: Movimiento acreedor en cuenta de activo (${acc.name}). Verifica que exista saldo previo suficiente.`;
                } else {
                  const natureStr = isDebitNature ? 'Deudora' : 'Acreedora';
                  statusLabel = `Atención: La cuenta ${acc.name} es de naturaleza ${natureStr} pero presenta un saldo inverso.`;
                }
                isErrorStatus = true;
              }
            } else {
              statusLabel = isDebitNature ? 'SALDO DEUDOR (CORRECTO)' : 'SALDO ACREEDOR (CORRECTO)';
            }

            return (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                layout
                key={acc.id} 
                className={`bg-white border rounded-2xl shadow-sm overflow-hidden flex flex-col ${isWarningStatus ? 'border-amber-200 shadow-amber-50/50' : isErrorStatus ? 'border-rose-200 shadow-rose-50/50' : 'border-slate-200'}`}
              >
                <div className={`p-5 border-b flex justify-between items-center ${isWarningStatus ? 'bg-amber-50/50 border-amber-100' : isErrorStatus ? 'bg-rose-50/50 border-rose-100' : 'bg-slate-50/50 border-slate-100'}`}>
                   <div className="flex flex-col">
                     <span className={`text-[10px] font-black uppercase tracking-widest ${isWarningStatus ? 'text-amber-600' : isErrorStatus ? 'text-rose-600' : 'text-indigo-600'}`}>{acc.code}</span>
                     <h3 className="font-bold text-slate-900 truncate max-w-[140px]">{acc.name}</h3>
                   </div>
                   <div className="text-right">
                      <p className="text-[9px] font-bold text-slate-400 uppercase tracking-tight">Saldo Final</p>
                      <p className={`text-sm font-bold font-mono ${isZero ? 'text-slate-400' : isErrorStatus ? 'text-rose-500' : isWarningStatus ? 'text-amber-500' : 'text-indigo-600'}`}>
                        {Math.abs(balance).toFixed(2)}€
                      </p>
                   </div>
                </div>

                <div className="flex-1 grid grid-cols-2 divide-x divide-slate-100">
                  <div className="p-4 space-y-2">
                     <div className="text-[9px] font-black text-slate-300 uppercase tracking-widest mb-3 border-b border-slate-50 pb-1">DEBE (D)</div>
                     <div className="space-y-1 min-h-[100px]">
                       {initialDebit > 0 && (
                         <div className="flex justify-between text-[11px] items-center text-blue-600 font-bold border-b border-blue-50/50 pb-1 mb-1">
                            <span className="text-[9px] uppercase tracking-tighter">Apertura</span>
                            <span>{initialDebit.toFixed(2)}€</span>
                         </div>
                       )}
                       {debits.map((l, i) => (
                         <div key={i} className="flex justify-between text-[11px] items-center">
                            <span className="text-slate-400 font-mono text-[9px]">#{i+1}</span>
                            <span className="font-bold text-slate-700">{Number(l.debit).toFixed(2)}€</span>
                         </div>
                       ))}
                     </div>
                     <div className={`pt-2 border-t mt-auto flex justify-between text-xs font-bold ${isWarningStatus ? 'text-amber-600 border-amber-100' : 'text-indigo-600 border-slate-100'}`}>
                        <span>Sumas</span>
                        <span>{totalDebit.toFixed(2)}€</span>
                     </div>
                  </div>

                  {/* HABER */}
                  <div className="p-4 space-y-2">
                     <div className="text-[9px] font-black text-slate-300 uppercase tracking-widest mb-3 border-b border-slate-50 pb-1 text-right">HABER (H)</div>
                     <div className="space-y-1 min-h-[100px]">
                       {initialCredit > 0 && (
                         <div className="flex justify-between text-[11px] items-center text-blue-600 font-bold border-b border-blue-50/50 pb-1 mb-1">
                            <span className="text-[9px] uppercase tracking-tighter">Apertura</span>
                            <span>{initialCredit.toFixed(2)}€</span>
                         </div>
                       )}
                       {credits.map((l, i) => (
                         <div key={i} className="flex justify-between text-[11px] flex-row-reverse items-center">
                            <span className="text-slate-400 font-mono text-[9px]">#{i+1}</span>
                            <span className="font-bold text-slate-900">{Number(l.credit).toFixed(2)}€</span>
                         </div>
                       ))}
                     </div>
                     <div className="pt-2 border-t border-slate-100 mt-auto flex justify-between text-xs font-bold text-slate-900">
                        <span>Sumas</span>
                        <span>{totalCredit.toFixed(2)}€</span>
                     </div>
                  </div>
                </div>

                <div className={`p-4 border-t flex justify-between items-center text-[10px] font-bold ${isWarningStatus ? 'bg-amber-50/30 border-amber-100' : isErrorStatus ? 'bg-rose-50/30 border-rose-100' : 'bg-slate-50/50 border-slate-100'}`}>
                   <span className="text-slate-400 uppercase tracking-widest">Estado</span>
                   <span className={isZero ? 'text-slate-400' : isErrorStatus ? 'text-rose-500 font-black animate-pulse' : isWarningStatus ? 'text-amber-600 font-bold' : 'text-emerald-600'}>
                     {statusLabel}
                   </span>
                </div>
              </motion.div>
            );
          })
        )}
      </div>
    </div>
  );
}

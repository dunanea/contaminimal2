import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Calculator, 
  Scale, 
  X, 
  ArrowUpRight, 
  ArrowDownRight, 
  CircleDashed,
  Lightbulb
} from 'lucide-react';
import { AccountType, Account } from '../types';
import { PGC_ACCOUNTS } from '../constants/pgc';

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

interface ReviewExerciseVisualizerProps {
  entries: PracticeEntry[];
  onClose: () => void;
  accounts?: Account[];
  initialBalances?: { code: string; debit: number; credit: number }[];
  hideBalance?: boolean;
}

export default function ReviewExerciseVisualizer({ entries, onClose, accounts = PGC_ACCOUNTS, initialBalances, hideBalance }: ReviewExerciseVisualizerProps) {
  const [view, setView] = useState<'ledger' | 'balance' | 'interpretation'>('ledger');

  const getAccountData = (code: string) => accounts.find(a => a.code === code);

  const classifyCode = (code: string, type?: AccountType): 'ACTIVO' | 'PASIVO' | 'EQUITY' | 'GESTION' | null => {
    // EXCLUSIÓN CRÍTICA: Grupos 6, 7 (Gestión) y 8, 9 (PN transitorias) no van al Balance
    if (code.startsWith('6') || code.startsWith('7') || code.startsWith('8') || code.startsWith('9')) {
      return null;
    }

    // PATRIMONIO NETO (PN)
    if (code === '100' || code.startsWith('10') || code.startsWith('11') || code.startsWith('12') || code.startsWith('13')) {
      return 'EQUITY';
    }

    // PASIVO
    if (code.startsWith('14') || code.startsWith('15') || code.startsWith('16') || code.startsWith('17') || code.startsWith('18') || code.startsWith('19') ||
        code.startsWith('40') || code.startsWith('41') || code.startsWith('475') || code.startsWith('476') || code.startsWith('477') || code.startsWith('479') || code.startsWith('485') ||
        code.startsWith('50') || code.startsWith('51') || code.startsWith('52') || code.startsWith('55') || code.startsWith('56')) {
      return 'PASIVO';
    }

    // ACTIVO
    if (code.startsWith('2') || code.startsWith('3') || 
        code.startsWith('43') || code.startsWith('44') || code.startsWith('470') || code.startsWith('471') || code.startsWith('472') || code.startsWith('473') || code.startsWith('474') || code.startsWith('480') ||
        code.startsWith('53') || code.startsWith('54') || code.startsWith('57') || code.startsWith('58')) {
      return 'ACTIVO';
    }

    // Fallback por tipo
    if (type === AccountType.EQUITY) return 'EQUITY';
    if (type === AccountType.LIABILITY) return 'PASIVO';
    if (type === AccountType.ASSET) return 'ACTIVO';
    
    return 'ACTIVO';
  };

  const computeBalances = () => {
    const accBalances: Record<string, { debit: number[]; credit: number[]; totalDebit: number; totalCredit: number }> = {};
    
    // Add initial balances first
    if (initialBalances) {
      initialBalances.forEach(bal => {
        if (!bal.code) return;
        if (!accBalances[bal.code]) {
          accBalances[bal.code] = { debit: [], credit: [], totalDebit: 0, totalCredit: 0 };
        }
        if (bal.debit > 0) {
          accBalances[bal.code].debit.push(bal.debit);
          accBalances[bal.code].totalDebit += bal.debit;
        }
        if (bal.credit > 0) {
          accBalances[bal.code].credit.push(bal.credit);
          accBalances[bal.code].totalCredit += bal.credit;
        }
      });

      // AUTOMATIC OPENING BALANCE: Ensure initial state is balanced
      // Pedagógicamente, si el profesor olvida el Capital, lo balanceamos contra la 100
      let assetsI = 0;
      let passivesI = 0;
      Object.entries(accBalances).forEach(([code, data]) => {
        const acc = getAccountData(code);
        const type = classifyCode(code, acc?.type);
        const bal = data.totalDebit - data.totalCredit;
        if (type === 'ACTIVO') assetsI += bal;
        else if (type === 'PASIVO' || type === 'EQUITY') passivesI += -bal;
      });

      const openingDiff = assetsI - passivesI;
      if (Math.abs(openingDiff) > 0.01) {
        // If positive, we need more Equity (Credit) -> Account 100
        // If negative, we have "Losses" or excessive debt (Debit) -> Account 121
        const targetCode = openingDiff > 0 ? '100' : '121';
        
        if (!accBalances[targetCode]) {
          accBalances[targetCode] = { debit: [], credit: [], totalDebit: 0, totalCredit: 0 };
        }
        
        if (openingDiff > 0) {
          accBalances[targetCode].credit.push(openingDiff);
          accBalances[targetCode].totalCredit += openingDiff;
        } else {
          accBalances[targetCode].debit.push(Math.abs(openingDiff));
          accBalances[targetCode].totalDebit += Math.abs(openingDiff);
        }
      }
    }

    entries.forEach(entry => {
      entry.lines.forEach(line => {
        if (!line.accountCode) return;
        if (!accBalances[line.accountCode]) {
          accBalances[line.accountCode] = { debit: [], credit: [], totalDebit: 0, totalCredit: 0 };
        }
        if (line.debit > 0) {
          accBalances[line.accountCode].debit.push(line.debit);
          accBalances[line.accountCode].totalDebit += line.debit;
        }
        if (line.credit > 0) {
          accBalances[line.accountCode].credit.push(line.credit);
          accBalances[line.accountCode].totalCredit += line.credit;
        }
      });
    });

    return accBalances;
  };

  const balances = computeBalances();
  const activeAccountCodes = Object.keys(balances);

  const totals = activeAccountCodes.reduce((acc, code) => {
    const data = balances[code];
    const bal = data.totalCredit - data.totalDebit;
    
    if (code.startsWith('7')) acc.revPyG += bal;
    else if (code.startsWith('6')) acc.expPyG += -bal;
    else if (code.startsWith('9')) acc.revPN += bal;
    else if (code.startsWith('8')) acc.expPN += -bal;
    
    return acc;
  }, { revPyG: 0, expPyG: 0, revPN: 0, expPN: 0 });

  const resultPyG = totals.revPyG - totals.expPyG;
  const resultPN = totals.revPN - totals.expPN;
  const resultValue = resultPyG + resultPN;

  const assets = activeAccountCodes.filter(code => classifyCode(code, getAccountData(code)?.type) === 'ACTIVO')
    .map(code => ({
      ...getAccountData(code)!,
      balance: balances[code].totalDebit - balances[code].totalCredit
    })).filter(a => Math.abs(a.balance) > 0.01);

  const liabilities = activeAccountCodes.filter(code => classifyCode(code, getAccountData(code)?.type) === 'PASIVO')
    .map(code => ({
      ...getAccountData(code)!,
      balance: balances[code].totalCredit - balances[code].totalDebit
    })).filter(a => Math.abs(a.balance) > 0.01);

  const equityBase = activeAccountCodes.filter(code => classifyCode(code, getAccountData(code)?.type) === 'EQUITY')
    .map(code => ({
      ...getAccountData(code)!,
      balance: balances[code].totalCredit - balances[code].totalDebit
    })).filter(a => (Math.abs(a.balance) > 0.01 || a.code === '129' || a.code === '100'));

  const societaryReceivables = activeAccountCodes.filter(code => ['1030', '1034', '558', '5580'].includes(code))
    .map(code => ({
      ...getAccountData(code)!,
      balance: balances[code].totalDebit - balances[code].totalCredit
    })).filter(a => Math.abs(a.balance) > 0.01);

  const totalAssets = assets.reduce((s, a) => s + a.balance, 0);
  const totalLiabilities = liabilities.reduce((s, a) => s + a.balance, 0);
  const totalEquityBase = equityBase.reduce((s, a) => s + a.balance, 0);
  const totalEquity = totalEquityBase + resultValue;

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-indigo-950/40 backdrop-blur-md z-50 flex items-center justify-center p-4 md:p-8"
    >
      <motion.div 
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        className="bg-slate-50 w-full max-w-6xl max-h-[90vh] rounded-2xl overflow-hidden flex flex-col shadow-2xl border border-white/20"
      >
        <div className="bg-white px-8 py-6 border-b border-slate-200 flex items-center justify-between shrink-0">
          <div>
            <h2 className="text-xl font-black text-slate-800 tracking-tight flex items-center gap-2">
               {view === 'ledger' ? <Calculator size={24} className="text-indigo-600" /> : <Scale size={24} className="text-emerald-600" />}
               {view === 'ledger' ? 'Visualización: Libro Mayor' : view === 'balance' ? 'Visualización: Balance de Situación' : 'Valoración Global'}
            </h2>
            <p className="text-xs font-bold text-slate-400 mt-0.5 uppercase tracking-widest">Estado Financiero en Tiempo Real</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="bg-slate-100 p-1 rounded-xl flex gap-1">
              <button 
                onClick={() => setView('ledger')}
                className={`px-4 py-1.5 rounded-lg text-xs font-black uppercase tracking-widest transition-all ${view === 'ledger' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}
              >
                Libro Mayor
              </button>
              {!hideBalance && (
                <button 
                  onClick={() => setView('balance')}
                  className={`px-4 py-1.5 rounded-lg text-xs font-black uppercase tracking-widest transition-all ${view === 'balance' ? 'bg-white text-emerald-600 shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}
                >
                  Balance
                </button>
              )}
              <button 
                onClick={() => setView('interpretation')}
                className={`px-4 py-1.5 rounded-lg text-xs font-black uppercase tracking-widest transition-all gap-1.5 flex items-center ${view === 'interpretation' ? 'bg-amber-100 text-amber-700 shadow-sm border border-amber-200' : 'text-slate-400 hover:text-slate-600'}`}
              >
                <Lightbulb size={12} /> Valoración
              </button>
            </div>
            <button 
              onClick={onClose}
              className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 hover:bg-rose-50 hover:text-rose-500 transition-all"
            >
              <X size={20} />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-8 custom-scrollbar">
          {view === 'ledger' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {activeAccountCodes.map(code => {
                const acc = getAccountData(code);
                const data = balances[code];
                const diff = data.totalDebit - data.totalCredit;
                const isDebitNature = acc?.type === AccountType.ASSET || acc?.type === AccountType.EXPENSE;
                const balanceStr = Math.abs(isDebitNature ? diff : -diff).toFixed(2);
                
                return (
                  <div key={code} className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm flex flex-col h-fit">
                    <div className="p-3 bg-slate-50 border-b border-slate-100 flex justify-between items-center">
                      <div>
                        <p className="text-[9px] font-black text-indigo-600 uppercase tracking-widest leading-none mb-1">({code}) {acc?.name}</p>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 divide-x divide-slate-100 flex-1">
                      <div className="p-3">
                        <p className="text-[8px] font-black text-slate-300 uppercase tracking-[0.2em] mb-2">Debe</p>
                        <div className="space-y-0.5 min-h-[60px]">
                          {data.debit.map((val, i) => (
                            <div key={i} className="flex justify-between text-[10px] font-mono text-slate-600">
                              <span className="font-bold">{val.toFixed(2)}€</span>
                            </div>
                          ))}
                        </div>
                        <div className="mt-2 pt-1 border-t border-slate-100 flex justify-between text-[10px] font-black text-indigo-600">
                          <span>{data.totalDebit.toFixed(2)}€</span>
                        </div>
                      </div>
                      <div className="p-3 text-right">
                        <p className="text-[8px] font-black text-slate-300 uppercase tracking-[0.2em] mb-2">Haber</p>
                        <div className="space-y-0.5 min-h-[60px]">
                          {data.credit.map((val, i) => (
                            <div key={i} className="flex justify-end text-[10px] font-mono text-slate-600">
                              <span className="font-bold">{val.toFixed(2)}€</span>
                            </div>
                          ))}
                        </div>
                        <div className="mt-2 pt-1 border-t border-slate-100 flex justify-between text-[10px] font-black text-slate-900">
                          <span>{data.totalCredit.toFixed(2)}€</span>
                        </div>
                      </div>
                    </div>
                    <div className="px-3 py-2 bg-slate-50 border-t border-slate-100 flex justify-between items-center">
                       <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">{diff >= 0 ? 'Saldo Deudor' : 'Saldo Acreedor'}</span>
                       <span className="text-[11px] font-black text-indigo-600">{balanceStr}€</span>
                    </div>
                    <AccountNatureWarning code={code} accounts={accounts} totalDebit={data.totalDebit} totalCredit={data.totalCredit} />
                  </div>
                );
              })}
            </div>
          ) : view === 'balance' ? (
            <div className="space-y-6 max-w-4xl mx-auto">
              <div className="grid grid-cols-3 gap-4">
                <SummaryMiniCard title="Total Activo" amount={totalAssets} icon={ArrowUpRight} color="text-indigo-600" bgColor="bg-indigo-50" />
                <SummaryMiniCard title="Total Pasivo" amount={totalLiabilities} icon={ArrowDownRight} color="text-slate-400" bgColor="bg-slate-50" />
                <SummaryMiniCard title="Patrimonio Neto" amount={totalEquity} icon={CircleDashed} color="text-emerald-600" bgColor="bg-emerald-50" />
              </div>

              <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
                <div className="grid grid-cols-2 divide-x divide-slate-100">
                  <div className="p-4 space-y-4">
                    <div>
                      <h4 className="text-xs font-black text-slate-400 uppercase tracking-[0.2em] mb-3">Activo</h4>
                      <div className="space-y-2">
                        {assets.map(acc => (
                           <div key={acc.id || acc.code} className="flex justify-between items-center text-xs">
                             <span className="text-slate-600">({acc.code}) {acc.name}</span>
                             <span className="font-mono font-bold">{acc.balance.toFixed(2)}€</span>
                           </div>
                        ))}
                      </div>
                    </div>
                    <div className="pt-4 border-t border-slate-100 flex justify-between items-center">
                        <span className="text-xs font-black text-indigo-600 uppercase">Total Activo</span>
                        <span className="text-sm font-black text-indigo-600">{totalAssets.toFixed(2)}€</span>
                    </div>
                  </div>

                  <div className="divide-y divide-slate-100">
                    {societaryReceivables.length > 0 && (
                      <div className="p-4 bg-amber-50/30">
                        <h4 className="text-[10px] font-black text-amber-600 uppercase tracking-[0.2em] mb-3">Créditos vs Socios</h4>
                        <div className="space-y-2">
                          {societaryReceivables.map(acc => (
                             <div key={acc.id || acc.code} className="flex justify-between items-center text-xs">
                               <span className="text-amber-800">({acc.code}) {acc.name}</span>
                               <span className="font-mono font-bold text-amber-700">{acc.balance.toFixed(2)}€</span>
                             </div>
                          ))}
                        </div>
                        <p className="text-[9px] text-amber-500 mt-2 italic">* Representan capital comprometido pendiente de cobro.</p>
                      </div>
                    )}
                    <div className="p-4">
                      <h4 className="text-xs font-black text-slate-400 uppercase tracking-[0.2em] mb-3">Pasivo</h4>
                      <div className="space-y-2">
                        {liabilities.map(acc => (
                           <div key={acc.id || acc.code} className="flex justify-between items-center text-xs">
                             <span className="text-slate-600">({acc.code}) {acc.name}</span>
                             <span className="font-mono font-bold">{acc.balance.toFixed(2)}€</span>
                           </div>
                        ))}
                      </div>
                    </div>
                    <div className="p-4">
                      <h4 className="text-xs font-black text-slate-400 uppercase tracking-[0.2em] mb-3">Patrimonio Neto</h4>
                      <div className="space-y-2">
                        {equityBase.map(acc => (
                           <div key={acc.id || acc.code} className="flex justify-between items-center text-xs">
                             <span className="text-slate-600">({acc.code}) {acc.name}</span>
                             <span className="font-mono font-bold">{acc.balance.toFixed(2)}€</span>
                           </div>
                        ))}
                        <div className="flex justify-between items-center text-xs pt-1 border-t border-slate-50 italic">
                           <span className="text-slate-600">(129) Resultado</span>
                           <span className={`font-mono font-bold ${resultValue >= 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
                             {resultValue.toFixed(2)}€
                           </span>
                        </div>
                      </div>
                    </div>
                    <div className="p-4 bg-slate-50 flex justify-between items-center">
                        <span className="text-xs font-black text-emerald-600 uppercase">Total Pasivo + PN</span>
                        <span className="text-sm font-black text-emerald-600">{(totalLiabilities + totalEquity).toFixed(2)}€</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="max-w-4xl mx-auto space-y-8">
               <div className="grid md:grid-cols-2 gap-6">
                 <InterpretationCard 
                   title="Solvencia"
                   status={(totalAssets >= 0.01 && totalLiabilities >= 0.01) ? (totalAssets >= totalLiabilities ? 'positive' : 'negative') : 'neutral'}
                   message={
                     (totalAssets >= 0.01 && totalLiabilities >= 0.01)
                      ? (totalAssets >= totalLiabilities 
                          ? "La empresa es solvente. Los activos cubren las deudas."
                          : "Situación de riesgo: Las deudas superan a los activos.")
                      : (totalAssets >= 0.01 && totalLiabilities < 0.01)
                        ? "Solvencia máxima: La empresa no presenta deudas en este ejercicio."
                        : (totalAssets < 0.01 && totalLiabilities >= 0.01)
                          ? "Fase de inversión: Deudas contraídas pendientes de aplicación en activos."
                          : "Pendiente de completar el ciclo de activos y pasivos para evaluación."
                   }
                   detail={totalAssets >= 0.01 || totalLiabilities >= 0.01 ? `Activos: ${totalAssets.toFixed(2)}€ | Deudas: ${totalLiabilities.toFixed(2)}€` : "Añade movimientos al diario para ver el impacto financiero."}
                 />

                 <InterpretationCard 
                    title="Patrimonio Neto"
                    status={Math.abs(totalEquity) < 0.01 ? 'neutral' : totalEquity > 0 ? 'positive' : 'negative'}
                    message={
                      Math.abs(totalEquity) < 0.01
                        ? "Esperando aportación inicial o generación de resultados."
                        : totalEquity > 0 
                          ? `Riqueza neta positiva de ${totalEquity.toFixed(2)}€.`
                          : "Patrimonio neto negativo. Desequilibrio patrimonial."
                    }
                    detail="El Patrimonio Neto representa los recursos propios reales de la empresa."
                 />
               </div>
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}

function AccountNatureWarning({ code, accounts, totalDebit, totalCredit }: { code: string, accounts: Account[], totalDebit: number, totalCredit: number }) {
  const acc = accounts.find(a => a.code === code);
  if (!acc) return null;

  const diff = totalDebit - totalCredit;
  const isDebitBalance = diff > 0.001;
  const isCreditBalance = diff < -0.001;
  const isZero = Math.abs(diff) <= 0.001;

  if (isZero) return null;

  const isActivo = code.startsWith('2') || code.startsWith('3') || code.startsWith('43') || code.startsWith('44') || code.startsWith('57');
  const isPasivoPN = code.startsWith('1') || code.startsWith('40') || code.startsWith('41') || code.startsWith('47') || code.startsWith('52');
  const isGasto = code.startsWith('6');
  const isIngreso = code.startsWith('7');

  const isCorrectionExpense = ['606', '607', '608', '609'].some(pre => code.startsWith(pre));
  const isCorrectionRevenue = ['706', '708', '709'].some(pre => code.startsWith(pre));

  // Cuentas de PN o Pasivo que por su función son deudoras (compensadoras)
  const isNaturallyDebitInPasivoPN = [
    '1030', '1034', '104', '108', '109', '111', '121', '558', '5580', '5585', '470', '472', '473', '474', '4740', '4745'
  ].some(pre => code.startsWith(pre));

  // Cuentas de Activo que por su función son acreedoras (minoradoras de activo como la 28X o 29X)
  const isNaturallyCreditInAsset = [
    '28', '29'
  ].some(pre => code.startsWith(pre));

  const nature = (isActivo && !isNaturallyCreditInAsset) || (isGasto && !isCorrectionExpense) || isNaturallyDebitInPasivoPN || isCorrectionRevenue 
    ? 'Deudora' 
    : (isPasivoPN || (isIngreso && !isCorrectionRevenue) || isNaturallyCreditInAsset || isCorrectionExpense) 
      ? 'Acreedora' 
      : null;
  const isVariacion = ['610', '611', '612'].includes(code);
  
  if (!nature || isVariacion) return null;

  const isInverted = (nature === 'Deudora' && isCreditBalance) || (nature === 'Acreedora' && isDebitBalance);
  if (!isInverted) return null;

  if (isNaturallyCreditInAsset && isDebitBalance) {
    return (
      <div className="px-3 py-1.5 bg-amber-50 border-t border-amber-100 flex items-center gap-2">
        <Lightbulb size={10} className="text-amber-500 shrink-0" />
        <p className="text-[7px] font-bold text-amber-700 uppercase leading-none">
          Aviso: Saldo deudor en {acc.name} permitido si hay operación de baja/venta en curso.
        </p>
      </div>
    );
  }

  if (code === '100' && isDebitBalance) {
    return (
      <div className="px-3 py-1.5 bg-rose-50 border-t border-rose-100 flex items-center gap-2">
        <div className="w-1 h-1 bg-rose-500 rounded-full animate-ping" />
        <p className="text-[7px] font-black text-rose-600 uppercase leading-tight">
          Atención: La cuenta Capital Social es de naturaleza Acreedora pero presenta un saldo inverso.
        </p>
      </div>
    );
  }

  return (
    <div className="px-3 py-1.5 bg-amber-50 border-t border-amber-100 flex items-center gap-2">
      <Lightbulb size={10} className="text-amber-500 shrink-0" />
      <p className="text-[7px] font-bold text-amber-700 uppercase leading-none">
        Atención: La cuenta {acc.name} es de naturaleza {nature} pero presenta un saldo inverso.
      </p>
    </div>
  );
}

function InterpretationCard({ title, message, detail, status }: { title: string, message: string, detail: string, status: 'positive' | 'negative' | 'neutral' }) {
  const getColors = () => {
    if (status === 'positive') return 'bg-emerald-50 border-emerald-100 text-emerald-800';
    if (status === 'negative') return 'bg-rose-50 border-rose-100 text-rose-800';
    return 'bg-slate-50 border-slate-100 text-slate-800';
  };

  return (
    <div className={`p-5 rounded-2xl border ${getColors()} shadow-sm`}>
      <h5 className="text-[10px] font-black uppercase tracking-widest mb-2 opacity-60">{title}</h5>
      <p className="text-sm font-bold leading-tight mb-3 italic">"{message}"</p>
      <p className="text-[10px] font-medium opacity-80">{detail}</p>
    </div>
  );
}

function SummaryMiniCard({ title, amount, icon: Icon, color, bgColor }: any) {
  return (
    <div className="bg-white border border-slate-200 p-4 rounded-2xl shadow-sm space-y-2">
      <div className={`w-8 h-8 ${bgColor} rounded-xl flex items-center justify-center ${color}`}>
        <Icon size={18} />
      </div>
      <div>
        <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">{title}</p>
        <p className="text-sm font-black text-slate-900 font-mono">{amount.toLocaleString()}€</p>
      </div>
    </div>
  );
}

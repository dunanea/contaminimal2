import PageBanner from './PageBanner';
import { motion } from 'motion/react';
import { Scale, ArrowUpRight, ArrowDownRight, CircleDashed, AlertCircle, CheckCircle2 } from 'lucide-react';
import { Account, AccountType } from '../types';

import { roundTo2 } from '../utils/accounting';

interface FinancialStatementsProps {
  accounts: Account[];
}

export default function FinancialStatements({ accounts }: FinancialStatementsProps) {
  // 1. Cálculo del Resultado del Ejercicio (Ingresos - Gastos)
  // - Ingresos PyG (7): balance = Haber - Debe (positivo = ingreso)
  // - Gastos PyG (6): balance = Debe - Haber (positivo = gasto)
  const totalRevenuesPyG = roundTo2(accounts
    .filter(a => a.code.startsWith('7'))
    .reduce((s, a) => s + a.balance, 0));
    
  const totalExpensesPyG = roundTo2(accounts
    .filter(a => a.code.startsWith('6'))
    .reduce((s, a) => s + a.balance, 0));
    
  const resultPyG = roundTo2(totalRevenuesPyG - totalExpensesPyG);

  // 2. Ingresos y Gastos Reconocidos en PN (Grupos 8 y 9)
  // - Ingresos PN (9): balance = Haber - Debe
  // - Gastos PN (8): balance = Debe - Haber
  const revPN = roundTo2(accounts
    .filter(a => a.code.startsWith('9'))
    .reduce((s, a) => s + a.balance, 0));

  const expPN = roundTo2(accounts
    .filter(a => a.code.startsWith('8'))
    .reduce((s, a) => s + a.balance, 0));

  const resultPN = roundTo2(revPN - expPN);

  // El Resultado Total del Periodo (Variación Neta PN) es la suma de ambos
  const periodResult = roundTo2(resultPyG + resultPN);

  // 2. Clasificación Estricta según PGC
  const classify = (acc: Account) => {
    const code = acc.code;

    // EXCLUSIÓN CRÍTICA: Cuentas de gestión y de patrimonio neto transitorias
    // No deben aparecer como Activo ni Pasivo en el Balance de Situación
    if (code.startsWith('6') || code.startsWith('7') || code.startsWith('8') || code.startsWith('9')) {
      return null;
    }
    
    // PATRIMONIO NETO (PN) - Grupo 1 (Aportaciones y Reservas)
    if (code.startsWith('10') || code.startsWith('11') || code.startsWith('12') || code.startsWith('13')) {
      // Excepciones: 14 a 18 son Pasivo No Corriente (Provisiones y Deudas LP)
      if (code.startsWith('14') || code.startsWith('15') || code.startsWith('16') || code.startsWith('17') || code.startsWith('18')) {
        return 'PASIVO';
      }
      return 'EQUITY';
    }

    // PASIVO - Deudas, Proveedores, Acreedores, Periodificación Pasiva
    if (code.startsWith('14') || code.startsWith('15') || code.startsWith('16') || code.startsWith('17') || code.startsWith('18') ||
        code.startsWith('19') || code.startsWith('40') || code.startsWith('41') || code.startsWith('438') ||
        code.startsWith('475') || code.startsWith('476') || code.startsWith('477') || code.startsWith('478') || code.startsWith('479') ||
        code.startsWith('485') || code.startsWith('50') || code.startsWith('51') || code.startsWith('52') || code.startsWith('55') || code.startsWith('56')) {
      
      // Excepciones (Activo)
      if (code.startsWith('470') || code.startsWith('471') || code.startsWith('472') || code.startsWith('473') || code.startsWith('474')) return 'ACTIVO';
      if (code.startsWith('558')) return 'ACTIVO';
      
      return 'PASIVO';
    }

    // ACTIVO - Inmovilizado, Existencias, Clientes, Tesorería, Periodificación
    if (code.startsWith('2') || code.startsWith('3') || 
        code.startsWith('43') || code.startsWith('44') || code.startsWith('460') || code.startsWith('470') || code.startsWith('471') || 
        code.startsWith('472') || code.startsWith('473') || code.startsWith('474') || code.startsWith('480') ||
        code.startsWith('53') || code.startsWith('54') || code.startsWith('558') || code.startsWith('57') || code.startsWith('58')) {
      
      // Excepciones (Pasivo)
      if (code.startsWith('438')) return 'PASIVO';
      return 'ACTIVO';
    }

    // Fallback por tipo de cuenta (Solo si no es de los grupos excluidos)
    if (acc.type === AccountType.EQUITY) return 'EQUITY';
    if (acc.type === AccountType.LIABILITY) return 'PASIVO';
    if (acc.type === AccountType.ASSET) return 'ACTIVO';
    
    return null;
  };

  const assetAccounts = accounts.filter(a => classify(a) === 'ACTIVO' && Math.abs(a.balance) > 0.01);
  const liabilityAccounts = accounts.filter(a => classify(a) === 'PASIVO' && Math.abs(a.balance) > 0.01);
  const baseEquityAccounts = accounts.filter(a => classify(a) === 'EQUITY' && a.code !== '129' && Math.abs(a.balance) > 0.01);

  // 3. Totales y Ecuación Fundamental
  const totalAssets = roundTo2(assetAccounts.reduce((s, a) => s + a.balance, 0));
  const totalLiabilities = roundTo2(liabilityAccounts.reduce((s, a) => s + a.balance, 0));
  
  // Patrimonio Neto Inicial (Acumulado de grupos 10, 11, 12, 13)
  const initialEquity = roundTo2(baseEquityAccounts.reduce((s, a) => s + a.balance, 0));
  
  // Resultado Final (Acumulado 129 + Resultado del Periodo PyG + Variación PN por grupos 8/9)
  const resultAccount = accounts.find(a => a.code === '129');
  const finalResultApplied = roundTo2((resultAccount?.balance || 0) + periodResult);
  
  const totalEquity = roundTo2(initialEquity + finalResultApplied);
  const totalRightSide = roundTo2(totalEquity + totalLiabilities);
  
  // 4. Auditoría de Naturaleza de Cuentas (Reglas AGENTS.md)
  const auditErrors: string[] = [];
  accounts.forEach(acc => {
    const code = acc.code;
    const balance = acc.balance;
    const isCorrectionExpense = ['606', '607', '608', '609'].some(pre => code.startsWith(pre));
    const isCorrectionRevenue = ['706', '708', '709'].some(pre => code.startsWith(pre));

    // Deben tener saldo deudor: 2, 3, 43, 44, 57, 6, 8 (excepto correcciones de gasto)
    const isDeudora = (code.startsWith('2') || code.startsWith('3') || code.startsWith('43') || code.startsWith('44') || code.startsWith('57') || code.startsWith('6') || code.startsWith('8') || isCorrectionRevenue) && !isCorrectionExpense;
    // Deben tener saldo acreedor: 1, 40, 41, 47, 52, 7, 9 (excepto correcciones de ingreso)
    const isAcreedora = (code.startsWith('1') || code.startsWith('40') || code.startsWith('41') || code.startsWith('47') || code.startsWith('52') || code.startsWith('7') || code.startsWith('9') || isCorrectionExpense) && !isCorrectionRevenue;

    const isCompensadora = code.startsWith('28') || code.startsWith('29') || code.startsWith('121') || code.startsWith('61') || ['470', '472', '473', '474'].includes(code);

    if (isDeudora && !isCompensadora && balance < -0.1) {
      auditErrors.push(`Atención: La cuenta ${acc.name} (${acc.code}) es de naturaleza Deudora pero presenta un saldo inverso.`);
    }
    if (isAcreedora && !isCompensadora && balance < -0.1) {
      // Para cuentas de pasivo/ingreso, el balance llega como (Haber - Debe). 
      // Si es < 0, significa que Debe > Haber (Saldo Inverso/Deudor).
      auditErrors.push(`Atención: La cuenta ${acc.name} (${acc.code}) es de naturaleza Acreedora pero presenta un saldo inverso.`);
    }
    
    // Error Grave: Capital Social (100) nunca deudor (balance < 0)
    if (code === '100' && balance < -0.1) {
      auditErrors.push(`ERROR CRÍTICO: La cuenta de Capital Social nunca puede tener saldo deudor.`);
    }
  });

  const isBalanced = Math.abs(totalAssets - totalRightSide) < 0.1;
  const imbalance = Math.abs(totalAssets - totalRightSide);

  return (
    <div className="space-y-10">
      <PageBanner 
        title="Balance de Situación" 
        subtitle="Visualización jerárquica de la estructura financiera. Ecuación: Activo = Pasivo + PN (PN = Capital Inicial + Resultado)." 
        icon={Scale} 
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* LADO IZQUIERDO: ACTIVO */}
        <div className="space-y-6">
          <div className="flex items-center justify-between border-b-4 border-slate-900 pb-2 mb-4">
            <h2 className="text-sm font-black text-slate-900 uppercase tracking-[0.2em]">ACTIVO total</h2>
            <div className="text-lg font-mono font-black text-slate-900">
               {totalAssets.toLocaleString(undefined, { minimumFractionDigits: 2 })}€
            </div>
          </div>

          <div className="space-y-8 bg-slate-50/50 p-6 rounded-3xl border border-slate-100">
            <BalanceSection 
              title="Activo No Corriente (Inmovilizado)" 
              accounts={assetAccounts.filter(a => a.code.startsWith('2'))} 
            />
            <BalanceSection 
              title="Existencias (Grupo 3)" 
              accounts={assetAccounts.filter(a => a.code.startsWith('3'))} 
            />
            <BalanceSection 
              title="Realizable (Clientes y Deudores)" 
              accounts={assetAccounts.filter(a => (a.code.startsWith('43') || a.code.startsWith('44')) && !a.code.startsWith('438'))} 
            />
            <BalanceSection 
              title="Disponible (Tesorería)" 
              accounts={assetAccounts.filter(a => a.code.startsWith('57'))} 
              highlightCode="572"
            />
            <BalanceSection 
              title="Otros Activos" 
              accounts={assetAccounts.filter(a => !a.code.startsWith('2') && !a.code.startsWith('3') && !a.code.startsWith('43') && !a.code.startsWith('44') && !a.code.startsWith('57'))} 
            />
          </div>
        </div>

        {/* LADO DERECHO: PN + PASIVO */}
        <div className="space-y-6">
          <div className="flex items-center justify-between border-b-4 border-indigo-600 pb-2 mb-4">
            <h2 className="text-sm font-black text-indigo-700 uppercase tracking-[0.2em]">PN + PASIVO TOTAL</h2>
            <div className="text-lg font-mono font-black text-indigo-700">
               {totalRightSide.toLocaleString(undefined, { minimumFractionDigits: 2 })}€
            </div>
          </div>

          <div className="space-y-8 bg-indigo-50/30 p-6 rounded-3xl border border-indigo-100/50">
            {/* Patrimonio Neto Desglosado */}
            <div className="space-y-4">
              <h3 className="text-xs font-black text-indigo-600 uppercase tracking-widest flex items-center gap-2">
                <ArrowUpRight size={14} />
                Patrimonio Neto
              </h3>
              
              <div className="space-y-2 pl-4 border-l-2 border-indigo-100">
                <div className="flex justify-between items-center py-2 px-3 bg-indigo-50/50 rounded-xl border border-indigo-100/50">
                  <span className="text-[10px] text-indigo-700 font-black uppercase tracking-tight">Recursos Propios (Capital/Res.)</span>
                  <span className="text-xs font-mono font-bold text-indigo-800">
                    {initialEquity.toLocaleString(undefined, { minimumFractionDigits: 2 })}€
                  </span>
                </div>

                <div className="flex justify-between items-center py-2 px-3 bg-white rounded-xl border border-indigo-100/50 shadow-sm">
                  <span className="text-[10px] text-indigo-700 font-black uppercase tracking-tight">Resultado PyG (Cuentas 6 y 7)</span>
                  <span className={`text-xs font-mono font-bold ${resultPyG >= 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
                    {resultPyG.toLocaleString(undefined, { minimumFractionDigits: 2 })}€
                  </span>
                </div>

                <div className="flex justify-between items-center py-2 px-3 bg-indigo-50/20 rounded-xl border border-indigo-50 border-dashed">
                  <span className="text-[10px] text-indigo-500 font-black uppercase tracking-tight">Ingresos/Gastos PN (Cuentas 8 y 9)</span>
                  <span className={`text-xs font-mono font-bold ${resultPN >= 0 ? 'text-emerald-500' : 'text-rose-500'}`}>
                    {resultPN.toLocaleString(undefined, { minimumFractionDigits: 2 })}€
                  </span>
                </div>
                
                <div className="flex justify-between items-center py-3 px-3 bg-white rounded-xl border border-indigo-100 shadow-sm ring-2 ring-indigo-50">
                  <div className="flex items-center gap-2">
                    <div className={`w-2.5 h-2.5 rounded-full ${periodResult >= 0 ? 'bg-emerald-500' : 'bg-rose-500'} shadow-[0_0_8px_rgba(16,185,129,0.5)]`} />
                    <span className="text-[11px] font-black text-slate-800 uppercase tracking-tighter">Variación Neta PN Total</span>
                  </div>
                  <span className={`text-sm font-mono font-black ${periodResult >= 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
                    {periodResult.toLocaleString(undefined, { minimumFractionDigits: 2 })}€
                  </span>
                </div>
                
                {/* Desglose detallado si hay varias cuentas de PN */}
                {baseEquityAccounts.length > 0 && (
                  <div className="mt-3 overflow-hidden rounded-xl border border-indigo-50">
                    {baseEquityAccounts.map(acc => (
                      <div key={acc.id} className="flex justify-between items-center py-1.5 px-3 bg-indigo-50/20 text-[9px] font-medium border-b border-indigo-50 last:border-0">
                        <span className="text-indigo-600">({acc.code}) {acc.name}</span>
                        <span className="font-mono">{acc.balance.toLocaleString(undefined, { minimumFractionDigits: 2 })}€</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <BalanceSection 
              title="Pasivo Financiero (Deudas LP/CP)" 
              accounts={liabilityAccounts.filter(a => a.code.startsWith('17') || a.code.startsWith('52'))} 
            />
            <BalanceSection 
              title="Pasivo Comercial (Proveedores)" 
              accounts={liabilityAccounts.filter(a => a.code.startsWith('40') || a.code.startsWith('41'))} 
            />
            <BalanceSection 
              title="Otros Pasivos" 
              accounts={liabilityAccounts.filter(a => !a.code.startsWith('17') && !a.code.startsWith('52') && !a.code.startsWith('40') && !a.code.startsWith('41'))} 
            />
          </div>
        </div>
      </div>

      {/* Panel de Auditoría Contable */}
      {auditErrors.length > 0 && (
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-rose-600 mb-2">
            <AlertCircle size={20} strokeWidth={2.5} />
            <h3 className="text-sm font-black uppercase tracking-widest">Observaciones del Auditor</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {auditErrors.map((error, idx) => (
              <div key={idx} className="p-4 bg-rose-50 border-l-4 border-rose-500 rounded-r-2xl text-[11px] font-bold text-rose-900 flex items-start gap-3 shadow-sm animate-in fade-in slide-in-from-left-2 transition-all">
                <span className="mt-0.5">•</span>
                <p className="leading-relaxed">{error}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Indicador de Cuadre y Validación */}
      <div className={`p-8 rounded-[2.5rem] flex flex-col md:flex-row items-center justify-between gap-8 border-2 shadow-2xl transition-all duration-500 ${isBalanced ? 'bg-emerald-50 border-emerald-200' : 'bg-rose-50 border-rose-300 animate-pulse-slow'}`}>
        <div className="flex items-center gap-6">
          <div className={`w-20 h-20 rounded-full flex items-center justify-center shadow-inner ${isBalanced ? 'bg-emerald-100 text-emerald-600' : 'bg-rose-100 text-rose-600'}`}>
            {isBalanced ? <CheckCircle2 size={42} strokeWidth={2.5} /> : <AlertCircle size={42} strokeWidth={2.5} />}
          </div>
          <div className="space-y-1">
            <h3 className={`text-2xl font-black uppercase tracking-tight ${isBalanced ? 'text-emerald-800' : 'text-rose-800'}`}>
              {isBalanced ? 'Estructura Perfecta' : 'Descuadre Detectado'}
            </h3>
            <p className="text-sm text-slate-600 font-medium max-w-md">
              {isBalanced 
                ? 'El balance se encuentra equilibrado. El Activo (' + totalAssets.toFixed(2) + '€) coincide plenamente con los fondos propios y obligaciones.' 
                : 'Atención: Existe una discrepancia de ' + imbalance.toFixed(2) + '€ entre los dos lados del balance. Verifica tus asientos contables.'}
            </p>
          </div>
        </div>

        <div className="flex flex-col items-end gap-3">
          <div className={`px-8 py-4 rounded-3xl font-black text-center min-w-[240px] shadow-sm ${isBalanced ? 'bg-emerald-600 text-white' : 'bg-rose-600 text-white'}`}>
            <p className="text-[10px] uppercase tracking-[0.2em] opacity-80 mb-1">Estado de Validación</p>
            <p className="text-lg tracking-tight">
              {isBalanced ? '✓ BALANCE VÁLIDO' : '⚠ BALANCE NO VÁLIDO'}
            </p>
          </div>
          {!isBalanced && (
            <div className="px-4 py-2 bg-rose-100/50 text-rose-700 text-[10px] font-black rounded-full border border-rose-200 uppercase tracking-widest">
              Diferencia: {imbalance.toFixed(2)}€
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function BalanceSection({ title, accounts, highlightCode }: { title: string, accounts: any[], highlightCode?: string }) {
  if (accounts.length === 0) return null;
  
  return (
    <div className="space-y-2">
      <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-tight border-b border-slate-100 pb-1">{title}</h4>
      <div className="space-y-1">
        {accounts.map((acc) => (
          <div key={acc.id} className="flex justify-between items-baseline group">
            <span className={`text-[11px] font-medium transition-colors ${acc.code === highlightCode ? 'text-emerald-600 font-black' : 'text-slate-600 group-hover:text-slate-900'}`}>
              ({acc.code}) {acc.name}
            </span>
            <span className={`text-[11px] font-mono font-bold ${acc.balance < 0 ? 'text-rose-600' : 'text-slate-900'}`}>
              {acc.balance.toLocaleString(undefined, { minimumFractionDigits: 2 })}€
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

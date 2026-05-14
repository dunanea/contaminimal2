import PageBanner from './PageBanner';
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BookOpen, 
  ArrowRight, 
  HelpCircle, 
  Eye, 
  CheckCircle2, 
  ChevronRight, 
  Scale, 
  FileText, 
  Calculator, 
  Zap,
  RotateCcw,
  Plus,
  Minus,
  ShoppingCart,
  Edit3,
  Building2,
  Coins,
  Landmark
} from 'lucide-react';

type Block = 'basic' | 'impact' | 'purchases' | 'full-case' | 'ledger' | 'advanced' | 'constitution' | 'financing';

export default function PracticalSummary({ onNavigate }: { onNavigate?: (tab: any) => void }) {
  const [activeBlock, setActiveBlock] = useState<Block>('basic');

  const blocks = [
    { id: 'basic', title: '1. Registro Básico', icon: Edit3Icon, test: 'test' },
    { id: 'impact', title: '2. Impacto Patrimonial', icon: Scale, test: 'quiz' },
    { id: 'purchases', title: '3. Compras (UA5)', icon: ShoppingCart, test: 'purchases-quiz' },
    { id: 'full-case', title: '4. Supuesto Completo', icon: FileText, test: 'accounts-quiz' },
    { id: 'ledger', title: '5. Libro Mayor', icon: Calculator, test: 'accounts-quiz' },
    { id: 'advanced', title: '6. Casos Avanzados', icon: Zap, test: 'accounts-quiz' },
    { id: 'constitution', title: '7. Constitución (UA11)', icon: Building2, test: 'quizzes-hub' },
    { id: 'financing', title: '8. Financiación (UA13)', icon: Coins, test: 'pgc-quiz' },
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-8 pb-20">
      <PageBanner 
        title="Resumen Práctico" 
        subtitle="Repasa la dinámica contable a través de ejemplos visuales e interactivos." 
        icon={BookOpen} 
      />

      <div className="flex flex-col lg:flex-row gap-8">
      {/* Sidebar navigation */}
      <div className="lg:w-72 shrink-0 space-y-4">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-2">
          {blocks.map((b) => (
            <button
              key={b.id}
              onClick={() => setActiveBlock(b.id as Block)}
              className={`w-full flex items-center gap-4 px-4 py-4 rounded-2xl font-black text-xs uppercase tracking-tight transition-all text-left ${
                activeBlock === b.id 
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-100' 
                  : 'text-slate-400 hover:bg-slate-50 hover:text-slate-600'
              }`}
            >
              <b.icon size={20} className={activeBlock === b.id ? 'text-white' : 'text-slate-300'} />
              {b.title}
            </button>
          ))}
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 min-w-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeBlock}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          >
            {activeBlock === 'basic' && <BasicBlock />}
            {activeBlock === 'impact' && <ImpactBlock />}
            {activeBlock === 'purchases' && <PurchasesBlock />}
            {activeBlock === 'full-case' && <FullCaseBlock />}
            {activeBlock === 'ledger' && <LedgerBlock />}
            {activeBlock === 'advanced' && <AdvancedBlock />}
            {activeBlock === 'constitution' && <ConstitutionBlock />}
            {activeBlock === 'financing' && <FinancingBlock />}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  </div>
  );
}

function ConstitutionBlock() {
  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
      <div className="mb-5">
        <span className="text-[9px] font-black uppercase tracking-widest text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-full">UA11: Constitución de la Empresa</span>
        <h3 className="text-lg font-black text-slate-900 mt-1.5">Registro de Constitución (S.A.)</h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
          <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-500 mb-2">Paso 1: Emisión y Suscripción</h4>
          <div className="border border-indigo-100 rounded-lg overflow-hidden bg-white">
            <div className="p-2 border-b bg-indigo-50/30 flex justify-between text-[10px] font-bold">
              <span>(190) Acciones emitidas</span>
              <span>Debe</span>
            </div>
            <div className="p-2 flex justify-between text-[10px] font-bold pl-6">
              <span>a (194) Acciones suscritas</span>
              <span>Haber</span>
            </div>
          </div>
        </div>

        <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
          <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-500 mb-2">Paso 2: Aportación y Registro</h4>
          <div className="border border-indigo-100 rounded-lg overflow-hidden bg-white">
            <div className="p-2 border-b bg-indigo-50/30 flex justify-between text-[10px] font-bold">
              <span>(572) Bancos / (211) Const.</span>
              <span>Debe</span>
            </div>
            <div className="p-2 flex justify-between text-[10px] font-bold pl-6">
              <span>a (100) Capital Social</span>
              <span>Haber</span>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-rose-50 border border-rose-100 p-4 rounded-2xl mb-5">
        <div className="flex items-center gap-2 mb-1.5">
          <HelpCircle className="text-rose-500" size={14} />
          <span className="text-[8px] font-black uppercase tracking-widest text-rose-600">Peculiaridad Gastos Constitución</span>
        </div>
        <p className="text-[11px] font-bold text-rose-800 leading-tight mb-3">
          Los gastos de notaría y registro <span className="underline italic">NO son gastos del ejercicio</span>. Se restan directamente del Patrimonio Neto.
        </p>
        <div className="bg-white p-3 rounded-xl border border-rose-100 text-center">
            <p className="text-[10px] font-black text-rose-600 mb-1">Asiento Gastos:</p>
            <p className="text-xs font-bold text-slate-700">(113) Reservas Voluntarias a (572) Bancos</p>
        </div>
      </div>

      <div className="bg-indigo-900 p-5 rounded-2xl text-white shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 p-4 opacity-[0.05]">
          <Building2 size={80} className="text-white" />
        </div>
        <h4 className="text-[10px] font-black uppercase tracking-widest text-indigo-300 mb-2">Caso Práctico Rápido</h4>
        <p className="text-sm font-bold leading-relaxed">
          Si constituimos una S.L. con 3.000€ en efectivo, el registro simplificado es:
        </p>
        <div className="mt-4 flex flex-col gap-2">
           <div className="flex justify-between items-center bg-white/10 p-3 rounded-xl border border-white/10">
              <span className="text-xs font-bold">(570) Caja</span>
              <span className="text-xs font-black text-emerald-400">3.000 € (D)</span>
           </div>
           <div className="flex justify-between items-center bg-white/10 p-3 rounded-xl border border-white/10 pl-8">
              <span className="text-xs font-black text-rose-400">3.000 € (H)</span>
              <span className="text-xs font-bold">(100) Capital Social</span>
           </div>
        </div>
      </div>
    </div>
  );
}

function FinancingBlock() {
  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
      <div className="mb-5">
        <span className="text-[9px] font-black uppercase tracking-widest text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-full">UA13: Fuentes de Financiación</span>
        <h3 className="text-lg font-black text-slate-900 mt-1.5">Origen de los Recursos</h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div className="p-4 bg-emerald-50/30 rounded-2xl border border-emerald-100 flex flex-col items-center text-center">
           <Building2 size={32} className="text-emerald-600 mb-2" />
           <h4 className="text-[12px] font-black uppercase tracking-widest text-emerald-900">Capital Propio</h4>
           <p className="text-[10px] text-slate-500 mt-1">No exigible. Reservas y Capital.</p>
        </div>
        <div className="p-4 bg-rose-50/30 rounded-2xl border border-rose-100 flex flex-col items-center text-center">
           <Landmark size={32} className="text-rose-600 mb-2" />
           <h4 className="text-[12px] font-black uppercase tracking-widest text-rose-900">Pasivo Exigible</h4>
           <p className="text-[10px] text-slate-500 mt-1">Préstamos y Proveedores.</p>
        </div>
      </div>

      <div className="space-y-4">
        <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
           <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">Financiación Ajena</p>
           <div className="grid grid-cols-2 gap-3">
              <div className="p-2.5 bg-white rounded-lg border border-slate-200">
                 <p className="text-[11px] font-bold text-slate-800">Negociada</p>
                 <p className="text-[9px] text-slate-500">Bancos (con intereses)</p>
              </div>
              <div className="p-2.5 bg-white rounded-lg border border-slate-200">
                 <p className="text-[11px] font-bold text-slate-800">Espontánea</p>
                 <p className="text-[9px] text-slate-500">Proveedores, HP, Org. SS</p>
              </div>
           </div>
        </div>

        <div className="bg-indigo-900 p-5 rounded-2xl text-white">
           <h4 className="text-[10px] font-black uppercase tracking-widest text-indigo-300 mb-2">Autofinanciación</h4>
           <div className="flex gap-4 items-center">
              <div className="flex-1">
                 <p className="text-[12px] font-bold mb-1">Enriquecimiento</p>
                 <p className="text-[10px] text-indigo-50/70 italic">Beneficios no repartidos que forman reservas.</p>
              </div>
              <div className="w-px h-10 bg-white/10 shrink-0"></div>
              <div className="flex-1">
                 <p className="text-[12px] font-bold mb-1">Mantenimiento</p>
                 <p className="text-[10px] text-indigo-50/70 italic">Amortizaciones para reponer inmovilizado.</p>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}

// Sub-components for each block

function PurchasesBlock() {
  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
      <div className="mb-5">
        <span className="text-[9px] font-black uppercase tracking-widest text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-full">UA5: Compras y Gastos</span>
        <h3 className="text-lg font-black text-slate-900 mt-1.5">Metodología de Registro</h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-5">
        <div className="p-4 bg-gradient-to-br from-indigo-800 to-indigo-950 rounded-2xl text-white shadow-lg shadow-indigo-100">
          <h4 className="text-[9px] font-black uppercase tracking-widest text-indigo-400 mb-1.5">Compra</h4>
          <p className="text-[11px] text-indigo-100/80 font-medium leading-normal">Adquisición de bienes destinados a ser vendidos o transformados.</p>
        </div>
        <div className="p-4 bg-gradient-to-br from-indigo-600 to-indigo-700 rounded-2xl text-white shadow-lg shadow-indigo-100">
          <h4 className="text-[9px] font-black uppercase tracking-widest text-indigo-200 mb-1.5">Gasto</h4>
          <p className="text-[11px] text-indigo-50 font-medium leading-normal">Consumos necesarios para la operativa (sueldos, luz, alquiler).</p>
        </div>
      </div>

      <div className="bg-emerald-50 border border-emerald-100 p-4 rounded-2xl mb-5">
        <div className="flex items-center gap-2 mb-1.5">
          <Zap className="text-emerald-500" size={14} />
          <span className="text-[8px] font-black uppercase tracking-widest text-emerald-600">Regla Técnica</span>
        </div>
        <p className="text-[11px] font-bold text-emerald-800 leading-tight">
          Ambos se registran por norma general en el <span className="underline decoration-emerald-500/30">DEBE</span>.
        </p>
      </div>

      <div className="border border-indigo-100 rounded-2xl overflow-hidden shadow-sm bg-white">
        <div className="bg-gradient-to-r from-indigo-800 to-indigo-950 text-white p-3 text-center font-black text-[10px] uppercase tracking-[0.2em] border-b border-white/10">
          Caso Práctico: Compra con Varios Pagos
        </div>
        <div className="bg-indigo-50/30 p-2.5 border-b border-slate-200">
          <p className="text-[11px] font-bold text-slate-600 leading-tight">Compra por 1.500 €. Pagamos 500 € efectivo, 250 € banco y resto crédito.</p>
        </div>
        <div className="bg-white p-4">
          <div className="flex justify-between items-center mb-3">
            <div className="space-y-3">
              <div className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-600" />
                <span className="text-[11px] font-bold text-slate-800">Compras mercaderías</span>
              </div>
            </div>
            <div className="text-right">
              <span className="text-base font-black text-indigo-600">1.500 €</span>
              <p className="text-[7px] font-black text-slate-400 uppercase tracking-widest">Debe</p>
            </div>
          </div>
          
          <div className="border-t border-slate-100 pt-3 flex justify-between items-center">
            <div className="pl-4 space-y-3">
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-bold text-slate-800 text-right w-full">a Caja, euros</span>
                <span className="w-1.5 h-1.5 rounded-full bg-rose-600" />
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-bold text-slate-800 text-right w-full">a Bancos</span>
                <span className="w-1.5 h-1.5 rounded-full bg-rose-600" />
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-bold text-slate-800 text-right w-full">a Proveedores</span>
                <span className="w-1.5 h-1.5 rounded-full bg-rose-600" />
              </div>
            </div>
            <div className="text-right space-y-3">
              <div><span className="text-[12px] font-black text-rose-600">500 €</span></div>
              <div><span className="text-[12px] font-black text-rose-600">250 €</span></div>
              <div><span className="text-[12px] font-black text-rose-600">750 €</span></div>
              <p className="text-[7px] font-black text-slate-400 uppercase tracking-widest">Haber</p>
            </div>
          </div>
        </div>
        <div className="bg-gradient-to-r from-indigo-800 to-indigo-950 p-2 text-center border-t border-white/5">
          <p className="text-[10px] font-black text-white/60 uppercase tracking-widest">Equilibrio: 1.500 = 500 + 250 + 750</p>
        </div>
      </div>
    </div>
  );
}

function BasicBlock() {
  const [step, setStep] = useState(0);
  const [showSolution, setShowSolution] = useState(false);

  const examples = [
    {
      title: "Inversión inicial efectivo",
      amount: "10.000 €",
      debe: "Bancos / Caja",
      haber: "Capital Social",
      desc: "Sube activo (dinero) y sube PN (capital).",
      logic: "Activo (+) / Neto (+)"
    },
    {
      title: "Compra maquinaria contado",
      amount: "4.000 €",
      debe: "Maquinaria",
      haber: "Caja / Bancos",
      desc: "Cambio de un activo por otro.",
      logic: "Activo (+) / Activo (-)"
    },
    {
      title: "Venta a crédito",
      amount: "3.000 €",
      debe: "Clientes",
      haber: "Ventas de mercaderías",
      desc: "Nace derecho de cobro e ingreso.",
      logic: "Activo (+) / Neto (+)"
    }
  ];

  const current = examples[step];

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
      <div className="mb-4 text-center">
        <span className="text-[8px] font-black uppercase tracking-widest text-indigo-600 bg-indigo-50 px-2 py-1 rounded-full">{step + 1} de {examples.length}</span>
        <h3 className="text-lg font-black text-slate-900 mt-2">{current.title}</h3>
      </div>

      <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 mb-5">
        <p className="text-slate-600 font-bold text-sm">Importe: <span className="text-indigo-600">{current.amount}</span></p>
        <p className="text-[11px] text-slate-400 mt-1 italic leading-tight">¿Cómo registrarías esta operación?</p>
      </div>

      <AnimatePresence mode="wait">
        {!showSolution ? (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }}
            className="flex flex-col items-center justify-center py-6 gap-3"
          >
            <HelpCircle size={32} className="text-slate-200" />
            <button 
              onClick={() => setShowSolution(true)}
              className="px-5 py-2.5 bg-indigo-600 text-white rounded-xl font-black text-[9px] uppercase tracking-widest hover:bg-indigo-700 transition-all flex items-center gap-2 shadow-sm"
            >
              <Eye size={14} /> Ver Solución
            </button>
          </motion.div>
        ) : (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }} 
            animate={{ opacity: 1, scale: 1 }} 
            className="space-y-5"
          >
            <div className="border border-indigo-200 rounded-xl overflow-hidden shadow-xl shadow-indigo-100/50">
              <div className="bg-gradient-to-r from-indigo-800 to-indigo-950 text-white p-1.5 font-black text-[8px] uppercase tracking-[0.2em] flex justify-between border-b border-white/10">
                <span className="text-indigo-200">Debe</span>
                <span className="text-indigo-200">Haber</span>
              </div>
              <div className="bg-white p-4 divide-y divide-slate-100">
                <div className="pb-2 flex justify-between items-center text-[11px]">
                  <span className="font-bold text-slate-700">{current.debe}</span>
                  <span className="font-black text-indigo-600">{current.amount}</span>
                </div>
                <div className="pt-2 flex justify-between items-center text-[11px] pl-8 text-right">
                  <span className="font-black text-rose-600">{current.amount}</span>
                  <span className="font-bold text-slate-700">{current.haber}</span>
                </div>
              </div>
            </div>

            <div className="bg-emerald-50 border border-emerald-100 p-4 rounded-xl">
              <div className="flex items-center gap-2 mb-1.5">
                <CheckCircle2 className="text-emerald-500" size={14} />
                <span className="text-[8px] font-black uppercase tracking-widest text-emerald-600">Lógica</span>
              </div>
              <p className="text-[11px] font-bold text-emerald-800 leading-normal mb-2">{current.desc}</p>
              <div className="inline-block bg-white px-2 py-0.5 rounded-md text-[8px] font-black text-emerald-600 border border-emerald-100 uppercase tracking-tighter">
                {current.logic}
              </div>
            </div>

            <div className="flex justify-between gap-2">
              <button 
                onClick={() => { setShowSolution(false); setStep(prev => (prev + 1) % examples.length); }}
                className="flex-1 py-2.5 bg-gradient-to-br from-indigo-800 to-indigo-950 text-white rounded-xl font-black text-[9px] uppercase tracking-widest transition-all flex items-center justify-center gap-2 active:scale-95 shadow-lg shadow-indigo-100"
              >
                Siguiente <ArrowRight size={14} />
              </button>
              <button 
                onClick={() => setShowSolution(false)}
                className="w-10 py-2.5 bg-slate-100 text-slate-400 rounded-xl hover:bg-slate-200 transition-all flex items-center justify-center"
              >
                <RotateCcw size={14} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function ImpactBlock() {
  const transactions = [
    { name: "Compra existencias a crédito", val: 2000, a: '+', p: '+', n: '=', desc: "Sube Activo y sube Pasivo." },
    { name: "Obtención préstamo banco", val: 5000, a: '+', p: '+', n: '=', desc: "Sube Activo y sube Pasivo." },
    { name: "Pago en efectivo a proveedor", val: 500, a: '-', p: '-', n: '=', desc: "Baja Activo y baja Pasivo." },
    { name: "Socio aporta 10.000 €", val: 10000, a: '+', p: '=', n: '+', desc: "Sube Activo y sube Neto." }
  ];

  return (
    <div className="space-y-5">
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
        <h3 className="text-lg font-black text-slate-900 mb-0.5 flex items-center gap-2">
          <Scale className="text-indigo-600" size={18} /> Ecuación Contable
        </h3>
        <p className="text-[11px] text-slate-500 font-medium mb-6 italic">Activo = Pasivo + Neto</p>

        <div className="space-y-2">
          {transactions.map((t, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.05 }}
              className="bg-slate-50 p-4 rounded-xl border border-slate-100 transition-all"
            >
              <div className="flex justify-between items-center gap-3">
                <div className="flex-1">
                  <p className="text-[11px] font-black text-slate-900 mb-0.5">{t.name}</p>
                  <p className="text-[9px] text-slate-400 font-bold uppercase tracking-widest">{t.val} €</p>
                </div>
                <div className="flex gap-2 items-center">
                  <ImpactBadge type="A" status={t.a} />
                  <span className="text-slate-300 font-black text-[10px]">=</span>
                  <ImpactBadge type="P" status={t.p} />
                  <span className="text-slate-300 font-black text-[10px]">+</span>
                  <ImpactBadge type="N" status={t.n} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      
      <div className="bg-gradient-to-br from-indigo-600 to-indigo-700 p-5 rounded-2xl text-white shadow-lg shadow-indigo-100">
        <h3 className="text-base font-black mb-1.5 flex items-center gap-2">
          <Calculator size={16} /> Lógica de Equilibrio
        </h3>
        <p className="text-indigo-100 font-medium text-[12px] leading-tight">
          Cada operación debe mantener la balanza contable intacta.
        </p>
      </div>
    </div>
  );
}

function ImpactBadge({ type, status }: { type: string, status: string }) {
  const colors = {
    '+': 'bg-emerald-500 text-white border-emerald-600',
    '-': 'bg-rose-500 text-white border-rose-600',
    '=': 'bg-white text-slate-300 border-slate-200'
  };
  
  return (
    <div className="flex flex-col items-center gap-0.5">
      <span className="text-[7px] font-black text-slate-400 uppercase tracking-tighter">{type}</span>
      <div className={`w-6 h-6 rounded-md flex items-center justify-center border text-[10px] ${colors[status as keyof typeof colors]}`}>
        {status === '+' ? <Plus size={10} /> : status === '-' ? <Minus size={10} /> : '='}
      </div>
    </div>
  );
}

function FullCaseBlock() {
  const [activeStep, setActiveStep] = useState(0);
  
  const caseSteps = [
    {
      title: "Constitución",
      data: "Cap. Social 10.000€ (4.000€ caja / 6.000€ banco).",
      entries: [
        { label: "Caja", val: 4000, side: 'debe' },
        { label: "Bancos", val: 6000, side: 'debe' },
        { label: "Capital Social", val: 10000, side: 'haber' }
      ]
    },
    {
      title: "Compra Crédito",
      data: "Compra mercaderías 2.500€ a crédito.",
      entries: [
        { label: "Compras mercaderías", val: 2500, side: 'debe' },
        { label: "Proveedores", val: 2500, side: 'haber' }
      ]
    },
    {
      title: "Venta Contado",
      data: "Venta por 4.000€ cobrados por banco.",
      entries: [
        { label: "Bancos", val: 4000, side: 'debe' },
        { label: "Ventas mercaderías", val: 4000, side: 'haber' }
      ]
    }
  ];

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
      <div className="mb-6">
        <h3 className="text-lg font-black text-slate-900 uppercase tracking-tight">Supuesto Integral</h3>
        <p className="text-[11px] text-slate-500 font-medium italic">Sigue el ciclo paso a paso.</p>
      </div>

      <div className="flex gap-1.5 mb-5 overflow-x-auto pb-2 custom-scrollbar">
        {caseSteps.map((_, idx) => (
          <button 
            key={idx}
            onClick={() => setActiveStep(idx)}
            className={`px-3 py-1.5 rounded-lg text-[8px] font-black uppercase tracking-widest transition-all shrink-0 ${
              activeStep === idx 
                ? 'bg-indigo-600 text-white shadow-sm' 
                : 'bg-slate-50 text-slate-400 hover:bg-slate-100'
            }`}
          >
            Paso {idx + 1}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div 
          key={activeStep}
          initial={{ opacity: 0, x: 10 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -10 }}
          className="space-y-4"
        >
          <div className="bg-indigo-50/50 border border-indigo-100 p-4 rounded-xl">
            <h4 className="text-indigo-900 font-black mb-1 flex items-center gap-1.5 text-[11px] uppercase tracking-tight">
              <Plus size={12} /> {caseSteps[activeStep].title}
            </h4>
            <p className="text-indigo-700 font-bold leading-normal text-[11px]">{caseSteps[activeStep].data}</p>
          </div>

          <div className="border-2 border-slate-900 rounded-xl overflow-hidden">
            <div className="bg-slate-900 p-1.5 text-center text-white font-black text-[8px] uppercase tracking-widest">Libro Diario</div>
            <div className="divide-y divide-slate-100">
              {caseSteps[activeStep].entries.map((e, idx) => (
                <div key={idx} className={`p-2.5 flex justify-between items-center bg-white ${e.side === 'haber' ? 'pl-8' : 'pr-8'}`}>
                  {e.side === 'debe' ? (
                    <>
                      <span className="font-bold text-slate-800 text-[11px]">{e.label}</span>
                      <span className="font-black text-indigo-600 text-[11px]">{e.val.toFixed(2)}€</span>
                    </>
                  ) : (
                    <>
                      <span className="font-black text-rose-600 text-[11px]">{e.val.toFixed(2)}€</span>
                      <span className="font-bold text-slate-800 text-[11px]">{e.label}</span>
                    </>
                  )}
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

function LedgerBlock() {
  const [activeLedger, setActiveLedger] = useState('caja');

  const ledgers = {
    caja: {
      name: "Caja (Efectivo)",
      group: "Grupo 5",
      debe: [{ label: "Capital Inicial", val: 4000 }],
      haber: [{ label: "Gastos Diversos", val: 500 }],
      total: 3500
    },
    bancos: {
      name: "Bancos (C/C)",
      group: "Grupo 5",
      debe: [{ label: "Capital Inicial", val: 6000 }],
      haber: [{ label: "Nóminas", val: 2000 }],
      total: 4000
    }
  };

  const current = ledgers[activeLedger as keyof typeof ledgers];

  return (
    <div className="space-y-4">
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
        <h3 className="text-lg font-black text-slate-900 mb-4 flex items-center gap-2 uppercase tracking-tight">
          <Calculator className="text-indigo-600" size={18} /> Libro Mayor
        </h3>
        
        <div className="flex gap-1.5 mb-5">
          {Object.keys(ledgers).map(k => (
            <button 
              key={k}
              onClick={() => setActiveLedger(k)}
              className={`px-3 py-1.5 rounded-lg font-black text-[8px] uppercase tracking-widest transition-all ${
                activeLedger === k ? 'bg-indigo-600 text-white shadow-sm' : 'bg-slate-50 text-slate-400 hover:bg-slate-100'
              }`}
            >
              {k}
            </button>
          ))}
        </div>

        <div className="border border-slate-200 rounded-2xl overflow-hidden bg-white shadow-sm">
          <div className="bg-slate-50 p-2.5 text-center border-b border-slate-100">
            <h4 className="font-black uppercase tracking-widest text-[10px] text-slate-800">{current.name}</h4>
          </div>
          
          <div className="flex h-36">
            <div className="flex-1 border-r border-slate-100 p-3 relative bg-slate-50/20">
              <p className="text-[7px] font-black text-slate-300 absolute top-1 left-3 uppercase tracking-widest">Debe</p>
              <div className="mt-3 space-y-1.5">
                {current.debe.map((d, i) => (
                  <div key={i} className="flex justify-between items-center text-[10px]">
                    <span className="text-slate-400 font-bold truncate max-w-[60px]">{d.label}</span>
                    <span className="font-black text-indigo-600">{d.val.toFixed(2)}€</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="flex-1 p-3 relative bg-white">
              <p className="text-[7px] font-black text-slate-300 absolute top-1 right-3 uppercase tracking-widest">Haber</p>
              <div className="mt-3 space-y-1.5">
                {current.haber.map((h, i) => (
                  <div key={i} className="flex justify-between items-center text-[10px]">
                    <span className="font-black text-rose-500">{h.val.toFixed(2)}€</span>
                    <span className="text-slate-400 font-bold truncate max-w-[60px] text-right">{h.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          
          <div className="bg-slate-900 p-2.5 flex justify-between items-center text-white">
            <span className="text-[8px] font-black uppercase tracking-widest text-slate-400">Saldo</span>
            <span className={`text-xs font-black ${current.total >= 0 ? 'text-indigo-400' : 'text-rose-400'}`}>
              {Math.abs(current.total).toFixed(2)}€ {current.total >= 0 ? '(D)' : '(A)'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

function AdvancedBlock() {
  const [showLogic, setShowLogic] = useState(false);

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
      <div className="mb-6">
        <h3 className="text-lg font-black text-slate-900 uppercase tracking-tight">Casos: Gastos en Compras</h3>
        <p className="text-[11px] text-slate-500 font-medium italic">Cómo tratar rappels, segurios y aduanas.</p>
      </div>

      <div className="space-y-6">
        <div className="bg-slate-50 p-5 rounded-2xl border border-slate-100">
          <h4 className="text-[8px] font-black text-indigo-600 uppercase tracking-widest mb-2">Supuesto Especial</h4>
          <p className="text-slate-700 font-bold leading-normal mb-4 text-[12px]">
            Compra de 9.000€. Bonific. 2%. Gastos: transporte 500€, seguros 200€, aduanas 400€. Dcto. pronto pago: 180€.
          </p>
          
          <button 
            onClick={() => setShowLogic(!showLogic)}
            className="px-4 py-2 bg-indigo-600 text-white rounded-xl font-black text-[9px] uppercase tracking-widest hover:bg-indigo-700 transition-all flex items-center gap-1.5 active:scale-95"
          >
            {showLogic ? 'Ocultar' : 'Ver Análisis Paso a Paso'}
          </button>
        </div>

        <AnimatePresence>
          {showLogic && (
            <motion.div 
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="space-y-4 overflow-hidden"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="p-4 bg-white border border-slate-100 rounded-2xl shadow-sm">
                  <h5 className="text-[8px] font-black text-slate-400 uppercase tracking-widest mb-3">Coste de la Compra</h5>
                  <ul className="space-y-1.5 text-[10px] font-bold">
                    <li className="flex justify-between"><span>Precio Bruto:</span> <span>9.000€</span></li>
                    <li className="flex justify-between text-rose-500"><span>Bonificación:</span> <span>-180€</span></li>
                    <li className="flex justify-between text-emerald-500"><span>Gastos:</span> <span>+1.100€</span></li>
                    <li className="pt-1.5 border-t flex justify-between text-indigo-600"><span>COSTE FINAL:</span> <span>10.100€</span></li>
                  </ul>
                </div>
                <div className="p-4 bg-slate-900 rounded-2xl text-white">
                  <h5 className="text-[8px] font-black text-indigo-400 uppercase tracking-widest mb-3">Asiento Diario</h5>
                  <div className="space-y-3">
                    <div className="pb-2 border-b border-white/5">
                      <p className="text-[8px] text-slate-400 mb-0.5">D</p>
                      <p className="font-bold text-[11px]">Compras: <span className="text-indigo-400">10.100€</span></p>
                    </div>
                    <div className="pt-0.5 text-right">
                      <p className="text-[8px] text-slate-400 mb-0.5 text-right">H</p>
                      <ul className="text-[10px] space-y-0.5 font-bold">
                        <li>Dcto. pronto pago: <span className="text-rose-400">180€</span></li>
                        <li>Proveedores: <span className="text-rose-400">9.920€</span></li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-amber-50 p-4 rounded-xl border border-amber-100">
                <p className="text-[10px] font-bold text-amber-800 leading-normal italic">
                  "Los gastos inherentes a la compra se suman al valor de la mercadería."
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

// Minimal Icons
function Edit3Icon(props: any) {
  return <svg {...props} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>;
}

function InfoIcon(props: any) {
  return <svg {...props} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>;
}

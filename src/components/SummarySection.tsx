import PageBanner from './PageBanner';
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BookOpen, 
  Target, 
  Layers, 
  Calculator, 
  Scale, 
  ArrowRightLeft, 
  FileText,
  ChevronRight,
  Lightbulb,
  ArrowRight,
  TrendingUp,
  ShieldCheck,
  Zap,
  Landmark,
  Building2,
  PieChart,
  CheckCircle2,
  Coins,
  ArrowDownCircle,
  ArrowUpCircle,
  UserPlus,
  PenTool,
  Gift,
  Handshake,
  Check,
  RotateCcw,
  Globe,
  CalendarClock,
  Languages,
  ClipboardList,
  History,
  Trophy
} from 'lucide-react';

type Unit = 'UA1' | 'UA2' | 'UA3' | 'UA4' | 'UA5' | 'UA6' | 'UA7' | 'UA8' | 'UA9' | 'UA10' | 'UA11' | 'UA12' | 'UA13' | 'UA14' | 'UA15' | 'UA16' | 'UA17' | 'UA18' | 'UA19' | 'UA20' | 'UA21' | 'UA22' | 'UA23' | 'UA24';

interface SummarySectionProps {
  onNavigate?: (tab: any, ua?: string) => void;
}

export default function SummarySection({ onNavigate }: SummarySectionProps) {
  const [activeUnit, setActiveUnit] = useState<Unit>('UA1');

  const units = [
    { id: 'UA1', title: 'UA1: La Contabilidad', icon: BookOpen },
    { id: 'UA2', title: 'UA2: El Patrimonio', icon: Layers },
    { id: 'UA3', title: 'UA3: Las Cuentas', icon: Calculator },
    { id: 'UA4', title: 'UA4: Plan General Contable', icon: ShieldCheck },
    { id: 'UA5', title: 'UA5: Compras y Gastos', icon: Zap },
    { id: 'UA6', title: 'UA6: Ventas e Ingresos', icon: TrendingUp },
    { id: 'UA7', title: 'UA7: La Regularización de Existencias y el Proceso Contable Básico', icon: Layers },
    { id: 'UA8', title: 'UA8: Contabilidad del IVA e IGIC', icon: ShieldCheck },
    { id: 'UA9', title: 'UA9: Derechos de Cobro', icon: FileText },
    { id: 'UA10', title: 'UA10: Impuesto sobre Beneficios y Cuentas Anuales', icon: Landmark },
    { id: 'UA11', title: 'UA11: Constitución de la Empresa', icon: Building2 },
    { id: 'UA12', title: 'UA12: Distribución de Beneficios', icon: PieChart },
    { id: 'UA13', title: 'UA13: Fuentes de Financiación', icon: Coins },
    { id: 'UA14', title: 'UA14: Las Ampliaciones de Capital', icon: UserPlus },
    { id: 'UA15', title: 'UA15: Pasivo exigible: Préstamos y Pólizas', icon: Landmark },
    { id: 'UA16', title: 'UA16: Leasing (Arrendamiento)', icon: Calculator },
    { id: 'UA17', title: 'UA17: El Inmovilizado Material e Intangible', icon: Layers },
    { id: 'UA18', title: 'UA18: Subvenciones y Donaciones', icon: Gift },
    { id: 'UA19', title: 'UA19: Activos no corrientes mantenidos para la venta', icon: ArrowRightLeft },
    { id: 'UA20', title: 'UA20: Inversiones financieras', icon: TrendingUp },
    { id: 'UA21', title: 'UA21: Créditos concedidos', icon: Handshake },
    { id: 'UA22', title: 'UA22: Operaciones en moneda extranjera, periodificación y otras cuestiones', icon: Globe },
    { id: 'UA23', title: 'UA23: Confección de las Cuentas Anuales (Balance y PyG)', icon: ClipboardList },
    { id: 'UA24', title: 'UA24: Gastos e Ingresos imputados al Patrimonio Neto', icon: Layers },
  ];


  const renderUA1 = () => (
    <div className="space-y-4 h-full flex flex-col">
      <div className="flex-1 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
          <h3 className="text-lg font-bold text-slate-900 mb-2 flex items-center gap-2">
            <Target className="text-indigo-600" size={18} /> Definición
          </h3>
          <p className="text-slate-700 font-medium leading-relaxed text-[15px]">
            Registrar y analizar la situación económica para ofrecer una <span className="text-indigo-600 font-bold">imagen fiel</span>.
          </p>
        </div>

        <div className="bg-gradient-to-br from-indigo-600 to-indigo-700 p-5 rounded-2xl text-white shadow-lg shadow-indigo-100">
          <h3 className="text-lg font-bold mb-2 flex items-center gap-2">
            <Lightbulb size={18} className="text-indigo-200" /> Idea Clave
          </h3>
          <p className="text-indigo-50/90 font-medium leading-relaxed text-[15px]">
            La contabilidad es el <span className="text-white font-bold">lenguaje de los negocios</span> para decisiones estratégicas.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          { id: '01', title: 'Objetivos', items: ['Información fiable', 'Relevante y útil', 'Comprensible'] },
          { id: '02', title: 'Tipos', items: ['Estática (Situación)', 'Dinámica (Flujos)', 'Técnica (Normas)'] },
          { id: '03', title: 'Usuarios', items: ['Internos: Directivos', 'Externos: Bancos', 'Estado: Hacienda'] }
        ].map(card => (
          <div key={card.id} className="bg-white p-5 rounded-2xl border border-slate-200">
            <div className="w-8 h-8 bg-slate-50 rounded-lg flex items-center justify-center text-slate-400 mb-4 font-black text-xs">{card.id}</div>
            <h4 className="font-bold text-slate-900 mb-3 uppercase tracking-tight text-sm">{card.title}</h4>
            <ul className="text-[15px] text-slate-600 space-y-2 font-medium">
              {card.items.map(item => (
                <li key={item} className="flex items-start gap-2"><ChevronRight size={14} className="text-indigo-400 shrink-0 mt-1" /> {item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  </div>
);

  const renderUA2 = () => (
    <div className="space-y-6 h-full flex flex-col">
      <div className="flex-1 space-y-6">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
        <h3 className="text-lg font-bold text-slate-900 mb-5 flex items-center gap-2">
          <Scale className="text-emerald-600" size={18} /> Ecuación Fundamental
        </h3>
        <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-10 bg-slate-50 p-6 rounded-xl border border-slate-100">
          <div className="text-center">
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Inversión</p>
            <p className="text-2xl font-black text-indigo-600">ACTIVO</p>
          </div>
          <div className="text-2xl font-black text-slate-300">=</div>
          <div className="text-center">
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Finan. Ajena</p>
            <p className="text-2xl font-black text-rose-600">PASIVO</p>
          </div>
          <div className="text-2xl font-black text-slate-300">+</div>
          <div className="text-center">
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Finan. Propia</p>
            <p className="text-2xl font-black text-emerald-600">NETO</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white p-6 rounded-2xl border border-slate-200">
          <h4 className="font-bold text-slate-900 mb-4 bg-slate-50 px-4 py-1.5 rounded-lg inline-block text-[10px] uppercase tracking-widest">Activo</h4>
          <div className="space-y-4">
            <div className="p-4 bg-indigo-50/50 border border-indigo-100 rounded-xl">
              <p className="text-[11px] font-black text-indigo-900 mb-1 leading-none uppercase">No Corriente</p>
              <p className="text-[15px] text-indigo-800 font-semibold">Permanencia {'>'} 1 año</p>
            </div>
            <div className="p-4 bg-blue-50/50 border border-blue-100 rounded-xl">
              <p className="text-[11px] font-black text-blue-900 mb-1 leading-none uppercase">Corriente</p>
              <p className="text-[15px] text-blue-800 font-semibold">Permanencia {'<'} 1 año</p>
            </div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-200">
          <h4 className="font-bold text-slate-900 mb-4 bg-slate-50 px-4 py-1.5 rounded-lg inline-block text-[10px] uppercase tracking-widest">Pasivo</h4>
          <div className="space-y-4">
            <div className="p-4 bg-rose-50/50 border border-rose-100 rounded-xl">
              <p className="text-[11px] font-black text-rose-900 mb-1 leading-none uppercase">No Corriente</p>
              <p className="text-[15px] text-rose-800 font-semibold">Largo Plazo ({'>'} 1 año)</p>
            </div>
            <div className="p-4 bg-orange-50/50 border border-orange-100 rounded-xl">
              <p className="text-[11px] font-black text-orange-900 mb-1 leading-none uppercase">Corriente</p>
              <p className="text-[15px] text-orange-800 font-semibold">Corto Plazo ({'<'} 1 año)</p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-br from-indigo-600 to-indigo-700 p-6 rounded-2xl text-white shadow-lg shadow-indigo-100">
        <h3 className="text-lg font-bold mb-3 flex items-center gap-2">
          <Lightbulb size={18} className="text-indigo-200" /> Idea Clave
        </h3>
        <p className="text-indigo-50/90 font-medium leading-relaxed text-sm">
          El <span className="font-bold underline">Patrimonio Neto</span> (Activo - Pasivo) es el valor real de la empresa.
        </p>
      </div>
    </div>
  </div>
);

  const renderUA3 = () => (
    <div className="space-y-4 h-full flex flex-col">
      <div className="flex-1 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-slate-900 mb-5 flex items-center gap-2">
              <ArrowRightLeft className="text-indigo-600" size={20} /> Mecánica: Cuenta "T"
            </h3>
          <div className="border border-indigo-200 rounded-xl overflow-hidden shadow-xl shadow-indigo-100/50">
            <div className="bg-gradient-to-r from-indigo-800 to-indigo-950 text-white p-2 text-center font-black text-[10px] uppercase tracking-widest border-b border-white/10">Nombre de la Cuenta</div>
            <div className="flex bg-white h-32">
              <div className="flex-1 border-r border-slate-100 p-4 relative">
                <p className="text-[10px] font-black text-slate-300 absolute top-2 left-3 uppercase tracking-widest">Debe</p>
                <div className="mt-5 space-y-2">
                  <p className="text-sm font-black text-indigo-600 uppercase">Cargo</p>
                  <p className="text-[13px] text-slate-500 font-bold leading-tight">Activo (+)</p>
                </div>
              </div>
              <div className="flex-1 p-4 relative">
                <p className="text-[10px] font-black text-slate-300 absolute top-2 right-3 uppercase tracking-widest">Haber</p>
                <div className="mt-5 text-right space-y-2">
                  <p className="text-sm font-black text-rose-600 uppercase">Abono</p>
                  <p className="text-[13px] text-slate-500 font-bold leading-tight">Pasivo (+)</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <h4 className="font-bold text-slate-900 mb-4 uppercase tracking-tight text-sm">Resumen Conceptos</h4>
            <div className="space-y-3">
              <div className="flex justify-between text-sm font-bold border-b border-slate-50 pb-1"><span>Cargar</span> <span className="text-indigo-600">DEBE</span></div>
              <div className="flex justify-between text-sm font-bold border-b border-slate-50 pb-1"><span>Abonar</span> <span className="text-rose-600">HABER</span></div>
              <div className="flex justify-between text-sm font-bold"><span>Saldo final</span> <span className="text-slate-400">Debe - Haber</span></div>
            </div>
          </div>
          <div className="bg-gradient-to-br from-indigo-600 to-indigo-700 p-6 rounded-2xl text-white shadow-lg shadow-indigo-100">
            <h3 className="text-sm font-black mb-2 flex items-center gap-2">
              <Lightbulb className="text-indigo-200" size={16} /> Idea Clave
            </h3>
            <p className="text-indigo-100/80 text-sm font-bold leading-relaxed">
              La <span className="text-white font-black underline decoration-indigo-500/50">Partida Doble</span>: toda anotación tiene su contrapartida equilibrada.
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
);

  const renderUA4 = () => (
    <div className="space-y-4 h-full flex flex-col">
      <div className="flex-1 space-y-4">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <h3 className="text-lg font-bold text-slate-900 mb-5 flex items-center gap-2">
            <FileText className="text-orange-600" size={18} /> Estructura del PGC
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
            {[
              { tag: '01', title: 'Marco', desc: 'Principios' },
              { tag: '02', title: 'Normas', desc: 'Valoración' },
              { tag: '03', title: 'Cuentas', desc: 'Modelos' },
              { tag: '04', title: 'Cuadro', desc: 'Códigos' }
            ].map(item => (
              <div key={item.tag} className="bg-slate-50 p-4 rounded-xl border border-slate-200 relative overflow-hidden group hover:border-orange-200 transition-all">
                <span className="text-3xl font-black text-slate-100 absolute -top-1 -right-1 group-hover:text-orange-100/50 transition-colors uppercase">{item.tag}</span>
                <h4 className="text-xs font-black text-slate-900 mb-1 relative uppercase">{item.title}</h4>
                <p className="text-[10px] text-slate-500 leading-tight relative font-bold uppercase tracking-tight">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-gradient-to-br from-indigo-600 to-indigo-700 text-white p-6 rounded-2xl shadow-xl shadow-indigo-100">
          <h3 className="text-xs font-black mb-4 flex items-center gap-2 text-indigo-200 uppercase tracking-widest">
            <Zap className="text-indigo-300" size={18} /> Principios Fundamentales
          </h3>
          <div className="space-y-4">
            {[
              { t: 'Devengo', d: 'Registrar gastos/ingresos cuando ocurren, no al pagar/cobrar.' },
              { t: 'Prudencia', d: 'Contabilizar riesgos probables pero solo beneficios ciertos.' }
            ].map(p => (
              <div key={p.t} className="flex items-start gap-3 border-l border-indigo-500/30 pl-3">
                <div>
                  <p className="font-bold text-white text-[15px]">{p.t}</p>
                  <p className="text-xs text-indigo-200/70 font-medium leading-relaxed">{p.d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-br from-indigo-600 to-indigo-700 p-6 rounded-2xl text-white shadow-lg shadow-indigo-100">
          <h3 className="text-lg font-bold mb-3 flex items-center gap-2">
            <Lightbulb size={18} className="text-indigo-200" /> Idea Clave
          </h3>
          <p className="text-indigo-50/90 font-medium leading-relaxed text-[15px]">
            El PGC garantiza que la información financiera sea <span className="font-bold underline text-white">homogénea y comparable</span>.
          </p>
        </div>
      </div>
    </div>
  </div>
);

  const renderUA5 = () => (
    <div className="space-y-4 h-full flex flex-col">
      <div className="flex-1 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
              <Target className="text-indigo-600" size={20} /> UA5: Compras y Gastos
            </h3>
          <ul className="text-slate-700 space-y-3 font-medium">
            <li className="flex items-start gap-3">
              <ChevronRight size={16} className="text-indigo-400 mt-1 shrink-0" />
              <span className="text-[15px]"><span className="font-bold text-indigo-600">Compras:</span> Adquisición de bienes destinados a la venta o producción.</span>
            </li>
            <li className="flex items-start gap-3">
              <ChevronRight size={16} className="text-indigo-400 mt-1 shrink-0" />
              <span className="text-[15px]"><span className="font-bold text-indigo-600">Gastos:</span> Consumos operativos que reducen el patrimonio neto.</span>
            </li>
          </ul>
        </div>

        <div className="bg-gradient-to-br from-indigo-600 to-indigo-700 p-6 rounded-2xl text-white shadow-lg shadow-indigo-100">
          <h3 className="text-lg font-bold mb-3 flex items-center gap-2">
            <Lightbulb size={20} className="text-indigo-200" /> Regla de Oro
          </h3>
          <p className="text-indigo-50/90 font-medium leading-relaxed text-[15px]">
            Las Compras y Gastos se registran habitualmente en el <span className="font-bold underline text-white">DEBE</span> al aumentar el gasto.
          </p>
        </div>
      </div>
    </div>
  </div>
);

  const renderUA6 = () => (
    <div className="space-y-6 h-full flex flex-col">
      <div className="flex-1 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-slate-900 mb-2 flex items-center gap-2">
              <Target className="text-indigo-600" size={18} /> Definición
            </h3>
          <p className="text-slate-700 font-medium leading-relaxed text-[15px]">
            Los ingresos son incrementos en el patrimonio neto de la empresa, derivados de aumentos de activos sin contrapartida directa.
          </p>
        </div>

        <div className="bg-gradient-to-br from-indigo-600 to-indigo-700 p-6 rounded-2xl text-white shadow-lg shadow-indigo-100">
          <h3 className="text-lg font-bold mb-2 flex items-center gap-2">
            <Lightbulb size={18} className="text-indigo-200" /> Idea Clave
          </h3>
          <p className="text-indigo-50/90 font-medium leading-relaxed text-[15px]">
            Los ingresos se reconocen cuando se transfieren los riesgos y beneficios del bien o servicio y pueden valorarse de forma fiable.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white p-6 rounded-2xl border border-slate-200">
          <h4 className="font-bold text-slate-900 mb-4 bg-slate-50 px-4 py-1.5 rounded-lg inline-block text-[10px] uppercase tracking-widest text-indigo-600">Tipos (Grupo 7 PGC)</h4>
          <ul className="text-[15px] text-slate-600 space-y-2 font-medium">
            {['Ventas', 'Variación de existencias', 'Trabajos realizados', 'Subvenciones', 'Otros ingresos', 'Ingresos financieros', 'Beneficios extraordinarios'].map(item => (
              <li key={item} className="flex items-start gap-2"><ChevronRight size={14} className="text-indigo-400 shrink-0 mt-1" /> {item}</li>
            ))}
          </ul>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200">
          <h4 className="font-bold text-slate-900 mb-4 bg-slate-50 px-4 py-1.5 rounded-lg inline-block text-[10px] uppercase tracking-widest text-emerald-600">Reconocimiento</h4>
          <ul className="text-[15px] text-slate-600 space-y-2 font-medium">
            {['Transferencia de riesgos y beneficios', 'No control del bien vendido', 'Valoración fiable', 'Probabilidad de cobro'].map(item => (
              <li key={item} className="flex items-start gap-2"><ChevronRight size={14} className="text-emerald-400 shrink-0 mt-1" /> {item}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className="bg-gradient-to-br from-indigo-800 to-indigo-950 p-6 rounded-2xl border border-indigo-800 shadow-xl overflow-hidden relative">
        <div className="absolute top-0 right-0 p-4 opacity-[0.03]">
          <ArrowRightLeft size={80} className="text-white" />
        </div>
        <h4 className="text-white font-bold text-lg mb-4 flex items-center gap-2">
          <Calculator className="text-indigo-400" size={20} /> Asiento Contable
        </h4>
        <p className="text-indigo-200/70 text-sm mb-4 leading-relaxed">
          Los ingresos se registran en el <span className="text-white font-black underline decoration-indigo-500/50">HABER</span>, con contrapartida en:
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="bg-white/5 p-4 rounded-xl border border-white/10">
            <p className="text-indigo-300 font-black text-[10px] uppercase tracking-widest mb-1">Activo (+)</p>
            <p className="text-white font-bold text-sm">Clientes</p>
          </div>
          <div className="bg-white/5 p-4 rounded-xl border border-white/10">
            <p className="text-indigo-300 font-black text-[10px] uppercase tracking-widest mb-1">Activo (+)</p>
            <p className="text-white font-bold text-sm">Caja</p>
          </div>
          <div className="bg-white/5 p-4 rounded-xl border border-white/10">
            <p className="text-indigo-300 font-black text-[10px] uppercase tracking-widest mb-1">Activo (+)</p>
            <p className="text-white font-bold text-sm">Bancos</p>
          </div>
        </div>
      </div>
    </div>
  </div>
);

  const renderUA7 = () => (
    <div className="space-y-6 h-full flex flex-col">
      <div className="flex-1 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-slate-900 mb-2 flex items-center gap-2">
              <Target className="text-indigo-600" size={18} /> Definición
            </h3>
          <p className="text-slate-700 font-medium leading-relaxed text-[14px]">
            Las <span className="text-indigo-600 font-bold">existencias</span> representan una parte importante del activo corriente. Son bienes destinados a la venta o utilizados en el proceso productivo.
          </p>
        </div>

        <div className="bg-gradient-to-br from-indigo-600 to-indigo-700 p-6 rounded-2xl text-white shadow-lg shadow-indigo-100">
          <h3 className="text-lg font-bold mb-2 flex items-center gap-2">
            <Lightbulb size={18} className="text-indigo-200" /> Idea Clave
          </h3>
          <p className="text-indigo-50/90 font-medium leading-relaxed text-[14px]">
            Las existencias <span className="text-white font-bold underline">no funcionan</span> a lo largo del ejercicio. Se actualizan solo en dos momentos: inicio (1 de enero) y cierre (31 de diciembre).
          </p>
        </div>
      </div>

      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
        <h3 className="text-lg font-bold text-slate-900 mb-5 flex items-center gap-2">
          <Layers className="text-emerald-600" size={18} /> Clasificación (Grupo 3)
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {[
            { c: '30', t: 'Comerciales', d: 'Mercaderías' },
            { c: '31', t: 'Mat. Primas', d: 'Materias Primas' },
            { c: '34', t: 'P. Semitermin.', d: 'Productos semit.' },
            { c: '35', t: 'P. Terminados', d: 'Productos term.' }
          ].map(item => (
            <div key={item.c} className="bg-slate-50 p-4 rounded-xl border border-slate-200 relative overflow-hidden group">
              <h4 className="text-xs font-black text-slate-900 mb-1 relative uppercase">{item.t}</h4>
              <p className="text-[10px] text-slate-500 leading-tight relative font-medium italic">{item.d}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white p-6 rounded-2xl border border-slate-200">
          <h4 className="font-bold text-slate-900 mb-4 bg-slate-50 px-4 py-1.5 rounded-lg inline-block text-[10px] uppercase tracking-widest text-indigo-600">Valoración</h4>
          <ul className="text-[13px] text-slate-600 space-y-3 font-medium">
            <li className="flex items-start gap-2">
              <ChevronRight size={16} className="text-indigo-400 mt-0.5 shrink-0" />
              <span><span className="font-bold">Inicial:</span> Coste de adquisición o coste de producción.</span>
            </li>
            <li className="flex items-start gap-2">
              <ChevronRight size={16} className="text-indigo-400 mt-0.5 shrink-0" />
              <span><span className="font-bold">Posterior:</span> Correcciones si Valor Neto Realizable {"<"} Coste.</span>
            </li>
          </ul>
        </div>

        <div className="bg-gradient-to-br from-indigo-800 to-indigo-950 p-6 rounded-2xl text-white shadow-xl shadow-indigo-200/20 relative overflow-hidden">
          <h4 className="font-bold text-white mb-4 bg-white/10 px-4 py-1.5 rounded-lg inline-block text-[10px] uppercase tracking-widest">Cuentas Variación</h4>
          <div className="space-y-3">
            <div className="p-3 bg-white/5 rounded-xl border border-white/10">
              <p className="text-[10px] font-black text-indigo-400 uppercase tracking-widest mb-1">Subgrupo 61 (Compras)</p>
              <p className="text-xs text-indigo-100/60 font-medium">Variación de mercaderías, materias primas...</p>
            </div>
            <div className="p-3 bg-white/5 rounded-xl border border-white/10">
              <p className="text-[10px] font-black text-emerald-400 uppercase tracking-widest mb-1">Subgrupo 71 (Ventas)</p>
              <p className="text-xs text-emerald-100/60 font-medium">Variación de prod. en curso, semiterminados...</p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
        <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2 uppercase tracking-tight">
          <Calculator className="text-indigo-600" size={18} /> Proceso de Regularización
        </h3>
        <div className="space-y-4">
          <div className="flex gap-4 items-start p-4 bg-slate-50 rounded-2xl border border-slate-100">
            <div className="w-8 h-8 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center font-black shrink-0">1</div>
            <div>
              <p className="font-bold text-slate-900 text-sm">Dar de baja existencias iniciales</p>
              <p className="text-xs text-slate-600 mt-1 font-medium italic">Asiento: Variación a Existencias</p>
            </div>
          </div>
          <div className="flex gap-4 items-start p-4 bg-slate-50 rounded-2xl border border-slate-100">
            <div className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center font-black shrink-0">2</div>
            <div>
              <p className="font-bold text-slate-900 text-sm">Dar de alta existencias finales</p>
              <p className="text-xs text-slate-600 mt-1 font-medium italic">Asiento: Existencias a Variación</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

  const renderUA8 = () => (
    <div className="space-y-6 h-full flex flex-col">
      <div className="flex-1 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-slate-900 mb-2 flex items-center gap-2">
              <Target className="text-indigo-600" size={18} /> Definición
            </h3>
          <p className="text-slate-700 font-medium leading-relaxed text-[15px]">
            El <span className="text-indigo-600 font-bold">IVA</span> es un tributo indirecto que grava el consumo, las entregas de bienes y las prestaciones de servicios.
          </p>
        </div>

        <div className="bg-gradient-to-br from-indigo-600 to-indigo-700 p-6 rounded-2xl text-white shadow-lg shadow-indigo-100">
          <h3 className="text-lg font-bold mb-2 flex items-center gap-2">
            <Lightbulb size={18} className="text-indigo-200" /> Idea Clave
          </h3>
          <p className="text-indigo-50/90 font-medium leading-relaxed text-[15px]">
            El empresario actúa como <span className="text-white font-bold underline">intermediario y recaudador</span> entre el consumidor final y la Agencia Tributaria (AEAT).
          </p>
        </div>
      </div>

      <div className="bg-white p-6 rounded-2xl border border-slate-200">
        <h4 className="font-bold text-slate-900 mb-4 bg-slate-50 px-4 py-1.5 rounded-lg inline-block text-[10px] uppercase tracking-widest text-indigo-600">Factores y Conceptos del Impuesto</h4>
        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-2">
          {[
            { t: 'Hecho Imp.', d: 'Operación sujeta' },
            { t: 'Sujeto Pasivo', d: 'Empresario' },
            { t: 'Contribuyente', d: 'Cliente final' },
            { t: 'Devengo', d: 'Nacimiento de Oblig.' },
            { t: 'Base Imp.', d: 'Valor Económico' },
            { t: 'Tipo', d: '21%, 10%, 4%' },
            { t: 'Cuota', d: 'Resultado Final' }
          ].map(f => (
            <div key={f.t} className="bg-slate-50 p-3 rounded-xl border border-slate-200 text-center">
              <p className="text-[9px] font-black text-slate-400 uppercase leading-none mb-1">{f.t}</p>
              <p className="text-[11px] font-bold text-slate-700 leading-tight">{f.d}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white p-6 rounded-2xl border border-slate-200">
        <h4 className="font-bold text-slate-900 mb-4 bg-slate-50 px-4 py-1.5 rounded-lg inline-block text-[10px] uppercase tracking-widest text-orange-600">IGIC (Canarias)</h4>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { t: 'Tipo 0%', d: '1ª Necesidad' },
            { t: 'Reduc. 3%', d: 'Textil/Químico' },
            { t: 'General 7%', d: 'Servicios' },
            { t: 'Inc. 13,5%', d: 'Lujo/Tabaco' }
          ].map(f => (
            <div key={f.t} className="bg-orange-50/30 p-3 rounded-xl border border-orange-100/50 text-center">
              <p className="text-[10px] font-black text-orange-600 uppercase mb-1">{f.t}</p>
              <p className="text-[10px] font-bold text-slate-700 leading-tight">{f.d}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white p-6 rounded-2xl border border-slate-200">
          <h4 className="font-bold text-slate-900 mb-4 bg-slate-50 px-4 py-1.5 rounded-lg inline-block text-[10px] uppercase tracking-widest text-emerald-600 text-center w-full">IVA Soportado vs Repercutido</h4>
          <div className="space-y-4">
            <div className="p-4 bg-indigo-50/50 border border-indigo-100 rounded-xl">
              <p className="text-[11px] font-black text-indigo-900 mb-1 leading-none uppercase">IVA Soportado</p>
              <p className="text-sm font-semibold text-indigo-800">Se paga en compras/gastos. Es un <span className="underline">DERECHO DE DEDUCCIÓN</span> (Activo).</p>
            </div>
            <div className="p-4 bg-rose-50/50 border border-rose-100 rounded-xl">
              <p className="text-[11px] font-black text-rose-900 mb-1 leading-none uppercase">IVA Repercutido</p>
              <p className="text-sm font-semibold text-rose-800">Se cobra en ventas/ingresos. Es una <span className="underline">OBLIGACIÓN DE PAGO</span> (Pasivo).</p>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-indigo-800 to-indigo-950 p-6 rounded-2xl text-white shadow-xl shadow-indigo-200/20 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-[0.03]">
            <Calculator size={80} className="text-white" />
          </div>
          <h4 className="font-bold text-white mb-4 bg-white/10 px-4 py-1.5 rounded-lg inline-block text-[10px] uppercase tracking-widest">Liquidación del Impuesto</h4>
          <p className="text-sm text-indigo-300 mb-4 font-medium italic">Fórmula: IVA Repercutido - IVA Soportado</p>
          <div className="space-y-4">
            <div className="relative pl-3 border-l-2 border-rose-500">
              <p className="text-[11px] font-black text-rose-400 uppercase tracking-widest mb-1">Si Resultado {">"} 0 (A INGRESAR)</p>
              <p className="text-xs text-indigo-100/60 font-medium">Obligación con Hacienda: <span className="text-white font-bold">HP Acreedora por IVA</span></p>
            </div>
            <div className="relative pl-3 border-l-2 border-emerald-500">
              <p className="text-[11px] font-black text-emerald-400 uppercase tracking-widest mb-1">Si Resultado {"<"} 0 (A COMPENSAR)</p>
              <p className="text-xs text-indigo-100/60 font-medium">Derecho frente a Hacienda: <span className="text-white font-bold">HP Deudora por IVA</span></p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

  const renderUA9 = () => (
    <div className="space-y-6 h-full flex flex-col">
      <div className="flex-1 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-slate-900 mb-2 flex items-center gap-2">
              <Target className="text-indigo-600" size={18} /> Definición
            </h3>
          <p className="text-slate-700 font-medium leading-relaxed text-[15px]">
            Los <span className="text-indigo-600 font-bold">derechos de cobro</span> son créditos que la empresa tiene para recibir dinero u otros activos. Se registran en el <span className="text-indigo-600 font-bold">Activo Corriente</span>.
          </p>
        </div>

        <div className="bg-gradient-to-br from-indigo-600 to-indigo-700 p-6 rounded-2xl text-white shadow-lg shadow-indigo-100">
          <h3 className="text-lg font-bold mb-2 flex items-center gap-2">
            <Lightbulb size={18} className="text-indigo-200" /> Idea Clave
          </h3>
          <p className="text-indigo-50/90 font-medium leading-relaxed text-[15px]">
            Diferencia clave: El <span className="text-white font-bold underline">Cliente</span> surge de la actividad principal, mientras que el <span className="text-white font-bold underline">Deudor</span> surge de actividades ajenas al tráfico habitual.
          </p>
        </div>
      </div>

      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
        <h3 className="text-lg font-bold text-slate-900 mb-5 flex items-center gap-2">
          <FileText className="text-emerald-600" size={18} /> Clasificación de Créditos
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-[13px]">
          <div className="space-y-3">
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
              <h4 className="font-bold text-slate-900 mb-2 uppercase tracking-tight text-[11px] text-indigo-600">Comerciales (Subgrupo 43)</h4>
              <ul className="space-y-1.5 text-slate-600 font-medium">
                <li>• Clientes</li>
                <li>• Clientes, efectos a cobrar</li>
                <li>• Clientes de dudoso cobro</li>
              </ul>
            </div>
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
              <h4 className="font-bold text-slate-900 mb-2 uppercase tracking-tight text-[11px] text-orange-600">AAPP (Subgrupo 47)</h4>
              <ul className="space-y-1.5 text-slate-600 font-medium">
                <li>• Hacienda Pública, deudora</li>
                <li>• Organismos de la SS, deudores</li>
              </ul>
            </div>
          </div>
          <div className="space-y-3">
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
              <h4 className="font-bold text-slate-900 mb-2 uppercase tracking-tight text-[11px] text-emerald-600">No Comerciales (Subgrupo 44)</h4>
              <ul className="space-y-1.5 text-slate-600 font-medium">
                <li>• Deudores</li>
                <li>• Deudores de dudoso cobro</li>
                <li>• Anticipos de remuneraciones (Personal)</li>
              </ul>
            </div>
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
              <h4 className="font-bold text-slate-900 mb-2 uppercase tracking-tight text-[11px] text-slate-500">Otras Inversiones</h4>
              <ul className="space-y-1.5 text-slate-600 font-medium">
                <li>• Créditos C.P. por enajenación de inmovilizado</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

  const renderUA10 = () => (
    <div className="space-y-6 h-full flex flex-col">
      <div className="flex-1 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-indigo-600 p-5 rounded-2xl text-white shadow-xl flex items-center justify-between">
            <div>
              <h3 className="text-lg font-black mb-1 leading-tight flex items-center gap-2">
                <CheckCircle2 size={20} className="text-indigo-200" /> Cuestionario UA10
              </h3>
              <p className="text-indigo-100 text-[10px] font-medium opacity-80">Impuesto sobre beneficios y cuentas anuales</p>
            </div>
            <button 
              onClick={() => onNavigate?.('statements-quiz')}
              className="px-4 py-2 bg-white text-indigo-600 rounded-lg font-black text-[9px] uppercase tracking-widest hover:bg-slate-50 transition-all active:scale-95"
            >
              Comenzar
            </button>
          </div>
          <div className="bg-emerald-600 p-5 rounded-2xl text-white shadow-xl flex items-center justify-between">
            <div>
              <h3 className="text-lg font-black mb-1 leading-tight flex items-center gap-2">
                <PenTool size={20} className="text-emerald-200" /> Práctica de Cierre
              </h3>
              <p className="text-emerald-100 text-[10px] font-medium opacity-80">Liquidación del IS y Cuentas Anuales</p>
            </div>
            <button 
              onClick={() => onNavigate?.('practices-hub', 'UA10')}
              className="px-4 py-2 bg-white text-emerald-600 rounded-lg font-black text-[9px] uppercase tracking-widest hover:bg-slate-50 transition-all active:scale-95"
            >
              Ir a Prácticas
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-slate-900 mb-2 flex items-center gap-2">
              <Target className="text-indigo-600" size={18} /> Definición
            </h3>
          <p className="text-slate-700 font-medium leading-relaxed text-[15px]">
            El <span className="text-indigo-600 font-bold">Impuesto sobre Sociedades (IS)</span> es un tributo directo y personal que grava la renta real de las personas jurídicas.
          </p>
        </div>

        <div className="bg-gradient-to-br from-indigo-600 to-indigo-700 p-6 rounded-2xl text-white shadow-lg shadow-indigo-100">
          <h3 className="text-lg font-bold mb-2 flex items-center gap-2">
            <Lightbulb size={18} className="text-indigo-200" /> Idea Clave
          </h3>
          <p className="text-indigo-50/90 font-medium leading-relaxed text-[15px]">
            Saldar el resultado contable mediante <span className="text-white font-bold underline">ajustes permanentes y temporales</span> para llegar a la base imponible fiscal.
          </p>
        </div>
      </div>

      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
        <h4 className="font-bold text-slate-900 mb-4 bg-slate-50 px-4 py-1.5 rounded-lg inline-block text-[10px] uppercase tracking-widest text-indigo-600">Esquema de Liquidación</h4>
        <div className="space-y-2 text-[13px] font-medium text-slate-600">
          <div className="flex justify-between items-center p-2 hover:bg-slate-50 rounded-lg transition-colors">
            <span>Resultado Contable (Ingresos - Gastos)</span>
            <ArrowRight size={14} className="text-slate-300" />
          </div>
          <div className="flex justify-between items-center p-2 hover:bg-slate-50 rounded-lg transition-colors border-l-4 border-amber-400">
            <span>(+/-) Diferencias Permanentes y Temporales</span>
            <span className="text-[10px] bg-amber-100 text-amber-700 px-2 py-0.5 rounded font-black">AJUSTES</span>
          </div>
          <div className="flex justify-between items-center p-2 hover:bg-slate-50 rounded-lg transition-colors">
            <span>(-) Bases Imponibles Negativas (Años anteriores)</span>
            <ArrowRight size={14} className="text-slate-300" />
          </div>
          <div className="flex justify-between items-center p-3 bg-indigo-50 text-indigo-900 rounded-xl font-bold">
            <span>= Base Imponible</span>
            <span className="text-xl">Σ</span>
          </div>
          <div className="flex justify-between items-center p-2 hover:bg-slate-50 rounded-lg transition-colors">
            <span>(x) Tipo Impositivo <span className="text-indigo-600">(25% general)</span></span>
            <span className="font-bold">= Cuota Íntegra</span>
          </div>
          <div className="flex justify-between items-center p-3 bg-gradient-to-r from-indigo-600 to-indigo-700 text-white rounded-xl shadow-md">
            <span className="font-black italic">CUOTA DIFERENCIAL (Resultado final)</span>
            <span className="text-[10px] uppercase tracking-widest text-indigo-100/70">A pagar o devolver</span>
          </div>
        </div>
      </div>

      <div className="bg-amber-50 border border-amber-200 p-6 rounded-3xl shadow-sm">
        <h4 className="text-[10px] font-black text-amber-700 uppercase tracking-widest mb-3 flex items-center gap-2">
          <PenTool size={14} /> Caso Práctico: ContaPro, S.L.
        </h4>
        <div className="space-y-4">
          <p className="text-slate-700 text-xs leading-relaxed font-medium italic">
            "ContaPro, S.L. presenta al cierre: RC antes de impuestos 50.000€, DP(+): 2.000€, DT(-): 3.000€, BINs a compensar: 5.000€. Pagos a cuenta: 8.000€."
          </p>
          <div className="flex items-center gap-4">
            <div className="p-3 bg-white rounded-xl border border-amber-100 flex-1">
              <span className="block text-[8px] font-black text-slate-400 uppercase tracking-tight">Resultado Fiscal</span>
              <span className="text-sm font-black text-amber-600">44.000 € (B.I.)</span>
            </div>
            <button 
              onClick={() => onNavigate?.('review-ua10')}
              className="px-5 py-3 bg-amber-600 text-white rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-amber-700 transition-all shadow-md active:scale-95 flex items-center gap-2"
            >
              Resolver Práctica <ChevronRight size={14} />
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white p-6 rounded-2xl border border-slate-200">
          <h4 className="font-bold text-slate-900 mb-4 bg-slate-50 px-4 py-1.5 rounded-lg inline-block text-[10px] uppercase tracking-widest text-emerald-600">Gestión y Plazos</h4>
          <ul className="text-[13px] text-slate-600 space-y-2 font-medium">
            <li className="flex items-center gap-2"><ChevronRight size={14} className="text-emerald-400" /> <span className="font-bold">Presentación:</span> 25 días tras 6 meses post-cierre.</li>
            <li className="flex items-center gap-2"><ChevronRight size={14} className="text-emerald-400" /> <span className="font-bold">Modelo 200:</span> Declaración anual.</li>
            <li className="flex items-center gap-2"><ChevronRight size={14} className="text-emerald-400" /> <span className="font-bold">Modelo 202:</span> Pagos fraccionados.</li>
          </ul>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-200">
          <h4 className="font-bold text-slate-900 mb-4 bg-slate-50 px-4 py-1.5 rounded-lg inline-block text-[10px] uppercase tracking-widest text-indigo-600">Cuentas Clave</h4>
          <ul className="text-[13px] text-slate-600 space-y-2 font-medium">
            <li>• Impuesto sobre beneficios</li>
            <li>• HP retenciones y pagos a cuenta</li>
            <li>• HP acreedora por IS</li>
            <li>• HP deudora por devolución</li>
          </ul>
        </div>
      </div>
    </div>
  </div>
);

  const renderUA11 = () => (
    <div className="space-y-6 h-full flex flex-col">
      <div className="flex-1 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-indigo-600 p-5 rounded-2xl text-white shadow-xl flex items-center justify-between">
            <div>
              <h3 className="text-lg font-black mb-1 leading-tight flex items-center gap-2">
                <CheckCircle2 size={20} className="text-indigo-200" /> Cuestionario UA11
              </h3>
              <p className="text-indigo-100 text-[10px] font-medium opacity-80">Test sobre la constitución de sociedades</p>
            </div>
            <button 
              onClick={() => onNavigate?.('ua11-quiz')}
              className="px-4 py-2 bg-white text-indigo-600 rounded-lg font-black text-[9px] uppercase tracking-widest hover:bg-slate-50 transition-all active:scale-95"
            >
              Comenzar
            </button>
          </div>
          <div className="bg-emerald-600 p-5 rounded-2xl text-white shadow-xl flex items-center justify-between">
            <div>
              <h3 className="text-lg font-black mb-1 leading-tight flex items-center gap-2">
                <PenTool size={20} className="text-emerald-200" /> Práctica de Constitución
              </h3>
              <p className="text-emerald-100 text-[10px] font-medium opacity-80">Registro de aportaciones y capital</p>
            </div>
            <button 
              onClick={() => onNavigate?.('practices-hub', 'UA11')}
              className="px-4 py-2 bg-white text-emerald-600 rounded-lg font-black text-[9px] uppercase tracking-widest hover:bg-slate-50 transition-all active:scale-95"
            >
              Ir a Prácticas
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-slate-900 mb-2 flex items-center gap-2">
              <Building2 className="text-indigo-600" size={18} /> Capital Social
            </h3>
            <p className="text-slate-700 font-medium leading-relaxed text-[14px]">
              Aportaciones realizadas por los socios a cambio de títulos. Se registra en el <span className="text-indigo-600 font-bold">Patrimonio Neto</span> (no es deuda exigible).
            </p>
            <div className="mt-3 bg-slate-50 p-3 rounded-xl border border-slate-100 italic">
               <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Fórmula Clave</p>
               <p className="text-[13px] font-bold text-slate-800">C. Social = Acciones × Valor Nominal</p>
            </div>
          </div>

          <div className="bg-gradient-to-br from-indigo-600 to-indigo-700 p-6 rounded-2xl text-white shadow-lg shadow-indigo-100">
            <h3 className="text-lg font-bold mb-2 flex items-center gap-2">
              <Lightbulb size={18} className="text-indigo-200" /> Idea Clave
            </h3>
            <p className="text-indigo-50/90 font-medium leading-relaxed text-[14px]">
              El capital social actúa como <span className="text-white font-bold underline">garantía frente a acreedores</span>. Cualquier cambio requiere aprobación de la Junta General e inscripción mercantil.
            </p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <h4 className="font-bold text-slate-900 mb-4 bg-slate-50 px-4 py-1.5 rounded-lg inline-block text-[10px] uppercase tracking-widest text-indigo-600">Tipos de Cuentas (según PGC)</h4>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
             <div className="p-4 bg-indigo-50/30 border border-indigo-100 rounded-xl text-center">
                <span className="text-[11px] font-black text-indigo-900 uppercase block mb-1">(100) Capital Social</span>
                <p className="text-[10px] font-bold text-slate-500 italic">S.A., S.L., etc.</p>
             </div>
             <div className="p-4 bg-emerald-50/30 border border-emerald-100 rounded-xl text-center">
                <span className="text-[11px] font-black text-emerald-900 uppercase block mb-1">(101) Fondo Social</span>
                <p className="text-[10px] font-bold text-slate-500 italic">Entidades sin lucro</p>
             </div>
             <div className="p-4 bg-amber-50/30 border border-amber-100 rounded-xl text-center">
                <span className="text-[11px] font-black text-amber-900 uppercase block mb-1">(102) Capital</span>
                <p className="text-[10px] font-bold text-slate-500 italic">Empresario individual</p>
             </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-white p-6 rounded-2xl border border-slate-200">
            <h4 className="font-bold text-slate-900 mb-4 bg-rose-50 px-4 py-1.5 rounded-lg inline-block text-[10px] uppercase tracking-widest text-rose-600">Gastos de Constitución</h4>
            <ul className="text-[13px] text-slate-600 space-y-2 font-medium">
              <li className="flex items-start gap-2"><ChevronRight size={14} className="text-rose-400 mt-1 shrink-0" /> No se activan (PGC 2008).</li>
              <li className="flex items-start gap-2"><ChevronRight size={14} className="text-rose-400 mt-1 shrink-0" /> Se imputan a <span className="font-bold">Patrimonio Neto</span> (113).</li>
              <li className="p-2 bg-rose-50/30 rounded border border-rose-100 text-[10px] font-bold italic">Honorarios, Publicidad lanzamiento, Comisiones, Tributos.</li>
            </ul>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-slate-200">
            <h4 className="font-bold text-slate-900 mb-4 bg-emerald-50 px-4 py-1.5 rounded-lg inline-block text-[10px] uppercase tracking-widest text-emerald-600">Primer Establecimiento</h4>
            <ul className="text-[13px] text-slate-600 space-y-2 font-medium">
              <li className="flex items-start gap-2"><ChevronRight size={14} className="text-emerald-400 mt-1 shrink-0" /> Son gastos del ejercicio.</li>
              <li className="flex items-start gap-2"><ChevronRight size={14} className="text-emerald-400 mt-1 shrink-0" /> Van a <span className="font-bold">Pérdidas y Ganancias</span>.</li>
              <li className="p-2 bg-emerald-50/30 rounded border border-emerald-100 text-[10px] font-bold italic">Estudios mercado, Formación, Puesta en marcha inicial.</li>
            </ul>
          </div>
        </div>

        <div className="bg-slate-900 p-6 rounded-2xl text-white shadow-xl relative overflow-hidden">
           <div className="absolute top-0 right-0 p-4 opacity-[0.03]">
              <Calculator size={80} className="text-white" />
           </div>
           <h4 className="text-white font-bold text-lg mb-4 flex items-center gap-2">
              <Target className="text-indigo-400" size={20} /> Proceso Contable (S.A.)
           </h4>
           <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 text-center">
              <div className="bg-white/5 p-3 rounded-xl border border-white/10">
                 <span className="text-[14px] font-black block">1</span>
                 <p className="text-[10px] text-indigo-300 font-bold uppercase">Emisión</p>
                 <p className="text-[8px] text-white/40">(190) a (194)</p>
              </div>
              <div className="bg-white/5 p-3 rounded-xl border border-white/10">
                 <span className="text-[14px] font-black block">2</span>
                 <p className="text-[10px] text-indigo-300 font-bold uppercase">Aportación</p>
                 <p className="text-[8px] text-white/40">(57), (21)</p>
              </div>
              <div className="bg-white/5 p-3 rounded-xl border border-white/10">
                 <span className="text-[14px] font-black block">3</span>
                 <p className="text-[10px] text-indigo-300 font-bold uppercase">Registro</p>
                 <p className="text-[8px] text-white/40">(194) a (100)</p>
              </div>
              <div className="bg-white/5 p-3 rounded-xl border border-white/10">
                 <span className="text-[14px] font-black block">4</span>
                 <p className="text-[10px] text-indigo-300 font-bold uppercase">Pendientes</p>
                 <p className="text-[8px] text-white/40">(103), (104)</p>
              </div>
           </div>
        </div>
      </div>
    </div>
  );

  const renderUA12 = () => (
    <div className="space-y-6 h-full flex flex-col">
      <div className="flex-1 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-indigo-600 p-5 rounded-2xl text-white shadow-xl flex items-center justify-between">
            <div>
              <h3 className="text-lg font-black mb-1 leading-tight flex items-center gap-2">
                <CheckCircle2 size={20} className="text-indigo-200" /> Cuestionario UA12
              </h3>
              <p className="text-indigo-100 text-[10px] font-medium opacity-80">Test sobre distribución de beneficios</p>
            </div>
            <button 
              onClick={() => onNavigate?.('ua12-quiz')}
              className="px-4 py-2 bg-white text-indigo-600 rounded-lg font-black text-[9px] uppercase tracking-widest hover:bg-slate-50 transition-all active:scale-95"
            >
              Comenzar
            </button>
          </div>
          <div className="bg-emerald-600 p-5 rounded-2xl text-white shadow-xl flex items-center justify-between">
            <div>
              <h3 className="text-lg font-black mb-1 leading-tight flex items-center gap-2">
                <PenTool size={20} className="text-emerald-200" /> Práctica de Reparto
              </h3>
              <p className="text-emerald-100 text-[10px] font-medium opacity-80">Reservas y dividendos</p>
            </div>
            <button 
              onClick={() => onNavigate?.('practices-hub', 'UA12')}
              className="px-4 py-2 bg-white text-emerald-600 rounded-lg font-black text-[9px] uppercase tracking-widest hover:bg-slate-50 transition-all active:scale-95"
            >
              Ir a Prácticas
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-slate-900 mb-2 flex items-center gap-2">
              <PieChart className="text-indigo-600" size={18} /> El Resultado (129)
            </h3>
            <div className="space-y-3">
               <div className="p-3 bg-emerald-50 border border-emerald-100 rounded-xl">
                  <p className="text-[10px] font-black text-emerald-600 uppercase mb-1">Beneficio (Saldo Acreedor)</p>
                  <p className="text-[13px] font-bold text-slate-700">Ingresos {'>'} Gastos. Permite su distribución posterior.</p>
               </div>
               <div className="p-3 bg-rose-50 border border-rose-100 rounded-xl">
                  <p className="text-[10px] font-black text-rose-600 uppercase mb-1">Pérdida (Saldo Deudor)</p>
                  <p className="text-[13px] font-bold text-slate-700">Gastos {'>'} Ingresos. Se traspasa a la cuenta (121).</p>
               </div>
            </div>
          </div>

          <div className="bg-slate-900 p-6 rounded-2xl text-white shadow-lg overflow-hidden relative">
            <div className="absolute top-0 right-0 p-4 opacity-[0.05]">
              <ShieldCheck size={80} className="text-white" />
            </div>
            <h3 className="text-lg font-bold mb-3 flex items-center gap-2">
              <ShieldCheck size={18} className="text-emerald-400" /> Reserva Legal (112)
            </h3>
            <p className="text-slate-300 text-[13px] font-medium leading-relaxed mb-4">
              Es <span className="text-white font-bold underline">obligatoria por ley</span> para todas las sociedades.
            </p>
            <div className="grid grid-cols-2 gap-3 mt-auto">
               <div className="bg-white/10 p-2.5 rounded-xl border border-white/10 text-center">
                  <span className="text-[14px] font-black block">10%</span>
                  <p className="text-[8px] text-white/60 uppercase">Del beneficio anual</p>
               </div>
               <div className="bg-white/10 p-2.5 rounded-xl border border-white/10 text-center">
                  <span className="text-[14px] font-black block">20%</span>
                  <p className="text-[8px] text-white/60 uppercase">Límite Cap. Social</p>
               </div>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <h4 className="font-bold text-slate-900 mb-4 bg-slate-50 px-4 py-1.5 rounded-lg inline-block text-[10px] uppercase tracking-widest text-indigo-600">Opciones de Aplicación</h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
             <div className="flex items-start gap-3 p-4 rounded-xl border border-slate-100 hover:border-indigo-200 transition-colors">
                <div className="w-8 h-8 rounded-lg bg-indigo-50 flex items-center justify-center text-indigo-600 shrink-0">
                   <TrendingUp size={16} />
                </div>
                <div>
                   <p className="text-[12px] font-black text-slate-800">Autofinanciación (Reservas)</p>
                   <p className="text-[10px] text-slate-500">Se reinvierte en la empresa (112, 113, 114).</p>
                </div>
             </div>
             <div className="flex items-start gap-3 p-4 rounded-xl border border-slate-100 hover:border-emerald-200 transition-colors">
                <div className="w-8 h-8 rounded-lg bg-emerald-50 flex items-center justify-center text-emerald-600 shrink-0">
                   <Zap size={16} />
                </div>
                <div>
                   <p className="text-[12px] font-black text-slate-800">Remuneración (Dividendos)</p>
                   <p className="text-[10px] text-slate-500">Reparto de beneficios a los accionistas (526).</p>
                </div>
             </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
           <div className="md:col-span-2 bg-indigo-50 border border-indigo-100 p-6 rounded-2xl">
              <h4 className="text-[11px] font-black text-indigo-900 uppercase tracking-widest mb-3">Limitaciones al Reparto</h4>
              <ul className="space-y-2">
                 <li className="flex items-center gap-2 text-[12px] font-bold text-indigo-800">
                    <CheckCircle2 size={14} /> Solo si el Patrimonio Neto es mayor al Capital Social.
                 </li>
                 <li className="flex items-center gap-2 text-[12px] font-bold text-indigo-800">
                    <CheckCircle2 size={14} /> Obligatoria la compensación de pérdidas anteriores (121).
                 </li>
                 <li className="flex items-center gap-2 text-[12px] font-bold text-indigo-800">
                    <CheckCircle2 size={14} /> Reservas disponibles mayor que gastos de I+D activados.
                 </li>
              </ul>
           </div>
           <div className="bg-white p-5 rounded-2xl border border-slate-200 flex flex-col justify-center">
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1 text-center">Plazo Legal</p>
              <div className="text-center p-3">
                 <span className="text-3xl font-black text-slate-800">6</span>
                 <p className="text-[10px] font-bold text-slate-500 uppercase">Meses desde el cierre</p>
              </div>
           </div>
        </div>
      </div>
    </div>
  );

  const renderUA13 = () => (
    <div className="space-y-6 h-full flex flex-col">
      <div className="flex-1 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-indigo-600 p-5 rounded-2xl text-white shadow-xl flex items-center justify-between">
            <div>
              <h3 className="text-lg font-black mb-1 leading-tight flex items-center gap-2">
                <CheckCircle2 size={20} className="text-indigo-200" /> Cuestionario UA13
              </h3>
              <p className="text-indigo-100 text-[10px] font-medium opacity-80">Test sobre fuentes de financiación</p>
            </div>
            <button 
              onClick={() => onNavigate?.('ua13-quiz')}
              className="px-4 py-2 bg-white text-indigo-600 rounded-lg font-black text-[9px] uppercase tracking-widest hover:bg-slate-50 transition-all active:scale-95"
            >
              Comenzar
            </button>
          </div>
          <div className="bg-emerald-600 p-5 rounded-2xl text-white shadow-xl flex items-center justify-between">
            <div>
              <h3 className="text-lg font-black mb-1 leading-tight flex items-center gap-2">
                <PenTool size={20} className="text-emerald-200" /> Práctica de Préstamos
              </h3>
              <p className="text-emerald-100 text-[10px] font-medium opacity-80">Financiación propia y ajena</p>
            </div>
            <button 
              onClick={() => onNavigate?.('practices-hub', 'UA13')}
              className="px-4 py-2 bg-white text-emerald-600 rounded-lg font-black text-[9px] uppercase tracking-widest hover:bg-slate-50 transition-all active:scale-95"
            >
              Ir a Prácticas
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-5">
              <ArrowDownCircle size={60} className="text-emerald-600" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-2 flex items-center gap-2">
              <ArrowDownCircle className="text-emerald-600" size={18} /> Financiación Propia
            </h3>
            <p className="text-slate-700 font-medium leading-relaxed text-[14px] mb-4">
              Recursos que <span className="text-emerald-600 font-bold underline">no hay que devolver</span>. Proporcionan estabilidad a largo plazo.
            </p>
            <div className="grid grid-cols-2 gap-2">
               <div className="bg-emerald-50 p-3 rounded-xl border border-emerald-100">
                  <p className="text-[9px] font-black text-emerald-600 uppercase mb-1">Externa</p>
                  <p className="text-[11px] font-bold text-slate-700">Aportaciones socios (Capital)</p>
               </div>
               <div className="bg-indigo-50 p-3 rounded-xl border border-indigo-100">
                  <p className="text-[9px] font-black text-indigo-600 uppercase mb-1">Interna</p>
                  <p className="text-[11px] font-bold text-slate-700">Autofinanciación (Reservas)</p>
               </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-5">
              <ArrowUpCircle size={60} className="text-rose-600" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-2 flex items-center gap-2">
              <ArrowUpCircle className="text-rose-600" size={18} /> Financiación Ajena
            </h3>
            <p className="text-slate-700 font-medium leading-relaxed text-[14px] mb-4">
              Recursos de terceros que <span className="text-rose-600 font-bold underline">sí deben devolverse</span> con intereses.
            </p>
            <div className="space-y-2">
               <div className="flex items-center gap-2 text-[12px] font-bold text-slate-700">
                  <span className="w-1.5 h-1.5 rounded-full bg-rose-400"></span> Negociada: Préstamos con bancos.
               </div>
               <div className="flex items-center gap-2 text-[12px] font-bold text-slate-700">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400"></span> Espontánea: Aplazamientos proveedores.
               </div>
            </div>
          </div>
        </div>

        <div className="bg-slate-900 p-6 rounded-2xl text-white shadow-xl relative overflow-hidden">
           <div className="absolute top-0 right-0 p-4 opacity-[0.05]">
              <Coins size={80} className="text-indigo-400" />
           </div>
           <h4 className="text-white font-bold text-lg mb-4 flex items-center gap-2">
              <TrendingUp className="text-indigo-400" size={20} /> Tipos de Autofinanciación
           </h4>
           <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-white/5 p-4 rounded-xl border border-white/10 hover:bg-white/10 transition-colors">
                 <p className="text-[10px] font-black text-indigo-300 uppercase tracking-widest mb-1">Por Mantenimiento</p>
                 <p className="text-[13px] font-medium leading-relaxed text-indigo-50/80">
                    Mantiene el patrimonio. Incluye <span className="text-white font-bold">Amortizaciones</span> y Provisiones. Son gastos deducibles fiscalmente.
                 </p>
              </div>
              <div className="bg-white/5 p-4 rounded-xl border border-white/10 hover:bg-white/10 transition-colors">
                 <p className="text-[10px] font-black text-emerald-300 uppercase tracking-widest mb-1">Por Enriquecimiento</p>
                 <p className="text-[13px] font-medium leading-relaxed text-emerald-50/80">
                    Aumenta el patrimonio mediante la creación de <span className="text-white font-bold">Reservas</span>. No es deducible fiscalmente.
                 </p>
              </div>
           </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200">
          <h4 className="font-bold text-slate-900 mb-4 bg-slate-50 px-4 py-1.5 rounded-lg inline-block text-[10px] uppercase tracking-widest text-indigo-600">Financiación Bancaria y Ayudas</h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
             <div className="space-y-3">
                <p className="text-[11px] font-black text-slate-400 uppercase">Productos Bancarios</p>
                <div className="grid grid-cols-1 gap-2">
                   <div className="text-[12px] font-bold text-slate-700 bg-slate-50 p-2 rounded-lg flex justify-between">
                      <span>Préstamos a plazo</span>
                      <span className="text-indigo-600">L/P</span>
                   </div>
                   <div className="text-[12px] font-bold text-slate-700 bg-slate-50 p-2 rounded-lg flex justify-between">
                      <span>Descuento de efectos</span>
                      <span className="text-rose-600">C/P</span>
                   </div>
                   <div className="text-[12px] font-bold text-slate-700 bg-slate-50 p-2 rounded-lg flex justify-between">
                      <span>Créditos de campaña</span>
                      <span className="text-rose-600">C/P</span>
                   </div>
                </div>
             </div>
             <div className="space-y-3">
                <p className="text-[11px] font-black text-slate-400 uppercase">Subvenciones y Ayudas</p>
                <div className="p-4 bg-amber-50 rounded-xl border border-amber-100">
                   <p className="text-[13px] font-bold text-amber-900 mb-1">Subvenciones de Capital</p>
                   <p className="text-[11px] text-amber-800 leading-tight">
                      Dinero que no se devuelve destinado a inversión en estructura (inmovilizado).
                   </p>
                </div>
                <div className="p-4 bg-emerald-50 rounded-xl border border-emerald-100">
                   <p className="text-[13px] font-bold text-emerald-900 mb-1">Ayudas (Créditos Blandos)</p>
                   <p className="text-[11px] text-emerald-800 leading-tight">
                      Préstamos con intereses muy bajos o condiciones ventajosas.
                   </p>
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderUA14 = () => (
    <div className="space-y-6 h-full flex flex-col">
      <div className="flex-1 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-indigo-600 p-5 rounded-2xl text-white shadow-xl flex items-center justify-between">
            <div>
              <h3 className="text-lg font-black mb-1 leading-tight flex items-center gap-2">
                <CheckCircle2 size={20} className="text-indigo-200" /> Cuestionario UA14
              </h3>
              <p className="text-indigo-100 text-[10px] font-medium opacity-80">Test sobre ampliaciones de capital</p>
            </div>
            <button 
              onClick={() => onNavigate?.('ua14-quiz')}
              className="px-4 py-2 bg-white text-indigo-600 rounded-lg font-black text-[9px] uppercase tracking-widest hover:bg-slate-50 transition-all active:scale-95"
            >
              Comenzar
            </button>
          </div>
          <div className="bg-emerald-600 p-5 rounded-2xl text-white shadow-xl flex items-center justify-between">
            <div>
              <h3 className="text-lg font-black mb-1 leading-tight flex items-center gap-2">
                <PenTool size={20} className="text-emerald-200" /> Práctica de Ampliación
              </h3>
              <p className="text-emerald-100 text-[10px] font-medium opacity-80">Derechos y prima de emisión</p>
            </div>
            <button 
              onClick={() => onNavigate?.('practices-hub', 'UA14')}
              className="px-4 py-2 bg-white text-emerald-600 rounded-lg font-black text-[9px] uppercase tracking-widest hover:bg-slate-50 transition-all active:scale-95"
            >
              Ir a Prácticas
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm relative overflow-hidden">
            <h3 className="text-lg font-bold text-slate-900 mb-2 flex items-center gap-2">
              <UserPlus className="text-indigo-600" size={18} /> Tipos de Emisión
            </h3>
            <div className="space-y-3 mt-4">
               <div className="flex items-center justify-between p-3 bg-slate-50 rounded-xl border border-slate-100">
                  <span className="text-[12px] font-bold text-slate-700">A la par</span>
                  <span className="text-[10px] font-black bg-white px-2 py-1 rounded border border-slate-200 text-slate-500 uppercase">Precio = Valor Nominal</span>
               </div>
               <div className="flex items-center justify-between p-3 bg-indigo-50 border border-indigo-100 rounded-xl">
                  <span className="text-[12px] font-bold text-indigo-900">Sobre la par</span>
                  <span className="text-[10px] font-black bg-white px-2 py-1 rounded border border-indigo-200 text-indigo-600 uppercase">Precio {'>'} Nominal (Prima)</span>
               </div>
               <div className="flex items-center justify-between p-3 bg-emerald-50 border border-emerald-100 rounded-xl">
                  <span className="text-[12px] font-bold text-emerald-900">Liberadas</span>
                  <span className="text-[10px] font-black bg-white px-2 py-1 rounded border border-emerald-200 text-emerald-600 uppercase">Cargo a Reservas</span>
               </div>
            </div>
          </div>

          <div className="bg-indigo-900 p-6 rounded-2xl text-white shadow-lg relative overflow-hidden flex flex-col">
            <div className="absolute top-0 right-0 p-4 opacity-5">
              <ShieldCheck size={80} className="text-white" />
            </div>
            <h3 className="text-lg font-bold mb-3 flex items-center gap-2 text-white">
              <ShieldCheck size={18} className="text-indigo-300" /> Derecho de Suscripción
            </h3>
            <p className="text-indigo-100 text-[13px] font-medium leading-relaxed mb-4">
              Cada socio tiene derecho a suscribir nuevas acciones <span className="text-white font-bold">proporcionalmente</span> a su participación actual.
            </p>
            <div className="mt-auto p-3 bg-white/10 rounded-xl border border-white/10 italic text-[11px] text-indigo-200">
              "Evita la dilución de la participación y del valor de voto del socio antiguo."
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <h4 className="font-bold text-slate-900 mb-4 bg-slate-50 px-4 py-1.5 rounded-lg inline-block text-[10px] uppercase tracking-widest text-indigo-600">Fases del Registro Contable</h4>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
             <div className="p-4 bg-white border border-slate-100 rounded-xl">
                <span className="text-[14px] font-black text-indigo-600 block mb-1">1. Emisión</span>
                <p className="text-[11px] text-slate-500">(190) Acciones emitidas a (194) Capital pendiente.</p>
             </div>
             <div className="p-4 bg-white border border-slate-100 rounded-xl">
                <span className="text-[14px] font-black text-indigo-600 block mb-1">2. Suscripción</span>
                <p className="text-[11px] text-slate-500">Bancos (572) a Acciones emitidas (190).</p>
             </div>
             <div className="p-4 bg-white border border-slate-100 rounded-xl">
                <span className="text-[14px] font-black text-indigo-600 block mb-1">3. Inscripción</span>
                <p className="text-[11px] text-slate-500">Cancelación (194) y registro de (100) y (110).</p>
             </div>
          </div>
        </div>

        <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200">
          <h4 className="text-[11px] font-black text-slate-400 uppercase tracking-widest mb-3">Cuentas Relacionadas</h4>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
             <div className="p-3 bg-white rounded-xl border border-slate-200 shadow-sm text-center">
                <p className="text-[13px] font-black text-slate-800">(100)</p>
                <p className="text-[9px] text-slate-500 font-bold uppercase">Capital Social</p>
             </div>
             <div className="p-3 bg-white rounded-xl border border-slate-200 shadow-sm text-center">
                <p className="text-[13px] font-black text-indigo-600">(110)</p>
                <p className="text-[9px] text-slate-500 font-bold uppercase">Prima Emisión</p>
             </div>
             <div className="p-3 bg-white rounded-xl border border-slate-200 shadow-sm text-center">
                <p className="text-[13px] font-black text-slate-800">(190)</p>
                <p className="text-[9px] text-slate-500 font-bold uppercase">Acciones Emitidas</p>
             </div>
             <div className="p-3 bg-white rounded-xl border border-slate-200 shadow-sm text-center">
                <p className="text-[13px] font-black text-slate-800">(194)</p>
                <p className="text-[9px] text-slate-500 font-bold uppercase">Cap. Pendiente</p>
             </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderUA15 = () => (
    <div className="space-y-6 h-full flex flex-col">
      <div className="flex-1 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-indigo-600 p-5 rounded-2xl text-white shadow-xl flex items-center justify-between">
            <div>
              <h3 className="text-lg font-black mb-1 leading-tight flex items-center gap-2">
                <CheckCircle2 size={20} className="text-indigo-200" /> Cuestionario UA15
              </h3>
              <p className="text-indigo-100 text-[10px] font-medium opacity-80">Test sobre préstamos y pólizas</p>
            </div>
            <button 
              onClick={() => onNavigate?.('ua15-quiz')}
              className="px-4 py-2 bg-white text-indigo-600 rounded-lg font-black text-[9px] uppercase tracking-widest hover:bg-slate-50 transition-all active:scale-95"
            >
              Comenzar
            </button>
          </div>
          <div className="bg-emerald-600 p-5 rounded-2xl text-white shadow-xl flex items-center justify-between">
            <div>
              <h3 className="text-lg font-black mb-1 leading-tight flex items-center gap-2">
                <PenTool size={20} className="text-emerald-200" /> Práctica de Asientos
              </h3>
              <p className="text-emerald-100 text-[10px] font-medium opacity-80">Préstamos, cuotas y pólizas</p>
            </div>
            <button 
              onClick={() => onNavigate?.('practices-hub', 'UA15')}
              className="px-4 py-2 bg-white text-emerald-600 rounded-lg font-black text-[9px] uppercase tracking-widest hover:bg-slate-50 transition-all active:scale-95"
            >
              Ir a Prácticas
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm relative overflow-hidden">
            <h3 className="text-lg font-bold text-slate-900 mb-2 flex items-center gap-2">
              <Landmark className="text-indigo-600" size={18} /> El Préstamo
            </h3>
            <p className="text-slate-700 font-medium leading-relaxed text-[14px]">
              Operación donde la entidad entrega dinero que debe devolverse con intereses. 
              <span className="block mt-2 font-bold text-indigo-600 italic">Amortización = Capital + Intereses</span>
            </p>
            <div className="mt-4 grid grid-cols-2 gap-2">
              <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                <p className="text-[9px] font-black text-slate-400 uppercase mb-1">Componente A</p>
                <p className="text-[10px] font-bold text-slate-700">Capital (Principal)</p>
              </div>
              <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                <p className="text-[9px] font-black text-slate-400 uppercase mb-1">Componente B</p>
                <p className="text-[10px] font-bold text-slate-700">Intereses (Coste)</p>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-indigo-600 to-indigo-700 p-6 rounded-2xl text-white shadow-lg shadow-indigo-100 relative overflow-hidden">
            <h3 className="text-lg font-bold mb-2 flex items-center gap-2">
              <Lightbulb size={18} className="text-indigo-200" /> Póliza de Crédito
            </h3>
            <p className="text-indigo-50/90 font-medium leading-relaxed text-[14px]">
              Contrato con un <span className="text-white font-bold underline">límite disponible</span>. Solo se pagan intereses por lo realmente utilizado. Ideal para necesidades de liquidez C/P.
            </p>
            <div className="mt-4 flex gap-4">
               <div className="flex items-center gap-2 text-[11px] font-bold">
                  <CheckCircle2 size={14} className="text-indigo-300" /> Flexible
               </div>
               <div className="flex items-center gap-2 text-[11px] font-bold">
                  <CheckCircle2 size={14} className="text-indigo-300" /> Renovable
               </div>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <h4 className="font-bold text-slate-900 mb-4 bg-slate-50 px-4 py-1.5 rounded-lg inline-block text-[10px] uppercase tracking-widest text-indigo-600">Diferencias Préstamo vs Póliza</h4>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
             <div className="p-4 bg-slate-50 rounded-xl border border-slate-100 hover:border-indigo-100 transition-colors">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Disponibilidad</p>
                <p className="text-[11px] font-bold text-slate-700 mb-1"><span className="text-indigo-600">Préstamo:</span> Todo al inicio.</p>
                <p className="text-[11px] font-bold text-slate-700"><span className="text-emerald-600">Póliza:</span> Según necesidad.</p>
             </div>
             <div className="p-4 bg-slate-50 rounded-xl border border-slate-100 hover:border-indigo-100 transition-colors">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Intereses</p>
                <p className="text-[11px] font-bold text-slate-700 mb-1"><span className="text-indigo-600">Préstamo:</span> Por el nominal concedido.</p>
                <p className="text-[11px] font-bold text-slate-700"><span className="text-emerald-600">Póliza:</span> Solo por saldo dispuesto.</p>
             </div>
             <div className="p-4 bg-slate-50 rounded-xl border border-slate-100 hover:border-indigo-100 transition-colors">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Estructura</p>
                <p className="text-[11px] font-bold text-slate-700 mb-1"><span className="text-indigo-600">Préstamo:</span> Amortización periódica.</p>
                <p className="text-[11px] font-bold text-slate-700"><span className="text-emerald-600">Póliza:</span> Liquidación intereses.</p>
             </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-white p-6 rounded-2xl border border-slate-200">
            <h4 className="font-bold text-slate-900 mb-4 bg-slate-50 px-4 py-1.5 rounded-lg inline-block text-[10px] uppercase tracking-widest text-indigo-600 text-center w-full">Comisiones y Gastos</h4>
            <div className="grid grid-cols-2 gap-4">
               <div>
                  <p className="text-[10px] font-black text-slate-400 uppercase mb-2">Préstamo</p>
                  <ul className="text-[11px] text-slate-600 space-y-1.5 font-bold">
                     <li className="flex items-center gap-2"><ChevronRight size={12} className="text-indigo-400" /> Estudio y Apertura</li>
                     <li className="flex items-center gap-2"><ChevronRight size={12} className="text-indigo-400" /> Novación / Modif.</li>
                     <li className="flex items-center gap-2"><ChevronRight size={12} className="text-indigo-400" /> Cancelación Ant.</li>
                  </ul>
               </div>
               <div>
                  <p className="text-[10px] font-black text-slate-400 uppercase mb-2">Póliza</p>
                  <ul className="text-[11px] text-slate-600 space-y-1.5 font-bold">
                     <li className="flex items-center gap-2"><ChevronRight size={12} className="text-emerald-400" /> No disponibilidad</li>
                     <li className="flex items-center gap-2"><ChevronRight size={12} className="text-emerald-400" /> Excedido de límite</li>
                     <li className="flex items-center gap-2"><ChevronRight size={12} className="text-emerald-400" /> Renovación anual</li>
                  </ul>
               </div>
            </div>
          </div>

          <div className="bg-slate-900 p-6 rounded-2xl text-white shadow-xl relative overflow-hidden">
            <h4 className="font-bold text-white mb-4 bg-white/10 px-4 py-1.5 rounded-lg inline-block text-[10px] uppercase tracking-widest">Esquema Contable</h4>
            <div className="space-y-4">
              <div className="relative pl-3 border-l-2 border-indigo-500">
                <p className="text-[11px] font-black text-indigo-400 uppercase tracking-widest mb-1">1. Registro Inicial</p>
                <p className="text-xs text-indigo-100/60 font-medium">Bancos (572) a Deudas L/P (170) o C/P (520)</p>
              </div>
              <div className="relative pl-3 border-l-2 border-emerald-500">
                <p className="text-[11px] font-black text-emerald-400 uppercase tracking-widest mb-1">2. Pago Cuota Mensual</p>
                <p className="text-xs text-indigo-100/60 font-medium">Deuda (Ppal) + Intereses (662) a Bancos (572)</p>
              </div>
              <div className="relative pl-3 border-l-2 border-amber-500">
                <p className="text-[11px] font-black text-amber-400 uppercase tracking-widest mb-1">3. Póliza de Crédito</p>
                <p className="text-xs text-indigo-100/60 font-medium">Intereses (6623) y Comisiones (626) a Póliza (5201)</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderUA16 = () => (
    <div className="space-y-6 h-full flex flex-col">
      <div className="flex-1 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-indigo-600 p-5 rounded-2xl text-white shadow-xl flex items-center justify-between">
            <div>
              <h3 className="text-lg font-black mb-1 leading-tight flex items-center gap-2">
                <CheckCircle2 size={20} className="text-indigo-200" /> Cuestionario UA16
              </h3>
              <p className="text-indigo-100 text-[10px] font-medium opacity-80">Test sobre arrendamiento financiero</p>
            </div>
            <button 
              onClick={() => onNavigate?.('ua16-quiz')}
              className="px-4 py-2 bg-white text-indigo-600 rounded-lg font-black text-[9px] uppercase tracking-widest hover:bg-slate-50 transition-all active:scale-95"
            >
              Comenzar
            </button>
          </div>
          <div className="bg-emerald-600 p-5 rounded-2xl text-white shadow-xl flex items-center justify-between">
            <div>
              <h3 className="text-lg font-black mb-1 leading-tight flex items-center gap-2">
                <PenTool size={20} className="text-emerald-200" /> Práctica de Asientos
              </h3>
              <p className="text-emerald-100 text-[10px] font-medium opacity-80">Registro de arrendamiento financiero</p>
            </div>
            <button 
              onClick={() => onNavigate?.('practices-hub', 'UA16')}
              className="px-4 py-2 bg-white text-emerald-600 rounded-lg font-black text-[9px] uppercase tracking-widest hover:bg-slate-50 transition-all active:scale-95"
            >
              Ir a Prácticas
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm relative overflow-hidden">
            <h3 className="text-lg font-bold text-slate-900 mb-2 flex items-center gap-2">
              <Calculator className="text-indigo-600" size={18} /> El Leasing
            </h3>
            <p className="text-slate-700 font-medium leading-relaxed text-[14px]">
              Contrato de arrendamiento financiero con <span className="text-indigo-600 font-bold underline">opción de compra</span> final mediante el pago de un valor residual.
            </p>
            <div className="mt-4 grid grid-cols-2 gap-2">
              <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-100 italic">
                <p className="text-[10px] font-bold text-slate-500">Muebles: mín. 2 años</p>
              </div>
              <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-100 italic">
                <p className="text-[10px] font-bold text-slate-500">Inmuebles: mín. 10 años</p>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-indigo-700 to-indigo-900 p-6 rounded-2xl text-white shadow-lg relative overflow-hidden">
            <h3 className="text-lg font-bold mb-2 flex items-center gap-2">
              <ShieldCheck size={18} className="text-indigo-300" /> Funcionamiento
            </h3>
            <div className="space-y-2 mt-4 text-[13px] font-medium">
               <p className="flex items-center gap-2"><CheckCircle2 size={14} className="text-indigo-400" /> Uso del bien sin compra inicial</p>
               <p className="flex items-center gap-2"><CheckCircle2 size={14} className="text-indigo-400" /> Pago de cuotas (Capital + Intereses)</p>
               <p className="flex items-center gap-2"><CheckCircle2 size={14} className="text-indigo-400" /> Irrevocable (no cancelación fácil)</p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <h4 className="font-bold text-slate-900 mb-4 bg-slate-50 px-4 py-1.5 rounded-lg inline-block text-[10px] uppercase tracking-widest text-indigo-600">Opciones al Finalizar el Contrato</h4>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
             <div className="p-4 bg-slate-50 rounded-xl border border-slate-100 text-center">
                <span className="text-xl font-black text-slate-300 block mb-1">01</span>
                <p className="text-[12px] font-bold text-slate-700">Devolver el bien</p>
                <p className="text-[9px] text-slate-400 uppercase font-black">Fin de contrato</p>
             </div>
             <div className="p-4 bg-slate-50 rounded-xl border border-slate-100 text-center">
                <span className="text-xl font-black text-slate-300 block mb-1">02</span>
                <p className="text-[12px] font-bold text-slate-700">Renovar contrato</p>
                <p className="text-[9px] text-slate-400 uppercase font-black">Nuevas cuotas</p>
             </div>
             <div className="p-4 bg-indigo-50 border border-indigo-100 rounded-xl text-center">
                <span className="text-xl font-black text-indigo-200 block mb-1">03</span>
                <p className="text-[12px] font-bold text-indigo-900 italic underline">Comprar el bien</p>
                <p className="text-[9px] text-indigo-400 uppercase font-black">Valor Residual</p>
             </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-white p-6 rounded-2xl border border-slate-200">
            <h4 className="font-bold text-slate-900 mb-4 bg-emerald-50 px-4 py-1.5 rounded-lg inline-block text-[10px] uppercase tracking-widest text-emerald-600">Ventajas Fiscales</h4>
            <ul className="text-[11px] text-slate-600 space-y-2.5 font-bold">
               <li className="flex items-center gap-2"><ChevronRight size={14} className="text-emerald-400" /> Cuotas = Gasto deducible fiscalmente</li>
               <li className="flex items-center gap-2"><ChevronRight size={14} className="text-emerald-400" /> Financiación del 100% del bien</li>
               <li className="flex items-center gap-2"><ChevronRight size={14} className="text-emerald-400" /> Evita obsolescencia tecnológica</li>
               <li className="flex items-center gap-2"><ChevronRight size={14} className="text-emerald-400" /> No inmoviliza recursos propios</li>
            </ul>
          </div>

          <div className="bg-slate-900 p-6 rounded-2xl text-white shadow-xl relative overflow-hidden">
            <h4 className="font-bold text-white mb-4 bg-white/10 px-4 py-1.5 rounded-lg inline-block text-[10px] uppercase tracking-widest">Contabilidad del Leasing</h4>
            <div className="space-y-4">
              <div className="relative pl-3 border-l-2 border-indigo-500">
                <p className="text-[11px] font-black text-indigo-400 uppercase tracking-widest mb-1">A) Inicio: Reconocimiento</p>
                <p className="text-xs text-indigo-100/60 font-medium">Inmovilizado (21) a Deuda L/P (174) y C/P (524)</p>
              </div>
              <div className="relative pl-3 border-l-2 border-emerald-500">
                <p className="text-[11px] font-black text-emerald-400 uppercase tracking-widest mb-1">B) Pago de Cuotas</p>
                <p className="text-xs text-indigo-100/60 font-medium">Deuda (524) + Gastos Finan. (662) + IVA (472) a Bancos</p>
              </div>
              <div className="relative pl-3 border-l-2 border-amber-500">
                <p className="text-[11px] font-black text-amber-400 uppercase tracking-widest mb-1">C) Cierre: Amortización</p>
                <p className="text-xs text-indigo-100/60 font-medium">Dotación (681) a Amort. Acumulada (281)</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderUA17 = () => (
    <div className="space-y-6 h-full flex flex-col">
      <div className="flex-1 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-indigo-600 p-5 rounded-2xl text-white shadow-xl flex items-center justify-between">
            <div>
              <h3 className="text-lg font-black mb-1 leading-tight flex items-center gap-2">
                <CheckCircle2 size={20} className="text-indigo-200" /> Cuestionario UA17
              </h3>
              <p className="text-indigo-100 text-[10px] font-medium opacity-80">Test sobre el inmovilizado</p>
            </div>
            <button 
              onClick={() => onNavigate?.('ua17-quiz')}
              className="px-4 py-2 bg-white text-indigo-600 rounded-lg font-black text-[9px] uppercase tracking-widest hover:bg-slate-50 transition-all active:scale-95"
            >
              Comenzar
            </button>
          </div>
          <div className="bg-emerald-600 p-5 rounded-2xl text-white shadow-xl flex items-center justify-between">
            <div>
              <h3 className="text-lg font-black mb-1 leading-tight flex items-center gap-2">
                <PenTool size={20} className="text-emerald-200" /> Práctica de Asientos
              </h3>
              <p className="text-emerald-100 text-[10px] font-medium opacity-80">Registro de inmovilizado y amortización</p>
            </div>
            <button 
              onClick={() => onNavigate?.('practices-hub', 'UA17')}
              className="px-4 py-2 bg-white text-emerald-600 rounded-lg font-black text-[9px] uppercase tracking-widest hover:bg-slate-50 transition-all active:scale-95"
            >
              Ir a Prácticas
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm relative overflow-hidden">
            <h3 className="text-lg font-bold text-slate-900 mb-2 flex items-center gap-2">
              <Layers className="text-indigo-600" size={18} /> El Inmovilizado
            </h3>
            <p className="text-slate-700 font-medium leading-relaxed text-[14px]">
              Formado por elementos del <span className="text-indigo-600 font-bold uppercase tracking-tight">Activo No Corriente</span> (Grupo 2) que sirven a la empresa durante más de un año.
            </p>
            <div className="mt-4 flex gap-2">
              <span className="bg-indigo-50 text-indigo-600 px-2.5 py-1 rounded-lg text-[9px] font-black uppercase tracking-widest border border-indigo-100">Infraestructura</span>
              <span className="bg-slate-50 text-slate-400 px-2.5 py-1 rounded-lg text-[9px] font-black uppercase tracking-widest border border-slate-100">No venta</span>
            </div>
          </div>

          <div className="bg-gradient-to-br from-indigo-700 to-indigo-900 p-6 rounded-2xl text-white shadow-lg relative overflow-hidden">
            <h3 className="text-lg font-bold mb-2 flex items-center gap-2">
              <ShieldCheck size={18} className="text-indigo-300" /> Valoración Inicial
            </h3>
            <div className="space-y-3 mt-4">
               <div className="flex justify-between items-center bg-white/5 p-2 rounded-lg border border-white/10">
                  <span className="text-[11px] font-bold">Precio de Adquisición</span>
                  <ChevronRight size={14} className="text-indigo-400" />
               </div>
               <div className="flex justify-between items-center bg-white/5 p-2 rounded-lg border border-white/10">
                  <span className="text-[11px] font-bold">o Coste de Producción</span>
                  <ChevronRight size={14} className="text-indigo-400" />
               </div>
               <p className="text-[9px] text-indigo-200 mt-2 italic">*Incluye gastos hasta su puesta en funcionamiento (Transporte, Instalación, etc.)</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-white p-6 rounded-2xl border border-slate-200">
            <h4 className="font-bold text-slate-900 mb-4 bg-slate-50 px-4 py-1.5 rounded-lg inline-block text-[10px] uppercase tracking-widest text-indigo-600">Material vs Intangible</h4>
            <div className="space-y-4">
               <div className="p-4 bg-emerald-50 rounded-xl border border-emerald-100 relative group overflow-hidden">
                  <span className="absolute top-1 right-2 text-3xl font-black text-emerald-100/50 group-hover:scale-110 transition-transform">21</span>
                  <p className="text-[12px] font-bold text-emerald-950 mb-1">Inmovilizado Material</p>
                  <p className="text-[10px] text-emerald-700 leading-tight">Bienes tangibles utilizados en la actividad (210, 211, 213, 216, 217...)</p>
               </div>
               <div className="p-4 bg-amber-50 rounded-xl border border-amber-100 relative group overflow-hidden">
                  <span className="absolute top-1 right-2 text-3xl font-black text-amber-100/50 group-hover:scale-110 transition-transform">20</span>
                  <p className="text-[12px] font-bold text-amber-950 mb-1">Inmovilizado Intangible</p>
                  <p className="text-[10px] text-amber-700 leading-tight italic">Activos sin forma física: Investigación, Desarrollo, Patentes, Aplicaciones...</p>
               </div>
            </div>
          </div>

          <div className="bg-slate-900 p-6 rounded-2xl text-white shadow-xl relative overflow-hidden">
            <h4 className="font-bold text-white mb-4 bg-white/10 px-4 py-1.5 rounded-lg inline-block text-[10px] uppercase tracking-widest">Procedimiento Contable</h4>
            <div className="space-y-4">
              <div className="relative pl-3 border-l-2 border-indigo-500">
                <p className="text-[11px] font-black text-indigo-400 uppercase tracking-widest mb-1">A) Adquisición</p>
                <p className="text-xs text-indigo-100/60 font-medium italic underline decoration-indigo-500/30">Debe: (21) Bien + (472) IVA a Haber: (57) Caja/Bancos o (17, 52) Deudas</p>
              </div>
              <div className="relative pl-3 border-l-2 border-emerald-500">
                <p className="text-[11px] font-black text-emerald-400 uppercase tracking-widest mb-1">B) Amortización (Gasto)</p>
                <p className="text-xs text-indigo-100/60 font-medium italic underline decoration-emerald-500/30">Debe: (681) Dotación a Haber: (281) Amort. Acumulada</p>
              </div>
              <div className="relative pl-3 border-l-2 border-rose-500">
                <p className="text-[11px] font-black text-rose-400 uppercase tracking-widest mb-1">C) Baja / Venta</p>
                <p className="text-xs text-indigo-100/60 font-medium italic underline decoration-rose-500/30">Haber: (21) Venta activo. Debe: (281) Elimina amortización. Resultado = Precio - V.C.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200">
          <h4 className="font-bold text-slate-900 mb-4 bg-slate-50 px-4 py-1.5 rounded-lg inline-block text-[10px] uppercase tracking-widest text-indigo-600">Inversiones Inmobiliarias (Subgrupo 22)</h4>
          <p className="text-xs text-slate-500 mb-4">Inmuebles (terrenos y construcciones) no utilizados en la actividad productiva de la empresa.</p>
          <div className="grid grid-cols-2 gap-4">
             <div className="p-3 bg-indigo-50/50 rounded-xl border border-indigo-100 text-center">
                <p className="text-[11px] font-bold text-indigo-900">Rentas</p>
                <p className="text-[9px] text-slate-400 font-medium uppercase tracking-widest">Alquileres</p>
             </div>
             <div className="p-3 bg-indigo-50/50 rounded-xl border border-indigo-100 text-center">
                <p className="text-[11px] font-bold text-indigo-900">Plusvalías</p>
                <p className="text-[9px] text-slate-400 font-medium uppercase tracking-widest">Revalorización</p>
             </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderUA18 = () => (
    <div className="space-y-6 h-full flex flex-col">
      <div className="flex-1 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-indigo-600 p-5 rounded-2xl text-white shadow-xl flex items-center justify-between">
            <div>
              <h3 className="text-lg font-black mb-1 leading-tight flex items-center gap-2">
                <CheckCircle2 size={20} className="text-indigo-200" /> Cuestionario UA18
              </h3>
              <p className="text-indigo-100 text-[10px] font-medium opacity-80">Test sobre subvenciones y donaciones</p>
            </div>
            <button 
              onClick={() => onNavigate?.('ua18-quiz')}
              className="px-4 py-2 bg-white text-indigo-600 rounded-lg font-black text-[9px] uppercase tracking-widest hover:bg-slate-50 transition-all active:scale-95"
            >
              Comenzar
            </button>
          </div>
          <div className="bg-emerald-600 p-5 rounded-2xl text-white shadow-xl flex items-center justify-between">
            <div>
              <h3 className="text-lg font-black mb-1 leading-tight flex items-center gap-2">
                <PenTool size={20} className="text-emerald-200" /> Práctica de Asientos
              </h3>
              <p className="text-emerald-100 text-[10px] font-medium opacity-80">Subvenciones de capital y explotación</p>
            </div>
            <button 
              onClick={() => onNavigate?.('practices-hub', 'UA18')}
              className="px-4 py-2 bg-white text-emerald-600 rounded-lg font-black text-[9px] uppercase tracking-widest hover:bg-slate-50 transition-all active:scale-95"
            >
              Ir a Prácticas
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm relative overflow-hidden">
            <h3 className="text-lg font-bold text-slate-900 mb-2 flex items-center gap-2">
              <Gift className="text-indigo-600" size={18} /> ¿Qué es una Subvención?
            </h3>
            <p className="text-slate-700 font-medium leading-relaxed text-[14px]">
              Ayudas económicas de las Administraciones Públicas para fomentar actividad. <span className="text-indigo-600 font-bold uppercase tracking-tight italic text-[12px]">Dependen de su naturaleza</span> para contabilizarse como ingreso o deuda.
            </p>
          </div>

          <div className="bg-gradient-to-br from-indigo-700 to-indigo-900 p-6 rounded-2xl text-white shadow-lg relative overflow-hidden">
            <h3 className="text-lg font-bold mb-2 flex items-center gap-2">
              <ShieldCheck size={18} className="text-indigo-300" /> Reintegrables vs No
            </h3>
            <div className="space-y-3 mt-4">
               <div className="p-3 bg-red-500/20 rounded-xl border border-red-500/30">
                  <p className="text-[11px] font-black uppercase text-red-200">Reintegrables = PASIVO</p>
                  <p className="text-[10px] text-red-100/70">Se deben devolver si no se cumplen las condiciones.</p>
               </div>
               <div className="p-3 bg-emerald-500/20 rounded-xl border border-emerald-500/30">
                  <p className="text-[11px] font-black uppercase text-emerald-200">No Reintegrables = NETO / INGRESO</p>
                  <p className="text-[10px] text-emerald-100/70">Ya son definitivas (hay acuerdo y se cumplen condiciones).</p>
               </div>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200">
          <h4 className="font-bold text-slate-900 mb-4 bg-slate-50 px-4 py-1.5 rounded-lg inline-block text-[10px] uppercase tracking-widest text-indigo-600">Tipos según su Finalidad</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
             <div>
                <p className="text-[13px] font-black text-slate-900 mb-2 border-b border-indigo-100 pb-1 flex items-center gap-2">
                   <div className="w-2 h-2 rounded-full bg-indigo-500"></div> Subvenciones de CAPITAL
                </p>
                <p className="text-[11px] text-slate-500 leading-relaxed italic mb-3">Financian activos no corrientes (inmovilizado).</p>
                <div className="bg-slate-50 p-3 rounded-xl border border-dashed border-slate-200">
                   <p className="text-[10px] font-bold text-slate-700">Se imputan a ingresos <span className="text-indigo-600">POCO A POCO</span>, en proporción a la amortización del bien.</p>
                </div>
             </div>
             <div>
                <p className="text-[13px] font-black text-slate-900 mb-2 border-b border-emerald-100 pb-1 flex items-center gap-2">
                   <div className="w-2 h-2 rounded-full bg-emerald-500"></div> Subvenciones de EXPLOTACIÓN
                </p>
                <p className="text-[11px] text-slate-500 leading-relaxed italic mb-3">Financian gastos o actividad corriente.</p>
                <div className="bg-slate-50 p-3 rounded-xl border border-dashed border-slate-200">
                   <p className="text-[10px] font-bold text-slate-700">Se registran directamente como <span className="text-emerald-600">INGRESO</span> en el ejercicio de concesión.</p>
                </div>
             </div>
          </div>
        </div>

        <div className="bg-slate-900 p-6 rounded-2xl text-white shadow-xl relative overflow-hidden">
          <h4 className="font-bold text-white mb-4 bg-white/10 px-4 py-1.5 rounded-lg inline-block text-[10px] uppercase tracking-widest">Cuentas y Proceso Contable</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
             <div className="space-y-3">
                <p className="text-[11px] font-black text-indigo-400 uppercase tracking-widest">Cuentas Clave</p>
                <div className="grid grid-cols-2 gap-2">
                   <div className="bg-white/5 p-2 rounded-lg border border-white/10"><p className="text-[9px] font-bold">(130) Sub. Capital</p></div>
                   <div className="bg-white/5 p-2 rounded-lg border border-white/10"><p className="text-[9px] font-bold">(740) Sub. Explotación</p></div>
                   <div className="bg-white/5 p-2 rounded-lg border border-white/10"><p className="text-[9px] font-bold">(746) Traspaso Res.</p></div>
                   <div className="bg-white/5 p-2 rounded-lg border border-white/10"><p className="text-[9px] font-bold">(4708) HP Deudora</p></div>
                </div>
             </div>
             <div className="space-y-4">
                <div className="relative pl-3 border-l-2 border-emerald-500">
                  <p className="text-[11px] font-black text-emerald-400 uppercase mb-1">1. Concesión</p>
                  <p className="text-[10px] text-indigo-100/60 font-medium italic">(4708) HP Deudora a (130) o (740)</p>
                </div>
                <div className="relative pl-3 border-l-2 border-indigo-500">
                  <p className="text-[11px] font-black text-indigo-400 uppercase mb-1">2. Cobro</p>
                  <p className="text-[10px] text-indigo-100/60 font-medium italic">(572) Bancos a (4708) HP Deudora</p>
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderUA19 = () => (
    <div className="space-y-6 h-full flex flex-col">
      <div className="flex-1 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-indigo-600 p-5 rounded-2xl text-white shadow-xl flex items-center justify-between">
            <div>
              <h3 className="text-lg font-black mb-1 leading-tight flex items-center gap-2">
                <CheckCircle2 size={20} className="text-indigo-200" /> Cuestionario UA19
              </h3>
              <p className="text-indigo-100 text-[10px] font-medium opacity-80">Test sobre activos para la venta</p>
            </div>
            <button 
              onClick={() => onNavigate?.('ua19-quiz')}
              className="px-4 py-2 bg-white text-indigo-600 rounded-lg font-black text-[9px] uppercase tracking-widest hover:bg-slate-50 transition-all active:scale-95"
            >
              Comenzar
            </button>
          </div>
          <div className="bg-emerald-600 p-5 rounded-2xl text-white shadow-xl flex items-center justify-between">
            <div>
              <h3 className="text-lg font-black mb-1 leading-tight flex items-center gap-2">
                <PenTool size={20} className="text-emerald-200" /> Práctica de Asientos
              </h3>
              <p className="text-emerald-100 text-[10px] font-medium opacity-80">Reclasificación y ajustes</p>
            </div>
            <button 
              onClick={() => onNavigate?.('practices-hub', 'UA19')}
              className="px-4 py-2 bg-white text-emerald-600 rounded-lg font-black text-[9px] uppercase tracking-widest hover:bg-slate-50 transition-all active:scale-95"
            >
              Ir a Prácticas
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm relative overflow-hidden">
            <h3 className="text-lg font-bold text-slate-900 mb-2 flex items-center gap-2">
              <ArrowRightLeft className="text-indigo-600" size={18} /> Activos no corrientes mantenidos para la venta
            </h3>
            <p className="text-slate-700 font-medium leading-relaxed text-[14px]">
              Activos no corrientes que la empresa decide poner en venta y dejar de usar en su actividad habitual.
            </p>
            <div className="mt-4 flex gap-2">
              <span className="bg-indigo-50 text-indigo-600 px-2.5 py-1 rounded-lg text-[9px] font-black uppercase tracking-widest border border-indigo-100">Venta {'<'} 1 año</span>
              <span className="bg-slate-50 text-slate-400 px-2.5 py-1 rounded-lg text-[9px] font-black uppercase tracking-widest border border-slate-100">Sin Amortizar</span>
            </div>
          </div>

          <div className="bg-gradient-to-br from-indigo-700 to-indigo-900 p-6 rounded-2xl text-white shadow-lg relative overflow-hidden">
            <h3 className="text-lg font-bold mb-2 flex items-center gap-2">
              <ShieldCheck size={18} className="text-indigo-300" /> Requisitos Reclasificación
            </h3>
            <div className="grid grid-cols-2 gap-2 mt-4">
               <div className="bg-white/5 p-2 rounded-lg border border-white/10 text-[9px] font-bold">Disponible Inmediata</div>
               <div className="bg-white/5 p-2 rounded-lg border border-white/10 text-[9px] font-bold">Plan de Venta Activo</div>
               <div className="bg-white/5 p-2 rounded-lg border border-white/10 text-[9px] font-bold">Precio Razonable</div>
               <div className="bg-white/5 p-2 rounded-lg border border-white/10 text-[9px] font-bold">Venta Probable</div>
            </div>
            <p className="text-[9px] text-indigo-200 mt-3 italic">*Pasa de Activo No Corriente a Activo Corriente.</p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200">
          <h4 className="font-bold text-slate-900 mb-4 bg-slate-50 px-4 py-1.5 rounded-lg inline-block text-[10px] uppercase tracking-widest text-indigo-600">Valoración y Ajustes</h4>
          <p className="text-xs text-slate-500 mb-4 italic">Se valoran por el MENOR entre estos dos valores:</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
             <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 text-center">
                <p className="text-[11px] font-black text-slate-400 uppercase mb-1">Opción A</p>
                <p className="text-[14px] font-bold text-slate-900">Valor Contable</p>
             </div>
             <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 text-center">
                <p className="text-[11px] font-black text-slate-400 uppercase mb-1">Opción B</p>
                <p className="text-[14px] font-bold text-slate-900">V. Razonable − Costes Venta</p>
             </div>
          </div>
          <div className="mt-4 p-4 bg-rose-50 rounded-xl border border-rose-100">
             <p className="text-xs font-bold text-rose-900 leading-tight">Si el valor razonable es MENOR, se registra un <span className="text-rose-600">AJUSTE POR PÉRDIDA</span> en Pérdidas y Ganancias.</p>
          </div>
        </div>

        <div className="bg-slate-900 p-6 rounded-2xl text-white shadow-xl relative overflow-hidden">
          <h4 className="font-bold text-white mb-4 bg-white/10 px-4 py-1.5 rounded-lg inline-block text-[10px] uppercase tracking-widest">Resumen Mental Rápido</h4>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
             <div className="text-center">
                <div className="w-8 h-8 bg-indigo-500/20 rounded-lg flex items-center justify-center mx-auto mb-2"><TrendingUp size={16} className="text-indigo-400" /></div>
                <p className="text-[9px] font-black uppercase">Activo Corriente</p>
             </div>
             <div className="text-center">
                <div className="w-8 h-8 bg-rose-500/20 rounded-lg flex items-center justify-center mx-auto mb-2"><Zap size={16} className="text-rose-400" /></div>
                <p className="text-[9px] font-black uppercase">No Amortiza</p>
             </div>
             <div className="text-center">
                <div className="w-8 h-8 bg-emerald-500/20 rounded-lg flex items-center justify-center mx-auto mb-2"><Scale size={16} className="text-emerald-400" /></div>
                <p className="text-[9px] font-black uppercase">Menor Valor</p>
             </div>
             <div className="text-center">
                <div className="w-8 h-8 bg-slate-500/20 rounded-lg flex items-center justify-center mx-auto mb-2"><FileText size={16} className="text-slate-400" /></div>
                <p className="text-[9px] font-black uppercase">Grupo Separado</p>
             </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderUA20 = () => (
    <div className="space-y-6 h-full flex flex-col">
      <div className="flex-1 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-indigo-600 p-5 rounded-2xl text-white shadow-xl flex items-center justify-between">
            <div>
              <h3 className="text-lg font-black mb-1 leading-tight flex items-center gap-2">
                <CheckCircle2 size={20} className="text-indigo-200" /> Cuestionario UA20
              </h3>
              <p className="text-indigo-100 text-[10px] font-medium opacity-80">Test sobre inversiones financieras</p>
            </div>
            <button 
              onClick={() => onNavigate?.('ua20-quiz')}
              className="px-4 py-2 bg-white text-indigo-600 rounded-lg font-black text-[9px] uppercase tracking-widest hover:bg-slate-50 transition-all active:scale-95"
            >
              Comenzar
            </button>
          </div>
          <div className="bg-emerald-600 p-5 rounded-2xl text-white shadow-xl flex items-center justify-between">
            <div>
              <h3 className="text-lg font-black mb-1 leading-tight flex items-center gap-2">
                <PenTool size={20} className="text-emerald-200" /> Práctica de Asientos
              </h3>
              <p className="text-emerald-100 text-[10px] font-medium opacity-80">Compra y valoración de activos</p>
            </div>
            <button 
              onClick={() => onNavigate?.('practices-hub', 'UA20')}
              className="px-4 py-2 bg-white text-emerald-600 rounded-lg font-black text-[9px] uppercase tracking-widest hover:bg-slate-50 transition-all active:scale-95"
            >
              Ir a Prácticas
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm relative overflow-hidden">
            <h3 className="text-lg font-bold text-slate-900 mb-2 flex items-center gap-2">
              <Coins className="text-indigo-600" size={18} /> ¿Qué es una Inversión?
            </h3>
            <p className="text-slate-700 font-medium leading-relaxed text-[14px]">
              Activo adquirido para obtener <span className="text-indigo-600 font-bold">rendimientos</span> (intereses, dividendos) o <span className="text-indigo-600 font-bold">revalorización</span>. <span className="italic">No es para usarlo, es para ganar dinero con él.</span>
            </p>
          </div>

          <div className="bg-gradient-to-br from-indigo-700 to-indigo-900 p-6 rounded-2xl text-white shadow-lg relative overflow-hidden">
            <h3 className="text-lg font-bold mb-2 flex items-center gap-2">
              <ShieldCheck size={18} className="text-indigo-300" /> Tipos de Inversión
            </h3>
            <div className="space-y-3 mt-4">
               <div className="p-3 bg-white/10 rounded-xl border border-white/20">
                  <p className="text-[11px] font-black uppercase text-indigo-200">Renta Fija</p>
                  <p className="text-[10px] text-indigo-100/70">Rentabilidad conocida (Bonos, Letras). <span className="text-indigo-300 font-bold">Generan intereses.</span></p>
               </div>
               <div className="p-3 bg-white/10 rounded-xl border border-white/20">
                  <p className="text-[11px] font-black uppercase text-indigo-200">Renta Variable</p>
                  <p className="text-[10px] text-indigo-100/70">Rentabilidad incierta (Acciones, Fondos). <span className="text-indigo-300 font-bold">Generan dividendos.</span></p>
               </div>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200">
          <h4 className="font-bold text-slate-900 mb-4 bg-slate-50 px-4 py-1.5 rounded-lg inline-block text-[10px] uppercase tracking-widest text-indigo-600">Categorías Contables Principales</h4>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
             <div className="p-4 bg-slate-50 rounded-xl border border-slate-200">
                <p className="text-[11px] font-black text-indigo-600 mb-1">Coste Amortizado</p>
                <p className="text-[10px] text-slate-500 italic mb-2">Valores de deuda para cobrar intereses.</p>
                <p className="text-[9px] font-bold text-slate-700">Se valoran al coste inicial y luego al amortizado.</p>
             </div>
             <div className="p-4 bg-slate-50 rounded-xl border border-slate-200">
                <p className="text-[11px] font-black text-emerald-600 mb-1">Mantenidos para Negociar</p>
                <p className="text-[10px] text-slate-500 italic mb-2">Venta a corto plazo (especulación).</p>
                <p className="text-[9px] font-bold text-slate-700">Valoración posterior a <span className="text-emerald-600">VALOR RAZONABLE</span>.</p>
             </div>
             <div className="p-4 bg-slate-50 rounded-xl border border-slate-200">
                <p className="text-[11px] font-black text-rose-600 mb-1">Activos a Coste</p>
                <p className="text-[10px] text-slate-500 italic mb-2">Acciones sin intención de negociar.</p>
                <p className="text-[9px] font-bold text-slate-700">Coste inicial menos deterioro acumulado.</p>
             </div>
          </div>
        </div>

        <div className="bg-slate-900 p-6 rounded-2xl text-white shadow-xl relative overflow-hidden">
          <h4 className="font-bold text-white mb-4 bg-white/10 px-4 py-1.5 rounded-lg inline-block text-[10px] uppercase tracking-widest">Resumen de Registro</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
             <div className="space-y-3">
                <div className="flex items-center gap-3">
                   <div className="w-8 h-8 rounded-full bg-indigo-500/20 flex items-center justify-center text-indigo-400 font-bold text-xs">1</div>
                   <p className="text-[11px] font-medium text-indigo-100">Compra: Inversión (Debe) a Tesorería (Haber)</p>
                </div>
                <div className="flex items-center gap-3">
                   <div className="w-8 h-8 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-400 font-bold text-xs">2</div>
                   <p className="text-[11px] font-medium text-emerald-100">Gastos: Si es negociación, van a la (669).</p>
                </div>
                <div className="flex items-center gap-3">
                   <div className="w-8 h-8 rounded-full bg-amber-500/20 flex items-center justify-center text-amber-400 font-bold text-xs">3</div>
                   <p className="text-[11px] font-medium text-amber-100">Cierre: Revalorizar o amortizar según categoría.</p>
                </div>
             </div>
             <div className="bg-white/5 p-4 rounded-2xl border border-white/10">
                <p className="text-[10px] font-black uppercase text-indigo-400 mb-2">Ideas Clave</p>
                <ul className="space-y-1">
                   <li className="text-[9px] text-white/70 flex items-center gap-2"><div className="w-1 h-1 bg-indigo-500 rounded-full"></div> Renta fija = Intereses</li>
                   <li className="text-[9px] text-white/70 flex items-center gap-2"><div className="w-1 h-1 bg-indigo-500 rounded-full"></div> Renta variable = Dividendos</li>
                   <li className="text-[9px] text-white/70 flex items-center gap-2"><div className="w-1 h-1 bg-indigo-500 rounded-full"></div> Corto vs Largo plazo es clave</li>
                </ul>
             </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderUA21 = () => (
    <div className="space-y-6 h-full flex flex-col">
      <div className="flex-1 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-indigo-600 p-5 rounded-2xl text-white shadow-xl flex items-center justify-between">
            <div>
              <h3 className="text-lg font-black mb-1 leading-tight flex items-center gap-2">
                <CheckCircle2 size={20} className="text-indigo-200" /> Cuestionario UA21
              </h3>
              <p className="text-indigo-100 text-[10px] font-medium opacity-80">Test sobre créditos concedidos</p>
            </div>
            <button 
              onClick={() => onNavigate?.('ua21-quiz')}
              className="px-4 py-2 bg-white text-indigo-600 rounded-lg font-black text-[9px] uppercase tracking-widest hover:bg-slate-50 transition-all active:scale-95"
            >
              Comenzar
            </button>
          </div>
          <div className="bg-emerald-600 p-5 rounded-2xl text-white shadow-xl flex items-center justify-between">
            <div>
              <h3 className="text-lg font-black mb-1 leading-tight flex items-center gap-2">
                <PenTool size={20} className="text-emerald-200" /> Práctica de Asientos
              </h3>
              <p className="text-emerald-100 text-[10px] font-medium opacity-80">Concesión, intereses y cobro</p>
            </div>
            <button 
              onClick={() => onNavigate?.('practices-hub', 'UA21')}
              className="px-4 py-2 bg-white text-emerald-600 rounded-lg font-black text-[9px] uppercase tracking-widest hover:bg-slate-50 transition-all active:scale-95"
            >
              Ir a Prácticas
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm relative overflow-hidden">
            <h3 className="text-lg font-bold text-slate-900 mb-2 flex items-center gap-2">
              <Handshake className="text-indigo-600" size={18} /> ¿Qué es un Crédito Concedido?
            </h3>
            <p className="text-slate-700 font-medium leading-relaxed text-[14px]">
              Es el derecho de la empresa a <span className="text-indigo-600 font-bold">cobrar dinero</span> de un tercero por haberle prestado fondos. Es una inversión financiera no comercial.
            </p>
            <p className="text-[10px] text-indigo-500 font-bold mt-2 uppercase tracking-wider bg-indigo-50 px-2 py-1 rounded inline-block">
              Empresa presta → Tiene un Activo
            </p>
          </div>

          <div className="bg-gradient-to-br from-indigo-700 to-indigo-900 p-6 rounded-2xl text-white shadow-lg relative overflow-hidden">
            <h3 className="text-lg font-bold mb-2 flex items-center gap-2">
              <ShieldCheck size={18} className="text-indigo-300" /> Clasificación Contable
            </h3>
            <div className="space-y-3 mt-4">
               <div className="p-3 bg-white/10 rounded-xl border border-white/20">
                  <p className="text-[11px] font-black uppercase text-indigo-200">Corto Plazo (≤ 1 año)</p>
                  <p className="text-[14px] font-bold text-white">Cuenta (542)</p>
               </div>
               <div className="p-3 bg-white/10 rounded-xl border border-white/20">
                  <p className="text-[11px] font-black uppercase text-indigo-200">Largo Plazo ({'>'} 1 año)</p>
                  <p className="text-[14px] font-bold text-white">Cuenta (252)</p>
               </div>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200">
          <h4 className="font-bold text-slate-900 mb-4 bg-slate-50 px-4 py-1.5 rounded-lg inline-block text-[10px] uppercase tracking-widest text-indigo-600">Operaciones Principales</h4>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
             <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 text-center">
                <p className="text-[9px] font-black text-slate-400 uppercase mb-1">Paso 1</p>
                <p className="text-[11px] font-bold text-slate-900 italic">Concesión</p>
                <p className="text-[8px] text-slate-500 mt-1">Sale dinero (572)</p>
             </div>
             <div className="p-4 bg-emerald-50 rounded-xl border border-emerald-100 text-center">
                <p className="text-[9px] font-black text-emerald-400 uppercase mb-1">Paso 2</p>
                <p className="text-[11px] font-bold text-emerald-900 italic">Intereses</p>
                <p className="text-[8px] text-emerald-600 mt-1">Ingreso en (762)</p>
             </div>
             <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 text-center">
                <p className="text-[9px] font-black text-slate-400 uppercase mb-1">Paso 3</p>
                <p className="text-[11px] font-bold text-slate-900 italic">Reclasificación</p>
                <p className="text-[8px] text-slate-500 mt-1">De (252) a (542)</p>
             </div>
             <div className="p-4 bg-indigo-50 rounded-xl border border-indigo-100 text-center">
                <p className="text-[9px] font-black text-indigo-400 uppercase mb-1">Paso 4</p>
                <p className="text-[11px] font-bold text-indigo-900 italic">Devolución</p>
                <p className="text-[8px] text-indigo-600 mt-1">Entra dinero (572)</p>
             </div>
          </div>
        </div>

        <div className="bg-slate-900 p-6 rounded-2xl text-white shadow-xl relative overflow-hidden">
          <h4 className="font-bold text-white mb-4 bg-white/10 px-4 py-1.5 rounded-lg inline-block text-[10px] uppercase tracking-widest">Resumen Mental Rápido</h4>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
             <div className="text-center">
                <div className="w-8 h-8 bg-indigo-500/20 rounded-lg flex items-center justify-center mx-auto mb-2"><Check size={16} className="text-indigo-400" /></div>
                <p className="text-[9px] font-black uppercase">Es un ACTIVO</p>
             </div>
             <div className="text-center">
                <div className="w-8 h-8 bg-emerald-500/20 rounded-lg flex items-center justify-center mx-auto mb-2"><TrendingUp size={16} className="text-emerald-400" /></div>
                <p className="text-[9px] font-black uppercase">Genera Ingresos (762)</p>
             </div>
             <div className="text-center">
                <div className="w-8 h-8 bg-amber-500/20 rounded-lg flex items-center justify-center mx-auto mb-2"><Calculator size={16} className="text-amber-400" /></div>
                <p className="text-[9px] font-black uppercase">Coste Amortizado</p>
             </div>
             <div className="text-center">
                <div className="w-8 h-8 bg-slate-500/20 rounded-lg flex items-center justify-center mx-auto mb-2"><RotateCcw size={16} className="text-slate-400" /></div>
                <p className="text-[9px] font-black uppercase">Capital recuperado</p>
             </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderUA22 = () => (
    <div className="space-y-6 h-full flex flex-col">
      <div className="flex-1 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-indigo-600 p-5 rounded-2xl text-white shadow-xl flex items-center justify-between">
            <div>
              <h3 className="text-lg font-black mb-1 leading-tight flex items-center gap-2">
                <CheckCircle2 size={20} className="text-indigo-200" /> Cuestionario UA22
              </h3>
              <p className="text-indigo-100 text-[10px] font-medium opacity-80">Test sobre moneda extranjera y periodificación</p>
            </div>
            <button 
              onClick={() => onNavigate?.('ua22-quiz')}
              className="px-4 py-2 bg-white text-indigo-600 rounded-lg font-black text-[9px] uppercase tracking-widest hover:bg-slate-50 transition-all active:scale-95"
            >
              Comenzar
            </button>
          </div>
          <div className="bg-emerald-600 p-5 rounded-2xl text-white shadow-xl flex items-center justify-between">
            <div>
              <h3 className="text-lg font-black mb-1 leading-tight flex items-center gap-2">
                <PenTool size={20} className="text-emerald-200" /> Práctica de Asientos
              </h3>
              <p className="text-emerald-100 text-[10px] font-medium opacity-80">Ajustes por cambio y periodificación</p>
            </div>
            <button 
              onClick={() => onNavigate?.('practices-hub', 'UA22')}
              className="px-4 py-2 bg-white text-emerald-600 rounded-lg font-black text-[9px] uppercase tracking-widest hover:bg-slate-50 transition-all active:scale-95"
            >
              Ir a Prácticas
            </button>
          </div>
        </div>

        {/* Moneda Extranjera Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-slate-900 mb-2 flex items-center gap-2">
              <Globe className="text-indigo-600" size={18} /> Moneda Funcional vs Extranjera
            </h3>
            <div className="space-y-3">
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                <p className="text-[11px] font-black text-indigo-600 uppercase mb-1">Moneda Funcional</p>
                <p className="text-[10px] text-slate-600">Local (Euro). Sin riesgo de cambio.</p>
              </div>
              <div className="p-3 bg-indigo-50 rounded-xl border border-indigo-100">
                <p className="text-[11px] font-black text-indigo-600 uppercase mb-1">Moneda Extranjera</p>
                <p className="text-[10px] text-slate-600">Distinta a la funcional ($. £). <span className="font-bold underline">Conversión obligatoria.</span></p>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-indigo-700 to-indigo-900 p-6 rounded-2xl text-white shadow-lg">
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <Languages size={18} className="text-indigo-300" /> Valoración de Partidas
            </h3>
            <div className="space-y-3">
               <div className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded bg-white/10 flex items-center justify-center shrink-0 mt-0.5"><Zap size={10}/></div>
                  <div>
                    <p className="text-[11px] font-bold">Partidas Monetarias</p>
                    <p className="text-[9px] text-indigo-200">Derechos/Obligaciones. <span className="text-indigo-300">Se actualizan al tipo de cierre.</span> Diferencias a (668)/(768).</p>
                  </div>
               </div>
               <div className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded bg-white/10 flex items-center justify-center shrink-0 mt-0.5"><Zap size={10}/></div>
                  <div>
                    <p className="text-[11px] font-bold">Partidas No Monetarias</p>
                    <p className="text-[9px] text-indigo-200">Inmovilizado/Existencias. Se valoran al <span className="text-indigo-300 italic">tipo de cambio del día de la operación</span>.</p>
                  </div>
               </div>
            </div>
          </div>
        </div>

        {/* Periodificación Section */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm relative overflow-hidden">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-indigo-50 rounded-xl flex items-center justify-center text-indigo-600 shrink-0">
              <CalendarClock size={20} />
            </div>
            <div>
              <h4 className="text-[14px] font-black text-slate-900 uppercase tracking-tight">Periodificación Contable</h4>
              <p className="text-[10px] font-medium text-slate-500">Asegurar el cumplimiento del <span className="text-indigo-600 font-bold">Principio de Devengo</span>.</p>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 leading-relaxed">
            <div className="space-y-4">
              <div className="p-4 bg-slate-50 rounded-xl border-l-4 border-l-amber-500">
                <p className="text-[11px] font-black text-slate-900 mb-1 flex items-center justify-between">
                  Gastos Anticipados (480) 
                  <span className="text-[9px] bg-amber-100 text-amber-700 px-1.5 rounded">ACTIVO</span>
                </p>
                <p className="text-[10px] text-slate-600">Gastos pagados ahora que corresponden al futuro.</p>
                <p className="text-[9px] font-mono mt-2 text-slate-400">Asiento Cierre: (480) a (6)</p>
              </div>
            </div>
            <div className="space-y-4">
              <div className="p-4 bg-slate-50 rounded-xl border-l-4 border-l-emerald-500">
                <p className="text-[11px] font-black text-slate-900 mb-1 flex items-center justify-between">
                  Ingresos Anticipados (485)
                  <span className="text-[9px] bg-emerald-100 text-emerald-700 px-1.5 rounded">PASIVO</span>
                </p>
                <p className="text-[10px] text-slate-600">Ingresos cobrados ahora que corresponden al futuro.</p>
                <p className="text-[9px] font-mono mt-2 text-slate-400">Asiento Cierre: (7) a (485)</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-slate-900 p-6 rounded-2xl text-white shadow-xl relative overflow-hidden">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h4 className="font-bold text-white mb-1 tracking-tight text-[15px]">Resumen Operativo</h4>
              <p className="text-[10px] text-white/50 font-medium italic">Claves para no fallar en el registro</p>
            </div>
            <div className="flex gap-2">
              <span className="px-2 py-1 bg-white/10 rounded text-[9px] font-black text-indigo-400">DIVISAS</span>
              <span className="px-2 py-1 bg-white/10 rounded text-[9px] font-black text-emerald-400">DEVENGO</span>
            </div>
          </div>
          <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
             <div className="p-3 bg-white/5 rounded-xl border border-white/10 text-center">
                <p className="text-[9px] font-black text-white/40 uppercase mb-1">Monetarias</p>
                <p className="text-[11px] font-bold">AJUSTAR AL CIERRE</p>
             </div>
             <div className="p-3 bg-white/5 rounded-xl border border-white/10 text-center">
                <p className="text-[9px] font-black text-white/40 uppercase mb-1">Diferencias</p>
                <p className="text-[11px] font-bold">A PYG (668/768)</p>
             </div>
             <div className="p-3 bg-white/5 rounded-xl border border-white/10 text-center">
                <p className="text-[9px] font-black text-white/40 uppercase mb-1">Apertura</p>
                <p className="text-[11px] font-bold">REVERTIR PERIODO</p>
             </div>
             <div className="p-3 bg-white/5 rounded-xl border border-white/10 text-center">
                <p className="text-[9px] font-black text-white/40 uppercase mb-1">Objetivo</p>
                <p className="text-[11px] font-bold text-indigo-400">RESULTADO REAL</p>
             </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderUA23 = () => (
    <div className="space-y-6 h-full flex flex-col">
      <div className="flex-1 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-indigo-600 p-5 rounded-2xl text-white shadow-xl flex items-center justify-between">
            <div>
              <h3 className="text-lg font-black mb-1 leading-tight flex items-center gap-2">
                <CheckCircle2 size={20} className="text-indigo-200" /> Cuestionario UA23
              </h3>
              <p className="text-indigo-100 text-[10px] font-medium opacity-80">Test sobre la confección de las Cuentas Anuales</p>
            </div>
            <button 
              onClick={() => onNavigate?.('ua23-quiz')}
              className="px-4 py-2 bg-white text-indigo-600 rounded-lg font-black text-[9px] uppercase tracking-widest hover:bg-slate-50 transition-all active:scale-95"
            >
              Comenzar
            </button>
          </div>
          <div className="bg-emerald-600 p-5 rounded-2xl text-white shadow-xl flex items-center justify-between">
            <div>
              <h3 className="text-lg font-black mb-1 leading-tight flex items-center gap-2">
                <PenTool size={20} className="text-emerald-200" /> Práctica de Cierre
              </h3>
              <p className="text-emerald-100 text-[10px] font-medium opacity-80">Elaboración de Balance y PyG</p>
            </div>
            <button 
              onClick={() => onNavigate?.('practices-hub', 'UA23')}
              className="px-4 py-2 bg-white text-emerald-600 rounded-lg font-black text-[9px] uppercase tracking-widest hover:bg-slate-50 transition-all active:scale-95"
            >
              Ir a Prácticas
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm relative overflow-hidden group">
            <h3 className="text-lg font-bold text-slate-900 mb-2 flex items-center gap-2">
              <ClipboardList className="text-indigo-600" size={18} /> Las Cuentas Anuales
            </h3>
            <p className="text-slate-700 font-medium leading-relaxed text-[13px]">
              Conjunto de documentos que reflejan la <span className="font-bold text-indigo-600">imagen fiel</span> del patrimonio, situación financiera y resultados.
            </p>
            <div className="mt-4 grid grid-cols-1 gap-2">
              {['Balance de Situación', 'Pérdidas y Ganancias (PyG)', 'ECPN (Cambios en Patrimonio Neto)', 'EFE (Flujos de Efectivo)', 'Memoria'].map((doc, i) => (
                <div key={doc} className="flex items-center gap-2 text-[11px] font-bold text-slate-600">
                  <span className="w-5 h-5 rounded-full bg-slate-100 flex items-center justify-center text-[9px] text-slate-400">{i+1}</span>
                  {doc}
                </div>
              ))}
            </div>
          </div>

          <div className="bg-gradient-to-br from-indigo-800 to-indigo-950 p-6 rounded-2xl text-white shadow-lg">
            <h3 className="text-sm font-black mb-4 flex items-center gap-2 text-indigo-300 uppercase tracking-widest">
              <History size={18} className="text-indigo-400" /> Plazos Legales (Cierre 31/12)
            </h3>
            <div className="space-y-4">
               <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center shrink-0 font-black text-xs">3M</div>
                  <div>
                    <p className="text-[11px] font-bold">Formulación</p>
                    <p className="text-[9px] text-indigo-200">Hasta el <span className="text-white">31 de marzo</span> por los administradores.</p>
                  </div>
               </div>
               <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center shrink-0 font-black text-xs">6M</div>
                  <div>
                    <p className="text-[11px] font-bold">Aprobación</p>
                    <p className="text-[9px] text-indigo-200">Hasta el <span className="text-white">30 de junio</span> por la Junta General.</p>
                  </div>
               </div>
               <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center shrink-0 font-black text-xs">1M</div>
                  <div>
                    <p className="text-[11px] font-bold">Depósito en Registro</p>
                    <p className="text-[9px] text-indigo-200">En un mes desde la aprobación (máx <span className="text-white">31 de julio</span>).</p>
                  </div>
               </div>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <h4 className="font-bold text-slate-900 mb-6 bg-slate-50 px-4 py-1.5 rounded-lg inline-block text-[10px] uppercase tracking-widest text-indigo-600">Modelos de Cuentas Anuales (PYMES)</h4>
          <p className="text-[11px] text-slate-500 mb-6">Requisitos para usar el <span className="font-bold text-slate-900">modelo abreviado</span> (cumplir 2 de 3 durante 2 años):</p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <h5 className="text-[12px] font-black text-slate-900 uppercase underline decoration-indigo-200">Balance y Memoria</h5>
              <div className="space-y-3">
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 flex justify-between items-center">
                  <p className="text-[10px] font-bold text-slate-600 uppercase">Activo Total</p>
                  <p className="text-[11px] font-black text-indigo-600">≤ 4.000.000 €</p>
                </div>
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 flex justify-between items-center">
                  <p className="text-[10px] font-bold text-slate-600 uppercase">Cifra de Negocios</p>
                  <p className="text-[11px] font-black text-indigo-600">≤ 8.000.000 €</p>
                </div>
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 flex justify-between items-center">
                  <p className="text-[10px] font-bold text-slate-600 uppercase">Plantilla Media</p>
                  <p className="text-[11px] font-black text-indigo-600">≤ 50 empleados</p>
                </div>
              </div>
            </div>
            
            <div className="space-y-4">
              <h5 className="text-[12px] font-black text-slate-900 uppercase underline decoration-emerald-200">Pérdidas y Ganancias</h5>
              <div className="space-y-3">
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 flex justify-between items-center">
                  <p className="text-[10px] font-bold text-slate-600 uppercase">Activo Total</p>
                  <p className="text-[11px] font-black text-emerald-600">≤ 11.400.000 €</p>
                </div>
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 flex justify-between items-center">
                  <p className="text-[10px] font-bold text-slate-600 uppercase">Cifra de Negocios</p>
                  <p className="text-[11px] font-black text-emerald-600">≤ 22.800.000 €</p>
                </div>
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 flex justify-between items-center">
                  <p className="text-[10px] font-bold text-slate-600 uppercase">Plantilla Media</p>
                  <p className="text-[11px] font-black text-emerald-600">≤ 250 empleados</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <h4 className="font-bold text-slate-900 mb-4 bg-slate-50 px-4 py-1.5 rounded-lg inline-block text-[10px] uppercase tracking-widest text-indigo-600">Responsables</h4>
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-indigo-50 rounded-full flex items-center justify-center text-indigo-600 shrink-0">
                <UserPlus size={20} />
              </div>
              <div>
                <p className="text-[13px] font-bold text-slate-900">Empresario o Administradores</p>
                <p className="text-[11px] text-slate-600 leading-relaxed mt-1">Obligación de <span className="font-bold">firmar</span> todos los documentos y responder de su <span className="font-bold">veracidad</span>.</p>
              </div>
            </div>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <h4 className="font-bold text-slate-900 mb-4 bg-slate-50 px-4 py-1.5 rounded-lg inline-block text-[10px] uppercase tracking-widest text-emerald-600">Principios Contables</h4>
            <div className="grid grid-cols-2 gap-x-4 gap-y-1">
              {['Empresa en func.', 'Devengo', 'Uniformidad', 'Prudencia', 'No compensación', 'Importancia rel.'].map(p => (
                <div key={p} className="flex items-center gap-1.5 text-[9px] font-bold text-slate-500 uppercase">
                  <Check size={10} className="text-emerald-500" /> {p}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-indigo-600 to-indigo-700 p-6 rounded-2xl text-white shadow-xl">
           <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center text-white shrink-0">
                <ShieldCheck size={20} />
              </div>
              <div>
                <h4 className="text-[14px] font-black text-white uppercase tracking-tight">Características de la Información</h4>
                <p className="text-[10px] font-medium text-indigo-200">Requisitos cualitativos del PGC</p>
              </div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
               {['Relevante', 'Fiable', 'Completa', 'Comparable', 'Clara'].map(item => (
                 <div key={item} className="p-3 bg-white/5 rounded-xl border border-white/10 text-center flex flex-col items-center justify-center">
                    <CheckCircle2 size={14} className="text-indigo-400 mb-1" />
                    <p className="text-[10px] font-black uppercase text-indigo-100">{item}</p>
                 </div>
               ))}
            </div>
        </div>
      </div>
    </div>
  );

  const renderUA24 = () => (
    <div className="space-y-6 h-full flex flex-col">
      <div className="flex-1 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-indigo-600 p-5 rounded-2xl text-white shadow-xl flex items-center justify-between">
            <div>
              <h3 className="text-lg font-black mb-1 leading-tight flex items-center gap-2">
                <CheckCircle2 size={20} className="text-indigo-200" /> Cuestionario UA24
              </h3>
              <p className="text-indigo-100 text-[10px] font-medium opacity-80">Test sobre ingresos y gastos en Patrimonio Neto</p>
            </div>
            <button 
              onClick={() => onNavigate?.('ua24-quiz')}
              className="px-4 py-2 bg-white text-indigo-600 rounded-lg font-black text-[9px] uppercase tracking-widest hover:bg-slate-50 transition-all active:scale-95"
            >
              Comenzar
            </button>
          </div>
          <div className="bg-emerald-600 p-5 rounded-2xl text-white shadow-xl flex items-center justify-between">
            <div>
              <h3 className="text-lg font-black mb-1 leading-tight flex items-center gap-2">
                <PenTool size={20} className="text-emerald-200" /> Esquema ECPN
              </h3>
              <p className="text-emerald-100 text-[10px] font-medium opacity-80">Estructura del Estado de Cambios en el Patrimonio Neto</p>
            </div>
            <button 
              onClick={() => onNavigate?.('practices-hub', 'UA24')}
              className="px-4 py-2 bg-white text-emerald-600 rounded-lg font-black text-[9px] uppercase tracking-widest hover:bg-slate-50 transition-all active:scale-95"
            >
              Ir a Prácticas
            </button>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm relative overflow-hidden">
          <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
            <Layers className="text-indigo-600" size={18} /> Concepto de Ingresos y Gastos en PN
          </h3>
          <p className="text-slate-600 text-[11px] leading-relaxed mb-4">
            Son operaciones que <span className="font-bold text-indigo-600">NO pasan por la cuenta de Pérdidas y Ganancias</span> al inicio. Se registran directamente en el Patrimonio Neto (Grupos 8 y 9) porque provienen de valoraciones o no son operaciones ordinarias.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 bg-indigo-50 rounded-xl border border-indigo-100">
              <p className="text-[11px] font-black text-indigo-700 uppercase mb-1 flex items-center gap-1.5">
                <ArrowDownCircle size={14} /> Grupo 8: GASTOS
              </p>
              <p className="text-[10px] text-indigo-600/80 italic font-medium">Imputados directamente al Patrimonio Neto.</p>
            </div>
            <div className="p-4 bg-emerald-50 rounded-xl border border-emerald-100">
              <p className="text-[11px] font-black text-emerald-700 uppercase mb-1 flex items-center gap-1.5">
                <ArrowUpCircle size={14} /> Grupo 9: INGRESOS
              </p>
              <p className="text-[10px] text-emerald-600/80 italic font-medium">Imputados directamente al Patrimonio Neto.</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-slate-900 p-6 rounded-2xl text-white shadow-lg">
            <h4 className="text-sm font-black mb-4 flex items-center gap-2 text-indigo-300 uppercase tracking-widest">Regularización (Subgrupo 13)</h4>
            <ul className="space-y-3">
              {[
                { txt: 'Subvenciones de capital', code: '(130/131)' },
                { txt: 'Donaciones y legados', code: '(132)' },
                { txt: 'Ajustes por cambios de valor', code: '(133...)' }
              ].map(item => (
                <li key={item.txt} className="flex items-center justify-between text-[10px]">
                  <span className="text-slate-300">{item.txt}</span>
                  <span className="font-mono bg-white/10 px-1.5 py-0.5 rounded text-indigo-300">{item.code}</span>
                </li>
              ))}
            </ul>
            <div className="mt-4 p-3 bg-white/5 rounded-lg border border-white/10">
              <p className="text-[9px] text-slate-400 leading-tight">
                <span className="text-amber-400 font-bold block mb-1 uppercase tracking-tighter italic">Excepción importante:</span>
                Las subvenciones oficiales (940/840) se regularizan contra la cuenta (130).
              </p>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <h4 className="text-sm font-black mb-4 flex items-center gap-2 text-slate-900 uppercase tracking-widest">Relación con el ECPN</h4>
            <div className="space-y-4">
              <div className="p-3 bg-slate-50 rounded-xl border-l-4 border-l-indigo-600">
                <p className="text-[11px] font-bold text-slate-900">Estado de Ingresos y Gastos Reconocidos</p>
                <p className="text-[10px] text-slate-500 italic mt-1 font-medium">Incluye el resultado de PyG, los ingresos/gastos imputados a PN y las transferencias a resultados.</p>
              </div>
              <div className="p-3 bg-slate-50 rounded-xl border-l-4 border-l-slate-400">
                <p className="text-[11px] font-bold text-slate-900">Estado Total de Cambios en PN</p>
                <p className="text-[10px] text-slate-500 italic mt-1 font-medium">Inlcuye operaciones con socios, correcciones de errores y cambios de criterio.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-indigo-700 to-indigo-900 p-6 rounded-2xl text-white shadow-xl relative overflow-hidden">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h4 className="text-[15px] font-black text-white uppercase tracking-tight">Idea Clave</h4>
              <p className="text-[10px] font-medium text-indigo-200 tracking-tight">El viaje de estas cuentas</p>
            </div>
            <TrendingUp size={24} className="text-indigo-400/50" />
          </div>
          <div className="flex flex-col md:flex-row items-center justify-around gap-6 py-4">
            <div className="flex flex-col items-center gap-2">
              <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center border border-white/20">
                <Layers size={20} />
              </div>
              <span className="text-[9px] font-black uppercase text-center">Registro en PN <br/>(Bruto)</span>
            </div>
            <ArrowRight className="hidden md:block text-indigo-400" size={20} />
            <div className="flex flex-col items-center gap-2 text-center">
              <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center border border-white/20">
                <Scale size={20} />
              </div>
              <span className="text-[9px] font-black uppercase text-center">Efecto Impositivo <br/>(Separado)</span>
            </div>
            <ArrowRight className="hidden md:block text-indigo-400" size={20} />
            <div className="flex flex-col items-center gap-2 text-center">
              <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center border border-white/20">
                <RotateCcw size={20} />
              </div>
              <span className="text-[9px] font-black uppercase text-center">Transferencia <br/>a Resultados</span>
            </div>
          </div>
          <p className="text-[9px] text-center text-indigo-300 font-medium italic mt-6">
            "No todo ingreso/gasto va a PyG; algunos van directamente al Patrimonio y luego pueden transferirse a resultados."
          </p>
        </div>

        <div className="bg-amber-600 p-6 rounded-2xl text-white shadow-xl flex items-center justify-between border-4 border-amber-500/50">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center text-white shrink-0">
              <Trophy size={32} />
            </div>
            <div>
              <h3 className="text-xl font-black mb-1 leading-tight uppercase tracking-tighter">Supuesto Global Maestro</h3>
              <p className="text-amber-100 text-[11px] font-medium opacity-90 max-w-md">Pon a prueba todo lo aprendido desde la UA1 a la UA24 en un único supuesto real de cierre de ejercicio.</p>
            </div>
          </div>
          <button 
            onClick={() => onNavigate?.('practices-hub', 'UA1-24')}
            className="px-8 py-3 bg-white text-amber-600 rounded-xl font-black text-[11px] uppercase tracking-widest hover:bg-amber-50 transition-all active:scale-95 shadow-lg"
          >
            Aceptar el Reto
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="max-w-6xl mx-auto space-y-8 pb-20">
      <PageBanner 
        title="Biblioteca de Contenidos" 
        subtitle="Resúmenes detallados y esquemas clave de todas las unidades de aprendizaje." 
        icon={Layers} 
      />

      <div className="flex flex-col lg:flex-row gap-6">
      {/* SIDEBAR NAVIGATION */}
      <div className="lg:w-64 shrink-0 space-y-3">
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm space-y-1 sticky top-24 max-h-[calc(100vh-8rem)] overflow-y-auto custom-scrollbar">
          {units.map((unit) => (
            <button
              key={unit.id}
              onClick={() => setActiveUnit(unit.id as Unit)}
              className={`w-full flex items-center gap-3 px-3 py-3 rounded-2xl font-black text-[10px] uppercase tracking-tighter transition-all text-left ${
                activeUnit === unit.id 
                  ? 'bg-gradient-to-br from-indigo-600 to-indigo-700 text-white shadow-lg shadow-indigo-100 translate-x-1' 
                  : 'text-slate-400 hover:bg-slate-50 hover:text-slate-600'
              }`}
            >
              <unit.icon size={16} className={activeUnit === unit.id ? 'text-white' : 'text-slate-300'} />
              {unit.title}
            </button>
          ))}
        </div>
      </div>

      {/* CONTENT AREA */}
      <div className="flex-1 min-w-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeUnit}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          >
            {activeUnit === 'UA1' && renderUA1()}
            {activeUnit === 'UA2' && renderUA2()}
            {activeUnit === 'UA3' && renderUA3()}
            {activeUnit === 'UA4' && renderUA4()}
            {activeUnit === 'UA5' && renderUA5()}
            {activeUnit === 'UA6' && renderUA6()}
            {activeUnit === 'UA7' && renderUA7()}
            {activeUnit === 'UA8' && renderUA8()}
            {activeUnit === 'UA9' && renderUA9()}
            {activeUnit === 'UA10' && renderUA10()}
            {activeUnit === 'UA11' && renderUA11()}
            {activeUnit === 'UA12' && renderUA12()}
            {activeUnit === 'UA13' && renderUA13()}
            {activeUnit === 'UA14' && renderUA14()}
            {activeUnit === 'UA15' && renderUA15()}
            {activeUnit === 'UA16' && renderUA16()}
            {activeUnit === 'UA17' && renderUA17()}
            {activeUnit === 'UA18' && renderUA18()}
            {activeUnit === 'UA19' && renderUA19()}
            {activeUnit === 'UA20' && renderUA20()}
            {activeUnit === 'UA21' && renderUA21()}
            {activeUnit === 'UA22' && renderUA22()}
            {activeUnit === 'UA23' && renderUA23()}
            {activeUnit === 'UA24' && renderUA24()}
          </motion.div>
        </AnimatePresence>

        <div className="mt-8 bg-white border border-slate-200 rounded-2xl p-6 flex flex-col md:flex-row items-center gap-4">
          <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-indigo-600 shadow-sm shrink-0">
            <Zap size={24} />
          </div>
          <div>
            <h4 className="text-base font-black text-slate-900 tracking-tight">Consejo Pro</h4>
            <p className="text-[11px] font-medium text-slate-500 leading-normal max-w-2xl">
              Entiende la <span className="text-indigo-600 font-bold underline">mecánica contable</span> y por qué un elemento va al Debe o al Haber.
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
  );
}

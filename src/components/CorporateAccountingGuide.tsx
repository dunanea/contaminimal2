import React from 'react';
import { motion } from 'motion/react';
import { BookOpen, AlertTriangle, Lightbulb, Info } from 'lucide-react';

export default function CorporateAccountingGuide() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white border-2 border-indigo-100 rounded-2xl overflow-hidden shadow-lg mt-6"
    >
      <div className="bg-indigo-600 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <BookOpen className="text-indigo-100" size={24} />
          <h3 className="text-white font-black uppercase tracking-widest text-sm">Guía de Contabilidad Societaria (PGC)</h3>
        </div>
        <span className="bg-indigo-500/50 text-indigo-100 text-[9px] font-black px-2 py-1 rounded-full border border-indigo-400">MODALIDAD AVANZADA</span>
      </div>
      
      <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Conceptos Clave */}
        <div className="space-y-4">
          <h4 className="text-xs font-black text-indigo-600 uppercase tracking-widest flex items-center gap-2">
            <Lightbulb size={16} /> Conceptos Clave
          </h4>
          <div className="space-y-3">
            <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
              <span className="text-[10px] font-black text-indigo-800 uppercase block mb-1">Capital Suscrito</span>
              <p className="text-[11px] text-slate-600 leading-snug">Es el total del capital que los socios se han comprometido a aportar. Se refleja contablemente en la cuenta (100) tras la inscripción.</p>
            </div>
            <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
              <span className="text-[10px] font-black text-indigo-800 uppercase block mb-1">Capital Desembolsado</span>
              <p className="text-[11px] text-slate-600 leading-snug">Es la parte del capital suscrito que ya ha sido pagada efectivamente. En una S.A., el mínimo legal es el 25% del valor nominal mas el 100% de la prima.</p>
            </div>
            <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
              <span className="text-[10px] font-black text-indigo-800 uppercase block mb-1">Dividendos Pasivos</span>
              <p className="text-[11px] text-slate-600 leading-snug">Representan la deuda que el socio tiene con la sociedad por la parte del capital suscrito y no desembolsado. Se registran en las cuentas (103) y (104).</p>
            </div>
          </div>
        </div>

        {/* Cuentas Críticas y Errores */}
        <div className="space-y-4">
          <h4 className="text-xs font-black text-rose-600 uppercase tracking-widest flex items-center gap-2">
            <AlertTriangle size={16} /> Cuentas Críticas y Errores
          </h4>
          <div className="space-y-3">
            <div className="bg-rose-50/50 p-3 rounded-xl border border-rose-100">
              <span className="text-[10px] font-black text-rose-800 uppercase block mb-1">(190) vs (194)</span>
              <p className="text-[11px] text-slate-600 leading-snug">Cuentas puente para el proceso de emisión. (190) nace por el DEBE (derecho de emisión) y (194) por el HABER (compromiso de capital). Se cancelan mutuamente tras la inscripción.</p>
            </div>
            <div className="bg-rose-50/50 p-3 rounded-xl border border-rose-100">
              <span className="text-[10px] font-black text-rose-800 uppercase block mb-1">(103) Socios desembolsos no exigidos</span>
              <p className="text-[11px] text-slate-600 leading-snug">OJO: Figura en el Patrimonio Neto con SIGNO NEGATIVO. Es una cuenta correctora del Capital Social para mostrar los recursos propios reales.</p>
            </div>
            <div className="bg-amber-50 p-3 rounded-xl border border-amber-100">
              <span className="text-[10px] font-black text-amber-800 uppercase block mb-1">Error Típico: (558) vs (526)</span>
              <p className="text-[11px] text-slate-600 leading-snug">Nunca confundas (558) -socio debe a empresa- con (526) -empresa debe dividendo al socio-. ¡Son de naturalezas opuestas!</p>
            </div>
          </div>
        </div>
      </div>
      
      {/* Flujo Lógico */}
      <div className="bg-slate-900 p-6">
        <h4 className="text-[10px] font-black text-indigo-400 uppercase tracking-widest flex items-center gap-2 mb-4">
          <Info size={16} /> Flujo Lógico de Constitución
        </h4>
        <div className="flex items-center justify-between gap-2 overflow-x-auto pb-4">
          <StepBox num="1" title="ACUERDO" sub="190 / 194" />
          <div className="h-0.5 w-8 bg-slate-700 mt-2 shrink-0" />
          <StepBox num="2" title="SUSCRIPCIÓN" sub="572 / 1034" />
          <div className="h-0.5 w-8 bg-slate-700 mt-2 shrink-0" />
          <StepBox num="3" title="INSCRIPCIÓN" sub="194 -> 100" />
          <div className="h-0.5 w-8 bg-slate-700 mt-2 shrink-0" />
          <StepBox num="4" title="RECLASIF." sub="1034 -> 1030" />
          <div className="h-0.5 w-8 bg-slate-700 mt-2 shrink-0" />
          <StepBox num="5" title="EXIGENCIA" sub="1030 -> 558" />
        </div>
      </div>
    </motion.div>
  );
}

function StepBox({ num, title, sub }: { num: string, title: string, sub: string }) {
  return (
    <div className="flex flex-col items-center min-w-[120px]">
      <div className="w-8 h-8 rounded-full bg-indigo-500 text-white flex items-center justify-center text-xs font-black mb-2 shadow-lg shadow-indigo-500/20">{num}</div>
      <span className="text-[10px] font-black text-white uppercase tracking-tighter mb-1">{title}</span>
      <span className="text-[9px] font-bold text-indigo-300 font-mono">{sub}</span>
    </div>
  );
}

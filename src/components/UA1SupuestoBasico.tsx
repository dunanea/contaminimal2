import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  FileText, 
  CheckCircle2, 
  XCircle, 
  ArrowRight, 
  Target, 
  Brain,
  RotateCcw,
  Trophy,
  Activity,
  Layout,
  MessageSquare,
  AlertCircle,
  TrendingUp,
  ArrowDown
} from 'lucide-react';

import AnalysisAndNormative from './AnalysisAndNormative';

interface UA1SupuestoBasicoProps {
  onComplete?: () => void;
}

export default function UA1SupuestoBasico({ onComplete }: UA1SupuestoBasicoProps) {
  const [step, setStep] = useState(1);
  const [answers, setAnswers] = useState<Record<string, any>>({});
  const [showFeedback, setShowFeedback] = useState(false);

  const operations = [
    { id: 'op1', text: "1. Compra material de oficina por 300 € en efectivo", isFact: true, types: ["Gasto", "Pago"], observation: "Hecho contable: Afecta a la tesorería y consume un recurso." },
    { id: 'op2', text: "2. Vende productos por 800 € (cobra en efectivo)", isFact: true, types: ["Ingreso", "Cobro"], observation: "Hecho contable: Genera beneficio y entrada de dinero." },
    { id: 'op3', text: "3. Paga el alquiler del local: 500 € (por banco)", isFact: true, types: ["Gasto", "Pago"], observation: "Hecho contable: Disminuye el activo por un servicio recibido." },
    { id: 'op4', text: "4. Compra una impresora por 600 € (por banco)", isFact: true, types: ["Inversión", "Pago"], observation: "Hecho contable: Cambio de un activo (dinero) por otro (inmovilizado)." },
    { id: 'op5', text: "5. El gerente cree que las ventas aumentarán el mes siguiente", isFact: false, types: [], observation: "NO es hecho contable: Las expectativas no son medibles económicamente hoy." }
  ];

  const handleAnswer = (id: string, value: any) => {
    setAnswers(prev => ({ ...prev, [id]: value }));
  };

  const nextStep = () => {
    setShowFeedback(false);
    setStep(prev => prev + 1);
  };

  const renderIdentification = () => (
    <div className="space-y-6">
      <div className="bg-indigo-50 border-l-4 border-indigo-400 p-4 rounded-r-xl">
        <p className="text-sm font-bold text-indigo-900 italic">
          "Indica cuáles de las siguientes operaciones son hechos contables y cuáles no."
        </p>
      </div>

      <div className="space-y-4">
        {operations.map((op) => (
          <div key={op.id} className="bg-white border-2 border-slate-100 rounded-2xl p-4 transition-all hover:border-indigo-100 shadow-sm">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <p className="text-sm font-bold text-slate-800 flex-1">{op.text}</p>
              <div className="flex gap-2">
                <button
                  disabled={showFeedback}
                  onClick={() => handleAnswer(op.id + '_fact', true)}
                  className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
                    answers[op.id + '_fact'] === true ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-400'
                  }`}
                >
                  Hecho Contable
                </button>
                <button
                  disabled={showFeedback}
                  onClick={() => handleAnswer(op.id + '_fact', false)}
                  className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
                    answers[op.id + '_fact'] === false ? 'bg-rose-600 text-white' : 'bg-slate-100 text-slate-400'
                  }`}
                >
                  No Contable
                </button>
              </div>
            </div>
            {showFeedback && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className={`mt-4 p-3 rounded-xl flex gap-2 items-start ${
                  answers[op.id + '_fact'] === op.isFact ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700'
                }`}
              >
                {answers[op.id + '_fact'] === op.isFact ? <CheckCircle2 size={14} className="mt-0.5" /> : <XCircle size={14} className="mt-0.5" />}
                <p className="text-[10px] font-bold">{op.observation}</p>
              </motion.div>
            )}
          </div>
        ))}
      </div>
    </div>
  );

  const renderClassification = () => (
    <div className="space-y-6">
      <p className="text-sm font-bold text-slate-600 italic">"Clasifica cada hecho contable. Los hechos pueden tener más de una clasificación (ej. Gasto y Pago)."</p>
      
      <div className="space-y-4">
        {operations.filter(op => op.isFact).map(op => (
          <div key={op.id} className="bg-white border-2 border-slate-100 rounded-2xl p-5 shadow-sm">
            <h5 className="text-sm font-black text-slate-800 mb-4">{op.text}</h5>
            <div className="flex flex-wrap gap-2">
              {["Ingreso", "Gasto", "Inversión", "Cobro", "Pago"].map(type => {
                const isSelected = (answers[op.id + '_types'] || []).includes(type);
                return (
                  <button
                    key={type}
                    disabled={showFeedback}
                    onClick={() => {
                      const current = answers[op.id + '_types'] || [];
                      const next = isSelected ? current.filter((t: string) => t !== type) : [...current, type];
                      handleAnswer(op.id + '_types', next);
                    }}
                    className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest border-2 transition-all ${
                      isSelected 
                        ? 'bg-indigo-600 border-indigo-600 text-white' 
                        : 'bg-white border-slate-100 text-slate-400 hover:border-indigo-100'
                    }`}
                  >
                    {type}
                  </button>
                );
              })}
            </div>
            {showFeedback && (
              <div className="mt-4 flex flex-wrap gap-2">
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest mr-2">Correcto:</span>
                {op.types.map(t => (
                  <span key={t} className="px-3 py-1 bg-emerald-100 text-emerald-700 rounded-lg text-[10px] font-bold">{t}</span>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );

  const renderStaticDynamic = () => (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white border-2 border-slate-100 rounded-2xl p-6 shadow-sm">
          <div className="mb-4 flex items-center gap-3">
             <div className="w-10 h-10 bg-indigo-100 rounded-xl flex items-center justify-center text-indigo-600">
                <Layout size={20} />
             </div>
             <h4 className="text-sm font-black text-slate-900 uppercase tracking-tight">Estática (Situación)</h4>
          </div>
          <p className="text-xs font-bold text-slate-600 mb-6">Selecciona qué datos representan la "foto" de la empresa inicial:</p>
          <div className="space-y-2">
            {["5.000 € en banco", "Compra material oficina", "1.000 € en caja", "Paga alquiler"].map(opt => (
              <button 
                key={opt}
                disabled={showFeedback}
                onClick={() => handleAnswer('static_' + opt, true)}
                className={`w-full p-3 rounded-xl border-2 transition-all text-left text-[10px] font-bold ${
                  answers['static_' + opt] ? 'bg-indigo-600 border-indigo-600 text-white' : 'bg-slate-50 border-transparent text-slate-600'
                }`}
              >
                {opt}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-white border-2 border-slate-100 rounded-2xl p-6 shadow-sm">
          <div className="mb-4 flex items-center gap-3">
             <div className="w-10 h-10 bg-amber-100 rounded-xl flex items-center justify-center text-amber-600">
                <Activity size={20} />
             </div>
             <h4 className="text-sm font-black text-slate-900 uppercase tracking-tight">Dinámica (Movimiento)</h4>
          </div>
          <p className="text-xs font-bold text-slate-600 mb-6">Selecciona qué datos representan las variaciones durante el mes:</p>
          <div className="space-y-2">
            {["Venta de productos", "Saldo mobiliario", "Compra impresora", "Dinero inicial"].map(opt => (
              <button 
                key={opt}
                disabled={showFeedback}
                onClick={() => handleAnswer('dynamic_' + opt, true)}
                className={`w-full p-3 rounded-xl border-2 transition-all text-left text-[10px] font-bold ${
                  answers['dynamic_' + opt] ? 'bg-amber-600 border-amber-600 text-white' : 'bg-slate-50 border-transparent text-slate-600'
                }`}
              >
                {opt}
              </button>
            ))}
          </div>
        </div>
      </div>

      {showFeedback && (
        <div className="bg-indigo-900 rounded-2xl p-6 text-white text-center">
            <h5 className="font-black text-sm mb-2 uppercase tracking-widest text-indigo-300">Conclusión del Experto</h5>
            <p className="text-sm font-bold leading-relaxed">
              La situación (Estática) son los saldos en Banco y Caja iniciales. <br/>
              El movimiento (Dinámica) son las ventas, compras y pagos ocurridos.
            </p>
        </div>
      )}
    </div>
  );

  const renderInterpretation = () => (
    <div className="space-y-6">
      <div className="bg-slate-50 rounded-2xl p-6 border-2 border-slate-100">
        <h4 className="text-sm font-black text-slate-800 mb-6 flex items-center gap-2">
          <MessageSquare className="text-indigo-600" size={18} />
          Análisis de Papelería Luna
        </h4>
        
        <div className="space-y-8">
          {[
            { id: 'int1', q: "¿Tiene la empresa más dinero al final que al principio?", opts: ["Sí", "No"], ans: "No", reason: "Empezamos con 6.000€ (5.000€ + 1.000€). Pagos: 1.400€. Cobros: 800€. Saldo final: 5.400€." },
            { id: 'int2', q: "¿Ha realizado más cobros o pagos?", opts: ["Más Cobros", "Más Pagos"], ans: "Más Pagos", reason: "800€ cobrados frente a 1.400€ pagados." },
            { id: 'int3', q: "¿Está generando actividad económica?", opts: ["Sí", "No"], ans: "Sí", reason: "Hay ventas (800€) y gastos/inversiones necesarios para operar." },
            { id: 'int4', q: "¿Qué información NO aparece en la contabilidad?", opts: ["Nombres de clientes", "Clima laboral / Expectativas", "Número de facturas"], ans: "Clima laboral / Expectativas", reason: "La contabilidad ignora lo no cuantificable económicamente." }
          ].map(item => (
            <div key={item.id} className="space-y-3">
              <p className="text-xs font-black text-slate-500 uppercase tracking-widest">{item.q}</p>
              <div className="flex gap-3">
                {item.opts.map(opt => (
                  <button
                    key={opt}
                    disabled={showFeedback}
                    onClick={() => handleAnswer(item.id, opt)}
                    className={`flex-1 py-3 rounded-xl border-2 text-[10px] font-black uppercase tracking-tight transition-all ${
                      answers[item.id] === opt 
                        ? 'bg-indigo-600 border-indigo-600 text-white' 
                        : 'bg-white border-slate-200 text-slate-400 hover:border-indigo-400 hover:text-indigo-600'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
              {showFeedback && (
                <div className={`p-3 rounded-xl text-[11px] font-bold flex gap-2 ${answers[item.id] === item.ans ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700'}`}>
                   {answers[item.id] === item.ans ? <CheckCircle2 size={14} className="shrink-0" /> : <XCircle size={14} className="shrink-0" />}
                   <p>{item.reason}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <div className="max-w-4xl mx-auto pb-24 px-4">
      {/* Header */}
      <div className="mb-10 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-50 rounded-full text-indigo-600 mb-6">
          <Brain size={14} className="animate-pulse" />
          <span className="text-[10px] font-black uppercase tracking-[0.2em]">UA1 - Supuesto Básico</span>
        </div>
        <h2 className="text-4xl font-black text-slate-900 tracking-tighter italic mb-4">Caso Luna, S.L.</h2>
        <p className="text-slate-500 font-bold max-w-lg mx-auto leading-relaxed">
          Inicia la actividad de una papelería y aprende a distinguir entre lo que importa contablemente y lo que no.
        </p>
      </div>

      {step < 5 && (
        <div className="mb-12">
          <div className="flex justify-between items-end mb-4">
            <div>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Actividad actual</p>
              <h3 className="text-xl font-black text-indigo-600">
                {step === 1 && "1. Identificación de Hechos"}
                {step === 2 && "2. Clasificación Técnica"}
                {step === 3 && "3. Estática vs Dinámica"}
                {step === 4 && "4. Análisis e Interpretación"}
              </h3>
            </div>
            <p className="text-sm font-black text-slate-400">{step}/4</p>
          </div>
          <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
             <motion.div 
               className="h-full bg-indigo-600" 
               initial={{ width: 0 }}
               animate={{ width: `${(step / 4) * 100}%` }}
             />
          </div>
        </div>
      )}

      {/* Main Container */}
      <AnimatePresence mode="wait">
        <motion.div
           key={step}
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           exit={{ opacity: 0, y: -20 }}
           className="min-h-[400px]"
        >
          {step === 1 && renderIdentification()}
          {step === 2 && renderClassification()}
          {step === 3 && renderStaticDynamic()}
          {step === 4 && renderInterpretation()}
          {step === 5 && (
            <div className="text-center py-20 space-y-10">
              <div className="relative">
                <div className="absolute inset-0 bg-indigo-200 rounded-full blur-3xl opacity-20 scale-150 animate-pulse"></div>
                <Trophy size={80} className="text-amber-400 mx-auto relative drop-shadow-2xl" />
              </div>
              <div className="space-y-4">
                <h3 className="text-3xl font-black text-slate-900 tracking-tight italic">¡Objetivo Real Conseguido!</h3>
                <p className="text-slate-500 font-bold max-w-sm mx-auto">
                  Has aprendido a distinguir lo económico de lo que no lo es, y a interpretar los flujos de una empresa.
                </p>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-2xl mx-auto pt-4">
                {[
                  { label: "Análisis", val: "100%", icon: Target },
                  { label: "Clasificación", val: "Alta", icon: TrendingUp },
                  { label: "Dinámica", val: "Dominado", icon: Activity }
                ].map(stat => (
                  <div key={stat.label} className="bg-white border-2 border-slate-100 p-5 rounded-2xl shadow-sm">
                    <stat.icon size={20} className="text-indigo-600 mx-auto mb-3" />
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{stat.label}</p>
                    <p className="text-lg font-black text-slate-900">{stat.val}</p>
                  </div>
                ))}
              </div>

              <div className="text-left mt-10">
                <AnalysisAndNormative uaId="UA1" />
              </div>

              <div className="flex gap-3 justify-center pt-10">
                <button
                  onClick={() => { setStep(1); setAnswers({}); setShowFeedback(false); }}
                  className="px-8 py-3 bg-white border-2 border-slate-200 text-slate-600 rounded-xl text-[11px] font-black uppercase tracking-widest hover:bg-slate-50 transition-all"
                >
                  <RotateCcw className="inline-block mr-2" size={14} /> Reiniciar
                </button>
                <button
                  onClick={() => onComplete?.()}
                  className="px-10 py-3 bg-indigo-600 text-white rounded-xl text-[11px] font-black uppercase tracking-widest hover:bg-indigo-700 shadow-xl shadow-indigo-100 transition-all"
                >
                  Regresar al Menu
                </button>
              </div>
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      {/* Persistence and Next */}
      {step < 5 && (
        <div className="mt-12 flex justify-end gap-3 sticky bottom-8">
          {!showFeedback ? (
            <button
              onClick={() => setShowFeedback(true)}
              className="group px-12 py-4 bg-slate-900 text-white rounded-2xl text-[11px] font-black uppercase tracking-widest transition-all hover:bg-indigo-600 shadow-2xl flex items-center gap-3"
            >
              Comprobar <ArrowRight className="group-hover:translate-x-1 transition-transform" size={16} />
            </button>
          ) : (
            <button
              onClick={nextStep}
              className="group px-12 py-4 bg-indigo-600 text-white rounded-2xl text-[11px] font-black uppercase tracking-widest transition-all hover:bg-indigo-700 shadow-2xl flex items-center gap-3"
            >
              {step === 4 ? "Finalizar" : "Continuar"} <ArrowRight className="group-hover:translate-x-1 transition-transform" size={16} />
            </button>
          )}
        </div>
      )}
    </div>
  );
}

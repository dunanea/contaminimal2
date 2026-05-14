import PageBanner from './PageBanner';
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { AlertCircle, ArrowRight, Brain, Calculator, ChevronRight, CheckCircle2, Landmark, Layers, PenTool, Scale, Target, Undo2 } from 'lucide-react';
import { validateAccountingEquation } from '../utils/accounting';

import AnalysisAndNormative from './AnalysisAndNormative';

interface PatrimonyPracticeUA2Props {
  onComplete?: () => void;
  onNavigateToQuiz?: () => void;
}

export default function PatrimonyPracticeUA2({ onComplete, onNavigateToQuiz }: PatrimonyPracticeUA2Props) {
  const [currentStep, setCurrentStep] = useState(0);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error', message: string } | null>(null);

  const handleNextStep = () => {
    // Si estamos en el último paso y ya está validado, finalizamos
    if (currentStep === 2 && ex3Validated) {
      onComplete?.();
      return;
    }

    // Si el paso actual está validado, avanzamos al siguiente
    const canAdvance = (currentStep === 0 && ex1Validated) || (currentStep === 1 && ex2Validated) || (currentStep === 2 && ex3Validated);
    
    if (canAdvance && currentStep < 2) {
      setCurrentStep(prev => prev + 1);
      setFeedback(null);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (!canAdvance) {
      // Si intenta avanzar sin validar, mostramos un recordatorio o validamos automáticamente si es posible
      setFeedback({ type: 'error', message: 'Debes validar correctamente el ejercicio actual antes de pasar al siguiente paso.' });
    } else if (currentStep === 2 && !ex3Validated) {
       setFeedback({ type: 'error', message: 'Por favor, valida el último ejercicio para finalizar la práctica.' });
    }
  };

  // Exercise 1: Tech Innovators S.A.
  const [ex1Answers, setEx1Answers] = useState({ activo: '', pasivo: '', neto: '' });
  const [ex1Validated, setEx1Validated] = useState(false);

  // Exercise 2: Green Energy Ltd.
  const [ex2Answers, setEx2Answers] = useState<Record<string, string>>({});
  const [ex2Validated, setEx2Validated] = useState(false);

  // Exercise 3: Fundamentals
  const [ex3Answers, setEx3Answers] = useState({ definition: '', equation: '' });
  const [ex3Validated, setEx3Validated] = useState(false);

  const validateEx1 = () => {
    const a = parseInt(ex1Answers.activo);
    const p = parseInt(ex1Answers.pasivo);
    const n = parseInt(ex1Answers.neto);

    const correctA = 15000 + 5000 + 3000 + 2000; // 25000
    const correctP = 4000 + 6000 + 1000; // 11000
    const correctN = correctA - correctP; // 14000

    if (a === correctA && p === correctP && n === correctN) {
      setFeedback({ type: 'success', message: '¡Perfecto! Has identificado correctamente que Activo (25.000€) - Pasivo (11.000€) = Patrimonio Neto (14.000€).' });
      setEx1Validated(true);
    } else {
      let msg = 'Hay errores en los cálculos. ';
      if (a !== correctA) msg += 'El Activo debe sumar todos los bienes y derechos (Maquinaria, Banco, Inventario, Clientes). ';
      if (p !== correctP) msg += 'El Pasivo debe sumar todas las deudas (Proveedores, Préstamos, Acreedores). ';
      if (a - p !== n) msg += 'Recuerda que el Neto siempre debe ser la diferencia entre Activo y Pasivo.';
      setFeedback({ type: 'error', message: msg });
    }
  };

  const ex2Items = [
    { id: 'terrenos', name: 'Terrenos', value: '50.000 €', correct: 'ANC', reason: 'Un terreno es un activo permanente (No Corriente) destinado a largo plazo.' },
    { id: 'deuda', name: 'Deuda a largo plazo', value: '20.000 €', correct: 'PNC', reason: 'Si es a largo plazo (>1 año), es Pasivo No Corriente.' },
    { id: 'inventario', name: 'Inventario de productos', value: '10.000 €', correct: 'AC', reason: 'Los productos para la venta son Activo Corriente (se espera vender pronto).' },
    { id: 'cuentas', name: 'Cuentas por cobrar', value: '5.000 €', correct: 'AC', reason: 'Los derechos de cobro comerciales suelen ser a corto plazo (Activo Corriente).' },
    { id: 'proveedores', name: 'Proveedores a corto plazo', value: '3.000 €', correct: 'PC', reason: 'Las deudas con proveedores por compras habituales son Pasivo Corriente.' },
    { id: 'efectivo', name: 'Efectivo en caja', value: '2.000 €', correct: 'AC', reason: 'El dinero líquido es el activo más corriente de todos.' },
  ];

  const validateEx2 = () => {
    const incorrectItems = ex2Items.filter(item => ex2Answers[item.id] !== item.correct);
    if (incorrectItems.length === 0) {
      setFeedback({ type: 'success', message: '¡Excelente! Has clasificado correctamente todos los elementos basándote en su disponibilidad y exigibilidad.' });
      setEx2Validated(true);
    } else {
      const firstError = incorrectItems[0];
      setFeedback({ 
        type: 'error', 
        message: `Error en "${firstError.name}": ${firstError.reason}` 
      });
    }
  };

  const validateEx3 = () => {
    const defOk = ex3Answers.definition.toLowerCase().includes('imagen fiel') || ex3Answers.definition.toLowerCase().includes('registrar');
    const eqOk = validateAccountingEquation(ex3Answers.equation);
    
    if (defOk && eqOk) {
      setFeedback({ type: 'success', message: '¡Muy bien! Tienes claros los conceptos fundamentales. Ahora puedes finalizar la práctica manualmente.' });
      setEx3Validated(true);
    } else {
      setFeedback({ 
        type: 'error', 
        message: !eqOk 
          ? 'Revisa la relación entre activo, pasivo y patrimonio neto.'
          : 'Revisa las respuestas. Asegúrate de que la definición sea coherente.'
      });
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-20">
      <PageBanner 
        title="Prácticas UA2: El Patrimonio" 
        subtitle="Domina la estructura patrimonial, la clasificación de activos y pasivos, y la ecuación fundamental de la contabilidad." 
        icon={Layers} 
      />

      {/* STEP NAVIGATION */}
      <div className="flex gap-2">
        {['Cálculo PN', 'Clasificación', 'Fundamentos'].map((label, idx) => (
          <button
            key={label}
            onClick={() => { setCurrentStep(idx); setFeedback(null); }}
            className={`flex-1 py-3 rounded-2xl font-black text-[10px] uppercase tracking-widest transition-all ${
              currentStep === idx 
                ? 'bg-slate-900 text-white shadow-lg shadow-slate-200' 
                : 'bg-white text-slate-400 border border-slate-200 hover:bg-slate-50'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentStep}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden"
        >
          {/* STEP 1: CALCULATION */}
          {currentStep === 0 && (
            <div className="p-6 space-y-8">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center">
                    <Calculator size={20} />
                  </div>
                  <h2 className="text-xl font-black text-slate-900 uppercase tracking-tight">Tech Innovators S.A.</h2>
                </div>
                <div className="bg-emerald-50 text-emerald-600 px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest border border-emerald-100">Ejercicio 1</div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
                    <h3 className="font-black text-slate-900 text-xs uppercase tracking-widest mb-4 flex items-center gap-2">
                      <Target size={14} className="text-indigo-600" /> Datos de la Empresa
                    </h3>
                    <div className="space-y-4">
                      <div>
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1.5 flex items-center gap-2">Bienes y Derechos</p>
                        <ul className="text-xs font-bold text-slate-600 space-y-1 ml-4">
                          <li>• Maquinaria: 15.000 €</li>
                          <li>• Efectivo en banco: 5.000 €</li>
                          <li>• Inventario: 3.000 €</li>
                          <li>• Cuentas por cobrar: 2.000 €</li>
                        </ul>
                      </div>
                      <div>
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1.5 mt-4 flex items-center gap-2">Obligaciones</p>
                        <ul className="text-xs font-bold text-slate-600 space-y-1 ml-4">
                          <li>• Proveedores: 4.000 €</li>
                          <li>• Préstamo a largo plazo: 6.000 €</li>
                          <li>• Acreedores a corto plazo: 1.000 €</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-6">
                  <h3 className="font-black text-slate-900 text-xs uppercase tracking-widest flex items-center gap-2">
                    <PenTool size={14} className="text-indigo-600" /> Tu Respuesta
                  </h3>
                  <div className="space-y-4">
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Total Activo (€)</label>
                      <input 
                        type="number" 
                        value={ex1Answers.activo}
                        onChange={(e) => setEx1Answers(prev => ({ ...prev, activo: e.target.value }))}
                        className="w-full bg-slate-50 border-2 border-slate-100 rounded-xl px-4 py-3 font-black text-indigo-600 focus:border-indigo-500 outline-none transition-all placeholder:text-slate-300"
                        placeholder="0"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Total Pasivo (€)</label>
                      <input 
                        type="number" 
                        value={ex1Answers.pasivo}
                        onChange={(e) => setEx1Answers(prev => ({ ...prev, pasivo: e.target.value }))}
                        className="w-full bg-slate-50 border-2 border-slate-100 rounded-xl px-4 py-3 font-black text-rose-600 focus:border-rose-500 outline-none transition-all placeholder:text-slate-300"
                        placeholder="0"
                      />
                    </div>
                    <div className="space-y-1.5 pt-4 border-t border-slate-100">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Patrimonio Neto (€)</label>
                      <input 
                        type="number" 
                        value={ex1Answers.neto}
                        onChange={(e) => setEx1Answers(prev => ({ ...prev, neto: e.target.value }))}
                        className="w-full bg-indigo-50 border-2 border-indigo-200 rounded-xl px-4 py-4 font-black text-indigo-700 text-lg focus:border-indigo-500 outline-none transition-all placeholder:text-indigo-200 shadow-sm"
                        placeholder="0"
                      />
                    </div>
                  </div>
                  
                  <button 
                    disabled={ex1Validated}
                    onClick={validateEx1}
                    className={`w-full py-4 rounded-2xl font-black text-xs uppercase tracking-widest transition-all flex items-center justify-center gap-2 ${
                      ex1Validated ? 'bg-emerald-500 text-white shadow-emerald-100' : 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-lg shadow-indigo-100 active:scale-95'
                    }`}
                  >
                    {ex1Validated ? <CheckCircle2 size={18} /> : null}
                    {ex1Validated ? 'LOGRADO' : 'VALIDAR RESPUESTAS'}
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* STEP 2: CLASSIFICATION */}
          {currentStep === 1 && (
            <div className="p-8 space-y-8">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center">
                    <Scale size={20} />
                  </div>
                  <h2 className="text-xl font-black text-slate-900 uppercase tracking-tight">Green Energy Ltd.</h2>
                </div>
                <div className="bg-emerald-50 text-emerald-600 px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest border border-emerald-100">Ejercicio 2</div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="border-b border-slate-100">
                      <th className="px-4 py-3 text-left text-[10px] font-black text-slate-400 uppercase tracking-widest">Elemento Patrimonial</th>
                      <th className="px-4 py-3 text-left text-[10px] font-black text-slate-400 uppercase tracking-widest">Valor</th>
                      <th className="px-4 py-3 text-left text-[10px] font-black text-slate-400 uppercase tracking-widest">Clasificación Correcta</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50">
                    {ex2Items.map((item) => (
                      <tr key={item.id}>
                        <td className="px-4 py-4 text-sm font-bold text-slate-900">{item.name}</td>
                        <td className="px-4 py-4 text-sm font-medium text-slate-500">{item.value}</td>
                        <td className="px-4 py-4">
                          <select 
                            value={ex2Answers[item.id] || ''}
                            onChange={(e) => setEx2Answers(prev => ({ ...prev, [item.id]: e.target.value }))}
                            className="bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-xs font-black text-slate-700 outline-none focus:border-indigo-400 w-full"
                          >
                            <option value="">Seleccionar...</option>
                            <option value="AC">Activo Corriente</option>
                            <option value="ANC">Activo No Corriente</option>
                            <option value="PC">Pasivo Corriente</option>
                            <option value="PNC">Pasivo No Corriente</option>
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <button 
                disabled={ex2Validated}
                onClick={validateEx2}
                className={`w-full py-4 rounded-2xl font-black text-xs uppercase tracking-widest transition-all flex items-center justify-center gap-2 ${
                  ex2Validated ? 'bg-emerald-500 text-white shadow-emerald-100' : 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-lg shadow-indigo-100 active:scale-95'
                }`}
              >
                {ex2Validated ? <CheckCircle2 size={18} /> : null}
                {ex2Validated ? 'CLASIFICACIÓN CORRECTA' : 'COMPROBAR CLASIFICACIÓN'}
              </button>
            </div>
          )}

          {/* STEP 3: FUNDAMENTALS */}
          {currentStep === 2 && (
            <div className="p-8 space-y-8">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-amber-50 text-amber-600 rounded-xl flex items-center justify-center">
                    <Brain size={20} />
                  </div>
                  <h2 className="text-xl font-black text-slate-900 uppercase tracking-tight">Fundamentos y Repaso</h2>
                </div>
                <div className="bg-emerald-50 text-emerald-600 px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest border border-emerald-100">Ejercicio 3</div>
              </div>

              <div className="space-y-6">
                <div className="space-y-3">
                  <h3 className="font-black text-[10px] text-slate-400 uppercase tracking-widest">1. Define qué es la contabilidad y su importancia</h3>
                  <textarea 
                    value={ex3Answers.definition}
                    onChange={(e) => setEx3Answers(prev => ({ ...prev, definition: e.target.value }))}
                    className="w-full h-24 bg-slate-50 border-2 border-slate-100 rounded-2xl p-4 font-medium text-sm text-slate-700 focus:border-indigo-500 outline-none transition-all resize-none"
                    placeholder="Escribe tu definición aquí..."
                  />
                  <p className="text-[10px] text-slate-400 font-bold italic">Pista: Menciona palabras como "registrar", "analizar" o "imagen fiel".</p>
                </div>

                <div className="space-y-3">
                  <h3 className="font-black text-[10px] text-slate-400 uppercase tracking-widest">2. Ecuación fundamental de la contabilidad</h3>
                  <input 
                    type="text" 
                    value={ex3Answers.equation}
                    onChange={(e) => setEx3Answers(prev => ({ ...prev, equation: e.target.value }))}
                    className="w-full bg-slate-50 border-2 border-slate-100 rounded-xl px-4 py-3 font-black text-indigo-600 focus:border-indigo-500 outline-none transition-all"
                    placeholder="Ej: Activo = Pasivo + ?"
                  />
                </div>
              </div>

              <button 
                disabled={ex3Validated}
                onClick={validateEx3}
                className={`w-full py-4 rounded-2xl font-black text-xs uppercase tracking-widest transition-all flex items-center justify-center gap-2 ${
                  ex3Validated ? 'bg-emerald-100 text-emerald-600 cursor-default' : 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-lg shadow-indigo-100 active:scale-95'
                }`}
              >
                {ex3Validated ? <CheckCircle2 size={18} /> : null}
                {ex3Validated ? 'EJERCICIOS COMPLETADOS' : 'COMPROBAR ÚLTIMO PASO'}
              </button>

              <AnimatePresence>
                {ex3Validated && (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="bg-emerald-600 p-6 rounded-2xl text-center shadow-xl shadow-emerald-100 mt-6"
                   >
                    <CheckCircle2 size={32} className="text-white mx-auto mb-3" />
                    <h4 className="text-white font-black text-sm uppercase tracking-widest mb-2">¡Práctica UA2 Finalizada!</h4>
                    <p className="text-emerald-50 text-[10px] font-bold mb-4">Has superado todos los retos de esta unidad. Pulsa el botón para guardar tu progreso.</p>
                    <button 
                      onClick={() => onComplete?.()}
                      className="w-full py-4 bg-white text-emerald-700 rounded-xl font-black text-xs uppercase tracking-[0.2em] shadow-lg hover:bg-emerald-50 transition-all"
                    >
                      Confirmar y Finalizar UA
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )}

          {/* FEEDBACK AREA */}
          <AnimatePresence>
            {feedback && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className={`px-8 py-4 flex items-center gap-3 font-bold text-xs ${
                  feedback.type === 'success' ? 'bg-emerald-50 text-emerald-700 border-t border-emerald-100' : 'bg-rose-50 text-rose-700 border-t border-rose-100'
                }`}
              >
                {feedback.type === 'success' ? <CheckCircle2 size={16} /> : <AlertCircle size={16} />}
                {feedback.message}
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </AnimatePresence>

      <AnalysisAndNormative uaId="UA2" />

      {/* FOOTER ACTIONS */}
      <div className="flex flex-col sm:flex-row gap-4 items-center justify-between bg-white border border-slate-200 p-6 rounded-2xl shadow-sm">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-slate-400 shadow-sm">
            <Undo2 size={20} />
          </div>
          <div>
            <h4 className="text-sm font-black text-slate-900 uppercase tracking-tight">Menú de Prácticas</h4>
            <p className="text-[10px] font-medium text-slate-500">Vuelve al centro de entrenamiento</p>
          </div>
        </div>
        <div className="flex gap-3 w-full sm:w-auto">
          <button 
             onClick={handleNextStep}
             className="px-6 py-3 bg-indigo-600 text-white rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100 flex items-center gap-2"
          >
             {currentStep === 2 ? 'Finalizar Práctica' : 'Siguiente Paso'} <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}

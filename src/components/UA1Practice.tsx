import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Brain, 
  CheckCircle2, 
  XCircle, 
  ArrowRight, 
  Target, 
  FileText,
  MousePointer2,
  HelpCircle,
  Trophy,
  RotateCcw,
  Eye,
  AlertCircle
} from 'lucide-react';

import AnalysisAndNormative from './AnalysisAndNormative';

interface UA1PracticeProps {
  onComplete?: () => void;
}

export default function UA1Practice({ onComplete }: UA1PracticeProps) {
  const [step, setStep] = useState(1);
  const [answers, setAnswers] = useState<Record<string, any>>({});
  const [showFeedback, setShowFeedback] = useState(false);
  const [score, setScore] = useState(0);

  // --- Step 1: Identificar Información ---
  const part1Items = [
    { id: 'p1_1', text: "El dueño de la empresa compra un coche para uso personal.", correct: false, reason: "Es un gasto personal, no afecta al patrimonio de la empresa (Principio de Entidad)." },
    { id: 'p1_2', text: "La empresa compra mobiliario para la oficina.", correct: true, reason: "Es un hecho económico medible que afecta al activo de la empresa." },
    { id: 'p1_3', text: "Un empleado se siente desmotivado.", correct: false, reason: "Aunque afecta a la productividad, no es un hecho económico directamente medible en contabilidad." },
    { id: 'p1_4', text: "La empresa vende productos por 1.000 €.", correct: true, reason: "Es una transacción comercial medible que genera un ingreso." },
    { id: 'p1_5', text: "El gerente cree que el próximo año irá mejor.", correct: false, reason: "Las expectativas o creencias no son hechos económicos registrados hasta que se materializan." }
  ];

  // --- Step 2: Funciones ---
  const part2Items = [
    { id: 'p2_1', query: "Saber cuánto dinero tiene la empresa hoy", options: ["Toma de decisiones", "Medir la realidad económica", "Comunicar información", "Informar a terceros"], correct: "Medir la realidad económica" },
    { id: 'p2_2', query: "Registrar una venta", options: ["Toma de decisiones", "Medir la realidad económica", "Comunicar información", "Informar a terceros"], correct: "Medir la realidad económica" },
    { id: 'p2_3', query: "Analizar si la empresa gana o pierde dinero", options: ["Toma de decisiones", "Medir la realidad económica", "Comunicar información", "Informar a terceros"], correct: "Toma de decisiones" },
    { id: 'p2_4', query: "Presentar datos a Hacienda", options: ["Toma de decisiones", "Medir la realidad económica", "Comunicar información", "Informar a terceros"], correct: "Informar a terceros" }
  ];

  // --- Step 3: Verdadero/Falso ---
  const part3Items = [
    { id: 'p3_1', text: "La contabilidad solo sirve para Hacienda.", correct: false, reason: "Falso. Es vital para la gestión interna, bancos, socios y proveedores." },
    { id: 'p3_2', text: "La contabilidad refleja la realidad económica de la empresa.", correct: true, reason: "Verdadero. Ese es su objetivo principal: ser un espejo del patrimonio y resultados." },
    { id: 'p3_3', text: "Todo lo que ocurre en una empresa se registra contablemente.", correct: false, reason: "Falso. Solo se registran los hechos con impacto económico medible." },
    { id: 'p3_4', text: "La contabilidad ayuda a tomar decisiones.", correct: true, reason: "Verdadero. Sin datos fiables, las decisiones son meras suposiciones." },
    { id: 'p3_5', text: "Solo los contables usan la información contable.", correct: false, reason: "Falso. La usan directivos, inversores, empleados y entidades públicas." }
  ];

  const handleAnswer = (id: string, value: any) => {
    setAnswers(prev => ({ ...prev, [id]: value }));
  };

  const validateStep = () => {
    setShowFeedback(true);
    let stepScore = 0;
    
    if (step === 1) {
      part1Items.forEach(item => {
        if (answers[item.id] === item.correct) stepScore++;
      });
    } else if (step === 2) {
      part2Items.forEach(item => {
        if (answers[item.id] === item.correct) stepScore++;
      });
    } else if (step === 3) {
      part3Items.forEach(item => {
        if (answers[item.id] === item.correct) stepScore++;
      });
    }

    setScore(prev => prev + stepScore);
  };

  const nextStep = () => {
    setShowFeedback(false);
    setStep(prev => prev + 1);
  };

  const reset = () => {
    setStep(1);
    setAnswers({});
    setShowFeedback(false);
    setScore(0);
  };

  const renderStep1 = () => (
    <div className="space-y-6">
      <div className="bg-amber-50 border-l-4 border-amber-400 p-4 rounded-r-xl">
        <div className="flex gap-3">
          <Brain className="text-amber-600 shrink-0" />
          <div>
            <h4 className="text-sm font-black text-amber-900 uppercase tracking-tight">Regla de Oro</h4>
            <p className="text-xs font-bold text-amber-800">Contabilidad = Hechos económicos medibles</p>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <p className="text-sm font-bold text-slate-600 italic">¿Deben registrarse estos hechos en la contabilidad?</p>
        
        {part1Items.map((item) => (
          <div key={item.id} className="bg-white border-2 border-slate-100 rounded-2xl p-4 transition-all hover:border-indigo-100 shadow-sm">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <p className="text-sm font-bold text-slate-800 flex-1">{item.text}</p>
              <div className="flex gap-2">
                <button
                  disabled={showFeedback}
                  onClick={() => handleAnswer(item.id, true)}
                  className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
                    answers[item.id] === true 
                      ? 'bg-indigo-600 text-white' 
                      : 'bg-slate-100 text-slate-400 hover:bg-slate-200'
                  }`}
                >
                  Sí (Registrar)
                </button>
                <button
                  disabled={showFeedback}
                  onClick={() => handleAnswer(item.id, false)}
                  className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
                    answers[item.id] === false 
                      ? 'bg-indigo-600 text-white' 
                      : 'bg-slate-100 text-slate-400 hover:bg-slate-200'
                  }`}
                >
                  No Registrar
                </button>
              </div>
            </div>
            
            {showFeedback && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className={`mt-4 p-3 rounded-xl flex gap-2 items-start ${
                  answers[item.id] === item.correct ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700'
                }`}
              >
                {answers[item.id] === item.correct ? <CheckCircle2 size={16} /> : <XCircle size={16} />}
                <p className="text-[10px] font-bold leading-relaxed">{item.reason}</p>
              </motion.div>
            )}
          </div>
        ))}
      </div>
    </div>
  );

  const renderStep2 = () => (
    <div className="space-y-6">
      <p className="text-sm font-bold text-slate-600">Relaciona cada situación con su función contable:</p>
      
      <div className="grid grid-cols-1 gap-4">
        {part2Items.map((item) => (
          <div key={item.id} className="bg-white border-2 border-slate-100 rounded-2xl p-5 shadow-sm">
            <h5 className="text-sm font-black text-slate-800 mb-4 flex items-center gap-2">
              <Target size={16} className="text-indigo-600" />
              {item.query}
            </h5>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {item.options.map(opt => (
                <button
                  key={opt}
                  disabled={showFeedback}
                  onClick={() => handleAnswer(item.id, opt)}
                  className={`p-3 rounded-xl border-2 transition-all text-left text-[10px] font-bold ${
                    answers[item.id] === opt 
                      ? 'bg-indigo-600 border-indigo-600 text-white' 
                      : 'bg-white border-slate-100 text-slate-600 hover:border-indigo-100'
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
            
            {showFeedback && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className={`mt-4 p-3 rounded-xl flex justify-between items-center ${
                  answers[item.id] === item.correct ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700'
                }`}
              >
                <div className="flex gap-2 items-center">
                  {answers[item.id] === item.correct ? <CheckCircle2 size={14} /> : <XCircle size={14} />}
                  <span className="text-[10px] font-black uppercase tracking-widest">
                    {answers[item.id] === item.correct ? '¡Correcto!' : 'Incorrecto'}
                  </span>
                </div>
                {! (answers[item.id] === item.correct) && (
                  <span className="text-[9px] font-bold">Respuesta correcta: {item.correct}</span>
                )}
              </motion.div>
            )}
          </div>
        ))}
      </div>
    </div>
  );

  const renderStep3 = () => (
    <div className="space-y-6">
      <p className="text-sm font-bold text-slate-600">Verdadero o Falso (Piensa antes de marcar):</p>
      
      <div className="grid grid-cols-1 gap-4">
        {part3Items.map((item) => (
          <div key={item.id} className="bg-white border-2 border-slate-100 rounded-2xl p-5 shadow-sm">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <p className="text-sm font-bold text-slate-800">{item.text}</p>
              <div className="flex gap-2">
                <button
                  disabled={showFeedback}
                  onClick={() => handleAnswer(item.id, true)}
                  className={`w-28 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
                    answers[item.id] === true 
                      ? 'bg-emerald-600 text-white' 
                      : 'bg-slate-100 text-slate-400 hover:bg-slate-200'
                  }`}
                >
                  Verdadero
                </button>
                <button
                  disabled={showFeedback}
                  onClick={() => handleAnswer(item.id, false)}
                  className={`w-28 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
                    answers[item.id] === false 
                      ? 'bg-rose-600 text-white' 
                      : 'bg-slate-100 text-slate-400 hover:bg-slate-200'
                  }`}
                >
                  Falso
                </button>
              </div>
            </div>
            
            {showFeedback && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className={`mt-4 p-3 rounded-xl flex gap-2 items-start ${
                  answers[item.id] === item.correct ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700'
                }`}
              >
                {answers[item.id] === item.correct ? <CheckCircle2 size={16} /> : <XCircle size={16} />}
                <p className="text-[10px] font-bold leading-relaxed">{item.reason}</p>
              </motion.div>
            )}
          </div>
        ))}
      </div>
      
      {showFeedback && (
        <AlertCircle className="text-slate-400 mx-auto animate-pulse" size={24} />
      )}
    </div>
  );

  const renderFinal = () => (
    <div className="space-y-8 py-10 text-center">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="w-24 h-24 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-6"
      >
        <Trophy size={48} className="text-indigo-600" />
      </motion.div>
      <h3 className="text-2xl font-black text-slate-900 tracking-tight">¡Misión Cumplida!</h3>
      <p className="text-slate-500 max-w-sm mx-auto font-medium">
        Has completado el primer contacto con la contabilidad. Ahora sabes que va mucho más allá de los impuestos: es el radar de cualquier negocio.
      </p>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-md mx-auto mt-10">
        <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200">
          <h5 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-1">Tu Enfoque Acumulado</h5>
          <p className="text-xl font-black text-emerald-600">{score} / 14</p>
        </div>
        <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200">
          <h5 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-1">Nivel Alcanzado</h5>
          <p className="text-xl font-black text-indigo-600">Aprendiz Ágil</p>
        </div>
      </div>

      <div className="space-y-8 mt-12 text-left">
        <AnalysisAndNormative uaId="UA1" />
      </div>

      <div className="flex flex-col sm:flex-row gap-3 justify-center mt-12">
        <button
          onClick={reset}
          className="px-8 py-3 bg-white border-2 border-slate-200 text-slate-600 rounded-2xl text-[11px] font-black uppercase tracking-widest transition-all hover:bg-slate-50"
        >
          Reiniciar
        </button>
        <button
          onClick={() => onComplete?.()}
          className="px-10 py-3 bg-indigo-600 text-white rounded-2xl text-[11px] font-black uppercase tracking-widest transition-all hover:bg-indigo-700 shadow-lg shadow-indigo-200"
        >
          Finalizar Práctica
        </button>
      </div>
    </div>
  );

  return (
    <div className="max-w-3xl mx-auto pb-20">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <div className="bg-indigo-600 p-2 rounded-lg text-white">
            <Brain size={20} />
          </div>
          <span className="text-[10px] font-black text-indigo-600 uppercase tracking-widest">Práctica UA1</span>
        </div>
        <h2 className="text-3xl font-black text-slate-900 tracking-tight italic">
          {step === 1 && "¿Qué registramos?"}
          {step === 2 && "Funciones de la Contabilidad"}
          {step === 3 && "Verdad o Mito"}
          {step === 4 && "Resultados Finales"}
        </h2>
        {step < 4 && (
          <div className="mt-6 h-1 w-full bg-slate-100 rounded-full overflow-hidden">
            <motion.div 
              className="h-full bg-indigo-600" 
              initial={{ width: 0 }}
              animate={{ width: `${(step / 3) * 100}%` }}
            />
          </div>
        )}
      </div>

      {/* Content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
        >
          {step === 1 && renderStep1()}
          {step === 2 && renderStep2()}
          {step === 3 && renderStep3()}
          {step === 4 && renderFinal()}
        </motion.div>
      </AnimatePresence>

      {/* Footer Actions */}
      {step < 4 && (
        <div className="mt-12 flex justify-end">
          {!showFeedback ? (
            <button
              onClick={validateStep}
              className="px-10 py-4 bg-slate-900 text-white rounded-2xl text-xs font-black uppercase tracking-widest transition-all hover:bg-indigo-600 shadow-xl shadow-indigo-100 flex items-center justify-center gap-2"
            >
              Comprobar Respuestas <ArrowRight size={16} />
            </button>
          ) : (
            <button
              onClick={nextStep}
              className="px-10 py-4 bg-indigo-600 text-white rounded-2xl text-xs font-black uppercase tracking-widest transition-all hover:bg-indigo-700 shadow-xl shadow-indigo-100 flex items-center justify-center gap-2"
            >
              {step === 3 ? "Finalizar" : "Siguiente Parte"} <ArrowRight size={16} />
            </button>
          )}
        </div>
      )}
    </div>
  );
}

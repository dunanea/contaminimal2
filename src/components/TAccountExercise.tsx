import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Plus, 
  Trash2, 
  CheckCircle2, 
  XCircle, 
  Info, 
  ArrowRight,
  RotateCcw,
  Calculator,
  ArrowUpCircle,
  ArrowDownCircle
} from 'lucide-react';

interface Movement {
  amount: number;
  side: 'debe' | 'haber';
}

interface Step {
  title: string;
  description: string;
  targetAmount: number;
  targetSide: 'debe' | 'haber';
  explanation: string;
}

import PageBanner from './PageBanner';

interface TAccountExerciseProps {
  onComplete?: () => void;
}

export default function TAccountExercise({ onComplete }: TAccountExerciseProps) {
  const [step, setStep] = useState(1);
  const [history, setHistory] = useState<Movement[]>([]);
  const [userInput, setUserInput] = useState<{ amount: string, side: 'debe' | 'haber' | null }>({
    amount: '',
    side: null
  });
  const [balanceInput, setBalanceInput] = useState('');
  const [feedback, setFeedback] = useState<{ type: 'error' | 'success', message: string } | null>(null);
  const [isFinished, setIsFinished] = useState(false);

  const steps: Step[] = [
    {
      title: 'Hecho 1: Venta a Crédito',
      description: 'Una empresa realiza una venta a crédito de mercaderías por valor de 1.200 € a un cliente.',
      targetAmount: 1200,
      targetSide: 'debe',
      explanation: 'Una venta a crédito genera un derecho de cobro (Activo). Los aumentos de Activo se registran en el DEBE.'
    },
    {
      title: 'Hecho 2: Cobro Parcial',
      description: 'A los 15 días, el cliente paga 500 € en efectivo (suponemos que entra en la cuenta de clientes la entrega).',
      targetAmount: 500,
      targetSide: 'haber',
      explanation: 'Cuando el cliente paga, el derecho de cobro disminuye. Las disminuciones de Activo se registran en el HABER.'
    }
  ];

  const handleMovementSubmit = () => {
    if (!userInput.amount || !userInput.side) {
      setFeedback({ type: 'error', message: 'Por favor, introduce un importe y selecciona Debe o Haber.' });
      return;
    }

    const amount = parseFloat(userInput.amount);
    const currentStep = steps[step - 1];

    if (amount === currentStep.targetAmount && userInput.side === currentStep.targetSide) {
      setHistory([...history, { amount, side: userInput.side }]);
      setFeedback({ type: 'success', message: `¡Correcto! ${currentStep.explanation}` });
      setUserInput({ amount: '', side: null });
      setStep(step + 1);
    } else {
      let msg = 'Importe o posición incorrecta. ';
      if (userInput.side !== currentStep.targetSide) {
        msg += userInput.side === 'debe' 
          ? 'Has puesto el importe en el Debe, pero piensa: ¿el derecho de cobro aumenta o disminuye?' 
          : 'Has puesto el importe en el Haber, pero piensa: ¿estamos ganando o perdiendo el derecho inicial?';
      } else {
        msg += 'Revisa la cifra indicada en el enunciado.';
      }
      setFeedback({ type: 'error', message: msg });
    }
  };

  const handleBalanceSubmit = () => {
    const totalDebe = history.filter(m => m.side === 'debe').reduce((acc, m) => acc + m.amount, 0);
    const totalHaber = history.filter(m => m.side === 'haber').reduce((acc, m) => acc + m.amount, 0);
    const correctBalance = totalDebe - totalHaber;

    if (parseFloat(balanceInput) === correctBalance) {
      setFeedback({ 
        type: 'success', 
        message: `¡Excelente! El saldo final es de ${correctBalance} €. Al ser el Debe mayor que el Haber, tenemos un Saldo Deudor.` 
      });
      setIsFinished(true);
    } else {
      setFeedback({ 
        type: 'error', 
        message: `Saldo incorrecto. Recuerda: Saldo = Suma Debe (${totalDebe}) - Suma Haber (${totalHaber}).` 
      });
    }
  };

  const reset = () => {
    setStep(1);
    setHistory([]);
    setUserInput({ amount: '', side: null });
    setBalanceInput('');
    setFeedback(null);
    setIsFinished(false);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-20">
      <PageBanner 
        title="Práctica de Cuenta en 'T'" 
        subtitle="Aprende a registrar movimientos y calcular saldos en la cuenta de Clientes." 
        icon={Calculator} 
      />

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Left Column: Instructions and Input */}
        <div className="space-y-6">
          <AnimatePresence mode="wait">
            {!isFinished && step <= steps.length ? (
              <motion.div
                key={step}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="bg-indigo-50 border border-indigo-100 p-6 rounded-2xl space-y-4"
              >
                <div className="flex items-center gap-2 text-indigo-600">
                  <span className="text-[10px] font-black uppercase tracking-widest px-2 py-1 bg-white rounded-lg border border-indigo-200">Paso {step}</span>
                </div>
                <h2 className="text-xl font-bold text-slate-900">{steps[step - 1].title}</h2>
                <p className="text-slate-600 leading-relaxed font-medium">{steps[step - 1].description}</p>

                <div className="pt-4 space-y-4">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Importe (€)</label>
                    <input 
                      type="number"
                      value={userInput.amount}
                      onChange={(e) => setUserInput({ ...userInput, amount: e.target.value })}
                      placeholder="Ej: 1000"
                      className="w-full px-5 py-4 bg-white border border-slate-200 rounded-2xl font-bold text-slate-800 focus:outline-none focus:ring-4 focus:ring-indigo-100 transition-all"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <button 
                      onClick={() => setUserInput({ ...userInput, side: 'debe' })}
                      className={`py-4 rounded-2xl font-black uppercase tracking-widest text-[10px] transition-all flex items-center justify-center gap-2 ${
                        userInput.side === 'debe' 
                          ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200' 
                          : 'bg-white border border-slate-200 text-slate-400 hover:bg-slate-50'
                      }`}
                    >
                      <Plus size={16} /> Debe
                    </button>
                    <button 
                      onClick={() => setUserInput({ ...userInput, side: 'haber' })}
                      className={`py-4 rounded-2xl font-black uppercase tracking-widest text-[10px] transition-all flex items-center justify-center gap-2 ${
                        userInput.side === 'haber' 
                          ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200' 
                          : 'bg-white border border-slate-200 text-slate-400 hover:bg-slate-50'
                      }`}
                    >
                      <Trash2 size={16} /> Haber
                    </button>
                  </div>

                  <button 
                    onClick={handleMovementSubmit}
                    className="w-full py-5 bg-slate-900 text-white rounded-xl font-black uppercase tracking-widest text-xs hover:bg-black transition-all shadow-xl shadow-slate-100 flex items-center justify-center gap-3"
                  >
                    Registrar Movimiento <ArrowRight size={16} />
                  </button>
                </div>
              </motion.div>
            ) : !isFinished ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-amber-50 border border-amber-100 p-6 rounded-2xl space-y-6 text-center"
              >
                <div className="w-16 h-16 bg-amber-500 rounded-xl flex items-center justify-center text-white mx-auto shadow-xl shadow-amber-100">
                  <Calculator size={32} />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-slate-900">Cálculo del Saldo Final</h2>
                  <p className="text-slate-600 text-sm mt-2">Suma los movimientos y determina el saldo resultante de la cuenta.</p>
                </div>
                <div className="space-y-4">
                  <input 
                    type="number"
                    value={balanceInput}
                    onChange={(e) => setBalanceInput(e.target.value)}
                    placeholder="Escribe el saldo..."
                    className="w-full px-5 py-4 bg-white border border-slate-200 rounded-2xl font-bold text-slate-800 text-center text-lg focus:outline-none focus:ring-4 focus:ring-amber-100 transition-all"
                  />
                  <button 
                    onClick={handleBalanceSubmit}
                    className="w-full py-5 bg-amber-600 text-white rounded-xl font-black uppercase tracking-widest text-xs hover:bg-amber-700 transition-all shadow-xl shadow-amber-100"
                  >
                    Verificar Saldo
                  </button>
                </div>
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-emerald-50 border border-emerald-100 p-8 rounded-2xl space-y-6 text-center"
              >
                <div className="w-20 h-20 bg-emerald-500 rounded-2xl flex items-center justify-center text-white mx-auto shadow-2xl shadow-emerald-100">
                  <CheckCircle2 size={40} />
                </div>
                <div className="space-y-2">
                  <h2 className="text-2xl font-black text-slate-900">¡Reto Superado!</h2>
                  <p className="text-emerald-700 font-bold">Has comprendido el funcionamiento de la cuenta de Clientes.</p>
                </div>
                <div className="bg-white p-6 rounded-2xl border border-emerald-200">
                  <p className="text-sm font-medium text-slate-600 leading-relaxed">
                    Recuerda: Los activos aumentan por el Debe y disminuyen por el Haber. El saldo es deudor si el Debe es mayor.
                  </p>
                </div>
                <div className="flex flex-col gap-3">
                  <button 
                    onClick={() => onComplete?.()}
                    className="w-full py-5 bg-emerald-600 text-white rounded-2xl font-black uppercase tracking-[0.2em] text-xs hover:bg-emerald-700 transition-all shadow-xl shadow-emerald-100 flex items-center justify-center gap-3 animate-pulse"
                  >
                    <CheckCircle2 size={18} /> Confirmar y Finalizar Práctica
                  </button>
                  <button 
                    onClick={reset}
                    className="w-full py-3 bg-white text-slate-400 rounded-2xl font-black uppercase tracking-widest text-[9px] hover:bg-slate-50 transition-all flex items-center justify-center gap-2 border border-slate-100"
                  >
                    <RotateCcw size={12} /> Reiniciar ejercicio
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Feedback Area */}
          <AnimatePresence>
            {feedback && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className={`p-6 rounded-2xl flex items-start gap-4 border transition-all ${
                  feedback.type === 'success' 
                    ? 'bg-emerald-50 border-emerald-100 text-emerald-900' 
                    : 'bg-rose-50 border-rose-100 text-rose-900'
                }`}
              >
                <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${
                  feedback.type === 'success' ? 'bg-emerald-500' : 'bg-rose-500'
                } text-white`}>
                  {feedback.type === 'success' ? <CheckCircle2 size={20} /> : <XCircle size={20} />}
                </div>
                <div>
                  <h4 className="text-[10px] font-black uppercase tracking-widest mb-1 opacity-50">Retroalimentación</h4>
                  <p className="text-sm font-bold leading-relaxed">{feedback.message}</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Right Column: Visual T-Account */}
        <div className="bg-white border-2 border-slate-200 rounded-2xl p-6 md:p-10 flex flex-col items-center">
          <div className="w-full text-center mb-8">
            <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Cuenta Mayor</h3>
            <div className="px-6 py-3 bg-slate-900 text-white rounded-xl inline-block shadow-lg">
              <span className="font-black text-sm">Clientes</span>
            </div>
          </div>

          <div className="w-full grid grid-cols-2 relative">
            {/* Vertical Line */}
            <div className="absolute left-1/2 top-0 bottom-0 w-1 bg-slate-200 -ml-0.5 rounded-full" />
            
            {/* DEBE Side */}
            <div className="pr-10 space-y-4">
              <h4 className="text-[10px] font-black text-indigo-600 uppercase tracking-widest text-right mb-6">Debe</h4>
              <div className="space-y-3">
                <AnimatePresence>
                  {history.filter(m => m.side === 'debe').map((m, idx) => (
                    <motion.div 
                      key={`debe-${idx}`}
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="flex items-center justify-end gap-3 group"
                    >
                      <ArrowUpCircle size={14} className="text-emerald-500" />
                      <span className="text-xl font-black text-slate-800">{m.amount.toLocaleString()} €</span>
                    </motion.div>
                  ))}
                </AnimatePresence>
                {step === 1 && !userInput.amount && history.length === 0 && (
                  <div className="h-10 border-2 border-dashed border-slate-100 rounded-xl animate-pulse" />
                )}
              </div>
            </div>

            {/* HABER Side */}
            <div className="pl-10 space-y-4">
              <h4 className="text-[10px] font-black text-rose-600 uppercase tracking-widest text-left mb-6">Haber</h4>
              <div className="space-y-3">
                <AnimatePresence>
                  {history.filter(m => m.side === 'haber').map((m, idx) => (
                    <motion.div 
                      key={`haber-${idx}`}
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="flex items-center justify-start gap-3"
                    >
                      <span className="text-xl font-black text-slate-800">{m.amount.toLocaleString()} €</span>
                      <ArrowDownCircle size={14} className="text-rose-500" />
                    </motion.div>
                  ))}
                </AnimatePresence>
                {step === 2 && !userInput.amount && history.filter(m => m.side === 'haber').length === 0 && (
                  <div className="h-10 border-2 border-dashed border-slate-100 rounded-xl animate-pulse" />
                )}
              </div>
            </div>
          </div>

          {/* Sums Footer */}
          {step > 2 && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="w-full mt-10 pt-8 border-t-4 border-slate-900 grid grid-cols-2"
            >
              <div className="pr-10 text-right">
                <p className="text-[9px] font-black text-slate-400 uppercase mb-1">Suma Debe</p>
                <p className="text-2xl font-black text-slate-900">
                  {history.filter(m => m.side === 'debe').reduce((acc, m) => acc + m.amount, 0).toLocaleString()} €
                </p>
              </div>
              <div className="pl-10 text-left">
                <p className="text-[9px] font-black text-slate-400 uppercase mb-1">Suma Haber</p>
                <p className="text-2xl font-black text-slate-900">
                  {history.filter(m => m.side === 'haber').reduce((acc, m) => acc + m.amount, 0).toLocaleString()} €
                </p>
              </div>
            </motion.div>
          )}

          {isFinished && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="mt-12 p-6 bg-slate-900 text-white rounded-2xl w-full text-center shadow-2xl relative"
            >
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-amber-500 text-white text-[9px] font-black uppercase rounded-full tracking-widest">
                Saldo Resultante
              </div>
              <p className="text-3xl font-black text-white">700 €</p>
              <p className="text-[10px] font-black text-indigo-400 uppercase tracking-widest mt-1">Saldo Deudor (SD)</p>
            </motion.div>
          )}
        </div>
      </div>

      {/* Cheat Sheet / Legend */}
      <div className="grid md:grid-cols-3 gap-6">
        <div className="p-6 bg-white border border-slate-100 rounded-2xl space-y-3">
          <div className="w-8 h-8 rounded-lg bg-indigo-50 flex items-center justify-center text-indigo-600">
            <Info size={16} />
          </div>
          <h4 className="text-xs font-black uppercase text-slate-800 tracking-widest">Activo Aumenta</h4>
          <p className="text-[11px] text-slate-500 font-medium">Cualquier incremento en bienes o derechos de cobro se anota en el **DEBE**.</p>
        </div>
        <div className="p-6 bg-white border border-slate-100 rounded-2xl space-y-3">
          <div className="w-8 h-8 rounded-lg bg-rose-50 flex items-center justify-center text-rose-600">
            <Info size={16} />
          </div>
          <h4 className="text-xs font-black uppercase text-slate-800 tracking-widest">Activo Disminuye</h4>
          <p className="text-[11px] text-slate-500 font-medium">Cualquier reducción en bienes o derechos (como un cobro) se anota en el **HABER**.</p>
        </div>
        <div className="p-6 bg-white border border-slate-100 rounded-2xl space-y-3">
          <div className="w-8 h-8 rounded-lg bg-amber-50 flex items-center justify-center text-amber-600">
            <Info size={16} />
          </div>
          <h4 className="text-xs font-black uppercase text-slate-800 tracking-widest">Saldo Deudor</h4>
          <p className="text-[11px] text-slate-500 font-medium">Si la suma del Debe es mayor que la del Haber, el saldo final es **Deudor**.</p>
        </div>
      </div>
    </div>
  );
}

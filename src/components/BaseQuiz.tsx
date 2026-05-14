import PageBanner from './PageBanner';
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  CheckCircle2, 
  XCircle, 
  RotateCcw, 
  Trophy, 
  ChevronRight, 
  Award,
  Layout,
  ArrowRight,
  HelpCircle,
  PenTool
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

export interface QuizQuestion {
  id: number;
  text: string;
  options: { id: string; text: string }[];
  correctOption: string;
  explanation: string;
  category?: string;
  points?: number;
}

interface BaseQuizProps {
  uaNumber: number;
  uaTitle: string;
  questions: QuizQuestion[];
  icon: LucideIcon;
  onTabChange?: (tab: any) => void;
  onFinish?: (score: number) => void;
  description?: string;
}

export default function BaseQuiz({ 
  uaNumber, 
  uaTitle, 
  questions, 
  icon: Icon, 
  onTabChange,
  onFinish,
  description = "Pon a prueba tus conocimientos sobre este módulo"
}: BaseQuizProps) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [score, setScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);
  const [userAnswers, setUserAnswers] = useState<Record<number, string>>({});
  const [showReview, setShowReview] = useState(false);

  const currentQuestion = questions[currentIdx];
  const isCorrect = selectedId === currentQuestion.correctOption;

  const handleSelect = (id: string) => {
    if (showFeedback || quizFinished) return;
    setSelectedId(id);
  };

  const handleConfirm = () => {
    if (!selectedId || showFeedback) return;
    setShowFeedback(true);
    setUserAnswers(prev => ({ ...prev, [currentIdx]: selectedId }));
    if (isCorrect) setScore(prev => prev + (currentQuestion.points || 1));
  };

  const handleNext = () => {
    if (currentIdx < questions.length - 1) {
      setCurrentIdx(prev => prev + 1);
      setSelectedId(null);
      setShowFeedback(false);
    } else {
      setQuizFinished(true);
      onFinish?.(score + (isCorrect ? (currentQuestion.points || 1) : 0));
    }
  };

  const restartQuiz = () => {
    setCurrentIdx(0);
    setSelectedId(null);
    setShowFeedback(false);
    setScore(0);
    setQuizFinished(false);
    setUserAnswers({});
    setShowReview(false);
  };

  const maxPoints = questions.reduce((acc, q) => acc + (q.points || 1), 0);
  const percentage = Math.round((score / maxPoints) * 100);
  const aprobado = score >= 5;

  const getRank = () => {
    if (percentage >= 90 && aprobado) return { 
      text: "Excelente dominio", 
      suggestion: "¡Enhorabuena! Tienes un control total sobre este módulo. Sigue así.",
      color: "text-emerald-600", 
      bg: "bg-emerald-50 border-emerald-200" 
    };
    if (percentage >= 70 && aprobado) return { 
      text: "Buen dominio", 
      suggestion: "Has demostrado buenos conocimientos. Revisa los pequeños fallos para alcanzar la excelencia.",
      color: "text-blue-600", 
      bg: "bg-blue-50 border-blue-200" 
    };
    return { 
      text: "Necesita refuerzo", 
      suggestion: aprobado 
        ? "Te recomendamos revisar los conceptos clave y las explicaciones de las preguntas falladas."
        : "No has alcanzado el mínimo necesario para superar este cuestionario. Repite el test para avanzar.",
      color: "text-orange-600", 
      bg: "bg-orange-50 border-orange-200" 
    };
  };

  if (quizFinished) {
    if (showReview) {
      return (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-3xl mx-auto space-y-6"
        >
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-gradient-to-br from-indigo-800 to-indigo-950 text-white rounded-xl flex items-center justify-center shadow-lg">
                <Trophy size={20} />
              </div>
              <div>
                <h2 className="text-xl font-black text-slate-900">Revisión de respuestas</h2>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">UA {uaNumber} • {score} / {maxPoints} Puntos</p>
              </div>
            </div>
            <button 
              onClick={() => setShowReview(false)}
              className="px-6 py-3 bg-slate-100 text-slate-600 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-slate-200 transition-all active:scale-95"
            >
              Cerrar Revisión
            </button>
          </div>

          <div className="space-y-4">
            {questions.map((q, idx) => {
              const userAnswer = userAnswers[idx];
              const isCorrect = userAnswer === q.correctOption;
              const correctOptionText = q.options.find(o => o.id === q.correctOption)?.text;
              const userOptionText = q.options.find(o => o.id === userAnswer)?.text;

              return (
                <div key={idx} className={`bg-white border-2 ${isCorrect ? 'border-emerald-100/50' : 'border-rose-100'} rounded-2xl p-6 transition-all`}>
                  <div className="flex items-start gap-4">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 font-black text-xs ${isCorrect ? 'bg-emerald-500 text-white' : 'bg-rose-400 text-white shadow-sm'}`}>
                      {idx + 1}
                    </div>
                    <div className="flex-1">
                      <h4 className="text-[15px] font-black text-slate-900 mb-4 leading-tight">{q.text}</h4>
                      
                      <div className="grid md:grid-cols-2 gap-4 mb-5">
                        <div className={`p-4 rounded-2xl border ${isCorrect ? 'bg-emerald-50/30 border-emerald-100' : 'bg-rose-50/30 border-rose-100'}`}>
                          <p className={`text-[9px] font-black uppercase tracking-widest mb-1.5 ${isCorrect ? 'text-emerald-600' : 'text-rose-500'}`}>
                            {isCorrect ? '✔ Respuesta Correcta' : '❌ Tu selección'}
                          </p>
                          <p className={`text-[13px] font-bold ${isCorrect ? 'text-emerald-900' : 'text-rose-800'}`}>{userOptionText || 'Sin respuesta'}</p>
                        </div>
                        
                        {!isCorrect && (
                          <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 shadow-sm animate-in fade-in slide-in-from-right-2">
                            <p className="text-[9px] font-black text-emerald-600 uppercase tracking-widest mb-1.5 underline decoration-emerald-200 underline-offset-2">Respuesta Correcta</p>
                            <p className="text-[13px] font-black text-emerald-900">{correctOptionText}</p>
                          </div>
                        )}
                      </div>

                      <div className={`p-5 rounded-2xl border ${isCorrect ? 'bg-slate-50 border-slate-100' : 'bg-indigo-50/30 border-indigo-100/50'}`}>
                        <div className="flex items-center gap-2 mb-2">
                          <HelpCircle size={14} className="text-indigo-500" />
                          <span className="text-[10px] font-black text-indigo-600 uppercase tracking-[0.1em]">¿Por qué es así?</span>
                        </div>
                        <p className="text-[13px] text-slate-700 leading-relaxed font-bold">
                          {q.explanation}
                        </p>
                        
                        <div className="mt-4 pt-3 border-t border-slate-200/50 flex items-center justify-between">
                           <div className="flex items-center gap-2">
                              <span className="w-2 h-2 rounded-full bg-indigo-600 animate-pulse" />
                              <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Comprensión Rápida</span>
                           </div>
                           <span className="bg-indigo-600 text-white px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-tighter">
                             Asiento: {isCorrect ? 'Dominado' : 'Pendiente'}
                           </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="pt-6 text-center">
            <button 
              onClick={() => setShowReview(false)}
              className="px-12 py-5 bg-gradient-to-br from-indigo-800 to-indigo-950 text-white rounded-xl font-black text-xs uppercase tracking-[0.2em] hover:from-indigo-700 hover:to-indigo-900 transition-all active:scale-95 shadow-xl shadow-indigo-100"
            >
              Volver al Resultado
            </button>
          </div>
        </motion.div>
      );
    }

    const rank = getRank();
    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-2xl mx-auto"
      >
        <div className={`rounded-2xl p-6 text-center border overflow-hidden relative ${rank.bg} shadow-xl shadow-slate-200/50`}>
          <div className="relative z-10">
            <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg border border-slate-100">
              <Trophy size={32} className={rank.color} />
            </div>
            
            <h2 className="text-2xl font-black text-slate-900 mb-2">¡Cuestionario Finalizado!</h2>
            <p className="text-slate-500 font-medium mb-1 text-sm">
              {aprobado 
                ? `Has completado el cuestionario de la UA ${uaNumber}.` 
                : "No has alcanzado el mínimo necesario para superar este cuestionario."}
            </p>
            <p className={`text-[10px] font-bold uppercase mb-6 border-b-2 inline-block pb-1 transition-colors ${rank.color} border-current opacity-80`}>
              {aprobado ? rank.suggestion : "Repite el test para avanzar."}
            </p>
            
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="bg-white p-4 rounded-xl border border-slate-100">
                <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">Puntuación Final</p>
                <p className={`text-2xl font-black ${rank.color}`}>{score} <span className="text-sm text-slate-300">/ {maxPoints}</span></p>
              </div>
              <div className="bg-white p-4 rounded-xl border border-slate-100">
                <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">Calificación</p>
                <p className={`text-base font-black ${rank.color}`}>{rank.text}</p>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <button 
              onClick={() => setShowReview(true)}
              className="flex items-center justify-center gap-2 px-8 py-4 bg-indigo-600 text-white rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-indigo-700 transition-all active:scale-95 shadow-xl shadow-indigo-100"
            >
              <Award size={18} /> Revisar Respuestas
            </button>
            <button 
              onClick={restartQuiz}
              className="flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-br from-indigo-800 to-indigo-950 text-white rounded-2xl font-black text-xs uppercase tracking-widest hover:from-indigo-700 hover:to-indigo-900 transition-all active:scale-95 shadow-xl shadow-indigo-100"
            >
              <RotateCcw size={18} /> Repetir Test
            </button>
            <button 
              onClick={() => onTabChange?.('syllabus')}
              className="flex items-center justify-center gap-2 px-8 py-4 bg-white text-slate-900 border-2 border-slate-200 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-slate-50 transition-all active:scale-95"
            >
              <Layout size={18} /> Volver a Temario
            </button>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <PageBanner 
        title={`${uaTitle}`} 
        subtitle={description} 
        icon={Icon} 
      />
          <div className="text-right">
            <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest mb-1">Progreso</p>
            <div className="flex items-center gap-2 justify-end">
              <span className="text-2xl font-black text-indigo-600 leading-none">{currentIdx + 1}</span>
              <span className="text-sm font-bold text-slate-300">/ {questions.length}</span>
            </div>
          </div>

      {/* Visual Progress Bar */}
      <div className="relative h-2 bg-slate-100 rounded-full overflow-hidden">
        <motion.div 
          className="absolute inset-y-0 left-0 bg-indigo-600 rounded-full"
          initial={{ width: 0 }}
          animate={{ width: `${((currentIdx + 1) / questions.length) * 100}%` }}
          transition={{ type: 'spring', stiffness: 50, damping: 15 }}
        />
      </div>

      {/* Question Card */}
      <motion.div 
        key={currentIdx}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white border-2 border-slate-100 rounded-2xl p-6 md:p-8 shadow-xl shadow-slate-200/30"
      >
        <div className="space-y-8">
          <div className="space-y-2">
            {currentQuestion.category && (
              <span className="text-[10px] font-black text-indigo-500 uppercase tracking-[0.2em]">
                {currentQuestion.category}
              </span>
            )}
            <h3 className="text-xl md:text-2xl font-black text-slate-900 leading-tight">
              {currentQuestion.text}
            </h3>
          </div>

          <div className="grid gap-3">
            {currentQuestion.options.map((option) => {
              const isSelected = selectedId === option.id;
              const isCorrectOption = showFeedback && option.id === currentQuestion.correctOption;
              const isWrongSelection = showFeedback && isSelected && !isCorrectOption;
              
              let style = "border-slate-100 bg-slate-50 hover:border-indigo-200 hover:bg-white";
              if (showFeedback) {
                if (isCorrectOption) style = "border-emerald-500 bg-emerald-50 text-emerald-700 ring-4 ring-emerald-100/50";
                else if (isSelected) style = "border-rose-500 bg-rose-50 text-rose-700";
                else style = "border-slate-100 bg-slate-50 opacity-40 grayscale pointer-events-none";
              } else if (isSelected) {
                style = "border-indigo-600 bg-indigo-50 shadow-md shadow-indigo-100 scale-[1.01]";
              }

              return (
                <button
                  key={option.id}
                  onClick={() => handleSelect(option.id)}
                  disabled={showFeedback}
                  className={`group relative w-full text-left px-6 py-5 rounded-xl border-2 transition-all duration-200 flex items-center gap-4 ${style}`}
                >
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-black text-sm shrink-0 transition-colors ${
                    isSelected ? 'bg-indigo-600 text-white' : 'bg-white border-2 border-slate-100 text-slate-400 group-hover:border-indigo-200 group-hover:text-indigo-600'
                  }`}>
                    {option.id}
                  </div>
                  <span className="text-sm md:text-base font-bold leading-tight">
                    {option.text}
                  </span>
                  
                  {isCorrectOption && (
                    <CheckCircle2 className="absolute right-6 text-emerald-500" size={24} />
                  )}
                  {isWrongSelection && (
                    <XCircle className="absolute right-6 text-rose-500" size={24} />
                  )}
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            {!showFeedback ? (
              <motion.div 
                initial={{ opacity: 0 }} 
                animate={{ opacity: 1 }} 
                exit={{ opacity: 0 }} 
                className="pt-4"
              >
                <button
                  onClick={handleConfirm}
                  disabled={!selectedId}
                  className={`w-full py-5 rounded-xl font-black text-xs uppercase tracking-[0.2em] transition-all flex items-center justify-center gap-3 ${
                    selectedId 
                      ? 'bg-indigo-600 text-white shadow-xl shadow-indigo-200 hover:bg-indigo-700 active:scale-95' 
                      : 'bg-slate-100 text-slate-300 cursor-not-allowed'
                  }`}
                >
                  Comprobar Respuesta <ArrowRight size={18} />
                </button>
              </motion.div>
            ) : (
              <motion.div 
                initial={{ opacity: 0, y: 10 }} 
                animate={{ opacity: 1, y: 0 }} 
                className="space-y-6 pt-4"
              >
                <div className={`p-6 rounded-2xl border-2 ${isCorrect ? 'bg-emerald-50 border-emerald-100 text-emerald-800' : 'bg-rose-50/50 border-rose-100 text-slate-800 shadow-sm'}`}>
                  <div className="flex items-center gap-2 mb-2">
                    {isCorrect ? <CheckCircle2 size={18} className="text-emerald-600" /> : <HelpCircle size={18} className="text-rose-400" />}
                    <span className={`text-[10px] font-black uppercase tracking-widest ${isCorrect ? 'text-emerald-600' : 'text-rose-500'}`}>
                      {isCorrect ? '¡Excelente!' : 'Analiza este concepto'}
                    </span>
                  </div>
                  <p className="text-sm font-bold leading-relaxed">{currentQuestion.explanation}</p>
                  {!isCorrect && (
                    <p className="mt-3 text-[10px] font-black text-rose-500 uppercase tracking-widest flex items-center gap-1.5">
                      <ArrowRight size={12} /> Refuerza este punto y mejora la técnica
                    </p>
                  )}
                </div>

                <button 
                  onClick={handleNext}
                  className="w-full py-5 bg-gradient-to-br from-indigo-800 to-indigo-950 text-white rounded-xl font-black text-xs uppercase tracking-[0.2em] hover:from-indigo-700 hover:to-indigo-900 transition-all flex items-center justify-center gap-3 shadow-xl shadow-indigo-100 active:scale-95"
                >
                  {currentIdx === questions.length - 1 ? 'Finalizar Cuestionario' : 'Siguiente Pregunta'}
                  <ChevronRight size={18} />
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>

      {/* Tip / Reminder */}
      <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 flex items-center gap-5">
        <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-indigo-500 shadow-sm shrink-0 border border-slate-100">
          <Award size={24} />
        </div>
        <div>
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.15em] mb-1">Asistente de Aprendizaje</p>
          <p className="text-[11px] font-bold text-slate-600 leading-snug">Cada acierto te acerca a la maestría contable. Si fallas, analiza la explicación para entender el concepto de fondo.</p>
        </div>
      </div>
    </div>
  );
}

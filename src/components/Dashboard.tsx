import PageBanner from './PageBanner';
import React from 'react';
import { motion } from 'motion/react';
import { 
  Trophy, 
  CheckCircle2, 
  ArrowRight, 
  Layout,
  Lock,
  Cloud,
  AlertCircle,
  RefreshCw,
  Check
} from 'lucide-react';
import { PRELOADED_EXERCISES } from '../constants/exercises';
import { useAuth } from '../context/AuthContext';
import { persistenceService } from '../services/persistenceService';

interface DashboardProps {
  progressPercent: number;
  completedCount: number;
  totalPossible: number;
  completedIds: string[];
  onLoadExercise: (id: string) => void;
  completedQuizzes: Record<string, number>;
  onToggleCompleted?: (id: string) => void;
  getUAProgress: (ua: string) => number;
  isUACompleted: (ua: string) => boolean;
  uaPracticeMapping?: Record<string, string[]>;
}

export default function Dashboard({ 
  progressPercent, 
  completedCount, 
  totalPossible, 
  completedIds, 
  onLoadExercise,
  completedQuizzes,
  onToggleCompleted,
  getUAProgress,
  isUACompleted,
  uaPracticeMapping
}: DashboardProps) {
  const quizIds = [
    'test', 'quiz', 'accounts-quiz', 'pgc-quiz', 'purchases-quiz', 
    'sales-income-quiz', 'regularization-quiz', 'vat-quiz', 'credits-quiz', 'statements-quiz',
    'ua11-quiz', 'ua12-quiz', 'ua13-quiz', 'ua14-quiz', 'ua15-quiz', 
    'ua16-quiz', 'ua17-quiz', 'ua18-quiz', 'ua19-quiz', 'ua20-quiz',
    'ua21-quiz', 'ua22-quiz', 'ua23-quiz', 'ua24-quiz'
  ];

  const quizMap: Record<string, string> = {
    'UA1': 'test',
    'UA2': 'quiz',
    'UA3': 'accounts-quiz',
    'UA4': 'pgc-quiz',
    'UA5': 'purchases-quiz',
    'UA6': 'sales-income-quiz',
    'UA7': 'regularization-quiz',
    'UA8': 'vat-quiz',
    'UA9': 'credits-quiz',
    'UA10': 'statements-quiz',
    'UA11': 'ua11-quiz',
    'UA12': 'ua12-quiz',
    'UA13': 'ua13-quiz',
    'UA14': 'ua14-quiz',
    'UA15': 'ua15-quiz',
    'UA16': 'ua16-quiz',
    'UA17': 'ua17-quiz',
    'UA18': 'ua18-quiz',
    'UA19': 'ua19-quiz',
    'UA20': 'ua20-quiz',
    'UA21': 'ua21-quiz',
    'UA22': 'ua22-quiz',
    'UA23': 'ua23-quiz',
    'UA24': 'ua24-quiz',
  };

  const completedQuizzesList = Object.entries(completedQuizzes || {})
    .filter(([id, score]) => quizIds.includes(id) && score >= 0)
    .map(([id]) => id);

  const getUA = (ex: any) => {
    if (ex.ua) return ex.ua;
    const match = ex.title.match(/UA\s*(\d+)/i) || ex.id.match(/ua(\d+)/i);
    return match ? `UA${match[1]}` : null;
  };

  const isExerciseLocked = (ex: any) => {
    return false; // Deshabilitado globalmente para evitar bloqueos tras la solicitud del usuario
  };
  
  const quizProgressPercent = quizIds.length > 0 ? Math.round((completedQuizzesList.length / quizIds.length) * 100) : 0;
  const { user } = useAuth();
  const [syncStatus, setSyncStatus] = React.useState<'idle' | 'testing' | 'success' | 'error'>('idle');

  const testSync = async () => {
    setSyncStatus('testing');
    try {
      const ok = await persistenceService.testPersistence();
      setSyncStatus(ok ? 'success' : 'error');
    } catch (e) {
      setSyncStatus('error');
    }
    setTimeout(() => setSyncStatus('idle'), 3000);
  };
  
  return (
    <div className="space-y-6">
      <PageBanner 
        title="Panel de Control" 
        subtitle="Tu centro de mando para seguir el progreso del curso y acceder a las utilidades principales." 
        icon={Layout} 
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-stretch">
        {/* PROGRESS BLOCK */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm relative overflow-hidden flex flex-col justify-between">
          <div className="absolute top-0 right-0 p-4 opacity-[0.03] pointer-events-none">
            <Trophy size={64} className="text-indigo-600" />
          </div>
          
          <div className="relative z-10">
            <h3 className="text-base font-black text-slate-900 mb-0">Progreso General</h3>
            <p className="text-[10px] text-slate-500 font-medium mb-2 opacity-80">Rendimiento global del curso.</p>
            
            <div className="flex items-end justify-between mb-2">
              <div>
                <div className="flex items-baseline gap-0.5">
                  <span className="text-2xl font-black text-indigo-600">{progressPercent}</span>
                  <span className="text-sm font-black text-indigo-600">%</span>
                </div>
                <p className="text-[7px] font-bold text-slate-400 uppercase tracking-widest mt-0">Total</p>
              </div>
              <div className="text-right">
                <span className="text-sm font-black text-slate-900">{completedCount}/{totalPossible}</span>
                <p className="text-[7px] font-bold text-slate-400 uppercase tracking-widest mt-0">Hitos</p>
              </div>
            </div>
          </div>
          
          <div className="relative z-10 mt-auto">
            <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden shadow-inner">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: `${progressPercent}%` }}
                className="bg-indigo-600 h-full rounded-full"
                transition={{ duration: 1.5, ease: "easeOut" }}
              />
            </div>
          </div>
        </div>

        {/* QUIZ PROGRESS BLOCK */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm relative overflow-hidden flex flex-col justify-between">
          <div className="absolute top-0 right-0 p-4 opacity-[0.03] pointer-events-none">
            <CheckCircle2 size={64} className="text-emerald-600" />
          </div>
          
          <div className="relative z-10">
            <h3 className="text-base font-black text-slate-900 mb-0">Cuestionarios de UA</h3>
            <p className="text-[10px] text-slate-500 font-medium mb-2 opacity-80">Validación de conocimientos teóricos.</p>
            
            <div className="flex items-end justify-between mb-2">
              <div>
                <div className="flex items-baseline gap-0.5">
                  <span className="text-2xl font-black text-emerald-600">{quizProgressPercent}</span>
                  <span className="text-sm font-black text-emerald-600">%</span>
                </div>
                <p className="text-[7px] font-bold text-slate-400 uppercase tracking-widest mt-0">Completado</p>
              </div>
              <div className="text-right">
                <span className="text-sm font-black text-slate-900">{completedQuizzesList.length}/{quizIds.length}</span>
                <p className="text-[7px] font-bold text-slate-400 uppercase tracking-widest mt-0">Cuestionarios</p>
              </div>
            </div>
          </div>
          
          <div className="relative z-10 mt-auto">
            <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden shadow-inner">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: `${quizProgressPercent}%` }}
                className="bg-emerald-500 h-full rounded-full"
                transition={{ duration: 1.5, ease: "easeOut" }}
              />
            </div>
          </div>
        </div>
      </div>

      {user && (
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-50 flex items-center justify-center text-indigo-600">
              <Cloud size={20} />
            </div>
            <div>
              <h4 className="text-sm font-bold text-slate-900">Sincronización en la Nube</h4>
              <p className="text-[10px] text-slate-500">Conectado como <span className="font-bold">{user.email}</span>. Tu progreso está seguro.</p>
            </div>
          </div>
          <button 
            onClick={testSync}
            disabled={syncStatus !== 'idle'}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all ${
              syncStatus === 'success' ? 'bg-emerald-50 text-emerald-600 border border-emerald-100' :
              syncStatus === 'error' ? 'bg-rose-50 text-rose-600 border border-rose-100' :
              'bg-slate-50 text-slate-600 border border-slate-100 hover:bg-slate-100'
            }`}
          >
            {syncStatus === 'testing' ? (
              <><RefreshCw size={12} className="animate-spin" /> Verificando...</>
            ) : syncStatus === 'success' ? (
              <><Check size={12} /> Conexión OK</>
            ) : syncStatus === 'error' ? (
              <><AlertCircle size={12} /> Error de red</>
            ) : (
              <><RefreshCw size={12} /> Probar Conexión</>
            )}
          </button>
        </motion.div>
      )}

      {/* TOPICS LIST */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
        <div className="flex items-center justify-between mb-5">
          <h3 className="text-base font-black text-slate-900 uppercase tracking-tight flex items-center gap-2.5">
            <Layout className="text-indigo-600" size={18} /> Temario de Práctica
          </h3>
          <span className="text-[8px] font-black text-slate-400 uppercase tracking-widest bg-slate-50 px-2.5 py-1 rounded-full border border-slate-100">
            {totalPossible} Unidades
          </span>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {[...PRELOADED_EXERCISES]
            .sort((a, b) => {
              const uaNumA = parseInt(a.ua?.replace(/\D/g, '') || '0');
              const uaNumB = parseInt(b.ua?.replace(/\D/g, '') || '0');
              if (uaNumA !== uaNumB) return uaNumA - uaNumB;
              return (a.level || 0) - (b.level || 0);
            })
            .map((ex, idx) => {
            const ua = getUA(ex) || '';
            const isCompleted = completedIds.includes(ex.id) || getUAProgress(ua) === 100;
            const uaCompleted = isUACompleted(ua);
            
            const uaProgress = getUAProgress(ua);
            const isNext = !isCompleted && !uaCompleted && (idx === 0 || isUACompleted(getUA(PRELOADED_EXERCISES[idx-1]) || ''));
            const locked = isExerciseLocked(ex);
            
            return (
              <button
                key={ex.id}
                disabled={locked}
                onClick={() => !locked && onLoadExercise(ex.id)}
                className={`flex flex-col p-4 rounded-2xl border transition-all text-left group ${
                  locked 
                    ? 'bg-slate-50 border-slate-200 cursor-not-allowed opacity-75'
                    : isCompleted 
                      ? 'border-emerald-200 bg-emerald-50/40 shadow-sm cursor-pointer' 
                      : isNext 
                        ? 'border-indigo-200 bg-indigo-50/30 cursor-pointer' 
                        : 'border-slate-100 bg-white opacity-80 cursor-pointer'
                }`}
              >
                <div className="flex items-center justify-between w-full">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-all ${
                      locked
                        ? 'bg-slate-200 text-slate-400'
                        : isCompleted 
                          ? 'bg-emerald-500 text-white shadow-sm shadow-emerald-100' 
                          : isNext 
                            ? 'bg-indigo-600 text-white' 
                            : 'bg-slate-100 text-slate-400'
                    }`}>
                      {locked ? <Lock size={18} /> : isCompleted ? <CheckCircle2 size={24} /> : idx + 1}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div 
                        onClick={(e) => {
                          e.stopPropagation();
                          if (!locked && onToggleCompleted) onToggleCompleted(ex.id);
                        }}
                        className={`inline-block px-1 -mx-1 rounded transition-colors group/status ${locked ? '' : 'cursor-pointer hover:bg-slate-50'}`}
                        title={locked ? "Bloqueado" : "Haz clic para marcar/desmarcar como completado"}
                      >
                        <p className={`text-[9px] font-black uppercase tracking-widest ${locked ? 'text-slate-400' : isCompleted ? 'text-emerald-500 font-bold' : isNext ? 'text-indigo-600' : 'text-slate-400'}`}>
                          {locked ? 'Cuestionario pendiente' : isCompleted ? 'FINALIZADO' : isNext ? 'En curso' : 'Pendiente'}
                        </p>
                      </div>
                      <h4 className={`font-bold text-[13px] mt-0.5 truncate ${locked ? 'text-slate-400' : uaCompleted ? 'text-slate-700' : 'text-slate-800'}`}>{ex.title}</h4>
                      <p className="text-[9px] text-slate-500 mt-0.5">{locked ? 'Completa la teoría para desbloquear' : `${ex.difficulty} • Nivel ${ex.level}`}</p>
                    </div>
                  </div>
                  <div className={`w-7 h-7 rounded-full flex items-center justify-center transition-all ${
                    locked
                      ? 'text-slate-200'
                      : uaCompleted 
                        ? 'bg-emerald-100 text-emerald-600'
                        : isNext 
                          ? 'bg-indigo-100 text-indigo-600 group-hover:translate-x-0.5' 
                          : 'text-slate-200 group-hover:translate-x-0.5 group-hover:text-slate-400'
                  }`}>
                    {locked ? <Lock size={12} /> : <ArrowRight size={16} />}
                  </div>
                </div>
                
                {/* Progress bar for UA */}
                {!locked && uaProgress > 0 && (
                  <div className="w-full mt-4">
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-[7px] font-bold text-slate-400 uppercase tracking-widest">Progreso de la UA</span>
                      <span className={`text-[7px] font-black ${uaCompleted ? 'text-emerald-600' : 'text-indigo-600'}`}>{uaProgress}%</span>
                    </div>
                    <div className="h-1 w-full bg-slate-100 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${uaProgress}%` }}
                        className={`h-full ${uaCompleted ? 'bg-emerald-500' : 'bg-indigo-500'}`}
                      />
                    </div>
                  </div>
                )}
              </button>
            )
          })}
        </div>
      </div>
    </div>
  );
}

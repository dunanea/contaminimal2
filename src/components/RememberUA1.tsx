import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BookOpen, ChevronDown, ChevronUp, Target, Users, Layout, Activity } from 'lucide-react';

export default function RememberUA1() {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div className="bg-white border border-indigo-100 rounded-2xl overflow-hidden shadow-sm mb-8 transition-all hover:shadow-md">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-6 py-4 flex items-center justify-between bg-indigo-50/50 hover:bg-indigo-50 transition-colors"
      >
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl bg-indigo-600 flex items-center justify-center text-white shadow-sm">
            <BookOpen size={16} />
          </div>
          <h3 className="text-sm font-bold text-indigo-950 uppercase tracking-widest">Recuerda UA1: Fundamentos</h3>
        </div>
        <div className="text-indigo-400">
          {isOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
        </div>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 border-t border-indigo-50">
              {/* Concepto */}
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-indigo-600 mb-1">
                  <BookOpen size={14} />
                  <span className="text-[10px] font-black uppercase tracking-widest">Contabilidad</span>
                </div>
                <p className="text-xs font-medium text-slate-600 leading-relaxed">
                  Sistema de información que permite <span className="text-indigo-700 font-bold">identificar, medir y comunicar</span> la realidad económica de una empresa.
                </p>
              </div>

              {/* Estática vs Dinámica */}
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-indigo-600 mb-1">
                  <Layout size={14} />
                  <span className="text-[10px] font-black uppercase tracking-widest">Perspectivas</span>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-slate-200"></div>
                    <p className="text-[11px] font-semibold text-slate-700">
                      <span className="text-indigo-600">Estática:</span> Balance (Patrimonio)
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-slate-200"></div>
                    <p className="text-[11px] font-semibold text-slate-700">
                      <span className="text-indigo-600">Dinámica:</span> Diario (Flujos)
                    </p>
                  </div>
                </div>
              </div>

              {/* Usuarios */}
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-indigo-600 mb-1">
                  <Users size={14} />
                  <span className="text-[10px] font-black uppercase tracking-widest">Usuarios</span>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div className="bg-slate-50 p-2 rounded-lg border border-slate-100 flex flex-col items-center text-center">
                    <span className="text-[9px] font-black text-slate-400 uppercase mb-1">Internos</span>
                    <span className="text-[9px] font-bold text-slate-600 leading-tight">Directivos, Socios</span>
                  </div>
                  <div className="bg-slate-50 p-2 rounded-lg border border-slate-100 flex flex-col items-center text-center">
                    <span className="text-[9px] font-black text-slate-400 uppercase mb-1">Externos</span>
                    <span className="text-[9px] font-bold text-slate-600 leading-tight">Hacienda, Bancos</span>
                  </div>
                </div>
              </div>

              {/* Objetivo */}
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-indigo-600 mb-1">
                  <Target size={14} />
                  <span className="text-[10px] font-black uppercase tracking-widest">Objetivo Final</span>
                </div>
                <div className="bg-indigo-600 p-3 rounded-xl shadow-sm">
                  <p className="text-[11px] font-bold text-white text-center leading-tight">
                    Facilitar la <span className="underline decoration-indigo-300">Toma de Decisiones</span> económicas.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

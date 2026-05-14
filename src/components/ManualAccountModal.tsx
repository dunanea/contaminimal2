import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Plus, AlertCircle, Search } from 'lucide-react';
import { PGC_ACCOUNTS } from '../constants/pgc';
import { AccountType } from '../types';

interface ManualAccountModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (account: any) => void;
}

export default function ManualAccountModal({ isOpen, onClose, onAdd }: ManualAccountModalProps) {
  const [code, setCode] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState('');

  const handleCodeChange = (val: string) => {
    setCode(val);
    const match = PGC_ACCOUNTS.find(a => a.code === val);
    if (match) {
      setName(match.name);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!code || !name) {
      setError('Por favor, rellena todos los campos.');
      return;
    }

    const pgcMatch = PGC_ACCOUNTS.find(a => a.code === code);
    const type = pgcMatch ? pgcMatch.type : (
      code[0] === '6' ? AccountType.EXPENSE : 
      code[0] === '7' ? AccountType.REVENUE : 
      code[0] === '1' || code[0] === '4' || code[0] === '5' ? (['10','11','12','13'].some(p => code.startsWith(p)) ? AccountType.EQUITY : AccountType.LIABILITY) :
      AccountType.ASSET
    );

    onAdd({
      id: `manual-${code}-${Date.now()}`,
      code,
      name,
      type,
      balance: 0,
      source: 'manual'
    });
    
    setCode('');
    setName('');
    setError('');
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" 
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-md bg-white rounded-[2rem] shadow-2xl overflow-hidden border border-slate-200"
          >
            <div className="bg-slate-50 p-6 border-b border-slate-100 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-indigo-100">
                  <Plus size={20} strokeWidth={2.5} />
                </div>
                <div>
                  <h3 className="text-lg font-black text-slate-900 tracking-tight">Nueva Cuenta</h3>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Manual PGC</p>
                </div>
              </div>
              <button 
                onClick={onClose}
                className="p-2 hover:bg-slate-200 rounded-xl text-slate-400 transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-8 space-y-6">
              {error && (
                <div className="p-4 bg-rose-50 border-l-4 border-rose-500 rounded-r-xl flex items-center gap-3 text-rose-800 text-xs font-bold animate-in fade-in slide-in-from-top-2">
                  <AlertCircle size={16} />
                  {error}
                </div>
              )}

              <div className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Código PGC</label>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-300 pointer-events-none" size={16} />
                    <input 
                      type="text"
                      placeholder="Ej: 600..."
                      value={code}
                      onChange={(e) => handleCodeChange(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl font-mono font-bold text-slate-900 outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
                      autoFocus
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Nombre de Cuenta</label>
                  <input 
                    type="text"
                    placeholder="Nombre oficial..."
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-800 outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all placeholder:text-slate-300"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-3 pt-4">
                <button 
                  type="submit"
                  className="w-full py-4 bg-slate-900 text-white rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-black transition-all shadow-xl shadow-slate-200 flex items-center justify-center gap-2"
                >
                  Confirmar y Añadir
                </button>
                <p className="text-[10px] text-center text-slate-400 font-medium leading-relaxed px-4">
                  * La cuenta se añadirá a la lista de disponibles para este ejercicio y se guardará en tu plan personalizado.
                </p>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

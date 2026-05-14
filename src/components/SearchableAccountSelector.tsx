import React, { useState, useMemo, useRef, useEffect } from 'react';
import { Search, ChevronDown, Check, AlertCircle, Plus } from 'lucide-react';
import { Account, AccountType } from '../types';
import { PGC_ACCOUNTS } from '../constants/pgc';

interface SearchableAccountSelectorProps {
  accounts: Account[];
  value: string;
  onChange: (accountId: string) => void;
  onAddManual?: (account: Account) => void;
  placeholder?: string;
  className?: string;
  disabled?: boolean;
  searchHint?: string;
}

export default function SearchableAccountSelector({ 
  accounts, 
  value, 
  onChange, 
  onAddManual,
  placeholder = "Seleccionar cuenta...",
  className = "",
  disabled = false,
  searchHint = ""
}: SearchableAccountSelectorProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [showManualForm, setShowManualForm] = useState(false);
  const [manualCode, setManualCode] = useState('');
  const [manualName, setManualName] = useState('');
  const [manualError, setManualError] = useState('');
  const containerRef = useRef<HTMLDivElement>(null);

  const selectedAccount = useMemo(() => 
    accounts.find(a => a.id === value),
  [accounts, value]);

  const groupedAccounts = useMemo(() => {
    const term = searchTerm.toLowerCase().trim();
    const hint = (searchHint || '').toLowerCase();
    
    const isIgicContext = hint.includes('igic');
    const isIvaContext = hint.includes('iva');
    
    const isPurchase = hint.includes('compra') || hint.includes('gastos') || hint.includes('pago') || hint.includes('mesa') || hint.includes('mobiliario');
    const isSale = hint.includes('venta') || hint.includes('ingreso') || hint.includes('cobro') || hint.includes('enajenación');
    const isTax = hint.includes('igic') || hint.includes('iva') || hint.includes('impuesto') || hint.includes('fiscal');
    const isBank = hint.includes('banco') || hint.includes('transferencia') || hint.includes('transfer');
    const isCash = hint.includes('caja') || hint.includes('efectivo') || hint.includes('contado');
    const isAsset = hint.includes('aportación') || hint.includes('socio') || hint.includes('capital') || hint.includes('apertura');
    const isCredit = hint.includes('crédito') || hint.includes('debe') || hint.includes('plazo');

    const filtered = (accounts || []).filter(a => {
      if (!a) return false;
      if (!term) return true;
      const code = (a.code || '').toLowerCase().trim();
      const name = (a.name || '').toLowerCase().trim();
      return code.includes(term) || name.includes(term);
    });

    const sorted = [...filtered].sort((a, b) => {
      const aCode = (a.code || '').toLowerCase().trim();
      const bCode = (b.code || '').toLowerCase().trim();
      const aName = (a.name || '').toLowerCase().trim();
      const bName = (b.name || '').toLowerCase().trim();
      
      if (term) {
        // 1. Exact match priority
        if (aCode === term && bCode !== term) return -1;
        if (bCode === term && aCode !== term) return 1;
        
        // 2. Starts with priority
        if (aCode.startsWith(term) && !bCode.startsWith(term)) return -1;
        if (!aCode.startsWith(term) && bCode.startsWith(term)) return 1;
        
        // 3. Name starts with priority
        if (aName.startsWith(term) && !bName.startsWith(term)) return -1;
        if (!aName.startsWith(term) && bName.startsWith(term)) return 1;
      }
      
      // Default alphabetical sorting
      return aCode.localeCompare(bCode, undefined, { numeric: true });
    });

    const results: Record<string, Account[]> = {};

    // 1. Current Exercise Accounts
    if (sorted.length > 0) {
      results["Cuentas del Ejercicio"] = sorted;
    }

    // 2. Fallback: Search in full PGC Database
    if (term.length >= 1) {
      const existingCodes = new Set((accounts || []).map(a => (a.code || '').toLowerCase().trim()));
      
      const pgcMatches = PGC_ACCOUNTS.filter(a => {
        const aCode = (a.code || '').toLowerCase().trim();
        const aName = (a.name || '').toLowerCase().trim();
        
        // Don't show if already in the main list
        if (existingCodes.has(aCode)) return false;
        
        return aCode.includes(term) || aName.includes(term);
      }).slice(0, 8);

      if (pgcMatches.length > 0) {
        results["Base de Datos PGC (General)"] = pgcMatches;
      }
    }

    // Default groups if no search
    if (!term) {
      const groups: Record<string, Account[]> = {
        'Activas': [],
      };

      sorted.forEach(a => {
        groups['Activas'].push(a);
      });
      return groups;
    }

    return results;

  }, [accounts, searchTerm, searchHint]);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
        setShowManualForm(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelect = (id: string) => {
    onChange(id);
    setIsOpen(false);
    setShowManualForm(false);
    setSearchTerm('');
  };

  const accountTypeHint = useMemo(() => {
    if (!manualCode) return null;
    const firstDigit = manualCode[0];
    if (firstDigit === '6') return { label: 'GASTO (Clase 6)', type: AccountType.EXPENSE, warning: false };
    if (firstDigit === '7') return { label: 'INGRESO (Clase 7)', type: AccountType.REVENUE, warning: false };
    if (['1', '2', '3', '4', '5'].includes(firstDigit)) {
      return { label: 'BALANCE (Activo/Pasivo/PN)', type: AccountType.ASSET, warning: false };
    }
    return { label: 'Código no estándar', type: AccountType.ASSET, warning: true };
  }, [manualCode]);

  useEffect(() => {
    if (manualCode) {
      const pgcMatch = PGC_ACCOUNTS.find(a => a.code === manualCode.trim());
      if (pgcMatch) {
        setManualName(pgcMatch.name);
      } else {
        setManualName(prev => 
          prev.startsWith('Cuenta ') ? `Cuenta ${manualCode}` : prev
        );
      }
    }
  }, [manualCode]);

  const handleManualSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setManualError('');

    if (!manualCode.trim()) {
      setManualError('Introduce un código para la cuenta.');
      return;
    }

    if (!manualName.trim()) {
      setManualError('Introduce un nombre para la cuenta.');
      return;
    }

    if (onAddManual) {
      const type = accountTypeHint?.type || AccountType.ASSET;
      onAddManual({
        id: manualCode.trim(),
        code: manualCode.trim(),
        name: manualName.trim(),
        type: type,
        balance: 0,
        source: 'manual'
      });
      setManualCode('');
      setManualName('');
      setShowManualForm(false);
      setIsOpen(false);
      setSearchTerm('');
    }
  };

  const hasAnyResults = useMemo(() => {
    return (Object.values(groupedAccounts) as Account[][]).some(g => (g as Account[]).length > 0);
  }, [groupedAccounts]);

  return (
    <div className={`relative ${className}`} ref={containerRef}>
      <button
        type="button"
        disabled={disabled}
        onClick={() => {
          setIsOpen(!isOpen);
          setShowManualForm(false);
        }}
        className={`w-full flex items-center justify-between px-2 py-1.5 bg-transparent border-b border-transparent hover:border-indigo-200 transition-all text-sm font-semibold text-slate-700 outline-none focus:text-indigo-600 truncate ${disabled ? 'opacity-80 cursor-not-allowed' : ''}`}
      >
        <span className={!selectedAccount ? "text-slate-400" : ""}>
          {selectedAccount ? (
            <span className="font-bold text-slate-700 truncate">
              ({selectedAccount.code}) {selectedAccount.name}
            </span>
          ) : (
            placeholder
          )}
        </span>
        <ChevronDown size={14} className={`text-slate-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <div className="absolute z-[9999] mt-1 w-80 bg-white border border-slate-200 rounded-xl shadow-[0_20px_50px_rgba(0,0,0,0.2)] overflow-hidden animate-in fade-in zoom-in duration-150 origin-top-left left-0 ring-4 ring-black/5">
          {!showManualForm ? (
            <>
              <div className="p-2 border-b border-slate-100 bg-slate-50">
                <div className="relative">
                  <Search size={14} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    autoFocus
                    type="text"
                    placeholder="Buscar por código o nombre..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && searchTerm.trim() && !accounts.some(a => a.code === searchTerm.trim() || a.name === searchTerm.trim())) {
                        e.preventDefault();
                        const code = searchTerm.trim();
                        const pgcMatch = PGC_ACCOUNTS.find(a => a.code === code);
                        if (code && onAddManual) {
                          const type = pgcMatch ? pgcMatch.type : (code[0] === '6' ? AccountType.EXPENSE : code[0] === '7' ? AccountType.REVENUE : AccountType.ASSET);
                          onAddManual({
                            id: code,
                            code: code,
                            name: pgcMatch ? pgcMatch.name : `Cuenta ${code}`,
                            type: type,
                            balance: 0,
                            source: 'manual'
                          });
                          setSearchTerm('');
                          setIsOpen(false);
                        }
                      }
                    }}
                    className="w-full pl-8 pr-3 py-1.5 text-xs bg-white border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all font-medium"
                  />
                </div>
              </div>

              <div className="max-h-[300px] overflow-y-auto p-1 custom-scrollbar min-h-[50px]">
                {searchTerm && !(accounts || []).some(a => a.code === searchTerm.trim()) && onAddManual && (
                  <div className="mb-2 p-1">
                    <button 
                      type="button"
                      onClick={() => {
                        const code = searchTerm.trim();
                        if (!code) return;
                        const pgcMatch = PGC_ACCOUNTS.find(a => a.code === code);
                        if (onAddManual) {
                          const type = pgcMatch ? pgcMatch.type : (code[0] === '6' ? AccountType.EXPENSE : code[0] === '7' ? AccountType.REVENUE : AccountType.ASSET);
                          onAddManual({
                            id: pgcMatch?.id || code,
                            code: code,
                            name: pgcMatch ? pgcMatch.name : `Cuenta ${code}`,
                            type: type,
                            balance: 0,
                            source: 'manual'
                          });
                          setSearchTerm('');
                          setIsOpen(false);
                        }
                      }}
                      className="w-full text-left px-3 py-3 rounded-xl bg-indigo-600 text-white flex items-center justify-between group transition-all hover:bg-black shadow-lg"
                    >
                      <div className="flex flex-col">
                        <span className="text-[10px] font-black text-indigo-100 uppercase tracking-widest">No aparece? Úsala de la base:</span>
                        <span className="text-xs font-bold">Añadir cuenta "{searchTerm}"</span>
                      </div>
                      <Plus size={16} />
                    </button>
                  </div>
                )}

                {Object.entries(groupedAccounts).map(([type, group]) => (
                  (group as Account[]).length > 0 && (
                    <div key={type} className="mb-2 last:mb-0">
                      <div className="px-2 py-1.5 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] bg-slate-50 border-y border-slate-100/50 mb-1">
                        {type}
                      </div>
                      <div className="space-y-0.5">
                        {(group as Account[]).map(acc => (
                          <button
                            key={`${type}-${acc.id}`}
                            type="button"
                            onMouseDown={(e) => {
                              // Essential: block the search input's blur from closing the menu before click propagates
                              e.preventDefault();
                              e.stopPropagation();
                            }}
                            onClick={() => {
                              const isPgcSuggestion = type === "Base de Datos PGC (General)";
                              if (isPgcSuggestion && onAddManual) {
                                onAddManual({ ...acc, source: 'manual' });
                              } else {
                                handleSelect(acc.id);
                              }
                              setIsOpen(false);
                              setSearchTerm('');
                            }}
                            className={`w-full text-left px-3 py-2.5 rounded-xl text-xs font-bold flex items-center justify-between transition-all
                              ${value === acc.id 
                                ? 'bg-indigo-600 text-white shadow-lg' 
                                : 'text-slate-700 hover:bg-slate-100 hover:text-indigo-600'
                              }`}
                          >
                            <span className="truncate pr-4 flex items-center gap-2">
                              <span className={`font-mono px-1.5 py-0.5 rounded shadow-sm ${value === acc.id ? 'bg-white/20 text-white' : 'bg-indigo-50 text-indigo-600'} font-bold`}>
                                {acc.code}
                              </span>
                              <span className="truncate">{acc.name}</span>
                            </span>
                            {value === acc.id && <Check size={14} className="shrink-0" />}
                          </button>
                        ))}
                      </div>
                    </div>
                  )
                ))}
                
                {!hasAnyResults && (
                  <div className="p-4 text-center">
                    <p className="text-xs text-slate-400 italic mb-3">No se encontraron cuentas</p>
                    {onAddManual && (
                      <button 
                        onClick={() => setShowManualForm(true)}
                        className="text-[10px] font-black text-indigo-600 uppercase tracking-widest hover:text-indigo-700 underline"
                      >
                        ➕ Añadir cuenta manualmente
                      </button>
                    )}
                  </div>
                )}

                {searchTerm && hasAnyResults && onAddManual && (
                  <div className="p-2 border-t border-slate-50 mt-1">
                    <button 
                      onClick={() => {
                        setManualCode(searchTerm.match(/^\d+$/) ? searchTerm : '');
                        setManualName(!searchTerm.match(/^\d+$/) ? searchTerm : '');
                        setShowManualForm(true);
                      }}
                      className="w-full text-left px-2 py-2 rounded-lg text-[9px] font-black text-indigo-500 uppercase tracking-widest hover:bg-indigo-50 transition-colors"
                    >
                      ➕ ¿No está? Añádela manualmente
                    </button>
                  </div>
                )}
              </div>
            </>
          ) : (
            <form onSubmit={handleManualSubmit} className="p-4 space-y-3">
              <div className="flex items-center justify-between mb-2">
                <h4 className="text-[10px] font-black text-slate-900 uppercase tracking-widest">Nueva Cuenta PGC</h4>
                <div className="flex items-center gap-1 bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded text-[8px] font-bold">
                  <Check size={10} />
                  PERSISTENTE (UA)
                </div>
              </div>
              
              <div className="space-y-1">
                <label className="text-[8px] font-bold text-slate-400 uppercase tracking-widest">Código PGC (Ej: 4727)</label>
                <input
                  autoFocus
                  type="text"
                  value={manualCode}
                  onChange={(e) => {
                    const val = e.target.value.replace(/\D/g, '').slice(0, 8);
                    setManualCode(val);
                  }}
                  placeholder="Mínimo 3-4 dígitos..."
                  className="w-full px-3 py-1.5 text-xs border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 font-bold"
                />
                {accountTypeHint && (
                  <div className={`text-[8px] font-black uppercase tracking-widest mt-1 ${accountTypeHint.warning ? 'text-amber-600' : 'text-emerald-500'}`}>
                    {accountTypeHint.warning ? '⚠️ Revisa: no sigue estructura estándar PGC' : `Nivel: ${accountTypeHint.label}`}
                  </div>
                )}
              </div>

              <div className="space-y-1">
                <label className="text-[8px] font-bold text-slate-400 uppercase tracking-widest">Nombre de la cuenta</label>
                <input
                  type="text"
                  value={manualName}
                  onChange={(e) => setManualName(e.target.value)}
                  placeholder="Nombre de la cuenta..."
                  className="w-full px-3 py-1.5 text-xs border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 font-bold"
                />
              </div>

              {manualError && (
                <p className="text-[9px] font-bold text-rose-500 bg-rose-50 p-2 rounded-lg leading-tight border border-rose-100">{manualError}</p>
              )}

              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowManualForm(false)}
                  className="flex-1 py-1.5 border border-slate-200 rounded-lg text-[9px] font-black text-slate-500 uppercase tracking-widest hover:bg-slate-50 transition-colors"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="flex-1 py-1.5 bg-indigo-600 text-white rounded-lg text-[9px] font-black uppercase tracking-widest hover:bg-indigo-700 transition-all shadow-md shadow-indigo-100"
                >
                  Guardar
                </button>
              </div>
            </form>
          )}
        </div>
      )}
    </div>
  );
}

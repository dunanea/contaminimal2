import { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Trash2, Calculator, Save, AlertCircle, FileText, CheckCircle2, Info, RotateCcw, Book, ArrowUpRight, ArrowDownRight, Scale as ScaleIcon, Lightbulb, Trophy, Brain, ChevronRight, Check } from 'lucide-react';
import { Account, JournalEntry, JournalLine, AccountType } from '../types';
import ManualAccountModal from './ManualAccountModal';
import { PGC_ACCOUNTS } from '../constants/pgc';
import { PRELOADED_EXERCISES } from '../constants/exercises';
import SearchableAccountSelector from './SearchableAccountSelector';
import { parseAccountingNumber, roundTo2 } from '../utils/accounting';
import PageBanner from './PageBanner';
import ReviewExerciseVisualizer from './ReviewExerciseVisualizer';
import CorporateAccountingGuide from './CorporateAccountingGuide';

interface JournalEntriesProps {
  accounts: Account[];
  entries: JournalEntry[];
  onAddEntry: (entry: JournalEntry) => void;
  onDeleteEntry: (id: string) => void;
  onAddManualAccount: (acc: Account) => void;
  activeExerciseId: string | null;
  onResetExercise: (id: string) => void;
  completedExerciseIds: string[];
  onNavigate: (tab: any) => void;
  onComplete?: (id: string) => void;
}

const SUGGESTED_CONCEPTS = [
  "Alquiler Mensual",
  "Amortización de préstamo",
  "Anticipos a Empleados",
  "Aportación de capital",
  "Beneficios por participaciones (766)",
  "Billetes de Tren / Avión",
  "Cobro a clientes",
  "Cobro de los dividendos pasivos",
  "Cobro de subvención",
  "Comisiones Bancarias",
  "Compra de inmovilizado",
  "Compra de mercaderías",
  "Cuota de Comunidad",
  "Distribución de resultados",
  "Dotación de amortización",
  "Emisión de acciones/participaciones",
  "Exigencia de los desembolsos pendientes",
  "Formación y Cursos",
  "Inscripción en el Registro Mercantil",
  "Intereses de Préstamo",
  "Liquidación de IVA",
  "Mantenimiento de Equipos",
  "Material de Oficina",
  "Pago a proveedores",
  "Pago de intereses",
  "Pago de IRPF",
  "Pago de Nómina",
  "Pago Recibo de Agua",
  "Pago Recibo de Luz",
  "Parking / Estacionamiento",
  "Periodificación de gastos",
  "Periodificación de ingresos",
  "Primas de Seguros",
  "Préstamo recibido",
  "Publicidad y Marketing",
  "Recibo de Telefonía e Internet",
  "Reclasificación de deudas",
  "Reclasificación de Dividendos Pasivos",
  "Reparaciones Básicas",
  "Repostaje Combustible",
  "Seguridad Social",
  "Servicio de Limpieza",
  "Subvención concedida",
  "Suscripción y Desembolso (Dinerario y Especie)",
  "Suscripciones y Software",
  "Tickets de Taxi / VTC",
  "Venta de inmovilizado",
  "Venta de mercaderías",
  "Otros"
].sort((a, b) => a === 'Otros' ? 1 : b === 'Otros' ? -1 : a.localeCompare(b));

type OperationType = 'INVESTMENT' | 'FINANCING' | 'EXPENSE' | 'REVENUE';
type ElementType = 'ASSET' | 'LIABILITY' | 'EQUITY';
type MovementType = 'INCREASE' | 'DECREASE';

interface ImpactSelection {
  element: ElementType;
  movement: MovementType;
}

export default function JournalEntries({ accounts, entries, onAddEntry, onDeleteEntry, onAddManualAccount, activeExerciseId, onResetExercise, completedExerciseIds, onNavigate, onComplete }: JournalEntriesProps) {
  // Thinking Workflow States
  const [thinkingStep, setThinkingStep] = useState<number>(0);
  const [phase1Op, setPhase1Op] = useState<OperationType | null>(null);
  const [phase2Impacts, setPhase2Impacts] = useState<ImpactSelection[]>([]);
  const [logicError, setLogicError] = useState<string | null>(null);

  const [selectedConcept, setSelectedConcept] = useState<string>('');
  const [customDescription, setCustomDescription] = useState<string>('');
  const [lines, setLines] = useState<JournalLine[]>([
    { accountId: '', debit: 0, credit: 0 },
    { accountId: '', debit: 0, credit: 0 }
  ]);
  const [showAllAccounts, setShowAllAccounts] = useState(false);

  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [isResetting, setIsResetting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showVisualizer, setShowVisualizer] = useState(false);

  const [conceptualAnswers, setConceptualAnswers] = useState({
    netEquity: '',
    result: '',
    showBalance: false,
    showPyG: false,
    trueImage: ''
  });
  const [conceptualFeedback, setConceptualFeedback] = useState<{
    correct: boolean;
    message: string;
  } | null>(null);

  const [ecpnAnswers, setEcpnAnswers] = useState({
    subvencion: '',
    conversion: '',
    transferPyG: '',
    totalPN: '',
    resultPyG: '',
    totalGenerated: ''
  });
  const [ecpnFeedback, setEcpnFeedback] = useState<{
    correct: boolean;
    message: string;
  } | null>(null);
  const [isManualModalOpen, setIsManualModalOpen] = useState(false);

  const getInitialLines = () => {
    return [
      { accountId: '', debit: 0, credit: 0 },
      { accountId: '', debit: 0, credit: 0 }
    ];
  };

  useEffect(() => {
    setSelectedConcept('');
    setCustomDescription('');
    setLines(getInitialLines());
    setError(null);
    setConceptualAnswers({
      netEquity: '',
      result: '',
      showBalance: false,
      showPyG: false,
      trueImage: ''
    });
    setConceptualFeedback(null);
    setEcpnAnswers({
      subvencion: '',
      conversion: '',
      transferPyG: '',
      totalPN: '',
      resultPyG: '',
      totalGenerated: ''
    });
    setEcpnFeedback(null);
    setThinkingStep(4);
    setPhase1Op(null);
    setPhase2Impacts([]);
    setLogicError(null);
  }, [activeExerciseId]);

  const activeExercise = useMemo(() => 
    PRELOADED_EXERCISES.find(ex => ex.id === activeExerciseId),
  [activeExerciseId]);

  const filteredAccounts = useMemo(() => {
    if (showAllAccounts || !activeExercise || !activeExercise.availableAccountCodes) return accounts;
    return accounts.filter(acc => 
      activeExercise.availableAccountCodes?.includes(acc.code) || 
      acc.id.startsWith('manual-')
    );
  }, [accounts, activeExercise, showAllAccounts]);

  const [activeExerciseMode, setActiveExerciseMode] = useState<'learning' | 'evaluation'>('learning');
  
  useEffect(() => {
    setShowAllAccounts(activeExerciseMode === 'evaluation');
  }, [activeExerciseMode]);

  const [localSuccess, setLocalSuccess] = useState(false);
  const isCurrentlyCompleted = useMemo(() => 
    activeExerciseId ? completedExerciseIds.includes(activeExerciseId) : false,
  [activeExerciseId, completedExerciseIds]);

  const updateLine = (index: number, field: keyof JournalLine, value: any) => {
    const newLines = [...lines];
    newLines[index] = { ...newLines[index], [field]: value };
    setLines(newLines);
    if (error) setError(null);
  };

  const addLine = () => setLines([...lines, { accountId: '', debit: 0, credit: 0 }]);
  const removeLine = (index: number) => {
    if (lines.length > 2) setLines(lines.filter((_, i) => i !== index));
  };

  const totalDebit = lines.reduce((sum, l) => sum + (parseAccountingNumber(l.debit) || 0), 0);
  const totalCredit = lines.reduce((sum, l) => sum + (parseAccountingNumber(l.credit) || 0), 0);
  const isBalanced = Math.abs(roundTo2(totalDebit) - roundTo2(totalCredit)) < 0.01 && totalDebit > 0;

  // Financial Impact Calculations
  const { totalAssets, totalLiabilities, totalEquity, resultValue, saldoCaja, saldoBanco, finalBalancesMap } = useMemo(() => {
    let assets = 0, liabilities = 0, equityBase = 0, revenues = 0, expenses = 0;
    let currentCaja = 0, currentBanco = 0;
    
    // We compute balances from entries to be sure we are looking at CURRENT exercise only
    const accBalances: Record<string, { debit: number; credit: number }> = {};
    
    // 0. Add initial balances
    if (activeExercise?.initialBalances) {
      activeExercise.initialBalances.forEach(bal => {
        if (!accBalances[bal.code]) accBalances[bal.code] = { debit: 0, credit: 0 };
        accBalances[bal.code].debit += (Number(bal.debit) || 0);
        accBalances[bal.code].credit += (Number(bal.credit) || 0);
      });
    }

    // 1. Calculate from historical entries
    entries.forEach(entry => {
      entry.lines.forEach(line => {
        if (!line.accountId) return;
        const acc = accounts.find(a => a.id === line.accountId);
        if (!acc) return;
        if (!accBalances[acc.code]) accBalances[acc.code] = { debit: 0, credit: 0 };
        accBalances[acc.code].debit += (Number(line.debit) || 0);
        accBalances[acc.code].credit += (Number(line.credit) || 0);
      });
    });

    // 2. Add impact of CURRENT lines being edited
    lines.forEach(line => {
      if (!line.accountId) return;
      const acc = accounts.find(a => a.id === line.accountId);
      if (!acc) return;
      if (!accBalances[acc.code]) accBalances[acc.code] = { debit: 0, credit: 0 };
      accBalances[acc.code].debit += (Number(line.debit) || 0);
      accBalances[acc.code].credit += (Number(line.credit) || 0);
    });

    const finalBalances: Record<string, number> = {};

    Object.entries(accBalances).forEach(([code, data]) => {
      const acc = accounts.find(a => a.code === code);
      const diff = data.debit - data.credit;
      
      // Calculate individual balance based on nature
      let balance = 0;
      if (acc?.type === AccountType.ASSET || acc?.type === AccountType.EXPENSE) {
        balance = diff;
      } else {
        balance = -diff;
      }
      finalBalances[code] = balance;

      if (code === '570') currentCaja = diff;
      if (code === '572') currentBanco = diff;

      if (acc?.type === AccountType.ASSET) assets += diff;
      else if (acc?.type === AccountType.LIABILITY) liabilities += -diff;
      else if (acc?.type === AccountType.EQUITY) equityBase += -diff;
      else if (acc?.type === AccountType.REVENUE) revenues += -diff;
      else if (acc?.type === AccountType.EXPENSE) expenses += diff;
    });

    return {
      totalAssets: assets,
      totalLiabilities: liabilities,
      totalEquity: equityBase + (revenues - expenses),
      resultValue: revenues - expenses,
      saldoCaja: currentCaja,
      saldoBanco: currentBanco,
      finalBalancesMap: finalBalances
    };
  }, [entries, accounts, lines, activeExercise]);

  // Auto-suggest logic based on lines
  useEffect(() => {
    if (selectedConcept && selectedConcept !== 'Otros') return;
    
    const accountCodes = lines
      .map(l => accounts.find(a => a.id === l.accountId)?.code)
      .filter(Boolean) as string[];

    if (accountCodes.length < 2) return;

    let suggestion = '';
    
    const hasDebit = (code: string) => lines.some(l => accounts.find(a => a.id === l.accountId)?.code === code && (Number(l.debit) > 0));
    const hasCredit = (code: string) => lines.some(l => accounts.find(a => a.id === l.accountId)?.code === code && (Number(l.credit) > 0));
    const hasAny = (prefix: string) => accountCodes.some(c => c.startsWith(prefix));

    if (hasCredit('100') && (hasDebit('570') || hasDebit('572'))) {
      suggestion = "Aportación de capital";
    } else if ((hasDebit('570') || hasDebit('572')) && (hasCredit('170') || hasCredit('171') || hasCredit('520') || hasCredit('521'))) {
      suggestion = "Préstamo recibido";
    } else if ((hasDebit('170') || hasDebit('171') || hasDebit('520') || hasDebit('521')) && (hasCredit('570') || hasCredit('572'))) {
      suggestion = "Amortización de préstamo";
    } else if (hasDebit('662')) {
      suggestion = "Pago de intereses";
    } else if (hasDebit('600')) {
      suggestion = "Compra de mercaderías";
    } else if ((hasAny('21') || hasAny('20')) && hasDebit(accountCodes.find(c => c.startsWith('2'))!)) {
      suggestion = "Compra de inmovilizado";
    } else if (hasDebit('400') && (hasAny('57'))) {
      suggestion = "Pago a proveedores";
    } else if (hasAny('57') && hasDebit(accountCodes.find(c => c.startsWith('57'))!) && hasCredit('430')) {
      suggestion = "Cobro a clientes";
    } else if (hasAny('68') && hasAny('28')) {
      suggestion = "Dotación de amortización";
    } else if ((hasAny('17') || hasAny('16')) && hasDebit(accountCodes.find(c => c.startsWith('1'))!) && (hasAny('52') || hasAny('51'))) {
      suggestion = "Reclasificación de deudas";
    } else if (hasDebit('129')) {
      suggestion = "Distribución de resultados";
    } else if (hasCredit('700')) {
      suggestion = "Venta de mercaderías";
    } else if (hasCredit('766')) {
      suggestion = "Beneficios por participaciones (766)";
    } else if (hasAny('77') || hasAny('67')) {
      suggestion = "Venta de inmovilizado";
    }

    if (suggestion && !selectedConcept) {
      setSelectedConcept(suggestion);
    }
  }, [lines, accounts]);

  const [warning, setWarning] = useState<string | null>(null);

  useEffect(() => {
    setWarning(null);

    // Only validate nature and balance if the entry is balanced (ready to be recorded)
    if (!isBalanced) return;

    // 1. Control de Liquidez Crítico
    if (saldoCaja < -0.01 || saldoBanco < -0.01) {
      setWarning("Atención: Existe un descubierto en Tesorería (Caja o Bancos). No hay saldo suficiente para esta operación.");
    }

    // 2. Validación de Naturaleza Obligatoria (AGENTS.md)
    Object.entries(finalBalancesMap).forEach(([code, b]) => {
      const balance = b as number;
      
      const isCorrectionExpense = ['606', '607', '608', '609'].some(pre => code.startsWith(pre));
      const isCorrectionRevenue = ['706', '708', '709'].some(pre => code.startsWith(pre));
      
      const isDeudora = code.startsWith('2') || code.startsWith('3') || code.startsWith('43') || code.startsWith('44') || code.startsWith('57') || code.startsWith('6') || isCorrectionRevenue;
      const isAcreedora = code.startsWith('1') || code.startsWith('40') || code.startsWith('41') || code.startsWith('47') || code.startsWith('52') || code.startsWith('7');
      
      // Ajuste de naturaleza para correcciones
      const effectiveNature = (isDeudora && !isCorrectionExpense) ? 'Deudora' : 'Acreedora';

      // Excepciones para cuentas compensadoras o de naturaleza mixta
      const isCompensadora = code.startsWith('28') || code.startsWith('29') || code.startsWith('121') || code.startsWith('61') || ['470', '472', '473', '474'].includes(code) || isCorrectionExpense || isCorrectionRevenue;

      const acc = accounts.find(a => a.code === code);
      const accName = acc?.name || `Cuenta ${code}`;
      const isAssetOrTreasury = code.startsWith('2') || code.startsWith('57');

      if (effectiveNature === 'Deudora' && !isCompensadora && balance < -0.01) {
        setWarning(`Atención: La cuenta ${accName} es de naturaleza Deudora pero presenta un saldo inverso.`);
      } else if (effectiveNature === 'Acreedora' && !isCompensadora && balance < -0.01) {
        setWarning(`Atención: La cuenta ${accName} es de naturaleza Acreedora pero presenta un saldo inverso.`);
      }

      // Error Crítico: Capital Social (100) - Rule from AGENTS.md
      if (code === '100' && balance < -0.01) {
        setWarning(`Error Crítico: La cuenta de Capital Social nunca puede tener saldo deudor. Señalar como error grave.`);
      }
    });

    // 3. Advertencias de cuentas manuales sueltas
    for (const line of lines) {
      const acc = accounts.find(a => a.id === line.accountId);
      if (!acc || !acc.source || acc.source !== 'manual') continue;
      
      const isDebit = (Number(line.debit) || 0) > 0;
      const isCredit = (Number(line.credit) || 0) > 0;
      const firstDigit = acc.code[0];

      if (firstDigit === '6' && isCredit) {
        setWarning(`Aviso: La cuenta manual ${acc.code} suele cargarse en el DEBE (Gasto).`);
      } else if (firstDigit === '7' && isDebit) {
        setWarning(`Aviso: La cuenta manual ${acc.code} suele abonarse en el HABER (Ingreso).`);
      }
    }
  }, [lines, accounts, saldoCaja, saldoBanco, activeExercise]);

  const effectiveDescription = useMemo(() => {
    if (selectedConcept === 'Otros') return customDescription;
    return selectedConcept || customDescription || "Registro contable";
  }, [selectedConcept, customDescription]);

  const handleSave = () => {
    setError(null);
    
    // 1. Process lines correctly using the parser
    const processedLines = lines
      .map(l => ({
        accountId: l.accountId,
        debit: parseAccountingNumber(l.debit),
        credit: parseAccountingNumber(l.credit)
      }))
      .filter(l => l.accountId && (l.debit > 0 || l.credit > 0));

    // 2. Perform atomic validation on the final lines to be saved
    const finalDebit = processedLines.reduce((sum, l) => sum + l.debit, 0);
    const finalCredit = processedLines.reduce((sum, l) => sum + l.credit, 0);
    const finalIsBalanced = Math.abs(roundTo2(finalDebit) - roundTo2(finalCredit)) < 0.01 && finalDebit > 0;

    if (!finalIsBalanced) {
      setError("El asiento no está cuadrado o no tiene importes válidos.");
      return;
    }
    
    const entry: JournalEntry = {
      id: Math.random().toString(36).substr(2, 9),
      date: new Date().toISOString().split('T')[0],
      description: effectiveDescription,
      lines: processedLines
    };
    
    onAddEntry(entry);
    setSelectedConcept('');
    setCustomDescription('');
    setLines(getInitialLines());
    // Reset thinking workflow for next entry
    setThinkingStep(4);
    setPhase1Op(null);
    setPhase2Impacts([]);
    setLogicError(null);
  };

  const handleVerifyConceptual = () => {
    const isEquityOk = parseInt(conceptualAnswers.netEquity) === 200000;
    const isResultOk = parseInt(conceptualAnswers.result) === 20000;
    const isDocsOk = conceptualAnswers.showBalance && conceptualAnswers.showPyG;
    const isImageOk = conceptualAnswers.trueImage === 'si';

    if (isEquityOk && isResultOk && isDocsOk && isImageOk) {
      setConceptualFeedback({
        correct: true,
        message: '¡Excelente! Has calculado correctamente el Patrimonio Neto (500k Activo - 300k Pasivo = 200k) y el Resultado (120k Ingresos - 100k Gastos = 20k Beneficio). Además, has identificado correctamente los estados financieros necesarios y la validación de la Imagen Fiel.'
      });
      if (activeExerciseId) {
        onComplete && onComplete(activeExerciseId);
      }
    } else {
      let msg = 'Hay algunos errores en el análisis conceptual: ';
      if (!isEquityOk) msg += 'El Patrimonio Neto no es correcto (Activo - Pasivo). ';
      if (!isResultOk) msg += 'El cálculo del Resultado es erróneo (Ingresos - Gastos). ';
      if (!isDocsOk) msg += 'Debes seleccionar ambos documentos obligatorios. ';
      if (!isImageOk) msg += 'La Imagen Fiel debe validarse como SÍ si los datos son coherentes. ';
      
      setConceptualFeedback({
        correct: false,
        message: msg
      });
    }
  };

  const handleVerifyECPN = () => {
    const subvVal = parseInt(ecpnAnswers.subvencion);
    const convVal = parseInt(ecpnAnswers.conversion);
    const transVal = parseInt(ecpnAnswers.transferPyG);
    const totalPNVal = parseInt(ecpnAnswers.totalPN);
    const resultPyGVal = parseInt(ecpnAnswers.resultPyG);
    const totalGenVal = parseInt(ecpnAnswers.totalGenerated);

    // Variación neta PN (Bloque I) = Subvención + Conversión - Transferencia
    // 12.000 + 5.000 - 3.000 = 14.000
    const isSubvOk = subvVal === 12000;
    const isConvOk = convVal === 5000;
    const isTransOk = Math.abs(transVal) === 3000;
    const isTotalPNOk = totalPNVal === 14000;
    
    // El Resultado de PyG puede ser 3.000 (si solo cuentan el ingreso del traspaso)
    // o 0 (si restan la amortización de 3.000). 
    // Ambas son aceptables como "Resultado del Ejercicio" dependiendo de si han hecho el asiento de amortización.
    const isResultPyGOk = resultPyGVal === 3000 || resultPyGVal === 0;
    
    // LÓGICA CRÍTICA: El Total Generado NO debe duplicar el efecto del traspaso.
    // Si TotalPN = 14.000 (ya restados los 3.000)
    // Y ResultPyG = 3.000 (sumados los 3.000)
    // La suma daría 17.000, pero el traspaso es neutro, por lo que el total DEBE ser 14.000.
    // (Si ResultPyG es 0 porque hubo amortización, entonces 14.000 + 0 = 14.000).
    const isTotalGenOk = totalGenVal === 14000;

    if (isSubvOk && isConvOk && isTransOk && isTotalPNOk && isResultPyGOk && isTotalGenOk) {
      setEcpnFeedback({
        correct: true,
        message: '¡Excelente! Has aplicado correctamente la lógica del ECPN. El Total Generado (14.000€) refleja la riqueza real creada (12k + 5k - 3k amortización). Has comprendido que la transferencia a PyG (-3k en PN y +3k en PyG) es un movimiento neutro que no debe sumarse dos veces.'
      });
      if (activeExerciseId) {
        onComplete && onComplete(activeExerciseId);
      }
    } else {
      let msg = 'Hay errores en la validación del ECPN: ';
      if (!isTotalPNOk) msg += 'La Variación Neta del PN (Bloque I) debe ser 14.000€ (Subvención + Conversión - Transferencia). ';
      if (totalGenVal === 17000) msg += 'ERROR DE DOBLE CONTABILIZACIÓN: Estás sumando la transferencia de PyG como riqueza nueva. Es una reclasificación; el total generado debe ser 14.000€. ';
      if (!isResultPyGOk) msg += 'Revisa el resultado de PyG (debe considerar al menos el ingreso por traspaso). ';
      
      setEcpnFeedback({
        correct: false,
        message: msg || 'Revisa los cálculos: el total generado debe reflejar solo el impacto económico real.'
      });
    }
  };

  return (
    <div className="space-y-8">
      <PageBanner 
        title="Libro Diario y Registros" 
        subtitle="Registra cronológicamente todas las operaciones económicas de la empresa aplicando la partida doble." 
        icon={Book} 
      />
      
      {/* Active Exercise info */}
      <AnimatePresence mode="wait">
        {activeExercise && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="bg-indigo-50 border border-indigo-100 rounded-2xl p-4 shadow-sm overflow-hidden"
          >
            <div className="flex flex-col md:flex-row gap-4 items-start">
               <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                       <span className="px-2 py-0.5 bg-indigo-600 text-white text-[8px] font-black uppercase tracking-widest rounded-full">Ejercicio Activo</span>
                       <span className="text-[8px] font-bold text-indigo-400 uppercase tracking-widest">{activeExercise.difficulty}</span>
                       <div className="ml-2 flex bg-indigo-100 p-0.5 rounded-lg gap-0.5 border border-indigo-200/50">
                          <button 
                            onClick={() => setActiveExerciseMode('learning')}
                            className={`px-2 py-0.5 rounded-md text-[7px] font-black uppercase tracking-widest transition-all ${activeExerciseMode === 'learning' ? 'bg-white text-indigo-600 shadow-sm font-bold' : 'text-indigo-400 hover:text-indigo-600'}`}
                          >
                            Guía
                          </button>
                          <button 
                            onClick={() => setActiveExerciseMode('evaluation')}
                            className={`px-2 py-0.5 rounded-md text-[7px] font-black uppercase tracking-widest transition-all ${activeExerciseMode === 'evaluation' ? 'bg-white text-emerald-600 shadow-sm font-bold' : 'text-indigo-400 hover:text-indigo-600'}`}
                          >
                            Libre
                          </button>
                       </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <button 
                        onClick={() => {
                          setSelectedConcept('');
                          setCustomDescription('');
                          setLines(getInitialLines());
                        }}
                        className="flex items-center gap-1.5 text-[9px] font-bold text-indigo-400 hover:text-indigo-600 transition-colors uppercase tracking-widest"
                      >
                        <RotateCcw size={10} /> Borrador
                      </button>
                      
                      {isResetting ? (
                        <div className="flex items-center gap-2 pl-3 border-l border-indigo-100">
                          <span className="text-[9px] font-bold text-rose-500 uppercase tracking-widest">¿Seguro?</span>
                          <button 
                            onClick={() => {
                              onResetExercise(activeExerciseId!);
                              setSelectedConcept('');
                              setCustomDescription('');
                              setLines(getInitialLines());
                              setIsResetting(false);
                            }}
                            className="text-[9px] font-black text-rose-600 hover:underline uppercase"
                          >
                            SI
                          </button>
                          <button 
                            onClick={() => setIsResetting(false)}
                            className="text-[9px] font-bold text-slate-400 hover:text-slate-600 uppercase"
                          >
                            NO
                          </button>
                        </div>
                      ) : (
                        <button 
                          onClick={() => setIsResetting(true)}
                          className="flex items-center gap-1.5 text-[9px] font-bold text-rose-400 hover:text-rose-600 transition-colors uppercase tracking-widest pl-3 border-l border-indigo-100"
                        >
                          <RotateCcw size={10} /> Reiniciar
                        </button>
                      )}
                    </div>
                  </div>
                  <h3 className="text-lg font-bold text-indigo-950 mb-1">{activeExercise.title}</h3>
                  <p className="text-slate-600 text-xs leading-snug mb-3 bg-white/50 p-2.5 rounded-lg border border-indigo-100/50 italic font-medium">
                    "{activeExercise.description}"
                  </p>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5">
                    {activeExercise.tasks.map((task, i) => (
                      <div key={i} className="flex gap-2 items-center">
                        <div className="w-4 h-4 rounded-full bg-indigo-100 flex items-center justify-center shrink-0">
                          <CheckCircle2 size={10} className="text-indigo-600" />
                        </div>
                        <span className="text-[11px] font-semibold text-indigo-900/70">{task}</span>
                      </div>
                    ))}
                  </div>

                  {activeExercise.availableAccountCodes && (
                    <div className="mt-4 pt-3 border-t border-indigo-100/50">
                      <p className="text-[9px] font-black text-indigo-400 uppercase tracking-widest mb-2 flex items-center gap-1.5">
                        <Calculator size={10} /> Cuentas disponibles para este ejercicio
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {activeExercise.availableAccountCodes.map(code => {
                          const acc = accounts.find(a => a.code === code);
                          const isUsed = lines.some(l => {
                            const lineAcc = accounts.find(a => a.id === l.accountId);
                            return lineAcc?.code === code;
                          });
                          
                          return acc ? (
                            <button
                              key={code}
                              onClick={() => {
                                const emptyLineIdx = lines.findIndex(l => !l.accountId);
                                if (emptyLineIdx !== -1) {
                                  updateLine(emptyLineIdx, 'accountId', acc.id);
                                } else {
                                  setLines([...lines, { accountId: acc.id, debit: 0, credit: 0 }]);
                                }
                              }}
                              disabled={isUsed}
                              className={`text-[10px] font-bold px-2 py-1 rounded-lg border transition-all ${
                                isUsed
                                  ? 'bg-emerald-50 border-emerald-100 text-emerald-600 opacity-60 grayscale-[0.5]'
                                  : 'bg-white border-indigo-100 text-indigo-600 hover:border-indigo-300 hover:shadow-sm active:scale-95'
                              }`}
                            >
                              ({code}) {acc.name}
                            </button>
                          ) : null;
                        })}

                        {/* Botón para añadir cuenta manual si falta alguna clave */}
                        <button
                          onClick={() => setIsManualModalOpen(true)}
                          className="text-[10px] font-black px-3 py-1 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-all flex items-center gap-1.5 uppercase tracking-widest shadow-md shadow-indigo-100"
                        >
                          <Plus size={12} strokeWidth={3} /> Añadir Cuenta
                        </button>
                      </div>
                    </div>
                  )}
                  <ManualAccountModal 
                    isOpen={isManualModalOpen}
                    onClose={() => setIsManualModalOpen(false)}
                    onAdd={onAddManualAccount}
                  />
               </div>
               <div className="w-full md:w-52 shrink-0 bg-white/60 backdrop-blur-sm rounded-xl p-3 border border-indigo-100">
                  <div className="flex items-center gap-1.5 mb-1.5 text-indigo-900">
                    <Info size={14} />
                    <span className="text-[10px] font-bold uppercase tracking-widest">Consejo</span>
                  </div>
                  <p className="text-[10px] font-medium text-slate-500 leading-tight">
                    Identifica las cuentas. Si es activo y sube, va al DEBE. Si es pasivo y sube, va al HABER.
                  </p>
               </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {(activeExercise?.ua === 'UA11' || activeExercise?.ua === 'UA14') && (
        <CorporateAccountingGuide />
      )}

      {/* Partidas Contables */}
      {!activeExercise?.isConceptual && !activeExercise?.isECPN && (
        <div className="transition-all duration-500">
          <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm relative">
            <div className="px-5 py-4 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center">
              <div>
                <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-400">Nuevo Asiento Diario</h3>
                <div className="mt-1 flex items-center gap-4">
                  <div className="space-y-1">
                    <label className="text-[8px] font-black uppercase tracking-[0.2em] text-slate-400 italic">Concepto</label>
                    <select
                      value={selectedConcept}
                      onChange={(e) => setSelectedConcept(e.target.value)}
                      className="block w-full text-[12px] font-bold border-b border-slate-200 py-1 outline-none focus:border-indigo-600 transition-colors bg-transparent appearance-none cursor-pointer"
                    >
                      <option value="" disabled>Selecciona concepto...</option>
                      {SUGGESTED_CONCEPTS.map(concept => (
                        <option key={concept} value={concept}>{concept}</option>
                      ))}
                    </select>
                  </div>
                  {selectedConcept === 'Otros' && (
                    <div className="space-y-1 flex-1">
                      <label className="text-[8px] font-black uppercase tracking-[0.2em] text-slate-400 italic">Descripción Personalizada</label>
                      <input 
                        type="text"
                        value={customDescription}
                        onChange={(e) => setCustomDescription(e.target.value)}
                        placeholder="Escribe el concepto..."
                        className="block w-full text-[12px] font-bold border-b border-slate-200 py-1 outline-none focus:border-indigo-600 transition-colors bg-transparent"
                      />
                    </div>
                  )}
                </div>
              </div>
              <button 
                onClick={addLine}
                className="text-[9px] font-black text-indigo-600 hover:text-indigo-700 flex items-center gap-1.5 px-3 py-1.5 bg-white rounded-lg border border-slate-200 shadow-sm transition-all active:scale-95 uppercase tracking-widest"
              >
                <Plus size={12} /> Agregar línea
              </button>
            </div>

            <div className="min-w-full inline-block align-middle">
              <div className="overflow-visible">
                <table className="min-w-full divide-y divide-slate-100">
                  <thead className="bg-slate-50/30">
                    <tr>
                      <th className="px-5 py-3 text-left text-[9px] font-black text-slate-400 uppercase tracking-widest">Cuenta P.G.C.</th>
                      <th className="px-5 py-3 text-right text-[9px] font-black text-slate-400 uppercase tracking-widest w-32">Debe</th>
                      <th className="px-5 py-3 text-right text-[9px] font-black text-slate-400 uppercase tracking-widest w-32">Haber</th>
                      <th className="px-5 py-3 w-16"></th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 bg-white">
                    {lines.map((line, idx) => (
                      <tr key={idx} className="group hover:bg-slate-50/30 transition-colors">
                        <td className="px-5 py-3 whitespace-nowrap">
                          <SearchableAccountSelector 
                            accounts={filteredAccounts}
                            value={line.accountId}
                            onChange={(val) => updateLine(idx, 'accountId', val)}
                            onAddManual={(acc) => {
                              onAddManualAccount(acc);
                              updateLine(idx, 'accountId', acc.id);
                            }}
                            searchHint={effectiveDescription}
                          />
                        </td>
                        <td className="px-5 py-3 whitespace-nowrap">
                          <input 
                            type="text" 
                            value={line.debit || ''}
                            onChange={(e) => updateLine(idx, 'debit', e.target.value)}
                            placeholder="0.00"
                            className="w-full bg-transparent text-right font-mono text-[13px] outline-none font-bold text-indigo-600 placeholder:text-slate-200"
                          />
                        </td>
                        <td className="px-5 py-3 whitespace-nowrap">
                          <input 
                            type="text" 
                            value={line.credit || ''}
                            onChange={(e) => updateLine(idx, 'credit', e.target.value)}
                            placeholder="0.00"
                            className="w-full bg-transparent text-right font-mono text-[13px] outline-none font-bold text-slate-900 placeholder:text-slate-200"
                          />
                        </td>
                        <td className="px-5 py-3 whitespace-nowrap text-right">
                          <button 
                            onClick={() => removeLine(idx)}
                            className="p-1 text-slate-300 hover:text-rose-500 transition-colors opacity-0 group-hover:opacity-100"
                          >
                            <Trash2 size={14} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="p-5 bg-slate-50/50 border-t border-slate-100 flex justify-between items-center">
              <div className="flex gap-4">
                {deletingId === 'form-reset' ? (
                  <div className="flex items-center gap-3 bg-rose-50 px-3 py-1.5 rounded-lg border border-rose-100">
                    <span className="text-[9px] font-black text-rose-500 uppercase tracking-widest">¿Borrar?</span>
                    <button 
                      onClick={() => {
                        setSelectedConcept('');
                        setCustomDescription('');
                        setLines(getInitialLines());
                        setDeletingId(null);
                      }}
                      className="text-[9px] font-black text-rose-700 hover:underline uppercase"
                    >
                      SÍ
                    </button>
                    <button 
                      onClick={() => setDeletingId(null)}
                      className="text-[9px] font-black text-slate-400 hover:text-slate-600 uppercase"
                    >
                      NO
                    </button>
                  </div>
                ) : (
                  <button 
                    onClick={() => setDeletingId('form-reset')}
                    className="px-4 py-2 text-[9px] font-black text-slate-400 hover:text-rose-500 transition-colors flex items-center gap-2 uppercase tracking-widest"
                  >
                    <RotateCcw size={12} /> Reiniciar
                  </button>
                )}
              </div>
              
              <div className="flex flex-col items-end gap-2">
                {warning && (
                  <div className="flex items-center gap-2 bg-amber-50 text-amber-700 px-3 py-1.5 rounded-lg border border-amber-100 text-[9px] font-black uppercase tracking-widest animate-in fade-in slide-in-from-bottom-2">
                    <AlertCircle size={14} className="shrink-0" />
                    {warning}
                  </div>
                )}
                <button 
                  disabled={!isBalanced}
                  onClick={handleSave}
                  className={`flex items-center gap-2 px-6 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all shadow-sm ${
                    isBalanced
                      ? 'bg-indigo-600 text-white hover:bg-indigo-700 hover:scale-[1.02] active:scale-[0.98] shadow-indigo-100' 
                      : 'bg-slate-100 text-slate-300 cursor-not-allowed shadow-none'
                  }`}
                >
                  <Save size={14} /> Registrar Asiento
                </button>
              </div>
            </div>
          </div>
        </div>
      )}


      {/* Conceptual Mode Form */}
      {activeExercise?.isConceptual && (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          <div className="bg-white border border-slate-200 rounded-2xl p-8 shadow-sm">
            <h3 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
              <Book className="text-indigo-600" size={24} />
              Resolución Conceptual del Caso
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Numeric Calculations */}
              <div className="space-y-6">
                <div>
                  <label className="block text-xs font-black uppercase text-slate-400 tracking-widest mb-3">
                    1. Patrimonio Neto Total (€)
                  </label>
                  <input 
                    type="number" 
                    value={conceptualAnswers.netEquity}
                    onChange={(e) => setConceptualAnswers({...conceptualAnswers, netEquity: e.target.value})}
                    placeholder="Introduce el valor calculado..."
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-indigo-500 font-mono font-bold transition-all"
                  />
                  <p className="mt-2 text-[10px] text-slate-400 font-medium italic">Ecuación: Activo - Pasivo</p>
                </div>

                <div>
                  <label className="block text-xs font-black uppercase text-slate-400 tracking-widest mb-3">
                    2. Resultado del Ejercicio (€)
                  </label>
                  <input 
                    type="number" 
                    value={conceptualAnswers.result}
                    onChange={(e) => setConceptualAnswers({...conceptualAnswers, result: e.target.value})}
                    placeholder="Beneficio (+) o Pérdida (-)"
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-indigo-500 font-mono font-bold transition-all"
                  />
                  <p className="mt-2 text-[10px] text-slate-400 font-medium italic">Ecuación: Ingresos - Gastos</p>
                </div>
              </div>

              {/* Checkboxes and Selectors */}
              <div className="space-y-6">
                <div>
                  <label className="block text-xs font-black uppercase text-slate-400 tracking-widest mb-3">
                    3. Identificación de Documentos (Selecciona ambos)
                  </label>
                  <div className="space-y-3">
                    <label className="flex items-center gap-3 p-3 bg-slate-50 border border-slate-200 rounded-xl cursor-pointer hover:bg-slate-100 transition-all">
                      <input 
                        type="checkbox" 
                        checked={conceptualAnswers.showBalance}
                        onChange={(e) => setConceptualAnswers({...conceptualAnswers, showBalance: e.target.checked})}
                        className="w-4 h-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                      />
                      <span className="text-sm font-bold text-slate-700">Balance de Situación</span>
                    </label>
                    <label className="flex items-center gap-3 p-3 bg-slate-50 border border-slate-200 rounded-xl cursor-pointer hover:bg-slate-100 transition-all">
                      <input 
                        type="checkbox" 
                        checked={conceptualAnswers.showPyG}
                        onChange={(e) => setConceptualAnswers({...conceptualAnswers, showPyG: e.target.checked})}
                        className="w-4 h-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                      />
                      <span className="text-sm font-bold text-slate-700">Cuenta de Pérdidas y Ganancias</span>
                    </label>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-black uppercase text-slate-400 tracking-widest mb-3">
                    4. ¿Los datos muestran la Imagen Fiel?
                  </label>
                  <select 
                    value={conceptualAnswers.trueImage}
                    onChange={(e) => setConceptualAnswers({...conceptualAnswers, trueImage: e.target.value})}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-indigo-500 font-bold transition-all appearance-none cursor-pointer"
                  >
                    <option value="">Selecciona una opción...</option>
                    <option value="si">SÍ - Los datos son coherentes y equilibrados</option>
                    <option value="no">NO - Existen desajustes técnicos</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="mt-10 flex flex-col items-center gap-4">
              <button 
                onClick={handleVerifyConceptual}
                className="px-8 py-3 bg-indigo-600 text-white rounded-xl font-black uppercase tracking-widest text-xs hover:bg-indigo-700 hover:scale-105 transition-all shadow-lg shadow-indigo-100"
              >
                Verificar Solución Conceptual
              </button>

              <AnimatePresence>
                {conceptualFeedback && (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className={`mt-4 p-4 rounded-xl border max-w-2xl text-center ${conceptualFeedback.correct ? 'bg-emerald-50 border-emerald-100 text-emerald-800' : 'bg-rose-50 border-rose-100 text-rose-800'}`}
                  >
                    <div className="flex items-center justify-center gap-2 mb-1">
                      {conceptualFeedback.correct ? <CheckCircle2 size={16} /> : <AlertCircle size={16} />}
                      <span className="text-sm font-black uppercase tracking-widest">{conceptualFeedback.correct ? '¡Correcto!' : 'Revisar'}</span>
                    </div>
                    <p className="text-[11px] font-bold leading-relaxed">{conceptualFeedback.message}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </motion.div>
      )}

      {/* ECPN Mode Form */}
      {activeExercise?.isECPN && (
        <motion.div 
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          className="space-y-6"
        >
          <div className="bg-white border border-slate-200 rounded-2xl p-8 shadow-sm relative overflow-hidden">
             <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/5 rounded-full blur-3xl -mr-16 -mt-16" />
             <h3 className="text-xl font-bold text-slate-800 mb-8 flex items-center gap-2">
               <ScaleIcon className="text-emerald-600" size={24} />
               Resumen de Variaciones del Patrimonio Neto (ECPN)
             </h3>

             <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                {/* PN Variations */}
                <div className="space-y-8">
                   <div className="flex items-center gap-2 border-b border-slate-100 pb-2">
                      <ArrowUpRight className="text-emerald-500" size={16} />
                      <h4 className="text-xs font-black uppercase tracking-widest text-slate-500">Variación en Patrimonio Neto</h4>
                   </div>
                   
                   <div className="space-y-4">
                      <div className="grid grid-cols-3 gap-4 items-center">
                        <label className="text-[10px] font-bold text-slate-400 uppercase">Subvención (+)</label>
                        <input 
                          type="number"
                          value={ecpnAnswers.subvencion}
                          onChange={(e) => setEcpnAnswers({...ecpnAnswers, subvencion: e.target.value})}
                          className="col-span-2 px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg font-mono font-bold outline-none focus:border-emerald-500"
                        />
                      </div>
                      <div className="grid grid-cols-3 gap-4 items-center">
                        <label className="text-[10px] font-bold text-slate-400 uppercase">Dif. Conversión (+)</label>
                        <input 
                          type="number"
                          value={ecpnAnswers.conversion}
                          onChange={(e) => setEcpnAnswers({...ecpnAnswers, conversion: e.target.value})}
                          className="col-span-2 px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg font-mono font-bold outline-none focus:border-emerald-500"
                        />
                      </div>
                      <div className="grid grid-cols-3 gap-4 items-center">
                        <label className="text-[10px] font-bold text-slate-400 uppercase">Transf. PyG (-)</label>
                        <input 
                          type="number"
                          value={ecpnAnswers.transferPyG}
                          onChange={(e) => setEcpnAnswers({...ecpnAnswers, transferPyG: e.target.value})}
                          className="col-span-2 px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg font-mono font-bold outline-none focus:border-rose-500"
                        />
                      </div>
                      <div className="pt-2 border-t border-slate-100">
                        <div className="grid grid-cols-3 gap-4 items-center">
                          <label className="text-[10px] font-black text-emerald-600 uppercase">Total Variación PN</label>
                          <input 
                            type="number"
                            value={ecpnAnswers.totalPN}
                            onChange={(e) => setEcpnAnswers({...ecpnAnswers, totalPN: e.target.value})}
                            className="col-span-2 px-3 py-2 bg-emerald-50 border border-emerald-200 rounded-lg font-mono font-black outline-none"
                          />
                        </div>
                      </div>
                   </div>
                </div>

                {/* Final Results */}
                <div className="space-y-8">
                   <div className="flex items-center gap-2 border-b border-slate-100 pb-2">
                      <Trophy className="text-amber-500" size={16} />
                      <h4 className="text-xs font-black uppercase tracking-widest text-slate-500">Resultado del Ejercicio</h4>
                   </div>

                   <div className="space-y-4">
                      <div className="grid grid-cols-3 gap-4 items-center">
                        <label className="text-[10px] font-bold text-slate-400 uppercase">Resultado en PyG</label>
                        <input 
                          type="number"
                          value={ecpnAnswers.resultPyG}
                          onChange={(e) => setEcpnAnswers({...ecpnAnswers, resultPyG: e.target.value})}
                          className="col-span-2 px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg font-mono font-bold outline-none focus:border-indigo-500"
                        />
                      </div>
                      <div className="pt-2 border-t border-slate-100">
                        <div className="grid grid-cols-3 gap-4 items-center">
                          <label className="text-[10px] font-black text-indigo-600 uppercase">Total Generado</label>
                          <input 
                            type="number"
                            value={ecpnAnswers.totalGenerated}
                            onChange={(e) => setEcpnAnswers({...ecpnAnswers, totalGenerated: e.target.value})}
                            className="col-span-2 px-3 py-2 bg-indigo-50 border border-indigo-200 rounded-lg font-mono font-black outline-none"
                          />
                        </div>
                      </div>
                   </div>
                   
                   <p className="text-[10px] text-slate-400 italic bg-slate-50 p-3 rounded-lg border border-slate-100">
                     * El total generado refleja la variación económica neta. Recuerda que las transferencias a PyG son reclasificaciones y no deben duplicar el impacto ya reconocido en el Patrimonio Neto.
                   </p>
                </div>
             </div>

             <div className="mt-12 flex flex-col items-center gap-4">
                <button 
                  onClick={handleVerifyECPN}
                  className="px-10 py-3 bg-emerald-600 text-white rounded-xl font-black uppercase tracking-widest text-xs hover:bg-emerald-700 hover:scale-105 transition-all shadow-lg shadow-emerald-100"
                >
                  Verificar Variaciones PN
                </button>

                <AnimatePresence>
                  {ecpnFeedback && (
                    <motion.div 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={`p-4 rounded-xl border max-w-2xl text-center ${ecpnFeedback.correct ? 'bg-emerald-50 border-emerald-200 text-emerald-800' : 'bg-rose-50 border-rose-200 text-rose-800'}`}
                    >
                      <div className="flex items-center justify-center gap-2 mb-1">
                        {ecpnFeedback.correct ? <CheckCircle2 size={16} /> : <AlertCircle size={16} />}
                        <span className="text-xs font-black uppercase tracking-widest">{ecpnFeedback.correct ? '¡Éxito!' : 'Revisión Necesaria'}</span>
                      </div>
                      <p className="text-[11px] font-bold leading-relaxed">{ecpnFeedback.message}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
             </div>
          </div>
        </motion.div>
      )}

      {/* History */}
      {!activeExercise?.isConceptual && !activeExercise?.isECPN && (
        <div className="space-y-6">
        <div className="flex items-center justify-between border-b border-slate-200 pb-4">
           <div className="flex items-center gap-4">
             <h3 className="text-lg font-bold text-slate-900">Historial Diario</h3>
             <span className="px-3 py-1 bg-slate-100 rounded-full text-[10px] font-black text-slate-500">{entries.length} ASIENTOS</span>
           </div>
           
           {activeExercise && entries.length > 0 && (
             <div className="flex items-center gap-2">
               <button 
                 onClick={() => setShowVisualizer(true)}
                 className="flex items-center gap-2 px-4 py-2 bg-amber-50 border border-amber-200 text-amber-700 hover:bg-amber-100 font-black text-[10px] uppercase tracking-widest transition-all rounded-lg shadow-sm"
               >
                 <Calculator size={14} />
                 Visualizar Resultados
               </button>
               {!isCurrentlyCompleted && (
                 <button 
                   onClick={() => {
                     if (entries.length > 0) {
                       onComplete && onComplete(activeExerciseId!);
                     }
                   }}
                   disabled={entries.length === 0}
                   className={`flex items-center gap-2 px-4 py-2 font-black text-[10px] uppercase tracking-widest transition-all rounded-lg shadow-lg shadow-emerald-100 ${
                     entries.length > 0 
                       ? 'bg-emerald-600 text-white hover:bg-emerald-700 animate-pulse' 
                       : 'bg-slate-200 text-slate-400 cursor-not-allowed shadow-none'
                   }`}
                 >
                   <Trophy size={14} />
                   Confirmar y Finalizar Práctica
                 </button>
               )}
             </div>
           )}
        </div>

        {/* Live Financial Impact Summary for Journal */}
        {activeExercise && entries.length > 0 && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-5 bg-slate-50 rounded-2xl border border-slate-200 border-dashed"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-indigo-600 flex items-center justify-center text-white shadow-sm">
                  <Calculator size={14} />
                </div>
                <h6 className="text-[9px] font-black text-slate-800 uppercase tracking-widest leading-none">Impacto en Balance y Resultados</h6>
              </div>
              <button 
                onClick={() => setShowVisualizer(true)}
                className="text-[9px] font-black text-indigo-600 uppercase tracking-widest flex items-center gap-1.5 hover:text-indigo-800 transition-colors"
              >
                <Lightbulb size={12} className="text-amber-500" /> Detalle Estratégico
              </button>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-3 bg-white rounded-xl border border-slate-100 shadow-sm flex flex-col justify-between">
                <p className="text-[8px] font-black text-slate-400 uppercase tracking-tight mb-2 italic">Resultado (Ingresos - Gastos)</p>
                <div className="flex items-center justify-between">
                  <span className={`text-xs font-black ${resultValue >= 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
                    {resultValue.toFixed(2)}€
                  </span>
                  {resultValue > 0 ? <ArrowUpRight size={14} className="text-emerald-500" /> : <ArrowDownRight size={14} className="text-rose-500" />}
                </div>
              </div>
              <div className="p-3 bg-white rounded-xl border border-slate-100 shadow-sm flex flex-col justify-between">
                <p className="text-[8px] font-black text-slate-400 uppercase tracking-tight mb-2 italic">Solvencia (Activo/Pasivo)</p>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black text-slate-900">
                    {(totalAssets >= 0.01 && totalLiabilities >= 0.01) 
                      ? (totalAssets / totalLiabilities).toFixed(2) 
                      : (totalAssets >= 0.01 ? 'Máxima' : 'Corriente')}
                  </span>
                  <ScaleIcon size={14} className="text-indigo-400" />
                </div>
              </div>
              <div className="p-3 bg-white rounded-xl border border-slate-100 shadow-sm flex flex-col justify-between">
                <p className="text-[8px] font-black text-slate-400 uppercase tracking-tight mb-2 italic">Estado Patrimonial</p>
                <div className="flex items-center justify-between">
                  <p className={`text-[10px] font-black uppercase ${
                    (totalAssets >= 0.01 && totalLiabilities >= 0.01)
                      ? (totalAssets >= totalLiabilities ? 'text-emerald-500' : 'text-rose-500')
                      : 'text-slate-400'
                  }`}>
                    {(totalAssets >= 0.01 && totalLiabilities >= 0.01)
                      ? (totalAssets >= totalLiabilities ? 'Equilibrado' : 'Revisión Necesaria')
                      : 'En curso'}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        )}
        
        <div className="grid gap-6">
           {entries.length === 0 ? (
             <div className="py-20 flex flex-col items-center justify-center opacity-20 grayscale grayscale-100">
                <FileText size={64} className="mb-4" />
                <p className="font-bold uppercase tracking-widest text-xs">Sin registros históricos</p>
              </div>
            ) : entries.slice().reverse().map((entry) => (
             <motion.div 
               layout
               initial={{ opacity: 0, y: 10 }}
               animate={{ opacity: 1, y: 0 }}
               key={entry.id} 
               className="bg-white border border-slate-200 p-4 rounded-2xl shadow-sm overflow-hidden"
             >
                <div className="flex justify-between items-start mb-3 pb-2 border-b border-slate-50">
                   <div>
                      <div className="flex items-center gap-2 mb-0.5">
                        <span className="text-[8px] font-mono font-bold text-slate-400 uppercase tracking-widest">{entry.date}</span>
                      </div>
                      <h4 className="font-bold text-base text-slate-900 leading-tight">{entry.description}</h4>
                   </div>
                   <div className="flex items-start gap-4">
                      <div className="text-right">
                         <p className="text-[8px] font-bold text-slate-400 uppercase tracking-widest mb-0">Total</p>
                         <p className="text-base font-mono font-bold text-slate-900 leading-none">
                           {entry.lines.reduce((s, l) => s + (parseAccountingNumber(l.debit) || 0), 0).toFixed(2)}€
                         </p>
                      </div>
                      <div className="flex items-center">
                         {deletingId === entry.id ? (
                          <div className="flex items-center gap-2 bg-rose-50 px-2 py-1.5 rounded-lg border border-rose-100">
                             <span className="text-[8px] font-black text-rose-600 uppercase tracking-widest">¿Borrar?</span>
                             <button 
                               onClick={() => {
                                 onDeleteEntry(entry.id);
                                 setDeletingId(null);
                               }}
                               className="text-[8px] font-black text-rose-700 hover:underline uppercase"
                             >
                               SÍ
                             </button>
                             <button 
                               onClick={() => setDeletingId(null)}
                               className="text-[8px] font-bold text-slate-400 hover:text-slate-600 uppercase"
                             >
                               NO
                             </button>
                          </div>
                        ) : (
                          <button 
                            onClick={() => setDeletingId(entry.id)}
                            className="p-1.5 text-slate-300 hover:text-rose-500 hover:bg-rose-50 rounded-lg transition-all"
                            title="Eliminar asiento"
                          >
                            <Trash2 size={16} />
                          </button>
                        )}
                      </div>
                   </div>
                </div>

                <div className="grid grid-cols-12 gap-4">
                   <div className="col-span-6 space-y-1.5">
                       {entry.lines.filter(l => parseAccountingNumber(l.debit) > 0).map((l, i) => (
                         <div key={i} className="flex justify-between items-center bg-indigo-50/30 px-2.5 py-1.5 rounded-lg border border-indigo-100/50">
                            <span className="text-[10px] font-bold text-indigo-900 truncate flex-1 min-w-0 mr-2">({accounts.find(a => a.id === l.accountId)?.code}) {accounts.find(a => a.id === l.accountId)?.name}</span>
                            <span className="font-mono font-bold text-[9px] text-indigo-600 shrink-0">{parseAccountingNumber(l.debit).toFixed(2)}€</span>
                         </div>
                       ))}
                   </div>
                   <div className="col-span-6 space-y-1.5">
                       {entry.lines.filter(l => parseAccountingNumber(l.credit) > 0).map((l, i) => (
                         <div key={i} className="flex justify-between items-center bg-slate-50 px-2.5 py-1.5 rounded-lg border border-slate-100">
                            <span className="text-[10px] font-bold text-slate-600 truncate flex-1 min-w-0 mr-2 text-right">({accounts.find(a => a.id === l.accountId)?.code}) {accounts.find(a => a.id === l.accountId)?.name}</span>
                            <span className="font-mono font-bold text-[9px] text-slate-900 shrink-0 ml-2">{parseAccountingNumber(l.credit).toFixed(2)}€</span>
                         </div>
                       ))}
                   </div>
                </div>
             </motion.div>
           ))}
        </div>
      </div>
     )}

      <AnimatePresence>
        {showVisualizer && (
          <ReviewExerciseVisualizer 
            entries={entries.map(e => ({
              ...e,
              lines: e.lines.map(l => ({
                id: Math.random().toString(36).substr(2, 9),
                accountCode: accounts.find(a => a.id === l.accountId)?.code || '',
                accountName: accounts.find(a => a.id === l.accountId)?.name || '',
                debit: parseAccountingNumber(l.debit) || 0,
                credit: parseAccountingNumber(l.credit) || 0
              }))
            }))} 
            onClose={() => setShowVisualizer(false)} 
            initialBalances={activeExercise?.initialBalances}
            hideBalance={activeExercise?.isECPN}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

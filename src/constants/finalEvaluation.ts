import { Trophy, BookOpen, Calculator, LineChart, ShieldCheck } from 'lucide-react';
import { AccountType } from '../types';

export interface FinalQuestion {
  id: string;
  text: string;
  options: { id: string; text: string }[];
  correctOptionId: string;
  block: string;
  uaRange: string;
}

export interface FinalPractice {
  id: string;
  title: string;
  description: string;
  operationType: string;
  impacts: {
    element: string;
    type: string;
    effect: 'Aumento' | 'Disminución';
  }[];
  expectedEntries: {
    debit: { code: string; amount: number }[];
    credit: { code: string; amount: number }[];
  };
  feedback: string;
}

export const FINAL_QUESTIONS: FinalQuestion[] = [
  {
    id: 'q1',
    text: '¿Qué representa el patrimonio neto?',
    options: [
      { id: 'a', text: 'Activos – Pasivos' },
      { id: 'b', text: 'Activos + Pasivos' },
      { id: 'c', text: 'Ingresos – Gastos' },
      { id: 'd', text: 'Tesorería disponible' }
    ],
    correctOptionId: 'a',
    block: 'Fundamentos',
    uaRange: 'UA1–UA4'
  },
  {
    id: 'q2',
    text: '¿Cuál de estas cuentas es de naturaleza acreedora?',
    options: [
      { id: 'a', text: 'Clientes' },
      { id: 'b', text: 'Bancos' },
      { id: 'c', text: 'Capital social' },
      { id: 'd', text: 'Maquinaria' }
    ],
    correctOptionId: 'c',
    block: 'Fundamentos',
    uaRange: 'UA1–UA4'
  },
  {
    id: 'q3',
    text: 'Una compra de mercaderías a crédito genera:',
    options: [
      { id: 'a', text: 'Aumento de gasto y disminución de activo' },
      { id: 'b', text: 'Aumento de activo y aumento de pasivo' },
      { id: 'c', text: 'Disminución de patrimonio neto' },
      { id: 'd', text: 'Ningún efecto' }
    ],
    correctOptionId: 'b',
    block: 'Operaciones Básicas',
    uaRange: 'UA5–UA9'
  },
  {
    id: 'q4',
    text: 'El IVA soportado:',
    options: [
      { id: 'a', text: 'Es un gasto' },
      { id: 'b', text: 'Es un activo' },
      { id: 'c', text: 'Es un ingreso' },
      { id: 'd', text: 'Es patrimonio neto' }
    ],
    correctOptionId: 'b',
    block: 'Operaciones Básicas',
    uaRange: 'UA5–UA9'
  },
  {
    id: 'q5',
    text: 'La regularización de existencias sirve para:',
    options: [
      { id: 'a', text: 'Ajustar ingresos' },
      { id: 'b', text: 'Calcular amortización' },
      { id: 'c', text: 'Ajustar el consumo real' },
      { id: 'd', text: 'Registrar ventas' }
    ],
    correctOptionId: 'c',
    block: 'Proceso Contable',
    uaRange: 'UA7 + Lógica'
  },
  {
    id: 'q6',
    text: 'Un préstamo recibido:',
    options: [
      { id: 'a', text: 'Aumenta activo y patrimonio neto' },
      { id: 'b', text: 'Aumenta activo y pasivo' },
      { id: 'c', text: 'Disminuye activo' },
      { id: 'd', text: 'No afecta' }
    ],
    correctOptionId: 'b',
    block: 'Financiación',
    uaRange: 'UA11–UA16'
  },
  {
    id: 'q7',
    text: 'La ampliación de capital supone:',
    options: [
      { id: 'a', text: 'Aumento de pasivo' },
      { id: 'b', text: 'Aumento de patrimonio neto' },
      { id: 'c', text: 'Disminución de activo' },
      { id: 'd', text: 'Gasto' }
    ],
    correctOptionId: 'b',
    block: 'Financiación',
    uaRange: 'UA11–UA16'
  },
  {
    id: 'q8',
    text: 'La amortización representa:',
    options: [
      { id: 'a', text: 'Un pago' },
      { id: 'b', text: 'Un ingreso' },
      { id: 'c', text: 'Un gasto sistemático' },
      { id: 'd', text: 'Una deuda' }
    ],
    correctOptionId: 'c',
    block: 'Inmovilizado y Ajustes',
    uaRange: 'UA17–UA19'
  },
  {
    id: 'q9',
    text: 'Si un activo pasa a "mantenido para la venta":',
    options: [
      { id: 'a', text: 'Se amortiza más' },
      { id: 'b', text: 'Se reclasifica' },
      { id: 'c', text: 'Se elimina' },
      { id: 'd', text: 'Se duplica' }
    ],
    correctOptionId: 'b',
    block: 'Inmovilizado y Ajustes',
    uaRange: 'UA17–UA19'
  },
  {
    id: 'q10',
    text: 'El valor razonable al cierre:',
    options: [
      { id: 'a', text: 'No se registra' },
      { id: 'b', text: 'Se ajusta contra resultados' },
      { id: 'c', text: 'Se ignora' },
      { id: 'd', text: 'Solo afecta al pasivo' }
    ],
    correctOptionId: 'b',
    block: 'Finanzas y Créditos',
    uaRange: 'UA20–UA21'
  },
  {
    id: 'q11',
    text: 'La periodificación busca:',
    options: [
      { id: 'a', text: 'Cobrar más' },
      { id: 'b', text: 'Ajustar ingresos y gastos al periodo' },
      { id: 'c', text: 'Reducir impuestos' },
      { id: 'd', text: 'Aumentar activos' }
    ],
    correctOptionId: 'b',
    block: 'Ajustes Finales',
    uaRange: 'UA22–UA24'
  },
  {
    id: 'q12',
    text: 'Las subvenciones de capital:',
    options: [
      { id: 'a', text: 'Van directamente a gasto' },
      { id: 'b', text: 'Van a patrimonio neto' },
      { id: 'c', text: 'Se eliminan' },
      { id: 'd', text: 'Solo afectan a bancos' }
    ],
    correctOptionId: 'b',
    block: 'Ajustes Finales',
    uaRange: 'UA22–UA24'
  }
];

export const FINAL_PRACTICES: FinalPractice[] = [
  {
    id: 'pr1',
    title: 'Adquisición y Financiación',
    description: 'La empresa adquiere maquinaria por 10.000€ (+21% IVA). Paga el 50% por banco y el resto queda pendiente a 18 meses.',
    operationType: 'compra_activo_mixto',
    impacts: [
      { element: 'Maquinaria', type: 'Activo', effect: 'Aumento' },
      { element: 'IVA Soportado', type: 'Activo', effect: 'Aumento' },
      { element: 'Bancos', type: 'Activo', effect: 'Disminución' },
      { element: 'Proveedores Inmovilizado L/P', type: 'Pasivo', effect: 'Aumento' }
    ],
    expectedEntries: {
      debit: [
        { code: '213', amount: 10000 },
        { code: '472', amount: 2100 }
      ],
      credit: [
        { code: '572', amount: 6050 },
        { code: '173', amount: 6050 }
      ]
    },
    feedback: 'Recuerda desglosar la deuda según el plazo y no olvidar el derecho del IVA.'
  },
  {
    id: 'pr2',
    title: 'Ajuste de Valor y Resultado',
    description: 'Al cierre del ejercicio, una inversión financiera valorada inicialmente en 5.000€ (clasificada como mantenida para negociar) tiene un valor razonable de 5.800€.',
    operationType: 'ajuste_valor_razonable',
    impacts: [
      { element: 'Inversiones Financieras', type: 'Activo', effect: 'Aumento' },
      { element: 'Ingresos Valor Razonable', type: 'Ingreso (PN)', effect: 'Aumento' }
    ],
    expectedEntries: {
      debit: [
        { code: '540', amount: 800 }
      ],
      credit: [
        { code: '763', amount: 800 }
      ]
    },
    feedback: 'El ajuste contra resultados solo es para activos de negociación. El aumento de valor es un beneficio realizado o potencial según cartera.'
  }
];

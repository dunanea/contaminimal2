import { AccountType, TheorySection, Exercise } from './types';

export const THEORY_SECTIONS: TheorySection[] = [
  {
    id: '1',
    title: 'Introducción a la Contabilidad',
    category: 'Basics',
    content: 'La contabilidad es el sistema de registro y control de los gastos e ingresos y demás operaciones económicas que realiza una empresa o entidad.'
  },
  {
    id: '2',
    title: 'El Método de la Partida Doble',
    category: 'Double Entry',
    content: 'El sistema de partida doble es el método actual que se aplica a la contabilidad. Consiste en que en cada movimiento contable intervienen, al menos, dos cuentas: una de entrada (Debe) y otra de salida (Haber).'
  },
  {
    id: '3',
    title: 'Balance de Situación',
    category: 'Financial Statements',
    content: 'El balance de situación es un informe financiero contable que refleja la situación económica y financiera de una empresa en un momento determinado.'
  }
];

export const EXERCISES: Exercise[] = [
  {
    id: 'e1',
    title: 'Asiento de Apertura',
    level: 1,
    difficulty: 'Fácil',
    description: 'Registra el inicio de actividad de una empresa con 10,000€ en banco y 5,000€ en mobiliario suministrado por los socios.',
    tasks: ['Identificar cuentas', 'Realizar asiento contable', 'Verificar partida doble']
  },
  {
    id: 'e2',
    title: 'Compra de Mercaderías',
    level: 2,
    difficulty: 'Medio',
    description: 'La empresa compra mercaderías por valor de 2,000€ + IVA (21%). El pago se realiza 50% por transferencia y 50% a crédito.',
    tasks: ['Calcular IVA', 'Registrar compra', 'Registrar pago parcial', 'Registrar deuda con proveedores']
  }
];

export const INITIAL_ACCOUNTS = [
  { id: '572', name: 'Bancos', type: AccountType.ASSET, code: '572' },
  { id: '100', name: 'Capital Social', type: AccountType.EQUITY, code: '100' },
  { id: '217', name: 'Equipos Procesos Información', type: AccountType.ASSET, code: '217' },
  { id: '400', name: 'Proveedores', type: AccountType.LIABILITY, code: '400' },
  { id: '600', name: 'Compras de Mercaderías', type: AccountType.EXPENSE, code: '600' },
  { id: '700', name: 'Ventas de Mercaderías', type: AccountType.REVENUE, code: '700' },
];

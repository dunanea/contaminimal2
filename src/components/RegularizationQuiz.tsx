import React from 'react';
import { Brain } from 'lucide-react';
import BaseQuiz, { QuizQuestion } from './BaseQuiz';

const QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    text: "¿En qué grupo del PGC se encuentran las existencias?",
    options: [
      { id: 'A', text: 'Grupo 2' },
      { id: 'B', text: 'Grupo 3' },
      { id: 'C', text: 'Grupo 6' }
    ],
    correctOption: 'B',
    explanation: 'El Grupo 3 del PGC está dedicado exclusivamente a las Existencias.'
  },
  {
    id: 2,
    text: "¿Cuándo se realiza habitualmente la regularización de existencias?",
    options: [
      { id: 'A', text: 'Mensualmente' },
      { id: 'B', text: 'Al cierre del ejercicio (31 de diciembre)' },
      { id: 'C', text: 'Cada vez que hay una compra' }
    ],
    correctOption: 'B',
    explanation: 'La regularización se realiza al final del periodo contable para ajustar el valor del almacén.'
  },
  {
    id: 3,
    text: "¿Qué cuenta se utiliza para registrar la variación de mercaderías?",
    options: [
      { id: 'A', text: 'Compras de mercaderías' },
      { id: 'B', text: 'Variación de existencias de mercaderías' },
      { id: 'C', text: 'Ventas de mercaderías' }
    ],
    correctOption: 'B',
    explanation: 'La cuenta de Variación de existencias de mercaderías recoge la diferencia entre existencias iniciales y finales. Recuerda que la cuenta (610) puede presentar saldo deudor o acreedor según la variación de existencias.'
  },
  {
    id: 4,
    text: "Para dar de baja las existencias iniciales de mercaderías, el asiento es:",
    options: [
      { id: 'A', text: 'Mercaderías a Variación de existencias' },
      { id: 'B', text: 'Variación de existencias a Mercaderías' },
      { id: 'C', text: 'Compras a Mercaderías' }
    ],
    correctOption: 'B',
    explanation: 'Se carga la cuenta de variación y se abona la cuenta de existencias (activo) para reducir su saldo a cero.'
  },
  {
    id: 5,
    text: "¿Cuál es el método de valoración de salidas más utilizado?",
    options: [
      { id: 'A', text: 'LIFO' },
      { id: 'B', text: 'PMP (Precio Medio Ponderado)' },
      { id: 'C', text: 'Valor de mercado' }
    ],
    correctOption: 'B',
    explanation: 'El PMP es el método recomendado y más extendido para valorar las salidas de almacén.'
  },
  {
    id: 6,
    text: "Si las existencias finales son mayores que las iniciales, hay un:",
    options: [
      { id: 'A', text: 'Ingreso contable' },
      { id: 'B', text: 'Gasto contable' },
      { id: 'C', text: 'Deterioro' }
    ],
    correctOption: 'A',
    explanation: 'Si Finales > Iniciales, la cuenta de variación tendrá saldo acreedor, funcionando como un ingreso (o menor gasto).'
  },
  {
    id: 7,
    text: "¿Qué cuenta se usa para la variación de productos semiterminados?",
    options: [
      { id: 'A', text: 'Variación de materias primas' },
      { id: 'B', text: 'Variación de productos semiterminados' },
      { id: 'C', text: 'Productos semiterminados' }
    ],
    correctOption: 'B',
    explanation: 'Los productos fabricados por la empresa usan cuentas de variación de productos.'
  },
  {
    id: 8,
    text: "¿Qué incluye el coste de producción?",
    options: [
      { id: 'A', text: 'Solo las materias primas' },
      { id: 'B', text: 'Mat. primas + Mano obra + Costes indirectos' },
      { id: 'C', text: 'Solo los gastos de venta' }
    ],
    correctOption: 'B',
    explanation: 'El coste de producción suma todos los costes directos e indirectos necesarios para fabricar el bien.'
  },
  {
    id: 9,
    text: "¿Qué cuenta registra la pérdida por deterioro de existencias?",
    options: [
      { id: 'A', text: 'Pérdidas por deterioro de existencias' },
      { id: 'B', text: 'Deterioro de valor de las mercaderías' },
      { id: 'C', text: 'Reversión del deterioro de existencias' }
    ],
    correctOption: 'A',
    explanation: 'La cuenta de Pérdidas por deterioro de existencias es la cuenta de gasto correspondiente.'
  },
  {
    id: 10,
    text: "Las existencias se valoran inicialmente por su:",
    options: [
      { id: 'A', text: 'Precio de venta' },
      { id: 'B', text: 'Precio de adquisición o coste de producción' },
      { id: 'C', text: 'Valor nominal' }
    ],
    correctOption: 'B',
    explanation: 'Es el principio básico de valoración del PGC para activos de este tipo.'
  },
  {
    id: 11,
    text: "Si al cierre el valor de mercado es menor que el coste de adquisición:",
    options: [
      { id: 'A', text: 'Se ignora' },
      { id: 'B', text: 'Se debe registrar un deterioro de valor' },
      { id: 'C', text: 'Se aumenta el valor del activo' }
    ],
    correctOption: 'B',
    explanation: 'Por el principio de prudencia, si el valor realizable es menor que el coste, debe reconocerse la pérdida reversible mediante un deterioro.'
  },
  {
    id: 12,
    text: "¿Qué representa el inventario extracontable?",
    options: [
      { id: 'A', text: 'El valor de las facturas de venta' },
      { id: 'B', text: 'El recuento físico real de las existencias en almacén' },
      { id: 'C', text: 'Una estimación del banco' }
    ],
    correctOption: 'B',
    explanation: 'Es el recuento físico necesario para contrastar con los datos contables y realizar la regularización final.'
  }
];

export default function RegularizationQuiz({ onTabChange, onFinish }: { onTabChange?: (tab: any) => void, onFinish?: (score: number) => void }) {
  return (
    <BaseQuiz 
      uaNumber={7}
      uaTitle="Regularización de Existencias"
      questions={QUESTIONS}
      icon={Brain}
      onTabChange={onTabChange}
      onFinish={onFinish}
      description="Domina el proceso de cierre y valoración de almacén"
    />
  );
}

import React from 'react';
import BaseQuiz, { QuizQuestion } from './BaseQuiz';
import { Globe } from 'lucide-react';

const QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    text: "La moneda funcional es:",
    options: [
      { id: 'a', text: 'Cualquier moneda' },
      { id: 'b', text: 'La moneda del entorno económico principal' },
      { id: 'c', text: 'La moneda del banco' },
      { id: 'd', text: 'La moneda extranjera' }
    ],
    correctOption: 'b',
    explanation: "La moneda funcional es la moneda del entorno económico principal en el que opera la empresa, en la cual se deben presentar las cuentas anuales.",
    category: "Moneda"
  },
  {
    id: 2,
    text: "En España, la moneda funcional es generalmente:",
    options: [
      { id: 'a', text: 'Dólar' },
      { id: 'b', text: 'Libra' },
      { id: 'c', text: 'Euro' },
      { id: 'd', text: 'Yen' }
    ],
    correctOption: 'c',
    explanation: "Para las empresas que operan principalmente en España, la moneda funcional es el Euro.",
    category: "Moneda"
  },
  {
    id: 3,
    text: "Una operación en moneda extranjera es aquella que:",
    options: [
      { id: 'a', text: 'No tiene valor asignado' },
      { id: 'b', text: 'Se realiza en la moneda funcional' },
      { id: 'c', text: 'Se realiza en una moneda distinta a la funcional' },
      { id: 'd', text: 'Es puramente bancaria' }
    ],
    correctOption: 'c',
    explanation: "Cualquier transacción denominada en una moneda distinta al euro (en el caso de España) se considera operación en moneda extranjera.",
    category: "Conceptos"
  },
  {
    id: 4,
    text: "Se consideran partidas monetarias:",
    options: [
      { id: 'a', text: 'Los inmovilizados' },
      { id: 'b', text: 'Las existencias' },
      { id: 'c', text: 'El efectivo y los derechos/obligaciones de cobro o pago' },
      { id: 'd', text: 'Los terrenos' }
    ],
    correctOption: 'c',
    explanation: "Las partidas monetarias son el dinero en efectivo, así como activos y pasivos que se van a recibir o pagar en una cantidad determinada de unidades monetarias.",
    category: "Partidas"
  },
  {
    id: 5,
    text: "La valoración inicial de una operación en moneda extranjera se realiza aplicando:",
    options: [
      { id: 'a', text: 'El tipo de cambio futuro previsto' },
      { id: 'b', text: 'El tipo de cambio del cierre del ejercicio' },
      { id: 'c', text: 'El tipo de cambio de la fecha de la operación' },
      { id: 'd', text: 'No se realiza conversión' }
    ],
    correctOption: 'c',
    explanation: "Toda transacción en moneda extranjera se convertirá a la moneda funcional aplicando el tipo de cambio de contado en la fecha de la operación.",
    category: "Valoración"
  },
  {
    id: 6,
    text: "Las diferencias de cambio negativas (pérdidas) se registran en la cuenta:",
    options: [
      { id: 'a', text: '(700)' },
      { id: 'b', text: '(668)' },
      { id: 'c', text: '(572)' },
      { id: 'd', text: '(100)' }
    ],
    correctOption: 'b',
    explanation: "La cuenta 668 recoge las diferencias negativas producidas por la modificación del tipo de cambio en partidas monetarias.",
    category: "Diferencias"
  },
  {
    id: 7,
    text: "Al cierre del ejercicio, las partidas monetarias se valoran al:",
    options: [
      { id: 'a', text: 'Valor inicial de registro' },
      { id: 'b', text: 'Tipo de cambio histórico' },
      { id: 'c', text: 'Tipo de cambio vigente al cierre' },
      { id: 'd', text: 'Valor razonable medio' }
    ],
    correctOption: 'c',
    explanation: "Las partidas monetarias deben actualizarse al tipo de cambio de cierre, reconociendo la diferencia de cambio en resultados.",
    category: "Valoración"
  },
  {
    id: 8,
    text: "Las partidas no monetarias valoradas a coste histórico:",
    options: [
      { id: 'a', text: 'Se actualizan siempre al tipo de cierre' },
      { id: 'b', text: 'Se valoran al tipo de cambio de la fecha de la operación' },
      { id: 'c', text: 'Se eliminan del balance si cambia el cambio' },
      { id: 'd', text: 'Se convierten mensualmente' }
    ],
    correctOption: 'b',
    explanation: "Las partidas no monetarias (como maquinaria o mercaderías) mantienen el tipo de cambio histórico y no se actualizan por variaciones de moneda al cierre.",
    category: "Valoración"
  },
  {
    id: 9,
    text: "La periodificación contable se fundamenta principalmente en el principio de:",
    options: [
      { id: 'a', text: 'Prudencia' },
      { id: 'b', text: 'Empresa en funcionamiento' },
      { id: 'c', text: 'Devengo' },
      { id: 'd', text: 'Uniformidad' }
    ],
    correctOption: 'c',
    explanation: "El principio de devengo establece que los efectos de las transacciones se registrarán cuando ocurran, imputando al ejercicio los gastos e ingresos que le afecten, independientemente del cobro o pago.",
    category: "Periodificación"
  },
  {
    id: 10,
    text: "Un gasto anticipado representa:",
    options: [
      { id: 'a', text: 'Un gasto de un ejercicio futuro pagado en el actual' },
      { id: 'b', text: 'Un gasto pendiente de pago al final del año' },
      { id: 'c', text: 'Un ingreso por cobrar' },
      { id: 'd', text: 'Una deuda a corto plazo' }
    ],
    correctOption: 'a',
    explanation: "Son gastos contabilizados en el ejercicio que se cierra pero que corresponden realmente al ejercicio o ejercicios siguientes.",
    category: "Periodificación"
  },
  {
    id: 11,
    text: "La cuenta (480) 'Gastos anticipados' se utiliza para registrar:",
    options: [
      { id: 'a', text: 'Ingresos cobrados por adelantado' },
      { id: 'b', text: 'Gastos pagados que corresponden al futuro' },
      { id: 'c', text: 'Facturas de clientes pendientes' },
      { id: 'd', text: 'Intereses del banco' }
    ],
    correctOption: 'b',
    explanation: "La cuenta 480 recoge la periodificación de gastos para asegurar que el resultado del ejercicio sea correcto según el devengo.",
    category: "Cuentas"
  },
  {
    id: 12,
    text: "Un ingreso anticipado (cuenta 485) debe figurar en el balance como:",
    options: [
      { id: 'a', text: 'Activo' },
      { id: 'b', text: 'Pasivo' },
      { id: 'c', text: 'Gasto' },
      { id: 'd', text: 'Inmovilizado' }
    ],
    correctOption: 'b',
    explanation: "Los ingresos anticipados son obligaciones de prestar un servicio en el futuro tras haber cobrado, por lo que son Pasivo.",
    category: "Presentación"
  }
];

interface UA22QuizProps {
  onTabChange?: (tab: any) => void;
  onFinish?: (score: number) => void;
}

export default function UA22Quiz({ onTabChange, onFinish }: UA22QuizProps) {
  return (
    <BaseQuiz
      uaNumber={22}
      uaTitle="UA22: Moneda extranjera y Periodificación"
      description="Verifica tu dominio sobre el riesgo de cambio, la valoración de partidas monetarias y no monetarias, y los ajustes de periodificación siguiendo el principio de devengo."
      questions={QUESTIONS}
      icon={Globe}
      onTabChange={onTabChange}
      onFinish={onFinish}
    />
  );
}

import React from 'react';
import BaseQuiz, { QuizQuestion } from './BaseQuiz';
import { PieChart } from 'lucide-react';

const QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    text: "¿En qué cuenta se recoge el resultado del ejercicio?",
    options: [
      { id: 'a', text: '(120) Remanente' },
      { id: 'b', text: '(121) Resultados negativos' },
      { id: 'c', text: '(129) Resultado del ejercicio' },
      { id: 'd', text: '(100) Capital social' }
    ],
    correctOption: 'c',
    explanation: "La cuenta 129 recoge el saldo final tras saldar todas las cuentas de ingresos y gastos al cierre del ejercicio.",
    category: "Cuentas"
  },
  {
    id: 2,
    text: "Si los ingresos son mayores que los gastos, el resultado será:",
    options: [
      { id: 'a', text: 'Negativo' },
      { id: 'b', text: 'Nulo' },
      { id: 'c', text: 'Positivo' },
      { id: 'd', text: 'Irrelevante' }
    ],
    correctOption: 'c',
    explanation: "Un excedente de ingresos sobre gastos genera un beneficio o resultado positivo.",
    category: "Conceptos"
  },
  {
    id: 3,
    text: "Un resultado negativo implica:",
    options: [
      { id: 'a', text: 'Beneficio' },
      { id: 'b', text: 'Pérdidas' },
      { id: 'c', text: 'Reservas' },
      { id: 'd', text: 'Dividendos' }
    ],
    correctOption: 'b',
    explanation: "Contablemente, un resultado negativo se denomina pérdida y se registra con saldo deudor en la cuenta 129.",
    category: "Conceptos"
  },
  {
    id: 4,
    text: "Si hay pérdidas al cierre, ¿a qué cuenta se suele traspasar el saldo en el siguiente ejercicio?",
    options: [
      { id: 'a', text: '(100) Capital social' },
      { id: 'b', text: '(121) Resultados negativos de ejercicios anteriores' },
      { id: 'c', text: '(113) Reservas voluntarias' },
      { id: 'd', text: '(572) Bancos' }
    ],
    correctOption: 'b',
    explanation: "Las pérdidas de un año se reflejan en la cuenta 121 para ser compensadas con beneficios futuros.",
    category: "Contabilidad"
  },
  {
    id: 5,
    text: "¿Quién aprueba la propuesta de distribución del resultado?",
    options: [
      { id: 'a', text: 'El banco' },
      { id: 'b', text: 'El administrador' },
      { id: 'c', text: 'La Junta General' },
      { id: 'd', text: 'Hacienda' }
    ],
    correctOption: 'c',
    explanation: "Es competencia exclusiva de los socios reunidos en Junta General decidir qué hacer con el beneficio obtenido.",
    category: "Legal"
  },
  {
    id: 6,
    text: "¿Cuál es el plazo máximo habitual para aprobar las cuentas anuales tras el cierre?",
    options: [
      { id: 'a', text: '3 meses' },
      { id: 'b', text: '6 meses' },
      { id: 'c', text: '9 meses' },
      { id: 'd', text: '12 meses' }
    ],
    correctOption: 'b',
    explanation: "La legislación establece un plazo de 6 meses desde el cierre del ejercicio para celebrar la junta ordinaria.",
    category: "Legal"
  },
  {
    id: 7,
    text: "¿Cuál de estas es una opción de aplicación del beneficio (autofinanciación)?",
    options: [
      { id: 'a', text: 'Amortización' },
      { id: 'b', text: 'Reservas' },
      { id: 'c', text: 'Provisiones' },
      { id: 'd', text: 'Ajustes contables' }
    ],
    correctOption: 'b',
    explanation: "Dotar reservas significa retener el beneficio en la empresa para aumentar sus fondos propios.",
    category: "Financiación"
  },
  {
    id: 8,
    text: "¿Qué representan los dividendos?",
    options: [
      { id: 'a', text: 'Un gasto deducible' },
      { id: 'b', text: 'Una deuda bancaria' },
      { id: 'c', text: 'La remuneración a los socios por su capital' },
      { id: 'd', text: 'Una provisión de pasivo' }
    ],
    correctOption: 'c',
    explanation: "Los dividendos son la parte del beneficio que se reparte entre los propietarios de la empresa.",
    category: "Conceptos"
  },
  {
    id: 9,
    text: "¿En qué porcentaje debe dotarse obligatoriamente la reserva legal?",
    options: [
      { id: 'a', text: 'Con el 5% del beneficio' },
      { id: 'b', text: 'Con el 10% del beneficio' },
      { id: 'c', text: 'Con el 20% del beneficio' },
      { id: 'd', text: 'Solo si hay pérdidas' }
    ],
    correctOption: 'b',
    explanation: "La Ley de Sociedades de Capital exige destinar un 10% del beneficio a reserva legal hasta alcanzar el límite fijado.",
    category: "Normativa"
  },
  {
    id: 10,
    text: "¿Qué importe debe alcanzar la reserva legal como mínimo respecto al capital social?",
    options: [
      { id: 'a', text: '10% del capital social' },
      { id: 'b', text: '15% del capital social' },
      { id: 'c', text: '20% del capital social' },
      { id: 'd', text: '25% del capital social' }
    ],
    correctOption: 'c',
    explanation: "La obligación de dotar la reserva legal cesa cuando esta alcanza el 20% de la cifra de capital social.",
    category: "Normativa"
  },
  {
    id: 11,
    text: "¿Bajo qué circunstancia NO se pueden repartir dividendos?",
    options: [
      { id: 'a', text: 'Si hay beneficios' },
      { id: 'b', text: 'Si el Patrimonio Neto es (o fuera a ser) inferior al Capital Social' },
      { id: 'c', text: 'Si hay reservas voluntarias' },
      { id: 'd', text: 'Si la empresa tiene mucha liquidez' }
    ],
    correctOption: 'b',
    explanation: "La ley protege el capital social impidiendo repartos que dejen el patrimonio por debajo de esa cifra de garantía.",
    category: "Normativa"
  },
  {
    id: 12,
    text: "Los beneficios imputados directamente al patrimonio neto:",
    options: [
      { id: 'a', text: 'Se reparten libremente' },
      { id: 'b', text: 'Se convierten siempre en dividendos' },
      { id: 'c', text: 'No pueden distribuirse' },
      { id: 'd', text: 'Son obligatorios todos los años' }
    ],
    correctOption: 'c',
    explanation: "Ciertos ajustes o ingresos imputados al patrimonio no forman parte del resultado distribuible hasta que se realicen.",
    category: "Normativa"
  }
];

interface UA12QuizProps {
  onTabChange?: (tab: any) => void;
  onFinish?: (score: number) => void;
}

export default function UA12Quiz({ onTabChange, onFinish }: UA12QuizProps) {
  return (
    <BaseQuiz
      uaNumber={12}
      uaTitle="UA12: Distribución de Beneficios"
      description="Pon a prueba tus conocimientos sobre el reparto del resultado, reservas y dividendos."
      questions={QUESTIONS}
      icon={PieChart}
      onTabChange={onTabChange}
      onFinish={onFinish}
    />
  );
}

import React from 'react';
import BaseQuiz, { QuizQuestion } from './BaseQuiz';
import { TrendingUp } from 'lucide-react';

const QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    text: "¿Qué es una inversión financiera?",
    options: [
      { id: 'a', text: 'Un gasto' },
      { id: 'b', text: 'Un activo para obtener rentabilidad' },
      { id: 'c', text: 'Una deuda' },
      { id: 'd', text: 'Un ingreso' }
    ],
    correctOption: 'b',
    explanation: "Una inversión financiera es un activo que la empresa adquiere para obtener rendimientos (intereses, dividendos) o revalorización.",
    category: "Conceptos"
  },
  {
    id: 2,
    text: "Las inversiones financieras se realizan primordialmente para:",
    options: [
      { id: 'a', text: 'Reducir gastos' },
      { id: 'b', text: 'Incrementar beneficios' },
      { id: 'c', text: 'Pagar impuestos' },
      { id: 'd', text: 'Comprar inmovilizado' }
    ],
    correctOption: 'b',
    explanation: "El objetivo de la inversión es generar una rentabilidad que contribuya al beneficio de la empresa.",
    category: "Finalidad"
  },
  {
    id: 3,
    text: "Una inversión a corto plazo es aquella que:",
    options: [
      { id: 'a', text: 'Dura más de 5 años' },
      { id: 'b', text: 'No tiene vencimiento' },
      { id: 'c', text: 'Se mantiene menos de un año' },
      { id: 'd', text: 'Es siempre rentable' }
    ],
    correctOption: 'c',
    explanation: "Las inversiones financieras temporales o a corto plazo son las que tienen un vencimiento o intención de venta inferior a 12 meses.",
    category: "Clasificación"
  },
  {
    id: 4,
    text: "La renta fija se caracteriza por:",
    options: [
      { id: 'a', text: 'No tener rentabilidad' },
      { id: 'b', text: 'Tener rentabilidad variable' },
      { id: 'c', text: 'Tener rentabilidad previsible' },
      { id: 'd', text: 'No generar ingresos' }
    ],
    correctOption: 'c',
    explanation: "En la renta fija, la rentabilidad es conocida o previsible (intereses), representando una deuda del emisor.",
    category: "Tipos"
  },
  {
    id: 5,
    text: "Un ejemplo de renta variable es:",
    options: [
      { id: 'a', text: 'Bonos' },
      { id: 'b', text: 'Letras del Tesoro' },
      { id: 'c', text: 'Acciones' },
      { id: 'd', text: 'Depósitos' }
    ],
    correctOption: 'c',
    explanation: "Las acciones son activos de renta variable cuya rentabilidad depende de la marcha de la empresa y del mercado.",
    category: "Tipos"
  },
  {
    id: 6,
    text: "Los activos financieros se reconocen contablemente cuando:",
    options: [
      { id: 'a', text: 'Se pagan impuestos' },
      { id: 'b', text: 'Se recibe dinero' },
      { id: 'c', text: 'La empresa forma parte del contrato' },
      { id: 'd', text: 'Se venden' }
    ],
    correctOption: 'c',
    explanation: "Un activo financiero se reconoce en el balance cuando la empresa se convierte en parte obligada del contrato.",
    category: "Reconocimiento"
  },
  {
    id: 7,
    text: "Los activos mantenidos para negociar se valoran posteriormente a:",
    options: [
      { id: 'a', text: 'Siempre al coste' },
      { id: 'b', text: 'Valor razonable con cambios en resultados' },
      { id: 'c', text: 'Solo al final' },
      { id: 'd', text: 'Nunca se valoran' }
    ],
    correctOption: 'b',
    explanation: "Estos activos se valoran a valor razonable, imputando los cambios de valor a la cuenta de pérdidas y ganancias.",
    category: "Valoración"
  },
  {
    id: 8,
    text: "La cuenta (540) se utiliza para registrar:",
    options: [
      { id: 'a', text: 'Inmovilizado' },
      { id: 'b', text: 'Inversiones financieras a corto plazo' },
      { id: 'c', text: 'Clientes' },
      { id: 'd', text: 'Proveedores' }
    ],
    correctOption: 'b',
    explanation: "La cuenta 540 recoge inversiones financieras a corto plazo en instrumentos de patrimonio.",
    category: "Contabilidad"
  },
  {
    id: 9,
    text: "Los activos financieros valorados a coste:",
    options: [
      { id: 'a', text: 'Se valoran siempre a mercado' },
      { id: 'b', text: 'Se valoran al coste menos el deterioro acumulado' },
      { id: 'c', text: 'No se registran' },
      { id: 'd', text: 'Son ingresos' }
    ],
    correctOption: 'b',
    explanation: "Se valoran por su coste inicial menos los deterioros que se hayan producido por la pérdida de valor.",
    category: "Valoración"
  },
  {
    id: 10,
    text: "El deterioro de una inversión a largo plazo se registra en la cuenta:",
    options: [
      { id: 'a', text: '(572)' },
      { id: 'b', text: '(296)' },
      { id: 'c', text: '(100)' },
      { id: 'd', text: '(700)' }
    ],
    correctOption: 'b',
    explanation: "La cuenta 296 recoge el deterioro de valor de participaciones en instrumentos de patrimonio a largo plazo.",
    category: "Contabilidad"
  },
  {
    id: 11,
    text: "Los valores de deuda se clasifican normalmente como:",
    options: [
      { id: 'a', text: 'Activos a coste' },
      { id: 'b', text: 'Activos a coste amortizado' },
      { id: 'c', text: 'Gastos' },
      { id: 'd', text: 'Ingresos' }
    ],
    correctOption: 'b',
    explanation: "Normalmente los créditos y valores de deuda se clasifican como activos financieros a coste amortizado.",
    category: "Clasificación"
  },
  {
    id: 12,
    text: "La principal diferencia entre la renta fija y la renta variable es:",
    options: [
      { id: 'a', text: 'El plazo' },
      { id: 'b', text: 'El banco' },
      { id: 'c', text: 'La seguridad y previsibilidad de la rentabilidad' },
      { id: 'd', text: 'El número de acciones' }
    ],
    correctOption: 'c',
    explanation: "En renta fija la rentabilidad es conocida, mientras que en renta variable depende del mercado y no está garantizada.",
    category: "Conceptos"
  }
];

interface UA20QuizProps {
  onTabChange?: (tab: any) => void;
  onFinish?: (score: number) => void;
}

export default function UA20Quiz({ onTabChange, onFinish }: UA20QuizProps) {
  return (
    <BaseQuiz
      uaNumber={20}
      uaTitle="UA20: Inversiones Financieras"
      description="Verifica tus conocimientos sobre renta fija y variable, categorías contables (coste amortizado, negociar, coste) y su valoración inicial y posterior."
      questions={QUESTIONS}
      icon={TrendingUp}
      onTabChange={onTabChange}
      onFinish={onFinish}
    />
  );
}

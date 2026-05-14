import React from 'react';
import BaseQuiz, { QuizQuestion } from './BaseQuiz';
import { ArrowRightLeft } from 'lucide-react';

const QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    text: "Un activo no corriente mantenido para la venta es:",
    options: [
      { id: 'a', text: 'Un activo destinado a la producción' },
      { id: 'b', text: 'Un activo que se va a vender en el corto plazo' },
      { id: 'c', text: 'Un gasto' },
      { id: 'd', text: 'Un pasivo' }
    ],
    correctOption: 'b',
    explanation: "Son activos no corrientes cuyo valor contable se recuperará fundamentalmente a través de su venta, en lugar de por su uso continuado.",
    category: "Concepto"
  },
  {
    id: 2,
    text: "Estos activos se clasifican en el balance como:",
    options: [
      { id: 'a', text: 'Activo no corriente' },
      { id: 'b', text: 'Pasivo' },
      { id: 'c', text: 'Patrimonio neto' },
      { id: 'd', text: 'Activo corriente' }
    ],
    correctOption: 'd',
    explanation: "Al reclasificarse como mantenidos para la venta, pasan a formar parte del Activo Corriente ya que se espera su realización en menos de un año.",
    category: "Clasificación"
  },
  {
    id: 3,
    text: "La intención principal con estos activos es:",
    options: [
      { id: 'a', text: 'Usarlos indefinidamente' },
      { id: 'b', text: 'Venderlos' },
      { id: 'c', text: 'Alquilarlos' },
      { id: 'd', text: 'Amortizarlos' }
    ],
    correctOption: 'b',
    explanation: "La empresa decide dejar de usar el activo en su actividad habitual para ponerlo a la venta.",
    category: "Finalidad"
  },
  {
    id: 4,
    text: "Para clasificar un activo como mantenido para la venta:",
    options: [
      { id: 'a', text: 'Debe estar amortizado totalmente' },
      { id: 'b', text: 'Debe estar disponible para su venta inmediata' },
      { id: 'c', text: 'Debe generar ingresos' },
      { id: 'd', text: 'Debe ser intangible' }
    ],
    correctOption: 'b',
    explanation: "El activo debe estar disponible en sus condiciones actuales para su venta inmediata, sujeto exclusivamente a los términos usuales y habituales para su venta.",
    category: "Requisitos"
  },
  {
    id: 5,
    text: "La venta del activo debe ser:",
    options: [
      { id: 'a', text: 'Opcional' },
      { id: 'b', text: 'Poco probable' },
      { id: 'c', text: 'Altamente probable' },
      { id: 'd', text: 'Indefinida' }
    ],
    correctOption: 'c',
    explanation: "La venta debe ser altamente probable, existiendo un plan activo para encontrar comprador.",
    category: "Requisitos"
  },
  {
    id: 6,
    text: "El plazo estimado de venta es:",
    options: [
      { id: 'a', text: '5 años' },
      { id: 'b', text: '3 años' },
      { id: 'c', text: '1 año' },
      { id: 'd', text: 'Indefinido' }
    ],
    correctOption: 'c',
    explanation: "Se debe completar la venta dentro del año siguiente a la fecha de su clasificación como tal.",
    category: "Plazo"
  },
  {
    id: 7,
    text: "Desde que el activo se clasifica como mantenido para la venta:",
    options: [
      { id: 'a', text: 'Se sigue amortizando' },
      { id: 'b', text: 'No se amortiza' },
      { id: 'c', text: 'Se amortiza más rápido' },
      { id: 'd', text: 'Se elimina' }
    ],
    correctOption: 'b',
    explanation: "Los activos mantenidos para la venta no se amortizarán, aunque se deberán reconocer los deterioros de valor que procedan.",
    category: "Amortización"
  },
  {
    id: 8,
    text: "La valoración se realiza por:",
    options: [
      { id: 'a', text: 'El valor más alto' },
      { id: 'b', text: 'El valor de compra' },
      { id: 'c', text: 'El menor entre valor contable y valor razonable menos costes de venta' },
      { id: 'd', text: 'El valor fiscal' }
    ],
    correctOption: 'c',
    explanation: "La empresa valorará estos activos por el menor de su valor contable o su valor razonable menos los costes de venta.",
    category: "Valoración"
  },
  {
    id: 9,
    text: "Si el valor razonable es inferior al contable:",
    options: [
      { id: 'a', text: 'No se hace nada' },
      { id: 'b', text: 'Se registra una pérdida' },
      { id: 'c', text: 'Se registra un ingreso' },
      { id: 'd', text: 'Se elimina el activo' }
    ],
    correctOption: 'b',
    explanation: "Cuando el activo se valora por su valor razonable menos costes de venta (por ser menor que el contable), la diferencia se reconoce como pérdida por deterioro.",
    category: "Valoración"
  },
  {
    id: 10,
    text: "Si el activo deja de cumplir los requisitos:",
    options: [
      { id: 'a', text: 'Se elimina' },
      { id: 'b', text: 'Se mantiene igual' },
      { id: 'c', text: 'Se reclasifica como inmovilizado' },
      { id: 'd', text: 'Se convierte en gasto' }
    ],
    correctOption: 'c',
    explanation: "Si el activo deja de estar mantenido para la venta, debe reclasificarse de nuevo en la categoría que le corresponda del activo no corriente.",
    category: "Reclasificación"
  },
  {
    id: 11,
    text: "Estos activos se presentan en el balance:",
    options: [
      { id: 'a', text: 'Mezclados con inmovilizado' },
      { id: 'b', text: 'Como pasivo' },
      { id: 'c', text: 'Como grupo separado' },
      { id: 'd', text: 'Como ingresos' }
    ],
    correctOption: 'c',
    explanation: "Deben figurar en el activo corriente bajo el epígrafe de activos no corrientes mantenidos para la venta de forma separada al resto de activos.",
    category: "Presentación"
  },
  {
    id: 12,
    text: "La diferencia al vender el activo se registra en:",
    options: [
      { id: 'a', text: 'Patrimonio neto' },
      { id: 'b', text: 'Tesorería' },
      { id: 'c', text: 'Pérdidas y Ganancias' },
      { id: 'd', text: 'Inmovilizado' }
    ],
    correctOption: 'c',
    explanation: "El beneficio o pérdida obtenido en la enajenación del activo se imputará a la cuenta de pérdidas y ganancias del ejercicio.",
    category: "Resultado"
  }
];

interface UA19QuizProps {
  onTabChange?: (tab: any) => void;
  onFinish?: (score: number) => void;
}

export default function UA19Quiz({ onTabChange, onFinish }: UA19QuizProps) {
  return (
    <BaseQuiz
      uaNumber={19}
      uaTitle="UA19: Activos No Corrientes Mantenidos para la Venta"
      description="Pon a prueba tus conocimientos sobre la reclasificación, valoración y tratamiento contable de los activos destinados a ser vendidos."
      questions={QUESTIONS}
      icon={ArrowRightLeft}
      onTabChange={onTabChange}
      onFinish={onFinish}
    />
  );
}

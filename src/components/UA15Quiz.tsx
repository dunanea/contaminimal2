import React from 'react';
import BaseQuiz, { QuizQuestion } from './BaseQuiz';
import { Landmark } from 'lucide-react';

const QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    text: "Un préstamo es:",
    options: [
      { id: 'a', text: 'Un ingreso extraordinario' },
      { id: 'b', text: 'Una operación en la que el banco entrega dinero que debe devolverse' },
      { id: 'c', text: 'Una subvención' },
      { id: 'd', text: 'Un gasto' }
    ],
    correctOption: 'b',
    explanation: "Un préstamo es una operación por la que una entidad financiera entrega una cantidad de dinero que el prestatario debe devolver con intereses.",
    category: "Conceptos"
  },
  {
    id: 2,
    text: "La amortización de un préstamo consiste en:",
    options: [
      { id: 'a', text: 'El pago de impuestos' },
      { id: 'b', text: 'La devolución del capital únicamente' },
      { id: 'c', text: 'La devolución del capital más intereses' },
      { id: 'd', text: 'El cobro de intereses' }
    ],
    correctOption: 'c',
    explanation: "La amortización es el proceso de devolución del capital prestado junto con los intereses devengados.",
    category: "Conceptos"
  },
  {
    id: 3,
    text: "En un préstamo, el dinero se recibe:",
    options: [
      { id: 'a', text: 'Poco a poco' },
      { id: 'b', text: 'Solo si se necesita' },
      { id: 'c', text: 'De una sola vez' },
      { id: 'd', text: 'En función de las ventas' }
    ],
    correctOption: 'c',
    explanation: "A diferencia de la póliza de crédito, en un préstamo el importe total se entrega al inicio de la operación.",
    category: "Características"
  },
  {
    id: 4,
    text: "Un préstamo a corto plazo es aquel que:",
    options: [
      { id: 'a', text: 'Se devuelve en más de 5 años' },
      { id: 'b', text: 'Se devuelve en menos de un año' },
      { id: 'c', text: 'No tiene vencimiento' },
      { id: 'd', text: 'Es siempre sin intereses' }
    ],
    correctOption: 'b',
    explanation: "Contablemente, el corto plazo se refiere a periodos iguales o inferiores a un año.",
    category: "Plazos"
  },
  {
    id: 5,
    text: "El tipo de interés puede ser:",
    options: [
      { id: 'a', text: 'Solo fijo' },
      { id: 'b', text: 'Solo variable' },
      { id: 'c', text: 'Fijo, variable o mixto' },
      { id: 'd', text: 'Solo anual' }
    ],
    correctOption: 'c',
    explanation: "Los préstamos pueden tener intereses que no cambian (fijo), que fluctúan según un índice (variable) o una combinación de ambos (mixto).",
    category: "Intereses"
  },
  {
    id: 6,
    text: "El “scoring” es:",
    options: [
      { id: 'a', text: 'El cálculo de intereses' },
      { id: 'b', text: 'El análisis de viabilidad del préstamo' },
      { id: 'c', text: 'El pago de comisiones' },
      { id: 'd', text: 'El registro contable' }
    ],
    correctOption: 'b',
    explanation: "El scoring es un sistema de evaluación automática que utilizan los bancos para medir el riesgo de impago del cliente.",
    category: "Trámites"
  },
  {
    id: 7,
    text: "En un préstamo, los intereses se calculan sobre:",
    options: [
      { id: 'a', text: 'El total inicial siempre' },
      { id: 'b', text: 'El capital pendiente de amortizar' },
      { id: 'c', text: 'Las reservas' },
      { id: 'd', text: 'Los ingresos' }
    ],
    correctOption: 'b',
    explanation: "A medida que se devuelve capital, los intereses se calculan sobre la deuda que queda (capital vivo).",
    category: "Intereses"
  },
  {
    id: 8,
    text: "Una comisión de apertura se paga:",
    options: [
      { id: 'a', text: 'Al final del préstamo' },
      { id: 'b', text: 'Durante toda la vida del préstamo' },
      { id: 'c', text: 'Al inicio de la operación' },
      { id: 'd', text: 'Nunca' }
    ],
    correctOption: 'c',
    explanation: "La comisión de apertura es un gasto que se liquida en el momento en que se formaliza y entrega el préstamo.",
    category: "Comisiones"
  },
  {
    id: 9,
    text: "En una póliza de crédito:",
    options: [
      { id: 'a', text: 'Se recibe todo el dinero al inicio' },
      { id: 'b', text: 'Se pagan intereses por todo el importe' },
      { id: 'c', text: 'Se paga interés solo por lo utilizado' },
      { id: 'd', text: 'No hay intereses' }
    ],
    correctOption: 'c',
    explanation: "La gran ventaja de la póliza es su flexibilidad: solo se pagan intereses por el dinero que realmente se ha dispuesto del límite concedido.",
    category: "Pólizas"
  },
  {
    id: 10,
    text: "La cuenta (520) se utiliza para:",
    options: [
      { id: 'a', text: 'Ingresos' },
      { id: 'b', text: 'Deudas a corto plazo con entidades de crédito' },
      { id: 'c', text: 'Reservas' },
      { id: 'd', text: 'Gastos' }
    ],
    correctOption: 'b',
    explanation: "La cuenta 520 recoge las deudas con bancos cuyo vencimiento es igual o inferior a un año.",
    category: "Contabilidad"
  },
  {
    id: 11,
    text: "La principal diferencia entre préstamo y póliza es:",
    options: [
      { id: 'a', text: 'El banco' },
      { id: 'b', text: 'El tipo de moneda' },
      { id: 'c', text: 'La forma de disponer del dinero' },
      { id: 'd', text: 'El número de socios' }
    ],
    correctOption: 'c',
    explanation: "En el préstamo recibes todo de golpe, mientras que en la póliza dispones del dinero según lo necesites hasta un límite.",
    category: "Diferencias"
  },
  {
    id: 12,
    text: "En una póliza de crédito, el cliente puede:",
    options: [
      { id: 'a', text: 'Usar solo una parte del crédito' },
      { id: 'b', text: 'Usar todo obligatoriamente' },
      { id: 'c', text: 'No devolver el dinero' },
      { id: 'd', text: 'Evitar intereses' }
    ],
    correctOption: 'a',
    explanation: "El cliente puede disponer de cualquier importe que necesite, siempre que no sobrepase el límite acordado con el banco.",
    category: "Pólizas"
  }
];

interface UA15QuizProps {
  onTabChange?: (tab: any) => void;
  onFinish?: (score: number) => void;
}

export default function UA15Quiz({ onTabChange, onFinish }: UA15QuizProps) {
  return (
    <BaseQuiz
      uaNumber={15}
      uaTitle="UA15: Pasivo exigible: Préstamos y Pólizas"
      description="Pon a prueba tus conocimientos sobre la financiación ajena, tipos de préstamos y el funcionamiento de las pólizas de crédito."
      questions={QUESTIONS}
      icon={Landmark}
      onTabChange={onTabChange}
      onFinish={onFinish}
    />
  );
}

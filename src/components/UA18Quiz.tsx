import React from 'react';
import BaseQuiz, { QuizQuestion } from './BaseQuiz';
import { Gift } from 'lucide-react';

const QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    text: "Las subvenciones son:",
    options: [
      { id: 'a', text: 'Préstamos bancarios' },
      { id: 'b', text: 'Ayudas económicas de las Administraciones Públicas' },
      { id: 'c', text: 'Ingresos por ventas' },
      { id: 'd', text: 'Gastos financieros' }
    ],
    correctOption: 'b',
    explanation: "Las subvenciones son ayudas económicas a fondo perdido concedidas por entes públicos para fomentar determinadas actividades.",
    category: "Conceptos"
  },
  {
    id: 2,
    text: "Las subvenciones se clasifican según:",
    options: [
      { id: 'a', text: 'Solo su importe' },
      { id: 'b', text: 'Solo su duración' },
      { id: 'c', text: 'Su naturaleza y su finalidad' },
      { id: 'd', text: 'El número de socios' }
    ],
    correctOption: 'c',
    explanation: "Se clasifican por naturaleza (reintegrables o no) y por finalidad (de capital o de explotación).",
    category: "Clasificación"
  },
  {
    id: 3,
    text: "Una subvención reintegrable es aquella que:",
    options: [
      { id: 'a', text: 'No se devuelve nunca' },
      { id: 'b', text: 'Siempre es ingreso' },
      { id: 'c', text: 'Puede o debe devolverse' },
      { id: 'd', text: 'No tiene condiciones' }
    ],
    correctOption: 'c',
    explanation: "Las subvenciones reintegrables tienen carácter de deuda hasta que se cumplen las condiciones para ser consideradas no reintegrables.",
    category: "Conceptos"
  },
  {
    id: 4,
    text: "Las subvenciones no reintegrables se reconocen cuando:",
    options: [
      { id: 'a', text: 'Se solicitan' },
      { id: 'b', text: 'Se firma cualquier documento' },
      { id: 'c', text: 'Se cumplen condiciones y no hay dudas de cobro' },
      { id: 'd', text: 'Se pagan impuestos' }
    ],
    correctOption: 'c',
    explanation: "Su reconocimiento requiere que exista un acuerdo de concesión, se hayan cumplido las condiciones y no existan dudas razonables sobre su cobro.",
    category: "Reconocimiento"
  },
  {
    id: 5,
    text: "Las subvenciones de capital se destinan a:",
    options: [
      { id: 'a', text: 'Gastos corrientes' },
      { id: 'b', text: 'Activo no corriente' },
      { id: 'c', text: 'Pago de deudas' },
      { id: 'd', text: 'Nóminas' }
    ],
    correctOption: 'b',
    explanation: "Las subvenciones de capital están destinadas a financiar activos no corrientes (inmovilizado).",
    category: "Finalidad"
  },
  {
    id: 6,
    text: "Las subvenciones de explotación se registran en:",
    options: [
      { id: 'a', text: '(130)' },
      { id: 'b', text: '(740)' },
      { id: 'c', text: '(100)' },
      { id: 'd', text: '(572)' }
    ],
    correctOption: 'b',
    explanation: "Las subvenciones a la explotación se registran en la cuenta de ingresos (740).",
    category: "Contabilidad"
  },
  {
    id: 7,
    text: "Una subvención de capital se imputa a resultados:",
    options: [
      { id: 'a', text: 'Toda de golpe' },
      { id: 'b', text: 'Nunca' },
      { id: 'c', text: 'Según se amortiza el bien' },
      { id: 'd', text: 'Solo al final' }
    ],
    correctOption: 'c',
    explanation: "La subvención de capital debe imputarse a resultados en la misma proporción en que se amorticen los bienes financiados por ella.",
    category: "Imputación"
  },
  {
    id: 8,
    text: "La cuenta (130) corresponde a:",
    options: [
      { id: 'a', text: 'Subvenciones de explotación' },
      { id: 'b', text: 'Subvenciones de capital' },
      { id: 'c', text: 'Ingresos financieros' },
      { id: 'd', text: 'Gastos' }
    ],
    correctOption: 'b',
    explanation: "La cuenta 130 forma parte del patrimonio neto y recoge las subvenciones oficiales de capital no reintegrables.",
    category: "Contabilidad"
  },
  {
    id: 9,
    text: "Una subvención reintegrable se contabiliza como:",
    options: [
      { id: 'a', text: 'Ingreso' },
      { id: 'b', text: 'Activo' },
      { id: 'c', text: 'Patrimonio neto' },
      { id: 'd', text: 'Pasivo' }
    ],
    correctOption: 'd',
    explanation: "Mientras sea reintegrable, la subvención supone una obligación o deuda con el ente concedente, por lo que es un pasivo.",
    category: "Contabilidad"
  },
  {
    id: 10,
    text: "La cuenta (4708) representa:",
    options: [
      { id: 'a', text: 'Un gasto' },
      { id: 'b', text: 'Un ingreso' },
      { id: 'c', text: 'Un derecho de cobro' },
      { id: 'd', text: 'Una deuda' }
    ],
    correctOption: 'c',
    explanation: "La cuenta 4708 (Hacienda Pública, deudora por subvenciones concedidas) representa el derecho de la empresa a cobrar la ayuda.",
    category: "Contabilidad"
  },
  {
    id: 11,
    text: "Una subvención de explotación tiene como finalidad:",
    options: [
      { id: 'a', text: 'Comprar maquinaria' },
      { id: 'b', text: 'Financiar gastos de la actividad' },
      { id: 'c', text: 'Aumentar capital' },
      { id: 'd', text: 'Reducir deudas' }
    ],
    correctOption: 'b',
    explanation: "Las subvenciones de explotación se conceden normalmente para asegurar una rentabilidad mínima o compensar déficit de explotación.",
    category: "Finalidad"
  },
  {
    id: 12,
    text: "Si una subvención debe devolverse:",
    options: [
      { id: 'a', text: 'Se mantiene como ingreso' },
      { id: 'b', text: 'No se registra' },
      { id: 'c', text: 'Se registra como deuda' },
      { id: 'd', text: 'Se elimina' }
    ],
    correctOption: 'c',
    explanation: "La obligación de devolver una subvención implica el reconocimiento de un pasivo financiero hasta que se produzca el reembolso.",
    category: "Contabilidad"
  }
];

interface UA18QuizProps {
  onTabChange?: (tab: any) => void;
  onFinish?: (score: number) => void;
}

export default function UA18Quiz({ onTabChange, onFinish }: UA18QuizProps) {
  return (
    <BaseQuiz
      uaNumber={18}
      uaTitle="UA18: Subvenciones, Donaciones y Legados"
      description="Verifica tus conocimientos sobre la clasificación de subvenciones, su tratamiento contable como pasivo o patrimonio neto, y su imputación a resultados."
      questions={QUESTIONS}
      icon={Gift}
      onTabChange={onTabChange}
      onFinish={onFinish}
    />
  );
}

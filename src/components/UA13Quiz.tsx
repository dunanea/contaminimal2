import React from 'react';
import BaseQuiz, { QuizQuestion } from './BaseQuiz';
import { Coins } from 'lucide-react';

const QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    text: "¿Qué son las fuentes de financiación?",
    options: [
      { id: 'a', text: 'Los gastos de la empresa' },
      { id: 'b', text: 'Las formas de obtener recursos económicos' },
      { id: 'c', text: 'Los ingresos del ejercicio' },
      { id: 'd', text: 'Las deudas fiscales' }
    ],
    correctOption: 'b',
    explanation: "Son las vías que utiliza la empresa para obtener los medios financieros necesarios para su actividad.",
    category: "Conceptos"
  },
  {
    id: 2,
    text: "La financiación propia se caracteriza por:",
    options: [
      { id: 'a', text: 'Tener intereses elevados' },
      { id: 'b', text: 'No tener que devolverse (no exigible)' },
      { id: 'c', text: 'Ser siempre a corto plazo' },
      { id: 'd', text: 'Proceder obligatoriamente de bancos' }
    ],
    correctOption: 'b',
    explanation: "El capital y las reservas son recursos propios que permanecen en la empresa y no hay obligación de devolverlos a terceros.",
    category: "Conceptos"
  },
  {
    id: 3,
    text: "¿Cuál de los siguientes es un ejemplo de financiación propia?",
    options: [
      { id: 'a', text: 'Préstamo bancario' },
      { id: 'b', text: 'Crédito de proveedores' },
      { id: 'c', text: 'Capital social' },
      { id: 'd', text: 'Hipoteca' }
    ],
    correctOption: 'c',
    explanation: "El capital social representa las aportaciones de los socios, siendo el componente principal de la financiación propia externa.",
    category: "Clasificación"
  },
  {
    id: 4,
    text: "La autofinanciación procede fundamentalmente de:",
    options: [
      { id: 'a', text: 'Préstamos bancarios' },
      { id: 'b', text: 'Créditos comerciales' },
      { id: 'c', text: 'Beneficios retenidos en la empresa' },
      { id: 'd', text: 'Subvenciones estatales' }
    ],
    correctOption: 'c',
    explanation: "Es la financiación que genera la propia empresa a través de su actividad (reservas).",
    category: "Autofinanciación"
  },
  {
    id: 5,
    text: "La financiación ajena incluye principalmente:",
    options: [
      { id: 'a', text: 'Reservas' },
      { id: 'b', text: 'Capital social' },
      { id: 'c', text: 'Préstamos, créditos y deudas con proveedores' },
      { id: 'd', text: 'Amortizaciones' }
    ],
    correctOption: 'c',
    explanation: "Son recursos obtenidos de terceros que deben ser devueltos en el plazo acordado.",
    category: "Clasificación"
  },
  {
    id: 6,
    text: "El crédito concedido por los proveedores por el aplazamiento de pagos es:",
    options: [
      { id: 'a', text: 'Financiación negociada' },
      { id: 'b', text: 'Financiación espontánea' },
      { id: 'c', text: 'Financiación propia' },
      { id: 'd', text: 'Subvención' }
    ],
    correctOption: 'b',
    explanation: "Surge naturalmente del giro comercial sin necesidad de una negociación bancaria formal.",
    category: "Financiación Ajena"
  },
  {
    id: 7,
    text: "La autofinanciación por mantenimiento incluye:",
    options: [
      { id: 'a', text: 'Reservas voluntarias' },
      { id: 'b', text: 'Reparto de dividendos' },
      { id: 'c', text: 'Amortizaciones y provisiones' },
      { id: 'd', text: 'Subvenciones' }
    ],
    correctOption: 'c',
    explanation: "Su objetivo es mantener la capacidad productiva de la empresa reponiendo el valor del inmovilizado.",
    category: "Autofinanciación"
  },
  {
    id: 8,
    text: "La autofinanciación por enriquecimiento se materializa en:",
    options: [
      { id: 'a', text: 'Provisiones de gastos' },
      { id: 'b', text: 'Creación de Reservas' },
      { id: 'c', text: 'Gastos financieros' },
      { id: 'd', text: 'Deudas a largo plazo' }
    ],
    correctOption: 'b',
    explanation: "Aumenta el patrimonio de la empresa al retener beneficios que no se distribuyen.",
    category: "Autofinanciación"
  },
  {
    id: 9,
    text: "¿Cuál es una característica fundamental del crédito de proveedores?",
    options: [
      { id: 'a', text: 'Tiene un tipo de interés explícito bancario' },
      { id: 'b', text: 'Requiere escritura ante notario siempre' },
      { id: 'c', text: 'Tiene un coste implícito (pérdida de descuento pronto pago)' },
      { id: 'd', text: 'Es obligatoriamente a más de 5 años' }
    ],
    correctOption: 'c',
    explanation: "Aunque parezca gratis, el coste real suele ser el descuento que dejas de recibir por no pagar al contado.",
    category: "Financiación Ajena"
  },
  {
    id: 10,
    text: "Las subvenciones de capital se caracterizan habitualmente por:",
    options: [
      { id: 'a', text: 'Tener intereses variables' },
      { id: 'b', text: 'No ser reembolsables si se cumplen las condiciones' },
      { id: 'c', text: 'Ser siempre exigibles por el banco' },
      { id: 'd', text: 'Ser deudas a corto plazo' }
    ],
    correctOption: 'b',
    explanation: "Son fondos entregados por organismos públicos para inversiones que no deben devolverse si se justifica la inversión.",
    category: "Subvenciones"
  },
  {
    id: 11,
    text: "Un préstamo bancario a plazo suele tener una duración:",
    options: [
      { id: 'a', text: 'Menos de 30 días' },
      { id: 'b', text: 'Entre 1 y 10 años (Largo plazo)' },
      { id: 'c', text: 'Indefinida sin vencimiento' },
      { id: 'd', text: 'Solo un mes natural' }
    ],
    correctOption: 'b',
    explanation: "Los préstamos para inversiones suelen amortizarse en varios años, considerándose financiación ajena a largo plazo.",
    category: "Financiación Bancaria"
  },
  {
    id: 12,
    text: "¿Cuál es la relación entre financiación propia y autofinanciación?",
    options: [
      { id: 'a', text: 'Son conceptos totalmente opuestos' },
      { id: 'b', text: 'La autofinanciación es deuda externa' },
      { id: 'c', text: 'La financiación propia incluye el capital y la autofinanciación' },
      { id: 'd', text: 'La autofinanciación no es patrimonio neto' }
    ],
    correctOption: 'c',
    explanation: "La financiación propia es el género, y la autofinanciación (reservas) es una de sus especies junto a las aportaciones de socios.",
    category: "Estructura"
  }
];

interface UA13QuizProps {
  onTabChange?: (tab: any) => void;
  onFinish?: (score: number) => void;
}

export default function UA13Quiz({ onTabChange, onFinish }: UA13QuizProps) {
  return (
    <BaseQuiz
      uaNumber={13}
      uaTitle="UA13: Fuentes de Financiación"
      description="Demuestra cuánto sabes sobre cómo se financian las empresas: fondos propios, ajenos y autofinanciación."
      questions={QUESTIONS}
      icon={Coins}
      onTabChange={onTabChange}
      onFinish={onFinish}
    />
  );
}

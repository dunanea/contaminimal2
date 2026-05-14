import React from 'react';
import BaseQuiz, { QuizQuestion } from './BaseQuiz';
import { Calculator } from 'lucide-react';

const QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    text: "El leasing es:",
    options: [
      { id: 'a', text: 'Una compra directa del bien' },
      { id: 'b', text: 'Un arrendamiento financiero con opción de compra' },
      { id: 'c', text: 'Un préstamo bancario' },
      { id: 'd', text: 'Una subvención' }
    ],
    correctOption: 'b',
    explanation: "El leasing es un contrato de arrendamiento financiero que permite usar un bien a cambio de cuotas, con una opción de compra al final.",
    category: "Conceptos"
  },
  {
    id: 2,
    text: "En un contrato de leasing, el arrendatario:",
    options: [
      { id: 'a', text: 'Es el banco' },
      { id: 'b', text: 'Es quien financia el bien' },
      { id: 'c', text: 'Es quien utiliza el bien' },
      { id: 'd', text: 'Es el proveedor' }
    ],
    correctOption: 'c',
    explanation: "El arrendatario es la empresa o persona que utiliza el bien objeto del contrato.",
    category: "Partes"
  },
  {
    id: 3,
    text: "La opción de compra se ejerce mediante:",
    options: [
      { id: 'a', text: 'El pago de intereses' },
      { id: 'b', text: 'El pago del valor residual' },
      { id: 'c', text: 'El pago del IVA' },
      { id: 'd', text: 'La cancelación del contrato' }
    ],
    correctOption: 'b',
    explanation: "Al finalizar las cuotas, el arrendatario puede adquirir la propiedad del bien pagando el valor residual pactado.",
    category: "Opciones"
  },
  {
    id: 4,
    text: "La duración mínima del leasing para bienes muebles es:",
    options: [
      { id: 'a', text: '1 año' },
      { id: 'b', text: '2 años' },
      { id: 'c', text: '5 años' },
      { id: 'd', text: '10 años' }
    ],
    correctOption: 'b',
    explanation: "Legalmente, el leasing de bienes muebles (maquinaria, vehículos) debe tener una duración mínima de 2 años.",
    category: "Plazos"
  },
  {
    id: 5,
    text: "En el leasing financiero (neto), los gastos de mantenimiento son:",
    options: [
      { id: 'a', text: 'Del proveedor' },
      { id: 'b', text: 'Del banco' },
      { id: 'c', text: 'Del arrendador' },
      { id: 'd', text: 'Del arrendatario' }
    ],
    correctOption: 'd',
    explanation: "En el leasing financiero puro, todos los gastos derivados del uso y mantenimiento del bien corren a cargo del arrendatario.",
    category: "Mantenimiento"
  },
  {
    id: 6,
    text: "Una ventaja del leasing es:",
    options: [
      { id: 'a', text: 'No pagar cuotas' },
      { id: 'b', text: 'No registrar el bien' },
      { id: 'c', text: 'Financiar el 100% de la inversión' },
      { id: 'd', text: 'No pagar impuestos' }
    ],
    correctOption: 'c',
    explanation: "El leasing permite financiar el total del valor del bien, sin necesidad de realizar un desembolso inicial importante.",
    category: "Ventajas"
  },
  {
    id: 7,
    text: "Las cuotas de leasing incluyen:",
    options: [
      { id: 'a', text: 'Solo intereses' },
      { id: 'b', text: 'Solo capital' },
      { id: 'c', text: 'Capital e intereses' },
      { id: 'd', text: 'Solo IVA' }
    ],
    correctOption: 'c',
    explanation: "Cada cuota periódica se compone de una parte destinada a recuperar el coste del bien y otra que corresponde a los intereses financieros.",
    category: "Cuotas"
  },
  {
    id: 8,
    text: "Contablemente, el leasing implica:",
    options: [
      { id: 'a', text: 'Solo un gasto' },
      { id: 'b', text: 'Solo un ingreso' },
      { id: 'c', text: 'Registrar un activo y una deuda' },
      { id: 'd', text: 'No registrar nada' }
    ],
    correctOption: 'c',
    explanation: "Al firmar el contrato, se debe dar de alta el bien en el inmovilizado y reconocer la deuda financiera correspondiente en el pasivo.",
    category: "Contabilidad"
  },
  {
    id: 9,
    text: "La cuenta (174) se utiliza para:",
    options: [
      { id: 'a', text: 'Ingresos' },
      { id: 'b', text: 'IVA' },
      { id: 'c', text: 'Acreedores a largo plazo por leasing' },
      { id: 'd', text: 'Gastos' }
    ],
    correctOption: 'c',
    explanation: "La cuenta 174 recoge las deudas por arrendamiento financiero cuyo vencimiento es superior a un año.",
    category: "Contabilidad"
  },
  {
    id: 10,
    text: "Al finalizar el leasing, una opción es:",
    options: [
      { id: 'a', text: 'No hacer nada' },
      { id: 'b', text: 'Aumentar el capital' },
      { id: 'c', text: 'Comprar el bien' },
      { id: 'd', text: 'Eliminar el contrato sin efectos' }
    ],
    correctOption: 'c',
    explanation: "El arrendatario tiene el derecho (pero no la obligación) de adquirir el bien por el valor residual estipulado.",
    category: "Opciones"
  },
  {
    id: 11,
    text: "El leasing se caracteriza por:",
    options: [
      { id: 'a', text: 'Ser cancelable en cualquier momento' },
      { id: 'b', text: 'No tener duración mínima' },
      { id: 'c', text: 'Ser generalmente irrevocable' },
      { id: 'd', text: 'No tener intereses' }
    ],
    correctOption: 'c',
    explanation: "A diferencia de otros arrendamientos, el leasing suele ser un compromiso firme por el plazo completo pactado.",
    category: "Características"
  },
  {
    id: 12,
    text: "Fiscalmente, en el leasing:",
    options: [
      { id: 'a', text: 'No hay gastos deducibles' },
      { id: 'b', text: 'Solo se deduce el IVA' },
      { id: 'c', text: 'Los intereses son gasto deducible' },
      { id: 'd', text: 'Todo es ingreso' }
    ],
    correctOption: 'c',
    explanation: "Tanto los intereses de la operación como la amortización del bien son gastos que reducen la base imponible del Impuesto de Sociedades.",
    category: "Fiscalidad"
  }
];

interface UA16QuizProps {
  onTabChange?: (tab: any) => void;
  onFinish?: (score: number) => void;
}

export default function UA16Quiz({ onTabChange, onFinish }: UA16QuizProps) {
  return (
    <BaseQuiz
      uaNumber={16}
      uaTitle="UA16: Leasing (Arrendamiento financiero)"
      description="Pon a prueba tus conocimientos sobre el contrato de leasing, su funcionamiento, ventajas fiscales y registro contable."
      questions={QUESTIONS}
      icon={Calculator}
      onTabChange={onTabChange}
      onFinish={onFinish}
    />
  );
}

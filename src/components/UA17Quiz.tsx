import React from 'react';
import BaseQuiz, { QuizQuestion } from './BaseQuiz';
import { Layers } from 'lucide-react';

const QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    text: "El inmovilizado se clasifica en:",
    options: [
      { id: 'a', text: 'Activo corriente' },
      { id: 'b', text: 'Patrimonio neto' },
      { id: 'c', text: 'Activo no corriente' },
      { id: 'd', text: 'Pasivo' }
    ],
    correctOption: 'c',
    explanation: "El inmovilizado forma parte del activo no corriente (grupo 2) porque está destinado a servir a la empresa de forma duradera (más de un año).",
    category: "Clasificación"
  },
  {
    id: 2,
    text: "El inmovilizado material está formado por:",
    options: [
      { id: 'a', text: 'Bienes intangibles' },
      { id: 'b', text: 'Bienes tangibles' },
      { id: 'c', text: 'Deudas' },
      { id: 'd', text: 'Ingresos' }
    ],
    correctOption: 'b',
    explanation: "El inmovilizado material comprende bienes tangibles (que se pueden tocar) muebles o inmuebles.",
    category: "Conceptos"
  },
  {
    id: 3,
    text: "Un ejemplo de inmovilizado material es:",
    options: [
      { id: 'a', text: 'Clientes' },
      { id: 'b', text: 'Mercaderías' },
      { id: 'c', text: 'Maquinaria' },
      { id: 'd', text: 'Ventas' }
    ],
    correctOption: 'c',
    explanation: "La maquinaria es un bien tangible duradero utilizado en la producción, por lo que es inmovilizado material.",
    category: "Cuentas"
  },
  {
    id: 4,
    text: "El inmovilizado se caracteriza por:",
    options: [
      { id: 'a', text: 'Destinarse a la venta' },
      { id: 'b', text: 'Permanecer más de un año en la empresa' },
      { id: 'c', text: 'Ser un gasto' },
      { id: 'd', text: 'No tener valor' }
    ],
    correctOption: 'b',
    explanation: "La característica principal del inmovilizado es su permanencia o carácter de inversión a largo plazo en la empresa.",
    category: "Características"
  },
  {
    id: 5,
    text: "El precio de adquisición incluye:",
    options: [
      { id: 'a', text: 'Solo el precio del proveedor' },
      { id: 'b', text: 'Solo impuestos' },
      { id: 'c', text: 'Precio + gastos necesarios hasta su uso' },
      { id: 'd', text: 'Solo transporte' }
    ],
    correctOption: 'c',
    explanation: "El precio de adquisición incluye el importe facturado por el vendedor más todos los gastos adicionales hasta su puesta en condiciones de funcionamiento.",
    category: "Valoración"
  },
  {
    id: 6,
    text: "El inmovilizado intangible es:",
    options: [
      { id: 'a', text: 'Un bien físico' },
      { id: 'b', text: 'Un activo sin forma física' },
      { id: 'c', text: 'Una deuda' },
      { id: 'd', text: 'Un gasto' }
    ],
    correctOption: 'b',
    explanation: "Los activos intangibles son aquellos que no tienen apariencia física pero representan un derecho o potencial de beneficio económico.",
    category: "Conceptos"
  },
  {
    id: 7,
    text: "La amortización es:",
    options: [
      { id: 'a', text: 'Un ingreso' },
      { id: 'b', text: 'Una pérdida de valor del inmovilizado' },
      { id: 'c', text: 'Un impuesto' },
      { id: 'd', text: 'Una deuda' }
    ],
    correctOption: 'b',
    explanation: "La amortización refleja contablemente la depreciación irreversible que sufren los elementos del inmovilizado por el uso, el paso del tiempo o la obsolescencia.",
    category: "Conceptos"
  },
  {
    id: 8,
    text: "La cuenta (681) corresponde a:",
    options: [
      { id: 'a', text: 'Ingresos' },
      { id: 'b', text: 'Amortización del inmovilizado material' },
      { id: 'c', text: 'Proveedores' },
      { id: 'd', text: 'Clientes' }
    ],
    correctOption: 'b',
    explanation: "La cuenta 681 (Amortización del Inmovilizado Material) es una cuenta de gasto que recoge la dotación anual.",
    category: "Contabilidad"
  },
  {
    id: 9,
    text: "El valor contable de un inmovilizado es:",
    options: [
      { id: 'a', text: 'Precio de compra' },
      { id: 'b', text: 'Precio de venta' },
      { id: 'c', text: 'Coste – amortización acumulada' },
      { id: 'd', text: 'Solo amortización' }
    ],
    correctOption: 'c',
    explanation: "El valor contable o neto es el valor por el que figura el activo en libros, restando su amortización acumulada y deterioros.",
    category: "Valoración"
  },
  {
    id: 10,
    text: "Las inversiones inmobiliarias son:",
    options: [
      { id: 'a', text: 'Bienes destinados a la venta' },
      { id: 'b', text: 'Bienes para uso interno' },
      { id: 'c', text: 'Inmuebles para obtener rentas o plusvalías' },
      { id: 'd', text: 'Gastos' }
    ],
    correctOption: 'c',
    explanation: "Se consideran inversiones inmobiliarias aquellos terrenos o construcciones que la empresa mantiene para obtener alquileres o plusvalías en lugar de usarlos en su actividad.",
    category: "Cuentas"
  },
  {
    id: 11,
    text: "Un programa informático se considera:",
    options: [
      { id: 'a', text: 'Inmovilizado material' },
      { id: 'b', text: 'Existencias' },
      { id: 'c', text: 'Inmovilizado intangible' },
      { id: 'd', text: 'Gasto inmediato' }
    ],
    correctOption: 'c',
    explanation: "Las aplicaciones informáticas (software) no tienen soporte físico, por lo que se clasifican como inmovilizado intangible.",
    category: "Clasificación"
  },
  {
    id: 12,
    text: "La baja de un inmovilizado se produce cuando:",
    options: [
      { id: 'a', text: 'Se compra' },
      { id: 'b', text: 'Se amortiza' },
      { id: 'c', text: 'Se vende o deja de generar beneficios' },
      { id: 'd', text: 'Se usa' }
    ],
    correctOption: 'c',
    explanation: "El inmovilizado se da de baja cuando se enajena (vende) o se retira de la actividad por no esperar obtener beneficios económicos de él.",
    category: "Baja"
  }
];

interface UA17QuizProps {
  onTabChange?: (tab: any) => void;
  onFinish?: (score: number) => void;
}

export default function UA17Quiz({ onTabChange, onFinish }: UA17QuizProps) {
  return (
    <BaseQuiz
      uaNumber={17}
      uaTitle="UA17: El Inmovilizado"
      description="Pon a prueba tus conocimientos sobre el activo no corriente, valoración inicial, amortización y baja de elementos del inmovilizado."
      questions={QUESTIONS}
      icon={Layers}
      onTabChange={onTabChange}
      onFinish={onFinish}
    />
  );
}

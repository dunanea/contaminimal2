import React from 'react';
import { ShieldCheck } from 'lucide-react';
import BaseQuiz, { QuizQuestion } from './BaseQuiz';

const QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    text: "El IVA es un impuesto:",
    options: [
      { id: 'A', text: 'Directo' },
      { id: 'B', text: 'Indirecto' },
      { id: 'C', text: 'Progresivo' },
      { id: 'D', text: 'Especial' }
    ],
    correctOption: 'B',
    explanation: 'El IVA es un impuesto indirecto que recae sobre el consumo.'
  },
  {
    id: 2,
    text: "¿En qué cuenta se registra el IVA soportado?",
    options: [
      { id: 'A', text: 'IVA repercutido' },
      { id: 'B', text: 'HP deudora por IVA' },
      { id: 'C', text: 'IVA soportado' },
      { id: 'D', text: 'HP acreedora por IVA' }
    ],
    correctOption: 'C',
    explanation: 'La cuenta de IVA soportado se utiliza para registrar el impuesto pagado en las compras.'
  },
  {
    id: 3,
    text: "El IVA repercutido representa:",
    options: [
      { id: 'A', text: 'IVA que paga la empresa' },
      { id: 'B', text: 'IVA que cobra la empresa' },
      { id: 'C', text: 'Un gasto' },
      { id: 'D', text: 'Un ingreso' }
    ],
    correctOption: 'B',
    explanation: 'Es el IVA que la empresa cobra a sus clientes en las ventas.'
  },
  {
    id: 4,
    text: "Si el IVA soportado es mayor que el repercutido:",
    options: [
      { id: 'A', text: 'Se paga a Hacienda' },
      { id: 'B', text: 'No ocurre nada' },
      { id: 'C', text: 'Hacienda debe dinero a la empresa' },
      { id: 'D', text: 'Es un gasto' }
    ],
    correctOption: 'C',
    explanation: 'Cuando soportamos más IVA del que repercutimos, tenemos un derecho de cobro o compensación.'
  },
  {
    id: 5,
    text: "El IGIC se aplica en:",
    options: [
      { id: 'A', text: 'Toda España' },
      { id: 'B', text: 'Solo Europa' },
      { id: 'C', text: 'Canarias' },
      { id: 'D', text: 'Madrid' }
    ],
    correctOption: 'C',
    explanation: 'El Impuesto General Indirecto Canario es específico de las Islas Canarias.'
  },
  {
    id: 6,
    text: "El tipo general de IGIC es:",
    options: [
      { id: 'A', text: '21%' },
      { id: 'B', text: '10%' },
      { id: 'C', text: '7%' },
      { id: 'D', text: '4%' }
    ],
    correctOption: 'C',
    explanation: 'Actualmente, el tipo impositivo general del IGIC es el 7%.'
  },
  {
    id: 7,
    text: "El IVA repercutido es:",
    options: [
      { id: 'A', text: 'Activo' },
      { id: 'B', text: 'Pasivo' },
      { id: 'C', text: 'Gasto' },
      { id: 'D', text: 'Patrimonio neto' }
    ],
    correctOption: 'B',
    explanation: 'Es una obligación de pago hacia Hacienda, por lo que es una cuenta de pasivo.'
  },
  {
    id: 8,
    text: "La base imponible es:",
    options: [
      { id: 'A', text: 'Precio con impuestos' },
      { id: 'B', text: 'Precio sin impuestos' },
      { id: 'C', text: 'Beneficio' },
      { id: 'D', text: 'Total factura' }
    ],
    correctOption: 'B',
    explanation: 'Es el importe sobre el cual se aplica el porcentaje del impuesto.'
  },
  {
    id: 9,
    text: "La cuenta de Hacienda Pública, acreedora por IVA se usa cuando:",
    options: [
      { id: 'A', text: 'Hacienda debe dinero' },
      { id: 'B', text: 'La empresa debe dinero' },
      { id: 'C', text: 'No hay IVA' },
      { id: 'D', text: 'Hay pérdidas' }
    ],
    correctOption: 'B',
    explanation: 'Se utiliza cuando la liquidación sale a ingresar (IVA repercutido > IVA soportado).'
  },
  {
    id: 10,
    text: "El IVA grava:",
    options: [
      { id: 'A', text: 'La renta' },
      { id: 'B', text: 'El patrimonio' },
      { id: 'C', text: 'El consumo' },
      { id: 'D', text: 'El ahorro' }
    ],
    correctOption: 'C',
    explanation: 'El IVA es un impuesto sobre el consumo de bienes y servicios.'
  },
  {
    id: 11,
    text: "En una exportación a un país fuera de la UE, el IVA es:",
    options: [
      { id: 'A', text: 'Exento' },
      { id: 'B', text: '21% siempre' },
      { id: 'C', text: '10%' },
      { id: 'D', text: '4%' }
    ],
    correctOption: 'A',
    explanation: 'Las exportaciones están exentas de IVA para evitar la doble imposición internacional.'
  },
  {
    id: 12,
    text: "El modelo principal para la liquidación trimestral del IVA es el:",
    options: [
      { id: 'A', text: 'Modelo 100' },
      { id: 'B', text: 'Modelo 303' },
      { id: 'C', text: 'Modelo 390' },
      { id: 'D', text: 'Modelo 111' }
    ],
    correctOption: 'B',
    explanation: 'El modelo 303 es el documento oficial para declarar el IVA repercutido y deducir el soportado periódicamente.'
  }
];

export default function VATQuiz({ onTabChange, onFinish }: { onTabChange?: (tab: any) => void, onFinish?: (score: number) => void }) {
  return (
    <BaseQuiz 
      uaNumber={8}
      uaTitle="Fiscalidad e Impuestos Indirectos"
      questions={QUESTIONS}
      icon={ShieldCheck}
      onTabChange={onTabChange}
      onFinish={onFinish}
      description="Domina el funcionamiento del IVA, IGIC y su registro contable"
    />
  );
}

import React from 'react';
import { CreditCard } from 'lucide-react';
import BaseQuiz, { QuizQuestion } from './BaseQuiz';

const QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    text: "Un crédito es:",
    options: [
      { id: 'A', text: 'Una deuda' },
      { id: 'B', text: 'Un gasto' },
      { id: 'C', text: 'Un derecho de cobro' },
      { id: 'D', text: 'Un ingreso' }
    ],
    correctOption: 'C',
    explanation: 'Un crédito representa un derecho de la empresa a recibir dinero de un tercero en el futuro.'
  },
  {
    id: 2,
    text: "La cuenta de Clientes se usa cuando:",
    options: [
      { id: 'A', text: 'Hay un préstamo' },
      { id: 'B', text: 'Venta fuera de actividad' },
      { id: 'C', text: 'Venta habitual' },
      { id: 'D', text: 'Hay pérdidas' }
    ],
    correctOption: 'C',
    explanation: 'La cuenta de Clientes se utiliza específicamente para las ventas relacionadas con la actividad principal de la empresa.'
  },
  {
    id: 3,
    text: "La cuenta de Deudores se usa para:",
    options: [
      { id: 'A', text: 'Clientes habituales' },
      { id: 'B', text: 'Operaciones no habituales' },
      { id: 'C', text: 'Bancos' },
      { id: 'D', text: 'Proveedores' }
    ],
    correctOption: 'B',
    explanation: 'La cuenta de Deudores se utiliza para derechos de cobro que no provienen de la actividad principal.'
  },
  {
    id: 4,
    text: "Los clientes son:",
    options: [
      { id: 'A', text: 'Acreedores' },
      { id: 'B', text: 'Personas que compran fuera de actividad' },
      { id: 'C', text: 'Compradores de la actividad principal' },
      { id: 'D', text: 'Trabajadores' }
    ],
    correctOption: 'C',
    explanation: 'Se consideran clientes a aquellos que adquieren los bienes o servicios que constituyen el objeto social de la empresa.'
  },
  {
    id: 5,
    text: "Los deudores son:",
    options: [
      { id: 'A', text: 'Clientes' },
      { id: 'B', text: 'Personas que compran fuera de la actividad principal' },
      { id: 'C', text: 'Bancos' },
      { id: 'D', text: 'Proveedores' }
    ],
    correctOption: 'B',
    explanation: 'Los deudores son terceros que deben dinero a la empresa por conceptos distintos a la venta de mercaderías o prestación de servicios habitual.'
  },
  {
    id: 6,
    text: "La cuenta de Clientes de dudoso cobro representa:",
    options: [
      { id: 'A', text: 'Clientes normales' },
      { id: 'B', text: 'Clientes dudoso cobro' },
      { id: 'C', text: 'Proveedores' },
      { id: 'D', text: 'Bancos' }
    ],
    correctOption: 'B',
    explanation: 'La cuenta de Clientes de dudoso cobro se utiliza cuando existen dudas razonables sobre la recuperación del crédito.'
  },
  {
    id: 7,
    text: "Un anticipo a un trabajador se registra en la cuenta de:",
    options: [
      { id: 'A', text: 'Sueldos y Salarios' },
      { id: 'B', text: 'Anticipos de remuneraciones' },
      { id: 'C', text: 'Clientes' },
      { id: 'D', text: 'Bancos' }
    ],
    correctOption: 'B',
    explanation: 'La cuenta de Anticipos de remuneraciones se utiliza para registrar pagos a cuenta del sueldo final.'
  },
  {
    id: 8,
    text: "La cuenta de Hacienda Pública, deudora representará:",
    options: [
      { id: 'A', text: 'Hacienda acreedora' },
      { id: 'B', text: 'Hacienda deudora' },
      { id: 'C', text: 'Clientes' },
      { id: 'D', text: 'Bancos' }
    ],
    correctOption: 'B',
    explanation: 'Las cuentas de Hacienda Pública, deudora representan diversos conceptos por los que la Hacienda Pública debe dinero a la empresa.'
  },
  {
    id: 9,
    text: "Un crédito por venta de inmovilizado es:",
    options: [
      { id: 'A', text: 'Comercial' },
      { id: 'B', text: 'No comercial' },
      { id: 'C', text: 'Gasto' },
      { id: 'D', text: 'Patrimonio' }
    ],
    correctOption: 'B',
    explanation: 'Al no ser la actividad principal de la empresa (vender su propio inmovilizado), se considera un crédito no comercial.'
  },
  {
    id: 10,
    text: "Todos los derechos de cobro son:",
    options: [
      { id: 'A', text: 'Pasivo' },
      { id: 'B', text: 'Gasto' },
      { id: 'C', text: 'Activo' },
      { id: 'D', text: 'Ingreso' }
    ],
    correctOption: 'C',
    explanation: 'Un derecho de cobro representa un recurso controlado por la empresa, por lo que forma parte del Activo.'
  },
  {
    id: 11,
    text: "La letra de cambio aceptada por un cliente se registra en:",
    options: [
      { id: 'A', text: 'Clientes' },
      { id: 'B', text: 'Clientes, efectos comerciales a cobrar' },
      { id: 'C', text: 'Bancos' },
      { id: 'D', text: 'Caja' }
    ],
    correctOption: 'B',
    explanation: 'Cuando la deuda se formaliza en un efecto mercantil (letra, pagaré), se usa la cuenta de efectos comerciales.'
  },
  {
    id: 12,
    text: "El descuento de efectos en el banco genera:",
    options: [
      { id: 'A', text: 'Un ingreso por intereses' },
      { id: 'B', text: 'Un gasto financiero (intereses y comisiones)' },
      { id: 'C', text: 'Un aumento del beneficio neto' },
      { id: 'D', text: 'Ningún coste' }
    ],
    correctOption: 'B',
    explanation: 'Anticipar el cobro de una letra en el banco conlleva el pago de intereses y gastos de gestión financiera.'
  }
];

export default function CreditsQuiz({ onTabChange, onFinish }: { onTabChange?: (tab: any) => void, onFinish?: (score: number) => void }) {
  return (
    <BaseQuiz 
      uaNumber={9}
      uaTitle="Créditos por Operaciones Comerciales"
      questions={QUESTIONS}
      icon={CreditCard}
      onTabChange={onTabChange}
      onFinish={onFinish}
      description="Pon a prueba tus conocimientos sobre Clientes, Deudores y otros derechos de cobro."
    />
  );
}

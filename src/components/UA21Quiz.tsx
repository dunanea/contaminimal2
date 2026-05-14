import React from 'react';
import BaseQuiz, { QuizQuestion } from './BaseQuiz';
import { Handshake } from 'lucide-react';

const QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    text: "¿Qué es un crédito concedido por la empresa?",
    options: [
      { id: 'a', text: 'Una deuda que la empresa debe pagar' },
      { id: 'b', text: 'Un derecho de cobro frente a un tercero' },
      { id: 'c', text: 'Un gasto del ejercicio' },
      { id: 'd', text: 'Una compra de mercaderías' }
    ],
    correctOption: 'b',
    explanation: "Un crédito concedido es un activo financiero que representa el derecho de la empresa a recuperar el dinero prestado a un tercero.",
    category: "Conceptos"
  },
  {
    id: 2,
    text: "Los créditos concedidos se consideran inversiones:",
    options: [
      { id: 'a', text: 'Comerciales' },
      { id: 'b', text: 'No comerciales' },
      { id: 'c', text: 'De explotación' },
      { id: 'd', text: 'Pasivas' }
    ],
    correctOption: 'b',
    explanation: "Se consideran inversiones financieras no comerciales porque no tienen su origen en operaciones de tráfico habitual (ventas).",
    category: "Naturaleza"
  },
  {
    id: 3,
    text: "Un crédito con vencimiento a 6 meses se registra en la cuenta:",
    options: [
      { id: 'a', text: '(252)' },
      { id: 'b', text: '(542)' },
      { id: 'c', text: '(430)' },
      { id: 'd', text: '(572)' }
    ],
    correctOption: 'b',
    explanation: "La cuenta 542 se utiliza para créditos a corto plazo (menos de 1 año) concedidos a terceros.",
    category: "Cuentas"
  },
  {
    id: 4,
    text: "La valoración inicial de los créditos concedidos es generalmente a:",
    options: [
      { id: 'a', text: 'Valor razonable' },
      { id: 'b', text: 'Coste amortizado' },
      { id: 'c', text: 'Valor de liquidación' },
      { id: 'd', text: 'Valor neto realizable' }
    ],
    correctOption: 'b',
    explanation: "Como norma general, estos activos financieros se valoran a su coste amortizado.",
    category: "Valoración"
  },
  {
    id: 5,
    text: "Al conceder el crédito, en el asiento contable se anota:",
    options: [
      { id: 'a', text: 'Tesorería en el Debe' },
      { id: 'b', text: 'Crédito concedido en el Debe' },
      { id: 'c', text: 'Ingresos en el Haber' },
      { id: 'd', text: 'Proveedores en el Haber' }
    ],
    correctOption: 'b',
    explanation: "Al prestar el dinero, nace un activo (derecho de cobro) que aumenta por el Debe.",
    category: "Registro"
  },
  {
    id: 6,
    text: "Los intereses devengados de un crédito concedido son para la empresa:",
    options: [
      { id: 'a', text: 'Un gasto financiero' },
      { id: 'b', text: 'Un ingreso financiero' },
      { id: 'c', text: 'Una reducción de capital' },
      { id: 'd', text: 'Un activo corriente' }
    ],
    correctOption: 'b',
    explanation: "Los intereses que genera el préstamo a nuestro favor se registran como ingresos financieros en la cuenta (762).",
    category: "Intereses"
  },
  {
    id: 7,
    text: "La retención soportada en el cobro de intereses se registra en la cuenta:",
    options: [
      { id: 'a', text: '(4752)' },
      { id: 'b', text: '(473)' },
      { id: 'c', text: '(477)' },
      { id: 'd', text: '(472)' }
    ],
    correctOption: 'b',
    explanation: "La cuenta 473 'Hacienda Pública, retenciones y pagos a cuenta' recoge las retenciones que nos practican al cobrarnos intereses.",
    category: "Fiscalidad"
  },
  {
    id: 8,
    text: "Cuando el prestatario devuelve el capital, el asiento es:",
    options: [
      { id: 'a', text: 'Debe Crédito a Haber Tesorería' },
      { id: 'b', text: 'Debe Tesorería a Haber Crédito' },
      { id: 'c', text: 'Debe Gasto a Haber Tesorería' },
      { id: 'd', text: 'Debe Tesorería a Haber Ingreso' }
    ],
    correctOption: 'b',
    explanation: "Al recuperar el dinero, aumenta la tesorería (Debe) y disminuye el derecho de cobro (Haber).",
    category: "Devolución"
  },
  {
    id: 9,
    text: "La reclasificación de un crédito de largo a corto plazo se hace cuando:",
    options: [
      { id: 'a', text: 'Faltan 2 años para el cobro' },
      { id: 'b', text: 'Falta menos de 1 año para el cobro' },
      { id: 'c', text: 'Se decide vender el crédito' },
      { id: 'd', text: 'No se va a cobrar' }
    ],
    correctOption: 'b',
    explanation: "Al cierre del ejercicio, la parte del préstamo que va a vencer en el siguiente año debe pasarse de largo plazo (252) a corto plazo (542).",
    category: "Reclasificación"
  },
  {
    id: 10,
    text: "Un crédito concedido a largo plazo figura en el balance en:",
    options: [
      { id: 'a', text: 'Pasivo No Corriente' },
      { id: 'b', text: 'Activo No Corriente' },
      { id: 'c', text: 'Activo Corriente' },
      { id: 'd', text: 'Patrimonio Neto' }
    ],
    correctOption: 'b',
    explanation: "Si el vencimiento es superior a un año, se clasifica dentro del Activo No Corriente como inversión financiera.",
    category: "Presentación"
  },
  {
    id: 11,
    text: "¿Qué cuenta se utiliza para registrar los ingresos por intereses?",
    options: [
      { id: 'a', text: '(662)' },
      { id: 'b', text: '(762)' },
      { id: 'c', text: '(769)' },
      { id: 'd', text: '(752)' }
    ],
    correctOption: 'b',
    explanation: "La cuenta 762 'Ingresos de créditos' es la específica para registrar los intereses a favor de la empresa.",
    category: "Cuentas"
  },
  {
    id: 12,
    text: "Si la empresa presta 10.000€, el patrimonio neto:",
    options: [
      { id: 'a', text: 'Aumenta' },
      { id: 'b', text: 'Disminuye' },
      { id: 'c', text: 'No varía inicialmente' },
      { id: 'd', text: 'Se duplica' }
    ],
    correctOption: 'c',
    explanation: "Inicialmente es un cambio de composición del activo: sale dinero (activo) y entra un derecho de cobro (activo). No hay ingreso ni gasto en el momento inicial.",
    category: "Contabilidad"
  }
];

interface UA21QuizProps {
  onTabChange?: (tab: any) => void;
  onFinish?: (score: number) => void;
}

export default function UA21Quiz({ onTabChange, onFinish }: UA21QuizProps) {
  return (
    <BaseQuiz
      uaNumber={21}
      uaTitle="UA21: Créditos Concedidos"
      description="Pon a prueba tus conocimientos sobre la concesión de préstamos a terceros, el devengo de intereses y su tratamiento contable."
      questions={QUESTIONS}
      icon={Handshake}
      onTabChange={onTabChange}
      onFinish={onFinish}
    />
  );
}

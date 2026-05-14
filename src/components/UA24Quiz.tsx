import React from 'react';
import BaseQuiz, { QuizQuestion } from './BaseQuiz';
import { Layers } from 'lucide-react';

const QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    text: "¿En qué grupos se registran los gastos e ingresos imputados al Patrimonio Neto?",
    options: [
      { id: 'a', text: 'Grupo 6 y 7' },
      { id: 'b', text: 'Grupo 1 y 2' },
      { id: 'c', text: 'Grupo 8 y 9' },
      { id: 'd', text: 'Grupo 3 y 5' }
    ],
    correctOption: 'c',
    explanation: "El PGC reserva los grupos 8 y 9 para los gastos e ingresos que se imputan directamente al patrimonio neto sin pasar por la cuenta de resultados.",
    category: "Conceptos"
  },
  {
    id: 2,
    text: "Los ingresos imputados al Patrimonio Neto se registran en:",
    options: [
      { id: 'a', text: 'Grupo 6' },
      { id: 'b', text: 'Grupo 8' },
      { id: 'c', text: 'Grupo 9' },
      { id: 'd', text: 'Grupo 7' }
    ],
    correctOption: 'c',
    explanation: "El Grupo 9 recoge los ingresos imputados al patrimonio neto, mientras que el Grupo 8 recoge los gastos.",
    category: "Conceptos"
  },
  {
    id: 3,
    text: "Estos ingresos y gastos:",
    options: [
      { id: 'a', text: 'Siempre van a PyG' },
      { id: 'b', text: 'Nunca se registran' },
      { id: 'c', text: 'No pasan inicialmente por PyG' },
      { id: 'd', text: 'Son impuestos' }
    ],
    correctOption: 'c',
    explanation: "Su característica principal es que no afectan directamente al resultado del ejercicio en el momento de su reconocimiento inicial.",
    category: "Características"
  },
  {
    id: 4,
    text: "¿Dónde se reflejan estos ingresos y gastos en las cuentas anuales?",
    options: [
      { id: 'a', text: 'Balance' },
      { id: 'b', text: 'PyG' },
      { id: 'c', text: 'Estado de cambios en el patrimonio neto' },
      { id: 'd', text: 'Memoria únicamente' }
    ],
    correctOption: 'c',
    explanation: "Se muestran específicamente en el Estado de Cambios en el Patrimonio Neto (ECPN).",
    category: "Presentación"
  },
  {
    id: 5,
    text: "El Estado de Cambios en el Patrimonio Neto se divide en:",
    options: [
      { id: 'a', text: '1 parte' },
      { id: 'b', text: '2 partes' },
      { id: 'c', text: '3 partes' },
      { id: 'd', text: '4 partes' }
    ],
    correctOption: 'b',
    explanation: "Se divide en dos documentos: el Estado de Ingresos y Gastos Reconocidos y el Estado Total de Cambios en el Patrimonio Neto.",
    category: "ECPN"
  },
  {
    id: 6,
    text: "El Estado de ingresos y gastos reconocidos incluye:",
    options: [
      { id: 'a', text: 'Solo gastos' },
      { id: 'b', text: 'Solo ingresos' },
      { id: 'c', text: 'Resultado + ingresos/gastos en patrimonio neto' },
      { id: 'd', text: 'Solo patrimonio' }
    ],
    correctOption: 'c',
    explanation: "Recoge el resultado de la cuenta de PyG, los ingresos y gastos imputados directamente al neto y las transferencias realizadas a PyG.",
    category: "ECPN"
  },
  {
    id: 7,
    text: "Los grupos 8 y 9 se regularizan contra:",
    options: [
      { id: 'a', text: 'Grupo 6' },
      { id: 'b', text: 'Subgrupo 13' },
      { id: 'c', text: 'Grupo 1' },
      { id: 'd', text: 'Tesorería' }
    ],
    correctOption: 'b',
    explanation: "Al cierre se regularizan contra cuentas del subgrupo 13 (Subvenciones, donaciones y ajustes por cambios de valor).",
    category: "Regularización"
  },
  {
    id: 8,
    text: "¿Cuál es una excepción en la regularización?",
    options: [
      { id: 'a', text: '(572) Bancos' },
      { id: 'b', text: '(940) Ingresos de subvenciones oficiales de capital' },
      { id: 'c', text: '(600) Compras' },
      { id: 'd', text: '(700) Ventas' }
    ],
    correctOption: 'b',
    explanation: "La cuenta 940 (y la 840) son excepciones que se llevan directamente a la cuenta 130.",
    category: "Regularización"
  },
  {
    id: 9,
    text: "Los ingresos y gastos imputados al patrimonio neto pueden:",
    options: [
      { id: 'a', text: 'Desaparecer' },
      { id: 'b', text: 'Ir siempre a reservas' },
      { id: 'c', text: 'Transferirse posteriormente a PyG' },
      { id: 'd', text: 'No tener efecto contable' }
    ],
    correctOption: 'c',
    explanation: "Muchos de estos importes se 'reciclan', es decir, se transfieren a la cuenta de resultados en ejercicios posteriores (ej: amortización de subvención).",
    category: "Ciclo"
  },
  {
    id: 10,
    text: "¿Cuál de los siguientes puede imputarse al patrimonio neto?",
    options: [
      { id: 'a', text: 'Compra de mercaderías' },
      { id: 'b', text: 'Venta de productos' },
      { id: 'c', text: 'Diferencias de conversión' },
      { id: 'd', text: 'Pago a proveedores' }
    ],
    correctOption: 'c',
    explanation: "Las diferencias de conversión en inversiones en el extranjero son una de las partidas típicas que van directamente a patrimonio.",
    category: "Operaciones"
  },
  {
    id: 11,
    text: "¿Cómo se presentan estos importes?",
    options: [
      { id: 'a', text: 'Netos' },
      { id: 'b', text: 'Solo en memoria' },
      { id: 'c', text: 'Por su importe bruto' },
      { id: 'd', text: 'Sin impuestos' }
    ],
    correctOption: 'c',
    explanation: "Se registran por su importe bruto, mostrando el efecto impositivo de forma separada.",
    category: "Presentación"
  },
  {
    id: 12,
    text: "El efecto impositivo:",
    options: [
      { id: 'a', text: 'No se registra' },
      { id: 'b', text: 'Se mezcla con todo' },
      { id: 'c', text: 'Se muestra de forma separada' },
      { id: 'd', text: 'Solo va a PyG' }
    ],
    correctOption: 'c',
    explanation: "El efecto fiscal de estas operaciones se presenta de forma diferenciada en el Estado de Ingresos y Gastos Reconocidos.",
    category: "Presentación"
  }
];

interface UA24QuizProps {
  onTabChange?: (tab: any) => void;
  onFinish?: (score: number) => void;
}

export default function UA24Quiz({ onTabChange, onFinish }: UA24QuizProps) {
  return (
    <BaseQuiz
      uaNumber={24}
      uaTitle="UA24: Gastos e Ingresos imputados al Patrimonio Neto"
      description="Pon a prueba tus conocimientos sobre las cuentas de los grupos 8 y 9, su regularización y su reflejo en el Estado de Cambios en el Patrimonio Neto (ECPN)."
      questions={QUESTIONS}
      icon={Layers}
      onTabChange={onTabChange}
      onFinish={onFinish}
    />
  );
}

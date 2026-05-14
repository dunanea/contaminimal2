import React from 'react';
import BaseQuiz, { QuizQuestion } from './BaseQuiz';
import { Building2 } from 'lucide-react';

const QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    text: "¿Qué representa el capital social?",
    options: [
      { id: 'a', text: 'Las deudas con bancos' },
      { id: 'b', text: 'Las aportaciones de los socios' },
      { id: 'c', text: 'Los beneficios acumulados' },
      { id: 'd', text: 'Los ingresos del ejercicio' }
    ],
    correctOption: 'b',
    explanation: "El capital social constituye la financiación básica de la empresa aportada por sus propietarios o socios.",
    category: "Conceptos"
  },
  {
    id: 2,
    text: "¿En qué masa patrimonial se registra el capital social?",
    options: [
      { id: 'a', text: 'Activo' },
      { id: 'b', text: 'Pasivo corriente' },
      { id: 'c', text: 'Patrimonio Neto' },
      { id: 'd', text: 'Ingresos' }
    ],
    correctOption: 'c',
    explanation: "Aunque es una fuente de financiación (pasivo en sentido amplio), contablemente se integra en el Patrimonio Neto al ser fondos propios.",
    category: "Contabilidad"
  },
  {
    id: 3,
    text: "¿Cuál es la fórmula para calcular el capital social?",
    options: [
      { id: 'a', text: 'Ingresos – gastos' },
      { id: 'b', text: 'Activo – pasivo' },
      { id: 'c', text: 'Nº acciones × valor nominal' },
      { id: 'd', text: 'Beneficio × reservas' }
    ],
    correctOption: 'c',
    explanation: "El valor total del capital social es el resultado de multiplicar el número de títulos emitidos por su valor facial o nominal.",
    category: "Cálculo"
  },
  {
    id: 4,
    text: "¿Para qué tipo de entidades se utiliza la cuenta (100) Capital social?",
    options: [
      { id: 'a', text: 'Empresas individuales' },
      { id: 'b', text: 'Entidades sin ánimo de lucro' },
      { id: 'c', text: 'Sociedades mercantiles (SA, SL...)' },
      { id: 'd', text: 'Administraciones públicas' }
    ],
    correctOption: 'c',
    explanation: "La cuenta 100 está reservada específicamente para las sociedades de capital o mercantiles.",
    category: "Cuentas"
  },
  {
    id: 5,
    text: "¿A qué tipo de entidades corresponde la cuenta (101) Fondo social?",
    options: [
      { id: 'a', text: 'Sociedades anónimas' },
      { id: 'b', text: 'Empresarios individuales' },
      { id: 'c', text: 'Entidades sin forma mercantil' },
      { id: 'd', text: 'Bancos' }
    ],
    correctOption: 'c',
    explanation: "El fondo social es la denominación del capital para entidades que no tienen fin lucrativo o forma mercantil pura.",
    category: "Cuentas"
  },
  {
    id: 6,
    text: "Según el PGC 2008, ¿cómo se tratan los gastos de constitución?",
    options: [
      { id: 'a', text: 'Se amortizan en 5 años' },
      { id: 'b', text: 'Se llevan a pérdidas y ganancias' },
      { id: 'c', text: 'Se llevan al activo' },
      { id: 'd', text: 'Se imputan directamente al Patrimonio Neto' }
    ],
    correctOption: 'd',
    explanation: "A diferencia de antes de 2008, ahora no se activan; se detraen directamente de las reservas (Patrimonio Neto).",
    category: "Normativa"
  },
  {
    id: 7,
    text: "¿Dónde se registran los gastos de primer establecimiento?",
    options: [
      { id: 'a', text: 'Patrimonio Neto' },
      { id: 'b', text: 'Activo no corriente' },
      { id: 'c', text: 'Pérdidas y Ganancias (como gasto)' },
      { id: 'd', text: 'Reservas' }
    ],
    correctOption: 'c',
    explanation: "Los gastos de primer establecimiento se consideran gastos del ejercicio y van directamente a la cuenta de resultados.",
    category: "Contabilidad"
  },
  {
    id: 8,
    text: "¿Cuál de los siguientes NO se considera un gasto de establecimiento?",
    options: [
      { id: 'a', text: 'Publicidad inicial' },
      { id: 'b', text: 'Formación de personal' },
      { id: 'c', text: 'Gastos financieros' },
      { id: 'd', text: 'Estudios de mercado' }
    ],
    correctOption: 'c',
    explanation: "Los gastos financieros tienen su propia categoría y no forman parte de los gastos de puesta en marcha o establecimiento.",
    category: "Clasificación"
  },
  {
    id: 9,
    text: "¿Qué órgano debe aprobar cualquier modificación del capital social?",
    options: [
      { id: 'a', text: 'Aprobación del banco' },
      { id: 'b', text: 'La Junta General' },
      { id: 'c', text: 'El administrador solidario' },
      { id: 'd', text: 'La auditoría externa' }
    ],
    correctOption: 'b',
    explanation: "Al ser un cambio en los estatutos, requiere obligatoriamente el acuerdo de la Junta General de socios.",
    category: "Legal"
  },
  {
    id: 10,
    text: "En el registro contable, ¿cómo aparecen los gastos de constitución?",
    options: [
      { id: 'a', text: 'Como activo amortizable' },
      { id: 'b', text: 'Como gasto del ejercicio' },
      { id: 'c', text: 'Como menores reservas (Cta. 113)' },
      { id: 'd', text: 'Como ingresos diferidos' }
    ],
    correctOption: 'c',
    explanation: "Al imputarse a Patrimonio Neto, reducen el valor de las reservas (generalmente Reservas Voluntarias).",
    category: "Contabilidad"
  },
  {
    id: 11,
    text: "¿A quién corresponde la cuenta (102) Capital?",
    options: [
      { id: 'a', text: 'Sociedades anónimas' },
      { id: 'b', text: 'Empresario individual' },
      { id: 'c', text: 'Fundaciones' },
      { id: 'd', text: 'Bancos' }
    ],
    correctOption: 'b',
    explanation: "La cuenta 102 se utiliza para el capital aportado por el titular de una empresa individual (autónomo).",
    category: "Cuentas"
  },
  {
    id: 12,
    text: "¿Cuál es una función jurídica clave del capital social?",
    options: [
      { id: 'a', text: 'Deducir impuestos' },
      { id: 'b', text: 'Actuar como garantía para acreedores' },
      { id: 'c', text: 'Generar intereses bancarios' },
      { id: 'd', text: 'Reducir costes de producción' }
    ],
    correctOption: 'b',
    explanation: "Al ser una cifra estable e indisponible (salvo reducción formal), protege a los acreedores asegurando fondos en la empresa.",
    category: "Legal"
  }
];

interface UA11QuizProps {
  onTabChange?: (tab: any) => void;
  onFinish?: (score: number) => void;
}

export default function UA11Quiz({ onTabChange, onFinish }: UA11QuizProps) {
  return (
    <BaseQuiz
      uaNumber={11}
      uaTitle="UA11: Constitución de la Empresa"
      description="Demuestra tu dominio sobre el capital social, tipos de cuentas y gastos de constitución."
      questions={QUESTIONS}
      icon={Building2}
      onTabChange={onTabChange}
      onFinish={onFinish}
    />
  );
}

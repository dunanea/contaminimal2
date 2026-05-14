import React from 'react';
import { Award } from 'lucide-react';
import BaseQuiz, { QuizQuestion } from './BaseQuiz';

const quizQuestions: QuizQuestion[] = [
  {
    id: 1,
    category: 'Conceptos',
    points: 1,
    text: "¿Qué es el patrimonio de una empresa?",
    options: [
      { id: 'A', text: 'Solo el dinero en caja' },
      { id: 'B', text: 'El conjunto de bienes, derechos y obligaciones' },
      { id: 'C', text: 'Solo las deudas' }
    ],
    correctOption: 'B',
    explanation: "El patrimonio incluye tanto lo positivo (bienes y derechos) como lo negativo (obligaciones/deudas)."
  },
  {
    id: 2,
    category: 'Conceptos',
    points: 1,
    text: "¿Qué representa el Activo?",
    options: [
      { id: 'A', text: 'Las deudas' },
      { id: 'B', text: 'Los beneficios' },
      { id: 'C', text: 'Bienes y derechos' }
    ],
    correctOption: 'C',
    explanation: "El Activo es la estructura económica de la empresa, formada por sus medios de producción y derechos de cobro."
  },
  {
    id: 3,
    category: 'Conceptos',
    points: 1,
    text: "¿Qué es el pasivo?",
    options: [
      { id: 'A', text: 'Bienes' },
      { id: 'B', text: 'Obligaciones y deudas' },
      { id: 'C', text: 'Ingresos' }
    ],
    correctOption: 'B',
    explanation: "El Pasivo representa las obligaciones actuales de la empresa, originadas como consecuencia de sucesos pasados."
  },
  {
    id: 4,
    category: 'Ecuación',
    points: 1,
    text: "¿Cuál es la ecuación contable básica?",
    options: [
      { id: 'A', text: 'Activo = Ingresos – Gastos' },
      { id: 'B', text: 'Activo = Pasivo + Patrimonio Neto' },
      { id: 'C', text: 'Beneficio = Activo – Pasivo' }
    ],
    correctOption: 'B',
    explanation: "Es la igualdad fundamental de la contabilidad: la inversión (Activo) es igual a la financiación (Pasivo + Neto)."
  },
  {
    id: 5,
    category: 'Conceptos',
    points: 1,
    text: "¿Qué representa el Patrimonio Neto?",
    options: [
      { id: 'A', text: 'Deudas' },
      { id: 'B', text: 'Recursos propios' },
      { id: 'C', text: 'Gastos' }
    ],
    correctOption: 'B',
    explanation: "El Patrimonio Neto son los recursos que pertenecen a los socios o que la empresa ha generado (beneficios no repartidos)."
  },
  {
    id: 6,
    category: 'Masas',
    points: 2,
    text: "Diferencia entre activo corriente y no corriente:",
    options: [
      { id: 'A', text: 'Corto plazo vs largo plazo' },
      { id: 'B', text: 'Ingresos vs gastos' },
      { id: 'C', text: 'Caja vs banco' }
    ],
    correctOption: 'A',
    explanation: "El corriente se espera realizar o consumir en menos de 1 año; el no corriente permanece más tiempo."
  },
  {
    id: 7,
    category: 'Masas',
    points: 2,
    text: "Ejemplo de pasivo no corriente:",
    options: [
      { id: 'A', text: 'Clientes' },
      { id: 'B', text: 'Deuda a largo plazo (vencimiento > 1 año)' },
      { id: 'C', text: 'Caja' }
    ],
    correctOption: 'B',
    explanation: "Las deudas con vencimiento superior al año son exigibles a largo plazo (Pasivo No Corriente)."
  },
  {
    id: 8,
    category: 'Práctica',
    points: 2,
    text: "Si Activo = 150.000 y Pasivo = 90.000, ¿cuánto vale el Patrimonio Neto?",
    options: [
      { id: 'A', text: '60.000' },
      { id: 'B', text: '240.000' },
      { id: 'C', text: '90.000' }
    ],
    correctOption: 'A',
    explanation: "Patrimonio Neto = Activo - Pasivo (150.000 - 90.000 = 60.000)."
  },
  {
    id: 9,
    category: 'Análisis',
    points: 3,
    text: "Un préstamo a largo plazo de 50.000 recibido por la empresa:",
    options: [
      { id: 'A', text: 'Aumenta PN' },
      { id: 'B', text: 'Disminuye PN' },
      { id: 'C', text: 'No afecta PN' }
    ],
    correctOption: 'C',
    explanation: "Entra dinero (Activo+) y nace una deuda (Pasivo+). El PN no varía inicialmente."
  },
  {
    id: 10,
    category: 'Análisis',
    points: 3,
    text: "El reparto de dividendos (beneficios) a los socios:",
    options: [
      { id: 'A', text: 'Aumenta PN' },
      { id: 'B', text: 'Disminuye PN' },
      { id: 'C', text: 'No afecta' }
    ],
    correctOption: 'B',
    explanation: "Al repartir el beneficio, el dinero sale de la empresa y los recursos propios disminuyen."
  },
  {
    id: 11,
    category: 'Análisis',
    points: 3,
    text: "Una compra de maquinaria financiada al 100% con un préstamo:",
    options: [
      { id: 'A', text: 'Solo cambia activo' },
      { id: 'B', text: 'Cambia activo y pasivo' },
      { id: 'C', text: 'Cambia PN' }
    ],
    correctOption: 'B',
    explanation: "Aumenta la inversión (Maquinaria) y aumenta la financiación ajena (Préstamo)."
  },
  {
    id: 12,
    category: 'Elementos',
    points: 1,
    text: "El dinero en 'Caja' es un elemento de:",
    options: [
      { id: 'A', text: 'Pasivo' },
      { id: 'B', text: 'Activo corriente (Efectivo)' },
      { id: 'C', text: 'Gasto' }
    ],
    correctOption: 'B',
    explanation: "Es el activo más líquido posible (disponible inmediato)."
  }
];

export default function PatrimonyQuiz({ onTabChange, onFinish }: { onTabChange?: (tab: any) => void, onFinish?: (score: number) => void }) {
  return (
    <BaseQuiz 
      uaNumber={2}
      uaTitle="El Patrimonio Empresarial"
      questions={quizQuestions}
      icon={Award}
      onTabChange={onTabChange}
      onFinish={onFinish}
      description="Aprende el equilibrio entre bienes, derechos y obligaciones"
    />
  );
}


import React from 'react';
import { HelpCircle } from 'lucide-react';
import BaseQuiz, { QuizQuestion } from './BaseQuiz';

const questions: QuizQuestion[] = [
  {
    id: 1,
    category: 'Teoría',
    text: "¿Cuál es el principal objetivo de la contabilidad?",
    options: [
      { id: 'A', text: 'Registrar las transacciones financieras' },
      { id: 'B', text: 'Incrementar los ingresos de la empresa' },
      { id: 'C', text: 'Reducir el gasto operativo' }
    ],
    correctOption: 'A',
    explanation: "La contabilidad tiene como fin registrar de forma sistemática todas las operaciones con trascendencia económica."
  },
  {
    id: 2,
    category: 'Teoría',
    text: "¿Qué representa el activo en una empresa?",
    options: [
      { id: 'A', text: 'Las deudas que tiene la empresa' },
      { id: 'B', text: 'Los bienes y derechos que posee la empresa' },
      { id: 'C', text: 'El capital aportado por los socios' }
    ],
    correctOption: 'B',
    explanation: "El Activo incluye todo lo que la empresa posee (bienes) y lo que le deben (derechos)."
  },
  {
    id: 3,
    category: 'Cálculo',
    text: "¿Cuál es la fórmula de la ecuación básica de la contabilidad?",
    options: [
      { id: 'A', text: 'Activo = Pasivo + Patrimonio neto' },
      { id: 'B', text: 'Activo = Pasivo - Patrimonio neto' },
      { id: 'C', text: 'Activo + Pasivo = Patrimonio neto' }
    ],
    correctOption: 'A',
    explanation: "Es el equilibrio patrimonial fundamental: la inversión (Activo) es igual a la financiación (Pasivo + Neto)."
  },
  {
    id: 4,
    category: 'Teoría',
    text: "¿Qué incluye el patrimonio neto de una empresa?",
    options: [
      { id: 'A', text: 'Los ingresos del último año' },
      { id: 'B', text: 'La diferencia entre los activos y los pasivos' },
      { id: 'C', text: 'Las cuentas por pagar' }
    ],
    correctOption: 'B',
    explanation: "El Neto Patrimonial es la parte residual de los activos una vez deducidos todos los pasivos."
  },
  {
    id: 5,
    category: 'Teoría',
    text: "¿Cómo se denomina la contabilidad que proporciona información para uso externo?",
    options: [
      { id: 'A', text: 'Contabilidad de gestión' },
      { id: 'B', text: 'Contabilidad fiscal' },
      { id: 'C', text: 'Contabilidad financiera' }
    ],
    correctOption: 'C',
    explanation: "La Contabilidad Financiera se encarga de elaborar las Cuentas Anuales para información de terceros (bancos, estado, inversores)."
  },
  {
    id: 6,
    category: 'Teoría',
    text: "¿Cuál es el principal usuario externo de la información contable?",
    options: [
      { id: 'A', text: 'Los directivos de la empresa' },
      { id: 'B', text: 'Los empleados de producción' },
      { id: 'C', text: 'Los inversores y entidades bancarias' }
    ],
    correctOption: 'C',
    explanation: "Aunque hay muchos usuarios, los inversores y bancos son críticos por la financiación que aportan."
  },
  {
    id: 7,
    category: 'Teoría',
    text: "¿Qué principio establece que los hechos económicos deben registrarse cuando ocurren?",
    options: [
      { id: 'A', text: 'Principio de Prudencia' },
      { id: 'B', text: 'Principio de Devengo' },
      { id: 'C', text: 'Principio de Uniformidad' }
    ],
    correctOption: 'B',
    explanation: "El principio de devengo obliga a registrar los ingresos y gastos en función de la corriente real de bienes y servicios, no de la corriente monetaria."
  },
  {
    id: 8,
    category: 'Teoría',
    text: "La contabilidad de costes o interna también se conoce como:",
    options: [
      { id: 'A', text: 'Contabilidad de gestión' },
      { id: 'B', text: 'Contabilidad fiscal' },
      { id: 'C', text: 'Contabilidad creativa' }
    ],
    correctOption: 'A',
    explanation: "La contabilidad de gestión está orientada a la toma de decisiones internas y control de costes."
  },
  {
    id: 9,
    category: 'Teoría',
    text: "El Plan General Contable (PGC) es:",
    options: [
      { id: 'A', text: 'Un manual opcional para empresas' },
      { id: 'B', text: 'El marco normativo que regula la contabilidad en España' },
      { id: 'C', text: 'Un programa informático de contabilidad' }
    ],
    correctOption: 'B',
    explanation: "Es el texto que contiene las normas y reglas para que la contabilidad sea uniforme y comparable."
  },
  {
    id: 10,
    category: 'Teoría',
    text: "¿Qué documento NO integra las Cuentas Anuales?",
    options: [
      { id: 'A', text: 'El Balance de Situación' },
      { id: 'B', text: 'El Libro de Facturas Recibidas' },
      { id: 'C', text: 'La Memoria' }
    ],
    correctOption: 'B',
    explanation: "El Libro de Facturas es un registro auxiliar o fiscal, pero no forma parte de los estados contables oficiales."
  },
  {
    id: 11,
    category: 'Teoría',
    text: "La característica de 'Imagen Fiel' significa que:",
    options: [
      { id: 'A', text: 'La contabilidad debe ser bonita' },
      { id: 'B', text: 'Los estados financieros reflejan la realidad económica' },
      { id: 'C', text: 'La empresa siempre tiene beneficios' }
    ],
    correctOption: 'B',
    explanation: "Es el objetivo principal: que quien lea las cuentas vea la realidad del patrimonio y resultados."
  },
  {
    id: 12,
    category: 'Teoría',
    text: "¿Qué es el ciclo contable?",
    options: [
      { id: 'A', text: 'El tiempo que tarda en pagarse una factura' },
      { id: 'B', text: 'El proceso que se repite cada ejercicio económico' },
      { id: 'C', text: 'La duración de una máquina' }
    ],
    correctOption: 'B',
    explanation: "Es el conjunto de pasos (apertura, registro, cierre) que se realizan en cada periodo contable."
  }
];

export default function ConceptTest({ onTabChange, onFinish }: { onTabChange: (tab: any) => void, onFinish?: (score: number) => void }) {
  return (
    <BaseQuiz
      uaNumber={1}
      uaTitle="Conceptos Básicos"
      questions={questions}
      icon={HelpCircle}
      onTabChange={onTabChange}
      onFinish={onFinish}
      description="Fundamentos de la contabilidad y ecuación patrimonial"
    />
  );
}


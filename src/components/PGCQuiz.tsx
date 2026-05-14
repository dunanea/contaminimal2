import React from 'react';
import { Book } from 'lucide-react';
import BaseQuiz, { QuizQuestion } from './BaseQuiz';

/* 
  UA4: Plan General Contable - Cuestionario Unificado
*/

const quizQuestions: QuizQuestion[] = [
  // BÁSICO
  {
    id: 1,
    category: 'Básico',
    text: "¿Qué es el Plan General de Contabilidad (PGC)?",
    options: [
      { id: 'A', text: 'Un programa informático de gestión' },
      { id: 'B', text: 'Un conjunto de normas que regulan la contabilidad de las empresas' },
      { id: 'C', text: 'Un tipo de empresa de responsabilidad limitada' }
    ],
    correctOption: 'B',
    explanation: "El PGC es el texto legal que regula la normativa contable en España, asegurando que todas las empresas sigan las mismas reglas."
  },
  {
    id: 2,
    category: 'Básico',
    text: "¿Cuál es el objetivo principal del PGC?",
    options: [
      { id: 'A', text: 'Reducir el pago de impuestos' },
      { id: 'B', text: 'Ofrecer información homogénea y comparable' },
      { id: 'C', text: 'Aumentar los beneficios de los socios' }
    ],
    correctOption: 'B',
    explanation: "Busca que la información financiera sea comprensible y comparable entre distintas empresas y periodos de tiempo."
  },
  {
    id: 3,
    category: 'Básico',
    text: "¿Desde cuándo está en vigor el PGC actual en España?",
    options: [
      { id: 'A', text: 'Desde 1973' },
      { id: 'B', text: 'Desde 2008' },
      { id: 'C', text: 'Desde 1990' }
    ],
    correctOption: 'B',
    explanation: "El PGC vigente fue aprobado por el Real Decreto 1514/2007 y entró en vigor el 1 de enero de 2008."
  },
  {
    id: 4,
    category: 'Básico',
    text: "El PGC español se adapta a:",
    options: [
      { id: 'A', text: 'Normas fiscales únicamente' },
      { id: 'B', text: 'Normas Internacionales de Contabilidad (NIC/NIIF)' },
      { id: 'C', text: 'Normas laborales europeas' }
    ],
    correctOption: 'B',
    explanation: "El PGC de 2008 supuso la convergencia de la normativa española con los estándares internacionales de información financiera (NIIF)."
  },
  // INTERMEDIO
  {
    id: 5,
    category: 'Intermedio',
    text: "¿Qué principio indica que se presume que la empresa seguirá funcionando en el futuro?",
    options: [
      { id: 'A', text: 'Principio de Prudencia' },
      { id: 'B', text: 'Principio de Empresa en funcionamiento' },
      { id: 'C', text: 'Principio de Devengo' }
    ],
    correctOption: 'B',
    explanation: "Este principio asume que la gestión de la empresa tiene una duración ilimitada, por lo que no se valoran los bienes a precio de liquidación."
  },
  {
    id: 6,
    category: 'Intermedio',
    text: "¿Qué significa el principio de devengo?",
    options: [
      { id: 'A', text: 'Registrar las operaciones cuando se cobran o pagan' },
      { id: 'B', text: 'Registrar los hechos económicos cuando ocurren, independientemente del pago' },
      { id: 'C', text: 'Registrar todo solo al final del año natural' }
    ],
    correctOption: 'B',
    explanation: "Es fundamental: los ingresos y gastos se imputan al ejercicio al que afectan, sin importar cuándo se mueva el dinero."
  },
  {
    id: 7,
    category: 'Intermedio',
    text: "¿Qué implica el principio de uniformidad?",
    options: [
      { id: 'A', text: 'Cambiar los criterios contables cada año para optimizar resultados' },
      { id: 'B', text: 'Mantener los criterios contables elegidos en el tiempo mientras no cambien las causas' },
      { id: 'C', text: 'Obligación de usar el mismo banco para todas las operaciones' }
    ],
    correctOption: 'B',
    explanation: "Una vez adoptado un criterio, debe mantenerse para que las cuentas anuales sean comparables a lo largo del tiempo."
  },
  {
    id: 8,
    category: 'Intermedio',
    text: "¿Qué significa el principio de prudencia?",
    options: [
      { id: 'A', text: 'Contabilizar beneficios futuros aunque no sean seguros' },
      { id: 'B', text: 'Ser siempre optimista en las valoraciones de activos' },
      { id: 'C', text: 'Ser conservador al valorar ante la incertidumbre: registrar solo beneficios ciertos' }
    ],
    correctOption: 'C',
    explanation: "Se deben contabilizar los riesgos y pérdidas en cuanto se conozcan, pero los beneficios solo cuando se hayan realizado al cierre."
  },
  // AVANZADO
  {
    id: 9,
    category: 'Avanzado',
    text: "¿Qué prohíbe el principio de no compensación?",
    options: [
      { id: 'A', text: 'Mezclar partidas de activo y pasivo, o de ingresos y gastos' },
      { id: 'B', text: 'Registrar cuentas bancarias separadas por cada socio' },
      { id: 'C', text: 'El uso de transferencias bancarias para pagos a proveedores' }
    ],
    correctOption: 'A',
    explanation: "No se pueden compensar activos con pasivos ni gastos con ingresos; cada partida debe valorarse por separado."
  },
  {
    id: 10,
    category: 'Avanzado',
    text: "¿Qué permite el principio de importancia relativa?",
    options: [
      { id: 'A', text: 'Ignorar cualquier norma contable que resulte difícil de aplicar' },
      { id: 'B', text: 'No aplicar estrictamente algunos principios si la variación no es significativa' },
      { id: 'C', text: 'Cambiar las leyes mercantiles según el tamaño de la factura' }
    ],
    correctOption: 'B',
    explanation: "Si un error u omisión no altera la imagen fiel de las cuentas, se puede flexibilizar la aplicación de algunos principios."
  },
  {
    id: 11,
    category: 'Avanzado',
    text: "¿Qué partes incluye la estructura completa del PGC?",
    options: [
      { id: 'A', text: 'Solo el listado de números de cuentas (Cuadro de Cuentas)' },
      { id: 'B', text: 'Solo las normas para calcular impuestos' },
      { id: 'C', text: 'Marco conceptual, normas de registro, cuentas anuales, cuadro de cuentas y definiciones' }
    ],
    correctOption: 'C',
    explanation: "El PGC consta de 5 partes. Las tres primeras son obligatorias (Marco, Normas y Cuentas Anuales)."
  },
  {
    id: 12,
    category: 'Avanzado',
    text: "¿Qué documentos forman las Cuentas Anuales según el PGC?",
    options: [
      { id: 'A', text: 'Solo el Balance de Situación' },
      { id: 'B', text: 'Balance, Pérdidas y Ganancias, Memoria, ECPN y EFE' },
      { id: 'C', text: 'Solo el registro de facturas de ingresos' }
    ],
    correctOption: 'B',
    explanation: "Para dar una imagen fiel, se requieren estos estados financieros coordinados que explican la situación patrimonial y los resultados."
  }
];

export default function PGCQuiz({ onTabChange, onFinish }: { onTabChange?: (tab: any) => void, onFinish?: (score: number) => void }) {
  return (
    <BaseQuiz 
      uaNumber={4}
      uaTitle="Plan General Contable"
      questions={quizQuestions}
      icon={Book}
      onTabChange={onTabChange}
      onFinish={onFinish}
      description="Normativa, principios y estructura del PGC español"
    />
  );
}

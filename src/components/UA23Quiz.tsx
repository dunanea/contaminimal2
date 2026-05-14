import React from 'react';
import BaseQuiz, { QuizQuestion } from './BaseQuiz';
import { ClipboardList } from 'lucide-react';

const QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    text: "Las Cuentas Anuales se elaboran:",
    options: [
      { id: 'a', text: 'Cada mes' },
      { id: 'b', text: 'Cada 5 años' },
      { id: 'c', text: 'Al cierre del ejercicio' },
      { id: 'd', text: 'Cuando quiere la empresa' }
    ],
    correctOption: 'c',
    explanation: "Como norma general, las cuentas anuales se elaboran con una periodicidad de doce meses, referidas al cierre del ejercicio social.",
    category: "Conceptos"
  },
  {
    id: 2,
    text: "¿Cuál de los siguientes NO forma parte de las Cuentas Anuales?",
    options: [
      { id: 'a', text: 'Balance' },
      { id: 'b', text: 'Cuenta de pérdidas y ganancias' },
      { id: 'c', text: 'Libro diario' },
      { id: 'd', text: 'Memoria' }
    ],
    correctOption: 'c',
    explanation: "El Libro Diario es un libro contable obligatorio, pero no forma parte de los documentos que integran las Cuentas Anuales (Balance, PyG, ECPN, EFE y Memoria).",
    category: "Documentos"
  },
  {
    id: 3,
    text: "El objetivo de las Cuentas Anuales es:",
    options: [
      { id: 'a', text: 'Pagar impuestos' },
      { id: 'b', text: 'Mostrar la imagen fiel de la empresa' },
      { id: 'c', text: 'Registrar compras' },
      { id: 'd', text: 'Reducir gastos' }
    ],
    correctOption: 'b',
    explanation: "Las cuentas anuales deben redactarse con claridad, de forma que la información suministrada sea útil para la toma de decisiones económicas y muestre la imagen fiel del patrimonio, de la situación financiera y de los resultados.",
    category: "Finalidad"
  },
  {
    id: 4,
    text: "El Balance muestra:",
    options: [
      { id: 'a', text: 'Solo ingresos' },
      { id: 'b', text: 'Solo gastos' },
      { id: 'c', text: 'La situación del patrimonio' },
      { id: 'd', text: 'El resultado del ejercicio' }
    ],
    correctOption: 'c',
    explanation: "El Balance comprende, con la debida separación, los activos, los pasivos y el patrimonio neto de la empresa en un momento determinado.",
    category: "Documentos"
  },
  {
    id: 5,
    text: "La Cuenta de Pérdidas y Ganancias refleja:",
    options: [
      { id: 'a', text: 'El patrimonio' },
      { id: 'b', text: 'El flujo de caja' },
      { id: 'c', text: 'Ingresos, gastos y resultado' },
      { id: 'd', text: 'Solo deudas' }
    ],
    correctOption: 'c',
    explanation: "Recoge el resultado del ejercicio, formado por los ingresos y los gastos del mismo, excepto aquellos que deban imputarse directamente al patrimonio neto.",
    category: "Documentos"
  },
  {
    id: 6,
    text: "La Memoria sirve para:",
    options: [
      { id: 'a', text: 'Sustituir el balance' },
      { id: 'b', text: 'Aportar información adicional' },
      { id: 'c', text: 'Registrar compras' },
      { id: 'd', text: 'Calcular impuestos' }
    ],
    correctOption: 'b',
    explanation: "La Memoria completa, amplía y comenta la información contenida en los otros documentos que integran las cuentas anuales.",
    category: "Documentos"
  },
  {
    id: 7,
    text: "Las Cuentas Anuales deben ser:",
    options: [
      { id: 'a', text: 'Complejas' },
      { id: 'b', text: 'Secretas' },
      { id: 'c', text: 'Claras, fiables y comparables' },
      { id: 'd', text: 'Opcionales' }
    ],
    correctOption: 'c',
    explanation: "La información financiera debe ser relevante, fiable, íntegra, comparable y clara para cumplir con los requisitos cualitativos del PGC.",
    category: "Calidad"
  },
  {
    id: 8,
    text: "¿Quién es responsable de las Cuentas Anuales?",
    options: [
      { id: 'a', text: 'El banco' },
      { id: 'b', text: 'Los clientes' },
      { id: 'c', text: 'El empresario o administradores' },
      { id: 'd', text: 'Hacienda' }
    ],
    correctOption: 'c',
    explanation: "El empresario o los administradores son quienes tienen la obligación de formular, firmar y responder de la veracidad de las cuentas anuales.",
    category: "Responsabilidad"
  },
  {
    id: 9,
    text: "El plazo para formular las cuentas anuales es:",
    options: [
      { id: 'a', text: '1 mes' },
      { id: 'b', text: '3 meses desde el cierre' },
      { id: 'c', text: '6 meses' },
      { id: 'd', text: '1 año' }
    ],
    correctOption: 'b',
    explanation: "Los administradores disponen de un plazo máximo de tres meses, a contar desde el cierre del ejercicio, para formular las cuentas anuales.",
    category: "Plazos"
  },
  {
    id: 10,
    text: "El depósito de las cuentas se realiza en:",
    options: [
      { id: 'a', text: 'Hacienda' },
      { id: 'b', text: 'Banco de España' },
      { id: 'c', text: 'Registro Mercantil' },
      { id: 'd', text: 'Seguridad Social' }
    ],
    correctOption: 'c',
    explanation: "Las cuentas anuales aprobadas deben depositarse en el Registro Mercantil de la provincia donde tenga su domicilio la sociedad.",
    category: "Plazos"
  },
  {
    id: 11,
    text: "Las cuentas anuales abreviadas:",
    options: [
      { id: 'a', text: 'Son más complejas' },
      { id: 'b', text: 'Incluyen más información' },
      { id: 'c', text: 'Son más simplificadas' },
      { id: 'd', text: 'No existen' }
    ],
    correctOption: 'c',
    explanation: "El modelo abreviado permite presentar información de forma más sintética y exime de incluir ciertos documentos si se cumplen determinados requisitos de tamaño.",
    category: "Modelos"
  },
  {
    id: 12,
    text: "¿Cuál es el plazo máximo para aprobar las cuentas anuales?",
    options: [
      { id: 'a', text: '3 meses' },
      { id: 'b', text: '6 meses desde el cierre' },
      { id: 'c', text: '1 mes' },
      { id: 'd', text: '12 meses' }
    ],
    correctOption: 'b',
    explanation: "La Junta General debe reunirse dentro de los seis meses siguientes al cierre del ejercicio para, en su caso, aprobar las cuentas anuales.",
    category: "Plazos"
  }
];

interface UA23QuizProps {
  onTabChange?: (tab: any) => void;
  onFinish?: (score: number) => void;
}

export default function UA23Quiz({ onTabChange, onFinish }: UA23QuizProps) {
  return (
    <BaseQuiz
      uaNumber={23}
      uaTitle="UA23: Confección de las Cuentas Anuales"
      description="Demuestra tus conocimientos sobre los documentos que integran las Cuentas Anuales, sus plazos de formulación y aprobación, y los requisitos para modelos abreviados."
      questions={QUESTIONS}
      icon={ClipboardList}
      onTabChange={onTabChange}
      onFinish={onFinish}
    />
  );
}

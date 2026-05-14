import React from 'react';
import { FileText } from 'lucide-react';
import BaseQuiz, { QuizQuestion } from './BaseQuiz';

const QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    text: "¿Cuál es el plazo máximo para que los administradores formulen las cuentas anuales?",
    options: [
      { id: 'A', text: '1 mes tras el cierre' },
      { id: 'B', text: '3 meses tras el cierre' },
      { id: 'C', text: '6 meses tras el cierre' },
      { id: 'D', text: 'Al final del año siguiente' }
    ],
    correctOption: 'B',
    explanation: 'Según la normativa vigente, los administradores disponen de un máximo de 3 meses para formular las cuentas anuales tras el cierre del ejercicio.'
  },
  {
    id: 2,
    text: "El documento que explica y detalla el contenido de las otras cuentas anuales se llama:",
    options: [
      { id: 'A', text: 'Balance de Situación' },
      { id: 'B', text: 'Cuenta de Pérdidas y Ganancias' },
      { id: 'C', text: 'Memoria' },
      { id: 'D', text: 'Libro Diario' }
    ],
    correctOption: 'C',
    explanation: 'La Memoria completa, amplía y comenta la información contenida en los otros documentos que integran las cuentas anuales.'
  },
  {
    id: 3,
    text: "¿Qué documento muestra los ingresos y gastos devengados durante el ejercicio?",
    options: [
      { id: 'A', text: 'Balance de Situación' },
      { id: 'B', text: 'Cuenta de Pérdidas y Ganancias' },
      { id: 'C', text: 'ECPN' },
      { id: 'D', text: 'Estado de Flujos de Efectivo' }
    ],
    correctOption: 'B',
    explanation: 'La Cuenta de PyG recoge el resultado del ejercicio, separando los ingresos y los gastos.'
  },
  {
    id: 4,
    text: "En las Cuentas Anuales, el Balance de Situación representa:",
    options: [
      { id: 'A', text: 'La corriente de efectivo' },
      { id: 'B', text: 'El patrimonio en un momento dado' },
      { id: 'C', text: 'El beneficio neto' },
      { id: 'D', text: 'Las ventas del año' }
    ],
    correctOption: 'B',
    explanation: 'El Balance es una "foto" estática de los bienes, derechos y obligaciones de la empresa al cierre.'
  },
  {
    id: 5,
    text: "¿Cuál de estos NO es un documento obligatorio en el PGC de Pymes (si no se superan límites)?",
    options: [
      { id: 'A', text: 'Balance' },
      { id: 'B', text: 'Cuenta de Pérdidas y Ganancias' },
      { id: 'C', text: 'Memoria' },
      { id: 'D', text: 'Estado de Flujos de Efectivo' }
    ],
    correctOption: 'D',
    explanation: 'El Estado de Flujos de Efectivo no es obligatorio para las empresas que pueden formular Balance y Memoria en modelo abreviado o de Pymes.'
  },
  {
    id: 6,
    text: "Las Cuentas Anuales deben redactarse con claridad y mostrar:",
    options: [
      { id: 'A', text: 'El máximo beneficio posible' },
      { id: 'B', text: 'La imagen fiel del patrimonio' },
      { id: 'C', text: 'Solo lo que pida Hacienda' },
      { id: 'D', text: 'Los planes de futuro' }
    ],
    correctOption: 'B',
    explanation: 'La "imagen fiel" es el objetivo fundamental de la información contable.'
  },
  {
    id: 7,
    text: "El ECPN significa:",
    options: [
      { id: 'A', text: 'Estado de Cambios en el Patrimonio Neto' },
      { id: 'B', text: 'Estructura de Capital y Pasivo Neto' },
      { id: 'C', text: 'Estado de Cuentas Públicas Navarras' },
      { id: 'D', text: 'Entrada de Capital por Negocios' }
    ],
    correctOption: 'A',
    explanation: 'El ECPN informa de las variaciones de valor que ha sufrido la riqueza neta de la empresa.'
  },
  {
    id: 8,
    text: "¿Quién debe firmar las cuentas anuales?",
    options: [
      { id: 'A', text: 'Solo el contable' },
      { id: 'B', text: 'Todos los administradores' },
      { id: 'C', text: 'Solo el socio mayoritario' },
      { id: 'D', text: 'Cualquier empleado' }
    ],
    correctOption: 'B',
    explanation: 'La responsabilidad de las cuentas anuales recae sobre todos los administradores de la sociedad.'
  },
  {
    id: 9,
    text: "El resultado del ejercicio (beneficio o pérdida) se traslada al Balance dentro del:",
    options: [
      { id: 'A', text: 'Activo Corriente' },
      { id: 'B', text: 'Pasivo No Corriente' },
      { id: 'C', text: 'Patrimonio Neto' },
      { id: 'D', text: 'Realizable' }
    ],
    correctOption: 'C',
    explanation: 'El beneficio o pérdida forma parte de los fondos propios (Patrimonio Neto) hasta que se decide su reparto.'
  },
  {
    id: 10,
    text: "La unidad de medida para redactar las cuentas anuales en España es:",
    options: [
      { id: 'A', text: 'El Dólar' },
      { id: 'B', text: 'Cualquier moneda' },
      { id: 'C', text: 'El Euro' },
      { id: 'D', text: 'El gramo de oro' }
    ],
    correctOption: 'C',
    explanation: 'Las cuentas anuales deben expresarse en euros (o miles/millones de euros si la magnitud lo requiere).'
  },
  {
    id: 11,
    text: "El Estado de Flujos de Efectivo (EFE) informa sobre:",
    options: [
      { id: 'A', text: 'El valor de las máquinas' },
      { id: 'B', text: 'Las entradas y salidas de dinero en efectivo' },
      { id: 'C', text: 'El número de socios' },
      { id: 'D', text: 'Los impuestos pagados' }
    ],
    correctOption: 'B',
    explanation: 'El EFE explica de dónde ha venido el dinero y en qué se ha gastado durante el año.'
  },
  {
    id: 12,
    text: "¿Cuál es la función principal de la Auditoría de Cuentas?",
    options: [
      { id: 'A', text: 'Hacer la contabilidad de la empresa' },
      { id: 'B', text: 'Verificar que las cuentas expresan la imagen fiel' },
      { id: 'C', text: 'Vender los activos de la empresa' },
      { id: 'D', text: 'Gestionar los recursos humanos' }
    ],
    correctOption: 'B',
    explanation: 'Un auditor externo revisa las cuentas para dar una opinión técnica sobre su fiabilidad ante terceros.'
  }
];

export default function StatementsQuiz({ onTabChange, onFinish }: { onTabChange?: (tab: any) => void, onFinish?: (score: number) => void }) {
  return (
    <BaseQuiz 
      uaNumber={10}
      uaTitle="Las Cuentas Anuales"
      questions={QUESTIONS}
      icon={FileText}
      onTabChange={onTabChange}
      onFinish={onFinish}
      description="Verifica tu capacidad para cerrar el ciclo contable y elaborar los estados financieros oficiales."
    />
  );
}

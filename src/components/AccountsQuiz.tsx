import React from 'react';
import { Brain } from 'lucide-react';
import BaseQuiz, { QuizQuestion } from './BaseQuiz';

const QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    text: "¿Qué es una cuenta contable?",
    options: [
      { id: 'A', text: 'Un documento fiscal' },
      { id: 'B', text: 'Un concepto que agrupa elementos patrimoniales' },
      { id: 'C', text: 'Un tipo de empresa' }
    ],
    correctOption: 'B',
    explanation: 'Es un concepto abstracto que agrupa valores de la misma naturaleza.'
  },
  {
    id: 2,
    text: "¿Dónde se registran los aumentos en una cuenta de activo?",
    options: [
      { id: 'A', text: 'Haber' },
      { id: 'B', text: 'Debe' },
      { id: 'C', text: 'No se registran' }
    ],
    correctOption: 'B',
    explanation: 'Las cuentas de activo aumentan en el Debe.'
  },
  {
    id: 3,
    text: "¿Dónde se registran las disminuciones en una cuenta de activo?",
    options: [
      { id: 'A', text: 'Debe' },
      { id: 'B', text: 'Haber' },
      { id: 'C', text: 'En ambos' }
    ],
    correctOption: 'B',
    explanation: 'Las cuentas de activo disminuyen en el Haber.'
  },
  {
    id: 4,
    text: "¿Qué significa cargar una cuenta?",
    options: [
      { id: 'A', text: 'Anotar en el Haber' },
      { id: 'B', text: 'Anotar en el Debe' },
      { id: 'C', text: 'Eliminar la cuenta' }
    ],
    correctOption: 'B',
    explanation: 'Cargar o adeudar significa realizar una anotación en el Debe.'
  },
  {
    id: 5,
    text: "¿Qué significa abonar una cuenta?",
    options: [
      { id: 'A', text: 'Anotar en el Debe' },
      { id: 'B', text: 'Anotar en el Haber' },
      { id: 'C', text: 'Cerrar la cuenta' }
    ],
    correctOption: 'B',
    explanation: 'Abonar o acreditar significa realizar una anotación en el Haber.'
  },
  {
    id: 6,
    text: "¿Qué es el saldo de una cuenta?",
    options: [
      { id: 'A', text: 'El total del Debe' },
      { id: 'B', text: 'La diferencia entre Debe y Haber' },
      { id: 'C', text: 'El Haber' }
    ],
    correctOption: 'B',
    explanation: 'Es la diferencia entre la suma de las anotaciones de su Debe y su Haber.'
  },
  {
    id: 7,
    text: "¿Cuándo una cuenta tiene saldo deudor?",
    options: [
      { id: 'A', text: 'Cuando Haber > Debe' },
      { id: 'B', text: 'Cuando Debe > Haber' },
      { id: 'C', text: 'Cuando son iguales' }
    ],
    correctOption: 'B',
    explanation: 'El saldo es deudor si el Debe es superior al Haber.'
  },
  {
    id: 8,
    text: "¿Qué es un hecho contable?",
    options: [
      { id: 'A', text: 'Un suceso sin valor económico' },
      { id: 'B', text: 'Un hecho que afecta al patrimonio' },
      { id: 'C', text: 'Una decisión empresarial' }
    ],
    correctOption: 'B',
    explanation: 'Un hecho contable es cualquier suceso que afecta o puede afectar al patrimonio de la empresa.'
  },
  {
    id: 9,
    text: "¿Cuál es un hecho contable?",
    options: [
      { id: 'A', text: 'Contratar un trabajador' },
      { id: 'B', text: 'Pagar a un proveedor' },
      { id: 'C', text: 'Hacer una reunión' }
    ],
    correctOption: 'B',
    explanation: 'El pago a un proveedor implica una salida de dinero y una cancelación de deuda, afectando al patrimonio.'
  },
  {
    id: 10,
    text: "¿Qué tipo de hecho es retirar dinero del banco a caja?",
    options: [
      { id: 'A', text: 'Expansivo' },
      { id: 'B', text: 'Reductivo' },
      { id: 'C', text: 'Neutro' }
    ],
    correctOption: 'C',
    explanation: 'Es un hecho neutro (o permutativo) porque cambia la composición del activo pero no su valor total.'
  },
  {
    id: 11,
    text: "¿Qué es el libro mayor?",
    options: [
      { id: 'A', text: 'Un libro donde se registran las facturas' },
      { id: 'B', text: 'Un libro que recoge la historia de cada cuenta individual' },
      { id: 'C', text: 'Un listado de empleados' }
    ],
    correctOption: 'B',
    explanation: 'El Libro Mayor agrupa todas las anotaciones realizadas en una cuenta concreta a lo largo del ejercicio.'
  },
  {
    id: 12,
    text: "¿Qué principio obliga a que la suma del Debe sea igual a la del Haber en un asiento?",
    options: [
      { id: 'A', text: 'Principio de Prudencia' },
      { id: 'B', text: 'Principio de Partida Doble' },
      { id: 'C', text: 'Principio de Registro' }
    ],
    correctOption: 'B',
    explanation: 'La partida doble garantiza el equilibrio contable: no hay deudor sin acreedor.'
  }
];

export default function AccountsQuiz({ onTabChange, onFinish }: { onTabChange?: (tab: any) => void, onFinish?: (score: number) => void }) {
  return (
    <BaseQuiz 
      uaNumber={3}
      uaTitle="Las Cuentas Contables"
      questions={QUESTIONS}
      icon={Brain}
      onTabChange={onTabChange}
      onFinish={onFinish}
      description="Domina el funcionamiento de cargo, abono y saldos"
    />
  );
}


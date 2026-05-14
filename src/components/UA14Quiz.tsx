import React from 'react';
import BaseQuiz, { QuizQuestion } from './BaseQuiz';
import { UserPlus } from 'lucide-react';

const QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    text: "¿En qué consiste una ampliación de capital?",
    options: [
      { id: 'a', text: 'Reducir el capital social' },
      { id: 'b', text: 'Incrementar el capital social' },
      { id: 'c', text: 'Aumentar las deudas' },
      { id: 'd', text: 'Reducir los gastos' }
    ],
    correctOption: 'b',
    explanation: "Una ampliación de capital es cualquier incremento del capital social de una empresa.",
    category: "Conceptos"
  },
  {
    id: 2,
    text: "En una Sociedad Anónima (S.A.), el capital social se divide en:",
    options: [
      { id: 'a', text: 'Participaciones' },
      { id: 'b', text: 'Bonos' },
      { id: 'c', text: 'Acciones' },
      { id: 'd', text: 'Reservas' }
    ],
    correctOption: 'c',
    explanation: "El capital de las S.A. se divide en acciones, mientras que el de las S.L. se divide en participaciones.",
    category: "Conceptos"
  },
  {
    id: 3,
    text: "¿De qué depende principalmente el porcentaje de participación de un socio?",
    options: [
      { id: 'a', text: 'Sus ingresos' },
      { id: 'b', text: 'Sus gastos' },
      { id: 'c', text: 'Su aportación al capital' },
      { id: 'd', text: 'Su antigüedad' }
    ],
    correctOption: 'c',
    explanation: "La participación de cada socio es proporcional a su aportación al capital social.",
    category: "Estructura"
  },
  {
    id: 4,
    text: "¿Qué caracteriza a las acciones nominativas?",
    options: [
      { id: 'a', text: 'No tener titular identificado' },
      { id: 'b', text: 'Ser anónimas' },
      { id: 'c', text: 'Tener registrado el nombre del titular' },
      { id: 'd', text: 'No poder transmitirse' }
    ],
    correctOption: 'c',
    explanation: "Las acciones nominativas llevan el nombre del titular. Las participaciones en S.L. siempre son nominativas.",
    category: "Tipos"
  },
  {
    id: 5,
    text: "¿Qué significa una emisión de acciones \"a la par\"?",
    options: [
      { id: 'a', text: 'Precio inferior al valor nominal' },
      { id: 'b', text: 'Precio igual al valor nominal' },
      { id: 'c', text: 'Precio superior al valor nominal' },
      { id: 'd', text: 'Precio variable' }
    ],
    correctOption: 'b',
    explanation: "Emisión a la par significa que el precio de emisión coincide con el valor nominal de la acción.",
    category: "Emisión"
  },
  {
    id: 6,
    text: "¿Qué es la prima de emisión?",
    options: [
      { id: 'a', text: 'Un gasto financiero' },
      { id: 'b', text: 'Un impuesto sobre sociedades' },
      { id: 'c', text: 'Un importe adicional sobre el valor nominal' },
      { id: 'd', text: 'Una deuda con los socios' }
    ],
    correctOption: 'c',
    explanation: "Es el sobreprecio pagado por encima del valor nominal en una emisión \"sobre la par\".",
    category: "Emisión"
  },
  {
    id: 7,
    text: "Las acciones liberadas se caracterizan por:",
    options: [
      { id: 'a', text: 'No tener valor contable' },
      { id: 'b', text: 'Ser gratuitas para el socio (pagadas con reservas)' },
      { id: 'c', text: 'Estar financiadas total o parcialmente con reservas de la empresa' },
      { id: 'd', text: 'No existir en la normativa actual' }
    ],
    correctOption: 'c',
    explanation: "En las ampliaciones liberadas, los socios no desembolsan dinero; se cubren con reservas de la propia empresa.",
    category: "Tipos"
  },
  {
    id: 8,
    text: "¿Cuál es el objetivo principal del derecho de suscripción preferente?",
    options: [
      { id: 'a', text: 'Aumentar el capital automáticamente' },
      { id: 'b', text: 'Evitar la dilución de la participación de los socios antiguos' },
      { id: 'c', text: 'Reducir las reservas de la empresa' },
      { id: 'd', text: 'Eliminar a los accionistas minoritarios' }
    ],
    correctOption: 'b',
    explanation: "Permite a los socios actuales mantener su porcentaje de control y valor en la empresa ante una ampliación.",
    category: "Derechos"
  },
  {
    id: 9,
    text: "¿Qué recoge la cuenta (110) Prima de emisión?",
    options: [
      { id: 'a', text: 'El capital social total' },
      { id: 'b', text: 'El valor nominal de las acciones' },
      { id: 'c', text: 'El sobreprecio pagado por las acciones en una emisión sobre la par' },
      { id: 'd', text: 'Las deudas con acreedores' }
    ],
    correctOption: 'c',
    explanation: "La cuenta 110 registra el exceso del precio de emisión sobre el valor nominal.",
    category: "Cuentas"
  },
  {
    id: 10,
    text: "¿Qué tipo de cuenta es (194) Capital emitido pendiente de inscripción?",
    options: [
      { id: 'a', text: 'Permanente de pasivo' },
      { id: 'b', text: 'De activo corriente' },
      { id: 'c', text: 'Transitoria (se cancela al inscribir en el registro)' },
      { id: 'd', text: 'De gasto del ejercicio' }
    ],
    correctOption: 'c',
    explanation: "Es una cuenta puente que se utiliza durante el proceso y se cancela cuando la escritura llega al Registro Mercantil.",
    category: "Cuentas"
  },
  {
    id: 11,
    text: "En una ampliación con prima de emisión:",
    options: [
      { id: 'a', text: 'Todo el importe recibido va a capital social' },
      { id: 'b', text: 'La prima aumenta directamente el capital social' },
      { id: 'c', text: 'La prima se registra separadamente en una cuenta de reservas (patrimonio neto)' },
      { id: 'd', text: 'La prima no se registra contablemente' }
    ],
    correctOption: 'c',
    explanation: "El valor nominal va a Capital Social (100) y el sobreprecio a Prima de Emisión (110). Ambos son Patrimonio Neto.",
    category: "Contabilidad"
  },
  {
    id: 12,
    text: "El derecho de suscripción preferente permite al socio:",
    options: [
      { id: 'a', text: 'Vender sus acciones obligatoriamente' },
      { id: 'b', text: 'Mantener su porcentaje de participación en la empresa' },
      { id: 'c', text: 'Reducir su responsabilidad limitada' },
      { id: 'd', text: 'Evitar pagar las nuevas acciones' }
    ],
    correctOption: 'b',
    explanation: "Al suscribir acciones proporcionalmente, el socio mantiene su peso relativo en la toma de decisiones.",
    category: "Derechos"
  }
];

interface UA14QuizProps {
  onTabChange?: (tab: any) => void;
  onFinish?: (score: number) => void;
}

export default function UA14Quiz({ onTabChange, onFinish }: UA14QuizProps) {
  return (
    <BaseQuiz
      uaNumber={14}
      uaTitle="UA14: Ampliaciones de Capital"
      description="Demuestra tu dominio sobre las emisiones a la par, prima de emisión y derechos de suscripción."
      questions={QUESTIONS}
      icon={UserPlus}
      onTabChange={onTabChange}
      onFinish={onFinish}
    />
  );
}

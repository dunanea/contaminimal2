import React from 'react';
import { ShoppingCart } from 'lucide-react';
import BaseQuiz, { QuizQuestion } from './BaseQuiz';

/* 
  UA5: Compras y Gastos - Cuestionario
*/

const quizQuestions: QuizQuestion[] = [
  {
    id: 1,
    category: 'Estructura',
    text: "¿En qué grupo del Plan General Contable se registran las compras y gastos?",
    options: [
      { id: 'A', text: 'Grupo 3' },
      { id: 'B', text: 'Grupo 5' },
      { id: 'C', text: 'Grupo 6' },
      { id: 'D', text: 'Grupo 7' }
    ],
    correctOption: 'C',
    explanation: "El Grupo 6 del PGC recoge todas las compras de existencias y los gastos del ejercicio."
  },
  {
    id: 2,
    category: 'Definiciones',
    text: "¿Cuál de las siguientes opciones define correctamente una compra en contabilidad?",
    options: [
      { id: 'A', text: 'Un gasto que no genera valor' },
      { id: 'B', text: 'Adquisición de bienes para vender o producir' },
      { id: 'C', text: 'Un pago realizado exclusivamente en efectivo' },
      { id: 'D', text: 'Un ingreso diferido' }
    ],
    correctOption: 'B',
    explanation: "Las compras se refieren a la adquisición de mercaderías u otros bienes destinados a formar parte del proceso productivo o comercial."
  },
  {
    id: 3,
    category: 'Clasificación',
    text: "Las existencias se clasifican dentro del Balance como:",
    options: [
      { id: 'A', text: 'Activo no corriente' },
      { id: 'B', text: 'Pasivo corriente' },
      { id: 'C', text: 'Activo corriente' },
      { id: 'D', text: 'Patrimonio neto' }
    ],
    correctOption: 'C',
    explanation: "Las existencias son activos que la empresa espera realizar (vender o consumir) en el transcurso del ciclo normal de explotación, por lo que son Activo Corriente."
  },
  {
    id: 4,
    category: 'Clasificación',
    text: "Una empresa compra bombillas. ¿Cuándo se considera contablemente como 'Compra de mercaderías'?",
    options: [
      { id: 'A', text: 'Siempre que se compren bombillas' },
      { id: 'B', text: 'Solo si se pagan en efectivo en el momento' },
      { id: 'C', text: 'Si la actividad de la empresa es vender bombillas' },
      { id: 'D', text: 'Nunca, siempre es un gasto de suministros' }
    ],
    correctOption: 'C',
    explanation: "Si las bombillas son el objeto de venta de la empresa, son mercaderías. Si son para iluminar la oficina, serían un gasto de suministros."
  },
  {
    id: 5,
    category: 'Definiciones',
    text: "Desde un punto de vista contable, un gasto se define como:",
    options: [
      { id: 'A', text: 'Un incremento del activo de la empresa' },
      { id: 'B', text: 'Una inversión a largo plazo en maquinaria' },
      { id: 'C', text: 'Una disminución del patrimonio neto' },
      { id: 'D', text: 'Un ingreso extraordinario de capital' }
    ],
    correctOption: 'C',
    explanation: "Los gastos suponen decrementos en el patrimonio neto de la empresa, ya sea por salidda de activos o aumento de pasivos."
  },
  {
    id: 6,
    category: 'Clasificación',
    text: "¿Cuál de los siguientes elementos representa un gasto?",
    options: [
      { id: 'A', text: 'Compra de mercaderías (existencias)' },
      { id: 'B', text: 'Sueldos y salarios del personal' },
      { id: 'C', text: 'Compra de una furgoneta industrial' },
      { id: 'D', text: 'Aportación inicial del capital social' }
    ],
    correctOption: 'B',
    explanation: "El sueldo del personal es un consumo de recursos que no es almacenable ni recuperable, por lo que es un gasto puro del ejercicio."
  },
  {
    id: 7,
    category: 'Registro',
    text: "¿En qué parte de la cuenta se registran habitualmente las compras y los gastos?",
    options: [
      { id: 'A', text: 'Haber (derecha)' },
      { id: 'B', text: 'Debe (izquierda)' },
      { id: 'C', text: 'En la columna de Patrimonio' },
      { id: 'D', text: 'Solo en el Balance Final' }
    ],
    correctOption: 'B',
    explanation: "Por norma general, las cuentas de gastos (Grupo 6) nacen y aumentan por el DEBE."
  },
  {
    id: 8,
    category: 'Registro',
    text: "Si una compra se paga en efectivo en el momento, la contrapartida contable será:",
    options: [
      { id: 'A', text: 'Proveedores' },
      { id: 'B', text: 'Clientes' },
      { id: 'C', text: 'Caja, euros' },
      { id: 'D', text: 'Capital social' }
    ],
    correctOption: 'C',
    explanation: "El pago en efectivo implica una salida de dinero de la caja de la empresa, que se registra en la cuenta de Caja."
  },
  {
    id: 9,
    category: 'Registro',
    text: "Si una compra de mercaderías se realiza a crédito (pago aplazado), la cuenta utilizada como contrapartida es:",
    options: [
      { id: 'A', text: 'Caja' },
      { id: 'B', text: 'Bancos' },
      { id: 'C', text: 'Proveedores' },
      { id: 'D', text: 'Clientes' }
    ],
    correctOption: 'C',
    explanation: "La cuenta de Proveedores registra las deudas con suministradores de mercaderías y demás bienes del Grupo 6."
  },
  {
    id: 10,
    category: 'Especiales',
    text: "Un descuento comercial incluido en la propia factura de compra:",
    options: [
      { id: 'A', text: 'Se registra obligatoriamente como un ingreso' },
      { id: 'B', text: 'Aumenta el valor de la compra final' },
      { id: 'C', text: 'Reduce el importe de la cuenta de compra' },
      { id: 'D', text: 'Se ignora y no afecta al registro contable' }
    ],
    correctOption: 'C',
    explanation: "Los descuentos incluidos en factura no se contabilizan por separado, sino que minoran el precio de adquisición de la mercadería."
  },
  {
    id: 11,
    category: 'PGC',
    text: "¿Cuál de estas cuentas pertenece específicamente al subgrupo de compras?",
    options: [
      { id: 'A', text: 'Compras de mercaderías' },
      { id: 'B', text: 'Clientes' },
      { id: 'C', text: 'Capital social' },
      { id: 'D', text: 'Bancos e instituciones de crédito' }
    ],
    correctOption: 'A',
    explanation: "La cuenta de Compras de mercadoerías es la cuenta principal para registrar la adquisición de bienes destinados a la venta."
  },
  {
    id: 12,
    category: 'Registro',
    text: "¿Cuál es la contrapartida habitual de un gasto (ej: suministros o reparaciones)?",
    options: [
      { id: 'A', text: 'Ingresos por ventas' },
      { id: 'B', text: 'Cuentas de tesorería (Caja/Banco) o cuentas a pagar' },
      { id: 'C', text: 'Capital social' },
      { id: 'D', text: 'Variación de existencias' }
    ],
    correctOption: 'B',
    explanation: "Un gasto se paga al contado (Tesorería) o se deja a deber (Acreedores por prestaciones de servicios)."
  }
];

export default function PurchasesQuiz({ onTabChange, onFinish }: { onTabChange?: (tab: any) => void, onFinish?: (score: number) => void }) {
  return (
    <BaseQuiz 
      uaNumber={5}
      uaTitle="Compras y Gastos"
      questions={quizQuestions}
      icon={ShoppingCart}
      onTabChange={onTabChange}
      onFinish={onFinish}
      description="Fundamentos del registro de adquisiciones y gastos operativos"
    />
  );
}

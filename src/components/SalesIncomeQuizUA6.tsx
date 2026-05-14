import React from 'react';
import { ShoppingCart, TrendingUp } from 'lucide-react';
import BaseQuiz, { QuizQuestion } from './BaseQuiz';

/* 
  UA 6: Ventas e Ingresos - Cuestionario basado en el resumen PDF
*/

const quizQuestions: QuizQuestion[] = [
  {
    id: 1,
    category: 'Definiciones',
    text: "¿Cómo se definen los ingresos desde el punto de vista del Patrimonio Neto?",
    options: [
      { id: 'A', text: 'Son disminuciones del Patrimonio Neto' },
      { id: 'B', text: 'Son incrementos en el Patrimonio Neto resultantes de aumentos de activos sin contrapartida' },
      { id: 'C', text: 'Son únicamente las entradas de dinero en caja' },
      { id: 'D', text: 'Son aportaciones de los socios' }
    ],
    correctOption: 'B',
    explanation: "Contablemente, un ingreso supone un aumento del valor de la empresa al incrementar sus activos (o disminuir pasivos) sin que el dueño tenga que aportar más capital."
  },
  {
    id: 2,
    category: 'Reconocimiento',
    text: "¿Cuál es una condición necesaria para reconocer el ingreso por la venta de mercaderías?",
    options: [
      { id: 'A', text: 'Haber cobrado la totalidad de la venta' },
      { id: 'B', text: 'La transferencia de los riesgos y beneficios de la propiedad al comprador' },
      { id: 'C', text: 'Que el producto sea fabricado por la propia empresa' },
      { id: 'D', text: 'Que el beneficio sea superior al 50%' }
    ],
    correctOption: 'B',
    explanation: "Según el PGC y el resumen, los ingresos por ventas se reconocen cuando se han transferido los riesgos y beneficios inherentes a la propiedad."
  },
  {
    id: 3,
    category: 'Reconocimiento',
    text: "En la prestación de servicios, el ingreso se reconoce basándose en:",
    options: [
      { id: 'A', text: 'El contrato firmado al principio' },
      { id: 'B', text: 'El porcentaje de realización del servicio' },
      { id: 'C', text: 'La fecha de cobro de la factura' },
      { id: 'D', text: 'La opinión del gerente' }
    ],
    correctOption: 'B',
    explanation: "Para los servicios, el reconocimiento debe hacerse considerando el grado de avance o porcentaje de realización en la fecha de cierre."
  },
  {
    id: 4,
    category: 'PGC',
    text: "¿Qué grupo del Plan General de Contabilidad abarca las ventas y otros ingresos?",
    options: [
      { id: 'A', text: 'Grupo 1' },
      { id: 'B', text: 'Grupo 6' },
      { id: 'C', text: 'Grupo 7' },
      { id: 'D', text: 'Grupo 4' }
    ],
    correctOption: 'C',
    explanation: "El Grupo 7 del PGC recoge todas las cuentas relacionadas con ventas, prestaciones de servicios e ingresos de gestión y financieros."
  },
  {
    id: 5,
    category: 'Cuentas',
    text: "¿A qué cuenta se refieren las 'Ventas de mercaderías y servicios'?",
    options: [
      { id: 'A', text: 'Compras de mercaderías' },
      { id: 'B', text: 'Ventas de mercaderías' },
      { id: 'C', text: 'Ingresos financieros' },
      { id: 'D', text: 'Clientes' }
    ],
    correctOption: 'B',
    explanation: "Las cuentas del subgrupo 70 se utilizan para registrar las ventas de los bienes y servicios que constituyen la actividad principal de la empresa."
  },
  {
    id: 6,
    category: 'Valoración',
    text: "Los ingresos se valoran por el:",
    options: [
      { id: 'A', text: 'Precio de coste de los productos' },
      { id: 'B', text: 'Valor razonable de la contrapartida recibida' },
      { id: 'C', text: 'Valor nominal de la factura incluyendo impuestos' },
      { id: 'D', text: 'Valor que fije el mercado de valores' }
    ],
    correctOption: 'B',
    explanation: "Los ingresos se valoran por el valor razonable de la contrapartida recibida, deduciendo los descuentos y conceptos similares."
  },
  {
    id: 7,
    category: 'Valoración',
    text: "¿Se incluyen los impuestos relacionados con las operaciones (como el IVA) dentro del importe de los ingresos?",
    options: [
      { id: 'A', text: 'Sí, siempre' },
      { id: 'B', text: 'No, los impuestos no forman parte del ingreso' },
      { id: 'C', text: 'Solo si el cliente paga al contado' },
      { id: 'D', text: 'Depende del tamaño de la empresa' }
    ],
    correctOption: 'B',
    explanation: "Los tributos que gravan las operaciones de venta de bienes y prestación de servicios, como el IVA, no forman parte de los ingresos."
  },
  {
    id: 8,
    category: 'Registro',
    text: "Generalmente, las cuentas de ingresos se registran en el:",
    options: [
      { id: 'A', text: 'Debe' },
      { id: 'B', text: 'Haber' },
      { id: 'C', text: 'Activo' },
      { id: 'D', text: 'Cierre del balance únicamente' }
    ],
    correctOption: 'B',
    explanation: "Las cuentas de ingresos (Grupo 7) funcionan de forma inversa a las de gastos; nacen y aumentan por el HABER."
  },
  {
    id: 9,
    category: 'Ejemplos',
    text: "¿Cuál de los siguientes es un ejemplo de ingreso financiero?",
    options: [
      { id: 'A', text: 'Venta de productos terminados' },
      { id: 'B', text: 'Subvenciones del Estado' },
      { id: 'C', text: 'Dividendos de participaciones en otras empresas' },
      { id: 'D', text: 'Indemnizaciones de seguros' }
    ],
    correctOption: 'C',
    explanation: "Los dividendos e intereses de préstamos concedidos se clasifican como ingresos financieros (Subgrupo 76)."
  },
  {
    id: 10,
    category: 'Cuentas',
    text: "La cuenta de 'Otros ingresos de gestión' se utiliza para:",
    options: [
      { id: 'A', text: 'Vender las existencias acumuladas' },
      { id: 'B', text: 'Ingresos que no forman parte de la actividad principal, como arrendamientos' },
      { id: 'C', text: 'Registrar deudas de clientes' },
      { id: 'D', text: 'Pagar comisiones a vendedores' }
    ],
    correctOption: 'B',
    explanation: "El subgrupo 75 recoge ingresos accesorios a la actividad principal, como servicios de mediación o arrendamientos."
  },
  {
    id: 11,
    category: 'Registro',
    text: "¿Cómo se registra una devolución de ventas (Rappels o similares)?",
    options: [
      { id: 'A', text: 'En el Haber de la cuenta de ventas' },
      { id: 'B', text: 'En el Debe de una cuenta específica de devoluciones (Subgrupo 70)' },
      { id: 'C', text: 'Como un gasto en el Grupo 6' },
      { id: 'D', text: 'No se registra' }
    ],
    correctOption: 'B',
    explanation: "Las devoluciones y descuentos posteriores a la factura se registran en el Debe de cuentas específicas del subgrupo 70 (como la 708), funcionando como 'menos ingresos'."
  },
  {
    id: 12,
    category: 'Conceptos',
    text: "Los ingresos excepcionales (Grupo 77) se caracterizan por:",
    options: [
      { id: 'A', text: 'Ser la actividad principal de la empresa' },
      { id: 'B', text: 'Proceder de eventos inusuales o no recurrentes' },
      { id: 'C', text: 'Ser obligatorios todos los meses' },
      { id: 'D', text: 'No tener valor contable' }
    ],
    correctOption: 'B',
    explanation: "Los ingresos excepcionales son aquellos que no se esperan de forma recurrente, como beneficios por la venta de un terreno o indemnizaciones extraordinarias."
  }
];

export default function SalesIncomeQuizUA6({ onTabChange, onFinish }: { onTabChange?: (tab: any) => void, onFinish?: (score: number) => void }) {
  return (
    <BaseQuiz 
      uaNumber={6}
      uaTitle="Ventas e Ingresos"
      questions={quizQuestions}
      icon={TrendingUp}
      onTabChange={onTabChange}
      onFinish={onFinish}
      description="Evaluación sobre reconocimiento de ventas, ingresos y operativa del Grupo 7."
    />
  );
}

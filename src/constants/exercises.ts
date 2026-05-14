import { Exercise } from '../types';

export const PRELOADED_EXERCISES: Exercise[] = [
  {
    id: 'socy-ex-01',
    ua: 'UA11',
    title: 'Societaria I: Acuerdo y Emisión (Fundamentos)',
    difficulty: 'Fácil',
    level: 4,
    description: 'La junta general de "TecnoFuturo, S.A." acuerda la constitución de la sociedad con un capital de 100.000€, representado por 10.000 acciones de 10€ de valor nominal cada una. Se emiten a la par.',
    tasks: [
      '1. Registro del acuerdo de emisión: Cargar (190) Acciones emitidas y abonar (194) Capital emitido pendiente de inscripción por 100.000€.',
      '2. Explicación: ¿Por qué no usamos directamente la cuenta (100) Capital Social en este momento?'
    ],
    availableAccountCodes: ['190', '194', '100'],
    justification: 'En la constitución de una S.A., el Capital Social (100) solo puede figurar en el pasivo tras la inscripción de la escritura en el Registro Mercantil. Mientras tanto, usamos cuentas transitorias (190/194) que reflejan el estado del proceso legal. El capital suscrito es el compromiso de los socios, mientras que el desembolsado es el dinero efectivamente entregado.'
  },
  {
    id: 'socy-ex-02',
    ua: 'UA11',
    title: 'Societaria II: Suscripción con Prima y Desembolso Mínimo',
    difficulty: 'Medio',
    level: 4,
    description: 'Se constituye "Innova S.A." con capital de 200.000€. Las acciones se emiten al 110%. Según estatutos, los socios deben desembolsar el mínimo legal exigido por la LSC (25% del valor nominal) y el 100% de la prima de emisión, todo mediante transferencia bancaria.',
    tasks: [
      '1. Registro de la suscripción y desembolso: Cargar (572) Bancos por el dinero recibido, cargar (1034) Socios por desembolsos no exigidos por la parte pendiente, y abonar (190) Acciones emitidas por el total (nominal + prima).',
      '2. Cálculo: ¿Cuánto dinero entra en el banco? (25% de 200.000€ + 20.000€ de prima).'
    ],
    availableAccountCodes: ['572', '1034', '190', '194', '110'],
    justification: 'La Ley de Sociedades de Capital (LSC) exige un desembolso mínimo del 25% del valor nominal. Sin embargo, la prima de emisión (cuenta 110) debe desembolsarse íntegramente en el momento de la suscripción. Los "dividendos pasivos" son la parte del nominal que el socio aún no ha pagado, reflejada en la cuenta (1034) mientras el capital está pendiente de inscripción.'
  },
  {
    id: 'socy-ex-03',
    ua: 'UA11',
    title: 'Societaria III: Inscripción y Exigencia de Dividendos Pasivos',
    difficulty: 'Difícil',
    level: 4,
    description: 'Tras la inscripción de "Innova S.A." en el Registro Mercantil, la sociedad decide exigir a los socios el 50% de los desembolsos que estaban pendientes (reclasificar el derecho de cobro a exigido). El capital total nominal era de 200.000€ y estaba pendiente el 75% (150.000€).',
    tasks: [
      '1. Registro de la inscripción: Traspasar (194) a (100) y (110) por los importes totales.',
      '2. Reclasificación automática: Traspasar el saldo de (1034) a (1030).',
      '3. Exigencia del dividendo pasivo (50% de lo pendiente): Cargar (558) Socios por desembolsos exigidos y abonar (1030).'
    ],
    availableAccountCodes: ['100', '194', '110', '1030', '1034', '558'],
    justification: 'El proceso contable sigue fielmente los hitos legales: 1) Inscripción: El capital pasa a ser estatutario (100). 2) Reclasificación: El derecho sobre socios pasa de la cuenta de "pendiente de inscripción" (1034) a la ordinaria (1030). 3) Exigencia: Cuando el Consejo de Administración pide el dinero, el derecho de cobro pasa a ser exigible a corto plazo (558), reflejando un aumento de la liquidez potencial de la empresa.'
  },
  {
    id: 'socy-ex-04',
    ua: 'UA11',
    title: 'Societaria IV: Caso Integral (Emisión a Cobro Final)',
    difficulty: 'Difícil',
    level: 4,
    description: '"Sociedad Global, S.A." se constituye con: Capital 300.000€. Aportaciones: En efectivo (200.000€, desembolsado el 50%) y un Inmueble (100.000€, valorado en 40% Suelo y 60% Construcción). Tras 6 meses de actividad, se inscribe en el Registro y se cobra el 100% de lo pendiente en efectivo.',
    tasks: [
      '1. Acuerdo y Emisión inicial (Cuentas 190/194).',
      '2. Registro de aportaciones dinerarias parciales (572) y no dinerarias integrales (210, 211).',
      '3. Inscripción registral (Paso a cuenta 100).',
      '4. Exigencia y Cobro final de los dividendos pasivos pendientes por transferencia bancaria.'
    ],
    availableAccountCodes: ['100', '190', '194', '572', '210', '211', '1034', '1030', '558'],
    justification: 'Este caso integral muestra que las aportaciones no dinerarias (en especie) deben estar íntegramente desembolsadas en el momento de la constitución. El impacto en el Balance es claro: el Activo aumenta por los bienes y la tesorería, mientras el Patrimonio Neto crece por el Capital. Pero ojo: las cuentas (1030/1034) figuran en el Patrimonio Neto con signo negativo, minorando el Capital para mostrar el Patrimonio Neto Real.'
  },
  {
    id: 'ex-basic-01',
    ua: 'UA1',
    title: 'Iniciación: El Mecanismo del Debe y Haber',
    difficulty: 'Fácil',
    level: 1,
    description: 'La empresa inicia su actividad con 10.000€ en efectivo. Posteriormente, compramos una mesa de oficina por 400€ y pagamos en efectivo. Registre ambas operaciones en el libro diario.',
    tasks: [
      '1. Registro de la aportación inicial: 10.000€ en (570) Caja contra (100) Capital Social',
      '2. Registro de la compra de mobiliario: 400€ en (216) Mobiliario pagados mediante (570) Caja'
    ],
    availableAccountCodes: ['570', '100', '216'],
    justification: 'La aportación inicial de capital en efectivo aumenta el Activo (Caja 570) por el DEBE y aumenta el Patrimonio Neto (Capital Social 100) por el HABER. La compra de mobiliario cambia la composición del activo: aumenta un bien (Mobiliario 216) por el DEBE y disminuye el dinero en caja (570) por el HABER.'
  },
  {
    id: 'ex-basic-02',
    ua: 'UA1',
    title: 'Registro Contable Básico',
    difficulty: 'Fácil',
    level: 1,
    description: 'Registra las siguientes operaciones en el libro diario para practicar los asientos comunes de una empresa.',
    tasks: [
      'Compra de mercaderías por 1.000 € en efectivo',
      'Venta de mercaderías por 2.500 € al crédito',
      'Pago de alquiler por 500 € en efectivo',
      'Cobro de intereses por 200 € en efectivo'
    ],
    availableAccountCodes: ['600', '570', '430', '700', '621', '572', '769'],
    justification: '1. Compras (600) es un gasto, nace por el DEBE. 2. Ventas (700) es un ingreso, nacen por el HABER; el derecho (430) es Activo y va al DEBE. 3. Alquileres (621) es gasto (DEBE) y disminuye Caja (570) por el HABER. 4. Intereses (769) es ingreso (HABER) y aumenta Caja o Bancos (DEBE).'
  },
  {
    id: 'ex-02',
    ua: 'UA8',
    title: 'Compra con IVA',
    difficulty: 'Medio',
    level: 2,
    description: 'La sociedad compra mercaderías por valor de 1.000€ + 7% IGIC. El pago se realiza en efectivo.',
    tasks: ['Calcular el IGIC soportado', 'Registrar la compra de mercaderías', 'Registrar el pago'],
    availableAccountCodes: ['600', '4727', '570']
  },
  {
    id: 'ex-03',
    ua: 'UA8',
    title: 'Venta a Crédito',
    difficulty: 'Medio',
    level: 2,
    description: 'Vendemos mercaderías por 3.000€ + 7% IGIC. El cliente nos pagará dentro de 30 días.',
    tasks: ['Calcular el IGIC repercutido', 'Registrar el derecho de cobro', 'Realizar el asiento de venta'],
    availableAccountCodes: ['430', '700', '4777']
  },
  {
    id: 'ex-01',
    ua: 'UA11',
    title: 'Apertura de la Sociedad (Inmovilizado)',
    difficulty: 'Fácil',
    level: 3,
    includesAdvancedConcepts: true,
    description: 'Varios socios deciden montar una empresa. Aportan 20.000€ en una cuenta corriente bancaria y un local valorado en 150.000€. Según la normativa, se debe desglosar el valor del local: el 30% corresponde al valor del suelo (terrenos) y el 70% al valor de la construcción.',
    tasks: ['Calcular el valor del suelo (30% de 150.000€)', 'Calcular el valor de la construcción (70% de 150.000€)', 'Registrar el asiento de apertura con bancos, terrenos y construcciones', 'Asegurar que el Capital Social cuadra con el total aportado'],
    availableAccountCodes: ['572', '210', '211', '100']
  },
  {
    id: 'ex-ua4-global',
    ua: 'UA4',
    title: 'Supuesto Práctico Global (UA4)',
    difficulty: 'Difícil',
    level: 3,
    description: 'Constitución y operativa mensual de "La Casa del Libro, S.L.". Registra la constitución con 75.000€, compras por 2.000€, ventas por 4.000€, y la gestión de nóminas y suministros siguiendo el PGC. La empresa inicia con existencias valoradas en 15.000€.',
    tasks: [
      'Constitución: 50.000€ en banco, 10.000€ en caja y 15.000€ en existencias (300) contra Capital Social',
      'Compra mercaderías 2.000€ a crédito: Registra el gasto y deuda',
      'Venta mercaderías 4.000€: 2.000€ al contado (caja) y el resto a crédito (430)',
      'Pago de nóminas: Sueldo bruto 1.500€, S.S. acreedora 450€, IRPF 150€, Líquido por bancos',
      'Seguridad Social empresa: Registra el gasto de 500€ y la deuda con organismos S.S.',
      'Pago de transporte 100€ en efectivo: Registra el gasto y pago',
      'Pago de suministros (Luz) 200€ por banco',
      'Cobro de clientes por 1.200€ a través de transferencia bancaria',
      'Traspaso de fondos: Se mueven 2.000€ de la cuenta bancaria a la caja de la empresa'
    ],
    availableAccountCodes: ['570', '572', '100', '600', '400', '700', '430', '640', '642', '476', '465', '4751', '624', '628', '300', '610'],
    justification: 'Nota: Los gastos de transporte no forman parte de la cuenta (600), se registran en (624), aunque sí afectan a la base imponible de la operación. La cuenta (610) reflejará la variación de existencias al cierre.'
  },
  {
    id: 'ex-ua8-práctico',
    ua: 'UA8',
    title: 'Caso Práctico UA8: IGIC en "Comercial Canarias S.L."',
    difficulty: 'Medio',
    level: 2,
    description: 'La empresa realiza varias operaciones con IGIC del 7%: Compra mercaderías a crédito (2000€), venta al contado (3000€), pago alquiler por banco (1000€) y compra material oficina efectivo (200€).',
    tasks: [
      'Compra mercaderías crédito: Identifica el gasto, el IGIC y la deuda con proveedores',
      'Venta mercaderías contado: Registra el ingreso, el IGIC repercutido y el cobro en efectivo',
      'Pago alquiler oficina: Registra el gasto por arrendamiento, el IGIC y el pago por banco',
      'Compra material oficina: Registra el gasto diverso, el IGIC y el pago en efectivo',
      'Devolución venta anterior 500€: Ajusta el ingreso y el IGIC repercutido'
    ],
    availableAccountCodes: ['600', '4727', '400', '570', '700', '4777', '572', '621', '629', '430', '708']
  },
  {
    id: 'ex-ua2-apolo-asientos',
    ua: 'UA2',
    title: 'UA2: Inicio Actividad - Apolo, S.L.',
    difficulty: 'Fácil',
    level: 1,
    description: 'La empresa Apolo, S.L. inicia su actividad con aportaciones de los socios y primeras gestiones de tesorería e inmovilizado. Registre los asientos de apertura y las operaciones iniciales.',
    tasks: [
      '1. Los socios aportan 10.000 € en efectivo (Caja)',
      '2. Se ingresa en el banco 8.000 € de la caja',
      '3. Se compra mobiliario por 1.500 €, pagando por banco',
      '4. Se compra un ordenador por 2.000 €, se paga la mitad por banco y el resto queda pendiente de pago (Cta. 523)',
      '5. Se paga la mitad de la deuda del ordenador (500 €) por banco'
    ],
    availableAccountCodes: ['100', '570', '572', '216', '217', '523']
  },
  {
    id: 'ex-ua6-arcoiris',
    ua: 'UA8',
    title: 'Caso Práctico UA8: Arcoiris, S.L.',
    difficulty: 'Medio',
    level: 2,
    description: 'Registra las operaciones de la empresa Arcoiris S.L. del mes de enero: ventas al contado y crédito, compras de suministros y inmovilizado, y cobros/pagos pendientes.',
    tasks: [
      '01/01: Aportación inicial del empresario: 7.000€ en efectivo',
      '20/01: Venta 600€ (+ 7% IGIC) efectivo: Determina el ingreso y el cobro',
      '21/01: Compra folios 60€ efectivo: Registra el gasto de material de oficina (Otros servicios) y el pago',
      '22/01: Venta 3.000€ (+ 7% IGIC) (500€ efec., resto crédito): Identifica el ingreso y las formas de cobro',
      '23/01: Compra mercaderías 6.000€ (+ 7% IGIC) efectivo: Registra la compra, el IGIC suportado y la salida de caja',
      '24/01: Venta 570€ (+ 7% IGIC) efectivo: Registra la operación de venta al contado con el impuesto',
      '25/01: Archivador 550€ (+ 7% IGIC) banco: Registra la inversión en mobiliario, el IGIC y el pago',
      '26/01: Cobro cliente 2.500€ (IVA inc. o IGIC inc. según caso) banco: Refleja la entrada de dinero y la cancelación del derecho de cobro',
      '27/01: Venta crédito 3.200€ (+ 7% IGIC): Registra el ingreso, el IGIC repercutido y el derecho de cobro contra el cliente',
      '28/01: Publicidad 250€ (+ 7% IGIC) banco: Registra el gasto publicitario, el IGIC y el pago'
    ],
    availableAccountCodes: ['570', '100', '700', '629', '430', '600', '572', '216', '627', '4727', '4777']
  },
  {
    id: 'ex-ua6-apolo',
    ua: 'UA8',
    title: 'Caso Práctico UA8: Apolo, S.L.',
    difficulty: 'Medio',
    level: 1,
    description: 'Apertura y primeras operaciones de la empresa Apolo, S.L. Registro de capital, compras de activos and mercaderías, y primeras ventas.',
    tasks: [
      '01/01: Capital 30.000€ (15.000€ banco y 15.000€ caja): Registra la aportación inicial de los socios',
      'Compra mercadería 2.000€ (+ 7% IGIC) contado: Identifica la compra, el IGIC y el pago en efectivo',
      'Pago alquiler 500€ (+ 7% IGIC) contado: Registra el gasto de arrendamiento, el IGIC y la salida de caja',
      'Factura luz/agua 300€ (+ 7% IGIC) banco: Registra el consumo de suministros, el IGIC y el pago bancario',
      'Venta mercadería 4.500€ (+ 7% IGIC) a crédito: Registra el ingreso, el IGIC y el derecho frente al cliente',
      'Compra ordenador 3.000€ (+ 7% IGIC) (1.500€ efec., resto C.P.): Registra la inversión, el IGIC y la deuda a corto plazo',
      'Compra vehículo 6.200€ (+ 7% IGIC) (1.800€ banco, resto L.P.): Registra la inversión, el IGIC y la deuda a largo plazo',
      'Compra material oficina 100€ (+ 7% IGIC) contado: Identifica el gasto, el IGIC y el pago'
    ],
    availableAccountCodes: ['572', '100', '600', '570', '621', '430', '217', '523', '218', '170', '173', '628', '700', '629', '4727', '4777']
  },
  {
    id: 'ex-ua7-delta',
    ua: 'UA7',
    title: 'Regularización: Delta, S.L.',
    difficulty: 'Fácil',
    level: 1,
    description: 'La empresa Delta, S.L. presenta existencias iniciales de 30.000€ y finales de 40.000€. Registra la variación de existencias al cierre.',
    tasks: [
      'Baja de existencias iniciales: Ajusta el valor del almacén al inicio',
      'Alta de existencias finales: Registra el valor del almacén al cierre'
    ],
    availableAccountCodes: ['610', '300'],
    justification: '💡 La cuenta (610) puede presentar saldo deudor o acreedor según la variación de existencias (Existencias Finales - Existencias Iniciales).'
  },
  {
    id: 'ex-ua7-arco',
    ua: 'UA7',
    title: 'Productos Semiterminados: El Arco, S.L.',
    difficulty: 'Medio',
    level: 2,
    description: 'Registro de la variación de existencias de productos semiterminados: Iniciales 18.000€, Finales 22.000€.',
    tasks: [
      'Baja de existencias iniciales: Ajusta el producto semiterminado al inicio',
      'Alta de existencias finales: Registra el producto semiterminado al cierre'
    ],
    availableAccountCodes: ['711', '340']
  },
  {
    id: 'ex-ua7-valoracion',
    ua: 'UA7',
    title: 'Valoración: Arcoiris, S.L.',
    difficulty: 'Medio',
    level: 2,
    description: 'Determinar y registrar el coste de producción de sillas: Materias primas (15.000€), Mano de obra (8.000€), C. Indirectos (5.000€).',
    tasks: [
      'Cálculo y registro del coste de producción (28.000€)'
    ],
    availableAccountCodes: ['350', '712']
  },
  {
    id: 'ex-ua7-deterioro',
    ua: 'UA7',
    title: 'Deterioro: Alimentos, S.L.',
    difficulty: 'Medio',
    level: 2,
    description: 'Identificado deterioro en existencias de frutas por 2.500€. Registra la provisión y posible reversión del año anterior (1.000€).',
    tasks: [
      'Baja deterioro año anterior: Cancela la corrección de valor previa',
      'Registro nuevo deterioro: Reconoce la pérdida de valor reversible actual'
    ],
    availableAccountCodes: ['693', '390', '793']
  },
  {
    id: 'ex-ua7-barca',
    ua: 'UA7',
    title: 'Supuesto Completo: La Barca, S.L.',
    difficulty: 'Difícil',
    level: 3,
    description: 'Ciclo completo: Apertura con capital y mercaderías, compras, ventas, alquiler, salarios y regularización final de existencias.',
    tasks: [
      '01/01: Apertura: Registra el asiento inicial: 50.000€ bancos, 10.000€ caja, 12.000€ mercaderías contra Capital Social',
      'Compra mercaderías crédito: Compra por 8.000€ con pago aplazado. Registra el gasto y la deuda con el proveedor',
      'Venta mercaderías crédito: Venta por 15.000€ a cobrar a 30 días. Registra el ingreso y el derecho de cobro',
      'Pago alquiler banco: Pago de 1.200€ por transferencia. Registra el gasto por arrendamiento y la salida de bancos',
      'Compra impresora: Compra de mobiliario por 800€ con pago aplazado (C.P.). Identifica la inversión y la deuda',
      'Pago salarios banco: Registra el gasto de personal por 3.000€ y el pago por transferencia bancaria',
      'Regularización: Baja iniciales: Ajusta el almacén dando de baja las existencias iniciales de 12.000€',
      'Regularización: Alta finales: Registra las existencias al cierre valoradas en 17.000€'
    ],
    availableAccountCodes: ['572', '570', '300', '100', '600', '700', '400', '430', '621', '217', '523', '640', '610']
  },
  {
    id: 'ex-ua9-software',
    ua: 'UA9',
    title: 'Derechos de Cobro: TechSoluciones S.A.',
    difficulty: 'Medio',
    level: 4,
    description: 'La empresa TechSoluciones S.A. presta un servicio de mantenimiento de servidores durante el mes de mayo. El 31 de mayo emite factura por 2.500€ (+ 7% IGIC) con vencimiento a 30 días.',
    tasks: [
      'Identifica y registra el nacimiento del derecho de cobro al emitir la factura',
      'Registra el ingreso por la prestación de servicios',
      'Registra el cobro de la factura el 15 de junio por banco (Base + IGIC)'
    ],
    availableAccountCodes: ['430', '705', '572', '4777'],
    quiz: [
      {
        id: 'q1-software',
        question: '¿En qué momento nace el derecho de cobro?',
        options: ['Cuando se firma el contrato', 'Cuando se presta el servicio', 'Cuando se cobra'],
        correctAnswer: 1,
        explanation: 'El derecho de cobro nace cuando se cumple la obligación de prestación del servicio, independientemente de cuándo se pague.'
      },
      {
        id: 'q2-software',
        question: '¿Cómo se clasificaría este derecho en el balance en el momento de la factura?',
        options: ['Activo no corriente', 'Activo corriente'],
        correctAnswer: 1,
        explanation: 'Dado que el plazo es de 30 días (inferior a un año), es un Activo Corriente.'
      },
      {
        id: 'q3-software',
        question: 'Cuando el cliente paga finalmente el 15 de junio:',
        options: ['Se mantiene el derecho', 'Se transforma en ingreso', 'Se cancela el derecho de cobro'],
        correctAnswer: 2,
        explanation: 'El ingreso ya se reconoció en mayo. Al cobrar, el derecho de cobro desaparece (se cancela) y se convierte en tesorería.'
      }
    ]
  },
  {
    id: 'ex-ua9-prestamo',
    ua: 'UA9',
    title: 'Préstamo al Personal: Construcciones Ávila',
    difficulty: 'Medio',
    level: 4,
    description: 'El 15 de enero, la empresa concede un préstamo de 5.000€ a un empleado por transferencia bancaria. Se acuerda la devolución en cuotas de 500€ mensuales a descontar de la nómina.',
    tasks: [
      'Registra la concesión del préstamo al empleado',
      'Identifica la naturaleza no comercial del derecho de cobro',
      'Registra el cobro de la primera cuota (reducción del crédito) supeditada a la nómina'
    ],
    availableAccountCodes: ['544', '572', '465', '640'],
    quiz: [
      {
        id: 'q1-prestamo',
        question: '¿Cuál es la naturaleza de este derecho de cobro?',
        options: ['Comercial', 'No comercial'],
        correctAnswer: 1,
        explanation: 'No proviene de la venta de productos o servicios típicos de la actividad (construcción), sino de una operación financiera con un empleado.'
      },
      {
        id: 'q2-prestamo',
        question: '¿Qué valor tendrá el derecho de cobro en el balance tras el pago de la nómina de marzo (2 cuotas pagadas)?',
        options: ['5.000 €', '4.500 €', '4.000 €'],
        correctAnswer: 2,
        explanation: '5.000 (inicial) - 500 (febrero) - 500 (marzo) = 4.000 € pendientes.'
      },
      {
        id: 'q3-prestamo',
        question: '¿Qué documento justifica legalmente este derecho de cobro?',
        options: ['Factura', 'Contrato/acuerdo de préstamo', 'Albarán'],
        correctAnswer: 1,
        explanation: 'Los préstamos se formalizan mediante un contrato o acuerdo privado, no mediante facturas.'
      }
    ]
  },
  {
    id: 'ex-ua10-liquidacion',
    ua: 'UA10',
    title: 'Liquidación de Impuesto sobre Sociedades: Alpha S.A.',
    difficulty: 'Medio',
    level: 4,
    description: 'La empresa Alpha S.A. presenta un resultado contable antes de impuestos de 100.000€. No existen diferencias permanentes ni temporarias. Se han realizado pagos a cuenta por 15.000€. El tipo impositivo es del 25%.',
    tasks: [
      'Calcula el gasto por impuesto de sociedades (cuota íntegra)',
      'Identifica y registra la aplicación de las retenciones y pagos a cuenta',
      'Registra la deuda final pendiente con la Hacienda Pública'
    ],
    availableAccountCodes: ['6300', '473', '4752']
  },
  {
    id: 'ex-ua10-diferencias',
    ua: 'UA10',
    title: 'Impuesto sobre Sociedades: Diferencias Temporarias',
    difficulty: 'Difícil',
    level: 4,
    description: 'La sociedad Beta S.L. tiene un resultado contable de 200.000€. Ha pagado una multa de 5.000€ (no deducible) y existe un exceso de amortización contable sobre la fiscal de 4.000€. El tipo impositivo es del 25%.',
    tasks: [
      'Calcula la base imponible del impuesto',
      'Registra el activo por diferencias temporarias deducibles generado por la amortización',
      'Registra el gasto por impuesto corriente y la cuota líquida a pagar'
    ],
    availableAccountCodes: ['6300', '4740', '4752', '6301']
  },
  {
    id: 'ex-ua11-constitucion',
    ua: 'UA11',
    title: 'UA11: Constitución de Sociedad Anónima',
    difficulty: 'Medio',
    level: 4,
    description: 'Varios socios constituyen "Innova Market, S.A." con un capital de 60.000€. Los socios aportan el capital íntegramente por banco. Adicionalmente, se pagan 1.200€ al contado (banco) por gastos de notaría y registro mercantil.',
    tasks: [
      'Registrar la emisión de acciones y su suscripción (Cuentas 190 y 194)',
      'Contabilizar la aportación dineraria de los socios en la cuenta bancaria',
      'Registrar la inscripción en el registro mercantil (Traspaso a cuenta 100)',
      'Contabilizar los gastos de constitución cargándolos a Reservas Voluntarias (113)'
    ],
    availableAccountCodes: ['100', '113', '190', '194', '572']
  },
  {
    id: 'ex-ua12-beneficios',
    ua: 'UA12',
    title: 'UA12: Aplicación del Beneficio',
    difficulty: 'Fácil',
    level: 3,
    description: 'La empresa "Global S.A." obtuvo un beneficio al cierre de 10.000€ (Cuenta 129). La Junta General aprueba la distribución: 1.000€ a Reserva Legal, 4.000€ a Reservas Voluntarias y el resto a Dividendos.',
    tasks: [
      'Cargar la cuenta de Resultados por el beneficio total (10.000€)',
      'Dotar la Reserva Legal por el 10% obligatorio (1.000€)',
      'Asignar 4.000€ a Reservas Voluntarias (Cuenta 113)',
      'Reconocer la deuda por dividendos con los socios (5.000€)'
    ],
    availableAccountCodes: ['129', '112', '113', '526', '572', '100'],
    initialBalances: [
      { code: '129', debit: 0, credit: 10000 },
      { code: '572', debit: 110000, credit: 0 },
      { code: '100', debit: 0, credit: 100000 }
    ]
  },
  {
    id: 'ex-ua14-ampliacion-completa',
    ua: 'UA14',
    title: 'UA14: Ciclo de Ampliación Completo',
    difficulty: 'Difícil',
    level: 4,
    description: 'La sociedad "Expansión S.A." realiza una ampliación de capital emitiendo acciones con prima. 1. Acuerdo de ampliación de 100.000€ nominales y 20.000€ de prima. 2. Suscripción y desembolso: se cobra por banco 60.000€ del nominal y el 100% de la prima, quedando el resto pendiente. 3. Inscripción: se registra la escritura en el Registro Mercantil. 4. Reclasificación: se ajusta contablemente el capital pendiente tras la inscripción.',
    tasks: [
      '1. Emisión: Acuerdo de ampliación por el valor total (Acciones emitidas vs Capital emitido p.i.)',
      '2. Desembolso: Cobro del desembolso parcial + 100% prima, y registro de socios por desembolsos no exigidos (1034)',
      '3. Inscripción: Traspaso a Capital Social (100) y Prima de Emisión (110) tras registro legal',
      '4. Reclasificación: Ajuste técnico de la cuenta de socios (1030 a 1034) tras la inscripción'
    ],
    availableAccountCodes: ['100', '110', '190', '194', '572', '1034', '1030']
  },
  {
    id: 'ex-ua11-completa',
    ua: 'UA11',
    title: 'UA11: Ciclo de Constitución Completo',
    difficulty: 'Difícil',
    level: 4,
    description: 'Realice el ciclo contable completo de la constitución de la sociedad "Nueva Era S.A." con un capital de 100.000€. Se acuerda la emisión, las aportaciones (parte dineraria y parte en especie), la inscripción y la posterior exigencia de los dividendos pasivos.',
    tasks: [
      '1. Emisión: Acuerdo de constitución por 100.000€',
      '2. Suscripción Dineraria: Los socios aportan 50.000€. Ingresan 25.000€ en banco y dejan 25.000€ pendientes',
      '3. Suscripción No Dineraria: Un socio aporta un local por valor de 50.000€ (Terrenos 20.000€, Construcciones 30.000€)',
      '4. Inscripción: Se registra la escritura definitiva en el Registro Mercantil (100.000€)',
      '5. Reclasificación: Tras la inscripción, se reclasifica el capital pendiente a la cuenta definitiva (25.000€)',
      '6. Exigencia: La empresa exige formalmente el pago de los desembolsos pendientes (25.000€)',
      '7. Cobro: Se recibe el total de los desembolsos exigidos por transferencia bancaria (25.000€)'
    ],
    availableAccountCodes: ['100', '190', '194', '572', '1034', '210', '211', '1030', '558']
  },
  {
    id: 'ex-ua12-distribucion',
    ua: 'UA12',
    title: 'UA12: Distribución del Beneficio',
    difficulty: 'Medio',
    level: 3,
    description: 'La sociedad "Almacenes del Sur S.A." ha cerrado el ejercicio con un beneficio neto de 50.000€. La Junta General aprueba la siguiente distribución: 1. Dotar la Reserva Legal por el mínimo establecido (10%). 2. Repartir un dividendo de 15.000€ entre los socios. 3. El resto del beneficio se destinará a Reservas Voluntarias. Registre el asiento de distribución y el posterior pago de dividendos.',
    tasks: [
      '1. Distribución: Traspaso del saldo de la cuenta (129) a las distintas aplicaciones del beneficio (Reservas y Dividendos)',
      '2. Pago: Liquidación de la deuda con los socios (526) mediante transferencia bancaria'
    ],
    availableAccountCodes: ['129', '112', '113', '526', '572', '100'],
    initialBalances: [
      { code: '129', debit: 0, credit: 50000 },
      { code: '572', debit: 200000, credit: 0 },
      { code: '100', debit: 0, credit: 150000 }
    ]
  },
  {
    id: 'ex-ua12-saneamiento',
    ua: 'UA12',
    title: 'UA12: Saneamiento y Aplicación',
    difficulty: 'Difícil',
    level: 4,
    description: 'La empresa "Textiles S.A." obtiene un beneficio de 20.000€. Sin embargo, arrastra pérdidas del ejercicio anterior por valor de 8.000€. Se acuerda: 1. Compensar las pérdidas de ejercicios anteriores. 2. Del beneficio restante, dotar el 10% a Reserva Legal. 3. Repartir el resto a partes iguales entre Reservas Voluntarias y Dividendos.',
    tasks: [
      '1. Compensación: Traspaso del beneficio necesario para sanear la cuenta (121) desde el resultado del ejercicio (129)',
      '2. Aplicación: Distribución del remanente de beneficios a Reservas y Dividendos'
    ],
    availableAccountCodes: ['129', '121', '112', '113', '526', '572', '100'],
    initialBalances: [
      { code: '129', debit: 0, credit: 20000 },
      { code: '121', debit: 8000, credit: 0 },
      { code: '572', debit: 112000, credit: 0 },
      { code: '100', debit: 0, credit: 100000 }
    ]
  },
  {
    id: 'ex-ua6-horizonte',
    ua: 'UA6',
    title: 'Caso Práctico UA6: Librería Horizonte, S.L.',
    difficulty: 'Medio',
    level: 2,
    description: 'La empresa inicia su actividad con un Patrimonio Neto de 7.000 € y realiza varias operaciones de ventas y cobros: ventas al contado y a crédito, cobros bancarios, ingresos extraordinarios y devoluciones.',
    tasks: [
      '0. Asiento de Apertura: Aportación inicial de los socios por 7.000 € depositados en la cuenta bancaria de la empresa.',
      '1. Venta de mercaderías por 3.000 € cobradas en efectivo (Caja): Registra el ingreso y el cobro al contado',
      '2. Venta de mercaderías por 4.500 € a crédito al cliente: Registra el ingreso y el derecho de cobro',
      '3. El cliente anterior paga posteriormente 2.000 € mediante transferencia bancaria: Refleja la entrada de dinero y la disminución de la deuda del cliente',
      '4. La empresa recibe un ingreso extraordinario de 300 € directamente en banco: Registra el ingreso de gestión no habitual',
      '5. Un cliente devuelve mercancías por valor de 500 €, reduciendo su deuda pendiente: Ajusta el ingreso y el derecho de cobro'
    ],
    availableAccountCodes: ['100', '570', '572', '430', '700', '778', '708'],
    justification: '¡Hola! Entiendo perfectamente el reto. Registrar estas operaciones en el Libro Diario requiere aplicar el principio de partida doble:\n\n0. Apertura: (572) Bancos 7.000 a (100) Capital Social 7.000 (Patrimonio Neto inicial).\n1. Venta al contado: (570) Caja 3.000 (Activo aumenta) a (700) Ventas 3.000 (Ingreso).\n2. Venta a crédito: (430) Clientes 4.500 (Derecho aumenta) a (700) Ventas 4.500 (Ingreso).\n3. Cobro por banco: (572) Bancos 2.000 (Activo aumenta) a (430) Clientes 2.000 (Derecho disminuye).\n4. Ingreso extraordinario: (572) Bancos 300 (Activo aumenta) a (778) Ingresos excepcionales 300 (Ingreso de gestión no habitual).\n5. Devolución de ventas: (708) Devoluciones de ventas 500 (Menor ingreso por el DEBE, según PGC) a (430) Clientes 500 (Disminuye deuda pendiente).'
  },
  {
    id: 'ex-ua13-financiacion',
    ua: 'UA13',
    title: 'UA13: Gestión de Financiación',
    difficulty: 'Medio',
    level: 3,
    description: 'La empresa "Finanzas S.A." realiza diversas operaciones para captar recursos: 1. Aportación inicial de socios de 20.000€ en efectivo. 2. Obtención de un préstamo bancario a largo plazo de 50.000€. 3. Pago del primer recibo de intereses por 1.000€. 4. Devolución de 10.000€ del principal del préstamo. 5. Compra de mercaderías a crédito por 5.000€ (+ 7% IGIC). 6. Recepción de una subvención no reintegrable de 3.000€.',
    tasks: [
      '1. Capital: Registro de la aportación dineraria de los socios',
      '2. Préstamo: Entrada de fondos por deuda a largo plazo con entidades de crédito',
      '3. Gastos Financieros: Registro del pago de intereses bancarios',
      '4. Amortización: Pago parcial del capital del préstamo',
      '5. Crédito Comercial: Compra de existencias con pago aplazado al proveedor (+ 7% IGIC)',
      '6. Subvención: Reconocimiento y cobro de la ayuda pública'
    ],
    availableAccountCodes: ['100', '170', '662', '600', '400', '740', '4708', '130', '129', '572', '570', '4727'],
    initialBalances: []
  },
  {
    id: 'ex-ua15-concesion',
    ua: 'UA15',
    title: 'UA15: Concesión de Préstamo',
    difficulty: 'Fácil',
    level: 1,
    description: 'La empresa ABC S.L. recibe el 01/01/2024 un préstamo bancario de 10.000 € a corto plazo. Se pide registrar el asiento de concesión del préstamo.',
    tasks: [
      '1. Registro de la entrada de dinero en bancos (572)',
      '2. Registro de la deuda a corto plazo con entidades de crédito (520)'
    ],
    availableAccountCodes: ['572', '520']
  },
  {
    id: 'ex-ua15-pago-cuota',
    ua: 'UA15',
    title: 'UA15: Pago de Cuota',
    difficulty: 'Medio',
    level: 2,
    description: 'La empresa paga una cuota de préstamo de 1.200 €, desglosada en: 1.000 € de devolución de capital y 200 € de intereses.',
    tasks: [
      '1. Amortización de la deuda (520)',
      '2. Registro del gasto financiero (662)',
      '3. Salida de fondos por banco (572)'
    ],
    availableAccountCodes: ['520', '662', '572'],
    initialBalances: [
      { code: '520', debit: 0, credit: 10000 },
      { code: '572', debit: 15000, credit: 0 }
    ]
  },
  {
    id: 'ex-ua15-reclasificacion',
    ua: 'UA15',
    title: 'UA15: Reclasificación del Préstamo',
    difficulty: 'Medio',
    level: 2,
    description: 'Una empresa tiene un préstamo a largo plazo por 20.000 €, de los cuales 5.000 € vencen en el próximo año. Registra la reclasificación a corto plazo.',
    tasks: [
      '1. Traspaso de la deuda a largo plazo (170) a la cuenta de corto plazo (520)'
    ],
    availableAccountCodes: ['170', '520'],
    initialBalances: [
      { code: '170', debit: 0, credit: 20000 }
    ]
  },
  {
    id: 'ex-ua15-gastos-apertura',
    ua: 'UA15',
    title: 'UA15: Gastos Financieros (Apertura)',
    difficulty: 'Medio',
    level: 2,
    description: 'La empresa paga una comisión bancaria de 300 € por la formalización de un préstamo. Registra el gasto financiero correspondiente.',
    tasks: [
      '1. Contabilizar el gasto en la cuenta (669) Otros gastos financieros',
      '2. Salida de dinero por bancos'
    ],
    availableAccountCodes: ['669', '572'],
    initialBalances: [
      { code: '572', debit: 1000, credit: 0 }
    ]
  },
  {
    id: 'ex-ua15-poliza-credito',
    ua: 'UA15',
    title: 'UA15: Póliza de Crédito',
    difficulty: 'Difícil',
    level: 3,
    description: 'La empresa dispone de 5.000 € de una póliza de crédito. Posteriormente paga 100 € de intereses por la parte dispuesta.',
    tasks: [
      '1. Registro de la disposición del crédito (5201)',
      '2. Registro del pago de los intereses'
    ],
    availableAccountCodes: ['572', '5201', '662'],
    initialBalances: [
      { code: '572', debit: 2000, credit: 0 }
    ]
  },
  {
    id: 'ex-ua15-caso-completo',
    ua: 'UA15',
    title: 'UA15: Caso Completo (Préstamo)',
    difficulty: 'Difícil',
    level: 4,
    description: 'La empresa recibe un préstamo de 15.000 € a L/P. Datos: 1. Comisión 200€. 2. Pago intereses 500€. 3. Devolución capital 3.000€. 4. Al cierre reclasifica 4.000€.',
    tasks: [
      '1. Registro inicial y comisión',
      '2. Pago de intereses bancarios',
      '3. Devolución de capital',
      '4. Reclasificación a corto plazo'
    ],
    availableAccountCodes: ['572', '170', '520', '662', '669'],
    initialBalances: [
      { code: '572', debit: 5000, credit: 0 }
    ]
  },
  {
    id: 'ex-ua16-registro-inicial',
    ua: 'UA16',
    title: 'UA16: Registro Inicial de Leasing',
    difficulty: 'Fácil',
    level: 2,
    description: 'La empresa ABC S.A. firma un contrato de leasing el 01/01 por una máquina valorada en 30.000 €. El contrato dura 3 años.',
    tasks: [
      'Reconocimiento del activo (Inmovilizado material)',
      'Registro de la deuda a largo plazo (174) y corto plazo (524)'
    ],
    availableAccountCodes: ['213', '174', '524']
  },
  {
    id: 'ex-ua16-pago-cuota',
    ua: 'UA16',
    title: 'UA16: Pago de Cuota de Leasing',
    difficulty: 'Medio',
    level: 3,
    description: 'Pago de cuota mensual de 1.200 €: 1.000 € capital, 200 € intereses. IVA 21% sobre el total.',
    tasks: [
      'Cargar la deuda a corto plazo (1.000 €)',
      'Registrar el gasto financiero (200 €)',
      'Registrar el IVA soportado (21% de 1.200 €)',
      'Registrar el pago total por banco'
    ],
    availableAccountCodes: ['524', '662', '472', '572'],
    initialBalances: [
      { code: '572', debit: 5000, credit: 0 }
    ]
  },
  {
    id: 'ex-ua16-amortizacion',
    ua: 'UA16',
    title: 'UA16: Amortización de Bien en Leasing',
    difficulty: 'Medio',
    level: 3,
    description: 'La empresa amortiza la máquina de 30.000 € adquirida por leasing en 5 años de vida útil (lineal).',
    tasks: [
      'Registro de la dotación a la amortización anual (30.000 / 5)'
    ],
    availableAccountCodes: ['6813', '2813']
  },
  {
    id: 'ex-ua16-completo',
    ua: 'UA16',
    title: 'UA16: Caso Completo de Leasing',
    difficulty: 'Difícil',
    level: 4,
    description: 'Contrato leasing por máquina de 50.000 €. 1. Asiento inicial. 2. Pago cuota: 1.200 € capital, 300 € intereses + IVA. 3. Reclasificación al cierre. 4. Amortización anual.',
    tasks: [
      '1. Registro del activo y la deuda total',
      '2. Contabilización de la cuota periódica (Separa capital, interés e IVA)',
      '3. Reclasificación de deuda de L/P a C/P',
      '4. Registro de la pérdida de valor del bien (Amortización)'
    ],
    availableAccountCodes: ['213', '174', '524', '662', '472', '572', '6813', '2813'],
    initialBalances: [
      { code: '572', debit: 10000, credit: 0 }
    ]
  },
  {
    id: 'ex-ua17-compra-basica',
    ua: 'UA17',
    title: 'UA17: Compra de Inmovilizado (Básico)',
    difficulty: 'Fácil',
    level: 1,
    description: 'La empresa compra una máquina por 10.000 € (+ 7% IGIC) y paga mediante transferencia bancaria.',
    tasks: [
      'Reconocimiento del activo (213 Maquinaria)',
      'Contabilizar el IGIC soportado (4727)',
      'Registro del pago total por banco (572)'
    ],
    availableAccountCodes: ['213', '572', '4727', '173']
  },
  {
    id: 'ex-ua17-compra-gastos',
    ua: 'UA17',
    title: 'UA17: Compra con Gastos Adicionales',
    difficulty: 'Medio',
    level: 2,
    description: 'La empresa adquiere un equipo informático por 2.000 € (+ 7% IGIC). Gastos adicionales: Transporte (200 €) e Instalación (300 €), ambos sujetos también al 7% IGIC. Todo se paga al contado por banco.',
    tasks: [
      'Incluir todos los costes en el valor del inmovilizado (217)',
      'Contabilizar el IGIC soportado de la base total (2.500)',
      'Registro de la salida de dinero total por banco'
    ],
    availableAccountCodes: ['217', '572', '4727', '173']
  },
  {
    id: 'ex-ua17-compra-aplazada',
    ua: 'UA17',
    title: 'UA17: Compra de Mobiliario Aplazada',
    difficulty: 'Medio',
    level: 2,
    description: 'Se adquiere mobiliario por 5.000 € (+ 7% IGIC), pagando 2.000 € por banco y dejando el resto a pagar en 6 meses.',
    tasks: [
      'Registro del activo (216)',
      'Registro del IGIC soportado (4727)',
      'Diferenciar pago inmediato (572) y deuda a corto plazo (523)'
    ],
    availableAccountCodes: ['216', '572', '523', '173', '4727']
  },
  {
    id: 'ex-ua17-amortizacion',
    ua: 'UA17',
    title: 'UA17: Amortización de Maquinaria',
    difficulty: 'Medio',
    level: 3,
    description: 'Una máquina de 10.000 € se amortiza en 5 años (método lineal). Registra la amortización del primer año. Sin IGIC.',
    tasks: [
      'Calcular y registrar el gasto por amortización (6813)',
      'Abonar a la cuenta de amortización acumulada (2813)'
    ],
    availableAccountCodes: ['6813', '2813']
  },
  {
    id: 'ex-ua17-baja-venta',
    ua: 'UA17',
    title: 'UA17: Baja/Venta de Inmovilizado',
    difficulty: 'Difícil',
    level: 4,
    description: 'Se vende una máquina por 6.000 € (+ 7% IGIC) cobrados por banco. Datos contables: Coste 10.000 €, Amortización acumulada 7.000 €.',
    tasks: [
      '1. Eliminar el activo del balance (Haber 213)',
      '2. Eliminar la amortización acumulada (Debe 2813)',
      '3. Registrar el IGIC repercutido de la venta (4777)',
      '4. Registrar el cobro por banco (Base + IGIC)',
      '5. Registrar el beneficio de la operación (771)'
    ],
    availableAccountCodes: ['213', '2813', '572', '771', '4777', '543']
  },
  {
    id: 'ex-ua17-intangible',
    ua: 'UA17',
    title: 'UA17: Inmovilizado Intangible',
    difficulty: 'Medio',
    level: 2,
    description: 'La empresa adquiere una aplicación informática (software) por 3.000 € (+ 7% IGIC), pagado mediante transferencia bancaria.',
    tasks: [
      'Reconocimiento del intangible (206)',
      'Registro del IGIC soportado (4727)',
      'Registro del pago total'
    ],
    availableAccountCodes: ['206', '572', '4727'],
    initialBalances: [
      { code: '572', debit: 10000, credit: 0 }
    ]
  },
  {
    id: 'ex-ua17-completo',
    ua: 'UA17',
    title: 'UA17: Ciclo Completo de Inmovilizado',
    difficulty: 'Difícil',
    level: 4,
    description: 'Compra de máquina: 20.000 € + 3.000 € gastos instalación (+ 7% IGIC en ambos). Amortización en 4 años. Al final del 2º año se vende por 12.000 € (+ 7% IGIC).',
    tasks: [
      '1. Asiento de compra (23.000 + IGIC)',
      '2. Asiento de amortización anual (sin IGIC)',
      '3. Asiento de baja por venta con IGIC repercutido (4777) tras 2 años de uso'
    ],
    availableAccountCodes: ['213', '572', '6813', '2813', '671', '771', '4727', '4777', '543', '173'],
    initialBalances: [
      { code: '572', debit: 50000, credit: 0 }
    ]
  },
  {
    id: 'ex-ua18-explotacion',
    ua: 'UA18',
    title: 'UA18: Subvención de Explotación',
    difficulty: 'Fácil',
    level: 1,
    description: 'La empresa recibe una subvención de explotación de 3.000 €, ingresada directamente en el banco.',
    tasks: [
      'Registro del cobro por banco (572)',
      'Reconocimiento directo del ingreso (740)'
    ],
    availableAccountCodes: ['572', '740']
  },
  {
    id: 'ex-ua18-concesion',
    ua: 'UA18',
    title: 'UA18: Concesión de Subvención (Pendiente)',
    difficulty: 'Medio',
    level: 2,
    description: 'Se concede a la empresa una subvención de explotación de 5.000 €, que aún no ha sido cobrada.',
    tasks: [
      'Registro del derecho de cobro frente a la HP (4708)',
      'Reconocimiento del ingreso (740)'
    ],
    availableAccountCodes: ['4708', '740']
  },
  {
    id: 'ex-ua18-capital',
    ua: 'UA18',
    title: 'UA18: Subvención de Capital',
    difficulty: 'Medio',
    level: 2,
    description: 'La empresa recibe la concesión de una subvención de capital de 10.000 € para la compra de maquinaria. Aún no se ha cobrado.',
    tasks: [
      'Registro del derecho de cobro (4708)',
      'Reconocimiento de la subvención en el Patrimonio Neto (130)'
    ],
    availableAccountCodes: ['4708', '130']
  },
  {
    id: 'ex-ua18-imputacion',
    ua: 'UA18',
    title: 'UA18: Imputación a Resultados',
    difficulty: 'Difícil',
    level: 3,
    description: 'Una máquina financiada con una subvención de capital de 10.000 € se amortiza en 5 años. Registra la imputación a resultados de la subvención al cierre del primer año.',
    tasks: [
      'Calcular la cuota de imputación (10.000 / 5)',
      'Dar de baja la parte correspondiente de la subvención (130)',
      'Traspasar a resultados del ejercicio (746)'
    ],
    availableAccountCodes: ['130', '746']
  },
  {
    id: 'ex-ua18-reintegrable',
    ua: 'UA18',
    title: 'UA18: Subvención Reintegrable',
    difficulty: 'Difícil',
    level: 4,
    description: 'La empresa recibe 8.000 € en banco por una subvención que es reintegrable (debe devolverse si no se cumplen ciertos hitos).',
    tasks: [
      'Registro de la entrada de dinero (572)',
      'Reconocimiento de la deuda a largo plazo (172) o corto (522)'
    ],
    availableAccountCodes: ['572', '172', '522']
  },
  {
    id: 'ex-ua18-completo',
    ua: 'UA18',
    title: 'UA18: Caso Completo Subvenciones',
    difficulty: 'Difícil',
    level: 4,
    description: 'Concesión de subvención de capital de 20.000 € para una máquina (vida útil 4 años). 1. Concesión. 2. Cobro posterior. 3. Imputación anual tras la amortización.',
    tasks: [
      '1. Registro de la concesión y derecho de cobro',
      '2. Contabilización del cobro por banco',
      '3. Traspaso a ingresos (746) al cierre del ejercicio'
    ],
    availableAccountCodes: ['4708', '130', '572', '746']
  },
  {
    id: 'ex-ua19-reclasificacion',
    ua: 'UA19',
    title: 'UA19: Reclasificación a Disponible para la Venta',
    difficulty: 'Medio',
    level: 2,
    description: 'Una maquinaria tiene un valor contable de 10.000 €. La empresa decide ponerla a la venta al cumplir los requisitos. Realiza la reclasificación.',
    tasks: [
      'Dar de baja el inmovilizado (Haber 213)',
      'Dar de alta el activo mantenido para la venta (Debe 585)'
    ],
    availableAccountCodes: ['213', '585']
  },
  {
    id: 'ex-ua19-deterioro',
    ua: 'UA19',
    title: 'UA19: Ajuste por Deterioro Inicial',
    difficulty: 'Medio',
    level: 3,
    description: 'Un activo reclasificado tiene un valor contable de 15.000 €. Su valor razonable menos costes de venta es de 13.000 €. Registra el ajuste necesario.',
    tasks: [
      'Calcular la pérdida por deterioro (15.000 - 13.000)',
      'Registrar el gasto por deterioro (691)',
      'Reconocer el deterioro de valor del activo (291 o 595)'
    ],
    availableAccountCodes: ['691', '595', '585']
  },
  {
    id: 'ex-ua19-venta',
    ua: 'UA19',
    title: 'UA19: Venta de Activo para la Venta',
    difficulty: 'Difícil',
    level: 4,
    description: 'Se vende un activo clasificado como mantenido para la venta por 14.000 € cobrados por banco. El valor contable en balance era de 12.000 €.',
    tasks: [
      'Registrar la baja del activo corriente (Haber 585)',
      'Registrar el cobro por banco (Debe 572)',
      'Registrar el beneficio de la operación (775)'
    ],
    availableAccountCodes: ['585', '572', '775']
  },
  {
    id: 'ex-ua19-completo',
    ua: 'UA19',
    title: 'UA19: Ciclo Completo Activos Venta',
    difficulty: 'Difícil',
    level: 4,
    description: 'Máquina: Coste 20.000 €, Amort. Acum. 8.000 €. La empresa decide venderla. Valor Razonable: 11.000 €, Gastos Venta: 1.000 €. Posteriormente se vende por 11.500 €.',
    tasks: [
      '1. Baja de amortización y reclasificación a (585) por valor contable',
      '2. Registro del ajuste por deterioro inicial hasta el valor recuperable',
      '3. Asiento de venta final y reconocimiento del resultado'
    ],
    availableAccountCodes: ['213', '2813', '585', '595', '691', '572', '775', '675'],
    initialBalances: [
      { code: '213', debit: 20000, credit: 0 },
      { code: '2813', debit: 0, credit: 8000 },
      { code: '572', debit: 50000, credit: 0 },
      { code: '100', debit: 0, credit: 62000 }
    ]
  },
  {
    id: 'ex-ua20-negociar',
    ua: 'UA20',
    title: 'UA20: Inversiones para Negociar',
    difficulty: 'Medio',
    level: 2,
    description: 'La empresa compra acciones de una sociedad con el objetivo de venderlas a corto plazo por 5.000 €. Los gastos de la operación ascienden a 50 €.',
    tasks: [
      'Registrar la compra de las acciones (540)',
      'Registrar los gastos de la operación como gasto financiero (669)',
      'Pago por banco (572)',
      'Cobro de beneficios por participaciones devengados (766)'
    ],
    availableAccountCodes: ['540', '669', '572', '766']
  },
  {
    id: 'ex-ua20-coste-amortizado',
    ua: 'UA20',
    title: 'UA20: Inversión a Coste Amortizado',
    difficulty: 'Difícil',
    level: 3,
    description: 'Se adquieren letras del tesoro por 9.800 €, con un valor de reembolso de 10.000 € dentro de un año. Los gastos de transacción son 20 € y se suman al coste inicial.',
    tasks: [
      'Calcular el valor inicial (9.800 + 20)',
      'Registrar la inversión a corto plazo (541)',
      'Pago por banco'
    ],
    availableAccountCodes: ['541', '572']
  },
  {
    id: 'ex-ua20-dividendos',
    ua: 'UA20',
    title: 'UA20: Cobro de Dividendos',
    difficulty: 'Fácil',
    level: 1,
    description: 'Las acciones adquiridas anteriormente generan unos dividendos brutos de 200 €. Retención soportada: 19%.',
    tasks: [
      'Registrar el ingreso por dividendos (760)',
      'Registrar la retención soportada (473)',
      'Entrada neta en banco'
    ],
    availableAccountCodes: ['760', '473', '572']
  },
  {
    id: 'ex-ua20-completo',
    ua: 'UA20',
    title: 'UA20: Ciclo de Inversiones Financieras',
    difficulty: 'Difícil',
    level: 4,
    description: '1. Compra de acciones para negociar por 10.000 € (gastos 100 €). 2. Al cierre, su valor razonable es de 10.500 €. 3. Venta posterior por 11.000 €.',
    tasks: [
      '1. Registro de la compra y gastos (669)',
      '2. Ajuste al valor razonable al cierre (540 a 763)',
      '3. Registro de la venta final y beneficio'
    ],
    availableAccountCodes: ['540', '669', '572', '763', '773', '766']
  },
  {
    id: 'ex-ua20-valoracion-pos',
    ua: 'UA20',
    title: 'UA20: Valoración Posterior (Subida)',
    difficulty: 'Medio',
    level: 2,
    description: 'Las acciones de la empresa (valoradas en 5.000 €) pasan a valer 5.500 € al final del periodo.',
    tasks: [
      'Aumentar el valor de la inversión (540)',
      'Reconocer beneficio por valoración (763)'
    ],
    availableAccountCodes: ['540', '763']
  },
  {
    id: 'ex-ua20-valoracion-neg',
    ua: 'UA20',
    title: 'UA20: Valoración Posterior (Bajada)',
    difficulty: 'Medio',
    level: 2,
    description: 'Las acciones de la empresa pasan de valer 5.500 € a valer 4.500 €.',
    tasks: [
      'Registrar la pérdida por valoración (663)',
      'Disminuir el valor del activo (540)'
    ],
    availableAccountCodes: ['663', '540']
  },
  {
    id: 'ex-ua20-largo-plazo',
    ua: 'UA20',
    title: 'UA20: Inversión Largo Plazo',
    difficulty: 'Medio',
    level: 2,
    description: 'La empresa adquiere participaciones por 10.000 € con intención de permanencia (largo plazo).',
    tasks: [
      'Registrar inversión en (250)',
      'Pago por banco (572)'
    ],
    availableAccountCodes: ['250', '572']
  },
  {
    id: 'ex-ua20-deterioro',
    ua: 'UA20',
    title: 'UA20: Deterioro Inversión LP',
    difficulty: 'Difícil',
    level: 3,
    description: 'Una inversión a largo plazo de 10.000 € tiene un valor recuperable de 8.000 €.',
    tasks: [
      'Reconocer gasto por deterioro (696)',
      'Registrar deterioro acumulado (296)'
    ],
    availableAccountCodes: ['696', '296']
  },
  {
    id: 'ex-ua20-deuda',
    ua: 'UA20',
    title: 'UA20: Inversión en Deuda',
    difficulty: 'Medio',
    level: 2,
    description: 'Compra de bonos a corto plazo por 6.000 €.',
    tasks: [
      'Registrar activo financiero en (541)',
      'Pago por banco (572)'
    ],
    availableAccountCodes: ['541', '572']
  },
  {
    id: 'ex-ua21-concesion',
    ua: 'UA21',
    title: 'UA21: Concesión de Crédito',
    difficulty: 'Fácil',
    level: 1,
    description: 'La empresa concede un préstamo de 5.000 € a un empleado con vencimiento a 6 meses. La transferencia se realiza desde la cuenta corriente.',
    tasks: [
      'Registrar el derecho de cobro a corto plazo (542)',
      'Registrar la salida de bancos (572)'
    ],
    availableAccountCodes: ['542', '572', '100'],
    initialBalances: [
      { code: '572', debit: 50000, credit: 0 },
      { code: '100', debit: 0, credit: 50000 }
    ]
  },
  {
    id: 'ex-ua21-intereses',
    ua: 'UA21',
    title: 'UA21: Devengo de Intereses',
    difficulty: 'Medio',
    level: 2,
    description: 'El crédito anterior devenga unos intereses de 150 €. El banco ingresa el neto tras aplicar una retención del 19%.',
    tasks: [
      'Registras los ingresos por intereses (762)',
      'Registrar la retención soportada (473)',
      'Cobro del importe neto por banco (572)'
    ],
    availableAccountCodes: ['762', '473', '572'],
    initialBalances: [
      { code: '572', debit: 50000, credit: 0 }
    ]
  },
  {
    id: 'ex-ua21-completo',
    ua: 'UA21',
    title: 'UA21: Ciclo de Créditos',
    difficulty: 'Difícil',
    level: 4,
    description: '1. Se presta 10.000 € a largo plazo (2 años). 2. Al final del primer año se devengan 400 € de intereses (retención 19%). 3. Se reclasifica la parte que vence el año siguiente.',
    tasks: [
      '1. Concesión a largo plazo (252)',
      '2. Cobro de intereses y retención',
      '3. Reclasificación de (252) a (542)'
    ],
    availableAccountCodes: ['252', '542', '572', '762', '473'],
    initialBalances: [
      { code: '572', debit: 50000, credit: 0 }
    ]
  },
  {
    id: 'ex-ua22-divisas',
    ua: 'UA22',
    title: 'UA22: Diferencias de Cambio',
    difficulty: 'Medio',
    level: 2,
    description: 'Una deuda con un proveedor de 2.000 $ se registró a 0,90 €/$. Al cierre del ejercicio el tipo de cambio es de 0,95 €/$.',
    tasks: [
      'Calcular la diferencia (2.000 * 0,05 = 100 €)',
      'Registrar la pérdida por diferencia de cambio (668)',
      'Ajustar el valor del proveedor en moneda extranjera'
    ],
    availableAccountCodes: ['668', '4004']
  },
  {
    id: 'ex-ua22-periodificacion-gastos',
    ua: 'UA22',
    title: 'UA22: Gasto Anticipado',
    difficulty: 'Medio',
    level: 2,
    description: 'El 1 de octubre se paga la prima anual de un seguro por 1.200 €. Realizar el ajuste por periodificación al cierre del ejercicio.',
    tasks: [
      'Calcular importe anticipado (1.200 * 9/12 = 900 €)',
      'Registrar el gasto anticipado (480)',
      'Abonar a la cuenta de gastos (625)'
    ],
    availableAccountCodes: ['480', '625']
  },
  {
    id: 'ex-ua22-periodificacion-ingresos',
    ua: 'UA22',
    title: 'UA22: Ingreso Anticipado',
    difficulty: 'Medio',
    level: 2,
    description: 'El 1 de noviembre cobra 2.400 € por un servicio de asesoría anual. Realizar el ajuste al cierre.',
    tasks: [
      'Calcular importe anticipado (2.400 * 10/12 = 2.000 €)',
      'Cargar a la cuenta de ingresos (705)',
      'Registrar el ingreso anticipado (485)'
    ],
    availableAccountCodes: ['705', '485']
  },
  {
    id: 'ex-ua22-completo',
    ua: 'UA22',
    title: 'UA22: Ciclo de Cierre (Divisas y Devengo)',
    difficulty: 'Difícil',
    level: 4,
    description: '1. Deuda de 5.000 $ (inicial 0,90; cierre 0,95). 2. Pago de seguro de 1.200 € el 01/10.',
    tasks: [
      '1. Ajustar deuda por tipo de cambio (668)',
      '2. Periodificar gasto del seguro (480)',
      '3. Verificar impacto en el resultado'
    ],
    availableAccountCodes: ['100', '171', '668', '480', '625', '572'],
    initialBalances: [
      { code: '171', debit: 0, credit: 4500 },
      { code: '572', debit: 20000, credit: 0 },
      { code: '100', debit: 0, credit: 15500 }
    ]
  },
  {
    id: 'ex-ua23-ecuacion',
    ua: 'UA23',
    title: 'UA23: Ecuación Fundamental',
    difficulty: 'Fácil',
    level: 1,
    description: 'Una empresa presenta un Activo de 100.000 € y un Pasivo de 60.000 €. Calcula el Patrimonio Neto.',
    tasks: [
      'Identificar la ecuación: PN = Activo - Pasivo',
      'Calcular el importe: 100.000 - 60.000 = 40.000 €',
      'Determinar si la situación es de equilibrio'
    ],
    availableAccountCodes: ['100', '101']
  },
  {
    id: 'ex-ua23-resultado',
    ua: 'UA23',
    title: 'UA23: Resultado del Ejercicio',
    difficulty: 'Fácil',
    level: 1,
    description: 'La empresa ha tenido unos ingresos de 50.000 € y unos gastos de 38.000 €. Determina el resultado.',
    tasks: [
      'Calcular el resultado: 50.000 - 38.000 = 12.000 €',
      'Indicar si se trata de un beneficio o una pérdida',
      'Saber en qué documento figura este dato (PyG)'
    ],
    availableAccountCodes: ['129']
  },
  {
    id: 'ex-ua23-plazos',
    ua: 'UA23',
    title: 'UA23: Plazos de las Cuentas',
    difficulty: 'Medio',
    level: 2,
    description: 'La empresa cierra su ejercicio el 31/12. Indica las fechas límite para los hitos legales.',
    tasks: [
      'Fecha límite de Formulación (31/03)',
      'Fecha límite de Aprobación (30/06)',
      'Fecha límite de Depósito (un mes tras aprobación)'
    ],
    availableAccountCodes: []
  },
  {
    id: 'ex-ua23-completo',
    ua: 'UA23',
    title: 'UA23: Caso "Fin del Camino"',
    difficulty: 'Difícil',
    level: 4,
    description: 'Al cierre: Activo 500.000€, Pasivo 300.000€, Ingresos 120.000€, Gastos 100.000€. Elabora el resumen de situación.',
    tasks: [
      '1. Calcular Patrimonio Neto (200.000 €)',
      '2. Calcular Resultado (20.000 € beneficio)',
      '3. Identificar documentos (Balance y PyG)',
      '4. Validar si los datos muestran Imagen Fiel'
    ],
    isConceptual: true
  },
  {
    id: 'ex-ua24-subvencion',
    ua: 'UA24',
    title: 'UA24: Subvención de Capital',
    difficulty: 'Medio',
    level: 2,
    description: 'Una empresa recibe una subvención de capital de 10.000 €. Se aplica el efecto impositivo del 25%.',
    tasks: [
      'Registrar el ingreso en el Patrimonio Neto (940)',
      'Registrar el efecto impositivo (8301)',
      'Regularizar al final del ejercicio contra el subgrupo 13'
    ],
    availableAccountCodes: ['100', '940', '8301', '130', '133', '472', '572'],
    initialBalances: [
      { code: '572', debit: 20000, credit: 0 },
      { code: '100', debit: 0, credit: 20000 }
    ]
  },
  {
    id: 'ex-ua24-conversion',
    ua: 'UA24',
    title: 'UA24: Diferencias de Conversión',
    difficulty: 'Medio',
    level: 2,
    description: 'Una inversión en el extranjero genera una diferencia positiva de conversión de 5.000 €.',
    tasks: [
      'Identificar la cuenta de Patrimonio Neto (912)',
      'Registrar el ingreso directamente en el neto',
      'Entender que no pasa por la cuenta de PyG inicial'
    ],
    availableAccountCodes: ['100', '912', '135', '572'],
    initialBalances: [
      { code: '572', debit: 10000, credit: 0 },
      { code: '100', debit: 0, credit: 10000 }
    ]
  },
  {
    id: 'ex-ua24-completo',
    ua: 'UA24',
    title: 'UA24: Caso Integral ECPN',
    difficulty: 'Difícil',
    level: 4,
    description: 'Diferencia conversión +5.000 €. Subvención +12.000 €. Amortización anual del bien subvencionado: 3.000 €.',
    tasks: [
      '1. Imputar ingresos a Patrimonio Neto (G9)',
      '2. Transferir a PyG la parte proporcional de la subvención (840)',
      '3. Reflejar ambos movimientos en el ECPN'
    ],
    availableAccountCodes: ['100', '912', '940', '840', '746', '130', '572', '129'],
    initialBalances: [
      { code: '572', debit: 30000, credit: 0 },
      { code: '130', debit: 0, credit: 12000 },
      { code: '100', debit: 0, credit: 18000 }
    ],
    isECPN: true
  },
  {
    id: 'ex-global-master',
    ua: 'UA25',
    title: 'SUPUESTO GLOBAL: SEGURA S.L.',
    difficulty: 'Difícil',
    level: 4,
    description: 'DATOS DEL CICLO: 1) Constitución con 60.000€ en banco. Compra maquinaria por 30.000€ (+7% IGIC) a pagar en 3 meses. 2) Compra mercaderías 10.000€ (+7% IGIC) a crédito. Venta 40.000€ (+7% IGIC) cobrando 50% por banco. 3) Recibe préstamo de 20.000€ a C/P por banco. 4) AJUSTES CIERRE: Amortización maquinaria (10%). Seguros pagados por anticipado: 1.200€ (pagados el 1/10, cubren 12 meses). 5) Traspaso a PyG de 1.000€ de una subvención ya existente en el neto. 6) Diferencia positiva de valoración en activos financieros por 2.000€ (imputado a PN).',
    tasks: [
      '1. Constitución y compra de maquinaria con IGIC',
      '2. Operaciones de mercaderías e IGIC y préstamo',
      '3. Ajustes de cierre: Amortización y Subvención (traspaso a PyG)',
      '4. Ajustes de cierre: Periodificación y Diferencias de Cambio (imputación PN)',
      '5. Valoración de Activo Mantenido para la Venta',
      '6. Cálculo del Resultado Final y PN'
    ],
    availableAccountCodes: ['100', '213', '4727', '572', '600', '400', '700', '4777', '430', '520', '521', '523', '173', '681', '281', '130', '746', '480', '625', '133', '900', '580', '690', '840', '540', '240']
  }
];

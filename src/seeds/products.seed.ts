import { ProductStatus } from '../modules/products/entities/product.entity';

export const productsSeed = [
  {
    name: 'Préstamo Personal',
    description:
      'Financia tus proyectos personales con tasas competitivas y plazos flexibles hasta 60 meses.',
    interestRate: 12.5,
    minimumAmount: 5000,
    benefits: [
      {
        title: 'Tasa Preferencial',
        description:
          'Accede a tasas desde 12.5% anual según tu perfil crediticio.',
      },
      {
        title: 'Sin Penalización',
        description: 'Prepago total o parcial sin comisiones adicionales.',
      },
      {
        title: 'Aprobación Rápida',
        description: 'Respuesta en menos de 48 horas hábiles.',
      },
    ],
    features: [
      {
        title: 'Plazos Flexibles',
        description: 'Elige entre 12, 24, 36, 48 o 60 meses para pagar.',
      },
      {
        title: 'Monto Flexible',
        description: 'Desde $5,000 hasta $100,000 según tu capacidad de pago.',
      },
      {
        title: 'Seguro Incluido',
        description: 'Protección de vida y desempleo incluida en la cuota.',
      },
    ],
    requirements: [
      'Ser mayor de 18 años',
      'Ingresos mínimos de $1,500 mensuales',
      'Antigüedad laboral mínima de 6 meses',
      'Comprobante de domicilio',
      'Identificación oficial vigente',
    ],
    status: ProductStatus.ACTIVE,
  },
  {
    name: 'Tarjeta de Crédito Clásica',
    description:
      'Tarjeta de crédito con beneficios exclusivos y aceptación mundial para tus compras diarias.',
    interestRate: 18.9,
    minimumAmount: 0,
    benefits: [
      {
        title: 'Sin Anualidad',
        description: 'Mantén tu tarjeta activa sin costo anual el primer año.',
      },
      {
        title: 'Puntos BCS',
        description: 'Acumula 1 punto por cada $10 en compras.',
      },
      {
        title: 'Compra Protegida',
        description: 'Seguro de compra extendida en artículos seleccionados.',
      },
    ],
    features: [
      {
        title: 'Límite Inicial',
        description: 'Límite de crédito desde $10,000 hasta $50,000.',
      },
      {
        title: 'Tasa 0 Meses Sin Intereses',
        description: 'Hasta 18 MSI en comercios afiliados.',
      },
      {
        title: 'App Móvil',
        description: 'Controla tus gastos desde nuestra aplicación móvil.',
      },
    ],
    requirements: [
      'Ingresos mensuales mínimos de $2,500',
      'Buen historial crediticio',
      'Comprobante de ingresos',
      'Identificación oficial',
      'RFC',
    ],
    status: ProductStatus.ACTIVE,
  },
  {
    name: 'Cuenta de Ahorro Premium',
    description:
      'Maximiza tus ahorros con intereses competitivos y acceso ilimitado a tu dinero.',
    interestRate: 5.5,
    minimumAmount: 10000,
    benefits: [
      {
        title: 'Alta Rentabilidad',
        description: 'Tasa anual del 5.5% sobre saldo promedio.',
      },
      {
        title: 'Sin Costos',
        description: 'Cero comisiones por manejo de cuenta.',
      },
      {
        title: 'Seguridad Total',
        description: 'Protección contra fraudes y acceso seguro.',
      },
    ],
    features: [
      {
        title: 'Depósito Mínimo',
        description: 'Apertura con $10,000 para acceder a tasa premium.',
      },
      {
        title: 'Retiros Flexibles',
        description: 'Acceso a tu dinero cuando lo necesites.',
      },
      {
        title: 'Interés Mensual',
        description: 'Interés acredita mensualmente a tu cuenta.',
      },
    ],
    requirements: [
      'Depósito inicial mínimo de $10,000',
      'Identificación oficial',
      'Comprobante de domicilio',
      'RFC',
      'CURP',
    ],
    status: ProductStatus.ACTIVE,
  },
  {
    name: 'Crédito Automotriz',
    description:
      'Conduce el auto de tus sueños con financiamiento hasta el 90% del valor del vehículo.',
    interestRate: 9.8,
    minimumAmount: 50000,
    benefits: [
      {
        title: 'Financiamiento Alto',
        description: 'Hasta 90% del valor del vehículo nuevo o seminuevo.',
      },
      {
        title: 'Plazos Amplios',
        description: 'Paga en hasta 72 meses.',
      },
      {
        title: 'Tasa Fija',
        description: 'Tu cuota nunca cambia durante todo el plazo.',
      },
    ],
    features: [
      {
        title: 'Auto Nuevo o Seminuevo',
        description: 'Financia autos hasta 5 años de antigüedad.',
      },
      {
        title: 'Enganche Flexible',
        description: 'Enganche desde 10% del valor del auto.',
      },
      {
        title: 'Seguro Automotriz',
        description: 'Paquete de seguro completo a precio preferencial.',
      },
    ],
    requirements: [
      'Ingresos mínimos de $3,000 mensuales',
      'Antigüedad laboral mínima de 12 meses',
      'Historial crediticio satisfactorio',
      'Comprobante de ingresos',
      'Identificación oficial',
      'Licencia de conducir vigente',
    ],
    status: ProductStatus.ACTIVE,
  },
  {
    name: 'Hipoteca Residencial',
    description:
      'Obtén la casa de tus sueños con la mejor tasa del mercado y asesoría personalizada.',
    interestRate: 7.2,
    minimumAmount: 200000,
    benefits: [
      {
        title: 'Mejor Tasa del Mercado',
        description: 'Tasa fija desde 7.2% anual.',
      },
      {
        title: 'Plazo Hasta 30 Años',
        description: 'Cuotas accesibles con plazos extendidos.',
      },
      {
        title: 'Asesoría Gratuita',
        description: 'Acompañamiento durante todo el proceso de compra.',
      },
    ],
    features: [
      {
        title: 'Financiamiento Completo',
        description: 'Hasta 95% del valor de la propiedad.',
      },
      {
        title: 'Propiedad Habitacional',
        description: 'Para casa habitación, departamento o terreno.',
      },
      {
        title: 'Gastos Notariales',
        description: 'Incluye financiamiento para gastos notariales.',
      },
    ],
    requirements: [
      'Ingresos mensuales mínimos de $5,000',
      'Antigüedad laboral mínima de 24 meses',
      'Historial crediticio excelente',
      'Comprobante de ingresos de los últimos 3 meses',
      'Identificación oficial',
      'RFC',
    ],
    status: ProductStatus.ACTIVE,
  },
  {
    name: 'Inversión CDI Digital',
    description:
      'Invierte de forma segura con certificados de depósito a plazo fijo con alta rentabilidad.',
    interestRate: 8.5,
    minimumAmount: 25000,
    benefits: [
      {
        title: 'Rentabilidad Garantizada',
        description: 'Tasa fija garantizada por el plazo del CDI.',
      },
      {
        title: 'Riesgo Cero',
        description: 'Tu capital está protegido por el IPAB.',
      },
      {
        title: 'Renovación Automática',
        description: 'Opción de renovar automáticamente al vencimiento.',
      },
    ],
    features: [
      {
        title: 'Plazos Variados',
        description: 'Elige entre 30, 60, 90, 180 o 360 días.',
      },
      {
        title: 'Interés al Vencimiento',
        description: 'Interés pagado al término del plazo.',
      },
      {
        title: 'Mínimo de Inversión',
        description: 'Inversión desde $25,000.',
      },
    ],
    requirements: [
      'Depósito mínimo de $25,000',
      'Cuenta de ahorro o cheques activa',
      'Identificación oficial',
      'RFC',
    ],
    status: ProductStatus.ACTIVE,
  },
];

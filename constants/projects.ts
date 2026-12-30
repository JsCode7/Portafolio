export const projects = [
  {
    id: 'health',
    category: 'Plataformas',
    title: 'Gestión de una isapre',
    summary: 'Desarrollé una plataforma web de salud con permisos por rol y avisos en tiempo real.',
    client: 'Tactech · Salud',
    context:
      'La plataforma reúne funciones de gestión en una interfaz web y un panel de administración. Diseñé el control de acceso por roles y documenté los requisitos y las decisiones técnicas.',
    implementation:
      'Trabajé con una arquitectura orientada a eventos. Una capa de servicios para la interfaz (BFF) atiende solicitudes REST, y las notificaciones llegan por SSE y WebSockets. Desplegamos en Azure con AKS, Azure Functions y Durable Functions.',
    stack: ['Azure Event Grid', 'Blob Storage', 'SQL Server', 'GitLab'],
  },
  {
    id: 'tag',
    category: 'Plataformas',
    title: 'Pagos de autopistas',
    summary: 'Desarrollé y mantuve más de 10 microservicios conectados con más de 8 proveedores.',
    client: 'Tactech · Pagos',
    context:
      'Para una plataforma nacional de pagos de autopistas, construí y mantuve servicios en TypeScript y NestJS. Las integraciones por API conectan la plataforma con más de ocho proveedores externos.',
    implementation:
      'Usé AWS Lambda para procesar eventos y sincronizar datos, EC2 para desplegar servicios y S3 para almacenar archivos. Documenté las API en Swagger.',
    stack: ['NestJS', 'AWS', 'PostgreSQL', 'MariaDB', 'Swagger'],
  },
  {
    id: 'shop',
    category: 'E-commerce',
    title: 'SAP Business One y Shopify',
    summary:
      'Automaticé la sincronización diaria de más de 10.000 productos y reduje cerca de un 90 % el tiempo de actualización manual.',
    client: 'Tactech · Integración',
    context:
      'El catálogo de Shopify tenía que reflejar los cambios en SAP Business One sin exponer los datos internos del sistema al exterior.',
    implementation:
      'Desarrollé un servicio a medida con Node.js, Express y PostgreSQL en la infraestructura local de la empresa. La sincronización diaria de más de 10.000 productos redujo cerca de un 90 % el tiempo dedicado a la actualización manual del catálogo.',
    stack: ['SAP Business One', 'Shopify', 'Node.js', 'PostgreSQL'],
  },
  {
    id: 'van',
    category: 'E-commerce',
    title: 'Vandine',
    summary: 'Integré el pago y el despacho de pedidos en Shopify, con Pago Fácil y Chilexpress.',
    client: 'Vandine · Comercio electrónico',
    context:
      'Trabajé en el desarrollo de la tienda y en la conexión de los servicios que intervienen al finalizar un pedido.',
    implementation:
      'Integré Pago Fácil y Chilexpress. También doy asesoría y capacitaciones al equipo para que pueda administrar la tienda en Shopify.',
    stack: ['Shopify', 'Pago Fácil', 'Chilexpress'],
  },
  {
    id: 'fok',
    category: 'E-commerce',
    title: 'Fokus Home',
    summary: 'Migré la tienda de WordPress a Shopify e incorporé el pago al carrito de compras.',
    client: 'Fokus Home · Comercio electrónico',
    context: 'En Fokus Home me encargué de trasladar la tienda de WordPress a Shopify.',
    implementation:
      'Configuré la integración de Pago Fácil en el carrito de compras y seguí dando soporte a la tienda después de la migración.',
    stack: ['WordPress', 'Shopify', 'Pago Fácil'],
  },
  {
    id: 'ces',
    category: 'Datos',
    title: 'Censo 2022 en Cauquenes',
    summary:
      'Conecté un formulario de captura de datos con un panel de análisis para el CESFAM Armando Williams.',
    client: 'CESFAM Armando Williams · Práctica',
    context:
      'En mi práctica de ingeniería de datos creé un formulario para registrar información del Censo 2022 en Cauquenes.',
    implementation:
      'Con Google Apps Script envié las respuestas a Google Sheets. Analicé los datos en Looker Studio y compartí con el equipo los hallazgos y las posibilidades de la herramienta.',
    stack: ['Google Apps Script', 'Google Sheets', 'Looker Studio'],
  },
  {
    id: 'astrolens',
    personal: true,
    category: 'Datos',
    title: 'AstroLens Detector',
    summary:
      'Entrené una red neuronal para buscar arcos y anillos de Einstein en imágenes de telescopios.',
    client: 'Proyecto personal · Astronomía',
    context:
      'La gravedad de una galaxia puede desviar la luz de otra más lejana y hacer que la veamos como un arco o un anillo. Construí AstroLens para encontrar candidatos a lentes gravitacionales fuertes en imágenes del Sloan Digital Sky Survey (SDSS).',
    implementation:
      'Con lenstronomy simulé lentes sobre fondos de cielo reales para conservar el ruido del telescopio durante el entrenamiento. Una ResNet18 en PyTorch analiza las imágenes FITS y asigna una probabilidad a cada candidato. En la interfaz de Next.js puedo ordenarlos y revisarlos uno por uno.',
    stack: ['Python', 'PyTorch', 'lenstronomy', 'FastAPI', 'Supabase', 'Next.js'],
    repository: 'https://github.com/JsCode7/astrolens-detector',
  },
  {
    id: 'agn',
    personal: true,
    category: 'Datos',
    title: 'AGN Predictive Sub-Broker',
    summary:
      'Construí un sistema local que analiza cómo cambia el brillo de los objetos celestes para clasificar alertas astronómicas en tiempo real.',
    client: 'Proyecto personal · Astronomía',
    context:
      'Quería identificar núcleos galácticos activos y estrellas variables entre las alertas de ALeRCE. Para hacerlo, analizo cómo cambia el brillo de cada objeto a lo largo del tiempo.',
    implementation:
      'Kafka recibe los eventos. Guardo el historial en PostgreSQL con TimescaleDB y analizo las series con PyTorch. Ejecuto los servicios en contenedores Docker para repetir los experimentos en local.',
    stack: ['Python', 'Kafka', 'PyTorch', 'TimescaleDB', 'FastAPI'],
  },
] as const;

export type Project = (typeof projects)[number];
export type Category = Project['category'];

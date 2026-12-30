export const posts = [
  {
    slug: '3',
    category: 'Astronomía',
    title: 'Cómo clasifico alertas astronómicas en tiempo real',
    subtitle:
      'Un pipeline de datos local diseñado para la ingesta, agregación estocástica y clasificación en tiempo real de Núcleos Galácticos Activos.',
    cover: '/v2/blog-3.webp',
    paragraphs: [
      'El universo es dinámico y observarlo ha cambiado radicalmente con telescopios como ZTF que generan millones de alertas cada noche. Recientemente desarrollé el AGN Predictive Sub-Broker, un pipeline de datos local diseñado para la ingesta, agregación estocástica y clasificación en tiempo real de Núcleos Galácticos Activos (AGNs) y Estrellas Variables, consumiendo el stream del broker oficial ALeRCE.',
      'A diferencia de ALeRCE, que procesa alertas genéricas utilizando heurísticas y modelos estáticos, este Sub-Broker actúa como un filtro topológico especializado. Se concentra exclusivamente en extraer parámetros físicos complejos para un tipo de objetos usando algoritmos de Aprendizaje Continuo (Incremental Learning). El modelo se entrena y actualiza progresivamente (SGD) a medida que llegan nuevos fotones en tiempo real.',
      'El corazón científico del proyecto radica en inferir características termodinámicas de los discos de acreción de los agujeros negros supermasivos. Para ello, intercepta series de tiempo fotométricas asincrónicas irregulares y aplica un modelo de Caminata Aleatoria Amortiguada (DRW) vectorizado en PyTorch, calculando la variabilidad a largo plazo y el tiempo de relajación de decaimiento temporal.',
      'Para manejar este flujo masivo de datos, implementé una Arquitectura Hexagonal y principios SOLID. El sistema emplea Apache Kafka para el streaming y control de Backpressure, PostgreSQL con TimescaleDB para el historial temporal, y una capa FastAPI para servir métricas. Todo orquestado dentro de contenedores Docker para un despliegue reproducible.',
      '¿Por qué local y no en la nube? El flujo incesante de datos astronómicos genera costos de cómputo y transferencia prohibitivos en servicios cloud para la exploración continua. Al ejecutarse de forma on-premise, los investigadores evitan costos exorbitantes, permitiéndoles iterar modelos de aprendizaje continuo y recalibrar sus parámetros estocásticos sin restricciones financieras.',
    ],
  },
  {
    slug: '2',
    category: 'Desarrollo con IA',
    title: 'Cómo validar el código que genera la IA',
    subtitle:
      'Cómo combinar especificaciones, pruebas y validación al trabajar con agentes de programación.',
    cover: '/v2/blog-2.webp',
    paragraphs: [
      'Con el auge de la inteligencia artificial generativa, el desarrollo de software ha entrado en una nueva era: el Desarrollo Dirigido por IA (AIDD - AI-Driven Development). Hoy en día, las herramientas de IA pueden generar miles de líneas de código en segundos. Sin embargo, esta velocidad introduce un desafío crítico: la confianza. ¿Cómo aseguramos que el código generado de manera autónoma o semi-autónoma es correcto, seguro y eficiente? Aquí es donde entra en juego el "Harness" o arnés de pruebas.',
      'El harness actúa como una infraestructura rigurosa de validación y simulación. En el desarrollo guiado por especificaciones (SDD), el arnés proporciona el entorno controlado donde el código de la IA se ejecuta, se estresa y se evalúa automáticamente. Sin un arnés robusto, delegar tareas a agentes autónomos de codificación sería como construir un rascacielos sobre arena movediza: no tendríamos forma de verificar de manera consistente que cada iteración mantiene la integridad del sistema.',
      'En el ciclo de AIDD, el arnés no es solo un conjunto de pruebas unitarias que se ejecutan al final; es una parte integral del ciclo continuo de retroalimentación. La IA propone cambios, el arnés evalúa y detecta regresiones o fallas de forma inmediata, y la IA utiliza esos resultados (logs de errores, fallas de compilación, cuellos de botella de rendimiento) para corregirse a sí misma. Este bucle de retroalimentación ultrarrápido transforma el arnés en el verdadero cerebro operativo de la automatización del software.',
      'Además de validar la funcionalidad básica, un harness moderno para AIDD debe evaluar aspectos no funcionales como el consumo de memoria, la latencia de las peticiones, la seguridad del código frente a vulnerabilidades comunes y la conformidad con los estándares arquitectónicos (como Clean Architecture). Al establecer límites rígidos pero flexibles a través del arnés, los desarrolladores pueden capacitar a las herramientas de IA para innovar con seguridad dentro de un marco de ingeniería seguro y controlado.',
      'En conclusión, la verdadera revolución de la IA en el desarrollo de software no radica en la generación de código sin control, sino en la capacidad de automatizar la validación y el refinamiento continuo. El harness es el eslabón indispensable que permite dar el salto de prototipos rápidos generados por IA a sistemas listos para producción empresarial. En la ingeniería moderna, diseñar un arnés sólido es la mayor garantía de éxito.',
    ],
  },
  {
    slug: '1',
    category: 'Reflexiones',
    title: 'El universo y la programación',
    subtitle:
      'El universo es vasto y se extiende a lo largo del espacio y el tiempo, mientras que la programación puede ser infinita en teoría...',
    cover: '/v2/blog-1.webp',
    paragraphs: [
      'Al adentrarnos en el universo de la programación, descubrimos un cosmos en miniatura. Los programadores son como arquitectos cósmicos, construyendo mundos virtuales a partir de líneas de código. Cada programa es un universo en sí mismo, con sus propias leyes, reglas y habitantes digitales. Al igual que el universo físico, el universo de la programación está regido por principios fundamentales. La lógica, la estructura y los patrones son los ladrillos que conforman ambos universos.',
      'La expansión infinita: Tanto el universo como la programación se caracterizan por su capacidad de expansión. El universo se expande constantemente, dando lugar a nuevas galaxias, estrellas y planetas. De manera similar, el mundo de la programación está en constante evolución, con el surgimiento de nuevos lenguajes, frameworks y tecnologías que amplían las fronteras de lo posible.',
      'La complejidad emergente: En ambos universos, la complejidad surge de la interacción de elementos simples. Las galaxias se forman a partir de la atracción gravitatoria de millones de estrellas, mientras que los programas más sofisticados son el resultado de la combinación de miles de líneas de código.',
      'La búsqueda de patrones: Tanto los astrónomos como los programadores dedican gran parte de su tiempo a buscar patrones y regularidades. Los astrónomos estudian las galaxias, las estrellas y los planetas para comprender las leyes que rigen el universo, mientras que los programadores analizan grandes cantidades de datos para identificar patrones que les permitan mejorar sus algoritmos.',
      'La relación entre el universo y la programación es cada vez más estrecha. A medida que avanzamos en nuestra comprensión del cosmos, también avanzamos en nuestra capacidad para crear mundos virtuales cada vez más complejos y realistas. En un futuro no muy lejano, podríamos ser capaces de simular universos completos en nuestros ordenadores, explorando los misterios del cosmos desde la comodidad de nuestros hogares.',
    ],
  },
] as const;

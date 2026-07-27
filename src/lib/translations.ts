/**
 * Copy de la Home de Fumicenter.
 *
 * El contenido proviene del sitio original (fumicenter.mex.tl), archivado en
 * `_archivo-original/`: misión, visión, valores, filosofía, garantías,
 * certificaciones y descripciones de plagas son textos reales de la empresa,
 * reescritos para web sin inventar datos nuevos.
 */
export const FUMICENTER_HOME = {
  es: {
    hero: {
      eyebrow: 'Control de plagas y desinfección · 24 hrs, los 365 días',
      title: 'Mano dura contra las plagas',
      highlight: 'en Cuernavaca y Morelos',
      description:
        'Manejo integrado de plagas y desinfección para empresas y casa habitación. Personal certificado, productos biodegradables sin olor y los certificados que cualquier autoridad le va a pedir.',
      primaryCta: 'Solicitar presupuesto gratis',
      secondaryCta: 'Ver servicios',
      licenseBadge: 'Lic. Federal Sanitaria 1008000534',
      assurances: [
        'Servicios garantizados o le devolvemos su dinero',
        'Productos biodegradables y sin olor',
        'Seguro contra daños materiales',
      ],
    },
    pests: {
      eyebrow: 'Control por tipo de plaga',
      title: 'Identificamos la plaga. Cortamos su ciclo.',
      description:
        'Cada plaga exige un tratamiento distinto. La inspección define la especie, el nivel de infestación y el método antes de aplicar cualquier producto.',
      cta: 'Ver tratamiento',
      items: [
        {
          slug: 'cucarachas',
          name: 'Cucarachas',
          description: 'Control de cocinas, drenajes y áreas de alimentos.',
          image: '/images/pests/cucarachas.webp',
        },
        {
          slug: 'roedores',
          name: 'Roedores',
          description: 'Ratas y ratones: estaciones, sellado y monitoreo.',
          image: '/images/pests/roedores.webp',
        },
        {
          slug: 'termitas',
          name: 'Termitas',
          description: 'Protección de madera, libros y estructuras.',
          image: '/images/pests/termitas.webp',
        },
        {
          slug: 'mosquitos',
          name: 'Mosco del dengue',
          description: 'Control de vectores Aedes y Culex.',
          image: '/images/pests/mosquitos.webp',
        },
        {
          slug: 'alacranes',
          name: 'Alacranes',
          description: 'Barrera perimetral y tratamiento de grietas.',
          image: '/images/pests/alacranes.webp',
        },
        {
          slug: 'hormigas',
          name: 'Hormigas',
          description: 'Tratamiento de la colonia, no solo del rastro.',
          image: '/images/pests/hormigas.webp',
        },
        {
          slug: 'aranas',
          name: 'Arañas',
          description: 'Viuda negra y violinista en rincones y perímetros.',
          image: '/images/pests/aranas.webp',
        },
        {
          slug: 'garrapatas',
          name: 'Garrapatas y pulgas',
          description: 'Patios, jardines y zonas de mascotas.',
          image: '/images/pests/garrapatas.webp',
        },
      ],
    },
    methods: {
      eyebrow: 'Métodos de aplicación',
      title: 'El tratamiento exacto para cada escenario',
      description:
        'Contamos con equipos de aplicación de alta tecnología para cualquier industria. La inspección define dónde y cómo intervenir, sin aplicar producto de más.',
      items: [
        {
          title: 'Aspersión',
          description:
            'Aplicación líquida perimetral para crear barreras en puntos de paso y refugio.',
          icon: 'spray',
        },
        {
          title: 'Gel Activo',
          description:
            'Cebos de alta atracción para control focalizado de cucarachas y hormigas.',
          icon: 'target',
        },
        {
          title: 'Nebulización',
          description:
            'Microgotas que alcanzan espacios aéreos y áreas de difícil acceso.',
          icon: 'wind',
        },
        {
          title: 'Polvos Residuales',
          description:
            'Tratamiento de grietas y hendiduras que conserva su acción en refugios ocultos.',
          icon: 'shield',
        },
        {
          title: 'Termonebulización',
          description:
            'Niebla térmica de alta penetración para naves, bodegas y exteriores amplios.',
          icon: 'cloud',
        },
      ],
    },
    about: {
      eyebrow: 'Fumicenter',
      title: 'Cuidadores y vigías de sus bienes, su salud y su prestigio',
      description:
        'Somos una empresa capacitada para usar los tratamientos más efectivos contra las plagas de forma segura y responsable, sin dañar de ninguna manera a su familia, su personal, sus mascotas o el medio ambiente.',
      secondary:
        'Ofrecemos una póliza de servicio que garantiza que, siguiendo nuestro programa, el control de plagas es total. Operamos desde Cuernavaca con atención en todo el estado de Morelos, las 24 horas, los 365 días del año.',
      audiences: [
        'Industrias',
        'Comercios',
        'Residencias',
        'Hoteles',
        'Hospitales',
        'Restaurantes',
        'Bodegas',
        'Escuelas',
        'Oficinas',
        'Comedores industriales',
        'Invernaderos',
        'Áreas verdes',
      ],
      pillars: [
        {
          title: 'Misión',
          text: 'Ofrecer y garantizar un servicio de control y manejo integral de plagas de la más alta calidad, accesible e inmejorable, a la mayor cantidad de clientes en todos los mercados.',
        },
        {
          title: 'Visión',
          text: 'Ser una empresa líder, con alta presencia regional y crecimiento constante, que nos permita establecer sucursales en las ciudades más importantes del país.',
        },
        {
          title: 'Valores',
          text: 'Ser reconocidos por nuestra cordialidad, profesionalismo, honestidad y respeto hacia nuestros colaboradores y, sobre todo, hacia nuestros clientes. Contribuir al medio ambiente usando de manera responsable nuestros recursos.',
        },
        {
          title: 'Filosofía',
          text: 'Nos comprometemos a demostrar una y otra vez que somos la mejor opción entre las demás compañías de control de plagas.',
        },
      ],
    },
    documentation: {
      eyebrow: 'Certificados de fumigación',
      title: 'La documentación que le exige la autoridad, en regla',
      description:
        'Contamos con experiencia para que usted no tenga que preocuparse por los requerimientos de las autoridades en cuanto a control de plagas. Todos los documentos son válidos para cualquier autoridad relacionada.',
      items: [
        {
          title: 'Orden de servicio',
          text: 'Se entrega en cada visita, con las medidas de control físico y químico utilizadas.',
        },
        {
          title: 'Contrato',
          text: 'Indica la frecuencia de las aplicaciones y el alcance del programa contratado.',
        },
        {
          title: 'Carpeta técnica',
          text: 'Fichas técnicas y hojas de seguridad, registro CICOPLAFEST, bitácoras, calendario y lay out.',
        },
        {
          title: 'Certificado de control de plagas',
          text: 'Documento que acredita el servicio ante Secretaría de Salud y demás autoridades.',
        },
      ],
    },
    promotion: {
      badge: 'Promoción vigente',
      title: 'Presupuesto sin costo y hasta 30 % de ahorro',
      description:
        'Llame ahora y reciba su presupuesto gratis. Además, si menciona este anuncio le decimos cómo ahorrar hasta un 30 % en sus próximos servicios.',
      priceLabel: 'Atención inmediata',
      price: '24 hrs',
      currency: '365 días',
      benefits: [
        'Presupuesto e inspección sin costo',
        'Servicio en horas no hábiles cuando lo necesita',
        'Asesoría en sanidad e higiene incluida',
      ],
      cta: 'Quiero mi presupuesto gratis',
    },
    testimonials: {
      eyebrow: 'Compromiso por escrito',
      title: 'Servicios garantizados o le devolvemos su dinero',
      badge: 'Aplica con contrato anual de frecuencia mensual',
      items: [
        {
          name: 'Garantía de respuesta',
          role: 'Servicio antes de 72 horas',
          text: 'Cuando usted ve una plaga necesita servicio de inmediato. Fumicenter lo hace sencillo con una línea de prioridad directa: su petición recibe respuesta inmediata para programar el servicio antes de 72 hrs.',
        },
        {
          name: 'Garantía de satisfacción',
          role: 'Las visitas que hagan falta',
          text: 'Si usted no está satisfecho con los resultados de los servicios programados, Fumicenter regresa las veces que sean necesarias para resolver esa insatisfacción.',
        },
        {
          name: 'Garantía de reembolso',
          role: 'A los 90 días',
          text: 'Si después de 90 días usted no está satisfecho, Fumicenter reembolsa la última mensualidad pagada por concepto del servicio.',
        },
      ],
      disclaimer:
        'Su saldo debe estar al corriente y el contrato debe ser anual con frecuencia mensual. El establecimiento debe estar alineado con las recomendaciones de sanidad y corrección de fallas estructurales indicadas en los reportes de servicio.',
    },
    coverage: {
      eyebrow: 'Cobertura en Morelos',
      title: 'Llegamos donde nos necesita',
      description:
        'Operamos desde Cuernavaca con atención en los principales municipios del estado, con el mismo estándar de servicio y documentación.',
      cta: 'Consultar disponibilidad',
      areas: [
        { name: 'Cuernavaca', slug: 'cuernavaca' },
        { name: 'Jiutepec', slug: 'jiutepec' },
        { name: 'Temixco', slug: 'temixco' },
        { name: 'Emiliano Zapata', slug: 'emiliano-zapata' },
        { name: 'Xochitepec', slug: 'xochitepec' },
        { name: 'Yautepec', slug: 'yautepec' },
        { name: 'Cuautla', slug: 'cuautla' },
        { name: 'Tepoztlán', slug: 'tepoztlan' },
      ],
    },
    blog: {
      eyebrow: 'Guías de prevención',
      title: 'Lo que conviene saber antes de que la plaga crezca',
      description:
        'Señales de actividad, medidas de prevención y cuándo conviene llamar a un profesional.',
      cta: 'Ver todas las guías',
      articles: [
        {
          category: 'Manejo integrado',
          title: 'Las 9 recomendaciones de un buen MIP para su negocio',
          summary:
            'Inspección, croquis, identificación, monitores y bitácora: cómo se arma un programa que sí funciona.',
        },
        {
          category: 'Alacranes',
          title: 'Alacranes en Morelos: cómo reducir el riesgo en casa',
          summary:
            'Dónde se refugian, qué revisar en el patio y cómo proteger a niños y mascotas.',
        },
        {
          category: 'Dengue',
          title: 'Mosco del dengue: prevención en patios y jardines',
          summary:
            'Criaderos que pasan desapercibidos y medidas prácticas para eliminarlos.',
        },
      ],
    },
    contact: {
      eyebrow: 'Línea directa las 24 hrs',
      title: 'La solución empieza con una llamada',
      description:
        'Cuéntenos qué plaga vio y en qué tipo de inmueble. Un especialista de Fumicenter lo orienta y coordina la inspección sin costo.',
      whatsappCta: 'Escribir por WhatsApp',
      phoneCta: 'Llamar ahora',
    },
  },
} as const

/**
 * El sitio se publica solo en español, así que las secciones leen
 * `FUMICENTER_HOME.es` directamente. Si algún día hay copy aprobado en inglés,
 * este es el punto donde conviene reintroducir el selector de idioma.
 */

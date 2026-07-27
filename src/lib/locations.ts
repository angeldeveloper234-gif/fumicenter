import {
  PEST_SERVICES,
  getPestService,
  getServiceOgImage,
  type PestService,
  type ServiceSlug,
} from './services'

export type CoverageSlug =
  | 'cuernavaca'
  | 'jiutepec'
  | 'temixco'
  | 'emiliano-zapata'
  | 'xochitepec'
  | 'yautepec'
  | 'cuautla'
  | 'tepoztlan'

export interface CoverageArea {
  slug: CoverageSlug
  name: string
  state: 'Morelos'
  h1: string
  metaTitle: string
  metaDescription: string
  shortDescription: string
  localContext: readonly string[]
  propertyTypes: readonly string[]
  commonPestSlugs: readonly ServiceSlug[]
  response: string
  relatedSlugs: readonly CoverageSlug[]
}

export const COVERAGE_AREAS: readonly CoverageArea[] = [
  {
    slug: 'cuernavaca',
    name: 'Cuernavaca',
    state: 'Morelos',
    h1: 'Fumigación y Control de Plagas en Cuernavaca',
    metaTitle: 'Fumigación en Cuernavaca — Certificados Válidos | Fumicenter',
    metaDescription:
      'Control de plagas y desinfección en Cuernavaca para empresas y casa habitación. Certificados de fumigación válidos ante cualquier autoridad y atención 24 hrs.',
    shortDescription:
      'Nuestra base operativa: atención para hoteles, restaurantes, oficinas y hogares de la capital.',
    localContext: [
      'Cuernavaca es la base de Fumicenter y el punto desde el que coordinamos servicios en todo el estado. La ciudad concentra hoteles, restaurantes, corporativos, escuelas y clínicas que necesitan acreditar su control de plagas ante Secretaría de Salud y demás autoridades, además de miles de casas con jardín y barranca cerca.',
      'El clima cálido durante casi todo el año y las barrancas que cruzan la ciudad permiten que cucarachas, alacranes y termitas encuentren alimento, humedad y refugio dentro de las propiedades. La inspección distingue la actividad real y define el tratamiento adecuado para cada inmueble.',
    ],
    propertyTypes: [
      'Hoteles, restaurantes y comercios',
      'Oficinas, escuelas y clínicas',
      'Casas y departamentos',
    ],
    commonPestSlugs: ['cucarachas', 'alacranes', 'termitas'],
    response:
      'Al operar desde Cuernavaca atendemos tanto visitas programadas como solicitudes urgentes. Antes de aplicar confirmamos la plaga, revisamos accesos y explicamos preparación, reingreso y seguimiento. Cada visita se documenta con su orden de servicio.',
    relatedSlugs: ['jiutepec', 'temixco', 'tepoztlan'],
  },
  {
    slug: 'jiutepec',
    name: 'Jiutepec',
    state: 'Morelos',
    h1: 'Fumigación y Control de Plagas en Jiutepec',
    metaTitle: 'Fumigación en Jiutepec — Industria y CIVAC | Fumicenter',
    metaDescription:
      'Manejo integrado de plagas en Jiutepec para naves industriales, cedis y comedores en CIVAC. Programa documentado con bitácora y carpeta técnica.',
    shortDescription:
      'Cobertura para la zona industrial de CIVAC, bodegas, cedis y fraccionamientos.',
    localContext: [
      'Jiutepec combina una de las zonas industriales más activas del estado con fraccionamientos y comercios de barrio. El movimiento constante de materia prima, tarimas y mercancía abre rutas de entrada para roedores e insectos que después se establecen en almacenes, comedores y áreas de servicio.',
      'En planta y en centros de distribución no basta con aplicar: la auditoría pide evidencia. Por eso el programa incluye croquis del establecimiento, monitores en áreas propensas, bitácora de avistamientos y registro de los químicos utilizados con sus aprobaciones vigentes.',
    ],
    propertyTypes: [
      'Naves industriales y cedis',
      'Comedores industriales y cocinas',
      'Fraccionamientos y comercios',
    ],
    commonPestSlugs: ['roedores', 'cucarachas', 'hormigas'],
    response:
      'Coordinamos la visita con responsables de mantenimiento u operación para intervenir sin frenar la actividad, incluso en horas no hábiles. El técnico deja indicaciones de preparación, reingreso y medidas preventivas que el personal puede sostener.',
    relatedSlugs: ['cuernavaca', 'emiliano-zapata', 'temixco'],
  },
  {
    slug: 'temixco',
    name: 'Temixco',
    state: 'Morelos',
    h1: 'Fumigación y Control de Plagas en Temixco',
    metaTitle: 'Fumigación en Temixco — Control de Alacranes | Fumicenter',
    metaDescription:
      'Control de alacranes, cucarachas y moscos en Temixco con barrera perimetral y tratamiento de grietas. Productos biodegradables y sin olor.',
    shortDescription:
      'Zona cálida con alta presencia de alacranes: barrera perimetral y tratamiento de grietas.',
    localContext: [
      'Temixco registra temperaturas más altas que el norte del estado y combina colonias habitacionales, balnearios y zonas de servicios. Ese calor sostenido favorece a los alacranes, que se refugian en grietas, materiales apilados, registros y zonas de obra.',
      'Muchas viviendas conservan patios con piedra, escombro o leña junto a los muros, condiciones ideales para que un alacrán permanezca cerca de la construcción. El control efectivo combina barrera perimetral, tratamiento de grietas y orden del entorno inmediato.',
    ],
    propertyTypes: [
      'Casas y patios',
      'Balnearios y áreas recreativas',
      'Escuelas, comercios y bodegas',
    ],
    commonPestSlugs: ['alacranes', 'cucarachas', 'mosquitos'],
    response:
      'Revisamos interior y perímetro para ubicar refugios reales antes de aplicar. El seguimiento se define según la actividad detectada, el tipo de construcción y la cercanía con terrenos o vegetación.',
    relatedSlugs: ['cuernavaca', 'xochitepec', 'emiliano-zapata'],
  },
  {
    slug: 'emiliano-zapata',
    name: 'Emiliano Zapata',
    state: 'Morelos',
    h1: 'Fumigación y Control de Plagas en Emiliano Zapata',
    metaTitle: 'Fumigación en Emiliano Zapata, Morelos | Fumicenter',
    metaDescription:
      'Control profesional de plagas en Emiliano Zapata para plazas comerciales, bodegas y desarrollos habitacionales. Servicio garantizado y documentado.',
    shortDescription:
      'Atención para desarrollos habitacionales, plazas comerciales y naves sobre la federal.',
    localContext: [
      'Emiliano Zapata ha crecido con desarrollos habitacionales, plazas comerciales y bodegas ubicadas cerca de vías de alto tránsito. La combinación de obra nueva, terrenos baldíos y comercios de alimentos facilita el desplazamiento de roedores y cucarachas entre propiedades vecinas.',
      'En conjuntos habitacionales la inspección debe considerar ductos, drenajes compartidos y áreas comunes: tratar solo el departamento donde apareció la señal deja activo el foco real. En comercios, el control se enfoca en almacén, cocina y manejo de residuos.',
    ],
    propertyTypes: [
      'Plazas y locales comerciales',
      'Bodegas y talleres',
      'Casas y conjuntos habitacionales',
    ],
    commonPestSlugs: ['cucarachas', 'roedores', 'alacranes'],
    response:
      'Ajustamos el horario del servicio a la operación del inmueble y explicamos qué preparar antes de la aplicación. Al terminar entregamos recomendaciones concretas para reducir accesos y reincidencia.',
    relatedSlugs: ['jiutepec', 'temixco', 'xochitepec'],
  },
  {
    slug: 'xochitepec',
    name: 'Xochitepec',
    state: 'Morelos',
    h1: 'Fumigación y Control de Plagas en Xochitepec',
    metaTitle: 'Fumigación en Xochitepec — Hoteles y Jardines | Fumicenter',
    metaDescription:
      'Fumigación en Xochitepec para hoteles, balnearios, jardines de eventos y casas. Termonebulización y control de moscos con productos biodegradables.',
    shortDescription:
      'Servicio para hoteles, balnearios y jardines de eventos rodeados de vegetación.',
    localContext: [
      'Xochitepec concentra hoteles, balnearios, quintas y jardines de eventos con amplias áreas verdes y cuerpos de agua. Ese entorno, sumado al clima cálido, sostiene poblaciones de moscos y facilita la presencia de alacranes y arañas en jardines y bodegas.',
      'Para un evento al aire libre no basta una aplicación general: hay que revisar recipientes con agua, vegetación densa y perímetros antes de decidir el tratamiento. La termonebulización permite cubrir jardines extensos poco antes del evento.',
    ],
    propertyTypes: [
      'Hoteles y balnearios',
      'Jardines de eventos y quintas',
      'Casas con jardín',
    ],
    commonPestSlugs: ['mosquitos', 'alacranes', 'aranas'],
    response:
      'Programamos la aplicación en función del evento o de la ocupación del inmueble. El técnico indica tiempos de reingreso, protección de alimentos y las medidas para mantener el resultado.',
    relatedSlugs: ['temixco', 'emiliano-zapata', 'cuernavaca'],
  },
  {
    slug: 'yautepec',
    name: 'Yautepec',
    state: 'Morelos',
    h1: 'Fumigación y Control de Plagas en Yautepec',
    metaTitle: 'Fumigación en Yautepec — Casas y Huertas | Fumicenter',
    metaDescription:
      'Control de alacranes, roedores y garrapatas en Yautepec. Fumigación profesional para casas, huertas, bodegas y negocios locales.',
    shortDescription:
      'Propiedades cercanas a huertas y terrenos con actividad de alacranes y garrapatas.',
    localContext: [
      'En Yautepec conviven zonas urbanas con huertas, terrenos de cultivo y áreas de vegetación abierta. Esa transición permite que alacranes, roedores y garrapatas se desplacen desde el terreno hacia patios, bodegas y zonas donde descansan las mascotas.',
      'Los avistamientos nocturnos, las marcas de roído en costales y las garrapatas que reaparecen tras el tratamiento veterinario son señales para revisar el entorno completo. El control considera interior, perímetro y orden de los materiales almacenados.',
    ],
    propertyTypes: [
      'Casas y patios',
      'Huertas y propiedades rurales',
      'Bodegas y comercios locales',
    ],
    commonPestSlugs: ['alacranes', 'garrapatas', 'roedores'],
    response:
      'Definimos barreras, estaciones o tratamiento exterior según lo encontrado en la inspección. También dejamos acciones simples para ordenar el terreno y vigilar los puntos críticos.',
    relatedSlugs: ['cuautla', 'tepoztlan', 'cuernavaca'],
  },
  {
    slug: 'cuautla',
    name: 'Cuautla',
    state: 'Morelos',
    h1: 'Fumigación y Control de Plagas en Cuautla',
    metaTitle: 'Fumigación en Cuautla, Morelos — Documentada | Fumicenter',
    metaDescription:
      'Fumigación y desinfección en Cuautla para hospitales, escuelas, mercados y comercios. Certificados de control de plagas válidos ante la autoridad.',
    shortDescription:
      'Atención en la zona oriente para hospitales, escuelas, mercados y comercios.',
    localContext: [
      'Cuautla concentra comercio, hospitales, escuelas y zonas habitacionales en la región oriente del estado. El calor y los periodos de lluvia sostienen la actividad de insectos, mientras que los mercados y las áreas de alimentos ofrecen refugio permanente a cucarachas y roedores.',
      'En inmuebles con atención al público, actuar pronto protege la limpieza, la continuidad operativa y la confianza del cliente. Antes de aplicar revisamos almacenes, drenajes, cocinas y manejo de residuos para ubicar el foco y no solo la señal visible.',
    ],
    propertyTypes: [
      'Hospitales, clínicas y escuelas',
      'Mercados, comercios y cocinas',
      'Viviendas y departamentos',
    ],
    commonPestSlugs: ['cucarachas', 'roedores', 'mosquitos'],
    response:
      'Coordinamos horarios con responsables de operación y dejamos medidas preventivas claras para el personal. El seguimiento se programa según el nivel de actividad detectado y queda registrado en bitácora.',
    relatedSlugs: ['yautepec', 'tepoztlan', 'emiliano-zapata'],
  },
  {
    slug: 'tepoztlan',
    name: 'Tepoztlán',
    state: 'Morelos',
    h1: 'Fumigación y Control de Plagas en Tepoztlán',
    metaTitle: 'Fumigación en Tepoztlán — Hospedajes y Casas | Fumicenter',
    metaDescription:
      'Control de plagas en Tepoztlán para hospedajes, restaurantes y casas de descanso. Tratamiento de termitas, alacranes y arañas sin olor.',
    shortDescription:
      'Casas de descanso y hospedajes al pie del cerro, con mucha madera y vegetación.',
    localContext: [
      'Tepoztlán mantiene una relación cercana entre las construcciones y el entorno natural del cerro. Casas de descanso, hospedajes y restaurantes suelen usar madera, techos de teja y terrazas abiertas, elementos que favorecen la actividad de termitas, arañas y alacranes.',
      'Las propiedades que permanecen cerradas entre semana también resultan atractivas para roedores y fauna que busca refugio. Revisar madera, humedad, accesos y perímetro permite intervenir puntos concretos en lugar de aplicar producto de forma general.',
    ],
    propertyTypes: [
      'Hospedajes, posadas y villas',
      'Restaurantes y terrazas',
      'Casas de descanso',
    ],
    commonPestSlugs: ['termitas', 'aranas', 'alacranes'],
    response:
      'Combinamos inspección interior y exterior con tratamientos focalizados en madera y perímetro. Coordinamos la visita para reducir interrupciones en propiedades habitadas o con huéspedes.',
    relatedSlugs: ['cuernavaca', 'yautepec', 'cuautla'],
  },
] as const

export function getCoverageArea(slug: string) {
  return COVERAGE_AREAS.find((area) => area.slug === slug)
}

export function getAreaCommonPests(area: CoverageArea) {
  return area.commonPestSlugs
    .map((slug) => getPestService(slug))
    .filter((service): service is PestService => Boolean(service))
}

export function getCoverageOgImage(area: CoverageArea) {
  return getServiceOgImage(area.commonPestSlugs[0])
}

export function getRelatedAreas(area: CoverageArea) {
  return area.relatedSlugs
    .map((slug) => getCoverageArea(slug))
    .filter((related): related is CoverageArea => Boolean(related))
}

export const ALL_AREA_SERVICES = PEST_SERVICES

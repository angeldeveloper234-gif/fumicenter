/**
 * Catálogo de servicios por plaga de Fumicenter.
 *
 * La información entomológica (especies, ciclo, síntomas y medidas de
 * prevención) proviene del sitio original de la empresa, archivado en
 * `_archivo-original/`, revisada y reescrita para web.
 */
export type ServiceSlug =
  | 'cucarachas'
  | 'roedores'
  | 'termitas'
  | 'mosquitos'
  | 'alacranes'
  | 'hormigas'
  | 'aranas'
  | 'garrapatas'

export type ControlMethod =
  | 'Aspersión'
  | 'Gel Activo'
  | 'Nebulización'
  | 'Polvos Residuales'
  | 'Termonebulización'
  | 'Estaciones de cebo'
  | 'Sellado de accesos'

export interface PestService {
  slug: ServiceSlug
  name: string
  cardDescription: string
  image: string
  imageAlt: string
  h1: string
  metaTitle: string
  metaDescription: string
  intro: string
  problem: readonly string[]
  signs: readonly string[]
  treatmentIntro: string
  methods: readonly ControlMethod[]
  recommendations: readonly string[]
  includes: readonly string[]
  faqs: readonly {
    question: string
    answer: string
  }[]
  relatedSlugs: readonly ServiceSlug[]
}

export const CONTROL_METHODS = {
  'Aspersión':
    'Aplicación líquida perimetral para crear barreras efectivas en los puntos de paso y refugio.',
  'Gel Activo':
    'Cebos de alta atracción para un control focalizado que alcanza la colonia sin saturar el ambiente.',
  'Nebulización':
    'Microgotas que alcanzan áreas difíciles y espacios aéreos donde se concentra la actividad.',
  'Polvos Residuales':
    'Tratamiento de grietas y hendiduras que conserva su acción en refugios de difícil acceso.',
  'Termonebulización':
    'Niebla térmica de alta penetración para naves, bodegas, exteriores amplios y techos elevados.',
  'Estaciones de cebo':
    'Dispositivos protegidos y ubicados en rutas estratégicas para controlar y monitorear la actividad de roedores.',
  'Sellado de accesos':
    'Corrección de aberturas y pasos detectados para reducir el ingreso de nuevos ejemplares al inmueble.',
} as const

export const PEST_SERVICES: readonly PestService[] = [
  {
    slug: 'cucarachas',
    name: 'Cucarachas',
    cardDescription: 'Control de cocinas, drenajes y áreas de alimentos.',
    image: '/images/pests/cucarachas.webp',
    imageAlt:
      'Cucaracha sobre una superficie durante una inspección de control de plagas',
    h1: 'Control de Cucarachas en Cuernavaca y Morelos',
    metaTitle: 'Control de Cucarachas en Cuernavaca — Presupuesto Gratis',
    metaDescription:
      'Eliminamos cucaracha alemana y americana en Cuernavaca y Morelos con gel activo, aspersión y seguimiento documentado. Presupuesto sin costo.',
    intro:
      'Las cucarachas pueden perjudicar gravemente su hogar, su negocio, su imagen y su reputación. Tratamos los refugios donde la colonia se reproduce, no solo los ejemplares visibles.',
    problem: [
      'Entran por grietas, drenajes, huecos de ventilación o material transportable, y buscan comida, calor y agua para establecerse. Están presentes todo el año y se reproducen con facilidad: una sola cápsula de huevos puede albergar de 24 a 48 huevecillos y los adultos llegan a vivir entre 12 y 15 meses.',
      'Las especies de mayor importancia en la región son Blattella germanica, la cucaracha de cocina, y Periplaneta americana, la cucaracha de drenajes. Aplicar aerosol sobre los insectos visibles da un alivio temporal, pero no alcanza ootecas ni refugios internos: por eso localizamos los focos de actividad antes de tratar.',
    ],
    signs: [
      'Rastros oscuros o pequeños excrementos dentro de alacenas y cajones.',
      'Olor característico y persistente en cocinas, bodegas o cuartos húmedos.',
      'Ootecas o cápsulas de huevos ocultas en esquinas, bisagras y electrodomésticos.',
      'Ejemplares que corren al encender la luz durante la noche.',
    ],
    treatmentIntro:
      'Aplicamos Gel Activo en puntos protegidos de alimentación y refugio, complementado con Aspersión perimetral cuando la inspección lo requiere. La combinación permite trabajar sobre la colonia y bloquear rutas de entrada sin aplicar producto de más.',
    methods: ['Gel Activo', 'Aspersión'],
    recommendations: [
      'Guardar alimentos y alimento para mascotas en recipientes cerrados.',
      'Corregir fugas y secar fregaderos o superficies húmedas por la noche.',
      'Reducir agua y humedad en cocina, baños y áreas de almacenaje.',
      'Evitar acumulación de cartón y sellar grietas alrededor de tuberías.',
    ],
    includes: [
      'Inspección de focos y rutas',
      'Aplicación profesional',
      'Orden de servicio por visita',
      'Garantía del tratamiento',
    ],
    faqs: [
      {
        question: '¿Tengo que salir del inmueble durante el servicio?',
        answer:
          'Depende del nivel de actividad y del método elegido. Antes de comenzar, el técnico explica la preparación, el tiempo de aplicación y las indicaciones de reingreso para personas y mascotas.',
      },
      {
        question: '¿Cuándo se empieza a notar el resultado?',
        answer:
          'La actividad disminuye de forma progresiva porque el tratamiento debe alcanzar los refugios. El técnico define el plazo de revisión según la especie, el nivel de infestación y las condiciones del inmueble.',
      },
      {
        question: '¿Entregan documentación del servicio?',
        answer:
          'Sí. Cada visita se documenta con una orden de servicio y, cuando el programa lo incluye, se integra la carpeta técnica con fichas de seguridad y el certificado de control de plagas.',
      },
    ],
    relatedSlugs: ['hormigas', 'roedores', 'termitas'],
  },
  {
    slug: 'roedores',
    name: 'Roedores',
    cardDescription: 'Ratas y ratones: estaciones, sellado y monitoreo.',
    image: '/images/pests/roedores.webp',
    imageAlt:
      'Roedor identificado durante un servicio profesional de control de ratas y ratones',
    h1: 'Control de Roedores (Ratas y Ratones) en Morelos',
    metaTitle: 'Control de Roedores en Cuernavaca — Ratas y Ratones',
    metaDescription:
      'Control profesional de ratas y ratones en Cuernavaca y Morelos con estaciones de cebo seguras, sellado de accesos y monitoreo documentado.',
    intro:
      'Controlamos ratas y ratones en casas, restaurantes, bodegas y naves industriales con una estrategia que reduce la población y corrige los accesos que mantienen el problema.',
    problem: [
      'Poseen dientes muy poderosos: pueden roer madera, empaques, cables e incluso tuberías. Son de hábitos nocturnos y actúan como vectores de enfermedades peligrosas para el ser humano. Debido a sus instintos, son capaces de identificar y evitar trampas, cebos y pesticidas mal colocados.',
      'Las especies de mayor importancia son Rattus rattus (rata negra), Rattus norvegicus (rata de drenaje), Mus musculus (ratón doméstico) y Apodemus sylvaticus (ratón de campo). Colocar trampas al azar no resuelve una infestación activa: primero hay que reconocer la especie, sus recorridos y las condiciones que le permiten permanecer.',
    ],
    signs: [
      'Excrementos en almacenes, plafones, cajones o detrás de equipos.',
      'Marcas de roído en costales, empaques, cables o marcos de puerta.',
      'Manchas de grasa a lo largo de muros y rutas de desplazamiento.',
      'Ruidos nocturnos en entrepisos, falsos plafones o techos.',
    ],
    treatmentIntro:
      'Instalamos Estaciones de cebo protegidas en las rutas detectadas y trabajamos el Sellado de accesos para cortar el reingreso. El programa incluye revisión periódica de las estaciones y registro de la actividad en bitácora.',
    methods: ['Estaciones de cebo', 'Sellado de accesos'],
    recommendations: [
      'Almacenar producto sobre tarimas y separado de los muros.',
      'Controlar los desechos generados por alimentos o material orgánico.',
      'Colocar guardapolvos en puertas y mallas en ventilaciones.',
      'Retirar escombro, cacharros y maleza pegados a la construcción.',
    ],
    includes: [
      'Inspección de rutas y madrigueras',
      'Estaciones señalizadas y con registro',
      'Revisión y monitoreo programado',
      'Recomendaciones de exclusión',
    ],
    faqs: [
      {
        question: '¿Las estaciones de cebo son seguras con niños y mascotas?',
        answer:
          'Se instalan estaciones cerradas, aseguradas y ubicadas fuera del alcance directo. El técnico registra su ubicación y explica las precauciones a seguir en el inmueble.',
      },
      {
        question: '¿Sirve solo con poner cebo?',
        answer:
          'No. Sin corregir los accesos y las condiciones que atraen a los roedores, la población se restablece. Por eso el programa combina control, sellado y monitoreo.',
      },
    ],
    relatedSlugs: ['cucarachas', 'garrapatas', 'termitas'],
  },
  {
    slug: 'termitas',
    name: 'Termitas',
    cardDescription: 'Protección de madera, libros y estructuras.',
    image: '/images/pests/termitas.webp',
    imageAlt:
      'Daño en madera provocado por termitas durante una inspección estructural',
    h1: 'Control de Termitas en Cuernavaca y Morelos',
    metaTitle: 'Control de Termitas en Cuernavaca — Madera y Estructuras',
    metaDescription:
      'Tratamiento profesional de termitas de madera seca y subterráneas en Cuernavaca y Morelos. Protección de vigas, muebles, archivo y estructuras.',
    intro:
      'Las termitas dañan madera, libros, archivo y obras de arte además de productos almacenados, y suelen detectarse cuando el daño ya está avanzado. Inspeccionamos la estructura antes de definir el tratamiento.',
    problem: [
      'Muchas especies son de vida subterránea, otras son arbóreas y otras construyen colonias en forma de montículos. No digieren la celulosa por sí solas, pero aprovechan sus nutrientes gracias a los microorganismos de su intestino. Una colonia puede contar con más de dos millones de individuos y en cada una hay una sola reina.',
      'Carecen de alas salvo en época de reproducción, cuando algunas las desarrollan y abandonan el grupo para formar nuevas colonias. Las de mayor importancia son Cryptotermes brevis, termita de madera seca, y Coptotermes formosanus, termita subterránea. Son fotosensibles, por lo que trabajan ocultas dentro del material.',
    ],
    signs: [
      'Alas desprendidas cerca de ventanas, marcos o luminarias.',
      'Madera que suena hueca al golpearla o cede al presionarla.',
      'Túneles de tierra sobre muros, cimientos o columnas.',
      'Polvillo o pequeños gránulos bajo muebles, vigas o marcos.',
    ],
    treatmentIntro:
      'Combinamos Polvos Residuales e inyección en la madera afectada con Aspersión perimetral cuando existe actividad subterránea. La inspección determina si el foco está en el mobiliario, en la estructura o en el terreno.',
    methods: ['Polvos Residuales', 'Aspersión'],
    recommendations: [
      'Evitar el contacto directo de madera con suelo o terreno húmedo.',
      'Corregir filtraciones en techos, muros y bajantes.',
      'Ventilar archivos, bodegas y espacios cerrados con madera almacenada.',
      'Revisar periódicamente marcos, vigas y muebles antiguos.',
    ],
    includes: [
      'Inspección estructural',
      'Tratamiento focalizado en madera',
      'Reporte de puntos afectados',
      'Recomendaciones de mantenimiento',
    ],
    faqs: [
      {
        question: '¿Se puede tratar sin desmontar los muebles?',
        answer:
          'En la mayoría de los casos sí. El tratamiento se aplica en los puntos de actividad detectados; el técnico indica si alguna pieza requiere manejo distinto por el nivel de daño.',
      },
      {
        question: '¿Cómo sé si son termitas o carcoma?',
        answer:
          'Cambian las señales, el tipo de galería y el residuo que dejan. La identificación en sitio define el producto y el método, por eso la inspección es el primer paso.',
      },
    ],
    relatedSlugs: ['hormigas', 'cucarachas', 'roedores'],
  },
  {
    slug: 'mosquitos',
    name: 'Mosco del dengue',
    cardDescription: 'Control de vectores Aedes y Culex.',
    image: '/images/pests/mosquitos.webp',
    imageAlt:
      'Mosquito adulto, vector de dengue, durante un servicio de control de vectores',
    h1: 'Control del Mosco del Dengue en Cuernavaca y Morelos',
    metaTitle: 'Control del Mosco del Dengue en Cuernavaca | Fumicenter',
    metaDescription:
      'Control profesional de vectores contra el mosco del dengue en Cuernavaca y Morelos: reducción de criaderos, tratamiento de adultos y termonebulización.',
    intro:
      'El dengue se transmite por la picadura de las hembras infectadas de mosquitos del género Aedes. Un control efectivo trabaja sobre dos frentes: los criaderos y los adultos.',
    problem: [
      'Se trata de una enfermedad infectocontagiosa grave. Los síntomas más comunes son fiebre alta, dolor de cabeza en la zona frontal, dolor detrás de los ojos que se exacerba con el movimiento ocular, dolores musculares y articulares, inapetencia, erupción en tórax y miembros inferiores, náuseas y vómitos. La población más sensible son los niños de 2 a 14 años y los adultos mayores.',
      'Además del dengue, los mosquitos son vectores de otras enfermedades como paludismo, fiebre amarilla y filariasis linfática. Junto a Aedes, el género Culex también prolifera en recipientes y aguas acumuladas alrededor de las viviendas, por lo que el tratamiento debe considerar todo el entorno.',
    ],
    signs: [
      'Picaduras frecuentes al amanecer y al atardecer.',
      'Recipientes, floreros, llantas o canaletas con agua acumulada.',
      'Actividad concentrada cerca de vegetación densa y zonas sombreadas.',
      'Larvas visibles en depósitos, cisternas o tambos destapados.',
    ],
    treatmentIntro:
      'Aplicamos Termonebulización o Nebulización para el control de adultos en jardines, patios y áreas perimetrales, junto con la revisión y el tratamiento de los puntos donde se acumula agua.',
    methods: ['Termonebulización', 'Nebulización', 'Aspersión'],
    recommendations: [
      'Ordenar los recipientes que puedan acumular agua y colocarlos boca abajo.',
      'Cortar o podar periódicamente el pasto y la vegetación del jardín.',
      'Colocar mosquiteros en puertas y ventanas.',
      'Atender las recomendaciones del personal sanitario sobre criaderos potenciales.',
    ],
    includes: [
      'Revisión de criaderos',
      'Control de adultos',
      'Tratamiento perimetral',
      'Recomendaciones de prevención',
    ],
    faqs: [
      {
        question: '¿Cuánto dura el efecto de una nebulización?',
        answer:
          'Depende del clima, del entorno y de si persisten criaderos cerca. Por eso la aplicación se acompaña siempre de la revisión de recipientes y vegetación.',
      },
      {
        question: '¿Se puede aplicar antes de un evento al aire libre?',
        answer:
          'Sí. Programamos el servicio con anticipación al evento y el técnico indica los tiempos de reingreso y la protección de alimentos.',
      },
    ],
    relatedSlugs: ['garrapatas', 'alacranes', 'aranas'],
  },
  {
    slug: 'alacranes',
    name: 'Alacranes',
    cardDescription: 'Barrera perimetral y tratamiento de grietas.',
    image: '/images/pests/alacranes.webp',
    imageAlt:
      'Alacrán localizado durante una inspección de control de plagas en un domicilio',
    h1: 'Control de Alacranes en Cuernavaca y Morelos',
    metaTitle: 'Control de Alacranes en Cuernavaca — Barrera Perimetral',
    metaDescription:
      'Control de alacranes en Cuernavaca y Morelos con barrera perimetral, tratamiento de grietas y revisión de refugios. Servicio con garantía.',
    intro:
      'Los alacranes de los géneros Centruroides y Vaejovis son los de mayor importancia sanitaria en la región. Su control combina barrera perimetral, tratamiento de grietas y orden del entorno inmediato.',
    problem: [
      'Poseen un aguijón venenoso en la punta de la cola y su tamaño varía de 3 a 7 cm según la especie. Habitan normalmente en lugares cálidos, cerca de escombros o cacharros, y pueden tener dos camadas al año de entre 30 y 40 crías.',
      'Su veneno es neurotóxico: afecta al sistema nervioso y el cuadro clínico depende de la cantidad inoculada. Suele producir dolor intenso en el sitio de la picadura y, en casos graves, dificultad respiratoria y alteraciones cardiovasculares que requieren atención médica inmediata. Por el clima de Morelos, la actividad se sostiene buena parte del año.',
    ],
    signs: [
      'Avistamientos nocturnos en muros, techos o pisos.',
      'Presencia de escombro, leña o material apilado junto a la construcción.',
      'Grietas, registros y juntas sin sellar en el perímetro.',
      'Ejemplares dentro de calzado, ropa o áreas de guardado.',
    ],
    treatmentIntro:
      'Trabajamos con Aspersión perimetral y Polvos Residuales en grietas, registros y hendiduras donde el alacrán se refugia. La inspección de interior y exterior define los puntos reales de actividad.',
    methods: ['Aspersión', 'Polvos Residuales'],
    recommendations: [
      'Mantener limpio el interior y cambiar de lugar los elementos acumulados.',
      'Eliminar grietas en muros y pisos del interior.',
      'Podar constantemente pasto y arbustos.',
      'Evitar la acumulación de cacharros: escombro, piedras y madera.',
    ],
    includes: [
      'Inspección interior y perimetral',
      'Barrera y tratamiento de grietas',
      'Revisión de puntos críticos',
      'Recomendaciones de orden del entorno',
    ],
    faqs: [
      {
        question: '¿El tratamiento es seguro con niños y mascotas?',
        answer:
          'Los productos que aplicamos son biodegradables y sin olor. El técnico indica la preparación previa y los tiempos de reingreso para personas y mascotas.',
      },
      {
        question: '¿Cada cuánto conviene repetir el servicio?',
        answer:
          'La frecuencia se define según la actividad detectada, el tipo de construcción y la cercanía con terrenos, barrancas o vegetación.',
      },
    ],
    relatedSlugs: ['aranas', 'cucarachas', 'mosquitos'],
  },
  {
    slug: 'hormigas',
    name: 'Hormigas',
    cardDescription: 'Tratamiento de la colonia, no solo del rastro.',
    image: '/images/pests/hormigas.webp',
    imageAlt:
      'Hormigas en fila durante una inspección de control de plagas en una cocina',
    h1: 'Control de Hormigas en Cuernavaca y Morelos',
    metaTitle: 'Control de Hormigas en Cuernavaca — Gel Activo',
    metaDescription:
      'Control de hormigas en Cuernavaca y Morelos con gel activo y aspersión focalizada. Tratamos la colonia completa, no solo el rastro visible.',
    intro:
      'Las hormigas son insectos sociales que viven en colonias con una o más reinas, soldados, nodrizas, zánganos y muchas obreras. Eliminar el rastro visible no reduce la colonia: el tratamiento debe llegar al nido.',
    problem: [
      'Las especies de mayor importancia varían mucho en tamaño y en lo que buscan. La hormiga de fuego (Solenopsis) muerde y mide de 2 a 7 mm; la argentina (Iridomyrmex humilis) es de color negro y mide de 2 a 6 mm; la trozadora (Atta sp.) corta hojas y mide de 2 a 12 mm.',
      'Otras especies frecuentes son la faraona (Monomorium pharaonis), que se alimenta de azúcares; la ladrona (Solenopsis molesta), que prefiere las carnes; la pequeña negra (Monomorium minimum), atraída por dulces y grasas; y la carpintera (Camponotus sp.), de 6 a 18 mm, que anida en la madera. Identificar la especie define el cebo y el método.',
    ],
    signs: [
      'Filas constantes hacia una fuente de alimento o de humedad.',
      'Pequeños montículos de tierra en juntas, macetas o pisos.',
      'Aserrín fino cerca de marcos y muebles, en el caso de la carpintera.',
      'Actividad que reaparece a los pocos días de limpiar el rastro.',
    ],
    treatmentIntro:
      'Aplicamos Gel Activo en las rutas detectadas para que las obreras lo transporten al nido, complementado con Aspersión en el perímetro cuando la colonia está en el exterior.',
    methods: ['Gel Activo', 'Aspersión'],
    recommendations: [
      'No limpiar con productos aromáticos los puntos donde se aplicó el cebo.',
      'Guardar azúcares, dulces y grasas en recipientes cerrados.',
      'Sellar juntas y ranuras en pisos, ventanas y marcos.',
      'Separar macetas y jardineras del contacto directo con muros.',
    ],
    includes: [
      'Identificación de la especie',
      'Cebo focalizado en rutas',
      'Tratamiento perimetral',
      'Seguimiento del resultado',
    ],
    faqs: [
      {
        question: '¿Por qué me dijeron que no limpiara el rastro?',
        answer:
          'El rastro químico guía a las obreras hacia el cebo. Si se borra o se cubre con aromatizantes, el producto deja de llegar al nido y el control se retrasa.',
      },
      {
        question: '¿Sirve el insecticida de casa?',
        answer:
          'Elimina las obreras visibles, pero no a la reina ni a la cría. En muchos casos dispersa la colonia y hace más difícil el control posterior.',
      },
    ],
    relatedSlugs: ['cucarachas', 'termitas', 'aranas'],
  },
  {
    slug: 'aranas',
    name: 'Arañas',
    cardDescription: 'Viuda negra y violinista en rincones y perímetros.',
    image: '/images/pests/aranas.webp',
    imageAlt:
      'Araña en su telaraña localizada durante una inspección de control de plagas',
    h1: 'Control de Arañas en Cuernavaca y Morelos',
    metaTitle: 'Control de Arañas en Cuernavaca — Viuda Negra y Violinista',
    metaDescription:
      'Control de arañas en Cuernavaca y Morelos, incluidas viuda negra y araña violinista. Tratamiento de rincones, techos, bodegas y perímetros.',
    intro:
      'No todas las arañas representan un riesgo, pero dos especies sí exigen atención en la región: la viuda negra y la araña violinista. Identificarlas define la urgencia y el tratamiento.',
    problem: [
      'Latrodectus mactans, la viuda negra, es la araña de mayor importancia médica en México. Es de color negro y presenta una marca en forma de reloj de arena rojo en el abdomen. Habita normalmente en lugares oscuros, cerca de escombros o cacharros.',
      'Loxosceles sp., la araña violinista, es la segunda de mayor importancia en el país. Se caracteriza por una figura en forma de violín en el dorso, y su mordedura puede provocar necrosis del tejido en la zona afectada. Suele habitar en espacios poco transitados: bodegas, clósets, detrás de cuadros o entre material almacenado.',
    ],
    signs: [
      'Telarañas irregulares en rincones, techos, bodegas y sótanos.',
      'Ejemplares en zonas poco transitadas o detrás de material almacenado.',
      'Escombro, piedra o madera acumulada junto a la construcción.',
      'Presencia frecuente de otros insectos, que son su fuente de alimento.',
    ],
    treatmentIntro:
      'Combinamos Aspersión en rincones, techos y perímetro con Polvos Residuales en grietas y espacios de guardado. Reducir la población de insectos del inmueble también reduce su alimento.',
    methods: ['Aspersión', 'Polvos Residuales'],
    recommendations: [
      'Mantener limpio el interior y mover periódicamente lo almacenado.',
      'Sacudir ropa, calzado y herramientas antes de usarlos.',
      'Evitar acumulación de escombro, piedras y madera.',
      'Eliminar grietas y sellar accesos en muros interiores.',
    ],
    includes: [
      'Identificación de especies de riesgo',
      'Tratamiento de rincones y perímetro',
      'Revisión de áreas de guardado',
      'Recomendaciones de prevención',
    ],
    faqs: [
      {
        question: '¿Qué hago si me mordió una araña?',
        answer:
          'Acuda de inmediato a atención médica y, de ser posible, lleve el ejemplar para su identificación. Nuestro servicio es de control ambiental, no de atención clínica.',
      },
      {
        question: '¿Por qué vuelven a aparecer telarañas?',
        answer:
          'Las arañas siguen a sus presas. Si el inmueble mantiene actividad de otros insectos, conviene tratarlos también para reducir la fuente de alimento.',
      },
    ],
    relatedSlugs: ['alacranes', 'cucarachas', 'hormigas'],
  },
  {
    slug: 'garrapatas',
    name: 'Garrapatas y pulgas',
    cardDescription: 'Patios, jardines y zonas de mascotas.',
    image: '/images/pests/garrapatas.webp',
    imageAlt:
      'Garrapata localizada durante un servicio de control de ectoparásitos',
    h1: 'Control de Garrapatas y Pulgas en Cuernavaca y Morelos',
    metaTitle: 'Control de Garrapatas y Pulgas en Cuernavaca | Fumicenter',
    metaDescription:
      'Control de garrapatas y pulgas en Cuernavaca y Morelos. Tratamiento de patios, jardines, áreas de mascotas y zonas de descanso.',
    intro:
      'Garrapatas y pulgas son parásitos externos que se alimentan de sangre y actúan como vectores de varias enfermedades. Tratar al animal no basta: hay que tratar también el ambiente.',
    problem: [
      'Existen dos familias reconocidas de garrapatas, Ixodidae y Argasidae, que atacan a numerosos mamíferos, incluido el ser humano. Su único método de transmisión es el contacto directo y pueden esperar meses hasta encontrar un hospedador. Entre las enfermedades asociadas a su picadura están la enfermedad de Lyme y el tifus, entre otras.',
      'Las pulgas ejecutan saltos largos en proporción a su tamaño gracias a la resilina de sus articulaciones, lo que les permite alcanzar nuevos huéspedes. Además de las reacciones alérgicas a su saliva, especies como Xenopsylla cheopis y Nosopsyllus fasciatus han sido vectores históricos del tifus y la peste. La pulga común (Pulex irritans), la del perro (Ctenocephalides canis) y la del gato (Ctenocephalides felis) pueden actuar como huéspedes intermediarios de tenias.',
    ],
    signs: [
      'Mascotas que se rascan de forma constante pese al tratamiento veterinario.',
      'Picaduras en tobillos y piernas al caminar por patio o jardín.',
      'Ejemplares en camas de mascotas, alfombras, juntas de piso y textiles.',
      'Reaparición del problema pocos días después de bañar al animal.',
    ],
    treatmentIntro:
      'Aplicamos Aspersión en interiores y exteriores, con Polvos Residuales en juntas y grietas donde se alojan huevos y larvas. El servicio se coordina con el tratamiento veterinario de las mascotas.',
    methods: ['Aspersión', 'Polvos Residuales', 'Nebulización'],
    recommendations: [
      'Lavar a temperatura alta camas, cojines y textiles de las mascotas.',
      'Aspirar alfombras y juntas de piso antes y después del servicio.',
      'Mantener podado el pasto y despejadas las zonas de descanso del animal.',
      'Coordinar el tratamiento veterinario con la fecha del servicio.',
    ],
    includes: [
      'Inspección de interiores y exteriores',
      'Tratamiento de zonas de mascotas',
      'Revisión de resultados',
      'Indicaciones de preparación',
    ],
    faqs: [
      {
        question: '¿La fumigación sustituye el tratamiento veterinario?',
        answer:
          'No. Fumicenter controla el ambiente del inmueble, mientras el veterinario atiende a la mascota. Coordinar ambas acciones corta el ciclo y reduce la reinfestación.',
      },
      {
        question: '¿Por qué reaparecen si ya desparasité a mi mascota?',
        answer:
          'Buena parte del ciclo (huevos, larvas y pupas) ocurre en el ambiente, no sobre el animal. Si no se trata el inmueble, la reinfestación es cuestión de días.',
      },
    ],
    relatedSlugs: ['roedores', 'mosquitos', 'alacranes'],
  },
] as const

export function getPestService(slug: string) {
  return PEST_SERVICES.find((service) => service.slug === slug)
}

export function getServiceOgImage(slug: ServiceSlug) {
  return `/images/og/pests/${slug}.webp`
}

export function getRelatedServices(service: PestService) {
  return service.relatedSlugs
    .map((slug) => getPestService(slug))
    .filter((related): related is PestService => Boolean(related))
}

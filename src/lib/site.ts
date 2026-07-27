/**
 * Fuente única de verdad para la identidad, contacto y SEO base de Fumicenter.
 * SITE_URL permite usar previews sin cambiar el dominio canónico de producción.
 *
 * Los datos provienen del sitio original (fumicenter.mex.tl), archivado en
 * `_archivo-original/`. Lo marcado con TODO no aparecía en ese sitio y debe
 * confirmarse con el cliente antes de publicar.
 */
export const SITE = {
  name: 'Fumicenter',
  legalName: 'Fumicenter — Centro Especializado en Control de Plagas',
  url: (process.env.SITE_URL || 'https://fumicenter.com.mx').replace(/\/$/, ''),
  locale: 'es_MX',
  lang: 'es',
  description:
    'Control de plagas y desinfección profesional en Cuernavaca y todo Morelos. Manejo integrado de plagas con certificados válidos ante cualquier autoridad, atención 24/7 y garantía de reembolso.',
  slogan: 'Mano dura contra las plagas',
  tagline: 'Centro especializado en control de plagas',
  logo: '/fumicenter-logo.png',
  favicon: '/fumicenter-fav.png',
  ogImage: '/images/og/fumicenter-og.png',
  phone: '+52 777 190 7556',
  phoneHref: 'tel:+527771907556',
  whatsappHref: 'https://wa.me/527771907556',
  email: 'fumi-center@hotmail.com',
  franchiseEmail: 'fumi-center@hotmail.com',
  address: {
    // TODO: confirmar domicilio de la base operativa. El sitio original solo
    // declaraba cobertura en Cuernavaca, sin calle ni número.
    streetAddress: '',
    addressLocality: 'Cuernavaca',
    addressRegion: 'Morelos',
    postalCode: '',
    addressCountry: 'MX',
  },
  license: '1008000534',
  licenseLabel: 'Licencia Federal Sanitaria No. 1008000534',
  openingHours: 'Mo-Su 00:00-23:59',
  openingHoursLabel: 'Atención 24 hrs · los 365 días del año',
  certifications: ['COFEPRIS', 'IQS', 'FARAM'],
  certificationDetails: [
    {
      name: 'Licencia Federal Sanitaria',
      detail: 'No. 1008000534',
    },
    {
      name: 'Certificación oficial IQS',
      detail: 'International Certification of Quality Systems, S.C.',
    },
    {
      name: 'FARAM',
      detail: 'Evaluación Ambiental, S.A. de C.V.',
    },
  ],
  productClaims: [
    'Biodegradables',
    'Sin olor',
    'Seguros para familia, personal y mascotas',
  ],
  responseHours: 72,
  refundDays: 90,
  areaServed: [
    'Cuernavaca',
    'Jiutepec',
    'Temixco',
    'Emiliano Zapata',
    'Xochitepec',
    'Yautepec',
    'Cuautla',
    'Tepoztlán',
  ],
  formAccessKey: process.env.NEXT_PUBLIC_WEB3FORMS_KEY || '',
  franchiseAccessKey: process.env.NEXT_PUBLIC_WEB3FORMS_KEY_FRANCHISE || '',
  socials: [
    'https://www.facebook.com/FUMICENTER-286845918027068/',
  ] as string[],
  keywords: [
    'fumigación Cuernavaca',
    'control de plagas Cuernavaca',
    'fumigación Morelos',
    'control de plagas Morelos',
    'manejo integrado de plagas',
    'certificado de fumigación Cuernavaca',
    'desinfección de empresas Morelos',
    'control de alacranes Cuernavaca',
    'fumigadora en Cuernavaca',
    'Fumicenter',
  ],
} as const

export const absoluteUrl = (path = '') =>
  `${SITE.url}${path.startsWith('/') ? path : `/${path}`}`

export const whatsappUrl = (
  message = 'Hola, necesito una cotización para control de plagas.',
) => `${SITE.whatsappHref}?text=${encodeURIComponent(message)}`

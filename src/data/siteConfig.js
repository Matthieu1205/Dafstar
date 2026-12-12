// Coordonnées et configuration globale du site DAFSTAR.
export const siteConfig = {
  name: 'DAFSTAR',
  slogan: {
    fr: "L'excellence logistique sans frontières",
    en: 'Logistics excellence without borders',
  },
  phones: ['0758986069', '0546457742'],
  email: 'contact@dafstar.com',
  // Numéro WhatsApp au format international (Côte d'Ivoire +225). À ajuster si besoin.
  whatsapp: '2250758986069',
  social: {
    facebook: '#',
    linkedin: '#',
    twitter: '#',
    youtube: '#',
  },
  // Adresse du siège (à personnaliser). Utilisée pour la carte Google Maps.
  mapQuery: 'Abidjan, Côte d’Ivoire',
}

// Lien d'appel propre à partir d'un numéro local.
export const telHref = (num) => `tel:+225${num.replace(/^0/, '')}`

// Partenaires et actualités (données statiques de démonstration).
// Le back-office Laravel peut alimenter ces sections via l'API.

export const partners = [
  { name: 'WCA World', category: 'network' },
  { name: 'GTO', category: 'network' },
  { name: 'Alex Stewart', category: 'network' },
  { name: 'DSV', category: 'shipping' },
  { name: 'ACE Global', category: 'network' },
  { name: 'Vanguard Logistics', category: 'shipping' },
  { name: 'CMA CGM', category: 'shipping' },
  { name: 'Maersk', category: 'shipping' },
]

export const news = [
  {
    slug: 'reforme-douaniere-2026',
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=80',
    date: '2026-05-12',
    fr: {
      category: 'Réglementation',
      title: 'Réforme douanière 2026 : ce qui change pour les importateurs',
      excerpt: "Tour d'horizon des nouvelles procédures de dédouanement et de leur impact sur vos délais.",
      body: "Les administrations douanières poursuivent la digitalisation des procédures. DAFSTAR fait le point sur les évolutions réglementaires et vous accompagne pour rester conforme tout en réduisant vos délais de passage en douane.",
    },
    en: {
      category: 'Regulation',
      title: '2026 customs reform: what changes for importers',
      excerpt: 'An overview of the new clearance procedures and their impact on your lead times.',
      body: 'Customs administrations are pursuing the digitalization of procedures. DAFSTAR reviews the regulatory changes and supports you in staying compliant while reducing your clearance times.',
    },
  },
  {
    slug: 'fret-maritime-tendances',
    image: 'https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?auto=format&fit=crop&w=1200&q=80',
    date: '2026-04-03',
    fr: {
      category: 'Fret maritime',
      title: 'Fret maritime : tendances des taux et capacités 2026',
      excerpt: 'Analyse de l’évolution des taux de fret et conseils pour optimiser vos expéditions.',
      body: "Entre fluctuation des taux et tensions sur les capacités, anticiper ses expéditions devient stratégique. Nos experts partagent leurs recommandations pour sécuriser vos volumes et maîtriser vos coûts.",
    },
    en: {
      category: 'Sea freight',
      title: 'Sea freight: 2026 rate and capacity trends',
      excerpt: 'Analysis of freight rate changes and tips to optimize your shipments.',
      body: 'Between rate fluctuations and capacity pressures, anticipating shipments becomes strategic. Our experts share recommendations to secure your volumes and control your costs.',
    },
  },
  {
    slug: 'dafstar-reseau-international',
    image: 'https://images.unsplash.com/photo-1578574577315-3fbeb0cecdc2?auto=format&fit=crop&w=1200&q=80',
    date: '2026-02-18',
    fr: {
      category: 'Événement',
      title: 'DAFSTAR renforce son réseau international',
      excerpt: 'De nouveaux partenariats pour desservir encore plus de destinations.',
      body: "DAFSTAR élargit son réseau de transitaires partenaires afin d'offrir une couverture toujours plus large et un service de proximité sur les corridors clés du commerce international.",
    },
    en: {
      category: 'Event',
      title: 'DAFSTAR strengthens its international network',
      excerpt: 'New partnerships to serve even more destinations.',
      body: 'DAFSTAR expands its network of partner forwarders to offer ever-wider coverage and local service on the key corridors of international trade.',
    },
  },
]

export const getArticle = (slug) => news.find((n) => n.slug === slug)

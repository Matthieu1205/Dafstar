// Données des services DAFSTAR.
// Chaque service possède un slug, une icône (lucide), une image et du contenu bilingue.

export const services = [
  {
    slug: 'transit-douanier',
    icon: 'FileCheck',
    image: 'https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=1200&q=80',
    fr: {
      title: 'Transit douanier',
      short: 'Dédouanement import & export, gestion documentaire et conseils douaniers.',
      intro: "Nous prenons en charge l'ensemble de vos formalités douanières pour un dédouanement rapide et conforme, à l'import comme à l'export.",
      features: ['Dédouanement Import', 'Dédouanement Export', 'Gestion documentaire', 'Conseils douaniers'],
      advantages: [
        'Procédures accélérées et conformes à la réglementation',
        'Réduction des risques de litige et de retard',
        'Optimisation des coûts et droits de douane',
      ],
      process: [
        { title: 'Analyse du dossier', text: 'Étude des documents et de la nature des marchandises.' },
        { title: 'Déclaration', text: 'Établissement et dépôt de la déclaration en douane.' },
        { title: 'Contrôle & taxation', text: 'Suivi des contrôles et liquidation des droits.' },
        { title: 'Mainlevée', text: 'Obtention du bon à enlever et libération des marchandises.' },
      ],
    },
    en: {
      title: 'Customs clearance',
      short: 'Import & export clearance, document management and customs advisory.',
      intro: 'We handle all your customs formalities for fast and compliant clearance, both for import and export.',
      features: ['Import clearance', 'Export clearance', 'Document management', 'Customs advisory'],
      advantages: [
        'Accelerated, regulation-compliant procedures',
        'Reduced risk of dispute and delay',
        'Optimization of costs and customs duties',
      ],
      process: [
        { title: 'File analysis', text: 'Review of documents and the nature of goods.' },
        { title: 'Declaration', text: 'Preparation and filing of the customs declaration.' },
        { title: 'Control & taxation', text: 'Monitoring of controls and settlement of duties.' },
        { title: 'Release', text: 'Obtaining the release order and freeing the goods.' },
      ],
    },
  },
  {
    slug: 'transport-logistique',
    icon: 'Truck',
    image: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=1200&q=80',
    fr: {
      title: 'Transport & Logistique',
      short: 'Transport routier, gestion logistique, distribution et stockage.',
      intro: "De l'enlèvement à la distribution finale, nous orchestrons le transport routier et la gestion de vos flux logistiques.",
      features: ['Transport routier', 'Gestion logistique', 'Distribution', 'Stockage'],
      advantages: [
        'Flotte et partenaires fiables pour tous volumes',
        'Solutions de stockage sécurisées',
        'Distribution optimisée et traçable',
      ],
      process: [
        { title: 'Planification', text: 'Définition de l’itinéraire et des moyens adaptés.' },
        { title: 'Enlèvement', text: 'Collecte des marchandises à l’origine.' },
        { title: 'Acheminement', text: 'Transport sécurisé et suivi en temps réel.' },
        { title: 'Livraison', text: 'Distribution au destinataire final.' },
      ],
    },
    en: {
      title: 'Transport & Logistics',
      short: 'Road transport, logistics management, distribution and storage.',
      intro: 'From pickup to final distribution, we orchestrate road transport and the management of your logistics flows.',
      features: ['Road transport', 'Logistics management', 'Distribution', 'Storage'],
      advantages: [
        'Reliable fleet and partners for all volumes',
        'Secure storage solutions',
        'Optimized, traceable distribution',
      ],
      process: [
        { title: 'Planning', text: 'Defining the route and suitable resources.' },
        { title: 'Pickup', text: 'Collection of goods at origin.' },
        { title: 'Transit', text: 'Secure transport with real-time tracking.' },
        { title: 'Delivery', text: 'Distribution to the final recipient.' },
      ],
    },
  },
  {
    slug: 'fret-maritime',
    icon: 'Ship',
    image: 'https://images.unsplash.com/photo-1605281317010-fe5ffe798166?auto=format&fit=crop&w=1200&q=80',
    fr: {
      title: 'Fret maritime',
      short: 'Conteneur complet (FCL), groupage (LCL), import & export.',
      intro: 'Nous gérons vos expéditions maritimes en conteneur complet ou en groupage, vers et depuis tous les grands ports.',
      features: ['FCL — Conteneur complet', 'LCL — Groupage', 'Import', 'Export'],
      advantages: [
        'Tarifs compétitifs auprès des principales lignes',
        'Solutions FCL et LCL flexibles',
        'Couverture mondiale des ports',
      ],
      process: [
        { title: 'Réservation', text: 'Booking auprès des compagnies maritimes.' },
        { title: 'Empotage', text: 'Chargement et sécurisation du conteneur.' },
        { title: 'Transit maritime', text: 'Suivi de l’expédition jusqu’au port d’arrivée.' },
        { title: 'Livraison', text: 'Dédouanement et acheminement final.' },
      ],
    },
    en: {
      title: 'Sea freight',
      short: 'Full container (FCL), groupage (LCL), import & export.',
      intro: 'We manage your sea shipments in full container or groupage, to and from all major ports.',
      features: ['FCL — Full container', 'LCL — Groupage', 'Import', 'Export'],
      advantages: [
        'Competitive rates with the main lines',
        'Flexible FCL and LCL solutions',
        'Worldwide port coverage',
      ],
      process: [
        { title: 'Booking', text: 'Reservation with shipping lines.' },
        { title: 'Stuffing', text: 'Loading and securing the container.' },
        { title: 'Sea transit', text: 'Tracking the shipment to the arrival port.' },
        { title: 'Delivery', text: 'Clearance and final transport.' },
      ],
    },
  },
  {
    slug: 'fret-aerien',
    icon: 'Plane',
    image: 'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=1200&q=80',
    fr: {
      title: 'Fret aérien',
      short: 'Expédition express et cargo international.',
      intro: 'Pour vos marchandises urgentes ou à forte valeur, nous proposons des solutions de fret aérien express et cargo.',
      features: ['Expédition express', 'Cargo international', 'Marchandises sensibles', 'Suivi prioritaire'],
      advantages: [
        'Délais les plus courts du marché',
        'Sécurité renforcée des envois sensibles',
        'Accès aux principaux hubs aériens',
      ],
      process: [
        { title: 'Cotation', text: 'Devis express adapté à l’urgence.' },
        { title: 'Préparation', text: 'Conditionnement et documentation aérienne.' },
        { title: 'Vol', text: 'Acheminement sur le premier vol disponible.' },
        { title: 'Réception', text: 'Dédouanement rapide et livraison.' },
      ],
    },
    en: {
      title: 'Air freight',
      short: 'Express shipping and international cargo.',
      intro: 'For urgent or high-value goods, we offer express air freight and cargo solutions.',
      features: ['Express shipping', 'International cargo', 'Sensitive goods', 'Priority tracking'],
      advantages: [
        'Shortest lead times on the market',
        'Enhanced security for sensitive shipments',
        'Access to major air hubs',
      ],
      process: [
        { title: 'Quotation', text: 'Express quote tailored to urgency.' },
        { title: 'Preparation', text: 'Packaging and air documentation.' },
        { title: 'Flight', text: 'Routing on the first available flight.' },
        { title: 'Reception', text: 'Fast clearance and delivery.' },
      ],
    },
  },
  {
    slug: 'supply-chain',
    icon: 'Network',
    image: 'https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?auto=format&fit=crop&w=1200&q=80',
    fr: {
      title: 'Supply Chain',
      short: 'Gestion des flux, suivi des marchandises et optimisation logistique.',
      intro: "Nous pilotons l'ensemble de votre chaîne d'approvisionnement pour gagner en visibilité, en fiabilité et en performance.",
      features: ['Gestion des flux', 'Suivi des marchandises', 'Optimisation logistique', 'Reporting'],
      advantages: [
        'Visibilité de bout en bout sur vos flux',
        'Réduction des coûts et des délais',
        'Décisions pilotées par la donnée',
      ],
      process: [
        { title: 'Audit', text: 'Analyse de votre chaîne logistique actuelle.' },
        { title: 'Conception', text: 'Définition du plan d’optimisation.' },
        { title: 'Mise en œuvre', text: 'Déploiement des solutions et outils de suivi.' },
        { title: 'Amélioration continue', text: 'Reporting et optimisation permanente.' },
      ],
    },
    en: {
      title: 'Supply Chain',
      short: 'Flow management, goods tracking and logistics optimization.',
      intro: 'We steer your entire supply chain to gain visibility, reliability and performance.',
      features: ['Flow management', 'Goods tracking', 'Logistics optimization', 'Reporting'],
      advantages: [
        'End-to-end visibility on your flows',
        'Reduced costs and lead times',
        'Data-driven decisions',
      ],
      process: [
        { title: 'Audit', text: 'Analysis of your current supply chain.' },
        { title: 'Design', text: 'Definition of the optimization plan.' },
        { title: 'Implementation', text: 'Deployment of solutions and tracking tools.' },
        { title: 'Continuous improvement', text: 'Reporting and ongoing optimization.' },
      ],
    },
  },
]

export const getService = (slug) => services.find((s) => s.slug === slug)

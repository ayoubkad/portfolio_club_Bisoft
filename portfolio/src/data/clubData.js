export const clubInfo = {
  name: 'BSOFT Engineering Club',
  year: '2026',
  campus: 'Faculte des Sciences et Techniques - Universite Moulay Ismail',
  subtitle: 'Innovation, leadership et impact etudiant',
  about:
    "BSOFT est un club d'ingenierie qui accompagne les etudiants dans des projets techniques, des evenements et des initiatives de communication digitale."
};

const commonDetails = [
  { label: 'Club', value: 'BSOFT Engineering Club' },
  { label: 'Mandat', value: 'Equipe 2026' },
  { label: 'Campus', value: 'FST - Universite Moulay Ismail' }
];

export const members = [
  {
    slug: 'k-rida',
    name: 'K. Rida',
    role: 'President',
    initials: 'KR',
    intro: 'Coordonne la strategie globale du club et supervise toutes les equipes.',
    details: [...commonDetails, { label: 'Pole', value: 'Direction generale' }],
    missions: [
      'Definir la vision annuelle et les priorites du club',
      'Assurer la coordination entre tous les poles',
      'Representer le club aupres des partenaires et de la faculte'
    ]
  },
  {
    slug: 'b-zineb',
    name: 'B. Zineb',
    role: 'Vice President',
    initials: 'BZ',
    intro: "Assure le suivi operationnel et garantit la continuite des activites du bureau.",
    details: [...commonDetails, { label: 'Pole', value: 'Pilotage operationnel' }],
    missions: [
      "Soutenir la presidence sur les dossiers prioritaires",
      "Suivre l'avancement des equipes semaine par semaine",
      'Coordonner les actions transverses et les plannings'
    ]
  },
  {
    slug: 'k-ayoub',
    name: 'K. Ayoub',
    role: 'HR Manager',
    initials: 'KA',
    intro: 'Developpe la cohesion, le recrutement et le suivi des membres du club.',
    details: [...commonDetails, { label: 'Pole', value: 'Ressources humaines' }],
    missions: [
      'Organiser les campagnes de recrutement interne',
      'Accompagner les membres dans leur evolution',
      "Mettre en place des actions d'integration et de motivation"
    ]
  },
  {
    slug: 'm-anas',
    name: 'M. ANAS',
    role: 'Event Manager',
    initials: 'MA',
    intro: 'Planifie et pilote les evenements techniques et communautaires du club.',
    details: [...commonDetails, { label: 'Pole', value: 'Evenementiel' }],
    missions: [
      'Concevoir les calendriers des evenements 2026',
      'Coordonner la logistique avec les equipes internes',
      'Garantir une execution fluide le jour des activites'
    ]
  },
  {
    slug: 'o-toufiq',
    name: 'O. Toufiq',
    role: 'Designer',
    initials: 'OT',
    intro: "Cree l'identite visuelle des campagnes et des supports de communication du club.",
    details: [...commonDetails, { label: 'Pole', value: 'Design & creativite' }],
    missions: [
      'Concevoir les visuels pour reseaux sociaux et evenements',
      'Maintenir une identite graphique coherente',
      "Collaborer avec l'equipe media sur les publications"
    ]
  },
  {
    slug: 'a-maryame',
    name: 'A. Maryame',
    role: 'Media Manager',
    initials: 'AM',
    intro: 'Pilote la strategie media, le contenu digital et la visibilite du club.',
    details: [...commonDetails, { label: 'Pole', value: 'Media & communication' }],
    missions: [
      'Construire le calendrier editorial des canaux du club',
      'Suivre la performance des publications et campagnes',
      'Assurer la couverture des activites et des projets'
    ]
  },
  {
    slug: 'o-manal',
    name: 'O. Manal',
    role: 'Assistant',
    initials: 'OM',
    intro: 'Appuie les equipes dans les operations et la coordination quotidienne.',
    details: [...commonDetails, { label: 'Pole', value: 'Support operationnel' }],
    missions: [
      'Soutenir les besoins administratifs et organisationnels',
      'Faciliter la communication entre les responsables',
      'Assurer le suivi des actions de terrain'
    ]
  },
  {
    slug: 'k-sabah',
    name: 'K. Sabah',
    role: 'Assistant',
    initials: 'KS',
    intro: 'Contribue au bon deroulement des activites et au support des differents poles.',
    details: [...commonDetails, { label: 'Pole', value: 'Support operationnel' }],
    missions: [
      'Participer a la preparation des evenements',
      'Accompagner les equipes sur les taches quotidiennes',
      'Aider au suivi des actions prioritaires du bureau'
    ]
  }
];

export const getMemberBySlug = (slug) => members.find((member) => member.slug === slug);

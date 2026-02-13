import { Pathology, Exercise, BodyZone } from './types';

export const PATHOLOGIES: Pathology[] = [
  // --- ZONE : TÊTE / COU (CERVICAL) ---
  {
    id: 'c1',
    title: 'Cervicalgie',
    zone: BodyZone.CERVICAL,
    description: 'Douleur localisée au niveau du cou, souvent liée à la tension musculaire.',
    imageUrl: 'https://images.unsplash.com/photo-1544367563-12123d8965cd?q=80&w=1000&auto=format&fit=crop',
    bulletPoints: [
      'Raideur et difficulté à tourner la tête',
      'Tiraillements musculaires',
      'Souvent lié au stress ou à la posture',
      'Des étirements doux soulagent la tension'
    ]
  },
  {
    id: 'c2',
    title: 'Torticolis',
    zone: BodyZone.CERVICAL,
    description: 'Blocage temporaire du cou provoquant une inclinaison ou rotation douloureuse.',
    imageUrl: 'https://plus.unsplash.com/premium_photo-1661631278361-9f6b95c32860?q=80&w=1000&auto=format&fit=crop',
    bulletPoints: [
      'Douleur aiguë et soudaine',
      'Raideur marquée d’un seul côté',
      'Mouvement très limité',
      'La chaleur et la mobilisation douce aident'
    ]
  },
  // --- ZONE : ÉPAULE ---
  {
    id: 'e1',
    title: 'Tendinite de l’épaule',
    zone: BodyZone.EPAULE,
    description: 'Inflammation d’un tendon de l’épaule, souvent liée à un effort répétitif.',
    imageUrl: 'https://images.unsplash.com/photo-1552196563-55cd4e45efb3?q=80&w=1000&auto=format&fit=crop',
    bulletPoints: [
      'Douleur lors des mouvements',
      'Raideur articulaire',
      'Gêne nocturne possible',
      'Éviter les positions qui lancent la douleur'
    ]
  },
   {
    id: 'e2',
    title: 'Capsulite Rétractile',
    zone: BodyZone.EPAULE,
    description: 'Enraidissement progressif de l\'épaule ("épaule gelée").',
    imageUrl: 'https://images.unsplash.com/photo-1505330622279-bf7d7fc918f4?q=80&w=1000&auto=format&fit=crop',
    bulletPoints: [
      'Perte importante de mobilité',
      'Douleur vive puis raideur',
      'Cycle long (plusieurs mois)',
      'La mobilisation douce est essentielle'
    ]
  },
  // --- COUDE / MAIN ---
  {
    id: 'cm1',
    title: 'Canal Carpien',
    zone: BodyZone.COUDE_MAIN,
    description: 'Compression du nerf médian au niveau du poignet.',
    imageUrl: 'https://images.unsplash.com/photo-1589718449032-47407073286d?q=80&w=1000&auto=format&fit=crop',
    bulletPoints: [
        'Fourmillements dans les doigts',
        'Perte de force dans la main',
        'Douleurs nocturnes',
        'Le repos et les attelles peuvent aider'
    ]
  },
   {
    id: 'cm2',
    title: 'Épicondylite (Tennis Elbow)',
    zone: BodyZone.COUDE_MAIN,
    description: 'Inflammation des tendons du coude (côté extérieur).',
    imageUrl: 'https://images.unsplash.com/photo-1563200923-a1240c598c17?q=80&w=1000&auto=format&fit=crop',
    bulletPoints: [
        'Douleur à la prise d\'objets',
        'Irradiation dans l\'avant-bras',
        'Lié aux gestes répétitifs',
        'Nécessite du repos et des étirements'
    ]
  },
  // --- ZONE : LOMBAIRES (DOS) ---
  {
    id: 'l1',
    title: 'Lombalgie',
    zone: BodyZone.DOS,
    description: 'Douleur dans le bas du dos, fréquente et souvent musculaire.',
    imageUrl: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=1000&auto=format&fit=crop',
    bulletPoints: [
      'Douleur diffuse en barre',
      'Raideur au réveil',
      'Gêne pour se pencher ou se lever',
      'La posture et le mouvement sont clés'
    ]
  },
  {
    id: 'l2',
    title: 'Hernie Discale',
    zone: BodyZone.DOS,
    description: 'Saillie d\'un disque intervertébral pouvant comprimer un nerf.',
    imageUrl: 'https://images.unsplash.com/photo-1544367563-12123d8965cd?q=80&w=1000&auto=format&fit=crop',
    bulletPoints: [
        'Douleur vive et localisée',
        'Peut irradier dans la jambe',
        'Position assise souvent douloureuse',
        'La plupart se résorbent avec le temps'
    ]
  },
  {
    id: 'l3',
    title: 'Sciatique',
    zone: BodyZone.DOS,
    description: 'Douleur irradiant du bas du dos jusqu’à la jambe.',
    imageUrl: 'https://images.unsplash.com/photo-1609230587291-766b96e6d19e?q=80&w=1000&auto=format&fit=crop',
    bulletPoints: [
      'Picotements ou engourdissement',
      'Douleur type électrique',
      'Irradiation dans la fesse ou jambe',
      'Des étirements peuvent soulager la tension'
    ]
  },
  // --- ZONE : HANCHE ---
  {
      id: 'h1',
      title: 'Coxarthrose (Hanche)',
      zone: BodyZone.HANCHE,
      description: 'Usure du cartilage de l\'articulation de la hanche.',
      imageUrl: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=1000&auto=format&fit=crop',
      bulletPoints: [
          'Raideur matinale',
          'Douleur dans le pli de l\'aine',
          'Difficulté à croiser les jambes',
          'L\'entretien musculaire est vital'
      ]
  },
  // --- ZONE : GENOU ---
  {
    id: 'g1',
    title: 'Gonalgie (Arthrose)',
    zone: BodyZone.GENOU,
    description: 'Douleur diffuse du genou, souvent liée à l\'usure ou la surcharge.',
    imageUrl: 'https://images.unsplash.com/photo-1591118100954-46c7c009d736?q=80&w=1000&auto=format&fit=crop',
    bulletPoints: [
      'Douleur à la marche',
      'Flexion douloureuse',
      'Fatigue de l\'articulation',
      'Adapter l\'activité pour soulager'
    ]
  },
    {
    id: 'g2',
    title: 'Syndrome Rotulien',
    zone: BodyZone.GENOU,
    description: 'Douleur à l\'avant du genou, autour de la rotule.',
    imageUrl: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=1000&auto=format&fit=crop',
    bulletPoints: [
      'Douleur en descendant les escaliers',
      'Position assise prolongée pénible',
      'Sensation de crépitement',
      'Renforcement du quadriceps recommandé'
    ]
  },
  // --- ZONE : CHEVILLE / PIED ---
  {
    id: 'cp1',
    title: 'Entorse de la cheville',
    zone: BodyZone.CHEVILLE_PIED,
    description: 'Étirement ou déchirure des ligaments (souvent externe).',
    imageUrl: 'https://images.unsplash.com/photo-1552251506-6927d3c0c169?q=80&w=1000&auto=format&fit=crop',
    bulletPoints: [
      'Douleur et gonflement (œdème)',
      'Mobilité réduite',
      'Difficulté à l\'appui',
      'Repos et mouvements sûrs'
    ]
  },
  {
      id: 'cp2',
      title: 'Fasciite Plantaire',
      zone: BodyZone.CHEVILLE_PIED,
      description: 'Inflammation de l\'aponévrose sous le pied.',
      imageUrl: 'https://images.unsplash.com/photo-1549476464-37392f717541?q=80&w=1000&auto=format&fit=crop',
      bulletPoints: [
          'Douleur vive sous le talon',
          'Intense aux premiers pas le matin',
          'Sensation de déchirure',
          'Masser la voûte plantaire aide'
      ]
  }
];

export const EXERCISES: Exercise[] = [
  // --- CERVICALES ---
  {
    id: 'e1',
    title: 'Inclinaison Latérale du Cou',
    zone: BodyZone.CERVICAL,
    objective: 'Détente des trapèzes',
    description: '1. Asseyez-vous le dos bien droit.\n2. Si possible, attrapez le dessous de votre chaise avec une main pour abaisser l’épaule.\n3. Inclinez doucement la tête du côté opposé jusqu\'à sentir une tension agréable.\n4. Maintenez sans forcer.',
    visualUrl: 'https://images.unsplash.com/photo-1616391182219-e080b4d1043a?q=80&w=1000&auto=format&fit=crop',
    duration: '30s par côté'
  },
  {
    id: 'e2',
    title: 'Rotation Cervicale',
    zone: BodyZone.CERVICAL,
    objective: 'Mobilité de la nuque',
    description: '1. Gardez le menton à l\'horizontale.\n2. Tournez lentement la tête pour regarder par-dessus votre épaule droite.\n3. Revenez au centre, puis faites la même chose à gauche.\n4. Le mouvement doit être fluide et indolore.',
    visualUrl: 'https://images.unsplash.com/photo-1566917079632-44df03c15332?q=80&w=1000&auto=format&fit=crop',
    duration: '10 allers-retours lents'
  },
  // --- EPAULE ---
  {
    id: 'e3',
    title: 'Étirement des Pectoraux',
    zone: BodyZone.EPAULE,
    objective: 'Ouverture de la cage thoracique',
    description: '1. Placez votre avant-bras contre un cadre de porte, coude à 90°.\n2. Avancez légèrement le buste en gardant le bras fixe.\n3. Vous devez sentir l\'étirement sur l\'avant de l\'épaule et la poitrine.\n4. Ne cambrez pas le dos.',
    visualUrl: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=1000&auto=format&fit=crop',
    duration: '30s par côté'
  },
    {
    id: 'e4',
    title: 'Pendulaire de l\'Épaule',
    zone: BodyZone.EPAULE,
    objective: 'Décoaptation et détente',
    description: '1. Appuyez-vous sur une table avec le bras sain.\n2. Laissez pendre le bras douloureux dans le vide.\n3. Faites de petits cercles avec le bras, initiés par le mouvement du corps.\n4. Le bras doit être totalement relâché ("poids mort").',
    visualUrl: 'https://images.unsplash.com/photo-1552196563-55cd4e45efb3?q=80&w=1000&auto=format&fit=crop',
    duration: '1 min par côté'
  },
  // --- DOS ---
  {
    id: 'e5',
    title: 'Dos Rond / Dos Creux',
    zone: BodyZone.DOS,
    objective: 'Mobilité vertébrale',
    description: '1. Mettez-vous à quatre pattes.\n2. Soufflez en arrondissant le dos le plus possible (rentrez la tête).\n3. Inspirez en creusant doucement le dos (relevez la tête).\n4. Alternez lentement sans à-coups.',
    visualUrl: 'https://images.unsplash.com/photo-1544367563-12123d8965cd?q=80&w=1000&auto=format&fit=crop',
    duration: '1 minute en continu'
  },
  {
    id: 'e6',
    title: 'Position de l’Enfant',
    zone: BodyZone.DOS,
    objective: 'Détente lombaire',
    description: '1. À genoux, asseyez-vous sur vos talons.\n2. Penchez-vous en avant pour poser le front au sol.\n3. Allongez les bras loin devant vous.\n4. Respirez calmement en sentant le bas du dos s\'étirer.',
    visualUrl: 'https://images.unsplash.com/photo-1552196563-55cd4e45efb3?q=80&w=1000&auto=format&fit=crop',
    duration: 'Maintenir 45s à 1min'
  },
    {
    id: 'e7',
    title: 'Étirement du Pyraforme',
    zone: BodyZone.DOS,
    objective: 'Soulagement Sciatique',
    description: '1. Allongé sur le dos, genoux pliés.\n2. Posez la cheville droite sur le genou gauche.\n3. Attrapez votre cuisse gauche avec les deux mains et tirez vers vous.\n4. Sentez l\'étirement dans la fesse droite.',
    visualUrl: 'https://images.unsplash.com/photo-1566917079632-44df03c15332?q=80&w=1000&auto=format&fit=crop',
    duration: '30s par côté'
  },
  // --- GENOU / HANCHE ---
  {
    id: 'e8',
    title: 'Étirement Quadriceps',
    zone: BodyZone.GENOU,
    objective: 'Devant de la cuisse',
    description: '1. Debout, prenez appui sur un mur ou une chaise.\n2. Attrapez votre cheville et ramenez le talon vers la fesse.\n3. Gardez les genoux serrés l\'un contre l\'autre et le dos droit.\n4. Poussez légèrement le bassin en avant.',
    visualUrl: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=1000&auto=format&fit=crop',
    duration: '30s par jambe'
  },
   {
    id: 'e9',
    title: 'Étirement Ischio-Jambiers',
    zone: BodyZone.GENOU,
    objective: 'Arrière de la cuisse',
    description: '1. Posez votre talon sur une chaise ou un tabouret devant vous.\n2. Gardez la jambe tendue et le dos bien droit.\n3. Penchez-vous légèrement en avant à partir des hanches (pas le dos rond).\n4. Sentez la tension derrière la cuisse.',
    visualUrl: 'https://images.unsplash.com/photo-1599901860904-17e6ed7083a0?q=80&w=1000&auto=format&fit=crop',
    duration: '30s par jambe'
  },
  // --- CHEVILLE ---
    {
    id: 'e10',
    title: 'Mobilisation Cheville',
    zone: BodyZone.CHEVILLE_PIED,
    objective: 'Récupération mobilité',
    description: '1. Assis ou allongé, jambe tendue.\n2. Dessinez des lettres de l\'alphabet dans le vide avec votre pointe de pied.\n3. Faites de grands mouvements lents.\n4. Mobilise la cheville dans toutes les directions.',
    visualUrl: 'https://images.unsplash.com/photo-1552251506-6927d3c0c169?q=80&w=1000&auto=format&fit=crop',
    duration: 'Faire tout l\'alphabet'
  }
];
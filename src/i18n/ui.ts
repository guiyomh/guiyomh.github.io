export const languages = { en: 'English', fr: 'Français' } as const;
export type Lang = keyof typeof languages;
export const defaultLang: Lang = 'en';

export const ui = {
  en: {
    'meta.title':
      'Guillaume Camus — Engineering Manager',
    'meta.description':
      'Guillaume Camus, Engineering Manager at Ornikar. Twenty years between software engineering and management: developer experience, quality and teams that ship with confidence.',
    'nav.about': 'About',
    'nav.experience': 'Experience',
    'nav.contact': 'Contact',
    'nav.skip': 'Skip to content',
    'hero.hello':
      'Hi, I’m Guillaume',
    'hero.title':
      'I help engineering teams ship with confidence.',
    'hero.lead':
      'Engineering Manager at Ornikar, previously ManoMano. I turn business goals into a clear roadmap while helping engineers grow. What drives me: developer experience, quality, and products whose impact we can measure.',
    'hero.cta': 'See my journey',
    'about.title': 'About',
    'about.body1':
      'Twenty years at the crossroads of engineering and management. I’ve led teams of up to 30 people in very different settings: scale-ups, IT services companies, intrapreneurship.',
    'about.body2':
      'I still like to design things and check that the design is viable and fits the need. I see software as a tool in constant evolution, and I’ve always looked for ways to improve how we work.',
    'about.years':
      'years in software',
    'about.companies':
      'companies',
    'about.hobbies': 'Outside work',
    'hobby.photo': 'Photography',
    'hobby.code': 'Side projects',
    'hobby.hiking': 'Hiking',
    'exp.title': 'Experience',
    'exp.present': 'Present',
    'exp.year': 'yr',
    'exp.years': 'yrs',
    'exp.month': 'mo',
    'contact.title': 'Let’s talk',
    'contact.lead':
      'The best way to reach me is LinkedIn or email.',
    'footer.built': 'Built with Astro.',
    'about.team':
      'people led at peak',
    'about.oss':
      'Open source',
    'about.ossBody':
      'Maintainer of webdevops (2016–2019): Docker images for PHP projects, from dev to production, built and tested automatically.',
    'hobby.aid':
      'First aider',
    'exp.education':
      'Education',
  },
  fr: {
    'meta.title':
      'Guillaume Camus — Engineering Manager',
    'meta.description':
      'Guillaume Camus, Engineering Manager chez Ornikar. Vingt ans entre technique et management : developer experience, qualité et équipes qui livrent avec sérénité.',
    'nav.about': 'À propos',
    'nav.experience': 'Parcours',
    'nav.contact': 'Contact',
    'nav.skip': 'Aller au contenu',
    'hero.hello':
      'Bonjour, moi c’est Guillaume',
    'hero.title':
      'J’aide les équipes tech à livrer avec sérénité.',
    'hero.lead':
      'Engineering Manager chez Ornikar, après ManoMano. Je transforme les objectifs business en roadmap claire tout en faisant grandir les ingénieurs. Ce qui me drive : la developer experience, la qualité, et des produits dont on mesure l’impact.',
    'hero.cta': 'Voir mon parcours',
    'about.title': 'À propos',
    'about.body1':
      'Vingt ans à la croisée de la technique et du management. J’ai piloté des équipes jusqu’à 30 personnes dans des contextes variés : scale-up, ESN, intrapreneuriat.',
    'about.body2':
      'J’aime toujours concevoir et vérifier que la conception est viable et répond au besoin. Je vois l’informatique comme un outil en constante évolution, et j’ai toujours cherché à améliorer notre façon de travailler.',
    'about.years':
      'ans dans le logiciel',
    'about.companies':
      'entreprises',
    'about.hobbies': 'En dehors du travail',
    'hobby.photo': 'Photographie',
    'hobby.code': 'Projets perso',
    'hobby.hiking': 'Randonnée',
    'exp.title': 'Parcours',
    'exp.present': 'Aujourd’hui',
    'exp.year': 'an',
    'exp.years': 'ans',
    'exp.month': 'mois',
    'contact.title': 'Échangeons',
    'contact.lead':
      'Le plus simple pour me joindre, c’est LinkedIn ou par e-mail.',
    'footer.built': 'Fait avec Astro.',
    'about.team':
      'personnes pilotées au plus fort',
    'about.oss':
      'Open source',
    'about.ossBody':
      'Mainteneur de webdevops (2016–2019) : des images Docker pour projets PHP, du développement à la production, construites et testées automatiquement.',
    'hobby.aid':
      'Secouriste',
    'exp.education':
      'Formation',
  },
} as const;

export type UiKey = keyof (typeof ui)['en'];

export function useTranslations(lang: Lang) {
  return (key: UiKey): string => ui[lang][key] ?? ui[defaultLang][key];
}

export const socials = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/guillaumecamus/' },
  { label: 'GitHub', href: 'https://github.com/guiyomh' },
  { label: 'E-mail', href: 'mailto:guillaume.camus@gmail.com' },
] as const;

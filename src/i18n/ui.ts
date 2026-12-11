export const languages = { en: 'English', fr: 'Français' } as const;
export type Lang = keyof typeof languages;
export const defaultLang: Lang = 'en';

const NB = ' '; // espace insécable avant « : » en français

export const ui = {
  en: {
    'meta.title': 'Guillaume Camus — Engineering Manager',
    'meta.description':
      `Guillaume Camus, Engineering Manager at Ornikar. Passionate about a tech world that keeps reinventing itself: developer experience, tooling and AI-assisted engineering.`,
    'nav.about': 'About',
    'nav.experience': 'Journey',
    'nav.contact': 'Contact',
    'nav.skip': 'Skip to content',
    'nav.theme': 'Light / Dark',
    'mast.left': 'Personal notebook',
    'mast.edition': '2027 edition',
    'mast.place': 'Vendée — Paris',
    'hero.kicker': 'No. 01 — Engineering Manager at Ornikar',
    'hero.title': 'I help engineering teams ship',
    'hero.titleEm': 'with confidence.',
    'hero.lead':
      `Passionate about a tech world that keeps reinventing itself. I lead teams and roadmaps, and build the tooling that helps them ship.`,
    'hero.cta': 'See my journey',
    'hero.caption': 'Portrait',
    'hero.focus': 'Focus',
    'about.title': 'About',
    'about.heading': 'Design, then verify.',
    'about.body1':
      `I’m passionate about tech, a world that keeps evolving and reinventing itself. I’ve seen the V-model, then agile, and now a return to the V-model — this time assisted by AI.`,
    'about.body2':
      `My role: turning business goals into a clear roadmap, driving projects through to delivery and helping engineers grow — while building a good harness (tooling, CI, tests, conventions) that improves developer experience and keeps developers shipping.`,
    'about.body3':
      `Before code, there was graphic design (École Estienne, Gobelins), and the taste for work well done never left me.`,
    'about.years': 'years in software',
    'about.hobbies': 'Outside work',
    'about.oss': 'Open source',
    'about.ossBody': 'webdevops — Docker images for PHP projects (2016–2019)',
    'hobby.photo': 'Photography',
    'hobby.hiking': 'Hiking',
    'hobby.aid': 'First aider',
    'hobby.code': 'Side projects',
    'exp.title': 'Journey',
    'exp.heading': 'Twenty years, six companies.',
    'exp.present': 'Present',
    'exp.year': 'yr',
    'exp.years': 'yrs',
    'exp.month': 'mo',
    'exp.education': 'Education',
    'contact.title': 'Let’s talk,',
    'contact.titleEm': 'simply.',
    'contact.lead': 'The best way to reach me is LinkedIn or email.',
    'footer.built': 'Set in Fraunces & Inter · Built with Astro',
  },
  fr: {
    'meta.title': 'Guillaume Camus — Engineering Manager',
    'meta.description':
      `Guillaume Camus, Engineering Manager chez Ornikar. Passionné par une tech qui se réinvente en permanence : developer experience, outillage et développement assisté par IA.`,
    'nav.about': 'À propos',
    'nav.experience': 'Parcours',
    'nav.contact': 'Contact',
    'nav.skip': 'Aller au contenu',
    'nav.theme': 'Clair / Sombre',
    'mast.left': 'Carnet personnel',
    'mast.edition': 'Édition 2027',
    'mast.place': 'Vendée — Paris',
    'hero.kicker': 'N° 01 — Engineering Manager chez Ornikar',
    'hero.title': 'J’aide les équipes tech à livrer',
    'hero.titleEm': 'avec sérénité.',
    'hero.lead':
      `Passionné par une tech qui se réinvente en permanence. Je pilote équipes et roadmaps, et je construis l’outillage qui les aide à livrer.`,
    'hero.cta': 'Voir mon parcours',
    'hero.caption': 'Portrait',
    'hero.focus': 'Domaines',
    'about.title': 'À propos',
    'about.heading': 'Concevoir, puis vérifier.',
    'about.body1':
      `Je suis passionné par la tech, par ce monde qui évolue et se réinvente en permanence. J’ai connu le cycle en V, puis l’agile, et je vois aujourd’hui revenir le cycle en V — cette fois assisté par l’IA.`,
    'about.body2':
      `Mon rôle${NB}: transformer les objectifs business en roadmap claire, piloter les projets jusqu’à la livraison et faire grandir les ingénieurs — tout en construisant un bon harness (outillage, CI, tests, conventions) qui améliore la developer experience et aide les développeurs à produire.`,
    'about.body3':
      `Avant le code, il y a eu les arts graphiques (École Estienne, Gobelins), et ce goût du travail bien fait ne m’a pas quitté.`,
    'about.years': 'ans dans le logiciel',
    'about.hobbies': 'En dehors du travail',
    'about.oss': 'Open source',
    'about.ossBody': 'webdevops — images Docker pour projets PHP (2016–2019)',
    'hobby.photo': 'Photographie',
    'hobby.hiking': 'Randonnée',
    'hobby.aid': 'Secouriste',
    'hobby.code': 'Projets perso',
    'exp.title': 'Parcours',
    'exp.heading': 'Vingt ans, six maisons.',
    'exp.present': 'Aujourd’hui',
    'exp.year': 'an',
    'exp.years': 'ans',
    'exp.month': 'mois',
    'exp.education': 'Formation',
    'contact.title': 'Échangeons,',
    'contact.titleEm': 'simplement.',
    'contact.lead': 'Le plus simple pour me joindre, c’est LinkedIn ou par e-mail.',
    'footer.built': 'Composé en Fraunces & Inter · Fait avec Astro',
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

export const focus: Record<Lang, string[]> = {
  en: [
    'Engineering management',
    'Developer experience',
    'Roadmap & delivery',
    'CI/CD & quality',
    'AI-assisted development',
  ],
  fr: [
    'Engineering management',
    'Developer experience',
    'Roadmap & delivery',
    'CI/CD & qualité',
    'Développement assisté par IA',
  ],
};

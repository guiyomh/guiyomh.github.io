import type { ImageMetadata } from 'astro';
import type { Lang } from '../i18n/ui';

import renault from '../assets/logos/renault.png';
import vozavi from '../assets/logos/vozavi.png';
import infogene from '../assets/logos/infogene.png';
import manomano from '../assets/logos/manomano.png';

type Localized<T = string> = Record<Lang, T>;

export interface Role {
  title: Localized;
  /** Format: YYYY-MM */
  start: string;
  /** Format: YYYY-MM. Leave empty for the current position. */
  end?: string;
  summary: Localized;
  highlights?: Localized<string[]>;
  stack?: string[];
}

export interface Company {
  company: string;
  website?: string;
  /** White logo on a transparent background. Without one, the initial is shown. */
  logo?: ImageMetadata;
  location: string;
  /** Most recent first */
  roles: Role[];
}

/**
 * Most recent first.
 * New role in the same company: add it at the top of its `roles`.
 * New company: add a block at the top of the list.
 */
export const experiences: Company[] = [
  {
    company: 'Ornikar',
    website: 'https://www.ornikar.com/',
    location: 'Paris, France',
    roles: [
      {
        title: { en: 'Engineering Manager', fr: 'Engineering Manager' },
        start: '2025-06',
        summary: {
          en: 'I manage a cross-functional team of 8 (3 front-end, 3 back-end, 1 QA, 1 PM) whose mission is to deliver value fast across all of Ornikar’s product areas.',
          fr: 'Je manage une équipe transverse de 8 personnes (3 front, 3 back, 1 QA, 1 PM) dont la mission est d’apporter rapidement de la valeur sur l’ensemble des domaines fonctionnels d’Ornikar.',
        },
        highlights: {
          en: [
            'Built the parent experience from scratch (student progress tracking, product purchase): a new acquisition and revenue lever',
            'Team leadership: weekly 1:1s, quarterly reviews, nine-box',
            'Promoting a culture of monitoring, AI and continuous improvement of engineering practices',
            'Hiring, including the future VP of Engineering',
            'Running the weekly sync between Engineering Managers',
          ],
          fr: [
            'Construction de zéro de l’expérience parent (suivi de progression des élèves, achat de produits) : un nouveau levier d’acquisition et de revenus',
            'Pilotage de l’équipe : 1:1 hebdo, entretiens trimestriels, nine box',
            'Promotion d’une culture monitoring, IA et amélioration continue des pratiques de développement',
            'Participation aux recrutements, dont celui du futur VP Engineering',
            'Animation du sync hebdomadaire entre Engineering Managers',
          ],
        },
        stack: ['Laravel', 'React', 'React Native', 'Expo', 'Go', 'Docker', 'Helm', 'Claude'],
      },
      {
        title: { en: 'Senior Software Engineer', fr: 'Senior Software Engineer' },
        start: '2024-08',
        end: '2025-06',
        summary: {
          en: 'Contributed directly to Ornikar’s learning journeys before moving into management.',
          fr: 'Contribution directe aux parcours d’apprentissage d’Ornikar avant de prendre le rôle d’Engineering Manager.',
        },
        highlights: {
          en: [
            'Built and optimised back-end (PHP) and front-end (TypeScript) features',
            'Close collaboration with product and design',
            'Code reviews and ownership of technical quality',
            'Security measures on user journeys',
          ],
          fr: [
            'Développement et optimisation de fonctionnalités backend (PHP) et frontend (TypeScript)',
            'Collaboration étroite avec les équipes produit et design',
            'Revues de code et garant de la qualité technique',
            'Mise en place de mesures de sécurité sur les parcours utilisateurs',
          ],
        },
        stack: ['PHP', 'Laravel', 'TypeScript', 'React', 'React Native', 'Expo'],
      },
    ],
  },
  {
    company: 'ManoMano',
    website: 'https://www.manomano.fr/',
    logo: manomano,
    location: 'Paris, France',
    roles: [
      {
        title: { en: 'Software Development Engineer in Test', fr: 'Software Development Engineer in Test' },
        start: '2019-03',
        end: '2024-04',
        summary: {
          en: 'Joined the QA team and helped rebuild the practice after most of the team left following a change of CTO. Pioneer of Developer Experience at ManoMano.',
          fr: 'Intégré à l’équipe QA, j’ai contribué à reconstruire la pratique après un départ massif suite à un changement de CTO. Pionnier de la Developer Experience chez ManoMano.',
        },
        highlights: {
          en: [
            'Full GitLab CI redesign: artifacts promoted from staging to prod without rebuilding, build time cut from 25 to 15 minutes',
            'End-to-end tests with Playwright, and running them in Kubernetes (TestKube)',
            'Training and maturity workshops on quality and engineering practices',
            'Helped rebuild the QA team (QA Engineers, Lead QA, Head of QA)',
            'Quality Engineering reference across all teams',
          ],
          fr: [
            'Refonte complète de la CI GitLab : promotion d’artifacts entre staging et prod sans reconstruction, temps de build réduit de 25 à 15 minutes',
            'Tests end-to-end avec Playwright et exécution dans Kubernetes (TestKube)',
            'Formations et ateliers de maturité sur la qualité et les pratiques de développement',
            'Participation à la reconstruction de l’équipe QA (QA Engineers, Lead QA, Head of QA)',
            'Référent Quality Engineering transverse sur l’ensemble des équipes',
          ],
        },
        stack: ['GitLab CI', 'Playwright', 'Kubernetes', 'TestKube', 'Docker', 'TypeScript', 'React', 'Go', 'Rust', 'Python'],
      },
      {
        title: { en: 'Lead Developer', fr: 'Lead Developer' },
        start: '2018-05',
        end: '2019-03',
        summary: {
          en: 'Tech lead of the After-Buy feature team (everything that happens after an order on the marketplace): 5 developers, mostly contractors, working closely with the PM.',
          fr: 'Tech lead de la feature team After-Buy (tout ce qui se passe après la commande sur la marketplace) : 5 développeurs, majoritairement prestataires, en lien étroit avec le PM.',
        },
        highlights: {
          en: [
            'Technical framing and consistency of the team’s work',
            'Full redesign of order tracking and customer FAQ, routing customers to the right contact (carrier, seller, support), with a positive impact on NPS',
            'Migrated seller/customer messaging from the Gmail API to AWS SQS',
          ],
          fr: [
            'Cadrage technique des solutions et garant de la cohérence des développements',
            'Refonte du suivi de commande et de la FAQ client, pour orienter vers le bon interlocuteur (transporteur, marchand, support), avec un impact positif sur le NPS',
            'Migration de la messagerie marchands/clients de l’API Gmail vers AWS SQS',
          ],
        },
        stack: ['PHP', 'Symfony', 'AWS SQS'],
      },
    ],
  },
  {
    company: 'Infogene',
    website: 'https://www.infogene.fr/',
    logo: infogene,
    location: 'Neuilly-sur-Seine, France',
    roles: [
      {
        title: { en: 'Co-founder · Consultant / Software Architect', fr: 'Co-fondateur · Consultant / Architecte logiciel' },
        start: '2013-09',
        end: '2018-05',
        summary: {
          en: 'Co-founder and minority shareholder of Infogene, an IT services company focused on pharma and healthcare. I helped create the company and built its development center from scratch.',
          fr: 'Co-fondateur et actionnaire minoritaire d’Infogene, une ESN spécialisée pharma et santé. J’ai participé à la création de la structure et construit son plateau de développement de zéro.',
        },
        highlights: {
          en: [
            'Hired and managed a team of 8 to 10 (back-end, full-stack, infra, UX/design)',
            'Pre-sales and technical expertise for key accounts: Sanofi, Biogaran, Servier, L’Oréal, Optic 2000, Orange',
            'Technical lead and software architect on critical client projects',
          ],
          fr: [
            'Recrutement et management d’une équipe de 8 à 10 personnes (backend, fullstack, infra, UX/design)',
            'Avant-vente et expertise technique auprès de grands comptes : Sanofi, Biogaran, Servier, L’Oréal, Optic 2000, Orange',
            'Référent technique et architecte logiciel sur des projets critiques chez les clients',
          ],
        },
        stack: ['PHP', 'Symfony', 'Magento', 'Go', 'React', 'Docker', 'C#', 'Java'],
      },
    ],
  },
  {
    company: 'Datavance',
    location: 'Nanterre, France',
    roles: [
      {
        title: { en: 'Service Center Manager', fr: 'Responsable centre de services' },
        start: '2011-09',
        end: '2013-08',
        summary: {
          en: 'Ran the fixed-price maintenance service center for Orange. Spotting unused production capacity, I started a service catalogue: an intrapreneurial move that turned bench time into business.',
          fr: 'Responsable du centre de services en charge de la TMA au forfait pour Orange. Ayant identifié une capacité de production sous-utilisée, j’ai initié un catalogue de services : une démarche d’intrapreneuriat qui a transformé les inter-contrats en opportunité business.',
        },
        highlights: {
          en: [
            'Managed a development center: a core of 5, scaling up to 30 people on major upgrade projects',
            'Built and ran the service catalogue with the sales teams',
            'Budgets, planning, staffing and client relationship',
          ],
          fr: [
            'Management d’un plateau : noyau fixe de 5 personnes, jusqu’à 30 lors des grands projets de montée de version',
            'Mise en place et pilotage du catalogue de services avec les équipes commerciales',
            'Gestion des budgets, plannings, ressources et relation client',
          ],
        },
      },
      {
        title: { en: 'Project Manager, Maintenance Lead', fr: 'Chef de projet MOE, Responsable TMA' },
        start: '2010-03',
        end: '2011-09',
        summary: {
          en: 'Project manager for France Télécom’s e-commerce stores, leading a team of 5 to 10 developers on maintenance, new features and loyalty stores.',
          fr: 'Chef de projet sur les boutiques e-commerce de France Télécom, à la tête d’une équipe de 5 à 10 développeurs : TMA, évolutions et boutiques de fidélité.',
        },
      },
      {
        title: { en: 'Software Engineer', fr: 'Ingénieur études et développement' },
        start: '2007-03',
        end: '2010-03',
        summary: {
          en: 'Designed and built e-commerce and intranet applications, partner integrations (web services, batch) and admin and reporting interfaces.',
          fr: 'Conception et développement d’applications e-commerce et intranet, interfaçage avec des partenaires (webservices, batch) et interfaces d’administration et de statistiques.',
        },
        stack: ['PHP', 'Java', 'Perl', 'MySQL', 'Oracle', 'SOAP', 'XSL'],
      },
    ],
  },
  {
    company: 'Vozavi',
    logo: vozavi,
    location: 'Paris, France',
    roles: [
      {
        title: { en: 'Web Developer', fr: 'Développeur web' },
        start: '2006-10',
        end: '2007-03',
        summary: {
          en: 'My first startup: a review engine analysing and summarising consumer and expert opinions. I built the site, the data connectors and filtering rules, and its graphic design.',
          fr: 'Ma première startup : un moteur d’avis qui analysait et synthétisait les avis de consommateurs et d’experts. J’ai mis en place le site, les connecteurs et règles de filtrage, et ses éléments graphiques.',
        },
        stack: ['PHP', 'Java', 'JavaScript'],
      },
    ],
  },
  {
    company: 'Renault',
    website: 'https://www.renaultgroup.com/',
    logo: renault,
    location: 'Le Plessis-Robinson, France',
    roles: [
      {
        title: { en: 'Digital Flow Technician', fr: 'Technicien flux numérique' },
        start: '2004-09',
        end: '2006-10',
        summary: {
          en: 'Apprenticeship. I built an internal online store for personalised stationery and consulted on collaborative publishing and document security.',
          fr: 'Alternance. J’ai développé une boutique interne de papeterie personnalisée et accompagné l’entreprise sur l’édition collaborative et la sécurité documentaire.',
        },
        stack: ['PHP', 'Zend', 'MySQL'],
      },
    ],
  },
];

export const education = [
  { school: 'Université de Marne-la-Vallée', degree: { en: 'Bachelor, Digital Flow Management', fr: 'Licence Responsable de flux numérique' }, years: '2004 – 2005' },
  { school: 'École Estienne', degree: { en: 'BTS Graphic Communication', fr: 'BTS Communication graphique' }, years: '2002 – 2004' },
  { school: 'Gobelins Paris', degree: { en: 'Graphic Industries preparatory year', fr: 'Prépa aux industries graphiques' }, years: '2001 – 2002' },
];

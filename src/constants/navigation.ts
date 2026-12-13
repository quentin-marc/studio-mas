// Routes du site : 7 pages, d'après le plan du site de la maquette.

export const ROUTES = {
  accueil: '/',
  portraits: '/portraits-identites',
  mariages: '/mariages-evenements',
  scolaires: '/scolaires',
  robot: '/robot-photo',
  labo: '/labo-objets',
  contact: '/contact',
} as const;

export interface LienNavigation {
  libelle: string;
  chemin: string;
}

// Pages de prestations, affichées dans l'en-tête PC (Contact y a son propre bouton).
export const NAVIGATION_PRESTATIONS: readonly LienNavigation[] = [
  { libelle: 'Portraits & identités', chemin: ROUTES.portraits },
  { libelle: 'Mariages & événements', chemin: ROUTES.mariages },
  { libelle: 'Scolaires', chemin: ROUTES.scolaires },
  { libelle: 'Robot photo', chemin: ROUTES.robot },
  { libelle: 'Labo & objets', chemin: ROUTES.labo },
];

export const NAVIGATION_CONTACT: LienNavigation = { libelle: 'Contact', chemin: ROUTES.contact };

// Coordonnées et informations du studio, reprises de la maquette (elle-même tirée du site actuel).
// Un seul endroit à mettre à jour si une information change.

export const STUDIO = {
  nom: 'Studio Mas',
  rue: '4, rue Frédéric Mistral',
  ville: '11000 Carcassonne',
  telephone: '04 68 11 49 85',
  telephoneLien: 'tel:+33468114985',
  email: 'studiomas@wanadoo.fr',
  emailLien: 'mailto:studiomas@wanadoo.fr',
  horairesJours: 'Du mardi au samedi',
  horairesHeures: '9h30 – 12h00 · 14h – 18h30',
  anneeCreation: 1999,
  facebook: 'https://www.facebook.com/LeStudioMas',
  googleMaps:
    'https://www.google.com/maps/search/?api=1&query=Studio+Mas+4+rue+Fr%C3%A9d%C3%A9ric+Mistral+11000+Carcassonne',
} as const;

export const AVIS_GOOGLE = {
  note: '4,4',
  nombre: 58,
} as const;

// TODO: renseigner les adresses réelles (espace client, commande des photos scolaires,
// catalogue, téléchargements, textes officiels) : la maquette ne les donne pas.
export const LIENS_EXTERNES = {
  espaceClient: '#',
  commandePhotosScolaires: '#',
  cataloguePlanches: '#',
  telechargementsScolaires: '#',
  textesOfficielsScolaires: '#',
} as const;

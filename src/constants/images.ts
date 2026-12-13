// Photos du site, reprises de la maquette. Les dimensions réelles servent aux attributs
// width et height des <img>, qui évitent les décalages de mise en page au chargement.
// TODO: convertir ces JPEG en WebP ou AVIF avant la mise en ligne.

export interface ImageSite {
  src: string;
  largeur: number;
  hauteur: number;
}

// BASE_URL suit l'option « base » de Vite : les chemins restent justes sous un sous-dossier.
function image(fichier: string, largeur: number, hauteur: number): ImageSite {
  return { src: `${import.meta.env.BASE_URL}images/${fichier}`, largeur, hauteur };
}

export const IMAGES = {
  albumPhoto: image('album-photo.jpg', 490, 360),
  coupleMaries: image('couple-maries.jpg', 490, 360),
  laboPhoto: image('labo-photo.jpg', 560, 159),
  marieeChateau: image('mariee-chateau.jpg', 1461, 662),
  mariesVignes: image('maries-vignes.jpg', 490, 360),
  objetMug: image('objet-mug.jpg', 490, 360),
  planAcces: image('plan-acces.jpg', 1100, 560),
  portraitNoirEtBlanc: image('portrait-noir-et-blanc.jpg', 531, 800),
  portraitStudioRouge: image('portrait-studio-rouge.jpg', 531, 800),
  portraitStudio: image('portrait-studio.jpg', 531, 800),
  reportageHippique: image('reportage-hippique.jpg', 490, 360),
  reportageMarathon: image('reportage-marathon.jpg', 490, 360),
  reportageMotoCross: image('reportage-moto-cross.jpg', 490, 360),
  robotPhotoSelfie: image('robot-photo-selfie.jpg', 1396, 756),
  robotPhoto: image('robot-photo.jpg', 390, 260),
  scolairesClasse: image('scolaires-classe.jpg', 1470, 796),
  tiragesCarres: image('tirages-carres.jpg', 490, 360),
  tiragesPhoto: image('tirages-photo.jpg', 490, 360),
  tournageFondVert: image('tournage-fond-vert.jpg', 490, 360),
  tournageInterview: image('tournage-interview.jpg', 490, 360),
  vitrineMagasin: image('vitrine-magasin.jpg', 390, 279),
  vueAerienneDrone: image('vue-aerienne-drone.jpg', 560, 315),
} as const;

import type { ChampsContact, ErreursContact } from './types';

// Règles du formulaire de contact. La maquette demande de « ne pas oublier ses coordonnées » :
// il faut donc un téléphone ou un e-mail pour pouvoir répondre, en plus du nom et du message.

const MOTIF_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// Numéro français ou international : chiffres, espaces, points, tirets, « + » en tête.
const MOTIF_TELEPHONE = /^\+?[\d\s.-]{10,20}$/;

export function validerContact(champs: ChampsContact): ErreursContact {
  const erreurs: ErreursContact = {};
  const telephone = champs.telephone.trim();
  const email = champs.email.trim();

  if (champs.nom.trim() === '') {
    erreurs.nom = 'Indiquez votre nom.';
  }

  if (telephone === '' && email === '') {
    erreurs.telephone = 'Indiquez un téléphone ou un e-mail pour que nous puissions vous répondre.';
    erreurs.email = erreurs.telephone;
  }

  if (telephone !== '' && !MOTIF_TELEPHONE.test(telephone)) {
    erreurs.telephone = 'Le numéro de téléphone n’est pas valide.';
  }

  if (email !== '' && !MOTIF_EMAIL.test(email)) {
    erreurs.email = 'L’adresse e-mail n’est pas valide.';
  }

  if (champs.message.trim() === '') {
    erreurs.message = 'Écrivez votre message.';
  }

  return erreurs;
}

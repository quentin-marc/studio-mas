import { useState, type ChangeEvent, type FormEvent } from 'react';
import { Send } from 'lucide-react';
import { useSnackbar } from 'notistack';
import { STUDIO } from '../../constants/studio';
import Bouton from '../../components/bouton/Bouton';
import type { ChampsContact, ErreursContact } from './types';
import { validerContact } from './validation';
import styles from './FormulaireContact.module.css';

// Formulaire « Écrivez-nous ». Le site n'a pas de serveur : une fois validé, le message
// s'ouvre dans la messagerie du visiteur, prêt à partir vers l'adresse du studio.
// TODO: brancher un service d'envoi de formulaire (à choisir avec Quentin) pour un envoi direct.

const CHAMPS_VIDES: ChampsContact = { nom: '', telephone: '', email: '', message: '' };

function construireMailto(champs: ChampsContact): string {
  const sujet = `Demande de contact — ${champs.nom.trim()}`;
  const corps = [
    champs.message.trim(),
    '',
    `Nom : ${champs.nom.trim()}`,
    `Téléphone : ${champs.telephone.trim() || '—'}`,
    `E-mail : ${champs.email.trim() || '—'}`,
  ].join('\n');
  return `${STUDIO.emailLien}?subject=${encodeURIComponent(sujet)}&body=${encodeURIComponent(corps)}`;
}

export default function FormulaireContact() {
  const { enqueueSnackbar } = useSnackbar();
  const [champs, setChamps] = useState<ChampsContact>(CHAMPS_VIDES);
  const [erreurs, setErreurs] = useState<ErreursContact>({});

  function surSaisie(evenement: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const { name, value } = evenement.target;
    setChamps((precedents) => ({ ...precedents, [name]: value }));
  }

  function surEnvoi(evenement: FormEvent<HTMLFormElement>) {
    evenement.preventDefault();
    const nouvellesErreurs = validerContact(champs);
    setErreurs(nouvellesErreurs);

    const premiereErreur = Object.values(nouvellesErreurs)[0];
    if (premiereErreur !== undefined) {
      enqueueSnackbar(premiereErreur, { variant: 'warning' });
      return;
    }

    window.location.href = construireMailto(champs);
    enqueueSnackbar('Votre messagerie s’ouvre avec votre message : il ne reste qu’à l’envoyer.', {
      variant: 'success',
    });
    setChamps(CHAMPS_VIDES);
  }

  function proprietesChamp(nom: keyof ChampsContact) {
    const erreur = erreurs[nom];
    return {
      id: `contact-${nom}`,
      name: nom,
      value: champs[nom],
      onChange: surSaisie,
      'aria-invalid': erreur !== undefined,
      'aria-describedby': erreur !== undefined ? `contact-${nom}-erreur` : undefined,
    };
  }

  function messageErreur(nom: keyof ChampsContact) {
    const erreur = erreurs[nom];
    return erreur === undefined ? null : (
      <span id={`contact-${nom}-erreur`} className={styles.erreur}>
        {erreur}
      </span>
    );
  }

  return (
    <form className={styles.formulaire} onSubmit={surEnvoi} noValidate>
      <h3 className={styles.titre}>Écrivez-nous</h3>
      <p className={styles.consigne}>N’oubliez pas d’indiquer vos coordonnées !</p>
      <div className={styles.ligne}>
        <div className={styles.champ}>
          <label htmlFor="contact-nom" className={styles.label}>
            Nom
          </label>
          <input
            {...proprietesChamp('nom')}
            type="text"
            autoComplete="name"
            placeholder="Votre nom"
            className={styles.saisie}
          />
          {messageErreur('nom')}
        </div>
        <div className={styles.champ}>
          <label htmlFor="contact-telephone" className={styles.label}>
            Téléphone
          </label>
          <input
            {...proprietesChamp('telephone')}
            type="tel"
            autoComplete="tel"
            placeholder="06 …"
            className={styles.saisie}
          />
          {messageErreur('telephone')}
        </div>
      </div>
      <div className={styles.champ}>
        <label htmlFor="contact-email" className={styles.label}>
          E-mail
        </label>
        <input
          {...proprietesChamp('email')}
          type="email"
          autoComplete="email"
          placeholder="vous@exemple.fr"
          className={styles.saisie}
        />
        {messageErreur('email')}
      </div>
      <div className={styles.champ}>
        <label htmlFor="contact-message" className={styles.label}>
          Message
        </label>
        <textarea
          {...proprietesChamp('message')}
          placeholder="Votre demande…"
          className={`${styles.saisie} ${styles.zoneTexte}`}
        />
        {messageErreur('message')}
      </div>
      <div>
        <Bouton type="submit" icone={Send} pleineLargeurMobile>
          Envoyer
        </Bouton>
      </div>
    </form>
  );
}

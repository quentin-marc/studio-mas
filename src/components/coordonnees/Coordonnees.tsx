import { Clock4, Mail, MapPin, Phone } from 'lucide-react';
import { STUDIO } from '../../constants/studio';
import PastilleIcone from '../pastilleIcone/PastilleIcone';
import styles from './Coordonnees.module.css';

// Adresse, horaires, téléphone et e-mail du magasin (accueil et page Contact).

export default function Coordonnees() {
  return (
    <dl className={styles.grille}>
      <div className={styles.element}>
        <PastilleIcone icone={MapPin} fond="blanc" />
        <div>
          <dt className={styles.intitule}>Adresse</dt>
          <dd className={styles.valeur}>
            {STUDIO.rue}
            <br />
            {STUDIO.ville}
          </dd>
        </div>
      </div>
      <div className={styles.element}>
        <PastilleIcone icone={Clock4} fond="blanc" />
        <div>
          <dt className={styles.intitule}>Horaires</dt>
          <dd className={styles.valeur}>
            {STUDIO.horairesJours}
            <br />
            {STUDIO.horairesHeures}
          </dd>
        </div>
      </div>
      <div className={styles.element}>
        <PastilleIcone icone={Phone} fond="blanc" />
        <div>
          <dt className={styles.intitule}>Téléphone</dt>
          <dd className={styles.valeur}>
            <a href={STUDIO.telephoneLien} className={`${styles.lien} ${styles.telephone}`}>
              {STUDIO.telephone}
            </a>
          </dd>
        </div>
      </div>
      <div className={styles.element}>
        <PastilleIcone icone={Mail} fond="blanc" />
        <div>
          <dt className={styles.intitule}>E-mail</dt>
          <dd className={styles.valeur}>
            <a href={STUDIO.emailLien} className={styles.lien}>
              {STUDIO.email}
            </a>
          </dd>
        </div>
      </div>
    </dl>
  );
}

import { Link } from 'react-router';
import { NAVIGATION_CONTACT, NAVIGATION_PRESTATIONS } from '../../constants/navigation';
import { STUDIO } from '../../constants/studio';
import LienAction from '../lienAction/LienAction';
import Logo from '../logo/Logo';
import styles from './Footer.module.css';

// Pied de page : logo, plan du site, coordonnées, mentions.

export default function Footer() {
  return (
    <footer className={styles.pied}>
      <div className={styles.contenu}>
        <div className={styles.colonnes}>
          <div className={styles.marque}>
            <Logo taille="grande" />
            <p className={styles.slogan}>
              Votre photographe à Carcassonne depuis {STUDIO.anneeCreation}.
            </p>
          </div>
          <nav aria-label="Plan du site" className={styles.plan}>
            {[...NAVIGATION_PRESTATIONS, NAVIGATION_CONTACT].map((lien) => (
              <Link key={lien.chemin} to={lien.chemin} className={styles.lien}>
                {lien.libelle}
              </Link>
            ))}
          </nav>
          <address className={styles.coordonnees}>
            <span>
              {STUDIO.rue}, {STUDIO.ville}
            </span>
            <a href={STUDIO.telephoneLien} className={`${styles.lien} ${styles.telephone}`}>
              {STUDIO.telephone}
            </a>
            <a href={STUDIO.emailLien} className={styles.lien}>
              {STUDIO.email}
            </a>
            <LienAction vers={STUDIO.facebook} className={`${styles.lien} ${styles.souligne}`}>
              Facebook
            </LienAction>
          </address>
        </div>
        <div className={styles.bas}>
          <span>© {STUDIO.nom}</span>
          {/* TODO: créer les pages Mentions légales et Politique de confidentialité (contenu à
              fournir par le studio) puis y faire pointer ces liens. */}
          <span>
            <a href="#" className={styles.lienDiscret}>
              Mentions légales
            </a>{' '}
            ·{' '}
            <a href="#" className={styles.lienDiscret}>
              Politique de confidentialité
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}

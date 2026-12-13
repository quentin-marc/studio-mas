import { Link } from 'react-router';
import { ROUTES } from '../../constants/navigation';
import type { ImageSite } from '../../constants/images';
import Bouton from '../bouton/Bouton';
import styles from './HeroPage.module.css';

// En-tête photo des pages intérieures : fil d'Ariane, titre (le seul <h1> de la page),
// introduction et appel à l'action. La photo est décorative (alt vide) : le titre dit tout.

interface HeroPageProps {
  image: ImageSite;
  // Cadrage de la photo, propre à chaque page : une classe du module CSS de la page.
  classeImage?: string;
  filAriane: string;
  titre: string;
  introduction: string;
  action: { libelle: string; vers: string };
}

export default function HeroPage({
  image,
  classeImage = '',
  filAriane,
  titre,
  introduction,
  action,
}: HeroPageProps) {
  return (
    <section className={styles.hero}>
      <img
        src={image.src}
        width={image.largeur}
        height={image.hauteur}
        alt=""
        className={`${styles.image} ${classeImage}`}
      />
      <div className={styles.voile} aria-hidden="true" />
      <div className={styles.contenu}>
        <div className={styles.texte}>
          <nav aria-label="Fil d'Ariane">
            <ol className={styles.filAriane}>
              <li>
                <Link to={ROUTES.accueil} className={styles.lienAriane}>
                  Accueil
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page">{filAriane}</li>
            </ol>
          </nav>
          <h1 className={styles.titre}>{titre}</h1>
          <p className={styles.introduction}>{introduction}</p>
          <div className={styles.action}>
            <Bouton vers={action.vers} pleineLargeurMobile>
              {action.libelle}
            </Bouton>
          </div>
        </div>
      </div>
    </section>
  );
}

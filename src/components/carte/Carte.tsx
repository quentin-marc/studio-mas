import type { LucideIcon } from 'lucide-react';
import PastilleIcone from '../pastilleIcone/PastilleIcone';
import styles from './Carte.module.css';

// Carte de prestation : icône, titre, texte. Sur l'accueil mobile, la maquette la passe en
// ligne (icône à gauche) pour tenir la liste dans l'écran.

export interface CarteContenu {
  icone: LucideIcon;
  titre: string;
  texte: string;
}

interface CarteProps extends CarteContenu {
  horizontaleMobile?: boolean;
  className?: string;
}

export default function Carte({
  icone,
  titre,
  texte,
  horizontaleMobile = false,
  className = '',
}: CarteProps) {
  return (
    <article
      className={`${styles.carte} ${horizontaleMobile ? styles.horizontaleMobile : ''} ${className}`}
    >
      <PastilleIcone icone={icone} taille="adaptative" />
      <div className={styles.texte}>
        <h3 className={styles.titre}>{titre}</h3>
        <p className={styles.description}>{texte}</p>
      </div>
    </article>
  );
}

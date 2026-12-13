import { Star } from 'lucide-react';
import styles from './Etoiles.module.css';

// Cinq étoiles or. L'image entière porte la note pour les lecteurs d'écran.

interface EtoilesProps {
  libelle: string;
  taille?: number;
}

export default function Etoiles({ libelle, taille = 18 }: EtoilesProps) {
  return (
    <span className={styles.etoiles} role="img" aria-label={libelle}>
      {[1, 2, 3, 4, 5].map((rang) => (
        <Star key={rang} size={taille} fill="currentColor" aria-hidden="true" />
      ))}
    </span>
  );
}

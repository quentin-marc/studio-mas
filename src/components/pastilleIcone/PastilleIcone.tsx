import type { LucideIcon } from 'lucide-react';
import styles from './PastilleIcone.module.css';

// Icône décorative dans un disque, en tête des cartes et des coordonnées.

interface PastilleIconeProps {
  icone: LucideIcon;
  fond?: 'gris' | 'blanc';
  taille?: 'normale' | 'grande' | 'adaptative';
}

export default function PastilleIcone({
  icone: Icone,
  fond = 'gris',
  taille = 'normale',
}: PastilleIconeProps) {
  return (
    <span className={`${styles.pastille} ${styles[fond]} ${styles[taille]}`} aria-hidden="true">
      <Icone size={taille === 'normale' ? 20 : 24} />
    </span>
  );
}

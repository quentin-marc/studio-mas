import type { ReactNode } from 'react';
import styles from './TitreSection.module.css';

// Titre de section en Cormorant Garamond. Les tailles suivent la maquette : l'accueil a des
// titres plus grands que les pages intérieures.

interface TitreSectionProps {
  taille?: 'accueil' | 'page' | 'moyen';
  centrePc?: boolean;
  children: ReactNode;
}

export default function TitreSection({
  taille = 'page',
  centrePc = false,
  children,
}: TitreSectionProps) {
  return (
    <h2 className={`${styles.titre} ${styles[taille]} ${centrePc ? styles.centrePc : ''}`}>
      {children}
    </h2>
  );
}

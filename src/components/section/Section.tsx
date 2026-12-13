import type { ReactNode } from 'react';
import styles from './Section.module.css';

// Bande de page pleine largeur, au contenu centré sur 1200 px. Les fonds blanc et gris
// alternent d'une section à l'autre, comme dans la maquette.

interface SectionProps {
  fond?: 'blanc' | 'gris';
  // L'accueil respire davantage (120 px sur PC) que les pages intérieures (112 px).
  rythme?: 'accueil' | 'page';
  sansHaut?: boolean;
  sansBas?: boolean;
  serre?: boolean;
  children: ReactNode;
}

export default function Section({
  fond = 'blanc',
  rythme = 'page',
  sansHaut = false,
  sansBas = false,
  serre = false,
  children,
}: SectionProps) {
  const classes = [
    styles.section,
    styles[fond],
    styles[rythme],
    serre ? styles.serre : '',
    sansHaut ? styles.sansHaut : '',
    sansBas ? styles.sansBas : '',
  ].join(' ');

  return (
    <section className={classes}>
      <div className={styles.contenu}>{children}</div>
    </section>
  );
}

import type { ReactNode } from 'react';
import styles from './Texte.module.css';

// Paragraphe courant des sections. « accroche » : phrase mise en avant, en couleur pleine.

interface TexteProps {
  variante?: 'doux' | 'accroche';
  largeurLimitee?: boolean;
  children: ReactNode;
}

export default function Texte({ variante = 'doux', largeurLimitee = false, children }: TexteProps) {
  return (
    <p className={`${styles.texte} ${styles[variante]} ${largeurLimitee ? styles.limite : ''}`}>
      {children}
    </p>
  );
}

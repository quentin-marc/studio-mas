import type { ReactNode } from 'react';
import styles from './DeuxColonnes.module.css';

// Deux blocs empilés sur mobile et tablette, côte à côte sur PC.
// L'ordre des enfants est celui du mobile ; « secondEnPremierPc » inverse les colonnes sur PC
// (photo à gauche, texte à droite) sans changer l'ordre de lecture.

interface DeuxColonnesProps {
  alignement?: 'centre' | 'haut';
  secondEnPremierPc?: boolean;
  ecart?: 'normal' | 'reduit';
  children: [ReactNode, ReactNode];
}

export default function DeuxColonnes({
  alignement = 'centre',
  secondEnPremierPc = false,
  ecart = 'normal',
  children,
}: DeuxColonnesProps) {
  const classes = [
    styles.grille,
    styles[alignement],
    styles[ecart],
    secondEnPremierPc ? styles.inverse : '',
  ].join(' ');

  return (
    <div className={classes}>
      <div className={styles.colonne}>{children[0]}</div>
      <div className={styles.colonne}>{children[1]}</div>
    </div>
  );
}

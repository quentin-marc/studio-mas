import type { ReactNode } from 'react';
import { ArrowRight } from 'lucide-react';
import LienAction from '../lienAction/LienAction';
import styles from './LienFleche.module.css';

// Lien texte suivi d'une flèche (« Réserver une séance → »).

interface LienFlecheProps {
  vers: string;
  children: ReactNode;
}

export default function LienFleche({ vers, children }: LienFlecheProps) {
  return (
    <LienAction vers={vers} className={styles.lien}>
      <span>{children}</span>
      <ArrowRight size={18} aria-hidden="true" />
    </LienAction>
  );
}

import { Check } from 'lucide-react';
import styles from './ListeCoches.module.css';

// Liste à puces cochées, pour énumérer ce que comprend une prestation.

interface ListeCochesProps {
  elements: readonly string[];
}

export default function ListeCoches({ elements }: ListeCochesProps) {
  return (
    <ul className={styles.liste}>
      {elements.map((element) => (
        <li key={element} className={styles.element}>
          <Check size={18} aria-hidden="true" className={styles.coche} />
          <span>{element}</span>
        </li>
      ))}
    </ul>
  );
}

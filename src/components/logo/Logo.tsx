import { Link } from 'react-router';
import { ROUTES } from '../../constants/navigation';
import styles from './Logo.module.css';

// Logo typographique « STUDIO / MAS » souligné d'un filet or, tel que dessiné dans la maquette.

interface LogoProps {
  taille?: 'compacte' | 'adaptative' | 'grande';
  onClick?: () => void;
}

export default function Logo({ taille = 'adaptative', onClick }: LogoProps) {
  return (
    <Link
      to={ROUTES.accueil}
      className={`${styles.logo} ${styles[taille]}`}
      aria-label="Studio Mas, accueil"
      onClick={onClick}
    >
      <span className={styles.studio} aria-hidden="true">
        STUDIO
      </span>
      <span className={styles.mas} aria-hidden="true">
        MAS
      </span>
      <span className={styles.filet} aria-hidden="true" />
    </Link>
  );
}

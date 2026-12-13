import { useCallback, useRef, useState } from 'react';
import { NavLink } from 'react-router';
import { Equal } from 'lucide-react';
import { NAVIGATION_PRESTATIONS, ROUTES } from '../../constants/navigation';
import Bouton from '../bouton/Bouton';
import Logo from '../logo/Logo';
import MenuMobile from '../menuMobile/MenuMobile';
import styles from './Header.module.css';

// En-tête posé sur la photo de chaque page. PC : menu complet. Mobile et tablette : bouton
// « Menu » qui ouvre le menu plein écran (la tablette garde aussi « Nous contacter »).

export default function Header() {
  const [menuOuvert, setMenuOuvert] = useState(false);
  const boutonMenu = useRef<HTMLButtonElement>(null);

  // Stable d'un rendu à l'autre : le menu s'en sert dans un effet.
  const fermerMenu = useCallback(() => {
    setMenuOuvert(false);
    // Le focus revient au bouton qui a ouvert le menu, pour ne pas perdre le clavier.
    boutonMenu.current?.focus();
  }, []);

  return (
    <header className={styles.entete}>
      <div className={styles.barre}>
        <Logo />
        <nav aria-label="Menu principal" className={styles.navigation}>
          {NAVIGATION_PRESTATIONS.map((lien) => (
            <NavLink
              key={lien.chemin}
              to={lien.chemin}
              className={({ isActive }) => `${styles.lien} ${isActive ? styles.actif : ''}`}
            >
              {lien.libelle}
            </NavLink>
          ))}
        </nav>
        <div className={styles.actions}>
          <span className={styles.contact}>
            <Bouton vers={ROUTES.contact}>Nous contacter</Bouton>
          </span>
          <button
            ref={boutonMenu}
            type="button"
            className={styles.boutonMenu}
            aria-expanded={menuOuvert}
            aria-controls="menu-mobile"
            onClick={() => setMenuOuvert(true)}
          >
            <span>Menu</span>
            <Equal size={20} aria-hidden="true" />
          </button>
        </div>
      </div>
      {menuOuvert && <MenuMobile onFermer={fermerMenu} />}
    </header>
  );
}

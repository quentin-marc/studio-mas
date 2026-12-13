import { LogIn } from 'lucide-react';
import { LIENS_EXTERNES } from '../../constants/studio';
import Bouton from '../../components/bouton/Bouton';
import Section from '../../components/section/Section';
import styles from './EspaceClient.module.css';

// Bloc sombre d'accès à l'espace client (albums et commandes de tirages), repris sur
// l'accueil et sur la plupart des pages.

interface EspaceClientProps {
  // Sur l'accueil, le bloc ouvre la page juste sous la photo ; ailleurs, il la referme.
  emplacement: 'accueil' | 'page';
}

export default function EspaceClient({ emplacement }: EspaceClientProps) {
  const surAccueil = emplacement === 'accueil';

  return (
    <Section
      fond={surAccueil ? 'gris' : 'blanc'}
      rythme={surAccueil ? 'accueil' : 'page'}
      sansHaut={!surAccueil}
      sansBas={surAccueil}
    >
      <div className={`${styles.bloc} ${surAccueil ? styles.accueil : ''}`}>
        <div className={styles.texte}>
          <h2 className={styles.titre}>Espace client</h2>
          <p className={styles.description}>
            Votre photographe vous a remis des identifiants d’accès ? Accédez à vos albums et
            commandez vos tirages.
          </p>
        </div>
        <div>
          <Bouton
            vers={LIENS_EXTERNES.espaceClient}
            variante="verre"
            icone={LogIn}
            pleineLargeurMobile
          >
            Accéder à mon album
          </Bouton>
        </div>
      </div>
    </Section>
  );
}

import { IMAGES } from '../../constants/images';
import Coordonnees from '../../components/coordonnees/Coordonnees';
import DeuxColonnes from '../../components/deuxColonnes/DeuxColonnes';
import Photo from '../../components/photo/Photo';
import Section from '../../components/section/Section';
import TitreSection from '../../components/titreSection/TitreSection';
import styles from './Magasin.module.css';

// Coordonnées du magasin et photo de la vitrine.

export default function Magasin() {
  return (
    <Section fond="gris" rythme="accueil" serre>
      <DeuxColonnes>
        <div className={styles.texte}>
          <TitreSection taille="accueil">Venez nous voir au magasin</TitreSection>
          <Coordonnees />
        </div>
        <Photo
          image={IMAGES.vitrineMagasin}
          alt="Vitrine du Studio Mas, rue Frédéric Mistral à Carcassonne"
          className={styles.photo}
        />
      </DeuxColonnes>
    </Section>
  );
}

import { IMAGES } from '../../constants/images';
import { STUDIO } from '../../constants/studio';
import DeuxColonnes from '../../components/deuxColonnes/DeuxColonnes';
import LienFleche from '../../components/lienFleche/LienFleche';
import ListeCoches from '../../components/listeCoches/ListeCoches';
import Photo from '../../components/photo/Photo';
import Section from '../../components/section/Section';
import Texte from '../../components/texte/Texte';
import TitreSection from '../../components/titreSection/TitreSection';
import styles from './PortraitsBook.module.css';

const SEANCES = [
  'Portrait et book photo',
  'Photo de couple, photo de famille',
  'Femme enceinte & bébé',
] as const;

export default function PortraitsBook() {
  return (
    <Section>
      <DeuxColonnes>
        <div className={styles.texte}>
          <TitreSection>Portraits &amp; book</TitreSection>
          <Texte>Réservez votre séance de shooting en studio, à domicile, en extérieur.</Texte>
          <ListeCoches elements={SEANCES} />
          <div>
            <LienFleche vers={STUDIO.telephoneLien}>Réserver une séance</LienFleche>
          </div>
        </div>
        <div className={styles.photos}>
          <Photo
            image={IMAGES.portraitStudio}
            alt="Portrait studio"
            className={`${styles.photo} ${styles.cadragePortrait}`}
          />
          <Photo
            image={IMAGES.portraitNoirEtBlanc}
            alt="Portrait noir et blanc"
            className={`${styles.photo} ${styles.cadrageNoirEtBlanc}`}
          />
        </div>
      </DeuxColonnes>
    </Section>
  );
}

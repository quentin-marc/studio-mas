import { IMAGES } from '../../constants/images';
import { STUDIO } from '../../constants/studio';
import LienFleche from '../../components/lienFleche/LienFleche';
import Photo from '../../components/photo/Photo';
import Section from '../../components/section/Section';
import TitreSection from '../../components/titreSection/TitreSection';
import styles from './Mariage.module.css';

export default function Mariage() {
  return (
    <Section>
      <div className={styles.contenu}>
        <TitreSection>Mariage</TitreSection>
        <div className={styles.grille}>
          <Photo
            image={IMAGES.marieeChateau}
            alt="Mariée dans le parc d’un château, photo Studio Mas"
            className={`${styles.photo} ${styles.cadrageHaut}`}
          />
          <Photo
            image={IMAGES.coupleMaries}
            alt="Couple de mariés"
            className={`${styles.photo} ${styles.cadrageHaut}`}
          />
          <Photo
            image={IMAGES.mariesVignes}
            alt="Mariés dans les vignes"
            className={styles.photo}
          />
        </div>
        <div>
          <LienFleche vers={STUDIO.telephoneLien}>Nous contacter pour votre mariage</LienFleche>
        </div>
      </div>
    </Section>
  );
}

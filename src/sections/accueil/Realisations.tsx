import { IMAGES } from '../../constants/images';
import Photo from '../../components/photo/Photo';
import Section from '../../components/section/Section';
import TitreSection from '../../components/titreSection/TitreSection';
import styles from './Realisations.module.css';

// Mosaïque de quatre réalisations : deux portraits, puis le drone et le labo.

export default function Realisations() {
  return (
    <Section rythme="accueil">
      <div className={styles.contenu}>
        <TitreSection taille="accueil">Réalisations</TitreSection>
        <div className={styles.grille}>
          <Photo
            image={IMAGES.portraitStudio}
            alt="Portrait studio"
            legende="Portrait en studio"
            className={`${styles.portrait} ${styles.cadragePortrait}`}
          />
          <Photo
            image={IMAGES.portraitNoirEtBlanc}
            alt="Portrait noir et blanc"
            legende="Noir et blanc"
            className={`${styles.portrait} ${styles.cadrageNoirEtBlanc}`}
          />
          <div className={styles.colonneDroite}>
            <Photo
              image={IMAGES.vueAerienneDrone}
              alt="Vue aérienne au drone"
              legende="Prise de vue au drone"
              className={styles.drone}
            />
            <Photo
              image={IMAGES.laboPhoto}
              alt="Le laboratoire photo du studio"
              legende="Notre labo photo"
              className={styles.labo}
            />
          </div>
        </div>
      </div>
    </Section>
  );
}

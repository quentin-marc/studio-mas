import { IMAGES } from '../../constants/images';
import Photo from '../../components/photo/Photo';
import Section from '../../components/section/Section';
import Texte from '../../components/texte/Texte';
import TitreSection from '../../components/titreSection/TitreSection';
import styles from './Reportages.module.css';

export default function Reportages() {
  return (
    <Section fond="gris">
      <div className={styles.contenu}>
        <div className={styles.entete}>
          <TitreSection>Reportages</TitreSection>
          <Texte largeurLimitee>
            Organisateurs d’événements, contactez-nous : nous sommes en mesure de tirer les photos
            sur place, dans différents formats, avec ou sans maquette.
          </Texte>
        </div>
        <div className={styles.grille}>
          <Photo
            image={IMAGES.reportageHippique}
            alt="Concours hippique"
            legende="Hippique"
            className={styles.photo}
          />
          <Photo
            image={IMAGES.reportageMarathon}
            alt="Marathon"
            legende="Marathon"
            className={styles.photo}
          />
          <Photo
            image={IMAGES.reportageMotoCross}
            alt="Moto-cross"
            legende="Moto-cross"
            className={styles.photo}
          />
        </div>
      </div>
    </Section>
  );
}

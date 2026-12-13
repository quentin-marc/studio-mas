import { IMAGES } from '../../constants/images';
import { STUDIO } from '../../constants/studio';
import DeuxColonnes from '../../components/deuxColonnes/DeuxColonnes';
import LienFleche from '../../components/lienFleche/LienFleche';
import Photo from '../../components/photo/Photo';
import Section from '../../components/section/Section';
import Texte from '../../components/texte/Texte';
import TitreSection from '../../components/titreSection/TitreSection';
import styles from './RobotPhoto.module.css';

// Mise en avant de la location du robot photo.

export default function RobotPhoto() {
  return (
    <Section fond="gris" rythme="accueil">
      <DeuxColonnes>
        <div className={styles.texte}>
          <TitreSection taille="accueil">Le Robot Photo</TitreSection>
          <Texte variante="accroche">
            C’est la machine à selfies ! Louez-moi pour animer vos soirées et vos évènements.
          </Texte>
          <Texte>Tous les invités partiront avec un tirage photo au thème de l’événement.</Texte>
          <div>
            <LienFleche vers={STUDIO.telephoneLien}>Renseignez-vous</LienFleche>
          </div>
        </div>
        <div className={styles.cadre}>
          <Photo
            image={IMAGES.robotPhoto}
            alt="Robot photo Studio Mas"
            arrondi="aucun"
            className={styles.photo}
          />
        </div>
      </DeuxColonnes>
    </Section>
  );
}

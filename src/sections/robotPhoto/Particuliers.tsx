import { Users } from 'lucide-react';
import { IMAGES } from '../../constants/images';
import DeuxColonnes from '../../components/deuxColonnes/DeuxColonnes';
import PastilleIcone from '../../components/pastilleIcone/PastilleIcone';
import Photo from '../../components/photo/Photo';
import Section from '../../components/section/Section';
import Texte from '../../components/texte/Texte';
import TitreSection from '../../components/titreSection/TitreSection';
import styles from './Particuliers.module.css';

export default function Particuliers() {
  return (
    <Section fond="gris">
      <DeuxColonnes>
        <div className={styles.texte}>
          <PastilleIcone icone={Users} fond="blanc" taille="grande" />
          <TitreSection taille="moyen">Pour les particuliers</TitreSection>
          <Texte>
            Nos Robotphoto sont reconnus pour leur facilité d’utilisation et pour l’animation qu’ils
            amènent lors d’un événement. Lors de fêtes familiales, le Robotphoto contribue à la
            réussite de la journée. Tous les invités partiront avec un tirage photo au thème de
            l’événement qu’ils considéreront comme inoubliable.
          </Texte>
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

import { IMAGES } from '../../constants/images';
import { STUDIO } from '../../constants/studio';
import DeuxColonnes from '../../components/deuxColonnes/DeuxColonnes';
import LienFleche from '../../components/lienFleche/LienFleche';
import Photo from '../../components/photo/Photo';
import Section from '../../components/section/Section';
import Texte from '../../components/texte/Texte';
import TitreSection from '../../components/titreSection/TitreSection';
import styles from './Seance.module.css';

// Séances portrait : texte et photo, la photo passe à gauche sur PC.

export default function Seance() {
  return (
    <Section rythme="accueil">
      <DeuxColonnes secondEnPremierPc>
        <div className={styles.texte}>
          <TitreSection taille="accueil">Des instants posés, chez vous ou au studio</TitreSection>
          <Texte>
            Seul ou en groupe, pour un portrait, pour un book, nous nous adaptons à votre demande.
            Photos à domicile sur rendez-vous.
          </Texte>
          <div>
            <LienFleche vers={STUDIO.telephoneLien}>Réserver une séance</LienFleche>
          </div>
        </div>
        <Photo
          image={IMAGES.portraitStudioRouge}
          alt="Portrait réalisé au Studio Mas"
          className={styles.photo}
        />
      </DeuxColonnes>
    </Section>
  );
}

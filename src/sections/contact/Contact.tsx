import { MapPin } from 'lucide-react';
import { IMAGES } from '../../constants/images';
import { STUDIO } from '../../constants/studio';
import Coordonnees from '../../components/coordonnees/Coordonnees';
import DeuxColonnes from '../../components/deuxColonnes/DeuxColonnes';
import LienAction from '../../components/lienAction/LienAction';
import Photo from '../../components/photo/Photo';
import Section from '../../components/section/Section';
import TitreSection from '../../components/titreSection/TitreSection';
import FormulaireContact from './FormulaireContact';
import styles from './Contact.module.css';

// Coordonnées et plan d'accès à gauche, formulaire à droite (empilés sur mobile et tablette).

export default function Contact() {
  return (
    <Section fond="gris">
      <DeuxColonnes alignement="haut" ecart="reduit">
        <div className={styles.coordonnees}>
          <TitreSection>Nos coordonnées</TitreSection>
          <Coordonnees />
          <LienAction vers={STUDIO.googleMaps} className={styles.plan}>
            <Photo
              image={IMAGES.planAcces}
              alt="Plan Google Maps : Studio Mas, 4 rue Frédéric Mistral, Carcassonne"
              className={styles.carte}
            />
            <span className={styles.badge}>
              <MapPin size={18} aria-hidden="true" />
              Ouvrir dans Google Maps
            </span>
          </LienAction>
        </div>
        <FormulaireContact />
      </DeuxColonnes>
    </Section>
  );
}

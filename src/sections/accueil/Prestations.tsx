import { useState } from 'react';
import {
  Camera,
  ChevronDown,
  GraduationCap,
  Heart,
  IdCard,
  PartyPopper,
  Printer,
} from 'lucide-react';
import Carte, { type CarteContenu } from '../../components/carte/Carte';
import Section from '../../components/section/Section';
import TitreSection from '../../components/titreSection/TitreSection';
import styles from './Prestations.module.css';

// Les six prestations du studio. Sur mobile, seules les trois premières s'affichent d'abord,
// pour ne pas allonger la page : un bouton déplie le reste.

const PRESTATIONS: readonly CarteContenu[] = [
  {
    icone: IdCard,
    titre: 'Photos d’identité',
    texte:
      'Aux normes en vigueur pour papiers officiels, pour tous pays. Et la e-photo pour le permis de conduire.',
  },
  {
    icone: Camera,
    titre: 'Portraits & book',
    texte: 'Séance de shooting en studio, à domicile, en extérieur.',
  },
  {
    icone: Heart,
    titre: 'Mariages & reportages',
    texte: 'Nous sommes en mesure de tirer les photos sur place, dans différents formats.',
  },
  {
    icone: GraduationCap,
    titre: 'Photos scolaires',
    texte: "Nous traitons maintenant la moitié des établissements scolaires de l'Aude.",
  },
  {
    icone: PartyPopper,
    titre: 'Robot photo',
    texte: 'Location aux particuliers et aux professionnels.',
  },
  {
    icone: Printer,
    titre: 'Labo & objets personnalisés',
    texte:
      "Tirage photos d'après tous supports, tous formats. Reproductions, retouches et objets personnalisés.",
  },
];

const NOMBRE_VISIBLES_MOBILE = 3;

export default function Prestations() {
  const [toutAfficher, setToutAfficher] = useState(false);

  return (
    <Section fond="gris" rythme="accueil">
      <div className={styles.contenu}>
        <TitreSection taille="accueil" centrePc>
          Un photographe pour tous vos événements
        </TitreSection>
        <div id="liste-prestations" className={styles.grille}>
          {PRESTATIONS.map((prestation, index) => (
            <Carte
              key={prestation.titre}
              {...prestation}
              horizontaleMobile
              className={!toutAfficher && index >= NOMBRE_VISIBLES_MOBILE ? styles.repliee : ''}
            />
          ))}
        </div>
        <button
          type="button"
          className={styles.basculer}
          aria-expanded={toutAfficher}
          aria-controls="liste-prestations"
          onClick={() => setToutAfficher(!toutAfficher)}
        >
          <span>{toutAfficher ? 'Voir moins' : 'Voir toutes les prestations'}</span>
          <ChevronDown
            size={18}
            aria-hidden="true"
            className={toutAfficher ? styles.chevronOuvert : ''}
          />
        </button>
      </div>
    </Section>
  );
}

import { LIENS_EXTERNES } from '../../constants/studio';
import Bouton from '../../components/bouton/Bouton';
import DeuxColonnes from '../../components/deuxColonnes/DeuxColonnes';
import LienFleche from '../../components/lienFleche/LienFleche';
import ListeCoches from '../../components/listeCoches/ListeCoches';
import Section from '../../components/section/Section';
import Texte from '../../components/texte/Texte';
import TitreSection from '../../components/titreSection/TitreSection';
import styles from './EtablissementsFamilles.module.css';

// Deux publics côte à côte : l'offre aux établissements et la commande en ligne des familles.

const OFFRE_ETABLISSEMENTS = [
  'Photo de pré-rentrée offerte aux enseignants des collèges et lycées',
  'Photos de l’encadrement',
  'Book scolaire',
  'Trombinoscope géant',
  'Logiciel Logiphot',
] as const;

export default function EtablissementsFamilles() {
  return (
    <Section>
      <DeuxColonnes alignement="haut">
        <div className={styles.bloc}>
          <TitreSection>Pour les établissements</TitreSection>
          <ListeCoches elements={OFFRE_ETABLISSEMENTS} />
        </div>
        <div className={styles.bloc}>
          <TitreSection>Pour les familles</TitreSection>
          <Texte>Commandez vos photos scolaires en ligne, en toute simplicité.</Texte>
          <div className={styles.boutons}>
            <Bouton vers={LIENS_EXTERNES.commandePhotosScolaires} pleineLargeurMobile>
              Commander mes photos
            </Bouton>
            <Bouton vers={LIENS_EXTERNES.cataloguePlanches} variante="contour" pleineLargeurMobile>
              Catalogue des planches
            </Bouton>
          </div>
          <div className={styles.liens}>
            <LienFleche vers={LIENS_EXTERNES.telechargementsScolaires}>Téléchargements</LienFleche>
            <LienFleche vers={LIENS_EXTERNES.textesOfficielsScolaires}>Textes officiels</LienFleche>
          </div>
        </div>
      </DeuxColonnes>
    </Section>
  );
}

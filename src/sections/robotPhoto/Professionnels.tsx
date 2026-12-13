import { Briefcase } from 'lucide-react';
import DeuxColonnes from '../../components/deuxColonnes/DeuxColonnes';
import ListeCoches from '../../components/listeCoches/ListeCoches';
import PastilleIcone from '../../components/pastilleIcone/PastilleIcone';
import Section from '../../components/section/Section';
import Texte from '../../components/texte/Texte';
import TitreSection from '../../components/titreSection/TitreSection';
import styles from './Professionnels.module.css';

const OPTIONS = [
  'Choix du modèle de borne selon la situation',
  'Habillage selon le thème de votre communication',
  'Maquettes personnalisées, une vue ou multi-vues',
  'Concept photo/tombola',
  'Publication des images sur une page Facebook',
  'Envoi des photos par e-mail et récupération des données',
] as const;

export default function Professionnels() {
  return (
    <Section>
      <DeuxColonnes alignement="haut">
        <div className={styles.texte}>
          <PastilleIcone icone={Briefcase} taille="grande" />
          <TitreSection taille="moyen">Pour les professionnels</TitreSection>
          <Texte>
            Nos robots photo sont reconnus pour l’animation qu’ils amènent lors d’un événement et
            pour les possibilités qu’ils apportent à nos clients professionnels.
          </Texte>
        </div>
        <ListeCoches elements={OPTIONS} />
      </DeuxColonnes>
    </Section>
  );
}

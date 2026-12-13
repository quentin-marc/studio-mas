import { House, IdCard, Smartphone } from 'lucide-react';
import Carte, { type CarteContenu } from '../../components/carte/Carte';
import Section from '../../components/section/Section';
import Texte from '../../components/texte/Texte';
import TitreSection from '../../components/titreSection/TitreSection';
import styles from './PhotosIdentite.module.css';

const SERVICES: readonly CarteContenu[] = [
  {
    icone: IdCard,
    titre: 'Papiers officiels',
    texte: 'Photos aux normes françaises et internationales, pour tous pays.',
  },
  { icone: Smartphone, titre: 'E-photo', texte: 'La e-photo pour le permis de conduire.' },
  { icone: House, titre: 'À domicile', texte: 'Photos à domicile sur rendez-vous.' },
];

export default function PhotosIdentite() {
  return (
    <Section fond="gris">
      <div className={styles.contenu}>
        <div className={styles.entete}>
          <TitreSection>Photos d’identité</TitreSection>
          <Texte largeurLimitee>
            Aux normes en vigueur pour papiers officiels, pour tous pays.
          </Texte>
        </div>
        <div className={styles.grille}>
          {SERVICES.map((service) => (
            <Carte key={service.titre} {...service} />
          ))}
        </div>
      </div>
    </Section>
  );
}

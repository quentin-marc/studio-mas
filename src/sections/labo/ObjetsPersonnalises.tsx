import { IMAGES } from '../../constants/images';
import { STUDIO } from '../../constants/studio';
import DeuxColonnes from '../../components/deuxColonnes/DeuxColonnes';
import LienFleche from '../../components/lienFleche/LienFleche';
import Photo from '../../components/photo/Photo';
import Section from '../../components/section/Section';
import Texte from '../../components/texte/Texte';
import TitreSection from '../../components/titreSection/TitreSection';
import styles from './ObjetsPersonnalises.module.css';

const OBJETS = [
  'Mug',
  'T-shirt',
  'Tablier',
  'Plaque Cromalux',
  'Trousse',
  'Bloc cristal',
  'Taie d’oreiller',
  'Puzzle',
  'Cadre bois',
  'Ardoise',
  'Tapis de souris',
] as const;

export default function ObjetsPersonnalises() {
  return (
    <Section>
      <DeuxColonnes>
        <div className={styles.texte}>
          <TitreSection>Objets personnalisés</TitreSection>
          <Texte>
            Offrez vos cadeaux personnalisés avec vos photos. Demandez notre tarif par mail.
          </Texte>
          <ul className={styles.objets}>
            {OBJETS.map((objet) => (
              <li key={objet} className={styles.objet}>
                {objet}
              </li>
            ))}
          </ul>
          <div>
            <LienFleche vers={STUDIO.emailLien}>Demander un tarif</LienFleche>
          </div>
        </div>
        <div className={styles.photos}>
          <Photo image={IMAGES.objetMug} alt="Mug personnalisable" className={styles.photo} />
          <Photo image={IMAGES.tiragesPhoto} alt="Tirages photo" className={styles.photo} />
          <Photo image={IMAGES.albumPhoto} alt="Album photo" className={styles.photo} />
          <Photo image={IMAGES.tiragesCarres} alt="Tirages format carré" className={styles.photo} />
        </div>
      </DeuxColonnes>
    </Section>
  );
}

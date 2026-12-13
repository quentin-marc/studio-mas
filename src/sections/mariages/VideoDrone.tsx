import { IMAGES } from '../../constants/images';
import DeuxColonnes from '../../components/deuxColonnes/DeuxColonnes';
import ListeCoches from '../../components/listeCoches/ListeCoches';
import Photo from '../../components/photo/Photo';
import Section from '../../components/section/Section';
import Texte from '../../components/texte/Texte';
import TitreSection from '../../components/titreSection/TitreSection';
import styles from './VideoDrone.module.css';

const SERVICES = [
  'Vues aériennes réalisées avec notre drone',
  'Tournage en studio sur fond vert, pour incruster n’importe quel fond',
] as const;

export default function VideoDrone() {
  return (
    <Section>
      <DeuxColonnes>
        <div className={styles.texte}>
          <TitreSection>Vidéo &amp; drone</TitreSection>
          <Texte>Interviews, tutos, modes d’emploi, petits reportages, tout pour le web.</Texte>
          <ListeCoches elements={SERVICES} />
        </div>
        <div className={styles.photos}>
          <Photo
            image={IMAGES.vueAerienneDrone}
            alt="Vue aérienne réalisée au drone"
            className={styles.drone}
          />
          <div className={styles.paire}>
            <Photo
              image={IMAGES.tournageInterview}
              alt="Tournage d’une interview"
              className={styles.tournage}
            />
            <Photo
              image={IMAGES.tournageFondVert}
              alt="Tournage sur fond vert"
              className={styles.tournage}
            />
          </div>
        </div>
      </DeuxColonnes>
    </Section>
  );
}

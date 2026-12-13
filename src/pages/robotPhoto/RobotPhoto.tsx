import { IMAGES } from '../../constants/images';
import { ROUTES } from '../../constants/navigation';
import HeroPage from '../../components/heroPage/HeroPage';
import { usePageMeta } from '../../hooks/usePageMeta';
import EspaceClient from '../../sections/espaceClient/EspaceClient';
import Particuliers from '../../sections/robotPhoto/Particuliers';
import Professionnels from '../../sections/robotPhoto/Professionnels';
import styles from './RobotPhoto.module.css';

export default function RobotPhoto() {
  usePageMeta(
    'Location de robot photo — Studio Mas, Carcassonne',
    'Location du Robot Photo, la machine à selfies, aux particuliers et aux professionnels : chaque invité repart avec un tirage au thème de l’événement.',
  );

  return (
    <>
      <HeroPage
        image={IMAGES.robotPhotoSelfie}
        classeImage={styles.cadrageHero}
        filAriane="Le Robot Photo"
        titre="Le Robot Photo"
        introduction="C’est la machine à selfies ! Louez-moi pour animer vos soirées et vos évènements."
        action={{ libelle: 'Nous contacter', vers: ROUTES.contact }}
      />
      <Particuliers />
      <Professionnels />
      <EspaceClient emplacement="page" />
    </>
  );
}

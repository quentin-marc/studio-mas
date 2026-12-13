import { IMAGES } from '../../constants/images';
import { STUDIO } from '../../constants/studio';
import HeroPage from '../../components/heroPage/HeroPage';
import { usePageMeta } from '../../hooks/usePageMeta';
import EspaceClient from '../../sections/espaceClient/EspaceClient';
import PhotosIdentite from '../../sections/portraits/PhotosIdentite';
import PortraitsBook from '../../sections/portraits/PortraitsBook';
import styles from './Portraits.module.css';

export default function Portraits() {
  usePageMeta(
    'Portraits & photos d’identité — Studio Mas, Carcassonne',
    'Photos d’identité aux normes pour tous pays, e-photo pour le permis de conduire, séances portrait et book en studio, à domicile ou en extérieur à Carcassonne.',
  );

  return (
    <>
      <HeroPage
        image={IMAGES.portraitStudioRouge}
        classeImage={styles.cadrageHero}
        filAriane="Portraits & identités"
        titre="Portraits & identités"
        introduction="Chez vous, dans notre studio, en extérieur ou en intérieur, seul ou en groupe, pour un portrait, pour un book, nous nous adaptons à votre demande."
        action={{ libelle: 'Prendre rendez-vous', vers: STUDIO.telephoneLien }}
      />
      <PhotosIdentite />
      <PortraitsBook />
      <EspaceClient emplacement="page" />
    </>
  );
}

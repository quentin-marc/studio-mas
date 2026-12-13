import { IMAGES } from '../../constants/images';
import { ROUTES } from '../../constants/navigation';
import HeroPage from '../../components/heroPage/HeroPage';
import { usePageMeta } from '../../hooks/usePageMeta';
import EspaceClient from '../../sections/espaceClient/EspaceClient';
import Mariage from '../../sections/mariages/Mariage';
import Reportages from '../../sections/mariages/Reportages';
import VideoDrone from '../../sections/mariages/VideoDrone';
import styles from './Mariages.module.css';

export default function Mariages() {
  usePageMeta(
    'Mariages & événements — Studio Mas, photographe dans l’Aude',
    'Photographe mariage dans l’Aude. Reportages d’événements avec tirage sur place, vidéo et prises de vue au drone.',
  );

  return (
    <>
      <HeroPage
        image={IMAGES.marieeChateau}
        classeImage={styles.cadrageHero}
        filAriane="Mariages & événements"
        titre="Mariages & événements"
        introduction="Photographe mariage dans l’Aude. Reportages d’événements, vidéo et prises de vue au drone."
        action={{ libelle: 'Nous contacter', vers: ROUTES.contact }}
      />
      <Mariage />
      <Reportages />
      <VideoDrone />
      <EspaceClient emplacement="page" />
    </>
  );
}

import { IMAGES } from '../../constants/images';
import { STUDIO } from '../../constants/studio';
import HeroPage from '../../components/heroPage/HeroPage';
import { usePageMeta } from '../../hooks/usePageMeta';
import Contact from '../../sections/contact/Contact';
import styles from './PageContact.module.css';

export default function PageContact() {
  usePageMeta(
    'Contact — Studio Mas, 4 rue Frédéric Mistral, Carcassonne',
    'Adresse, horaires, téléphone et e-mail du Studio Mas à Carcassonne. Appelez-nous, écrivez-nous ou passez au magasin.',
  );

  return (
    <>
      <HeroPage
        image={IMAGES.vitrineMagasin}
        classeImage={styles.cadrageHero}
        filAriane="Contact"
        titre="Contact"
        introduction="Appelez-nous, écrivez-nous ou passez au magasin."
        action={{ libelle: 'Prendre rendez-vous', vers: STUDIO.telephoneLien }}
      />
      <Contact />
    </>
  );
}

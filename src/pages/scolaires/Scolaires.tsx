import { IMAGES } from '../../constants/images';
import { ROUTES } from '../../constants/navigation';
import HeroPage from '../../components/heroPage/HeroPage';
import { usePageMeta } from '../../hooks/usePageMeta';
import EspaceClient from '../../sections/espaceClient/EspaceClient';
import EtablissementsFamilles from '../../sections/scolaires/EtablissementsFamilles';
import Formules from '../../sections/scolaires/Formules';
import styles from './Scolaires.module.css';

export default function Scolaires() {
  usePageMeta(
    'Photos scolaires — Studio Mas, Carcassonne',
    'Photos scolaires dans l’Aude depuis 1999 : offre aux établissements et commande en ligne pour les familles.',
  );

  return (
    <>
      <HeroPage
        image={IMAGES.scolairesClasse}
        classeImage={styles.cadrageHero}
        filAriane="Photos scolaires"
        titre="Photos scolaires"
        introduction="Depuis 1999, nous n’avons cessé de progresser et traitons maintenant la moitié des établissements scolaires de l’Aude."
        action={{ libelle: 'Nous contacter', vers: ROUTES.contact }}
      />
      <Formules />
      <EtablissementsFamilles />
      <EspaceClient emplacement="page" />
    </>
  );
}

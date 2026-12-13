import { usePageMeta } from '../../hooks/usePageMeta';
import Avis from '../../sections/accueil/Avis';
import HeroAccueil from '../../sections/accueil/HeroAccueil';
import Magasin from '../../sections/accueil/Magasin';
import Prestations from '../../sections/accueil/Prestations';
import Realisations from '../../sections/accueil/Realisations';
import RobotPhoto from '../../sections/accueil/RobotPhoto';
import Seance from '../../sections/accueil/Seance';
import EspaceClient from '../../sections/espaceClient/EspaceClient';

export default function Accueil() {
  usePageMeta(
    'Studio Mas — Votre photographe à Carcassonne',
    "Studio Mas, photographe à Carcassonne : photos d'identité, mariage, reportage, portraits, photos scolaires, location de robot photo.",
  );

  return (
    <>
      <HeroAccueil />
      <EspaceClient emplacement="accueil" />
      <Prestations />
      <Seance />
      <Magasin />
      <Realisations />
      <RobotPhoto />
      <Avis />
    </>
  );
}

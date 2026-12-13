import { IMAGES } from '../../constants/images';
import { ROUTES } from '../../constants/navigation';
import HeroPage from '../../components/heroPage/HeroPage';
import { usePageMeta } from '../../hooks/usePageMeta';
import ObjetsPersonnalises from '../../sections/labo/ObjetsPersonnalises';
import Services from '../../sections/labo/Services';

export default function Labo() {
  usePageMeta(
    'Labo photo & objets personnalisés — Studio Mas, Carcassonne',
    'Tirages photo d’après tous supports et tous formats, reproductions, retouches et objets personnalisés avec vos photos.',
  );

  return (
    <>
      <HeroPage
        image={IMAGES.laboPhoto}
        filAriane="Labo & objets personnalisés"
        titre="Labo & objets personnalisés"
        introduction="Tirage photos d’après tous supports, tous formats. Nous proposons également les objets personnalisables."
        action={{ libelle: 'Nous contacter', vers: ROUTES.contact }}
      />
      <Services />
      <ObjetsPersonnalises />
    </>
  );
}

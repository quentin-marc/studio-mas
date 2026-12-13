import { IMAGES } from '../../constants/images';
import { AVIS_GOOGLE, STUDIO } from '../../constants/studio';
import Bouton from '../../components/bouton/Bouton';
import Etoiles from '../../components/etoiles/Etoiles';
import styles from './HeroAccueil.module.css';

// Grande photo d'ouverture de l'accueil, avec le titre de la page et la note Google.

export default function HeroAccueil() {
  return (
    <section className={styles.hero}>
      <img
        src={IMAGES.marieeChateau.src}
        width={IMAGES.marieeChateau.largeur}
        height={IMAGES.marieeChateau.hauteur}
        alt="Mariée dans le parc d'un château, photo Studio Mas"
        className={styles.image}
      />
      <div className={styles.voile} aria-hidden="true" />
      <div className={styles.contenu}>
        <div className={styles.texte}>
          <h1 className={styles.titre}>Votre photographe à Carcassonne</h1>
          <p className={styles.introduction}>
            Photos d'identité, mariage, reportage, portraits, photos scolaires, location
            robot-photo.
          </p>
          <div>
            <Bouton vers={STUDIO.telephoneLien} pleineLargeurMobile>
              Prendre rendez-vous
            </Bouton>
          </div>
          <p className={styles.avis}>
            <Etoiles libelle={`Note de ${AVIS_GOOGLE.note} sur 5`} />
            <span>
              <strong className={styles.note}>{AVIS_GOOGLE.note}/5</strong> · {AVIS_GOOGLE.nombre}{' '}
              avis Google
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}

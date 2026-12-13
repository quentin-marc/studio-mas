import { AVIS_GOOGLE } from '../../constants/studio';
import Etoiles from '../../components/etoiles/Etoiles';
import Section from '../../components/section/Section';
import TitreSection from '../../components/titreSection/TitreSection';
import styles from './Avis.module.css';

// Note Google et trois avis clients, repris tels quels de la maquette.

interface AvisClient {
  auteur: string;
  texte: string;
}

const AVIS: readonly AvisClient[] = [
  {
    auteur: 'Rahimina S.',
    texte:
      '« Excellent photographe je recommande. […] Elle a été hyper douce et agréable. Ça a été rapide et les photos parfaites. »',
  },
  {
    auteur: 'Nicolas G.',
    texte:
      "« Le studio Mas dispose de matériel de grande qualité. Pour réaliser mes photos d'identité cela n'a pris que quelques minutes. […] Je suis reparti immédiatement avec mes photos. »",
  },
  {
    auteur: 'Fabienne C.',
    texte: "« Très bien reçue, et mes photos d'identité étaient parfaites. »",
  },
];

export default function Avis() {
  return (
    <Section rythme="accueil">
      <div className={styles.contenu}>
        <div className={styles.entete}>
          <TitreSection taille="accueil">Ce que disent nos clients</TitreSection>
          <div className={styles.note}>
            <span className={styles.chiffre}>{AVIS_GOOGLE.note}</span>
            <div className={styles.detailNote}>
              <Etoiles libelle={`Note de ${AVIS_GOOGLE.note} sur 5`} />
              <span className={styles.nombre}>{AVIS_GOOGLE.nombre} avis sur Google</span>
            </div>
          </div>
        </div>
        <div className={styles.grille}>
          {AVIS.map((avis) => (
            <figure key={avis.auteur} className={styles.avis}>
              <Etoiles libelle="5 étoiles sur 5" />
              <blockquote className={styles.citation}>{avis.texte}</blockquote>
              <figcaption className={styles.auteur}>
                <strong className={styles.nom}>{avis.auteur}</strong> · Avis Google
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </Section>
  );
}

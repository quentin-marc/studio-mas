import DeuxColonnes from '../../components/deuxColonnes/DeuxColonnes';
import Section from '../../components/section/Section';
import Texte from '../../components/texte/Texte';
import TitreSection from '../../components/titreSection/TitreSection';
import styles from './Formules.module.css';

// TODO: la maquette ne détaille pas le contenu des trois formules : le demander au studio.
const FORMULES = [
  { numero: 1, libelle: 'Formule 1' },
  { numero: 2, libelle: 'Formule 2, éco-responsable' },
  { numero: 3, libelle: 'Formule 3, éco-responsable' },
] as const;

export default function Formules() {
  return (
    <Section fond="gris">
      <DeuxColonnes>
        <div className={styles.texte}>
          <TitreSection>Trois formules de vente au choix</TitreSection>
          <Texte>
            Pensées spécifiquement pour vous faciliter la tâche, les formules 2 et 3 sont sûres,
            rapides et éco-responsables.
          </Texte>
        </div>
        <ul className={styles.grille}>
          {FORMULES.map((formule) => (
            <li key={formule.numero} className={styles.formule}>
              <span className={styles.numero} aria-hidden="true">
                {formule.numero}
              </span>
              <span className={styles.libelle}>{formule.libelle}</span>
            </li>
          ))}
        </ul>
      </DeuxColonnes>
    </Section>
  );
}

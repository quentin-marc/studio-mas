import { Printer, ScanLine, WandSparkles } from 'lucide-react';
import Carte, { type CarteContenu } from '../../components/carte/Carte';
import Section from '../../components/section/Section';
import styles from './Services.module.css';

const SERVICES: readonly CarteContenu[] = [
  { icone: Printer, titre: 'Tirages', texte: 'Tirage photos d’après tous supports, tous formats.' },
  {
    icone: ScanLine,
    titre: 'Reproductions',
    texte: 'Reproduction, détourages, agrandissements… Devis gratuit sur demande.',
  },
  {
    icone: WandSparkles,
    titre: 'Retouches',
    texte: 'Nous retouchons et restaurons vos photos, anciennes ou récentes.',
  },
];

export default function Services() {
  return (
    <Section fond="gris">
      {/* La maquette n'a pas de titre visible ici : un titre masqué garde la hiérarchie. */}
      <h2 className="visuellement-masque">Nos services de labo</h2>
      <div className={styles.grille}>
        {SERVICES.map((service) => (
          <Carte key={service.titre} {...service} />
        ))}
      </div>
    </Section>
  );
}

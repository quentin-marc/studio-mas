import type { ImageSite } from '../../constants/images';
import styles from './Photo.module.css';

// Photo arrondie. La hauteur et le cadrage (object-position) viennent du module CSS de la
// section, via className, car ils changent d'un écran et d'une photo à l'autre.

interface PhotoProps {
  image: ImageSite;
  alt: string;
  className?: string;
  legende?: string;
  // Les photos du premier écran se chargent tout de suite, les autres à l'approche.
  prioritaire?: boolean;
  arrondi?: 'normal' | 'aucun';
}

export default function Photo({
  image,
  alt,
  className = '',
  legende,
  prioritaire = false,
  arrondi = 'normal',
}: PhotoProps) {
  const img = (
    <img
      src={image.src}
      width={image.largeur}
      height={image.hauteur}
      alt={alt}
      loading={prioritaire ? 'eager' : 'lazy'}
      decoding="async"
      className={`${styles.photo} ${arrondi === 'normal' ? styles.arrondie : ''} ${className}`}
    />
  );

  if (legende === undefined) {
    return img;
  }

  return (
    <figure className={styles.figure}>
      {img}
      <figcaption className={styles.legende}>{legende}</figcaption>
    </figure>
  );
}

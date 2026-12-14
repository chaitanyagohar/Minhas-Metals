import Image from 'next/image';

interface MediaProps {
  src?: string;
  alt?: string;
  label: string;
  ratio?: string;
  priority?: boolean;
  sizes?: string;
  fit?: 'cover' | 'contain';
}

export function Media({ src, alt, label, ratio = '4 / 3', priority = false, sizes = '(min-width: 900px) 50vw, 100vw', fit = 'cover' }: MediaProps) {
  if (src) {
    return (
      <div className={`media${fit === 'contain' ? ' media-contain' : ''}`} style={{ aspectRatio: ratio }}>
        <Image src={src} alt={alt ?? label} fill sizes={sizes} priority={priority} style={{ objectFit: fit }} />
      </div>
    );
  }
  return (
    <div className="media media-placeholder" style={{ aspectRatio: ratio }} role="img" aria-label={`Placeholder for client photo: ${label}`}>
      <span className="small-label">Client asset needed</span>
      <span className="media-placeholder-text">{label}</span>
    </div>
  );
}

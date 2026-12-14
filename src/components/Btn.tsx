import Link from 'next/link';
import type { MouseEventHandler } from 'react';

type Variant = 'primary' | 'outline' | 'outline-light' | 'light' | 'ghost' | 'dark';

interface Props {
  children: string;
  href?: string;
  variant?: Variant;
  icon?: string;
  className?: string;
  download?: boolean;
  external?: boolean;
  type?: 'button' | 'submit';
  onClick?: MouseEventHandler<HTMLElement>;
  busy?: boolean;
  ariaLabel?: string;
}

export function Btn({ children, href, variant = 'primary', icon, className = '', download, external, type = 'button', onClick, busy, ariaLabel }: Props) {
  const v = variant === 'ghost' ? 'outline' : variant === 'light' ? 'outline-light' : variant;
  const cls = `btn btn-${v} ${className}`.trim();
  const inner = (
    <>
      <span>{children}</span>
      {icon && <span className="btn-icon" aria-hidden="true">{icon}</span>}
    </>
  );
  if (href) {
    if (download || external || !href.startsWith('/')) {
      return (
        <a href={href} className={cls} download={download || undefined} target={external ? '_blank' : undefined} rel={external ? 'noopener noreferrer' : undefined} onClick={onClick} aria-label={ariaLabel}>
          {inner}
        </a>
      );
    }
    return <Link href={href} className={cls} onClick={onClick} aria-label={ariaLabel}>{inner}</Link>;
  }
  return <button type={type} className={cls} onClick={onClick} aria-busy={busy || undefined} aria-label={ariaLabel}>{inner}</button>;
}

import Link from 'next/link';
import type { MouseEventHandler } from 'react';

type Variant = 'primary' | 'light' | 'ghost' | 'dark';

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

export function Btn({ children, href, variant = 'primary', icon = '→', className = '', download, external, type = 'button', onClick, busy, ariaLabel }: Props) {
  const cls = `btn btn-${variant === 'dark' ? 'ink' : variant} ${className}`.trim();
  const inner = (
    <>
      <span className="btn-m">
        <span className="btn-r">
          <span>{children}</span>
          <span aria-hidden="true">{children}</span>
        </span>
      </span>
      <span className="btn-chip" aria-hidden="true">
        <span className="btn-m">
          <span className="btn-r">
            <span>{icon}</span>
            <span>{icon}</span>
          </span>
        </span>
      </span>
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

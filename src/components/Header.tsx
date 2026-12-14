'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { nav, site } from '@/content/site';
import { Logo } from './Logo';
import { Btn } from './Btn';

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className={`site-header${open ? ' is-open' : ''}`}>
      <div className="container hdr">
        <Logo />
        <nav aria-label="Main" className="hdr-links">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} className="nl" aria-current={pathname.startsWith(item.href) ? 'page' : undefined}>{item.label}</Link>
          ))}
        </nav>
        <div className="hdr-right">
          <a href={site.catalogueHref} className="nl hdr-cat" download>Catalogue (PDF)</a>
          <Btn href="/contact" className="hdr-cta">Request a quote</Btn>
          <button type="button" className="hdr-menu" aria-expanded={open} aria-controls="menu-ov" onClick={() => setOpen((o) => !o)}>
            <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
            <i aria-hidden="true" />
          </button>
        </div>
      </div>
      <div id="menu-ov" className="menu-ov" hidden={!open}>
        <nav aria-label="Mobile" className="container">
          <ul>
            {[{ href: '/', label: 'Home' }, ...nav].map((item) => (
              <li key={item.href}>
                <Link href={item.href} aria-current={pathname === item.href ? 'page' : undefined}>{item.label}</Link>
              </li>
            ))}
            <li><a href={site.catalogueHref} download>Catalogue (PDF)</a></li>
          </ul>
          <Btn href="/contact">Request a quote</Btn>
        </nav>
      </div>
    </header>
  );
}

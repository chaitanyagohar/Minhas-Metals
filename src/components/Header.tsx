'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState, type CSSProperties } from 'react';
import { nav, site } from '@/content/site';
import { Logo } from './Logo';
import { Btn } from './Btn';

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      setHidden(y > last && y > 240);
      last = y;
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open]);

  const cls = ['site-header', scrolled && 'is-scrolled', hidden && !open && 'is-hidden', open && 'is-open'].filter(Boolean).join(' ');

  return (
    <header className={cls}>
      <div className="container hdr">
        <Logo />
        <nav aria-label="Main" className="hdr-links">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} className="nl" aria-current={pathname.startsWith(item.href) ? 'page' : undefined}>
              <span className="nl-mask"><span className="nl-roll" data-text={item.label}>{item.label}</span></span>
            </Link>
          ))}
        </nav>
        <div className="hdr-right">
          <Btn href="/contact" className="hdr-cta mag">Request a quotation</Btn>
          <button type="button" className="hdr-menu" aria-expanded={open} aria-controls="menu-ov" onClick={() => setOpen((o) => !o)}>
            <span>{open ? 'Close' : 'Menu'}</span>
            <i aria-hidden="true" />
          </button>
        </div>
      </div>
      <div id="menu-ov" className="menu-ov" aria-hidden={!open}>
        <nav aria-label="Mobile">
          <ul>
            {[{ href: '/', label: 'Home' }, ...nav].map((item, i) => (
              <li key={item.href}>
                <Link href={item.href} style={{ '--i': i } as CSSProperties} tabIndex={open ? 0 : -1} aria-current={pathname === item.href ? 'page' : undefined}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="menu-ov-foot">
          <a href={site.phone.href} tabIndex={open ? 0 : -1}>{site.phone.display}</a>
          <a href={`mailto:${site.email}`} tabIndex={open ? 0 : -1}>{site.email}</a>
          <span>Dera Bassi, Punjab</span>
        </div>
      </div>
    </header>
  );
}

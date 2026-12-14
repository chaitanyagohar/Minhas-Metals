import Link from 'next/link';

export function Logo() {
  return (
    <Link href="/" className="logo" aria-label="Minhas Metals home">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/brand/logo.svg" alt="" className="logo-mark" width={46} height={31} />
      <span className="logo-word">Minhas <span>Metals</span></span>
    </Link>
  );
}

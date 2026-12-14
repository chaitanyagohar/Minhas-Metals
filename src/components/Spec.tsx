import type { ReactNode } from 'react';

// Small orange label above a section heading.
export function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="eyebrow">{children}</p>;
}

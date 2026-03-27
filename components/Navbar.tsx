'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const items = [
  ['Home', '/'],
  ['Generator', '/generator'],
  ['AI Chat', '/chat'],
  ['Templates', '/templates'],
  ['Pricing', '/pricing'],
  ['Contact', '/contact']
] as const;

export default function Navbar() {
  const path = usePathname();
  return (
    <header style={{ position: 'sticky', top: 0, zIndex: 40, borderBottom: '1px solid #e4ebff' }} className="glass">
      <nav className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '.9rem 0' }}>
        <Link href="/" style={{ fontWeight: 800, color: '#0b1f56' }}>⚖️ LexAssist AI</Link>
        <div style={{ display: 'flex', alignItems: 'center', gap: '.9rem', flexWrap: 'wrap', justifyContent: 'flex-end' }}>
          {items.map(([label, href]) => (
            <Link key={href} href={href} style={{ fontWeight: path === href ? 700 : 500, color: path === href ? '#1a4ed8' : '#1f335f' }}>{label}</Link>
          ))}
          <Link href="/signup" className="btn btn-primary">Get Started</Link>
        </div>
      </nav>
    </header>
  );
}

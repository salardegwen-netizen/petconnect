'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navbar() {
  const pathname = usePathname();

  return (
    <nav className="navbar">
      <div className="container">
        <Link href="/" className="logo" style={{ color: 'var(--teal-700)' }}>
          PetConnect
        </Link>
        <div className="nav-links">
          <Link href="/impact" className={`nav-link ${pathname === '/impact' ? 'active' : ''}`}>Impact</Link>
          <Link href="/wall-of-love" className={`nav-link ${pathname === '/wall-of-love' || pathname === '/stories' ? 'active' : ''}`}>Stories</Link>
          <Link href="/login" className={`nav-link ${pathname === '/login' ? 'active' : ''}`}>Login</Link>
        </div>
        <Link href="/donation" className="btn" style={{ backgroundColor: 'var(--teal-700)', color: 'white', borderRadius: '9999px', padding: '0.5rem 1.5rem', fontWeight: 600 }}>
          Give Now
        </Link>
      </div>
    </nav>
  );
}

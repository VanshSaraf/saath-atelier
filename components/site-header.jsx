import Link from 'next/link';
import {navigation} from '../data/site';

export default function SiteHeader() {
  return (
    <header className="site-header">
      <div className="site-header-inner">
        <Link href="/" className="brand-block">
          <img
            src="/images/ghudchadi.png"
            alt="Saath Atelier"
            className="brand-logo"
          />
          <div>
            <p className="brand-name">Saath Atelier</p>
            <p className="brand-tag">Premium matchmaking and wedding planning</p>
          </div>
        </Link>

        <nav className="nav-links" aria-label="Primary navigation">
          {navigation.map(item => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>

        <Link href="/contact" className="header-cta">
          Book consultation
        </Link>
      </div>
    </header>
  );
}

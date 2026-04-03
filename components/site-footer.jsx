import Link from 'next/link';
import {navigation} from '../data/site';

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <div>
          <p className="footer-brand">Saath Atelier</p>
          <p className="footer-copy">
            Premium matchmaking and wedding planning for modern families who
            want warmth, taste, and thoughtful execution.
          </p>
        </div>

        <div className="footer-links">
          {navigation.map(item => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </div>

        <div>
          <p className="footer-title">Contact</p>
          <p className="footer-copy">hello@saathatelier.com</p>
          <p className="footer-copy">+91 98765 43210</p>
        </div>
      </div>
    </footer>
  );
}

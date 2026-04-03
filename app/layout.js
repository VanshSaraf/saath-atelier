import './globals.css';
import SiteFooter from '../components/site-footer';
import SiteHeader from '../components/site-header';

export const metadata = {
  title: 'Saath Atelier | Premium Matchmaking & Wedding Planning',
  description:
    'A premium wedding and matchmaking website for discovering meaningful matches, refined planning, and curated celebration services.',
};

export default function RootLayout({children}) {
  return (
    <html lang="en">
      <body>
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}

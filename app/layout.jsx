import '@fontsource-variable/urbanist';
import '@fontsource-variable/plus-jakarta-sans';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import './globals.css';

export const metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  title: { default: 'LIGHTRISE | Helping Every Child Rise', template: '%s | LIGHTRISE' },
  description: 'LIGHTRISE helps vulnerable and underserved children rise through education, care, mentorship and empowerment.',
  openGraph: { type: 'website', siteName: 'LIGHTRISE' },
  twitter: { card: 'summary_large_image' }
};

export const viewport = { themeColor: '#153D32' };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="font-sans text-base leading-relaxed">
        <Nav />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
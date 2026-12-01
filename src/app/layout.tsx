import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import Link from 'next/link';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: {
    default: 'Snippets - your code library',
    template: '%s - Snippets',
  },
  description: 'A tidy little home for the code you want to keep.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className} suppressHydrationWarning>
        <div className="site-shell">
          <header className="site-header">
            <Link className="brand" href="/" aria-label="Snippets home">
              <span className="brand-mark">&lt;/&gt;</span>
              <span>snippets</span>
            </Link>
            <span className="header-note">A home for useful code</span>
          </header>
          <main className="main-content">{children}</main>
        </div>
      </body>
    </html>
  );
}

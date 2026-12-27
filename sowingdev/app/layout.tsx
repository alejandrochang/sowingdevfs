import type { Metadata } from 'next';
import { Figtree, Literata } from 'next/font/google';
import './globals.css';
import Layout from './components/Layout';
import { AuthProvider } from './Providers';

const sans = Figtree({ subsets: ['latin'], variable: '--font-sans' });
const serif = Literata({
  subsets: ['latin'],
  axes: ['opsz'],
  variable: '--font-serif',
});

export const metadata: Metadata = {
  title: 'SowingDev',
  description: 'Building the next generation of engineers',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable}`}>
      <body>
        <AuthProvider>
          <Layout>{children}</Layout>
        </AuthProvider>
      </body>
    </html>
  );
}

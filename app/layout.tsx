import type { Metadata } from 'next';
import { SpeedInsights } from '@vercel/speed-insights/next';
import './globals.css';

export const metadata: Metadata = {
  title: 'NgolaConnecter | Comunidade, cultura e oportunidades',
  description:
    'Uma plataforma para aproximar pessoas, talentos, projectos e oportunidades em Angola e na diáspora.',
  metadataBase: new URL('https://ngolaconnecter.com'),
  openGraph: {
    title: 'NgolaConnecter',
    description: 'A comunidade angolana conecta-se aqui.',
    type: 'website',
    locale: 'pt_AO'
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-AO">
      <body className="antialiased">
        {children}
        <SpeedInsights />
      </body>
    </html>
  );
}

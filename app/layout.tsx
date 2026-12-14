import type { Metadata, Viewport } from 'next';
import { SpeedInsights } from '@vercel/speed-insights/next';
import { PwaServiceWorker } from '@/components/pwa-service-worker';
import './globals.css';

export const metadata: Metadata = {
  title: 'NgolaConnecter | Comunidade, cultura e oportunidades',
  description:
    'Uma plataforma para aproximar pessoas, talentos, projectos e oportunidades em Angola e na diáspora.',
  metadataBase: new URL('https://ngolaconnecter.com'),
  manifest: '/manifest.json',
  appleWebApp: {
    capable: true,
    title: 'NgolaConnecter',
    statusBarStyle: 'default'
  },
  openGraph: {
    title: 'NgolaConnecter',
    description: 'A comunidade angolana conecta-se aqui.',
    type: 'website',
    locale: 'pt_AO'
  }
};

export const viewport: Viewport = {
  themeColor: '#123c35'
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
        <PwaServiceWorker />
        <SpeedInsights />
      </body>
    </html>
  );
}

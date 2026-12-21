import './globals.css';

export const viewport = {
  themeColor: '#1A1A1A',
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

export const metadata = {
  title: 'Aaryan Srivastava — Gen AI, Data & Cloud',
  description: "Aaryan Srivastava — Gen AI, Data & Cloud. Building intelligence, one system at a time.",
  openGraph: {
    title: 'Aaryan Srivastava — Gen AI, Data & Cloud',
    description: 'Data Science at MUJ, GenAI Engineer. Mentara, Invu.ai, EnerSight, Deepija Telecom.',
    type: 'website',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark-mode" suppressHydrationWarning>
      <head>
        <link rel="preload" as="image" href="/portfolio/layers/sky.webp" type="image/webp" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,200..800&family=Gaegu:wght@400;700&family=Geist:wght@400;500;600;700&family=Anton&family=Mrs+Saint+Delafield&display=swap"
        />
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}

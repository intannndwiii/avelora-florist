import './globals.css';

export const metadata = {
  title: 'AVELORA Florist & Gift Studio — Open Order Custom Bouquet',
  description: 'Open Order Custom Bouquet & Gift Studio',
  manifest: '/manifest.json',
  icons: {
    icon: '/icons/avelora-icon.svg',
    apple: '/icons/avelora-icon.svg',
  },
};

export const viewport = {
  themeColor: '#1E3A8A',
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-avelora-cream text-avelora-charcoal antialiased">
        {children}
      </body>
    </html>
  );
}

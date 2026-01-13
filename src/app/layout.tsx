import type { Metadata } from 'next';
import Script from 'next/script';
import './globals.css';

export const metadata: Metadata = {
  title: 'Dreamshare - Share Your Holiday Dream',
  description: 'Find your perfect holiday partner and discover amazing activities. Share your dreams and create unforgettable experiences together with like-minded travelers.',
  keywords: ['holiday', 'travel', 'partner', 'activities', 'dreams', 'vacation', 'movies', 'entertainment'],
  authors: [{ name: 'Dreamshare Team' }],
  openGraph: {
    title: 'Dreamshare - Share Your Holiday Dream',
    description: 'Find your perfect holiday partner and discover amazing activities',
    type: 'website',
    siteName: 'Dreamshare',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Dreamshare - Share Your Holiday Dream',
    description: 'Find your perfect holiday partner',
  },
  robots: {
    index: true,
    follow: true,
  },
  verification: {
    google: 'your-google-verification-code',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const gtmId = process.env.NEXT_PUBLIC_GTM_ID || '';
  
  return (
    <html lang="en">
      <head>
        {/* Google Tag Manager */}
        {gtmId && (
          <Script id="gtm-script" strategy="afterInteractive">
            {`
              (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
              new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
              j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
              'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
              })(window,document,'script','dataLayer','${gtmId}');
            `}
          </Script>
        )}
        
        {/* Schema.org structured data */}
        <Script id="schema-org" type="application/ld+json">
          {JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebSite',
            name: 'Dreamshare',
            description: 'Find your perfect holiday partner and discover amazing activities',
            url: typeof window !== 'undefined' ? window.location.origin : 'https://dreamshare.com',
            potentialAction: {
              '@type': 'SearchAction',
              target: {
                '@type': 'EntryPoint',
                urlTemplate: 'https://dreamshare.com/search?q={search_term_string}',
              },
              'query-input': 'required name=search_term_string',
            },
          })}
        </Script>
      </head>
      <body>
        {/* GTM noscript fallback */}
        {gtmId && (
          <noscript>
            <iframe
              src={`https://www.googletagmanager.com/ns.html?id=${gtmId}`}
              height="0"
              width="0"
              style={{ display: 'none', visibility: 'hidden' }}
            />
          </noscript>
        )}
        
        {/* Skip to main content for accessibility */}
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        
        {children}
      </body>
    </html>
  );
}

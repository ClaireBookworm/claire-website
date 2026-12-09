import { Html, Head, Main, NextScript } from 'next/document';

// google fonts load as <link>s with a preconnect, in parallel with the app's css
// (they used to be an @import inside globals.css, which waits for that css first)
const FONTS = 'https://fonts.googleapis.com/css2?family=Pixelify+Sans:wght@400;500;600;700&family=Silkscreen:wght@400;700&family=VT323&family=Space+Grotesk:wght@400;500;600;700&display=swap';

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href={FONTS} />
      </Head>
      <body>
        {/* the webring's health check reads the raw html for its embed url, and the os renders
            client-side, so this server-rendered copy is what keeps claire listed on the ring
            (and gives no-js visitors the ring too) */}
        <noscript><iframe src="https://overengineering.kognise.dev/embed/claire" title="overengineeRING webring" width="320" height="80" style={{ border: 0 }} /></noscript>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}

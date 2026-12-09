import { Analytics } from '@vercel/analytics/react';
import Head from 'next/head';
import { useRouter } from 'next/router';
import 'katex/dist/katex.min.css';
import '../styles/globals.css'
import { ThemeProvider } from 'next-themes'
import { SkinProvider } from '../components/claireos/SkinContext'
import ClaireOS from '../components/claireos/calm/ClaireOS'

// Pages marked `claireOS` (/, /writing, /posts/*, /notes, /notes/*, /gallery)
// only provide data + <Head>; the OS shell below stays mounted between them.
function MyApp({ Component, pageProps }) {
  const router = useRouter()
  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
      <SkinProvider>
        <Component {...pageProps} />
        {Component.claireOS ? <Head><meta name="theme-color" content="#0b1530" key="theme-color" /></Head> : null}
        {Component.claireOS ? <ClaireOS os={pageProps.os} route={pageProps.route} path={router.asPath} /> : null}
        <Analytics />
      </SkinProvider>
    </ThemeProvider>
  )
}

export default MyApp

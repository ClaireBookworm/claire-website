import Head from 'next/head';
import { osBase } from '../lib/osProps';

// ClaireOS lives in _app (components/claireos/calm/ClaireOS). This page only
// supplies data and the <head>; the lock screen opens into the desktop.
export async function getStaticProps() {
  return { props: { os: osBase(), route: { app: null } } };
}

export default function Home() {
  return (
    <Head>
      <title>claire&apos;s corner</title>
      <meta name="description" content="claire wang — building next-gen brain-computer interfaces, emulating worms, and thinking about ai safety. a small operating system of a website." />
      <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
      <meta name="theme-color" content="#0b1530" key="theme-color" />
    </Head>
  );
}
Home.claireOS = true;

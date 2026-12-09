import Head from 'next/head';
import { osBase } from '../lib/osProps';

// Opens the cold-brew-blog window (the list of posts) inside ClaireOS.
export async function getStaticProps() {
  return { props: { os: osBase(), route: { app: 'writing' } } };
}

export default function Writing() {
  return (
    <Head>
      <title>cold brew blog</title>
      <meta property="og:title" content="cold brew blog" />
      <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
    </Head>
  );
}
Writing.claireOS = true;

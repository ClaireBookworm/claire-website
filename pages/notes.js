import Head from 'next/head';
import { osBase } from '../lib/osProps';

// Opens the notes/ window (the list of notes) inside ClaireOS.
export async function getStaticProps() {
  return { props: { os: osBase(), route: { app: 'notes' } } };
}

export default function Notes() {
  return (
    <Head>
      <title>notes &amp; thinks</title>
      <meta property="og:title" content="notes & thinks | claire" />
      <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
    </Head>
  );
}
Notes.claireOS = true;

import Head from 'next/head';
import { osBase, noteDoc } from '../lib/osProps';

// Opens the notes/ window (newest note) inside ClaireOS.
export async function getStaticProps() {
  const os = osBase();
  const doc = await noteDoc(os.notes[0].id);
  return { props: { os, route: { app: 'notes', doc } } };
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

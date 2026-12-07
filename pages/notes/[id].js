import Head from 'next/head';
import { getAllPostIds } from '../../notes-lib/posts';
import { osBase, noteDoc } from '../../lib/osProps';

// One note, shown in the notes/ window inside ClaireOS.
export async function getStaticProps({ params }) {
  const os = osBase();
  const doc = await noteDoc(params.id);
  return { props: { os, route: { app: 'notes', single: true, doc } } };
}

export async function getStaticPaths() {
  return { paths: getAllPostIds(), fallback: false };
}

export default function Note({ route }) {
  const title = route && route.doc ? route.doc.title : 'notes';
  return (
    <Head>
      <title>{title}</title>
      <meta property="og:title" content={title} />
      <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
    </Head>
  );
}
Note.claireOS = true;

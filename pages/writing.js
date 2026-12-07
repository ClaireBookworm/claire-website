import Head from 'next/head';
import { osBase, postDoc } from '../lib/osProps';

// Opens the cold-brew-blog window (newest post) inside ClaireOS.
export async function getStaticProps() {
  const os = osBase();
  const doc = await postDoc(os.posts[0].id, os.posts);
  return { props: { os, route: { app: 'writing', doc } } };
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

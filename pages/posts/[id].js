import Head from 'next/head';
import { getAllPostIds } from '../../lib/posts';
import { osBase, postDoc } from '../../lib/osProps';

// One post, shown in the cold-brew-blog window inside ClaireOS.
export async function getStaticProps({ params }) {
  const os = osBase();
  const doc = await postDoc(params.id, os.posts);
  return { props: { os, route: { app: 'writing', single: true, doc } } };
}

export async function getStaticPaths() {
  return { paths: getAllPostIds(), fallback: false };
}

export default function Post({ route }) {
  const title = route && route.doc ? route.doc.title : 'cold brew blog';
  return (
    <Head>
      <title>{title}</title>
      <meta property="og:title" content={title} />
      <meta property="og:type" content="article" />
      <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
    </Head>
  );
}
Post.claireOS = true;

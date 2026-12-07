import Head from 'next/head';
import { osBase } from '../lib/osProps';

// Opens the projects/ window inside ClaireOS. Project data: lib/projects.js.
export async function getStaticProps() {
  return { props: { os: osBase(), route: { app: 'projects' } } };
}

export default function Gallery() {
  return (
    <Head>
      <title>projects, claire wang</title>
      <meta property="og:title" content="projects & portfolio" />
      <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
    </Head>
  );
}
Gallery.claireOS = true;

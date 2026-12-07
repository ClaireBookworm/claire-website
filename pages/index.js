import { useEffect, useState } from 'react';
import Head from 'next/head';
import { getSortedPostsData as getPosts } from '../lib/posts';
import { getSortedPostsData as getNotes } from '../notes-lib/posts';
import Desktop from '../components/claireos/calm/Desktop';
import PhoneOS from '../components/claireos/calm/PhoneOS';

// ClaireOS, calm edition: a lock screen that previews claire, then one window
// and a labeled dock (desktop) or a home screen of apps (phone).
// Loud mode still exists — it's the "party" switch in the menu bar.

export async function getStaticProps() {
  const posts = getPosts().map((p) => ({ id: p.id, title: p.title || p.id, date: p.date || '' }));
  const notes = getNotes().map((n) => ({ id: n.id, title: n.title || n.id, date: n.date || '' }));
  return { props: { posts, notes } };
}

const PARTY_KEY = 'claireos-party';

export default function Home({ posts, notes }) {
  const [mode, setMode] = useState(null); // 'desktop' | 'phone', decided on the client
  const [party, setPartyState] = useState(false);

  useEffect(() => {
    const pick = () => setMode(window.innerWidth < 760 ? 'phone' : 'desktop');
    pick();
    try { setPartyState(window.localStorage.getItem(PARTY_KEY) === '1'); } catch (e) { /* ignore */ }
    window.addEventListener('resize', pick);
    return () => window.removeEventListener('resize', pick);
  }, []);

  const setParty = (on) => {
    setPartyState(on);
    try { window.localStorage.setItem(PARTY_KEY, on ? '1' : '0'); } catch (e) { /* ignore */ }
  };

  return (
    <>
      <Head>
        <title>claire&apos;s corner</title>
        <meta name="description" content="claire wang — neuro + cs, building brain-computer interfaces. a small operating system of a website." />
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
        <meta name="theme-color" content="#160829" />
      </Head>
      {mode === 'phone' ? <PhoneOS posts={posts} notes={notes} party={party} setParty={setParty} /> : null}
      {mode === 'desktop' ? <Desktop posts={posts} notes={notes} party={party} setParty={setParty} /> : null}
      {mode === null ? <div style={{ position: 'fixed', inset: 0, background: 'linear-gradient(180deg,#160829 0%,#2b1150 46%,#6e2a7c 66%,#e8678f 84%,#ffb36b 100%)' }} /> : null}
    </>
  );
}

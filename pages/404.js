import Head from 'next/head';

// anything that doesn't exist: a small screen in the os's colors with a way back
export default function NotFound() {
  return (
    <main style={{ minHeight: '100vh', margin: 0, background: '#0b1530', color: '#dfe6ff', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 14, fontFamily: "'Space Grotesk', system-ui, sans-serif", textAlign: 'center', padding: 24 }}>
      <Head><title>not found · claire os</title></Head>
      <div style={{ fontFamily: "'Pixelify Sans', sans-serif", fontWeight: 700, fontSize: 64, color: '#e6ecff', textShadow: '5px 5px 0 #ffb38a', lineHeight: 1 }}>404</div>
      <div style={{ fontSize: 17 }}>this file isn’t on the disk.</div>
      <a href="/" style={{ color: '#ffb38a', fontSize: 16 }}>← back to claire os</a>
    </main>
  );
}

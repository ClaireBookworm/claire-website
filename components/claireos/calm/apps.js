import { useState } from 'react';
import { Ico } from './glyphs';
import dynamic from 'next/dynamic';

import { PixelIcon, NIGHT } from './pixelIcons';

const RadioApp = dynamic(() => import('./RadioApp'), { ssr: false });
const ShelfPreview = dynamic(() => import('./ShelfPreview'), { ssr: false });

// Everything the OS can open, in one place. The desktop renders these inside
// a window (WindowBody); the phone renders them as iOS-style pages (PhoneBody).

export const APPS = [
  { id: 'about', label: 'about', title: 'about_me.txt', color: '#5fd3e6', d: 'M5 5h14v14H5z M9 10h.01 M15 10h.01 M9 15h6' },
  { id: 'projects', label: 'projects', title: 'projects/', color: '#6fe0b0', d: 'M3 7h6l2 2h10v10H3z' },
  { id: 'writing', label: 'writing', title: 'cold-brew-blog', color: '#ffb36b', d: 'M4 20l4-1 11-11-3-3L5 16z' },
  { id: 'radio', label: 'radio', title: 'radio', color: '#ff6ec7', d: 'M4 9h16v11H4z M8 9l8-5 M14 13h3 M14 16h3', dock: false },
  { id: 'recs', label: 'recs', title: 'recs', color: '#ffd84d', d: 'M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6-5.3-3-5.3 3 1.2-6L3.4 9.3l6-.7z' },
  { id: 'notes', label: 'notes', title: 'notes/', color: '#b9a6ff', d: 'M6 3h12v18H6z M9 8h6 M9 12h6 M9 16h3' },
  { id: 'terminal', label: 'terminal', title: 'terminal — claire@os', color: '#2a2440', fg: '#9cf0c8', d: 'M4 6l6 6-6 6 M12 18h8', dock: false }, // a desktop icon now
  { id: 'contact', label: 'contact', title: 'say hi', color: '#fdfbff', d: 'M3 6h18v12H3z M3 6l9 7 9-7', dock: false }, // folded into about
  // lives on the desktop as a folder, not in the dock
  { id: 'photos', label: 'photos', title: 'photos/', color: '#ffb3c7', dock: false },
];
export const DOCK_APPS = APPS.filter((a) => a.dock !== false);
export const appById = (id) => APPS.find((a) => a.id === id);

export const LINKS = [
  { label: 'twitter', href: 'https://twitter.com/clairebookworm' },
  { label: 'github', href: 'https://github.com/clairebookworm' },
  { label: 'substack', href: 'https://clairebookworm.substack.com' },
  { label: 'spotify', href: 'https://open.spotify.com/user/rsjahryaqu08yocko5k5cfd9s' },
  { label: 'goodreads', href: 'https://www.goodreads.com/clairebookworm' },
  { label: 'instagram', href: 'https://instagram.com/clairebookworm' },
  { label: 'linkedin', href: 'https://www.linkedin.com/in/claire-bookworm/' },
  { label: 'youtube', href: 'https://www.youtube.com/channel/UCxu_RGPnVSEke61ebevOJPA' },
  { label: 'musicboard', href: 'https://musicboard.app/clairebookworm' },
];
export const EMAIL = 'claire [at] angelhacks [dot] org';
export { ON_REPEAT } from '../../../lib/onRepeat';
export const RADIO = { name: 'Death Car for QT', when: 'Tue 12–1AM EST · 88.1 FM WMBR' };
export const ABOUT_INTRO = 'hey! i\'m claire; thanks for stopping by ☺ — i\'m fascinated by neuroscience and computer science (& a little progress-policy work), and on leave from MIT for the thiel fellowship to build brain-computer interfaces.';
export const READING = { title: 'diaspora', author: 'greg egan' };
export const NOW_LINE = 'building next-gen brain-computer interfaces, emulating worms, and thinking about ai safety';
const WORK = [
  { what: 'tweaking ultrasound waves', where: 'bridge neurotech', href: 'https://bridgeneurotech.com' },
  { what: 'doing everything waves', where: 'axo neurotech', href: 'https://axoneurotech.com' },
  { what: 'whole-brain emulation of C. elegans', where: 'Boyden Lab', href: 'https://synthneuro.org/' },
  { what: 'the mouse-brain connectome', where: 'e11.bio', href: 'https://e11.bio' },
];
const PROJECTS = [
  { name: 'whole-brain emulation', tag: 'neuro', c: '#c9f7e4' },
  { name: 'SineRider', tag: 'game', c: '#a7c4ff' },
  { name: 'Blonk — physical DAW', tag: 'htmaa', c: '#ffe2a7' },
  { name: 'AngelHacks', tag: 'hacks', c: '#ffc2d6' },
];

// Pixel-art icon on its own gradient tile. `size` is the tile size.
// every app sits on the same navy tile; the sprite carries the color
export const TILE_SHADOW = 'inset 0 0 0 1px rgba(143,166,227,.2), inset 0 1px 0 rgba(255,255,255,.08), 0 4px 12px rgba(0,0,0,.3)';
export function AppIcon({ app, size = 50, radius = '26%', style }) {
  return (
    <span style={{ width: size, height: size, borderRadius: radius, background: NIGHT.tile, display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none', boxShadow: TILE_SHADOW, ...style }}>
      <PixelIcon id={app.id} size={Math.round(size * 0.72)} />
    </span>
  );
}

export function Avatar({ size = 56, radius = 12 }) {
  return <img src="/clairebookworm.jpg" alt="" width={size} height={size} style={{ width: size, height: size, flex: 'none', borderRadius: radius, objectFit: 'cover', display: 'block', boxShadow: 'inset 0 0 0 2px rgba(29,20,48,.12), 0 2px 8px rgba(29,20,48,.15)' }} />;
}

const link = { color: '#2f5bff' };
const chip = { fontSize: 13, color: '#2f5bff', textDecoration: 'none', border: '1px solid rgba(47,91,255,.25)', background: 'rgba(47,91,255,.06)', padding: '6px 12px', borderRadius: 999 };
const rowLink = { display: 'flex', alignItems: 'baseline', gap: 14, padding: '11px 0', borderBottom: '1px solid rgba(29,20,48,.08)', textDecoration: 'none', color: '#1d1430' };
const footLink = { display: 'inline-block', marginTop: 14, fontSize: 14, ...link };

// ---------------- terminal: commands as buttons, typing still works ----------------
const MAN = {
  whoami: 'whoami: who runs this os.',
  ls: 'ls: list the apps on this computer.',
  open: 'open <app>: opens any app by name. try `open letterboxd` or `open radio`.',
  cat: 'cat latest-post: the newest thing i wrote.',
  cowsay: 'cowsay <words>: a cow says your words.',
  mail: 'mail claire: my email.',
  sudo: 'sudo: you are not in the sudoers file.',
  clear: 'clear: clears the screen.',
  fortune: 'fortune: a small piece of advice.',
  neofetch: 'neofetch: system info, with a worm.',
  claire: 'CLAIRE(1)\n  claire wang — neuro + cs @ MIT (on leave), thiel fellow, sf.\n  builds brain-computer interfaces, emulates worms, runs a radio show.\n  SEE ALSO: open about, open writing',
};
const FORTUNES = ['DFTBA!', 'go to the concert. you will not regret the concert.', 'write the bad first draft.', 'long drives fix most things.', 'the worm is always watching.', 'ask the dumb question.', 'dance with gusto.'];
function cow(words) {
  const t = words || 'moo';
  const bar = '-'.repeat(t.length + 2);
  return ` ${'_'.repeat(t.length + 2)}\n< ${t} >\n ${bar}\n        \\   ^__^\n         \\  (oo)\\_______\n            (__)\\       )\\/\\\n                ||----w |\n                ||     ||`;
}

export function Terminal({ actions, posts, compact }) {
  const [lines, setLines] = useState([{ t: 'sys', v: "claire os — tap a command, or type one. try 'help'." }]);
  const [cmd, setCmd] = useState('');
  const [hist, setHist] = useState([]);
  const out = (arr) => setLines((l) => [...l, ...arr].slice(-40));
  const run = (raw) => {
    const line = (raw || '').trim();
    if (!line) return;
    setHist((h) => [...h, line].slice(-50));
    const [c, ...rest] = line.split(/\s+/);
    const argRaw = rest.join(' ');
    const arg = argRaw.toLowerCase();
    const say = [{ t: 'in', v: `claire@os ~ % ${line}` }];
    const o = (v) => say.push({ t: 'out', v });
    const e = (v) => say.push({ t: 'err', v });
    switch (c.toLowerCase()) {
      case 'whoami': o("hi ^-^. I'm claire! i'm making next-gen brain-computer interfaces that help us understand and work with the brain better! i also enjoy concerts, long drives, fancy jeans, and dancing with gusto."); break;
      case 'ls': o((actions.names || []).join('  ')); break;
      case 'pwd': o('/Users/claire'); break;
      case 'cd': o(arg ? `you're already where you need to be.` : '~'); break;
      case 'cat':
        if (arg.startsWith('latest')) o(posts && posts[0] ? `newest post: “${posts[0].title}”` : 'no posts yet');
        else e(`cat: ${arg || '(nothing)'}: try 'cat latest-post'`);
        break;
      case 'open': {
        const id = actions.resolve ? actions.resolve(arg) : (appById(arg) ? arg : null);
        if (!arg) e('open what? try `open radio`');
        else if (!id) e(`can't find an app called '${argRaw}'. try 'ls'.`);
        else if (!actions.canOpen || actions.canOpen(id)) { o(`opening ${argRaw}…`); setTimeout(() => actions.open(id), 250); }
        else e(`${argRaw} only lives on the desktop version.`);
        break;
      }
      case 'mail': case 'contact': case 'email': o(EMAIL); break;
      case 'cowsay': o(cow(argRaw)); break;
      case 'cow': o(cow('moo')); break;
      case 'man':
        if (!arg) e('what manual page do you want? try `man claire`');
        else o(MAN[arg] || `no manual entry for ${argRaw}`);
        break;
      case 'sudo': e(`claire is not in the sudoers file. this incident will be reported.`); break;
      case 'rm': o(arg.includes('-rf') ? 'nice try. everything is still here ☺' : 'rm: i don’t delete things. check the trash.'); break;
      case 'exit': case 'logout': case 'quit': o('there is no escape. (ok fine: close the window.)'); break;
      case 'vim': case 'vi': case 'emacs': case 'nano': o(`you are now stuck in ${c.toLowerCase()} forever. (jk. :q)`); break;
      case ':q': case ':wq': o('see? you got out.'); break;
      case 'fortune': o(FORTUNES[Math.floor(Math.random() * FORTUNES.length)]); break;
      case 'date': o(new Date().toString()); break;
      case 'echo': o(argRaw); break;
      case 'history': o(hist.length ? hist.map((h, i) => `${i + 1}  ${h}`).join('\n') : '(empty)'); break;
      case 'uname': o('ClaireOS 2.0 "neurons" brain_x86 (one human brain, ~86 billion neurons)'); break;
      case 'neofetch': o('    ~~@      claire@os\n   ~~~       os: claire os 2.0 neurons\n  ~~         shell: zsh-ish\n             reading: diaspora, greg egan\n             mood: DFTBA'); break;
      case 'ping': o(`PING ${argRaw || 'claire'}: 64 bytes, time=0.1ms. they're here.`); break;
      case 'hi': case 'hello': case 'hey': o('hi!! ^-^'); break;
      case 'coffee': o('☕ brewing… cold brew takes 12 hours. try `open writing` meanwhile.'); break;
      case 'bleachers': o('♫ BLEACHERS FOREVER ♫'); break;
      case 'worm': o('~~~~@  hello'); break;
      case 'clear': setLines([]); return;
      case 'help': o('whoami · ls · open <app> · cat latest-post · mail claire · cowsay <words> · man <cmd> · fortune · neofetch · clear'); break;
      default: e(`command not found: ${c}`);
    }
    out(say);
  };
  const col = { in: '#9fd9ff', out: '#9cf0c8', sys: '#6a8f80', err: '#ff8a8a' };
  const btns = ['whoami', 'ls', 'open radio', 'cat latest-post', 'cowsay hi', 'mail claire'];
  return (
    <div style={{ background: '#110d1c', color: '#9cf0c8', fontFamily: "'VT323', monospace", fontSize: 18, padding: compact ? 14 : 16, borderRadius: compact ? 14 : 0, minHeight: compact ? 300 : 0, height: compact ? 'auto' : '100%', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', gap: 10 }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
        {btns.map((b) => (
          <button key={b} type="button" onClick={() => run(b)} style={{ background: 'transparent', color: '#9cf0c8', border: '1px solid rgba(156,240,200,.5)', borderRadius: 8, padding: '4px 10px', fontFamily: 'inherit', fontSize: 17, cursor: 'pointer', minHeight: 32 }}>{b}</button>
        ))}
      </div>
      <div style={{ flex: 1, minHeight: compact ? 150 : 0, overflowY: 'auto', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', userSelect: 'text' }}>
        {lines.slice(-24).map((l, i) => <div key={i} style={{ color: col[l.t], lineHeight: 1.25, whiteSpace: 'pre-wrap' }}>{l.v}</div>)}
      </div>
      <form onSubmit={(e) => { e.preventDefault(); const v = cmd; setCmd(''); run(v); }} style={{ display: 'flex', gap: 8, alignItems: 'center', borderTop: '1px solid #262038', paddingTop: 8 }}>
        <span style={{ color: '#ff6ec7' }}>claire@os ~ %</span>
        <input value={cmd} onChange={(e) => setCmd(e.target.value)} aria-label="terminal command" spellCheck="false" autoComplete="off" style={{ flex: 1, minWidth: 0, background: 'transparent', border: 0, outline: 'none', color: '#eafff7', fontFamily: 'inherit', fontSize: 19 }} />
      </form>
    </div>
  );
}

// ---------------- desktop window bodies ----------------
// an inline link inside running text that opens another app
const InLink = ({ onClick, children }) => (
  <button type="button" onClick={onClick} style={{ border: 0, background: 'none', padding: 0, font: 'inherit', color: 'inherit', cursor: 'pointer', textDecoration: 'underline', textDecorationColor: 'rgba(47,91,255,.45)', textUnderlineOffset: 3 }}>{children}</button>
);
// the address stays written out as "[at]"/"[dot]" on the page; this copies the real one
function CopyEmail() {
  const [done, setDone] = useState(false);
  const copy = () => {
    const real = EMAIL.replace(' [at] ', '@').replace(' [dot] ', '.');
    try { navigator.clipboard.writeText(real); } catch (e) { /* ignore */ }
    setDone(true); setTimeout(() => setDone(false), 1400);
  };
  return <button type="button" onClick={copy} style={{ border: '1px solid rgba(47,91,255,.25)', background: 'rgba(47,91,255,.06)', color: '#2f5bff', borderRadius: 999, padding: '2px 10px', font: 'inherit', fontSize: 12.5, cursor: 'pointer', marginLeft: 4 }}>{done ? 'copied!' : 'copy'}</button>;
}

export function WindowBody({ id, posts, notes, actions }) {
  if (id === 'about') {
    return (
      <div style={{ padding: '24px 28px 26px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <Avatar />
          <div>
            <div style={{ fontFamily: "'Pixelify Sans', sans-serif", fontWeight: 700, fontSize: 27, lineHeight: 1 }}>claire wang</div>
            <div style={{ fontSize: 13, color: '#5b4f72', marginTop: 5 }}>neuro + cs @ MIT (on leave) · thiel fellow · sf</div>
          </div>
        </div>
        <p style={{ fontSize: 15.5, lineHeight: 1.6, margin: '18px 0 0' }}>{ABOUT_INTRO}</p>
        <div style={{ margin: '14px 0 0', display: 'flex', flexDirection: 'column', gap: 6, fontSize: 14.5 }}>
          {WORK.map((w) => (
            <div key={w.where}><span style={{ color: '#2f5bff' }}>▸</span> {w.what} @ {w.href ? <a href={w.href} target="_blank" rel="noreferrer" style={link}>{w.where}</a> : <span style={{ color: '#2f5bff' }}>{w.where}</span>}</div>
          ))}
          <div style={{ color: '#5b4f72' }}><span>▹</span> prev: CoreOS @ Apple · ML at a few robotics places</div>
        </div>
        <p style={{ fontSize: 15.5, lineHeight: 1.6, margin: '14px 0 0' }}>if you ever see me, i&apos;ll probably be talking about Hack Club, professing my undying love for Bleachers &amp; my Spotify playlists, ranting about books, running my weekly radio show (<InLink onClick={() => actions && actions.open('radio')}><em>{RADIO.name}</em></InLink>), or writing bad music reviews on <InLink onClick={() => actions && actions.open('writing')}>my blog</InLink>. <strong>DFTBA!</strong></p>
        <div style={{ borderTop: '1px dashed rgba(29,20,48,.18)', marginTop: 20, paddingTop: 16 }}>
          <div style={{ fontFamily: "'Pixelify Sans', sans-serif", fontWeight: 700, fontSize: 18 }}>say hi</div>
          <div style={{ fontSize: 15, marginTop: 6, display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}><span style={{ color: '#7a6f92' }}>email ·</span> <span style={{ userSelect: 'all' }}>{EMAIL}</span><CopyEmail /></div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 12 }}>
            {LINKS.map((l) => <a key={l.label} href={l.href} target="_blank" rel="noreferrer" style={chip}>{l.label}</a>)}
          </div>
        </div>
      </div>
    );
  }
  if (id === 'projects') {
    return (
      <div style={{ padding: '8px 24px 22px' }}>
        {PROJECTS.map((p) => (
          <a key={p.name} href="/gallery" style={{ ...rowLink, alignItems: 'center' }}>
            <span style={{ width: 22, height: 22, borderRadius: 7, background: p.c, flex: 'none', boxShadow: 'inset 0 0 0 1px rgba(29,20,48,.15)' }} />
            <span style={{ flex: 1, fontWeight: 600, fontSize: 15.5 }}>{p.name}</span>
            <span style={{ fontFamily: "'Pixelify Sans', sans-serif", fontSize: 12, color: '#7a6f92' }}>{p.tag}</span>
          </a>
        ))}
        <a href="/gallery" style={footLink}>open the full portfolio →</a>
      </div>
    );
  }
  if (id === 'writing') {
    return (
      <div style={{ padding: '6px 24px 22px' }}>
        <a href="https://clairebookworm.substack.com" target="_blank" rel="noreferrer" style={{ display: 'block', fontSize: 13, color: '#5b4f72', padding: '10px 0 4px' }}>also on my substack!</a>
        {posts.map((p) => (
          <a key={p.id} href={`/posts/${p.id}`} style={rowLink}>
            <span style={{ flex: 1, fontFamily: "'Newsreader', serif", fontSize: 19, lineHeight: 1.2 }}>{p.title}</span>
            <span style={{ fontSize: 12, color: '#7a6f92', whiteSpace: 'nowrap' }}>{p.date}</span>
          </a>
        ))}
        <a href="/writing" style={footLink}>open cold-brew-blog →</a>
      </div>
    );
  }
  if (id === 'radio') return <RadioApp />;
  if (id === 'recs') return <ShelfPreview reading={READING} />;
  if (id === 'notes') {
    return (
      <div style={{ padding: '6px 24px 22px' }}>
        {notes.map((n) => (
          <a key={n.id} href={`/notes/${n.id}`} style={rowLink}>
            <span style={{ flex: 1, fontSize: 15.5 }}>{n.title}</span>
            <span style={{ fontSize: 12, color: '#7a6f92', whiteSpace: 'nowrap' }}>{n.date}</span>
          </a>
        ))}
        <a href="/notes" style={footLink}>all notes →</a>
      </div>
    );
  }
  if (id === 'terminal') return <Terminal actions={actions} posts={posts} />;
  if (id === 'contact') {
    return (
      <div style={{ padding: '28px' }}>
        <div style={{ fontFamily: "'Pixelify Sans', sans-serif", fontWeight: 700, fontSize: 28 }}>say hi</div>
        <div style={{ fontSize: 16, marginTop: 10, userSelect: 'all' }}>{EMAIL}</div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 18 }}>
          {LINKS.map((l) => <a key={l.label} href={l.href} target="_blank" rel="noreferrer" style={chip}>{l.label}</a>)}
        </div>
      </div>
    );
  }
  return null;
}

// ---------------- phone app pages (iOS-style inset grouped lists) ----------------
const group = { background: '#fff', borderRadius: 14, margin: '0 16px 24px', overflow: 'hidden' };
const prow = { display: 'flex', alignItems: 'center', gap: 12, minHeight: 50, padding: '10px 16px', borderBottom: '0.5px solid rgba(60,60,67,.18)', textDecoration: 'none', color: '#1d1430', fontSize: 16 };
const chev = <span aria-hidden="true" style={{ color: 'rgba(60,60,67,.35)', marginLeft: 'auto' }}><Ico name="right" size={15} weight={2.6} /></span>;
const caption = { fontSize: 13, color: 'rgba(60,60,67,.6)', textTransform: 'uppercase', letterSpacing: '.02em', margin: '0 32px 7px' };

export function PhoneBody({ id, posts, notes, actions }) {
  if (id === 'about') {
    return (
      <>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', padding: '4px 24px 22px' }}>
          <Avatar size={84} radius={22} />
          <div style={{ fontFamily: "'Pixelify Sans', sans-serif", fontWeight: 700, fontSize: 28, marginTop: 12 }}>claire wang</div>
          <div style={{ fontSize: 14, color: 'rgba(60,60,67,.7)', marginTop: 2 }}>neuro + cs @ MIT (on leave) · thiel fellow · sf</div>
          <p style={{ fontSize: 16, lineHeight: 1.5, margin: '14px 0 0', textAlign: 'left' }}>{ABOUT_INTRO}</p>
        </div>
        <div style={caption}>recently!</div>
        <div style={group}>
          {WORK.map((w) => (
            <a key={w.where} href={w.href || undefined} target="_blank" rel="noreferrer" style={prow}><span style={{ flex: 1 }}>{w.what}</span><span style={{ color: '#2f5bff', fontSize: 15 }}>{w.where}</span></a>
          ))}
        </div>
        <div style={caption}>otherwise</div>
        <div style={{ ...group, padding: '14px 16px', fontSize: 15.5, lineHeight: 1.5 }}>if you ever see me, i&apos;ll probably be talking about Hack Club, professing my undying love for Bleachers &amp; my Spotify playlists, ranting about books, running my weekly radio show (<InLink onClick={() => actions && actions.open('radio')}><em>{RADIO.name}</em></InLink>), or writing bad music reviews on <InLink onClick={() => actions && actions.open('writing')}>my blog</InLink>. <b>DFTBA!</b></div>
        <div style={caption}>elsewhere</div>
        <div style={group}>
          {LINKS.map((l) => <a key={l.label} href={l.href} target="_blank" rel="noreferrer" style={prow}>{l.label}{chev}</a>)}
          <div style={{ ...prow, borderBottom: 0 }}><span style={{ flex: 1 }}>email</span><span style={{ color: 'rgba(60,60,67,.7)', fontSize: 14.5, userSelect: 'text', WebkitUserSelect: 'text' }}>{EMAIL}</span><CopyEmail /></div>
        </div>
      </>
    );
  }
  if (id === 'projects') {
    return (
      <div style={group}>
        {PROJECTS.map((p) => (
          <a key={p.name} href="/gallery" style={prow}>
            <span style={{ width: 30, height: 30, borderRadius: 8, background: p.c, flex: 'none' }} />
            <span style={{ flex: 1 }}>{p.name}</span>
            <span style={{ fontSize: 13, color: 'rgba(60,60,67,.6)' }}>{p.tag}</span>{chev}
          </a>
        ))}
        <a href="/gallery" style={{ ...prow, color: '#2f5bff', borderBottom: 0 }}>open the full portfolio</a>
      </div>
    );
  }
  if (id === 'writing' || id === 'notes') {
    const list = id === 'writing' ? posts : notes;
    const base = id === 'writing' ? '/posts/' : '/notes/';
    return (
      <div style={group}>
        {list.map((p) => (
          <a key={p.id} href={`${base}${p.id}`} style={prow}>
            <span style={{ flex: 1, fontFamily: id === 'writing' ? "'Newsreader', serif" : 'inherit', fontSize: id === 'writing' ? 18 : 16, lineHeight: 1.25 }}>{p.title}</span>
            <span style={{ fontSize: 12.5, color: 'rgba(60,60,67,.6)', whiteSpace: 'nowrap' }}>{p.date}</span>
          </a>
        ))}
      </div>
    );
  }
  if (id === 'radio') return <RadioApp phone />;
  if (id === 'radio' || id === 'recs') {
    const radio = id === 'radio';
    return (
      <div style={{ ...group, padding: '26px 20px', textAlign: 'center' }}>
        <div style={{ fontFamily: "'Pixelify Sans', sans-serif", fontWeight: 700, fontSize: 28 }}>{radio ? RADIO.name : 'the shelf'}</div>
        <div style={{ fontSize: 15, color: 'rgba(60,60,67,.7)', marginTop: 6 }}>{radio ? RADIO.when : 'some of my favorite books, films, albums, and playlists that I love to recommend'}</div>
        {radio ? null : <div style={{ fontSize: 15, marginTop: 12 }}>reading now · <i>{READING.title}</i> by {READING.author}</div>}
        <a href={radio ? '/radio' : '/recs'} style={{ display: 'block', marginTop: 20, background: radio ? '#2f5bff' : '#ffd84d', color: radio ? '#fff' : '#1d1430', textDecoration: 'none', padding: '14px', borderRadius: 14, fontSize: 16, fontWeight: 600 }}>{radio ? 'launch the player' : 'open the shelf'}</a>
      </div>
    );
  }
  if (id === 'terminal') return <div style={{ margin: '0 16px' }}><Terminal actions={actions} posts={posts} compact /></div>;
  if (id === 'contact') {
    return (
      <>
        <div style={{ ...group, padding: '18px 16px', fontSize: 17, userSelect: 'all' }}>{EMAIL}</div>
        <div style={group}>{LINKS.map((l) => <a key={l.label} href={l.href} target="_blank" rel="noreferrer" style={prow}>{l.label}{chev}</a>)}</div>
      </>
    );
  }
  return null;
}

import { useEffect, useState } from 'react';
import { Ico } from './glyphs';
import { WEEKS } from '../../../lib/radio';
import { RADIO } from './apps';

// The radio, inside Claire OS. Desktop: week list on the left, that week's
// player on the right. Phone: the list, and tapping a week slides to its player.
// "pop out" opens the full-screen many-windows version at /radio.

const vt = "'VT323', monospace";
const silk = "'Silkscreen', monospace";
const C = { panel: '#11151f', deep: '#0f131c', row: '#161b27', line: '#1f2738', edge: '#0a0d14', green: '#22ff88', dim: '#6b788f', text: '#cdd6e4', gold: '#ffd23f' };
const head = { height: 24, flex: 'none', background: 'linear-gradient(#4a7fb5,#1d3a63)', display: 'flex', alignItems: 'center', padding: '0 8px', fontFamily: silk, fontSize: 9, color: '#dce8ff', letterSpacing: '.04em' };

let cache = null;
function useWeeks() {
  const [weeks, setWeeks] = useState(cache || WEEKS.map((w) => ({ ...w, tracks: w.fallback || [] })));
  const [loaded, setLoaded] = useState(!!cache);
  useEffect(() => {
    if (cache) return;
    fetch('/api/radio').then((r) => r.json()).then((d) => { if (d && d.weeks) { cache = d.weeks; setWeeks(d.weeks); } }).catch(() => {}).finally(() => setLoaded(true));
  }, []);
  return { weeks, loaded };
}

function Visualizer() {
  const bars = ['.7s', '.9s', '.6s', '1s', '.8s', '.72s', '.95s'];
  return (
    <div style={{ width: 76, flex: 'none', background: '#06120b', border: `2px solid ${C.edge}`, display: 'flex', alignItems: 'flex-end', gap: 2, padding: 6 }}>
      {bars.map((d, i) => <div key={i} style={{ flex: 1, height: 30, background: 'linear-gradient(#22ff88,#ffd23f)', transformOrigin: 'bottom', animation: `ccVis ${d} ease-in-out infinite`, animationDelay: `${i * 0.07}s` }} />)}
    </div>
  );
}

function Player({ w, loaded, popout }) {
  const tracks = w.tracks || [];
  const scroll = tracks.length ? tracks.slice(0, 3).map((t) => `♪ ${t.who}`).join('   ***   ') : `${w.wk} — tracklist syncing`;
  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: 0, flex: 1, background: 'linear-gradient(#3a4456,#2a3240)' }}>
      <div style={{ padding: 10, flex: 'none' }}>
        <div style={{ display: 'flex', gap: 8 }}>
          <div style={{ flex: 1, minWidth: 0, background: '#06120b', border: `2px solid ${C.edge}`, boxShadow: 'inset 0 0 14px rgba(34,255,136,.14)', padding: '6px 9px' }}>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
              <span style={{ fontFamily: vt, fontSize: 28, lineHeight: 0.9, color: C.green, textShadow: '0 0 8px rgba(34,255,136,.6)' }}>0:42</span>
              <span style={{ fontFamily: vt, fontSize: 13, color: '#1aa15a' }}>{w.date} · {w.wk}</span>
            </div>
            <div style={{ overflow: 'hidden', marginTop: 4, borderTop: '1px solid rgba(34,255,136,.18)', paddingTop: 4 }}>
              <div style={{ display: 'inline-flex', whiteSpace: 'nowrap', animation: 'ccMarquee 18s linear infinite' }}>
                {[0, 1].map((k) => <span key={k} style={{ fontFamily: vt, fontSize: 17, color: C.green, paddingRight: 40 }}>{scroll}</span>)}
              </div>
            </div>
          </div>
          <Visualizer />
        </div>
        <div style={{ fontFamily: vt, fontSize: 16, color: C.gold, marginTop: 6 }}>▸ connection: {w.theme}</div>
      </div>
      <div style={{ display: 'flex', gap: 8, padding: '5px 12px', background: C.deep, borderTop: `1px solid ${C.edge}`, borderBottom: `1px solid ${C.edge}`, fontFamily: silk, fontSize: 8, letterSpacing: '.08em', color: '#5f6f8c', flex: 'none' }}>
        <span style={{ width: 18 }}>#</span><span style={{ flex: 1 }}>ARTIST — TITLE</span><span style={{ width: 40, textAlign: 'right' }}>TIME</span>
      </div>
      <div className="cclib" style={{ background: C.row, overflowY: 'auto', flex: 1, minHeight: 80 }}>
        {tracks.map((t, i) => (
          <div key={i} style={{ display: 'flex', gap: 8, padding: '5px 12px', borderBottom: `1px solid ${C.line}`, fontFamily: vt, background: i === 0 ? '#11401f' : 'transparent' }}>
            <span style={{ width: 18, fontSize: 15, color: i === 0 ? C.green : C.dim }}>{i + 1}</span>
            <span style={{ flex: 1, minWidth: 0, fontSize: 16, lineHeight: 1.2, color: i === 0 ? C.green : C.text }}>{t.who}</span>
            <span style={{ width: 40, textAlign: 'right', fontSize: 14, color: '#7d8ba6' }}>{t.len}</span>
          </div>
        ))}
        {tracks.length === 0 ? <div style={{ padding: '16px 12px', fontFamily: vt, fontSize: 16, color: C.dim }}>{loaded ? '▸ no tracklist for this one yet' : '▸ tuning in…'}</div> : null}
      </div>
      <div style={{ background: C.deep, padding: 8, flex: 'none' }}>
        <iframe key={w.pid} title={`Spotify — ${w.wk}`} src={`https://open.spotify.com/embed/playlist/${w.pid}?utm_source=generator&theme=0`} width="100%" height={80} frameBorder="0" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy" style={{ display: 'block', border: 'none', borderRadius: 12 }} />
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '7px 12px', borderTop: `2px solid ${C.edge}`, background: C.deep, fontFamily: vt, flex: 'none' }}>
        <span style={{ fontSize: 15, color: '#8fa3c7' }}>{tracks.length} tracks</span>
        <a href={`https://open.spotify.com/playlist/${w.pid}`} target="_blank" rel="noreferrer" style={{ marginLeft: 'auto', fontSize: 16, color: C.green, textDecoration: 'none' }}>▶ open in Spotify →</a>
        {popout ? <a href="/radio" style={{ fontSize: 16, color: '#8fa3c7', textDecoration: 'none', border: '1px solid #2c3650', padding: '0 8px' }}>pop out ↗</a> : null}
      </div>
    </div>
  );
}

export default function RadioApp({ phone }) {
  const { weeks, loaded } = useWeeks();
  const [sel, setSel] = useState(phone ? null : 0);
  const w = sel == null ? null : weeks[sel];

  if (phone) {
    if (w) {
      return (
        <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100%', background: C.panel }}>
          <button type="button" onClick={() => setSel(null)} style={{ alignSelf: 'flex-start', border: 0, background: 'none', color: '#8fc8ff', font: 'inherit', fontSize: 16, padding: '4px 16px 10px', cursor: 'pointer' }}>‹ weeks</button>
          <div style={{ ...head, height: 26 }}>DEATH CAR FOR QT — {w.wk}</div>
          <Player w={w} loaded={loaded} />
        </div>
      );
    }
    return (
      <div style={{ background: C.panel, minHeight: '100%' }}>
        <div style={{ margin: '0 16px 12px', background: '#06120b', border: `2px solid ${C.edge}`, padding: '8px 12px' }}>
          <div style={{ fontFamily: vt, fontSize: 22, color: C.green }}>{RADIO.name.toUpperCase()}</div>
          <div style={{ fontFamily: vt, fontSize: 15, color: '#1aa15a' }}>{RADIO.when}</div>
        </div>
        <div style={head}>SEASON 1 · {weeks.length} SHOWS</div>
        {weeks.map((x, i) => (
          <button key={x.wk} type="button" onClick={() => setSel(i)} style={{ display: 'flex', alignItems: 'center', gap: 10, width: '100%', border: 0, borderBottom: `1px solid ${C.line}`, background: 'none', padding: '10px 16px', cursor: 'pointer', textAlign: 'left', font: 'inherit' }}>
            <span style={{ width: 60, flex: 'none', fontFamily: vt, fontSize: 19, color: C.text, whiteSpace: 'nowrap' }}>{x.wk}</span>
            <span style={{ flex: 1, minWidth: 0, fontSize: 14, color: C.text, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{x.theme}</span>
            <span style={{ fontFamily: vt, fontSize: 16, color: C.dim }}>{x.date}</span>
            <span style={{ color: '#5f6f8c' }}><Ico name="right" size={13} weight={2.6} /></span>
          </button>
        ))}
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', height: '100%', background: 'linear-gradient(#3a4456,#2a3240)', userSelect: 'none' }}>
      <div style={{ width: 236, flex: 'none', display: 'flex', flexDirection: 'column', borderRight: `2px solid ${C.edge}`, background: C.panel }}>
        <div style={head}>MEDIA LIBRARY</div>
        <div className="cclib" style={{ padding: '8px 0', flex: 1, overflowY: 'auto', fontFamily: vt }}>
          <div style={{ padding: '2px 10px', fontSize: 17, color: '#8fa3c7' }}>▾ {RADIO.name}</div>
          <div style={{ padding: '2px 10px 4px 20px', fontSize: 16, color: '#7d8ba6' }}>▾ Season 1</div>
          {weeks.map((x, i) => (
            <button key={x.wk} type="button" onClick={() => setSel(i)} title={x.theme} style={{ display: 'flex', justifyContent: 'space-between', gap: 6, width: '100%', border: 0, padding: '3px 12px 3px 30px', fontSize: 16, fontFamily: vt, cursor: 'pointer', background: i === sel ? '#11401f' : 'transparent' }}>
              <span style={{ color: i === sel ? C.green : C.text }}>{x.wk}</span><span style={{ color: C.dim }}>{x.date}</span>
            </button>
          ))}
        </div>
        <div style={{ padding: '8px 12px', borderTop: `1px solid ${C.line}`, fontFamily: vt, fontSize: 15, color: '#5f6f8c' }}>on air {RADIO.when.split(' · ')[0].toLowerCase()} · 88.1 wmbr</div>
      </div>
      <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column' }}>
        <div style={head}>{RADIO.name.toUpperCase()} — {w.wk}</div>
        <Player w={w} loaded={loaded} popout />
      </div>
    </div>
  );
}

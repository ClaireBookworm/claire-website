import { APPS } from './apps';
import { MORE_APPS } from './more';

// "open <name>" in the terminal: anything a person might call an app maps to
// its id. Desktop-only apps (safari, finder windows) say so on the phone.
const ALIAS = {
  letterboxd: 'films', films: 'films', movies: 'films',
  flighty: 'flights', flights: 'flights', planes: 'flights',
  lyft: 'rides', rides: 'rides', uber: 'rides',
  '1pass': 'vault', '1password': 'vault', vault: 'vault', passwords: 'vault',
  claude: 'claudeapp', ai: 'claudeapp',
  imessage: 'messages', texts: 'messages',
  blog: 'writing', posts: 'writing', 'cold-brew-blog': 'writing',
  gallery: 'projects', portfolio: 'projects',
  music: 'spotify', player: 'radio', 'death-car-for-qt': 'radio',
  books: 'recs', shelf: 'recs', me: 'about', 'about-me': 'about', bio: 'about',
  finder: 'downloads', bin: 'trash', browser: 'safari', web: 'safari', internet: 'safari',
  'about-this-mac': 'aboutos', 'claire-os': 'aboutos',
};
export const DESKTOP_ONLY = ['safari', 'downloads', 'trash', 'aboutos'];

export function resolveApp(raw) {
  const k = (raw || '').trim().toLowerCase().replace(/\.app$/, '').replace(/\s+/g, '-');
  if (!k) return null;
  if (ALIAS[k]) return ALIAS[k];
  const a = APPS.find((x) => x.id === k || x.label === k) || MORE_APPS.find((x) => !x.link && (x.id === k || x.label === k));
  return a ? a.id : null;
}

// for `ls`
export const APP_NAMES = [...APPS.filter((a) => a.id !== 'contact').map((a) => a.label), ...MORE_APPS.filter((a) => !a.link).map((a) => a.label), 'safari', 'downloads', 'trash'];

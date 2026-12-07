// Server-side helpers: every ClaireOS route gets the same base data (post +
// note lists for the glance column, lock screen and writing/notes windows),
// plus a `route` describing which window the URL should open.
import { getReaderList as getPostList, getPostData } from './posts';
import { getReaderList as getNoteList, getPostData as getNoteData } from '../notes-lib/posts';

export function osBase() {
  const posts = getPostList().map((p) => ({ id: p.id, title: p.title || p.id, date: p.date || '', meta: `${p.date}${p.date ? ' · ' : ''}${p.minutes} min` }));
  const notes = getNoteList().map((n) => ({ id: n.id, title: n.title || n.id, date: n.date || '', meta: n.date || '' }));
  return { posts, notes };
}

export async function postDoc(id, posts) {
  const post = await getPostData(id);
  const m = posts.find((p) => p.id === id);
  return { id, title: post.title || id, meta: m ? m.meta : post.date || '', contentHtml: post.contentHtml };
}

export async function noteDoc(id) {
  const n = await getNoteData(id);
  return { id, title: n.title || id, meta: n.date || '', contentHtml: n.contentHtml };
}

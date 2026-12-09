// Server-side helpers: every ClaireOS route gets the same base data (post +
// note lists for the glance column, lock screen and writing/notes windows),
// plus a `route` describing which window the URL should open.
import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { getReaderList as getPostList, getPostData } from './posts';
import { getReaderList as getNoteList, getPostData as getNoteData } from '../notes-lib/posts';

// first line or so of a post, for the notes-style list (or its `desc` if it has one)
function excerpt(dir, id) {
  try {
    const { data, content } = matter(fs.readFileSync(path.join(process.cwd(), dir, `${id}.md`), 'utf8'));
    const text = (data.desc || content)
      .replace(/```[\s\S]*?```/g, ' ').replace(/<[^>]+>/g, ' ').replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
      .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/\$\$[\s\S]*?\$\$/g, ' ').replace(/[#>*_`~|]+/g, ' ').replace(/&[a-z]+;/g, ' ')
      .replace(/\s+/g, ' ').trim();
    return text.length > 120 ? `${text.slice(0, 118).replace(/\s+\S*$/, '')}…` : text;
  } catch (e) {
    return '';
  }
}

export function osBase() {
  const posts = getPostList().map((p) => ({ id: p.id, title: p.title || p.id, date: p.date || '', meta: `${p.date}${p.date ? ' · ' : ''}${p.minutes} min`, excerpt: excerpt('posts', p.id) }));
  const notes = getNoteList().map((n) => ({ id: n.id, title: n.title || n.id, date: n.date || '', meta: n.date || '', excerpt: excerpt('notes', n.id) }));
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

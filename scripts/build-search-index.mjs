// Builds public/search-index.json: the plain text of every post and note, so
// the desktop's ⌘K search can look inside them. Runs before `next build`.
import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

const root = process.cwd();
const plain = (md) => md
  .replace(/```[\s\S]*?```/g, ' ')            // code blocks
  .replace(/<[^>]+>/g, ' ')                    // html tags
  .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')       // images
  .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')     // links keep their text
  .replace(/\$\$[\s\S]*?\$\$/g, ' ')           // display math
  .replace(/[#>*_`~|]+/g, ' ')
  .replace(/&[a-z]+;/g, ' ')
  .replace(/\s+/g, ' ')
  .trim();

function read(dir, kind) {
  const full = path.join(root, dir);
  return fs.readdirSync(full).filter((f) => f.endsWith('.md') && f.toLowerCase() !== 'readme.md').map((f) => {
    const { data, content } = matter(fs.readFileSync(path.join(full, f), 'utf8'));
    return { kind, id: f.replace(/\.md$/, ''), title: data.title || f.replace(/\.md$/, ''), date: data.date ? String(data.date) : '', text: plain(content) };
  });
}

const docs = [...read('posts', 'post'), ...read('notes', 'note')];
fs.writeFileSync(path.join(root, 'public', 'search-index.json'), JSON.stringify(docs));
console.log(`search index: ${docs.length} docs, ${Math.round(fs.statSync(path.join(root, 'public', 'search-index.json')).size / 1024)} KB`);

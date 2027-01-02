import { readdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';

function value(raw='') {
  const v=raw.trim();
  if (v==='true') return true;
  if (v==='false') return false;
  if (v==='null') return null;
  if (/^-?\d+(\.\d+)?$/.test(v)) return Number(v);
  if ((v.startsWith('[')&&v.endsWith(']'))||(v.startsWith('{')&&v.endsWith('}'))) {
    try { return JSON.parse(v); } catch {}
  }
  return v.replace(/^["']|["']$/g,'');
}

export function parseDocument(text, file='') {
  let meta={}; let body=text;
  if (text.startsWith('---\n')) {
    const end=text.indexOf('\n---\n',4);
    if (end!==-1) {
      const front=text.slice(4,end);
      body=text.slice(end+5);
      for (const line of front.split('\n')) {
        if (!line.trim()||line.trim().startsWith('#')) continue;
        const i=line.indexOf(':');
        if (i<1) continue;
        meta[line.slice(0,i).trim()]=value(line.slice(i+1));
      }
    }
  }
  const links=[...body.matchAll(/\[[^\]]*\]\(([^)]+)\)/g)].map(m=>m[1].trim());
  return {file,meta,body,links};
}

async function markdownFiles(dir) {
  try { return (await readdir(dir)).filter(f=>f.endsWith('.md')).map(f=>join(dir,f)); } catch { return []; }
}

export async function readDocuments() {
  const files=[...(await markdownFiles('content/pages')),...(await markdownFiles('content/posts'))];
  const docs=[];
  for (const file of files) docs.push(parseDocument(await readFile(file,'utf8'),file));
  return docs;
}

export function slugOf(doc) {
  const slug=String(doc.meta.slug||doc.meta.id||'').replace(/^\/+|\/+$/g,'');
  return slug ? `/${slug}/` : '/';
}

export function isPublished(doc) {
  // A post dated in the future stays out of the live site until its date arrives.
  // Staging is noindex and shows scheduled posts so they can be reviewed first.
  // A post with review_pending: true stays off the live site whatever its date.
  if (isPost(doc) && process.env.BUILD_ENV!=='staging' && String(doc.meta.review_pending)==='true') return false;
  const today=process.env.PUBLISH_DATE||new Date().toISOString().slice(0,10);
  if (isPost(doc) && process.env.BUILD_ENV!=='staging' && String(doc.meta.published||'')>today) return false;
  return String(doc.meta.status||'draft').toLowerCase()==='published' && doc.meta.draft!==true;
}

export function isPost(doc) { return doc.file.startsWith('content/posts/'); }

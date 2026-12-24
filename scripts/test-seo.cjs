const fs = require('node:fs'), path = require('node:path'), assert = require('node:assert/strict');
const root = path.resolve(__dirname,'../dist');
const xml = fs.readFileSync(path.join(root,'sitemap.xml'),'utf8');
const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1]);
assert.equal(urls.length,56);
assert.equal(new Set(urls).size,urls.length);
const titles = new Set(), descriptions = new Set();
for (const url of urls) {
  const u = new URL(url); assert.equal(u.origin,'https://na-itaku.vercel.app');
  const file = path.join(root,u.pathname,'index.html'); assert.ok(fs.existsSync(file),file);
  const html = fs.readFileSync(file,'utf8');
  const title = html.match(/<title>(.*?)<\/title>/s)?.[1];
  const desc = html.match(/<meta name="description" content="([^"]+)"/)?.[1];
  assert.ok(title && desc && html.includes('rel="canonical"'),url);
  assert.ok(!titles.has(title), 'Duplicate title '+url); titles.add(title);
  assert.ok(!descriptions.has(desc), 'Duplicate description '+url); descriptions.add(desc);
  assert.ok(html.includes('href="'+url+'"'), 'Canonical mismatch '+url);
  assert.ok(html.includes('<h1'), 'Missing H1 '+url);
  for (const m of html.matchAll(/href="(\/[a-z0-9/-]+\/?)"/g)) {
    const target = path.join(root,m[1], 'index.html'); assert.ok(fs.existsSync(target),'Broken link '+m[1]+' on '+url);
  }
}
assert.match(fs.readFileSync(path.join(root,'robots.txt'),'utf8'),/Sitemap: https:\/\/na-itaku\.vercel\.app\/sitemap\.xml/);
console.log('Passed: '+urls.length+' pages, unique metadata, canonical URLs and internal links.');

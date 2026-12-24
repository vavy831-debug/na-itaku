const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.resolve(__dirname, '..');
const out = path.join(root, 'dist');
const origin = 'https://na-itaku.vercel.app';
const read = f => fs.readFileSync(path.join(root, f), 'utf8');
const ctx = vm.createContext({});
for (const [file, name] of [['data.js', 'D'], ['readings.js', 'notes']]) {
  vm.runInContext(read(file) + ';globalThis.' + name + '=' + name, ctx);
}
const { D, notes } = ctx;
const ids = 'first son values temper low pause return genes hormones move work friend love father home age ithaca'.split(' ');
const slugs = {
  first:'pismo-synu', son:'poka-ty-syn', values:'tsennosti', temper:'sila-i-harakter',
  low:'kogda-net-sil', pause:'zhizn-na-pauze', return:'vozvrashchenie-domoy',
  genes:'geny-i-nasledie', hormones:'testosteron', move:'dvizhenie',
  work:'rabota', friend:'muzhskoe-odinochestvo', love:'blizost',
  father:'otets', home:'dom', age:'vozrast', ithaca:'itaka'
};
const chapter = Object.fromEntries(ids.map(id => [id, '/' + slugs[id] + '/']));
const chars = {а:'a',б:'b',в:'v',г:'g',д:'d',е:'e',ё:'yo',ж:'zh',з:'z',и:'i',й:'y',к:'k',л:'l',м:'m',н:'n',о:'o',п:'p',р:'r',с:'s',т:'t',у:'u',ф:'f',х:'kh',ц:'ts',ч:'ch',ш:'sh',щ:'shch',ъ:'',ы:'y',ь:'',э:'e',ю:'yu',я:'ya',і:'i',ї:'yi',є:'ye',ґ:'g'};
const slug = s => [...s.toLowerCase()].map(c => chars[c] ?? c).join('').normalize('NFKD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const noteKeys = Object.keys(notes);
const raw = Object.fromEntries(noteKeys.map(key => {
  const id = key.slice(0,-1), i = Number(key.slice(-1));
  if (!D[id]?.books[i]) throw Error('Unknown book: ' + key);
  const [author, title] = D[id].books[i];
  return [key, slug(author) + '-' + slug(title)];
}));
const note = Object.fromEntries(noteKeys.map(key => {
  const duplicate = Object.values(raw).filter(s => s === raw[key]).length > 1;
  return [key, '/biblioteka/' + raw[key] + (duplicate ? '-' + slugs[key.slice(0,-1)] : '') + '/'];
}));
if (new Set(Object.values(note)).size !== noteKeys.length) throw Error('Duplicate note URL');
if (ids.length !== Object.keys(D).length || ids.some(id => !D[id])) throw Error('Chapter mismatch');
const description = s => String(s).replace(/<[^>]*>/g,' ').replace(/\s+/g,' ').trim().slice(0,155).replace(/\s+\S*$/,'');
const link = (url, text) => '<a href="' + esc(url) + '">' + esc(text) + '</a>';
const urls = ['/', '/biblioteka/', ...Object.values(chapter), ...Object.values(note)];
function head(title, desc, url, type='website') {
  const canonical = origin + url;
  const schema = {'@context':'https://schema.org','@type':type === 'article' ? 'Article' : 'WebPage',
    headline:title, description:desc, url:canonical,
    author:{'@type':'Person',name:'Юрий Ефименко',url:'https://imonmyway.vercel.app/'},
    ...(type === 'article' ? {mainEntityOfPage:canonical} : {})};
  return '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">' +
    '<title>' + esc(title) + ' · Курс на Итаку</title><meta name="description" content="' + esc(desc) + '">' +
    '<link rel="canonical" href="' + canonical + '"><meta property="og:type" content="' + type + '">' +
    '<meta property="og:title" content="' + esc(title) + '"><meta property="og:description" content="' + esc(desc) + '">' +
    '<meta property="og:url" content="' + canonical + '"><meta property="og:locale" content="ru_RU">' +
    '<meta property="og:site_name" content="Курс на Итаку"><meta name="twitter:card" content="summary">' +
    '<link rel="stylesheet" href="/style.css"><link rel="icon" href="/favicon.svg" type="image/svg+xml">' +
    '<script type="application/ld+json">' + JSON.stringify(schema).replace(/</g,'\\u003c') + '</script>';
}
const header = '<header><div class="brand">' + link('/', 'Курс на Итаку') +
  '</div><nav>' + link('/#path','Главы') + link('/biblioteka/','Библиотека') +
  link('/#practice','Практика') + link('/#about','Об авторе') + '</nav><button id="menu" aria-expanded="false">Меню ☰</button></header>';
const footer = '<footer><div>' + link('/','Курс на Итаку') + ' · ' +
  link('https://imonmyway.vercel.app/','Юрий Ефименко') + '</div></footer>';
function write(file, content) {
  const p = path.join(out, file);
  fs.mkdirSync(path.dirname(p), {recursive:true});
  fs.writeFileSync(p, content);
}
function page(url, title, desc, body, type='website') {
  write(url.slice(1) + 'index.html', '<!doctype html><html lang="ru"><head>' +
    head(title,desc,url,type) + '</head><body>' + header + '<main><article class="reader">' +
    body + '</article></main>' + footer + '<script src="/reader-seo.js"></script></body></html>');
}
fs.rmSync(out, {recursive:true,force:true});
fs.mkdirSync(out, {recursive:true});
for (const file of ['reader-seo.js','app.js','data.js','readings.js','style.css','favicon.ico','favicon.svg','apple-touch-icon.png','man.png','sea.png']) {
  fs.copyFileSync(path.join(root,file),path.join(out,file));
}
write('route-map.js','const SEO_ROUTES=' + JSON.stringify({chapter,note}) + ';');
const chapterLinks = ids.map(id => link(chapter[id],D[id].title)).join(' · ');
const libraryLinks = noteKeys.map(key => '<div>' + link(note[key], notes[key].title) + ' — ' +
  esc(D[key.slice(0,-1)].books[Number(key.slice(-1))].join(' · ')) + '</div>').join('');
for (const [i,id] of ids.entries()) {
  const d = D[id];
  const books = d.books.map((b,j) => {
    const key = id+j;
    if (!notes[key]) throw Error('Missing note '+key);
    return '<div><small>' + esc(b[0]) + '</small><h3>' + link(note[key],b[1]+' · '+notes[key].title) +
      '</h3><p>' + esc(b[2]) + '</p></div>';
  }).join('');
  const next = ids[i+1], prev = ids[i-1];
  page(chapter[id],d.title,description(d.lead), '<div class="label">Глава ' + (i+1) + ' / 17</div><h1>' +
    esc(d.title) + '</h1><p class="lead">' + esc(d.lead) + '</p><div class="tools"><button data-save="' + id + '">Сохранить главу</button><div><button data-size="-2" aria-label="Уменьшить шрифт">А−</button> <button data-size="2" aria-label="Увеличить шрифт">А+</button></div></div><div class="text">' + d.html +
    '</div><h2>С чего читать</h2><div class="shelf">' + books + '</div>' +
    (d.refs.length ? '<div class="notes"><h3>Источники главы</h3>' +
      d.refs.map(([name,url]) => link(url,name)).join('') + '</div>' : '') +
    '<div class="buttons">' + (prev ? link(chapter[prev],'← '+D[prev].title) : '') +
    (next ? link(chapter[next],D[next].title+' →') : link('/','На главную')) + '</div>' +
    '<p class="hint">Материалы о здоровье носят просветительский характер. При симптомах обратись к врачу.</p>', 'article');
}
for (const key of noteKeys) {
  const id = key.slice(0,-1), i = Number(key.slice(-1)), [author,title] = D[id].books[i], n = notes[key];
  const quote = n.quote ? '<blockquote>«' + esc(n.quote) + '»<cite>' + esc(author+' · '+title) + '</cite></blockquote>' : '';
  page(note[key], n.title+' — '+author+', «'+title+'»', description(n.text),
    '<div class="label">Литературный разбор</div><h1>' + esc(n.title) + '</h1><p class="lead">' +
    esc(author+' · '+title) + '</p>' + quote + '<div class="text">' +
    n.text.trim().split(/\n+/).map(p => '<p>'+esc(p)+'</p>').join('') + '</div>' +
    (n.url ? '<p>'+link(n.url,n.link || 'Источник')+'</p>' : '') +
    '<div class="buttons">' + link(chapter[id],'К главе «'+D[id].title+'»') +
    link('/biblioteka/','В библиотеку') + '</div>', 'article');
}
page('/biblioteka/','Библиотека','Литературные разборы проекта «Курс на Итаку» Юрия Ефименко.',
  '<h1>Библиотека</h1><p class="lead">Литературные разборы</p><label>Поиск по библиотеке <input type="search" id="library-search"></label><div class="notes" id="library-list">'+libraryLinks+'</div>');
let index = read('index.html');
index = index.replace(/<title>[\s\S]*?<\/title>/, '').
  replace(/<link rel="stylesheet" href="style.css">/, '').
  replace('</head>',head('Курс на Итаку','Авторский проект Юрия Ефименко о мужской психологии, ответственности и близости.','/') + '</head>').
  replace('<main id="page"></main>','<main id="page"><section class="reader"><h1>Курс на Итаку</h1><p>Авторский проект Юрия Ефименко</p><h2>Главы</h2><div class="notes">'+chapterLinks+'</div><p>'+link('/biblioteka/','Библиотека')+'</p></section></main>').
  replace('<a href="#books">Библиотека</a>','<a href="/biblioteka/">Библиотека</a>').
  replace('<script src="app.js">','<script src="route-map.js"></script><script src="app.js">');
write('index.html',index);
write('robots.txt','User-agent: *\nAllow: /\nSitemap: '+origin+'/sitemap.xml\n');
write('sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  urls.map(url => '  <url><loc>'+origin+url+'</loc></url>').join('\n')+'\n</urlset>\n');
console.log('Built '+ids.length+' chapters, '+noteKeys.length+' readings, '+urls.length+' sitemap URLs.');

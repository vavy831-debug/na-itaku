const $=s=>document.querySelector(s),page=$('#page'),base='https://imonmyway.vercel.app/',groups=[
['Начало','Детство и характер','first son values temper'],
['Испытания','Когда трудно','low pause return'],
['Физиология','Жизнь в своём теле','genes hormones move'],
['Самостоятельность','Дело и близость','work friend love'],
['Зрелость','Дом и время','father home age ithaca']]
const ids=groups.flatMap(g=>g[2].split(' ')),all=ids.map(id=>D[id]),esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const get=k=>{try{return localStorage.getItem('itaka.'+k)}catch{}},save=(k,v)=>{try{localStorage.setItem('itaka.'+k,v);return true}catch{return false}}
const routes=[['Усталость','Едва хватает сил','low'],['Война','Жду, когда начнётся жизнь','pause'],['Ремесло','Остался без работы','work'],['Тело','Хочу вернуться в форму','move'],['Близость','Мне одиноко','friend'],['Ценности','Не знаю, чего хочу','values']]
const button=(url,t,p='')=>'<a class="btn '+p+'" href="'+url+'">'+t+'</a>'
const list=arr=>arr.map(d=>'<a class="toc" href="#'+d.id+'"><div>'+d.title+'<span>'+d.lead+'</span></div></a>').join('')
const intro=(tag,title,lead)=>'<div class="label">'+tag+'</div><h1>'+title+'</h1><p class="lead">'+lead+'</p>'
const sea='<section class="sea"><small>Из авторской библиотеки</small><h2>Маленькая Итака</h2><p class="lead">Адвокат, музыкант и одна история, которую каждый из них мог бы рассказать по-своему.</p><div class="buttons">'+button(base+'itaka/','Читать роман','primary')+button(base+'poems/aegean','У Эгейского моря')+'</div></section>'
const help='<div class="notice smalltext">Материалы о здоровье носят просветительский характер. У автора нет медицинской лицензии. Обсуди симптомы, обследования и лечение с врачом. <a href="#help">Куда обратиться за помощью</a></div>'
const refs=d=>d.refs.map(([name,url])=>'<a href="'+url+'" target="_blank" rel="noopener">'+name+'</a>').join('')
const popup=$('#reading')
const bookIcon='<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14"/></svg>'
function bookButton(id,i){
 const key=id+i
 return '<a class="openBook" href="'+(typeof SEO_ROUTES !== "undefined" ? SEO_ROUTES.note[key] : "#books")+'" data-note="'+key+'" aria-label="Читать разбор · '+D[id].books[i][1]+' · '+notes[key].title+'">'+bookIcon+'Читать разбор</a>'
}
function showNote(key){
 const id=key.slice(0,-1), index=Number(key.slice(-1)), books=D[id].books
 const [author,name]=books[index],note=notes[key],other=(index+1)%books.length
 const links=note.url?'<a class="sourceBook" href="'+note.url+'" target="_blank" rel="noopener">'+note.link+'</a>':''
 const quote=note.quote?'<blockquote>«'+esc(note.quote)+'»<cite>'+author+' · '+name+'</cite></blockquote>':''
 const pars=note.text.trim().split(/\n+/).map(t=>'<p>'+esc(t)+'</p>').join('')
 $('#inside').innerHTML='<small>'+author+'</small><h2 id="bookName">'+name+'</h2><div class="readingMeta">Разбор · '+Math.ceil(note.text.split(/\s+/).length/150)+' мин чтения</div>'+quote+'<h3>'+esc(note.title)+'</h3><div class="text">'+pars+'</div>'+links+'<button class="otherBook" data-note="'+id+other+'"><small>'+(other?'Далее в главе':'К первой книге главы')+'</small>'+books[other][1]+'</button><button id="done">Вернуться к списку</button>'
 if(!popup.open)popup.showModal()
 $('#inside').scrollTop=0
 $('#dismiss').focus({preventScroll:true})
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-note]')
 if(b && !e.ctrlKey && !e.metaKey && !e.shiftKey && !e.altKey){e.preventDefault();showNote(b.dataset.note)}
 if(e.target.closest('#dismiss,#done')||e.target===popup)popup.close()
})
for(const [sel,step] of [['#smaller',-1],['#larger',1]])$(sel).onclick=()=>resize(parseFloat(getComputedStyle($('#inside .text')).fontSize)+step*2)
if(get('size'))resize(+get('size'))
const shelves=(arr,back=false)=>arr.map(d=>d.books.map((b)=>{const [a,t,w]=b;return '<div><small>'+a+'</small><h3>'+t+'</h3><p>'+w+'</p>'+bookButton(d.id,D[d.id].books.indexOf(b))+(a==='Юрий Ефименко'?'<a href="'+base+(t.startsWith('Маленькая')?'itaka/':t==='Когда творение перерастает творца'?'articles/creator/':'')+'">Читать на сайте автора</a>':'')+(back?'<a href="#'+d.id+'">'+d.title+'</a>':'')+'</div>'}).join('')).join('')
function home(){
let last=D[get('last')]
return '<section class="hero"><div>'+intro('Авторский проект Юрия Ефименко','Курс на <i>Итаку</i>','Как стать мужчиной, на которого можно опереться, и самому не остаться в одиночестве?')+'<div class="buttons">'+button('#first','Письмо сыну','primary')+button('#choose','С чего начать')+'</div>'+(last?'<a class="hint" href="#'+last.id+'">Продолжить · '+last.title+'</a>':'')+'</div></section>'+choose()+sea}
function choose(){return '<section class="wrap"><div class="bar"><h2>Что с тобой сейчас?</h2><a href="#path">Все 17 глав</a></div><div class="choices">'+routes.map(([a,b,c])=>'<a href="#'+c+'"><small>'+a+'</small>'+b+'</a>').join('')+'</div><div class="buttons">'+button('#return','Возвращение с войны')+button('#help','Нужна помощь')+'</div></section>'}
function path(){return '<section class="wrap">'+intro('Пять частей · 17 глав','От сына до отца','Можно идти по порядку или выбрать вопрос, с которым ты пришёл. Семья, отцовство и карьера у каждого складываются по-своему.')+'<label><input id="search" type="search" placeholder="Поиск по главам и книгам" aria-label="Поиск по главам и книгам"></label><div id="results">'+contents()+'</div></section>'}
function contents(){return groups.map(([a,b,c])=>'<div class="group"><div><small>'+a+'</small><h3>'+b+'</h3></div><div>'+list(c.split(' ').map(i=>D[i]))+'</div></div>').join('')}
function bookPage(){return '<section class="wrap">'+intro('Книги и исследования','Библиотека','Под каждой книгой — короткое эссе о выбранной сцене. Если произведение встречается дважды, в каждой главе оно открывается с другой стороны.')+'<div class="tab"><a href="#books">Литература</a><a href="#sources">Исследования и источники</a></div><input type="search" aria-label="Поиск по библиотеке" id="lib" placeholder="Автор, название или тема"><div id="shelves" class="grid shelf">'+shelves(all,true)+'</div></section>'}
function sources(){return '<section class="wrap">'+intro('Библиотека','Источники','В каждой главе художественная сцена служит поводом для размышления. Научные сведения и рекомендации можно сверить отдельно по ссылкам ниже.')+'<div class="buttons">'+button('#books','К художественной литературе')+'</div>'+help+all.filter(d=>d.refs.length).map(d=>'<div class="notes"><h3><a href="#'+d.id+'">'+d.title+'</a></h3>'+refs(d)+'</div>').join('')+'</section>'}
function read(d){
let n=ids.indexOf(d.id),next=D[ids[n+1]],g=groups.find(g=>g[2].split(' ').includes(d.id)),med=['low','pause','return','genes','hormones','move'].includes(d.id)
return '<div class="progress"></div><article class="reader">'+intro('<a href="#path">'+g[1]+'</a> · '+(n+1)+' / 17',d.title,d.lead)+'<div class="tools"><a href="#path">Оглавление</a><button id="mark">Сохранить главу</button><div><button id="less" aria-label="Уменьшить шрифт">А−</button> <button id="more" aria-label="Увеличить шрифт">А+</button></div></div>'+(d.id==='low'?'<a class="hint" href="#help">Если сейчас есть опасность для жизни</a>':'')+'<div class="text">'+d.html+'</div>'+(med?help:'')+'<h2>С чего читать</h2><div class="shelf">'+shelves([d])+'</div>'+(d.refs.length?'<div class="notes"><small>Источники главы</small>'+refs(d)+'</div>':'')+'<div class="buttons">'+button('#practice','Записать мысль')+button('#books','Библиотека')+'</div><a class="next" href="#'+(next?.id||'start')+'"><div><span>'+(next?'Следующая глава':'Вернуться в начало')+'</span>'+(next?.title||'Курс на Итаку')+'</div></a></article>'}
function practice(){return '<section class="wrap">'+intro('Тетрадь','Что в моей власти?','Выбери один эпизод сегодняшнего дня. Запиши, что произошло, и посмотри, какая часть истории появилась уже в твоих мыслях.')+'<form><label>Что увидел бы со стороны другой человек?<textarea required placeholder="Мне отказали после собеседования."></textarea></label><label>Как я это истолковал?<textarea required placeholder="Я решил, что слишком поздно начинать."></textarea></label><label>Что мне дорого в этой истории?<textarea required placeholder="Возможность самому зарабатывать на жизнь."></textarea></label><label>Что и когда я могу сделать, учитывая свои силы?<textarea required placeholder="После завтрака попрошу отзыв о тестовом задании."></textarea></label><p class="hint">Записи не отправляются на сервер. При переходе в другой раздел они исчезнут.</p><div class="buttons"><button type="submit" class="btn primary">Собрать запись</button><button type="reset">Очистить</button></div><output></output><button hidden id="download" type="button">Скачать запись в TXT</button></form><h2>Другие практики автора</h2><div class="notes"><a href="https://thejourneytooneself.vercel.app/">Путь к себе · знакомство с ценностями</a><a href="https://laboratoriya-myshleniya.vercel.app/socrates">Лаборатория мышления · сократический диалог</a><a href="https://gexoflex-smer.vercel.app/">СМЭР · ситуация, мысль, эмоция и реакция</a></div>'+help+'</section>'}
function about(){return '<section class="wrap">'+intro('Об авторе','Юрий Ефименко','Пишу прозу и стихи. Меня занимает расстояние между добрым намерением и тем, что действительно изменилось в жизни другого человека.')+'<div class="notes"><p>В «Маленькой Итаке» этот вопрос достался адвокату. Здесь его можно задать самому себе в роли сына, брата, друга, отца или хозяина дома. У каждой роли есть пределы. И у человека остаётся жизнь за пределами всех его ролей.</p><br><p>«Курс на Итаку» — мужская часть моего авторского проекта I’m on my way. Сцены в эссе художественные. Их можно оспорить, сравнить со своей историей и прочесть книги иначе.</p><a href="'+base+'">Личный сайт · I’m on my way</a><a href="'+base+'#literature">Проза и статьи</a><a href="'+base+'#poems">Стихотворения</a><a href="'+base+'#contact">Связаться со мной</a></div>'+help+'</section>'+sea}
function support(){return '<section class="reader">'+intro('Помощь','Если сейчас тяжело','Можно начать с одной фразы. «Мне сейчас небезопасно оставаться одному. Побудь со мной и помоги вызвать помощь».')+'<div class="text"><h2>Когда опасность рядом</h2><p>Если есть риск причинить вред себе или другому, уже приняты опасные вещества или нужна срочная медицинская помощь, в Украине звони <a href="tel:112">112</a> или <a href="tel:103">103</a>. В других странах используй местный экстренный номер. Перейди в безопасное место, отойди от опасных предметов и по возможности оставайся с человеком, которому доверяешь.</p><h2>Если трудно справляться с обычным днём</h2><p>Обратись к семейному врачу или специалисту по психическому здоровью. Можно заранее записать, что изменилось со сном, аппетитом, силами, как давно и насколько это мешает жить. Если трудно говорить, покажи запись. Попроси близкого помочь с записью на приём.</p><p>Автор не имеет медицинской лицензии. Эти тексты не заменяют диагностику и лечение. Не меняй препараты или дозы по материалам сайта.</p></div><div class="notes">'+refs(D.low)+'</div>'+button('#low','Когда на ответ нет сил')+'</section>'}
const menu=$('#menu'),nav=$('nav')
menu.onclick=()=>menu.setAttribute('aria-expanded',nav.classList.toggle('open'))
function resize(n){let s=Math.min(30,Math.max(17,n));document.body.style.setProperty('--size',s+'px');save('size',s)}
function draw(){
nav.classList.remove('open');menu.setAttribute('aria-expanded','false')
const id=location.hash.slice(1),d=ids.includes(id)?D[id]:null,views={path,books:bookPage,sources,practice,about,help:support,choose,start:home,season:path}
page.innerHTML=d?read(d):(Object.hasOwn(views,id)?views[id]:home)()
document.title=(d?.title||$('h1')?.textContent||'Курс на Итаку')+' · Юрий Ефименко'
scrollTo(0,0)
if(typeof SEO_ROUTES !== 'undefined'){
  page.querySelectorAll('a[href^="#"]').forEach(a=>{
    const id=a.getAttribute('href').slice(1);
    if(SEO_ROUTES.chapter[id]) a.setAttribute('href',SEO_ROUTES.chapter[id]);
    else if(id==='books') a.setAttribute('href','/biblioteka/');
  });
}
if(d){
if(get('size'))resize(+get('size'))
for(let [key,v] of [['less',-1],['more',1]])$('#'+key).onclick=()=>resize(parseFloat(getComputedStyle($('.text')).fontSize)+v*2)
$('#mark').onclick=()=>$('#mark').textContent=save('last',id)?'Глава сохранена':'Хранение недоступно'
if(get('last')===id)$('#mark').textContent='Глава сохранена'
}
if($('#search'))$('#search').oninput=e=>{let q=e.target.value.trim().toLowerCase();$('#results').innerHTML=q?(list(all.filter(d=>[d.title,d.lead,d.html,d.books].join(' ').toLowerCase().includes(q)))||'Совпадений нет. Попробуй другое слово.'):contents()}
if($('#lib'))$('#lib').oninput=e=>{$('#shelves').innerHTML=shelves(all.map(d=>({...d,books:d.books.filter(b=>[d.title,d.lead,...b].join(' ').toLowerCase().includes(e.target.value.trim().toLowerCase()))})),true)||'Ничего не нашлось. Попробуй фамилию автора.'}
let f=$('form')
if(f){let out=$('output'),dl=$('#download');f.onsubmit=e=>{e.preventDefault();out.textContent=[...f.querySelectorAll('textarea')].map((el,i)=>['Событие','Моё толкование','Что важно','Мой шаг'][i]+'\n'+el.value.trim()).join('\n\n');dl.hidden=false};f.oninput=f.onreset=()=>{out.textContent='';dl.hidden=true};dl.onclick=()=>{let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([out.textContent],{type:'text/plain;charset=utf-8'}));a.download='itaka.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)}}
}
window.onhashchange=()=>{if(popup.open)popup.close();draw()};window.onscroll=()=>{let p=$('.progress');if(p)p.style.width=100*scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)+'%'};draw()

/* ═══ ОФОРМЛЕНИЕ «ЖУРНАЛ» (основное с v2.39; до этого эксперимент) ═══
   Слой оформления по референсам рассказчика (ноябрь 2026): тёмный готический
   журнал — арки и рамки с искрами, раскрытая книга на пергаменте, ящик каталога
   с вкладками и полкой записей. Текст страниц не меняет: только оборачивает
   готовые узлы в контейнеры и добавляет интерфейс (рамки, вкладки, полку).
   Переключатель «Журнал / Прежний» в шапке; выбор помнится в localStorage. */
(function(){
var ROOT=document.documentElement,KEY='kn-ui';
function ls(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v);}catch(e){return null;}}
function on(){return ROOT.getAttribute('data-ui')==='grim';}
function hpath(){return location.hash.replace(/^#\/?/,'').replace(/\?.*$/,'');}
function kind(){var h=hpath();if(h===''||/^(world|cons|tools|cats)$/.test(h))return 'home';
  if(/^cat\//.test(h))return 'list';if(/^(tool|pc|coterie|player|master|admin)\//.test(h))return 'work';
  if(/^[\w-]+\/[\w-]+$/.test(h))return 'note';return 'other';}
function catOfRoute(r){for(var i=0;i<CATS.length;i++)if(CATS[i].route===r)return CATS[i];return null;}
function entryOf(href){var m=/^#\/([\w-]+)\/([\w-]+)/.exec(href||'');if(!m)return null;var c=catOfRoute(m[1]);if(!c)return null;
  for(var i=0;i<c.arr.length;i++)if(c.arr[i].id===m[2])return {c:c,x:c.arr[i]};return null;}
function el(tag,cls,html){var e=document.createElement(tag);if(cls)e.className=cls;if(html!=null)e.innerHTML=html;return e;}
var GX_ICONS='%%ICONS%%';
var GX_IC={clans:'gx-shield',disciplines:'gx-eye',rituals:'gx-ritual',predators:'gx-claw',merits:'scales',loresheets:'book',sects:'gx-banner',players:'gx-chalice',people:'gx-cameo',places:'tower',domains:'gx-map',threats:'gx-stake',items:'gx-key',
  bp:'gx-drop',resonance:'gx-flask',compulsions:'gx-chain',court:'crown',boons:'gx-scroll',web:'gx-web',lineage:'gx-tree',masq:'gx-mask',chron:'moon'};
function art(id,cls){try{var n=GX_IC[id];if(n&&window.RD_TEST&&RD_TEST.engrave){if(!art.ok){Object.assign(RD_TEST.GART,GX_ICONS);art.ok=1;}
  var h=RD_TEST.engrave(n,'#D9B76A','#1A140F');if(h)return '<span class="gx-ic '+(cls||'')+'" aria-hidden="true">'+h+'</span>';}}catch(e){}return '';}
var GX_A={shroudR:'%%SHROUDR%%',shroud:'%%SHROUD%%',litho:'%%LITHO%%'};
try{ROOT.style.setProperty('--gx-shroud','url("'+GX_A.shroud+'")');ROOT.style.setProperty('--gx-shroud-r','url("'+GX_A.shroudR+'")');}catch(e){}
var NAMEIX=null;
function byName(n){if(!NAMEIX){NAMEIX={};try{CATS.forEach(function(c){c.arr.forEach(function(x){if(!NAMEIX[x.name])NAMEIX[x.name]={c:c,x:x};});});}catch(e){}}
  n=String(n||'').replace(/^☾\s*/,'').trim();return NAMEIX[n]||null;}
function shroudHtml(){return '<span class="gx-shroud" aria-hidden="true"></span>';}
function hashN(s){var h=0;s=String(s);for(var i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))|0;return Math.abs(h);}
function mono(name){var s=String(name||'').replace(/^[«"„]+/,'');return esc(s.charAt(0)||'·');}
function frame(x,c){
  var img=x&&x.img?'<img src="'+esc(x.img)+'" alt="" loading="lazy"'+(x.imgPos?' style="object-position:'+esc(x.imgPos)+'"':'')+' onerror="this.remove()">':'';
  return '<span class="gx-frame'+(img?' has':'')+'" aria-hidden="true"><span class="gx-mono">'+mono(x&&x.name)+'</span>'+img+(x&&x.dead&&img?shroudHtml():'')+'<i class="s1"></i><i class="s2"></i></span>';}

/* — титул: арка с артом справа от заголовка (ref: арки с искрами) — */
function home(app){
  var hero=app.querySelector('.hero .wrap');
  if(hero&&!hero.querySelector('.gx-arch')){
    var hx=null;try{for(var i=0;i<PEOPLE.length;i++)if(PEOPLE[i].id==='hecate'){hx=PEOPLE[i];break;}}catch(e){}
    var a=el('div','gx-arch');a.setAttribute('aria-hidden','true');
    a.innerHTML='<span class="rays"></span><span class="arc">'+(hx&&hx.img?'<img src="'+esc(hx.img)+'" alt="" style="object-position:50% 22%" onerror="this.remove()">':'')+'</span><i class="s1"></i><i class="s2"></i><i class="s3"></i>';
    hero.appendChild(a);}
  var d=app.querySelector('section.u-pb0 .defs');if(d)d.classList.add('gx-tome');
  var first=true;try{first=!sessionStorage.getItem('gx-icd');sessionStorage.setItem('gx-icd','1');}catch(e){}
  [].forEach.call(app.querySelectorAll('a.cat'),function(a,i){if(a.querySelector('.gx-ic'))return;var m=/^#\/(?:cat|tool)\/([\w-]+)/.exec(a.getAttribute('href')||'');if(!m)return;
    var h=art(m[1],'ico'+(first?' draw':''));if(!h)return;var o=a.querySelector('svg.ico');if(o)o.remove();a.insertAdjacentHTML('afterbegin',h);
    var g=a.querySelector('.gx-ic');if(g)g.style.setProperty('--gd',(i*90)+'ms');});
}

/* — списки: портреты в рамках с табличкой (ref: «Team») — */
function list(app){
  atlas(app);
  [].slice.call(app.querySelectorAll('.god-card')).forEach(function(card){
    if(card.querySelector('.gx-frame'))return;
    var e=entryOf(card.getAttribute('href')),h3=card.querySelector('h3');
    var x=e?e.x:{name:h3?h3.textContent:''};
    card.insertAdjacentHTML('afterbegin',frame(x));
    if(e&&e.x.img)card.classList.add('gx-img');
  });
}


/* — локации: атлас-путеводитель по районам — */
var BORO='%%BORO%%';
function atlas(app){
  if(!/^cat\/places$/.test(hpath()))return;
  [].forEach.call(app.querySelectorAll('.ltree:not(.gx-atlas)'),function(t){t.classList.add('gx-atlas');
    [].forEach.call(t.querySelectorAll('.lrow.area'),function(r){var nm=r.querySelector('.nm'),k=nm?nm.textContent.trim().toUpperCase():'',c=BORO[k];
      var st=c?'background-image:url("'+GX_A.litho+'");background-size:440px 282px;background-position:'+(-(c[0]/1000*440-45)).toFixed(1)+'px '+(-(c[1]/640*282-45)).toFixed(1)+'px':'';
      r.insertAdjacentHTML('afterbegin','<span class="gx-lens" aria-hidden="true" style=\''+st+'\'></span>');});
    [].forEach.call(t.querySelectorAll('a.lrow, div.lrow:not(.area)'),function(r){if(r.querySelector('.gx-th'))return;var e=entryOf(r.getAttribute('href')),x=e?e.x:null,nm=r.querySelector('.nm');
      r.insertAdjacentHTML('afterbegin','<span class="gx-th'+(x&&x.img?' has':'')+'" aria-hidden="true"><span class="gx-mono">'+mono(x?x.name:(nm?nm.textContent:''))+'</span>'+(x&&x.img?'<img src="'+esc(x.img)+'" alt="" loading="lazy" style="object-position:'+esc(x.imgPos||'50% 40%')+'" onerror="this.remove()">':'')+'</span>');});
  });
}

/* — запись: ящик каталога (ref: «Journal — The Casebook») — */
function railHtml(cur){
  var notes=0,all=0;
  var items=CATS.map(function(c){var n=c.arr.length,g=0;try{g=ghostCount(c)||0;}catch(e){}
    notes+=n;all+=n+g;
    return '<a href="#/cat/'+c.id+'"'+(c===cur?' class="on" aria-current="true"':'')+' style="--c:'+c.c+'">'+(art(c.id,'gx-ri')||icon(c.ico,'gx-ri'))+
      '<span class="nm">'+esc(c.name)+'</span><span class="ct">'+n+(g?'<small>/'+(n+g)+'</small>':'')+'</span></a>';}).join('');
  var pct=all?Math.round(notes*100/all):0;
  return '<div class="gx-rail-h">Архив</div><nav class="gx-rail-l">'+items+'</nav>'+
    '<div class="gx-tally"><span>Заметок написано</span><b>'+notes+' / '+all+'</b><span>Готовность</span><b>'+pct+'%</b><i style="--p:'+pct+'%"></i></div>';
}
function shelfHtml(c,x){
  var arr=c.arr,i=arr.indexOf(x);
  var cards=arr.map(function(y){return '<a class="gx-sc'+(y===x?' on':'')+(y.dead?' dead':'')+'" href="#/'+c.route+'/'+y.id+'"'+(y===x?' aria-current="page"':'')+'>'+frame(y)+
    '<b>'+esc(y.name)+'</b><span>'+esc(numOf(arr,y))+'</span></a>';}).join('');
  return '<div class="gx-shelf-h"><span>'+esc(c.name)+'</span><small>'+(i+1)+' из '+arr.length+'</small></div>'+
    '<div class="gx-shelf-row"><button type="button" class="gx-arr l" aria-label="Листать назад">‹</button><div class="gx-shelf-in">'+cards+'</div><button type="button" class="gx-arr r" aria-label="Листать вперёд">›</button></div>';
}
function note(app){
  var w=app.querySelector(':scope > .wrap');if(!w||w.querySelector('.gx-desk'))return;
  var jc=w.querySelector(':scope > .jcard');if(!jc)return;
  var e=entryOf('#/'+hpath());
  w.classList.add('gx-note');
  var desk=el('div','gx-desk'),rail=el('aside','gx-rail'),main=el('div','gx-main'),tabs=el('nav','gx-tabs'),
      book=el('div','gx-book'),L=el('div','gx-left'),R=el('div','gx-right');
  tabs.setAttribute('aria-label','Части записи');
  var kids=[].slice.call(w.children),seenJ=false;
  kids.forEach(function(k){
    if(k.matches('a.back,.gmtog'))return;
    if(!seenJ){L.appendChild(k);if(k===jc)seenJ=true;}else R.appendChild(k);
  });
  book.appendChild(L);book.appendChild(R);
  main.appendChild(tabs);main.appendChild(book);
  if(e){rail.innerHTML=railHtml(e.c);var sh=el('div','gx-shelf');sh.innerHTML=shelfHtml(e.c,e.x);main.appendChild(sh);}
  desk.appendChild(rail);desk.appendChild(main);w.appendChild(desk);
  /* вкладки — страницы записи: каждая часть открывается отдельно (досье, записи, связи, граф, музыка, упоминания) */
  var PG={'Связи':'ties','Положение среди Сородичей':'ties','Граф связей':'graph','Музыка':'music','Упоминания':'ment'},have={};
  [].forEach.call(R.children,function(ch){var sec=ch.matches('section.sec')?ch:ch.querySelector('section.sec');var h=sec&&sec.querySelector('.sec-head h2'),t=h?h.textContent.trim():'';
    var pg=PG[t]||'notes';ch.setAttribute('data-pg',pg);have[pg]=1;});
  var T=[['Досье','dossier'],['Записи','notes'],['Связи','ties'],['Граф','graph'],['Музыка','music'],['Упоминания','ment']].filter(function(t){return t[1]==='dossier'||have[t[1]];});
  tabs.setAttribute('role','tablist');
  function wide(){return innerWidth>=1100;}
  function show(pg,scroll){desk.setAttribute('data-pg',pg);
    [].forEach.call(tabs.children,function(x){var o=x.getAttribute('data-pg')===pg||(pg==='dossier'&&wide()&&x.getAttribute('data-pg')==='notes');x.classList.toggle('on',o);x.setAttribute('aria-selected',o?'true':'false');});
    if(pg==='graph'){try{[].forEach.call(R.querySelectorAll('[id^="lweb"]'),function(d){if(typeof localWebRender==='function')localWebRender(d.id);});}catch(e){}}
    if(scroll){var y=tabs.getBoundingClientRect().top;if(y<60||y>innerHeight*.6)scrollTo({top:Math.max(0,y+scrollY-70),behavior:'auto'});}
    stick(L);}
  T.forEach(function(t){var b=el('button','',esc(t[0]));b.type='button';b.setAttribute('role','tab');b.setAttribute('data-pg',t[1]);
    b.addEventListener('click',function(){show(t[1]==='dossier'&&wide()?'notes':t[1],true);});tabs.appendChild(b);});
  var secs=[].slice.call(R.querySelectorAll('section.sec'));
  show(wide()?'notes':'dossier',false);
  /* виджеты с зашитыми тёмными цветами — тёмной вклейкой в книге */
  secs.forEach(function(s){if(s.querySelector('.web,.mn,.kg-top,canvas'))s.classList.add('gx-plate');});
  /* полка: прокрутка к текущей карточке и стрелки */
  var inn=main.querySelector('.gx-shelf-in');
  if(inn){var cur=inn.querySelector('.on');if(cur)inn.scrollLeft=Math.max(0,cur.offsetLeft-inn.clientWidth/2+cur.offsetWidth/2);
    [].forEach.call(main.querySelectorAll('.gx-arr'),function(b){b.addEventListener('click',function(){inn.scrollBy({left:(b.classList.contains('l')?-1:1)*inn.clientWidth*.8,behavior:'smooth'});});});}
  try{[].forEach.call(R.querySelectorAll('[id^="lweb"]'),function(d){if(typeof localWebRender==='function')localWebRender(d.id);});}catch(e){}
  mechNote(app,e);
  stick(L);setTimeout(function(){stick(L);},400);setTimeout(function(){stick(L);},1500);
  [].forEach.call(L.querySelectorAll('img'),function(im){if(!im.complete)im.addEventListener('load',function(){stick(L);});});
}
function stick(L){if(!L)return;var fit=L.offsetHeight<innerHeight-100&&innerWidth>=1100;L.classList.toggle('gx-stick',fit);}

/* ═══ СХЕМЫ (вторая итерация): свиток, доска расследования, литография, шкала Пристли ═══ */
function med(name,big){
  var e=byName(name),x=e?e.x:null,img=x&&x.img?'<img src="'+esc(x.img)+'" alt="" loading="lazy" style="object-position:'+esc(x.imgPos||'50% 20%')+'" onerror="this.remove()">':'';
  return '<span class="gx-med'+(img?' has':'')+(big?' big':'')+(x&&x.dead?' dead':'')+(!name?' gx-vac':'')+'" aria-hidden="true"><span class="gx-mono">'+(name?mono(name):'')+'</span>'+img+(x&&x.dead&&img?'<span class="gx-shroud gx-shr-r" aria-hidden="true"></span>':'')+'</span>';}
/* — свиток с медальонами: Двор, ячейки, иерархии кланов — */
function roll(app){
  [].forEach.call(app.querySelectorAll('.court:not(.gx-roll)'),function(ct){
    ct.classList.add('gx-roll');
    [].forEach.call(ct.querySelectorAll(':scope > .row'),function(row,ri){
      row.classList.add(ri===0?'gx-r1':'gx-rn');
      [].forEach.call(row.querySelectorAll(':scope > .seat'),function(st){
        var links=[].slice.call(st.querySelectorAll('.ho .wiki')),ho=st.querySelector('.ho');
        if(links.length&&ho){ho.classList.add('gx-whos');var n=links.length,cols=n<=3?n:Math.min(4,Math.ceil(n/2));if(n>2)st.classList.add('gx-many');ho.style.setProperty('--cols',String(cols));st.setAttribute('data-u',String(cols));
          links.forEach(function(a){var u=document.createElement('span');u.className='gx-who';a.parentNode.insertBefore(u,a);u.insertAdjacentHTML('afterbegin',med(a.textContent.trim(),ri===0));u.appendChild(a);});
          [].forEach.call(ho.querySelectorAll(':scope > br'),function(b){b.classList.add('gx-br');});}
        else{st.setAttribute('data-u','1');var meds='<div class="gx-meds">'+med('',ri===0)+'</div>';var ti=st.querySelector('.ti');if(ti)ti.insertAdjacentHTML('afterend',meds);else st.insertAdjacentHTML('afterbegin',meds);}
      });
    });
    [].forEach.call(ct.querySelectorAll(':scope > .row'),function(row){var U=0;[].forEach.call(row.querySelectorAll(':scope > .seat'),function(st){var u=+(st.getAttribute('data-u')||1);U+=u;st.style.setProperty('--u',String(u));});
      row.style.setProperty('--k',String(Math.min(1,4/Math.max(1,U))));row.style.setProperty('--U',String(Math.max(1,U)));row.classList.add('gx-grid');ct._um=Math.max(ct._um||1,U);});
    ct.style.setProperty('--Um',String(ct._um||1));
    rollLines(ct);
  });
}
function rollLines(ct){
  fitTi(ct);
  try{
    [].forEach.call(ct.querySelectorAll('.gx-ln'),function(l){l.remove();});
    var R=ct.getBoundingClientRect();if(!R.width)return;
    var meds=[].slice.call(ct.querySelectorAll('.gx-med'));if(!meds.length)return;
    var pts=meds.map(function(m){var r=m.getBoundingClientRect();return {x:r.left+r.width/2-R.left,y:r.top+r.height/2-R.top,l:r.left-R.left,r:r.right-R.left};});
    var lines={};pts.forEach(function(p){var k=Math.round(p.y/8);(lines[k]=lines[k]||[]).push(p);});
    var ys=Object.keys(lines).map(Number).sort(function(a,b){return a-b;}),cx=R.width/2,frag='';
    function ln(x,y,w,h,c){frag+='<i class="gx-ln'+(c?' '+c:'')+'" style="left:'+x.toFixed(1)+'px;top:'+y.toFixed(1)+'px;width:'+w.toFixed(1)+'px;height:'+h.toFixed(1)+'px"></i>';}
    var y0=lines[ys[0]][0].y,y1=lines[ys[ys.length-1]][0].y;
    if(ys.length>1)ln(cx-1.5,y0,3,y1-y0,'v');
    ys.forEach(function(k){var L=lines[k],a=Math.min(cx,Math.min.apply(null,L.map(function(p){return p.x;}))),b=Math.max(cx,Math.max.apply(null,L.map(function(p){return p.x;})));
      if(b-a>2)ln(a,L[0].y-1.5,b-a,3,'h');});
    ct.insertAdjacentHTML('afterbegin',frag);
  }catch(e){}
}
function wordW(t){var max=0;try{var w=document.createTreeWalker(t,NodeFilter.SHOW_TEXT),n,r=document.createRange();
    while((n=w.nextNode())){var re=/\S+/g,m;while((m=re.exec(n.nodeValue))){r.setStart(n,m.index);r.setEnd(n,m.index+m[0].length);max=Math.max(max,r.getBoundingClientRect().width);}}}catch(e){}return max;}
function avail(t){var cs=getComputedStyle(t);return t.clientWidth-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight);}
function shrink(t){var fs=parseFloat(getComputedStyle(t).fontSize),n=0;while(wordW(t)>avail(t)+.5&&fs>7.5&&n<10){fs-=.5;n++;t.style.setProperty('font-size',fs+'px','important');}return wordW(t)<=avail(t)+.5;}
function fitTi(ct,keep){try{
  [].forEach.call(ct.querySelectorAll('.row.gx-grid'),function(row){
    var tis=[].slice.call(row.querySelectorAll(':scope > .seat > .ti'));
    if(keep&&!tis.some(function(t){return wordW(t)>avail(t)+.5;}))return;
    row.classList.remove('gx-stag');tis.forEach(function(t){t.style.fontSize='';});
    var ok=tis.every(shrink);
    if(!ok&&tis.length>1){row.classList.add('gx-stag');
      [].forEach.call(row.querySelectorAll(':scope > .seat'),function(st,i){st.classList.toggle('gx-up',i%2===0);});
      tis.forEach(function(t){t.style.fontSize='';shrink(t);});}
  });}catch(e){}}
function rollAll(){[].forEach.call(document.querySelectorAll('.court.gx-roll'),rollLines);}
/* — родословная тем же свитком — */
function lineage(app){
  if(!/^tool\/lineage/.test(hpath()))return;
  [].forEach.call(app.querySelectorAll('.ltree:not(.gx-lroll)'),function(t){
    t.classList.add('gx-lroll');
    [].forEach.call(t.querySelectorAll('.lrow'),function(r){var nm=r.querySelector('.nm');if(!nm||r.querySelector('.gx-med'))return;
      r.insertAdjacentHTML('afterbegin',med(nm.textContent,false));});
  });
}
/* — доска расследования: граф связей записи — */
var SVGNS='http://www.w3.org/2000/svg';
function boardWeb(app){
  [].forEach.call(app.querySelectorAll('.web svg:not([data-gx])'),function(svg){
    svg.setAttribute('data-gx','1');var web=svg.closest('.web');if(web)web.classList.add('gx-board');
    var labels=[];
    [].forEach.call(svg.querySelectorAll('g.node'),function(g){
      var t=g.querySelector(':scope > text');if(!t)return;var name=t.textContent,e=byName(name),x=e?e.x:null,me=g.classList.contains('me');
      var shapes=[].filter.call(g.children,function(c){return c.tagName!=='text';});
      var main=shapes[shapes.length-1],col=main?(main.getAttribute('fill')==='#0B090C'?main.getAttribute('stroke'):main.getAttribute('fill')):'#B3262A';
      var ghost=main&&main.getAttribute('stroke-dasharray'),note=main&&main.tagName==='rect';
      shapes.forEach(function(c){c.classList.add('gx-orig');});
      var rot=((hashN(name)%9)-4)*.9,k=me?1.45:1,w=34*k,h=42*k,html='';
      if(x&&x.img){
        html+='<rect class="pol" x="'+(-w/2)+'" y="'+(-h/2)+'" width="'+w+'" height="'+h+'" rx="1"/>'+
          '<image href="'+esc(x.img)+'" x="'+(-w/2+3*k)+'" y="'+(-h/2+3*k)+'" width="'+(w-6*k)+'" height="'+(h-11*k)+'" preserveAspectRatio="xMidYMin slice"/>';
        if(x.dead)html+='<image class="shr" href="'+GX_A.shroud+'" x="'+(-w/2+3*k)+'" y="'+(-h/2+3*k)+'" width="'+(w-6*k)+'" height="'+(h-11*k)+'" preserveAspectRatio="none"/>';
      }else if(note){
        html+='<rect class="memo" x="'+(-w/2)+'" y="'+(-h/2+8)+'" width="'+w+'" height="'+(h-14)+'" style="--mc:'+col+'"/><text class="mono" y="'+(5)+'">'+esc(mono(name))+'</text>';
      }else{
        html+='<rect class="'+(ghost?'scrap':'card')+'" x="'+(-w/2)+'" y="'+(-h/2+4)+'" width="'+w+'" height="'+(h-8)+'"/><text class="mono" y="'+(6)+'">'+(ghost?'?':esc(mono(name)))+'</text>';
      }
      if(me)html+='<ellipse class="mark" rx="'+(w*.95)+'" ry="'+(h*.78)+'" transform="rotate(-8)"/>';
      html+='<circle class="pin" cy="'+(-h/2+2)+'" r="'+(3.6*k)+'" style="fill:'+(col||'#B3262A')+'"/><circle class="pinhl" cx="'+(-1*k)+'" cy="'+(-h/2+1)+'" r="'+(1.1*k)+'"/>';
      var gg=document.createElementNS(SVGNS,'g');gg.setAttribute('class','gxp');gg.setAttribute('transform','rotate('+rot.toFixed(1)+')');gg.innerHTML=html;
      g.insertBefore(gg,t);
      t.setAttribute('y',String(h/2+13));t.classList.add('gxl');labels.push([g,t]);
    });
    labels.forEach(function(p){try{var L=p[1].getComputedTextLength()||p[1].textContent.length*7,y=+p[1].getAttribute('y');
      var r=document.createElementNS(SVGNS,'rect');r.setAttribute('class','tag');r.setAttribute('x',String(-L/2-5));r.setAttribute('y',String(y-12));r.setAttribute('width',String(L+10));r.setAttribute('height','16');
      p[0].insertBefore(r,p[1]);}catch(e){}});
  });
}
/* — доска расследования: граф групп «Связи и узы» — */
function boardGroups(app){
  [].forEach.call(app.querySelectorAll('#kg-stage svg:not([data-gx])'),function(svg){
    svg.setAttribute('data-gx','1');var st=svg.closest('#kg-stage');if(st)st.classList.add('gx-board');
    [].forEach.call(svg.querySelectorAll('g.node'),function(g){var r=g.querySelector(':scope > rect');if(!r)return;
      var x=+r.getAttribute('x'),y=+r.getAttribute('y'),w=+r.getAttribute('width'),h=+r.getAttribute('height'),cx=x+w/2,cy=y+h/2,name=(g.querySelector('text')||{}).textContent||'';
      g.setAttribute('transform','rotate('+(((hashN(name)%7)-3)*.6).toFixed(1)+' '+cx.toFixed(1)+' '+cy.toFixed(1)+')');
      var pin=document.createElementNS(SVGNS,'g');pin.setAttribute('class','gxpin');
      pin.innerHTML='<circle cx="'+(cx+.8)+'" cy="'+(y+5)+'" r="5.6" class="psh"/><circle cx="'+cx+'" cy="'+(y+3)+'" r="5.2" class="pin"/><circle cx="'+(cx-1.6)+'" cy="'+(y+1.4)+'" r="1.6" class="pinhl"/>';
      g.appendChild(pin);});
    [].forEach.call(svg.querySelectorAll('g.elab'),function(g){g.classList.add('gx-tagc');});
  });
}
/* — карта доменов: литография — */
function litho(app){
  [].forEach.call(app.querySelectorAll('#mapsvg:not([data-gx])'),function(svg){svg.setAttribute('data-gx','1');
    var im=svg.querySelector(':scope > image');if(im){im.setAttribute('data-orig',im.getAttribute('href'));im.setAttribute('href',GX_A.litho);im.setAttribute('opacity','1');}
    var m=svg.closest('.map');if(m)m.classList.add('gx-litho');});
}
/* — шкала Пристли: века, десятилетия, события и десятилетия-полосы — */
function yearsOf(s){s=String(s||'');var m=/(\d{4})(?:\s*[–-]\s*(\d{4}))?(-е)?/.exec(s);if(!m)return null;var a=+m[1];
  if(m[2])return [a,+m[2]];if(m[3])return [a,a+(a%100===0?99:9)];return [a,a];}
function priHtml(items,opt){
  opt=opt||{};var now=new Date().getFullYear(),ys=[];items.forEach(function(i){ys.push(i.y[0],i.y[1]);});if(!ys.length)return '';
  var a=Math.floor((Math.min.apply(null,ys)-15)/50)*50,b=Math.max(now,Math.ceil((Math.max.apply(null,ys)+5)/50)*50);if(b-a<100)a=b-100;
  function X(y){return ((y-a)/(b-a)*100).toFixed(3)+'%';}
  var ax='',dec='';for(var y=a;y<=b;y+=10){var maj=y%50===0;dec+='<i class="'+(y%100===0?'c':maj?'m':'d')+'" style="left:'+X(y)+'"></i>';if(maj)ax+='<span style="left:'+X(y)+'">'+y+'</span>';}
  var sorted=items.slice().sort(function(p,q){return p.y[0]-q.y[0];}),lanes=[],chW=opt.w||760,html='';
  sorted.forEach(function(it){var x0=(it.y[0]-a)/(b-a),x1=(it.y[1]-a)/(b-a),lw=opt.labels?(it.t.length*6.8+26)/chW:0.05,st=x0-0.004,end=Math.max(x1,x0)+lw,ln=0;
    if(end>0.985){it.flip=true;st=x0-lw;end=x0+0.012;}
    function free(L){return (lanes[L]||[]).every(function(r){return end<=r[0]||st>=r[1];});}
    while(!free(ln))ln++;(lanes[ln]=lanes[ln]||[]).push([st,end]);it.ln=ln;});
  var nl=Math.max(1,lanes.length);
  sorted.forEach(function(it){var span=it.y[1]>it.y[0];
    var inner=(span?'<b class="bar" style="width:'+((it.y[1]-it.y[0]+1)/(b-a)*100).toFixed(3)+'cqw"></b>':'<b class="dia"></b>')+
      (opt.labels?'<span class="lb">'+esc(it.t)+'</span>':'<span class="no">'+it.n+'</span>');
    var cls='ev'+(span?' span':'')+(it.ghost?' ghost':'')+(it.flip?' flip':'');
    var st=' style="left:'+X(it.y[0])+';top:'+(14+it.ln*30)+'px"';
    html+=it.href?'<a class="'+cls+'" href="'+esc(it.href)+'"'+st+' title="'+esc(it.t+' · '+it.yl)+'">'+inner+'</a>':'<span class="'+cls+'"'+st+' title="'+esc(it.t+' · '+it.yl)+'">'+inner+'</span>';});
  return '<div class="gx-pri'+(opt.labels?' wide':'')+'" aria-hidden="'+(opt.labels?'false':'true')+'"><div class="pri-in"><div class="pri-grid">'+dec+'</div>'+
    '<div class="pri-ev" style="height:'+(nl*30+20)+'px">'+html+'<i class="now" style="left:'+X(now)+'"></i></div><div class="pri-ax">'+ax+'</div></div></div>';
}
function priestley(app){
  [].forEach.call(app.querySelectorAll('ul.tl:not([data-gx])'),function(ul){ul.setAttribute('data-gx','1');
    var items=[];[].forEach.call(ul.children,function(li,i){var b=li.querySelector('b'),y=b&&yearsOf(b.textContent);if(y)items.push({y:y,n:i+1,t:b.textContent,yl:b.textContent});});
    if(!items.length)return;ul.classList.add('gx-tln');ul.insertAdjacentHTML('beforebegin',priHtml(items));});
  if(/^cat\/loresheets$/.test(hpath())&&!app.querySelector('.gx-pri.wide')){
    var items=[];try{LORESHEETS.forEach(function(x){if(x.year!=null)items.push({y:[+x.year,+x.year],t:x.name,yl:String(x.year),href:'#/lore/'+x.id});});
      Object.keys(LORE_YEARS||{}).forEach(function(n){if(!items.some(function(i){return i.t===n;}))items.push({y:[LORE_YEARS[n],LORE_YEARS[n]],t:n,yl:String(LORE_YEARS[n]),ghost:true});});}catch(e){}
    var g=app.querySelector('.gods');if(items.length&&g)g.insertAdjacentHTML('beforebegin',priHtml(items,{labels:true,w:1100}));
  }
}

/* — типы хищника и преимущества: ступени-точки, печати, карточки-таро — */
function dotsWrap(root){
  [].forEach.call(root.querySelectorAll('p,li'),function(p){if(p.querySelector('.gx-sd'))return;var t=p.firstChild;
    while(t&&t.nodeType===1&&/^(B|STRONG|EM|I)$/.test(t.tagName))t=t.firstChild;
    if(!t||t.nodeType!==3)return;var host=t.parentNode;var m=/^(\s*)(•{1,5})(\s*)/.exec(t.nodeValue);if(!m)return;
    var sp=document.createElement('span');sp.className='gx-sd';sp.setAttribute('data-n',String(m[2].length));sp.textContent=m[2];
    t.nodeValue=t.nodeValue.slice(m[1].length+m[2].length);host.insertBefore(sp,t);if(m[1])host.insertBefore(document.createTextNode(m[1]),sp);
    p.classList.add('gx-step');p.setAttribute('data-n',String(m[2].length));});
}
function dotTrack(el){if(!el||el.querySelector('.gx-d'))return;var t=el.textContent;if(!/^[•\-–—\s]+$/.test(t))return;
  el.innerHTML=t.split('').map(function(ch){return ch==='•'?'<i class="gx-d">•</i>':/[-–—]/.test(ch)?'<i class="gx-d sep">'+ch+'</i>':ch;}).join('');}
var GAIN={'Специализация':'spec','Дисциплина':'disc','Достоинство':'merit','Недостаток':'flaw'};
function mechNote(app,e){
  if(!e||!/^(predators|merits)$/.test(e.c.id))return;
  var w=app.querySelector('.gx-note');if(w)w.setAttribute('data-mech',e.c.id);
  [].forEach.call(app.querySelectorAll('.gx-left .strip > div'),function(d){var l=d.querySelector('.l'),v=d.querySelector('.v');if(!l||!v)return;var k=l.textContent.trim();
    d.classList.add('gx-f-'+(k==='Пул охоты'?'pool':k==='Даёт'?'gains':k==='Точки'?'dots':k==='Вид'?'kind':'x'));
    if(k==='Точки')dotTrack(v);
    if(k==='Вид')d.setAttribute('data-kind',/Недостат/.test(v.textContent)?'flaw':'merit');});
  [].forEach.call(app.querySelectorAll('.gx-left .gains li'),function(li){var b=li.querySelector('b');if(b&&GAIN[b.textContent.trim()])li.classList.add('gx-g-'+GAIN[b.textContent.trim()]);});
  dotsWrap(app.querySelector('.gx-right')||app);
}
function mechList(app){
  var m=/^cat\/(predators|merits)$/.exec(hpath());if(!m)return;var c=null;CATS.forEach(function(x){if(x.id===m[1])c=x;});if(!c)return;
  app.querySelector('.wrap')&&app.querySelector('.wrap').setAttribute('data-mech',c.id);
  [].forEach.call(app.querySelectorAll('article.card'),function(a){if(a.querySelector('.gx-tarot-art'))return;a.classList.add('gx-tarot');
    var id=(a.id||'').replace('c-'+c.route+'-',''),x=null;c.arr.forEach(function(y){if(y.id===id)x=y;});
    var kind=x&&x.kind?(/Недостат/.test(x.kind)?'flaw':'merit'):(c.id==='predators'?'pred':'');if(kind)a.setAttribute('data-kind',kind);
    a.insertAdjacentHTML('afterbegin','<span class="gx-tarot-art" aria-hidden="true">'+(x&&x.img?'<img src="'+esc(x.img)+'" alt="" loading="lazy" style="object-position:'+esc(x.imgPos||'50% 30%')+'" onerror="this.remove()">':'<span class="gx-mono">'+mono(x?x.name:a.querySelector('h4').textContent)+'</span>')+'<i class="s1"></i><i class="s2"></i></span>');
    [].forEach.call(a.querySelectorAll('.par dt'),function(dt){if(dt.textContent.trim()==='Точки')dotTrack(dt.nextElementSibling);});
    dotsWrap(a);});
}
function schemes(app){mechList(app);roll(app);lineage(app);boardWeb(app);boardGroups(app);litho(app);priestley(app);}

var busy=false;
function apply(){
  if(busy)return;busy=true;
  try{
    var k=kind();ROOT.setAttribute('data-gk',k);
    if(on()){var app=document.getElementById('app');
      if(app){if(k==='home')home(app);else if(k==='list')list(app);else if(k==='note')note(app);schemes(app);}}
  }catch(e){try{console.warn('Журнал: '+e.message);}catch(_){}}
  setTimeout(function(){busy=false;},0);
}
function toggle(){
  var nw=on()?'old':'grim';ROOT.setAttribute('data-ui',nw);ls(KEY,nw);label();
  try{if(window.RD_TEST&&RD_TEST.decorate)RD_TEST.decorate();}catch(e){}
  try{if(typeof route==='function')route();}catch(e){}
}
var btn;function label(){if(btn){btn.textContent=on()?'Вид: журнал':'Вид: прежний';btn.setAttribute('aria-pressed',on()?'true':'false');}}
ROOT.setAttribute('data-ui',ls(KEY)==='old'?'old':'grim');
function init(){
  try{if(window.RD_TEST&&RD_TEST.GART&&!art.ok){Object.assign(RD_TEST.GART,GX_ICONS);art.ok=1;}}catch(e){}
  try{if(window.RD_TEST&&RD_TEST.decorate)RD_TEST.decorate();}catch(e){}
  try{var l=document.createElement('link');l.rel='stylesheet';
    l.href='https://fonts.googleapis.com/css2?family=Playfair+Display+SC:wght@400;700&family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500;1,600&display=swap';document.head.appendChild(l);}catch(e){}
  var bar=document.querySelector('header.bar');
  if(bar){btn=el('button','gx-toggle');btn.type='button';btn.title='Сравнить с прежним оформлением';btn.addEventListener('click',toggle);
    bar.appendChild(btn);label();}
  var app=document.getElementById('app');
  var mt;if(app&&window.MutationObserver){new MutationObserver(function(){if(busy)return;clearTimeout(mt);mt=setTimeout(apply,40);}).observe(app,{childList:true,subtree:true});}
  addEventListener('hashchange',function(){setTimeout(apply,20);});
  var rt;addEventListener('resize',function(){clearTimeout(rt);rt=setTimeout(function(){stick(document.querySelector('.gx-left'));rollAll();},150);});
  try{document.fonts.ready.then(rollAll);}catch(e){}
  setInterval(function(){if(on()&&!document.hidden)[].forEach.call(document.querySelectorAll('.court.gx-roll'),function(c){var w=String(c.offsetWidth)+'x'+c.offsetHeight;if(c.offsetWidth&&c.dataset.w!==w){c.dataset.w=w;rollLines(c);}else if(c.offsetWidth)fitTi(c,true);});},600);
  try{document.fonts.addEventListener('loadingdone',rollAll);}catch(e){}
  apply();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();

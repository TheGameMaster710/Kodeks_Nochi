(function(){
'use strict';
var RM=false;try{RM=matchMedia('(prefers-reduced-motion: reduce)').matches;}catch(e){}
var ROOT=document.documentElement;

var TH={};
function TH_(key,mode,font,o){TH[key]={key:key,mode:mode,font:font,o:o||{}};}
TH_('home-hero','dark','Playfair Display SC',{sc:'none',fx:'embers',en:'ember',g:'crown'});
TH_('eden','dark','Marck Script',{sc:'club',en:'neon',wp:'curtain',ru:'Marck Script'});
TH_('dossier','light','PT Mono',{sc:'dossier',en:'type',wp:'folder',sk:'dossier'});
TH_('chronicle','light','Old Standard TT',{sc:'chronicle',en:'ink',wp:'ink',sk:'ledger'});
TH_('vitrine','dark','Forum',{sc:'vitrine',en:'engrave',wp:'vitrine',g:'sparrow',sk:'label'});
TH_('city','dark','Oswald',{sc:'street',fx:'rain',en:'sign',wp:'subway'});
TH_('heraldry','dark','Prata',{sc:'banners',en:'stamp',wp:'banner'});
TH_('reference','dark','PT Serif',{sc:'scales',en:'sign',wp:'dots'});
TH_('alley','dark','Oswald',{sc:'alley',fx:'rain',en:'sign',wp:'blood'});
TH_('gallery','dark','Bad Script',{sc:'gallery',en:'ink',wp:'brush'});
TH_('grimoire','dark','Kurale',{sc:'grimoire',en:'stamp',wp:'page'});
TH_('catalog','dark','Playfair Display SC',{sc:'drawer'});
TH_('riot','dark','Oswald',{sc:'riot',fx:'sparks',en:'coal',wp:'flag',ru:'Rubik Burned'});
TH_('ward','light','PT Sans',{sc:'none',en:'sign',wp:'ribbons'});
TH_('reading','dark','Cormorant Garamond',{sc:'none',en:'gilt',wp:'leaves'});

var FAMILY={person:'dossier',player:'dossier',threat:'dossier',lore:'chronicle',item:'vitrine',place:'city',domain:'city',
  clan:'heraldry',sect:'heraldry',merit:'reference',disc:'reference',ritual:'reference',predator:'reference'};
var ACCENT={'place/eden':'eden','predator/stray-cat':'alley','predator/bagger':'ward','place/library':'reading','item/seymour-painting':'gallery','item/payne-diary':'grimoire','sect/anarchs':'riot'};
var OVR={'lore/great-fire':{sc:'ashfall',wp:'smoke',en:'burn',fx:'ash'},'merit/ash-child':{sc:'candles',wp:'candles',en:'smoke',fx:'ashlite'},'clan/gangrel':{en:'claw'},'clan/malkavian':{en:'shake'},'merit/fire-brand':{sc:'glowsnow',wp:'ice',en:'freeze',fx:'ash'},'lore/jared-execution':{wp:'dawn'}};
var GLYPH={'jared-execution':'urnrose','ash-child':'bowl','sparrow-ring':'sparrow','seymour-painting':'frame','payne-diary':'book',tremere:'tremere',brujah:'brujah',nosferatu:'bat',camarilla:'rose',anarchs:'fist',gangrel:'eagle',malkavian:'ball',ventrue:'denarius',toreador:'mask'};
var CREST={tremere:'#9B4DD6',brujah:'#D7263D',nosferatu:'#7E9B5A',camarilla:'#C9A44C',gangrel:'#8C6A3F',malkavian:'#4FB3C8',ventrue:'#C79A2E',toreador:'#C9A24A'};
var CLOTH={ventrue:'#2B1710',toreador:'#5A1020'};
var TEST_ONLY=false;
var TEST=[['','Титул','лента сцен'],['cat/people','Списки разделов','каталожный ящик'],['person/heinz','Личности','досье'],
  ['domain/brownsville','Домены и локации','уличный указатель'],['place/eden','Ключевая запись','личный акцент'],['lore/hecate-war','Лоршиты','летопись'],
  ['item/sparrow-ring','Предметы','витрина'],['clan/tremere','Кланы и секты','геральдика'],['merit/war-legacy','Механика','справочник'],['tool/masq','Инструменты','без изменений']];
var TEST_SET={};TEST.forEach(function(x){TEST_SET[x[0]]=1;});
function normH(h){return (h==null?location.hash:h).replace(/^#\/?/,'').replace(/\?.*$/,'');}
function kindOf(h){h=normH(h);if(h===''||h==='world'||h==='cons'||h==='tools'||h==='cats')return 'home';
  if(/^cat\//.test(h))return 'list';if(/^(tool|pc|coterie|player|master|admin)\//.test(h))return 'work';
  if(/^[\w-]+\/[\w-]+$/.test(h))return 'note';return 'other';}
var FONTQ={'Cormorant Garamond':'Cormorant+Garamond:wght@400;600;700','Playfair Display SC':'Playfair+Display+SC:wght@400;700','Marck Script':'Marck+Script','PT Mono':'PT+Mono',
  'Old Standard TT':'Old+Standard+TT:ital,wght@0,400;0,700;1,400','Forum':'Forum',
  'Oswald':'Oswald:wght@500;600','Prata':'Prata','Rubik Burned':'Rubik+Burned','Bad Script':'Bad+Script','Kurale':'Kurale','PT Serif':'PT+Serif:ital,wght@0,400;0,700;1,400','PT Sans':'PT+Sans:wght@400;700'};
function routeKey(h){h=normH(h);var k=kindOf(h);
  if(k==='home')return 'home';
  if(TEST_ONLY&&!TEST_SET[h])return null;
  if(ACCENT[h])return ACCENT[h];
  if(k==='list')return 'catalog';
  if(k==='note'){var m=/^([\w-]+)\//.exec(h);return FAMILY[m[1]]||null;}
  return null;}




function sil(name,c){return '<div class="sc-sil sil-'+name+' '+c+'"></div>';}
var SCENES={
  club:function(){return '<div class="beam a"></div><div class="beam b"></div><div class="haze"></div><div class="floor"></div>';},
  dossier:function(){return '<div class="paper"></div><div class="scorch"></div>';},
  chronicle:function(){return '<div class="fib"></div><div class="candle"></div><div class="vign"></div>'+
    sil('urn','s-chronicle-1')+sil('urn','s-chronicle-2')+sil('urn','s-chronicle-3');},
  street:function(){return '<div class="grid"></div><div class="pool a"></div><div class="pool b"></div>'+sil('skyline','s-street-1');},
  banners:function(){return '<div class="stone"></div><div class="pennant l"></div><div class="pennant r"></div>';},
  drawer:function(){return '<div class="wood"></div><div class="lamp"></div>';},
  none:function(){return '';},
  alley:function(){return '<div class="bricks l"></div><div class="bricks r"></div><div class="lamp"></div><div class="wet"></div>';},
  scales:function(){return '<div class="rows"></div>'+sil('scales','s-scales-1');},
  gallery:function(){return '<div class="wall"></div><div class="lamp"></div>'+sil('vortex','s-gallery-1');},
  grimoire:function(){return '<div class="leather"></div><div class="circ a"></div><div class="circ b"></div><div class="candle"></div>';},
  'crest-tremere':function(){return SCENES.banners()+'<div class="arc a"></div><div class="arc b"></div><div class="shelves"></div>';},
  'crest-brujah':function(){return SCENES.banners()+'<div class="fence"></div><div class="glow"></div>';},
  'crest-nosferatu':function(){return SCENES.banners()+'<div class="fog"></div>'+sil('tower','s-crest-nosferatu-1')+sil('greyhound','s-crest-nosferatu-2')+sil('greyhound','s-crest-nosferatu-3');},
  'crest-gangrel':function(){return SCENES.banners()+'<div class="moon"></div><div class="fog a"></div><div class="fog b"></div>';},
  'crest-malkavian':function(){return SCENES.banners()+'<div class="ray"></div><div class="shard a"></div><div class="shard b"></div><div class="shard c"></div><div class="shard d"></div><div class="shard e"></div><div class="fog a"></div>';},
  'crest-camarilla':function(){return SCENES.banners()+sil('rose','s-crest-camarilla-1')+sil('rose','s-crest-camarilla-2')+sil('rose','s-crest-camarilla-3');},
  riot:function(){return '<div class="smoke a"></div><div class="smoke b"></div><div class="glow"></div>'+sil('crowd','s-riot-1');},
  ashfall:function(){return '<div class="fib"></div><div class="haze"></div><div class="ruins"></div><div class="vign"></div>';},
  candles:function(){return '<div class="flick a"></div><div class="flick b"></div><div class="flick c"></div><div class="vign"></div>';},
  glowsnow:function(){return '<div class="glow"></div><div class="ice"></div><div class="vign"></div>';},
  vitrine:function(){return '<div class="velvet"></div><div class="spot"></div>'+sil('sparrow','s-vitrine-1');}
};

var FX={cv:null,ctx:null,kind:null,parts:[],raf:0};
function fxSet(kind,t){
  try{
    if(!FX.cv){FX.cv=document.createElement('canvas');FX.cv.id='rdFx';FX.cv.setAttribute('aria-hidden','true');document.body.appendChild(FX.cv);FX.ctx=FX.cv.getContext('2d');
      addEventListener('resize',function(){if(FX.kind)fxSet(FX.kind,FX.t);});}
    var sparse=kind==='ashlite';if(sparse)kind='ash';
    cancelAnimationFrame(FX.raf);FX.kind=kind;FX.t=t;FX.parts=[];
    var c=FX.cv,dpr=Math.min(2,window.devicePixelRatio||1);c.width=innerWidth*dpr;c.height=innerHeight*dpr;FX.ctx.setTransform(dpr,0,0,dpr,0,0);
    FX.ctx.clearRect(0,0,innerWidth,innerHeight);
    if(!kind)return;
    var n=Math.min(70,Math.round(innerWidth*innerHeight/(kind==='rain'?16000:kind==='ash'?18000:22000)));if(sparse)n=Math.max(6,Math.round(n*.3));
    for(var i=0;i<n;i++)FX.parts.push(spawn(kind,true));
    var last=performance.now();
    function step(now){var dt=Math.min(50,now-last)/16.7;last=now;if(!WIPING)draw(dt);if(!RM)FX.raf=requestAnimationFrame(step);}
    if(RM)draw(0);else FX.raf=requestAnimationFrame(step);
  }catch(e){}
}
function spawn(kind,init){var W=innerWidth,H=innerHeight;
  if(kind==='ash')return {x:Math.random()*W,y:init?Math.random()*H:-10,r:Math.random()*2.2+.8,vy:Math.random()*.35+.18,ph:Math.random()*6.28,snow:Math.random()<.45};
  if(kind==='embers'||kind==='sparks')return {x:Math.random()*W,y:init?Math.random()*H:H+10,r:Math.random()*1.8+.6,vy:-(Math.random()*.6+.25),vx:(Math.random()-.5)*.3,ph:Math.random()*6.28,life:Math.random()};
  return {x:Math.random()*(W+200)-100,y:init?Math.random()*H:-20,l:Math.random()*14+8,v:Math.random()*4+7};}
function draw(dt){var g=FX.ctx,W=innerWidth,H=innerHeight;g.clearRect(0,0,W,H);
  FX.parts.forEach(function(p,i){
    if(FX.kind==='ash'){p.ph+=.02*dt;p.y+=p.vy*dt;p.x+=Math.sin(p.ph)*.35*dt;
      g.fillStyle=p.snow?'rgba(255,255,255,.85)':'rgba(70,64,60,.45)';if(p.snow){g.shadowColor='rgba(60,50,40,.35)';g.shadowBlur=2;}else g.shadowBlur=0;
      g.beginPath();g.arc(p.x,p.y,p.r,0,6.283);g.fill();g.shadowBlur=0;if(p.y>H+10)FX.parts[i]=spawn('ash');}
    else if(FX.kind==='embers'||FX.kind==='sparks'){var sp=FX.kind==='sparks';p.ph+=.03*dt;p.x+=(p.vx+Math.sin(p.ph)*.25)*dt;p.y+=p.vy*(sp?1.8:1)*dt;
      var a=.35+.45*Math.abs(Math.sin(p.ph*1.7));g.fillStyle=sp?'rgba(255,'+(100+Math.round(70*a))+',30,'+(a*.85).toFixed(2)+')':'rgba(240,'+(175+Math.round(45*a))+',80,'+(a*.8).toFixed(2)+')';
      g.beginPath();g.arc(p.x,p.y,p.r,0,6.283);g.fill();if(p.y<-10)FX.parts[i]=spawn(FX.kind);}
    else{p.y+=p.v*dt;p.x-=p.v*.18*dt;g.strokeStyle='rgba(170,190,220,.16)';g.lineWidth=1;g.beginPath();g.moveTo(p.x,p.y);g.lineTo(p.x+p.l*.18,p.y-p.l);g.stroke();
      if(p.y>H+20)FX.parts[i]=spawn('rain');}
  });}

var cur=null,curScene=null,fontsDone={};
function loadFont(f){if(!f||fontsDone[f]||!FONTQ[f])return;fontsDone[f]=1;
  try{var l=document.createElement('link');l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family='+FONTQ[f]+'&display=swap';document.head.appendChild(l);}catch(e){}}
function applyTheme(t,instant){
  var deco=document.getElementById('rdDeco');
  if(!t){ROOT.removeAttribute('data-rd');ROOT.removeAttribute('data-rds');ROOT.removeAttribute('data-mode');
    ROOT.removeAttribute('data-crest');
    cur=null;curScene=null;fxSet(null);return;}
  var base=t.key.indexOf('home-')===0?'home':t.key;
  ROOT.setAttribute('data-rd',base);ROOT.setAttribute('data-mode',t.mode);
  if(base==='home')ROOT.setAttribute('data-rds',t.key.slice(5));else ROOT.removeAttribute('data-rds');
  loadFont(t.font);if(t.o.ru)loadFont(t.o.ru);
  var ck=t.key+'/'+(t.o.sc||'');
  if(cur!==ck){cur=ck;buildScene(t,deco,instant);}
}
function buildScene(t,deco,instant){
  try{if(curScene===t.o.sc)return;curScene=t.o.sc;
    var html='<div class="sc sc-'+t.o.sc+'">'+(SCENES[t.o.sc]?SCENES[t.o.sc]():'')+'</div>';
    var olds=[].slice.call(deco.children),nw=document.createElement('div');nw.className='sc-wrap';nw.innerHTML=html;artScene(nw);
    if(instant){olds.forEach(function(o){deco.removeChild(o);});deco.appendChild(nw);}
    else{nw.className='sc-wrap fade';deco.appendChild(nw);requestAnimationFrame(function(){nw.style.opacity=1;});
      olds.forEach(function(o){o.setAttribute('data-gone','1');setTimeout(function(){if(o.parentNode)o.parentNode.removeChild(o);},750);});}
  }catch(e){}
  fxSet(t.o.fx||null,t);
}

var ENTER={
  ember:{kf:[{opacity:0,color:'#F2D27A',filter:'blur(6px)',textShadow:'0 0 24px #D4AF37'},{opacity:1,color:'#F2D27A',filter:'blur(0)',offset:.45},{opacity:1}],dur:1100,each:.06},
  neon:{kf:[{opacity:0},{opacity:1,offset:.1},{opacity:.2,offset:.18},{opacity:1,offset:.3},{opacity:.4,offset:.4},{opacity:1}],dur:900,each:.05},
  type:{kf:[{opacity:0},{opacity:0,offset:.99},{opacity:1}],dur:60,each:.07},
  ink:{kf:[{opacity:0,filter:'blur(8px)',transform:'scale(1.15)'},{opacity:1,filter:'blur(0)',transform:'scale(1)'}],dur:900,each:.06},
  sign:{kf:[{opacity:0,transform:'translateY(-40%)'},{opacity:1,transform:'none'}],dur:380,each:.03},
  stamp:{kf:[{opacity:0,transform:'scale(1.8)'},{opacity:1,transform:'scale(.96)',offset:.7},{opacity:1,transform:'scale(1)'}],dur:420,each:.06},
  coal:{kf:[{opacity:0,color:'#3A0E05',textShadow:'0 0 0 rgba(255,120,30,0)'},{opacity:1,color:'#FFE2A8',textShadow:'0 0 22px rgba(255,140,40,.95)',offset:.4},{opacity:1}],dur:1000,each:.05},
  gilt:{kf:[{opacity:0,color:'#5A4520',textShadow:'0 0 0 rgba(212,175,55,0)'},{opacity:1,color:'#FFF1B8',textShadow:'0 0 16px rgba(240,200,90,.95)',offset:.45},{opacity:1,color:'#D9B44A',textShadow:'0 1px 0 rgba(40,28,8,.9)'}],dur:1100,each:.05},
  burn:{kf:[{opacity:0,color:'#FFD48A',filter:'blur(3px)',textShadow:'0 0 18px rgba(255,120,30,.95)'},{opacity:1,color:'#E8641A',filter:'blur(0)',textShadow:'0 0 12px rgba(255,90,20,.8)',offset:.35},{opacity:1,color:'#7A2A10',textShadow:'0 0 4px rgba(200,60,10,.5)',offset:.7},{opacity:1,color:'#2A1C11',textShadow:'0 0 0 rgba(0,0,0,0)'}],dur:1300,each:.05},
  smoke:{kf:[{opacity:0,filter:'blur(10px)',transform:'translateY(-10px)',color:'#9A938C'},{opacity:.7,filter:'blur(4px)',transform:'translateY(-4px)',color:'#B9B2AA',offset:.5},{opacity:1,filter:'blur(0)',transform:'none'}],dur:1300,each:.05},
  freeze:{kf:[{opacity:0,color:'#FFD48A',textShadow:'0 0 18px rgba(255,130,40,.95)'},{opacity:1,color:'#FF9A3C',textShadow:'0 0 14px rgba(255,110,30,.9)',offset:.3},{opacity:1,color:'#CFE6F5',textShadow:'0 0 10px rgba(170,215,245,.85)',offset:.65},{opacity:1}],dur:1200,each:.05},
  claw:{kf:[{opacity:0,clipPath:'inset(0 100% 0 0)',transform:'skewX(-14deg) translateY(-6px)',color:'#F2E6CC',textShadow:'0 0 12px rgba(190,40,40,.85)'},{opacity:1,clipPath:'inset(0 0 0 0)',transform:'skewX(0) translateY(0)',color:'#F2E6CC',textShadow:'0 0 8px rgba(190,40,40,.6)',offset:.45},{opacity:1}],dur:520,each:.07},
  shake:{kf:[{opacity:0,transform:'translate(-7px,4px)',color:'#CFEFF6',textShadow:'4px 0 rgba(79,179,200,.8),-4px 0 rgba(190,40,60,.55)'},{opacity:1,transform:'translate(5px,-3px)',color:'#CFEFF6',textShadow:'-3px 0 rgba(79,179,200,.7),3px 0 rgba(190,40,60,.45)',offset:.3},{opacity:1,transform:'translate(-3px,2px)',color:'#CFEFF6',textShadow:'2px 0 rgba(79,179,200,.55),-2px 0 rgba(190,40,60,.35)',offset:.6},{opacity:1,transform:'translate(1px,-1px)',offset:.85},{opacity:1,transform:'none'}],dur:640,each:.06},
  engrave:{kf:[{opacity:0,transform:'translateY(8px)',color:'#FFF6D8'},{opacity:1,transform:'translateY(0)',color:'#FFF6D8',offset:.5},{opacity:1}],dur:1000,each:.05}
};
function splitLetters(el){
  if(!el||el.getAttribute('data-rdsplit'))return [];
  el.setAttribute('data-rdsplit','1');var out=[];
  var tn=[],w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT,null),n;while((n=w.nextNode()))tn.push(n);
  tn.forEach(function(t){var parts=t.nodeValue.split(/(\s+)/),frag=document.createDocumentFragment();
    parts.forEach(function(p){if(!p)return;if(/^\s+$/.test(p)){frag.appendChild(document.createTextNode(p));return;}
      var wd=document.createElement('span');wd.className='rdW';
      for(var i=0;i<p.length;i++){var s=document.createElement('span');s.className='rdL';s.textContent=p[i];wd.appendChild(s);out.push(s);}
      frag.appendChild(wd);});
    t.parentNode.replaceChild(frag,t);});
  return out;
}
function enter(el,kind){
  try{var E=ENTER[kind];if(!E||!el||RM||el.getAttribute('data-rdsplit'))return;
    var html=el.innerHTML,label=el.textContent,L=splitLetters(el);if(!L.length)return;
    el.setAttribute('aria-label',label);
    var gap=Math.min(E.each,1.3/L.length)*1000,left=L.length,done=false;
    function restore(){if(done)return;done=true;el.innerHTML=html;el.removeAttribute('aria-label');el.classList.add('rdSettle');setTimeout(function(){el.classList.remove('rdSettle');},1700);}
    L.forEach(function(s,i){s.style.opacity=0;var a=s.animate(E.kf,{duration:E.dur,delay:i*gap,easing:'ease-out',fill:'forwards'});
      a.onfinish=function(){if(--left===0)restore();};});
    setTimeout(restore,E.dur+L.length*gap+1500);
  }catch(e){}
}

var SEEN={};
function decorate(){
  try{
    /* оформление «Журнал» (p3x_grim.js): прежние темы и сцены страниц отключаются, шторки переходов остаются */
    if(ROOT.getAttribute('data-ui')==='grim'){applyTheme(null);var d0=document.getElementById('rdDeco');if(d0)d0.innerHTML='';return;}
    var k=routeKey();
    if(!k){applyTheme(null);var dd=document.getElementById('rdDeco');if(dd)dd.innerHTML='';return;}
    var app=document.getElementById('app');
    if(k==='home'){applyTheme(TH['home-hero'],true);enter(app.querySelector('.h-big'),'ember');return;}
    var h=normH(),t=TH[k];
    if(OVR[h]){t=JSON.parse(JSON.stringify(t));for(var ok in OVR[h])t.o[ok]=OVR[h][ok];}
    if(k==='heraldry'){var cid=h.split('/')[1];if(SCENES['crest-'+cid]){t=JSON.parse(JSON.stringify(t));t.o.sc='crest-'+cid;}}
    applyTheme(t,true);
    var cid2=h.split('/')[1];if(k==='heraldry'&&CREST[cid2])ROOT.setAttribute('data-crest',cid2);else ROOT.removeAttribute('data-crest');
    var first=!SEEN[h];SEEN[h]=1;
    if(first)enter(app.querySelector('.jcard h1'),t.o.en);
    if(k==='catalog'&&first&&!RM){[].slice.call(app.querySelectorAll('.god-card')).forEach(function(c,i){
      try{c.animate([{opacity:0,transform:'translateY(18px)'},{opacity:1,transform:'none'}],{duration:420,delay:Math.min(i*45,600),easing:'cubic-bezier(.2,.7,.3,1)',fill:'backwards'});}catch(e){}});}
  }catch(e){try{console.warn('Оформление не применилось: '+e.message);}catch(_){}}
}

var WIPES={
  ash:function(W,fn){var d=div(W,'left:0;right:0;top:0;height:120vh;background:linear-gradient(180deg,#0B0706 80%,#E8772A 92%,rgba(200,16,46,0));transform:translateY(-120vh)');
    var g=glyph(W,'crown','#E8772A');
    return seq([[d,[{transform:'translateY(-120vh)'},{transform:'translateY(0)'}],420,'ease-in'],[g,[{opacity:0,transform:'scale(.8)'},{opacity:.9,transform:'scale(1)'}],220,'ease-out']],fn,
      [[d,[{transform:'translateY(0)'},{transform:'translateY(120vh)'}],480,'ease-out'],[g,[{opacity:.9},{opacity:0}],200,'linear']]);},
  curtain:function(W,fn){var fold='repeating-linear-gradient(90deg,#4A0716 0 18px,#6E0B22 18px 30px,#3A0511 30px 44px)';
    var l=div(W,'left:0;top:0;bottom:0;width:51vw;background:'+fold+';box-shadow:inset -20px 0 30px rgba(0,0,0,.5);transform:translateX(-100%)');
    var r=div(W,'right:0;top:0;bottom:0;width:51vw;background:'+fold+';box-shadow:inset 20px 0 30px rgba(0,0,0,.5);transform:translateX(100%)');
    return seq([[l,[{transform:'translateX(-100%)'},{transform:'translateX(0)'}],460,'cubic-bezier(.6,0,.4,1)'],[r,[{transform:'translateX(100%)'},{transform:'translateX(0)'}],460,'cubic-bezier(.6,0,.4,1)']],fn,
      [[l,[{transform:'translateX(0)'},{transform:'translateX(-100%)'}],560,'cubic-bezier(.6,0,.4,1)'],[r,[{transform:'translateX(0)'},{transform:'translateX(100%)'}],560,'cubic-bezier(.6,0,.4,1)']]);},
  folder:function(W,fn){var d=div(W,'left:0;right:0;top:0;height:100vh;background:#E6DCC6;border-top:10px solid #C9B68C;box-shadow:0 -10px 30px rgba(0,0,0,.4);transform:translateY(100%)');
    return seq([[d,[{transform:'translateY(100%)'},{transform:'translateY(0)'}],420,'cubic-bezier(.3,.7,.3,1)']],fn,[[d,[{transform:'translateY(0)'},{transform:'translateY(-105%)'}],460,'cubic-bezier(.6,0,.6,1)']]);},
  ink:function(W,fn,pt){var x=pt?pt.x:innerWidth/2,y=pt?pt.y:innerHeight/2,R=Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y))+20;
    var d=div(W,'inset:0;background:#2A1C11');
    return seq([[d,[{clipPath:'circle(0px at '+x+'px '+y+'px)'},{clipPath:'circle('+R+'px at '+x+'px '+y+'px)'}],520,'cubic-bezier(.5,0,.3,1)']],fn,
      [[d,[{opacity:1,background:'#2A1C11'},{opacity:0,background:'#E7DABB'}],520,'ease-out']]);},
  vitrine:function(W,fn){var v='#14050A';
    var t=div(W,'left:0;right:0;top:0;height:51vh;background:'+v+';border-bottom:1px solid #C9A44C;transform:translateY(-100%)');
    var b=div(W,'left:0;right:0;bottom:0;height:51vh;background:'+v+';border-top:1px solid #C9A44C;transform:translateY(100%)');
    var g=glyph(W,W.dataset.glyph||'sparrow','#C9A44C');
    return seq([[t,[{transform:'translateY(-100%)'},{transform:'translateY(0)'}],420,'cubic-bezier(.6,0,.4,1)'],[b,[{transform:'translateY(100%)'},{transform:'translateY(0)'}],420,'cubic-bezier(.6,0,.4,1)'],[g,[{opacity:0},{opacity:.85}],200,'linear']],fn,
      [[t,[{transform:'translateY(0)'},{transform:'translateY(-100%)'}],500,'cubic-bezier(.6,0,.4,1)'],[b,[{transform:'translateY(0)'},{transform:'translateY(100%)'}],500,'cubic-bezier(.6,0,.4,1)'],[g,[{opacity:.85},{opacity:0}],160,'linear']]);},
  subway:function(W,fn){
    var tun=div(W,'inset:0;background:repeating-linear-gradient(90deg,transparent 0 220px,rgba(232,163,60,.10) 220px 226px),linear-gradient(180deg,#05070B,#0B0F16 45%,#05070B);opacity:0');
    var rail=div(W,'left:0;right:0;top:calc(50% + 118px);height:4px;background:linear-gradient(90deg,#3A4250,#7D8792,#3A4250);opacity:0');
    var H=Math.min(240,Math.max(150,innerHeight*.3)),carW=Math.max(520,innerWidth*.62),gap=14,n=3,TW=n*carW+(n-1)*gap;
    var tr=div(W,'left:0;top:calc(50% - '+(H/2)+'px);width:'+TW+'px;height:'+H+'px;transform:translateX('+(-TW)+'px) scaleX(-1)');
    for(var c=0;c<n;c++){
      var car=document.createElement('div');var x=c*(carW+gap);
      car.style.cssText='position:absolute;top:0;left:'+x+'px;width:'+carW+'px;height:'+H+'px;border-radius:'+(c===0?'46px 10px 10px 18px':'10px')+';'+
        'background:repeating-linear-gradient(90deg,rgba(255,255,255,.10) 0 2px,rgba(0,0,0,.06) 2px 9px),linear-gradient(180deg,#C9D0D8,#9AA3AE 55%,#6E7782);box-shadow:inset 0 -14px 0 #2A2F38,inset 0 3px 0 rgba(255,255,255,.4)';
      tr.appendChild(car);
      var sp=document.createElement('div');sp.className='tr-stripe';car.appendChild(sp);
      var units=6,uw=carW/units;
      for(var u=0;u<units;u++){
        var el=document.createElement('div');
        if(u%3===1){el.style.cssText='position:absolute;top:14%;height:72%;left:'+(u*uw+uw*.22)+'px;width:'+(uw*.56)+'px;border-radius:4px;background:linear-gradient(90deg,#808A95 0 49%,#2A2F38 49% 51%,#808A95 51%);box-shadow:inset 0 0 0 2px #59616C';
          var dw=document.createElement('div');dw.className='tr-win';el.appendChild(dw);}
        else{el.style.cssText='position:absolute;top:18%;height:36%;left:'+(u*uw+uw*.12)+'px;width:'+(uw*.76)+'px;border-radius:7px;background:linear-gradient(180deg,#FFE6A8,#E9B860);box-shadow:inset 0 0 0 3px #4A525C,0 0 18px rgba(246,213,140,.35)';
          if(c===0&&u===0){el.style.borderRadius='26px 7px 7px 7px';}}
        car.appendChild(el);
      }
      if(c===0){var hl=document.createElement('div');hl.className='tr-light';car.appendChild(hl);}
      [0.15,0.85].forEach(function(f){var w=document.createElement('div');w.style.cssText='position:absolute;bottom:-12px;left:'+(carW*f-34)+'px;width:68px;height:20px;border-radius:10px;background:#1B1F26';car.appendChild(w);});
    }
    [].forEach.call(tr.children,function(car,ci){micro(car,[{transform:'translateY(0)'},{transform:'translateY(-1.3px)',offset:.3},{transform:'translateY(1px)',offset:.7},{transform:'translateY(0)'}],230+ci*37,0);
      var ws=[].filter.call(car.children,function(e){return !e.className&&/FFE6A8|255, 230, 168/i.test(e.style.cssText);});if(ws.length){micro(ws[Math.floor(Math.random()*ws.length)],[{opacity:1},{opacity:.5,offset:.12},{opacity:1,offset:.2},{opacity:.75,offset:.55},{opacity:1}],620,rn(0,300));}});
    tun.style.overflow='hidden';var strk=div(tun,'left:-700px;right:-700px;top:0;bottom:0;background:repeating-linear-gradient(90deg,rgba(255,220,160,0) 0 330px,rgba(255,220,160,.09) 330px 336px,rgba(120,160,220,.05) 336px 350px,rgba(255,220,160,0) 350px 680px)');
    micro(strk,[{transform:'translateX(0)'},{transform:'translateX(680px)'}],300,0,{ez:'linear'});
    var D=Math.max(1000,Math.min(1400,(innerWidth+TW)/2.4));
    var ta=tr.animate([{transform:'translateX('+(-TW)+'px) scaleX(-1)'},{transform:'translateX('+innerWidth+'px) scaleX(-1)'}],{duration:D,easing:'linear',fill:'forwards'});
    var tick=div(W,'width:0;height:0');
    var st=seq([[tun,[{opacity:0},{opacity:1}],220,'ease-in'],[rail,[{opacity:0},{opacity:1}],220,'ease-in'],[tick,[{opacity:0},{opacity:1}],D*.42,'linear']],fn,
      [[tick,[{opacity:1},{opacity:0}],D*.58-60,'linear'],[tun,[{opacity:1},{opacity:1,offset:.55},{opacity:0}],D*.58-60,'ease-out'],[rail,[{opacity:1},{opacity:1,offset:.55},{opacity:0}],D*.58-60,'ease-out']]);
    st.anims.push(ta);return st;},
  banner:function(W,fn){var c=W.dataset.crest||'#8E3BC4';
    var d=div(W,'left:0;right:0;top:0;height:118vh;background:repeating-linear-gradient(90deg,rgba(0,0,0,.18) 0 3px,transparent 3px 90px),linear-gradient(90deg,rgba(0,0,0,.7),rgba(0,0,0,.5) 20%,rgba(0,0,0,.5) 80%,rgba(0,0,0,.7)),'+c+';clip-path:polygon(0 0,100% 0,100% 85%,50% 100%,0 85%);transform:translateY(-118vh)');
    d.dataset.c='1';
    var g=glyph(W,W.dataset.glyph||'crown','#C9A45C');
    return seq([[d,[{transform:'translateY(-118vh)'},{transform:'translateY(0)'}],440,'cubic-bezier(.6,0,.4,1)'],[g,[{opacity:0},{opacity:.8}],200,'linear']],fn,
      [[d,[{transform:'translateY(0)'},{transform:'translateY(-118vh)'}],460,'cubic-bezier(.6,0,.4,1)'],[g,[{opacity:.8},{opacity:0}],160,'linear']]);},
  dots:function(W,fn){var d=div(W,'inset:0;background:#0B0F0E;opacity:0'),ds=[];
    for(var i=0;i<5;i++){ds.push(div(W,'left:calc(50% + '+((i-2)*34-9)+'px);top:calc(50% - 9px);width:18px;height:18px;border-radius:50%;border:2px solid #C9A45C;opacity:0'));}
    var inA=[[d,[{opacity:0},{opacity:1}],200,'ease-in']].concat(ds.map(function(x,i){return [x,[{opacity:0,background:'transparent'},{opacity:1,background:'transparent',offset:.4},{opacity:1,background:'#C9A45C'}],120+i*60,'linear'];}));
    return seq(inA,fn,[[d,[{opacity:1},{opacity:0}],300,'ease-out']].concat(ds.map(function(x){return [x,[{opacity:1,background:'#C9A45C'},{opacity:0,background:'#C9A45C'}],200,'linear'];})));},
  brush:function(W,fn){var paint='repeating-linear-gradient(0deg,#0F2A2B 0 7px,#1B3D3C 7px 11px,#12302F 11px 19px,#244C4A 19px 21px)';
    var d=div(W,'left:-10vw;top:-10vh;width:120vw;height:120vh;background:'+paint+';border-radius:0 40vh 40vh 0;transform:translateX(-120%) skewX(-8deg)');
    var g=glyph(W,W.dataset.glyph||'frame','#D4AF37');
    return seq([[d,[{transform:'translateX(-120%) skewX(-8deg)'},{transform:'translateX(0) skewX(-8deg)'}],460,'cubic-bezier(.5,0,.3,1)'],[g,[{opacity:0},{opacity:.85}],220,'linear']],fn,
      [[d,[{transform:'translateX(0) skewX(-8deg)'},{transform:'translateX(120%) skewX(-8deg)'}],480,'cubic-bezier(.6,0,.6,1)'],[g,[{opacity:.85},{opacity:0}],160,'linear']]);},
  page:function(W,fn){W.style.perspective='1600px';
    var d=div(W,'inset:0;background:radial-gradient(ellipse at 30% 40%,#F1E3C8,#D9C49A 80%);transform-origin:0 50%;transform:rotateY(-95deg);box-shadow:inset 30px 0 60px rgba(60,30,10,.35)');
    var g=glyph(W,W.dataset.glyph||'book','#4E3519');
    return seq([[d,[{transform:'rotateY(-95deg)'},{transform:'rotateY(0deg)'}],480,'cubic-bezier(.4,0,.2,1)'],[g,[{opacity:0},{opacity:.8}],200,'linear']],fn,
      [[d,[{transform:'rotateY(0deg)',opacity:1},{transform:'rotateY(0deg)',opacity:0}],380,'ease-out'],[g,[{opacity:.8},{opacity:0}],160,'linear']]);},
  blood:function(W,fn){var red='#6E0A12',parts=[],H=innerHeight,Wd=innerWidth,n=Math.max(9,Math.min(18,Math.round(Wd/90)));
    var flood=div(W,'left:0;right:0;bottom:0;height:0;background:linear-gradient(180deg,#8E0F1A,#4A0509);border-radius:46% 54% 0 0/26px 30px 0 0');
    var inA=[[flood,[{height:'0vh'},{height:'0vh',offset:.35},{height:'112vh'}],900,'cubic-bezier(.5,0,.6,1)']];
    for(var i=0;i<n;i++){var x=Math.round((i+.5)*Wd/n+(Math.random()-.5)*Wd/n*.7),w=6+Math.round(Math.random()*10),len=H*(.25+Math.random()*.55),dl=Math.round(Math.random()*260);
      var st=div(W,'left:'+(x-w/2)+'px;top:0;width:'+w+'px;height:'+len+'px;background:linear-gradient(180deg,'+red+',#9B111E);border-radius:0 0 '+w+'px '+w+'px;transform-origin:50% 0;transform:scaleY(0)');
      var dr=div(W,'left:'+(x-w*.8)+'px;top:'+(len-w)+'px;width:'+(w*1.6)+'px;height:'+(w*2.1)+'px;background:#9B111E;border-radius:50% 50% 50% 50%/60% 60% 40% 40%;opacity:0');
      inA.push([st,[{transform:'scaleY(0)'},{transform:'scaleY(0)',offset:dl/900},{transform:'scaleY(1)'}],900,'cubic-bezier(.3,.6,.4,1)']);
      inA.push([dr,[{opacity:0,transform:'translateY(0)'},{opacity:0,offset:Math.min(.9,(dl+500)/900)},{opacity:1,transform:'translateY('+(H*.3)+'px)'}],900,'ease-in']);
      parts.push(st,dr);}
    var outA=[[flood,[{opacity:1,filter:'blur(0)'},{opacity:0,filter:'blur(10px)'}],560,'ease-out']].concat(parts.map(function(p){return [p,[{opacity:1},{opacity:0}],380,'ease-out'];}));
    return seq(inA,fn,outA);},
  flag:function(W,fn){var box=div(W,'inset:0;overflow:hidden;clip-path:inset(0 0 0 0)'),pts=['0 0','100% 0'],n=24;
    for(var i=n;i>=0;i--)pts.push((i*100/n).toFixed(2)+'% '+(i%2?88+Math.random()*4:94+Math.random()*6).toFixed(1)+'%');
    var f=document.createElement('div');f.style.cssText='position:absolute;left:-2vw;right:-2vw;top:0;height:114vh;transform:translateY(-114vh);clip-path:polygon('+pts.join(',')+');'+
      'background:repeating-linear-gradient(90deg,rgba(0,0,0,.16) 0 4px,transparent 4px 70px),linear-gradient(180deg,#B4360A,#E8641A 40%,#F08A2C 78%,#B4360A)';box.appendChild(f);
    var g=glyph(W,'fist','#1A0A05');g.style.position='absolute';box.appendChild(g);
    var e=div(W,'left:-5vw;right:-5vw;top:-30px;height:60px;background:linear-gradient(180deg,rgba(255,120,30,0),rgba(255,214,140,.95) 45%,rgba(255,110,25,.85) 60%,rgba(120,20,5,0));filter:blur(5px);opacity:0;transform:translateY(100vh)');
    var tick=div(W,'width:0;height:0'),D=680,t0=0;
    function burn(now){if(!t0)t0=now;var k=Math.min(1,(now-t0)/D),H=innerHeight,y=H*(1-k);
      box.style.clipPath='inset(0 0 '+(k*100).toFixed(2)+'% 0)';e.style.transform='translateY('+y.toFixed(1)+'px)';e.style.opacity=k<.95?1:(1-k)*20;
      if(k<1)requestAnimationFrame(burn);}
    var st=seq([[f,[{transform:'translateY(-114vh)'},{transform:'translateY(0)'}],460,'cubic-bezier(.6,0,.4,1)'],[g,[{opacity:0},{opacity:.9}],220,'linear']],
      function(){fn();requestAnimationFrame(burn);},
      [[tick,[{opacity:0},{opacity:1}],D+20,'linear']]);
    return st;},
  ribbons:function(W,fn){var n=11,els=[],band='linear-gradient(180deg,rgba(244,250,246,.9),rgba(205,230,216,.82))';
    var rail=div(W,'left:0;right:0;top:0;height:12px;background:linear-gradient(180deg,#9FB8AC,#7E9A8D);box-shadow:0 3px 8px rgba(0,0,0,.25);transform:translateY(-14px)');
    for(var i=0;i<n;i++){els.push(div(W,'left:'+(i*100/n).toFixed(2)+'%;width:'+(100/n+.6).toFixed(2)+'%;top:0;height:104vh;background:'+band+';'+
      'border-left:1px solid rgba(46,139,98,.28);border-right:1px solid rgba(255,255,255,.55);box-shadow:inset 0 -26px 22px -22px rgba(46,139,98,.28);transform:translateY(-106vh)'));}
    var inA=[[rail,[{transform:'translateY(-14px)'},{transform:'translateY(0)'}],160,'ease-out']],outA=[];
    els.forEach(function(e,i){inA.push([e,[{transform:'translateY(-106vh)'},{transform:'translateY(0)'}],300+(i%4)*60,'cubic-bezier(.4,0,.3,1)']);
      outA.push([e,[{transform:'translateY(0)'},{transform:'translateY(-106vh)'}],360+((i*3)%5)*50,'cubic-bezier(.5,0,.7,.6)']);});
    outA.push([rail,[{transform:'translateY(0)'},{transform:'translateY(-14px)'}],160,'ease-in']);
    return seq(inA,fn,outA);},
  leaves:function(W,fn){W.style.perspective='1800px';var n=6,els=[],inA=[],outA=[];
    var back=div(W,'inset:0;background:#0E120D;opacity:0');inA.push([back,[{opacity:0},{opacity:1}],260,'linear']);
    for(var i=0;i<n;i++){var e=div(W,'inset:0;transform-origin:0 50%;transform:rotateY(-100deg);'+
      'background:radial-gradient(ellipse at 35% 45%,#F3E6CB,#DCC79E 78%,#C9B07E);box-shadow:inset 26px 0 50px rgba(70,45,15,.35),-6px 0 18px rgba(0,0,0,.35);'+
      'border-right:1px solid rgba(120,90,40,.35)');els.push(e);
      inA.push([e,[{transform:'rotateY(-100deg)'},{transform:'rotateY(-100deg)',offset:i/(n+1)},{transform:'rotateY(0deg)'}],520+i*70,'cubic-bezier(.45,0,.25,1)']);}
    els.forEach(function(e,i){outA.push([e,[{transform:'rotateY(0deg)'},{transform:'rotateY(0deg)',offset:i/(n+2)},{transform:'rotateY(100deg)'}],460+i*70,'cubic-bezier(.6,0,.6,1)']);});
    outA.push([back,[{opacity:1},{opacity:1,offset:.6},{opacity:0}],620,'linear']);
    return seq(inA,fn,outA);},
  smoke:function(W,fn){var inA=[],outA=[],els=[],n=9,Wd=innerWidth,H=innerHeight,R0=Math.max(Wd,H);
    var base=div(W,'inset:0;background:#5E5852;opacity:0');inA.push([base,[{opacity:0},{opacity:0,offset:.3},{opacity:.92}],640,'ease-in']);
    for(var i=0;i<n;i++){var r=R0*(.3+Math.random()*.3),x=(i+.5)*Wd/n+(Math.random()-.5)*Wd/n,y=H*(.35+Math.random()*.7),g=Math.round(45+Math.random()*130);
      var e=div(W,'left:'+(x-r)+'px;top:'+(y-r)+'px;width:'+(2*r)+'px;height:'+(2*r)+'px;border-radius:50%;filter:blur(28px);background:radial-gradient(circle,rgba('+g+','+(g-4)+','+(g-8)+',.95),rgba('+g+','+(g-4)+','+(g-8)+',0) 70%);opacity:0;transform:scale(.4) translateY(45vh)');els.push(e);
      inA.push([e,[{opacity:0,transform:'scale(.4) translateY(45vh)'},{opacity:1,transform:'scale(1) translateY(0)',offset:.75},{opacity:1,transform:'scale(1.1) translateY(-4vh)'}],600+i*25,'cubic-bezier(.3,.6,.4,1)']);
      outA.push([e,[{opacity:1,transform:'scale(1.1) translateY(-4vh)'},{opacity:0,transform:'scale(1.4) translateY(-45vh)'}],700+i*30,'ease-out']);}
    outA.push([base,[{opacity:1},{opacity:0}],520,'ease-out']);
    return seq(inA,fn,outA);},
  candles:function(W,fn){var d=div(W,'inset:0;background:#0A0705;opacity:0'),g=glyph(W,W.dataset.glyph||'bowl','#8A7A66'),fl=[],inA,outA;
    var R=Math.min(110,innerWidth*.22),cx=innerWidth/2,cy=innerHeight/2,BIG=Math.hypot(innerWidth,innerHeight)+40;
    for(var i=0;i<5;i++){var a=-Math.PI/2+i*2*Math.PI/5,x=cx+R*Math.cos(a),y=cy+R*.62*Math.sin(a)+10;
      fl.push(div(W,'left:'+(x-6)+'px;top:'+(y-22)+'px;width:12px;height:22px;border-radius:50% 50% 50% 50%/62% 62% 38% 38%;background:radial-gradient(circle at 50% 70%,#FFF4C8,#FFB347 45%,#E8641A 75%,rgba(232,100,26,0));box-shadow:0 0 18px 6px rgba(255,170,70,.45);opacity:0'));}
    var hole=div(W,'left:50%;top:50%;width:0;height:0;border-radius:50%;transform:translate(-50%,-50%);box-shadow:0 0 0 '+BIG+'px #0A0705,inset 0 0 40px 20px #0A0705;opacity:0');
    inA=[[d,[{opacity:0},{opacity:1}],200,'ease-in'],[g,[{opacity:0},{opacity:0,offset:.3},{opacity:.75}],420,'linear']].concat(fl.map(function(f,i){
      return [f,[{opacity:0,transform:'scale(.3)'},{opacity:0,offset:Math.min(.9,(180+i*130)/900)},{opacity:1,transform:'scale(1)'}],900,'ease-out'];}));
    outA=[[hole,[{opacity:1,width:'0px',height:'0px'},{opacity:1,width:'0px',height:'0px',offset:.3},{opacity:1,width:(BIG*2)+'px',height:(BIG*2)+'px'}],820,'cubic-bezier(.5,0,.3,1)'],
      [d,[{opacity:1},{opacity:0,offset:.31},{opacity:0}],820,'linear'],[g,[{opacity:.75},{opacity:0,offset:.3},{opacity:0}],820,'linear']].concat(fl.map(function(f){
      return [f,[{opacity:1,transform:'scale(1)'},{opacity:0,transform:'scale(.2) translateY(-14px)',offset:.28},{opacity:0}],820,'ease-in'];}));
    return seq(inA,fn,outA);},
  ice:function(W,fn){var Wd=innerWidth,H=innerHeight,cx=Wd/2,cy=H*.48,ice='linear-gradient(160deg,rgba(214,234,246,.97),rgba(160,196,220,.97) 55%,rgba(196,222,240,.97))';
    var frost=div(W,'inset:0;box-shadow:inset 0 0 0 0 rgba(190,220,240,.97);background:transparent');
    var fill=div(W,'inset:0;background:'+ice+';opacity:0');
    var n=9,pts=[],per=2*(Wd+H);
    for(var i=0;i<n;i++){var u=(i+.3+Math.random()*.4)/n*per,x,y;
      if(u<Wd){x=u;y=0;}else if(u<Wd+H){x=Wd;y=u-Wd;}else if(u<2*Wd+H){x=Wd-(u-Wd-H);y=H;}else{x=0;y=H-(u-2*Wd-H);}pts.push([x,y]);}
    var NS='http://www.w3.org/2000/svg',svg=document.createElementNS(NS,'svg');svg.setAttribute('width',Wd);svg.setAttribute('height',H);
    svg.style.cssText='position:absolute;left:0;top:0;opacity:0;filter:drop-shadow(0 0 4px rgba(255,120,30,1)) drop-shadow(0 0 12px rgba(255,90,20,.8))';W.appendChild(svg);
    var paths=[];pts.forEach(function(p){var d='M'+cx+' '+cy,k=6;for(var j=1;j<=k;j++){var t=j/k,jx=(j<k?(Math.random()-.5)*40:0),jy=(j<k?(Math.random()-.5)*40:0);
      d+=' L'+(cx+(p[0]-cx)*t+jx).toFixed(1)+' '+(cy+(p[1]-cy)*t+jy).toFixed(1);}
      var e=document.createElementNS(NS,'path');e.setAttribute('d',d);e.setAttribute('pathLength','1');e.setAttribute('fill','none');
      e.setAttribute('stroke','#FF7A1A');e.setAttribute('stroke-width','3.5');e.style.strokeDasharray='1';e.style.strokeDashoffset='1';svg.appendChild(e);paths.push(e);});
    var shards=[];pts.forEach(function(p,i){var q=pts[(i+1)%n],corners=[];
      [[0,0],[Wd,0],[Wd,H],[0,H]].forEach(function(c){var a0=Math.atan2(p[1]-cy,p[0]-cx),a1=Math.atan2(q[1]-cy,q[0]-cx),ac=Math.atan2(c[1]-cy,c[0]-cx),span=(a1-a0+2*Math.PI)%(2*Math.PI),off=(ac-a0+2*Math.PI)%(2*Math.PI);if(off>0&&off<span)corners.push([off,c]);});
      corners.sort(function(a,b){return a[0]-b[0];});
      var poly=[[cx,cy],p].concat(corners.map(function(c){return c[1];})).concat([q]).map(function(v){return v[0].toFixed(1)+'px '+v[1].toFixed(1)+'px';}).join(',');
      var sh=div(W,'inset:0;background:'+ice+';clip-path:polygon('+poly+');opacity:0');
      var mx=((p[0]+q[0])/2-cx),my=((p[1]+q[1])/2-cy),L=Math.hypot(mx,my)||1;sh._dx=mx/L*innerWidth*.5;sh._dy=my/L*innerHeight*.5+H*.3;sh._r=(Math.random()-.5)*30;shards.push(sh);});
    var inA=[[frost,[{boxShadow:'inset 0 0 0 0 rgba(190,220,240,.97)'},{boxShadow:'inset 0 0 0 '+Math.ceil(Math.max(Wd,H)*.6)+'px rgba(190,220,240,.97)'}],620,'cubic-bezier(.4,0,.6,1)'],
      [fill,[{opacity:0},{opacity:0,offset:.6},{opacity:1}],620,'linear'],[svg,[{opacity:0},{opacity:0,offset:.62},{opacity:1}],980,'linear']];
    paths.forEach(function(e,i){inA.push([e,[{strokeDashoffset:1},{strokeDashoffset:1,offset:.62},{strokeDashoffset:0}],980+i*20,'ease-out']);});
    var outA=[[frost,[{opacity:1},{opacity:0,offset:.02},{opacity:0}],700,'linear'],[fill,[{opacity:1},{opacity:0,offset:.02},{opacity:0}],700,'linear'],
      [svg,[{opacity:1},{opacity:0}],260,'ease-out']];
    shards.forEach(function(sh){outA.push([sh,[{opacity:1,transform:'none'},{opacity:1,offset:.15,transform:'none'},{opacity:0,transform:'translate('+sh._dx.toFixed(0)+'px,'+sh._dy.toFixed(0)+'px) rotate('+sh._r.toFixed(1)+'deg)'}],700,'cubic-bezier(.5,0,.8,.6)']);});
    return seq(inA,fn,outA);},
  fade:function(W,fn){var d=div(W,'inset:0;background:#08050A;opacity:0');
    return seq([[d,[{opacity:0},{opacity:1}],220,'ease-in']],fn,[[d,[{opacity:1},{opacity:0}],260,'ease-out']]);}
};
/*ART-BEGIN*/
/* ── Гравюры знаков (v2.21): тёмная заливка, контур, штриховка тени, линии деталей с прорисовкой ── */
function C_(x,y,r){return 'M'+(x-r)+' '+y+'a'+r+' '+r+' 0 1 0 '+(2*r)+' 0a'+r+' '+r+' 0 1 0 '+(-2*r)+' 0Z';}
function MIR_(d){return d.replace(/(-?\d+\.?\d*)\s+(-?\d+\.?\d*)/g,function(m,x,y){return (+(100-x).toFixed(2))+' '+y;});}
function RING_(cx,cy,R,n,r,skip){var s='';for(var i=0;i<n;i++){if(skip&&skip(i))continue;var a=i*2*Math.PI/n-Math.PI/2;s+=C_(+(cx+R*Math.cos(a)).toFixed(2),+(cy+R*Math.sin(a)).toFixed(2),r);}return s;}
var EAGLE_W='M45 31 C35 25 21 22 5 21 L12 27 L3 31 L13 35 L5 40 L16 43 L9 49 L21 50 L17 56 L29 54 L37 50 C41 46 44 41 45 36 Z';
var EAGLE_F='M40 35 L12 27 M40 38 L13 35 M39 41 L16 43 M38 44 L21 50 M36 47 L29 54';
function TQ_(x0,y0,cx,cy,x1,y1,w){var dx=x1-x0,dy=y1-y0,L=Math.hypot(dx,dy)||1,nx=-dy/L*w,ny=dx/L*w,f=function(v){return +v.toFixed(2);};return 'M'+x0+' '+y0+'Q'+f(cx+nx)+' '+f(cy+ny)+' '+x1+' '+y1+'Q'+f(cx-nx)+' '+f(cy-ny)+' '+x0+' '+y0+'Z';}
function LF_(x,y,a,L,w,rev){var r=a*Math.PI/180,c=Math.cos(r),n=Math.sin(r),P=function(u,v){return (x+u*c-v*n).toFixed(2)+' '+(y+u*n+v*c).toFixed(2);},k=rev?-w:w;return 'M'+P(0,0)+'C'+P(L*.3,-k)+' '+P(L*.7,-k)+' '+P(L,0)+'C'+P(L*.7,k)+' '+P(L*.3,k)+' '+P(0,0)+'Z';}
function LAUREL_(q){return q.map(function(v){var r=v[2]*Math.PI/180;return LF_(v[0],v[1],v[2],v[3],v[4])+LF_(v[0]+Math.cos(r)*1.1,v[1]+Math.sin(r)*1.1,v[2],v[3]-2.1,v[4]-1.05,1)+TQ_(v[0]+Math.cos(r)*1.5,v[1]+Math.sin(r)*1.5,v[0]+Math.cos(r)*v[3]*.5,v[1]+Math.sin(r)*v[3]*.5,v[0]+Math.cos(r)*(v[3]-3),v[1]+Math.sin(r)*(v[3]-3),.28);}).join('');}
var GART={
 mask:{b:'M50 6.5 C65.5 6.5 77.6 16 78.6 33 C79.6 51 76 66.6 68 79 C62.4 87.4 57 92.4 50 92.4 C43 92.4 37.6 87.4 32 79 C24 66.6 20.4 51 21.4 33 C22.4 16 34.5 6.5 50 6.5 Z M21.3 37.4 C13 38 6.6 45 8.6 54.6 C10.2 62 4.4 67 2.6 77.6 L9.4 74 L12.4 81.8 C13.4 72 18.6 66.6 17.6 57.6 C16.8 51.4 18.4 47.6 21.9 46.8 Z '+MIR_('M21.3 37.4 C13 38 6.6 45 8.6 54.6 C10.2 62 4.4 67 2.6 77.6 L9.4 74 L12.4 81.8 C13.4 72 18.6 66.6 17.6 57.6 C16.8 51.4 18.4 47.6 21.9 46.8 Z'),
  s:'M0 30 H24 V100 H0 Z M52 0 H100 V100 H52 Z',hs:2.3,
  l:[{d:'M20.6 40.6 C14 42.6 11.4 48 13 55 C14 61.6 9.6 66.6 7.4 73.4',w:.8,o:.8},{d:'M79.4 40.6 C86 42.6 88.6 48 87 55 C86 61.6 90.4 66.6 92.6 73.4',w:.8,o:.8}],
  d:'M50 9.4 C64 9.4 75 18 75.8 33.2 C76.6 50.4 73.2 65.2 65.6 77.4 C60.6 85.2 56 89.6 50 89.6 C44 89.6 39.4 85.2 34.4 77.4 C26.8 65.2 23.4 50.4 24.2 33.2 C25 18 36 9.4 50 9.4 Z',
  e:'M30.4 42.6 C33.4 36.8 42.4 36.4 46.2 43.6 C41.4 47.4 34.4 47.2 30.4 42.6 Z M69.6 42.6 C66.6 36.8 57.6 36.4 53.8 43.6 C58.6 47.4 65.6 47.2 69.6 42.6 Z'+
    TQ_(28,36.4,36.6,29,46.4,35,-.95)+TQ_(72,36.4,63.4,29,53.6,35,.95)+
    TQ_(46.6,36,48.4,48,45,57.6,.6)+TQ_(53.4,36,51.6,48,55,57.6,.95)+
    TQ_(44.4,58.4,45.4,62.6,48.4,61.6,.8)+TQ_(55.6,58.4,54.6,62.6,51.6,61.6,.8)+TQ_(48,62.2,50,63.8,52,62.2,.6)+
    'M39.6 71.4 C43.4 69.2 46.6 67.4 48.4 67.6 C49.4 67.7 49.6 68.2 50 68.2 C50.4 68.2 50.6 67.7 51.6 67.6 C53.4 67.4 56.6 69.2 60.4 71.4 C56.4 71.2 53.4 71.9 50 71.9 C46.6 71.9 43.6 71.2 39.6 71.4 Z'+
    TQ_(43.4,74.6,50,78.6,56.6,74.6,.7)+TQ_(46.4,81.4,50,82.6,53.6,81.4,.45)+
    'M43.4 9.2 L45.4 9.2 L41.4 17.6 L44 24 L38.6 30.9 L40.3 34.3 L39.6 39.4 L37.8 39.4 L38.6 34.6 L36.2 30.6 L41.8 23.8 L39.2 17.4 Z M43 23.4 L48.6 27.4 L42.4 25.2 Z'+
    'M38.4 45.4 L40.2 45.4 L37.3 51.4 L40.4 56 L36 61.9 L36.6 66.4 L34.6 62 L38.4 56 L35.2 51.6 Z M36 52 L31.4 54.8 L36.4 50.6 Z'+
    [[62,14,71,23,72.4,33],[65.6,18.4,72.6,27,73.4,38],[72.8,45,71.4,56,65.4,67],[70,49,68.4,58,62.6,68],[66.8,53,65.4,61,60.6,67.6],[64.4,71,60.4,78.6,55.4,84.6],[61.4,71.6,58.4,77.4,54,82.4],[27.4,48.6,28.6,55,31,60],[29.6,60.6,32,68,36.4,75],[31.6,18,27.4,24,26.8,32],[35,13.8,29.6,18.6,28,24],[30.6,49.4,33,50.6,35,50.2],[62.6,50.4,66.6,51,69.6,48.6],[60.6,53.4,65,54.4,69,52]].map(function(q){return TQ_(q[0],q[1],q[2],q[3],q[4],q[5],.4);}).join('')},
 denarius:{b:'M50 4.6 C62 3.6 75 8.6 83.6 17.4 C92 26 96.2 38 95.2 51 C94.6 63 89.4 75.4 80.6 83.6 C72 91.8 61 95.8 49 95.2 C37 95.4 25 90.4 16.6 82 C8.4 73.6 4 62 4.8 49.6 C4.6 37.6 9.4 25.6 18 17 C26.6 8.8 38 4.2 50 4.6 Z',
  s:'M50 0 H100 V100 H0 V70 C40 74 62 60 78 30 Z',
  l:[{d:C_(50,50,38.2),w:.8,o:.75},{d:'M50 7.6 C68 7.4 84 18 90 34',w:.7,o:.6},{d:'M20 78 C29 87 40 91 52 91.6',w:.7,o:.5}],
  d:RING_(50,50,41.6,56,.95)+
    'M36 83.5 C35.6 76 35.4 71 32.6 65.6 C27.4 60 24.4 52 24.6 43.6 C25 30.6 34.6 19.6 48 19 C56.6 18.6 63 22.4 65.6 28.6 C66.8 32 67.2 35.4 68.2 39 C68.2 40.8 67.4 41.6 67.6 43 C69.4 46.4 72.4 49.4 74.8 52.8 C75.4 54.4 74 55.6 70.8 55.8 C70.4 57 71.6 58.4 72 59.8 C71.8 61 70.6 61.4 69.6 61.8 C70.6 62.6 71.2 63.8 70.6 65.2 C69.6 66 69.2 66.8 69.8 68.4 C70.6 71 69.6 74.2 66 75.2 C61.4 76 57 74.4 53.6 72.6 C52.6 76.4 54.6 80.4 59.4 84.2 C52 87.4 43 87 36 83.5 Z'+
    'M26.4 50.6 C21.6 51.6 18.6 55 17.4 60 L20.6 58.8 L21.2 62.4 C22.4 57.6 24.6 54.4 27.6 53 Z M27.4 54 C24.6 57.6 23.8 62.4 24.8 68 L27 65.6 L29 68.2 C28 62.8 28.6 58.4 30 56.4 Z',
  e:LAUREL_([[31,53,-112,11,3],[27.6,45,-88,11.5,3.1],[33.4,46.4,-70,10.5,2.9],[28.6,35.6,-64,11.5,3.1],[35.2,37.6,-46,10.5,2.9],[34,27.4,-36,11.5,3.1],[41,31,-22,10.5,2.8],[43.4,23.2,-8,11,3],[50,28.4,6,10,2.7],[54,23.4,22,10.5,2.7]])+
    TQ_(59.6,39,63.6,36.4,67.6,38.8,.95)+
    'M60.4 42.4 C62.2 40.4 65 40.4 66.6 42 C65.4 43.8 62.4 44.2 60.4 42.4 Z M64.9 41.9 A1 1 0 1 0 64.9 41.95 Z'+
    TQ_(60,44.6,63,46,65.8,44.6,.35)+TQ_(68.6,54.6,69.2,52.2,71.6,53,.6)+TQ_(67.6,45.4,69.2,49,70.2,50.6,.3)+
    'M71.2 60.3 C68 59.6 65 60 61.8 61.8 C63.8 63.6 65 64.2 65.9 64.3 L68.2 70.6 L70.4 64.2 C70.2 62.6 70.6 61.4 71.2 60.3 Z M66.1 61.3 L69.9 61.2 L68.2 68.6 Z'+
    TQ_(63.4,56.6,61,60,61,64.4,.4)+
    'M45.6 44.6 C49.2 41.6 53 44 52.4 48.6 C52 52.4 49.4 55.6 46.8 55 C44.8 54.4 45.6 51.8 45.2 49.6 C44.8 47.6 44.4 46 45.6 44.6 Z M47 46 C46.4 47 47 48.4 47.2 49.8 C47.4 51.4 46.8 53.2 47.6 53.6 C49.2 53.6 50.8 51 51.2 48.4 C51.4 45.6 49.2 44.4 47 46 Z'+TQ_(48,47.4,50.4,48.4,48.6,51.6,.45)+
    TQ_(47,58.6,47.6,67,55.6,72.6,.8)+TQ_(49.4,62,51,67,57,71.4,.35)+
    TQ_(39.4,62,42,72,40.4,82.6,.45)+TQ_(43.4,64,46.6,73,46.4,84,.35)+TQ_(47.8,69,50,76,53,84,.4)+TQ_(36.4,82,46,86,57,83.4,.5)+
    TQ_(63.2,29,65.6,30.6,65.2,34.4,1.05)+TQ_(59.6,30.6,62.6,32,62,36.2,1.05)+TQ_(55.8,31.6,58.8,33.2,58.2,37.6,1.05)+TQ_(51.8,32.6,54.6,34.4,54,38.8,1.05)+TQ_(47.8,34.2,50.4,36.4,49.6,40.6,1.05)+TQ_(44.2,37,46.6,39.4,45.4,43.4,1.05)+TQ_(41.4,40.8,43.4,43.4,41.8,47.2,1.05)+TQ_(39,45,41.4,48,39.6,52,1.05)+TQ_(37.2,50,40.2,53,38.4,57,1.05)+TQ_(61.4,29.6,64,31.4,63.4,34.8,0.5)+TQ_(57.8,31,60.6,32.6,60,36.6,0.5)+TQ_(53.8,32,56.6,33.8,56,38,0.5)+TQ_(49.8,33.4,52.4,35.2,51.8,39.6,0.5)+TQ_(46,35.4,48.4,37.8,47.4,41.8,0.5)+TQ_(42.8,38.8,45,41.4,43.4,45.2,0.5)+TQ_(40.2,43,42.4,45.6,40.6,49.4,0.5)+TQ_(38,47.6,40.6,50.4,39,54.4,0.5)+TQ_(34.6,52,37.6,55,36,59.4,0.5)+TQ_(33,55.6,36.2,58.4,35,62.6,0.5)+TQ_(35.4,57.6,38.6,60,37.6,64.2,0.5)+TQ_(42.6,49,44.4,51.4,43.2,55.4,0.5)+TQ_(41,53,43,55.6,41.4,59.4,0.5),w:1.8},
 crown:{b:'M16 72 L11 34 L29 52 L38 20 L50 46 L62 20 L71 52 L89 34 L84 72 Z M13 75 H87 V88 H13 Z'+C_(11,31,4.5)+C_(38,17,4.5)+C_(62,17,4.5)+C_(89,31,4.5)+C_(50,42,4),
  s:'M50 0 H100 V100 H50 Z M0 83 H100 V100 H0 Z',
  l:['M20 68 L17 44 L30 58 L39 30 L50 54 L61 30 L70 58 L83 44 L80 68 Z','M13 78 H87','M13 85 H87','M50 33 V38 M47.5 35.5 H52.5',
     'M27 81.5 L30 79.3 L33 81.5 L30 83.7 Z','M47 81.5 L50 79.3 L53 81.5 L50 83.7 Z','M67 81.5 L70 79.3 L73 81.5 L70 83.7 Z'],
  d:C_(29,64,1.6)+C_(50,64,2.4)+C_(71,64,1.6)},
 frame:{b:'M16 18 H84 V86 H16 Z',s:'M84 18 V86 H16 L27 75 H73 V29 Z',
  l:['M27 29 H73 V75 H27 Z','M21 23 H79 V81 H21 Z','M16 18 L27 29 M84 18 L73 29 M84 86 L73 75 M16 86 L27 75','M38 18 L50 7 L62 18',
     'M50 52 m-3 0 a3 3 0 1 1 6 0 a6 6 0 1 1 -12 0 a9 9 0 1 1 18 0 a12 12 0 1 1 -24 0 a15 15 0 1 1 30 0',
     'M30 75 V63 H34 V57 H37 V75 M63 75 V59 H66 V65 H70 V75'],
  d:C_(50,52,3.4)+C_(50,7,1.5)},
 book:{b:'M50 30 C40 22 24 19 9 22 L9 74 L6 75 L6 81 C24 77 40 79 50 86 C60 79 76 77 94 81 L94 75 L91 74 L91 22 C76 19 60 22 50 30 Z',
  s:'M38 0 H50 V100 H38 Z M0 77 H100 V100 H0 Z M91 0 H100 V100 H91 Z',
  l:['M50 30 V84','M9 74 C24 70 40 72 50 80 C60 72 76 70 91 74','M15 32 C25 29 35 30 44 34','M15 38 C25 35 35 36 44 40','M15 44 C25 41 35 42 44 46',
     'M15 50 C25 47 35 48 44 52','M15 56 C25 53 35 54 44 58','M15 62 C25 59 35 60 44 64','M56 34 C65 30 75 29 85 32','M56 40 C65 36 75 35 85 38',
     C_(70,51,7),'M70 44 V58 M63 51 H77 M65 46 L75 56 M75 46 L65 56','M56 64 C65 60 75 59 85 62','M53 84 L53 96 L55.5 93 L58 96 L58 83'],
  d:C_(70,51,1.6)},
 tremere:{r:1,b:'M50 6 L95 88 H5 Z M50 28 L76 76 H24 Z M34 62 Q50 47 66 62 Q50 74 34 62 Z',
  s:'M50 0 L100 100 H50 Z M0 80 H100 V100 H0 Z',
  l:['M50 17 L86 83 H14 Z',C_(50,61.5,6.5),'M50 44 V37 M42 47 L38 41 M58 47 L62 41','M38 63 C44 66 56 66 62 63'],
  d:C_(50,61.5,3)},
 brujah:{r:1,b:C_(50,50,44)+C_(50,50,35)+'M23 33 H77 L50 80 Z M35 40 H65 L50 66 Z',
  s:'M50 50 H100 V100 H50 Z M0 72 H100 V100 H0 Z',
  l:['M29 36.5 H71 L50 73 Z','M50 6 V14 M50 86 V94 M6 50 H14 M86 50 H94'],
  d:RING_(50,50,39.5,16,1.15,function(i){return i%4===0;})},
 bat:{b:'M50 36 C48 31 46 30 44.5 32 L42 26 L40.5 35 C33 32 24 29 13 31 C8 32 5 35 3 40 C8 38.5 12.5 40.5 14 45 C18.5 41.5 23.5 42.5 26 47 C30 43.5 35 44.5 37 50 C41 47 45.5 50.5 47 58 L50 67 L53 58 C54.5 50.5 59 47 63 50 C65 44.5 70 43.5 74 47 C76.5 42.5 81.5 41.5 86 45 C87.5 40.5 92 38.5 97 40 C95 35 92 32 87 31 C76 29 67 32 59.5 35 L58 26 L55.5 32 C54 30 52 31 50 36 Z',
  s:'M0 44 H100 V100 H0 Z',
  l:['M41 37 L13 32','M41 38.5 L14 44','M42 40 L26 46','M43.5 42 L37 49','M59 37 L87 32','M59 38.5 L86 44','M58 40 L74 46','M56.5 42 L63 49',
     'M50 39 V61','M46.5 44 L49 46.5 M53.5 44 L51 46.5 M46.5 50 L49 52.5 M53.5 50 L51 52.5'],
  d:C_(47.5,35.5,.9)+C_(52.5,35.5,.9)},
 sparrow:{b:'M18 70 C22 58 32 50 44 48 C48 39 56 34 64 36 C69 37 72 40 74 43 L84 45.5 L74 49 C73 57 68 63 60 66 C52 69 42 70 34 69 L12 79 L17 71 Z M6 83 C30 79 60 81 94 76 L95 80 C60 85 30 84 7 87 Z',
  s:'M0 60 H100 V100 H0 Z',
  l:['M38 52 C47 53 56 57 61 64','M36 56 C44 57 51 61 55 66','M33 60 C40 61 46 64 49 68','M50 41 C56 37 63 37 69 40',
     'M30 70 L14 77 M32 68 L18 72','M48 69 L46 81 M54 68 L55 80','M78 77 C82 72 86 70 90 70','M86 70 C90 66 95 67 96 69 C93 72 89 72 86 70'],
  d:C_(67,42,1.6)},
 bowl:{b:'M20 49 C22 40 30 37 37 41 C41 33 55 31 61 39 C67 35 78 39 80 49 Z M9 48 H91 C89 69 74 79 61 81 L65 92 H35 L39 81 C26 79 11 69 9 48 Z',
  s:'M50 48 H100 V100 H50 Z M0 72 H100 V100 H0 Z',
  l:['M9 48 C30 55 70 55 91 48','M15 61 C35 68 65 68 85 61','M19 67 C37 74 63 74 81 67','M37 86 H63',
     'M40 30 C35 24 45 21 40 14 C37 10 42 7 41 4','M58 29 C63 23 54 19 59 12','M30 44 C34 42 38 43 40 45 M48 38 C52 36 56 37 58 40 M64 44 C67 42 71 43 73 46'],
  d:C_(26,36,.9)+C_(70,33,.8)+C_(50,27,.9)+C_(33,30,.7)},
 eagle:{b:'M44 28 C42 40 41 52 44 62 L38 84 L46 77 L50 88 L54 77 L62 84 L56 62 C59 52 58 40 56 28 Z '+EAGLE_W+' '+MIR_(EAGLE_W)+' '+C_(50,20,7.5)+' M56 17 L67 20 L56 24 Z',
  s:'M0 48 H100 V100 H0 Z',
  l:[EAGLE_F,MIR_(EAGLE_F),'M45 40 L50 44 L55 40 M45 48 L50 52 L55 48 M45 56 L50 60 L55 56','M50 70 V86 M46 70 L42 80 M54 70 L58 80','M43 25 C46 29 54 29 57 25'],
  d:C_(52.5,18.5,1.4)},
 ball:{b:C_(50,40,29)+'M40 67 H60 V73 H40 Z M30 73 H70 L76 89 H24 Z',
  s:'M0 0 H100 V100 H0 Z'+C_(41,31,27),sr:1,
  l:['M52 11 L47 24 L55 32 L44 44','M55 32 L68 29 L77 33','M44 44 L31 50 L22 48','M44 44 L51 57 L47 68','M51 57 L63 60','M30 28 C33 20 40 15 48 14','M28 79 H72 M26 84 H74','M34 34 C35 31 37 29 39 28'],
  d:C_(62,22,1.2)+C_(36,52,.8)},
 fist:{b:'M27 30 C27 22 36 22 37 28 C37 19 47 19 48 26 C48 19 58 19 59 27 C60 21 70 21 70 30 L70 52 C70 59 66 63 60 65 L60 92 L37 92 L37 65 C31 61 27 55 27 48 Z',
  s:'M54 0 H100 V100 H54 Z M0 66 H100 V100 H0 Z',
  l:['M37 28 V42','M48 26 V42','M59 27 V42','M28 34 C30 36 34 36 36 34 M38 32 C41 34 45 34 47 32 M49 32 C52 34 56 34 58 32 M60 33 C63 35 67 35 69 33',
     'M27 46 C37 43 50 45 57 50 C52 55 41 56 31 55','M37 74 H60','M37 79 H60']},
 scales:{b:'M48 14 H52 V82 H48 Z M14 24 H86 V28 H14 Z'+C_(50,12,4)+'M34 82 H66 L70 90 H30 Z M6 58 H34 C34 66 28 70 20 70 C12 70 6 66 6 58 Z M66 58 H94 C94 66 88 70 80 70 C72 70 66 66 66 58 Z',
  s:'M0 62 H100 V100 H0 Z',
  l:['M16 28 L8 58 M16 28 L32 58 M84 28 L68 58 M84 28 L92 58','M14 26 H86','M45 40 H55 M45 44 H55','M32 86 H68','M6 58 C12 61 28 61 34 58 M66 58 C72 61 88 61 94 58'],
  d:C_(16,27,1.5)+C_(84,27,1.5)}
};
var gUID=0;
function engrave(name,ink,fill){var a=GART[name];if(!a)return '';var id='gx'+(++gUID),sw=a.w||1.7;
  var h='<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><defs>'+
   '<pattern id="'+id+'h" width="2.6" height="2.6" patternUnits="userSpaceOnUse" patternTransform="rotate(-38)"><line x1="0" y1="0" x2="0" y2="2.6" stroke="'+ink+'" stroke-width=".75"/></pattern>'+
   '<clipPath id="'+id+'c"><path d="'+a.b+'"'+(a.r?' clip-rule="evenodd"':'')+'/></clipPath></defs>'+
   '<path class="gl-base" d="'+a.b+'" fill="'+fill+'"'+(a.r?' fill-rule="evenodd"':'')+'/>'+
   '<g class="gl-sh" clip-path="url(#'+id+'c)"><path d="'+a.s+'" fill="url(#'+id+'h)"'+(a.sr?' fill-rule="evenodd"':'')+'/></g>'+
   '<path class="gl-ln" pathLength="1" d="'+a.b+'" fill="none" stroke="'+ink+'" stroke-width="'+sw+'" stroke-linejoin="round"/>';
  (a.l||[]).forEach(function(d,i){h+='<path class="gl-ln" pathLength="1" style="animation-delay:calc((var(--gd,0ms) + '+(.18+i*.06).toFixed(2)+'s) * var(--ts,1))" d="'+d+'" fill="none" stroke="'+ink+'" stroke-width="1.15" stroke-linecap="round" stroke-linejoin="round"/>';});
  if(a.d)h+='<path class="gl-dt" d="'+a.d+'" fill="'+ink+'"/>';
  return h+'</svg>';}
function isDark(c){var m=/^#([0-9a-f]{6})$/i.exec(c||'');if(!m)return false;var n=parseInt(m[1],16);return ((n>>16)*.3+((n>>8)&255)*.59+(n&255)*.11)<90;}
/*ART-GLYPH-END*/
/* ── Фактуры шторок (v2.22): шум SVG как плитки фона; темп и пауза ── */
var TSc=1.3,HOLDc=250;
var HOLD_OF={ash:650,banner:700,vitrine:700,dots:650,brush:650,page:650,candles:600,flag:550,folder:450,ink:500,curtain:400,leaves:350};
function NZ(o){var s='<svg xmlns="http://www.w3.org/2000/svg" width="'+o.s+'" height="'+o.s+'"><filter id="n" x="0" y="0" width="100%" height="100%"><feTurbulence type="'+(o.t||'fractalNoise')+'" baseFrequency="'+o.f+'" numOctaves="'+(o.o||3)+'" seed="'+(o.seed||3)+'" stitchTiles="stitch"/>'+
  '<feColorMatrix values="0 0 0 0 '+o.r+' 0 0 0 0 '+o.g+' 0 0 0 0 '+o.b+' 0 0 0 '+o.k+' '+o.c+'"/></filter><rect width="100%" height="100%" filter="url(#n)"/></svg>';
  return 'url("data:image/svg+xml,'+encodeURIComponent(s)+'") 0 0/'+o.s+'px '+o.s+'px';}
var TXC={};function TX(n,o){return TXC[n]||(TXC[n]=NZ(o));}
function spots(n,col,r0,r1){var a=[];for(var i=0;i<n;i++){var r=rn(r0,r1).toFixed(0);a.push('radial-gradient(circle at '+rn(5,95).toFixed(0)+'% '+rn(5,95).toFixed(0)+'%,'+col+' 0,rgba(0,0,0,0) '+r+'px)');}return a.join(',');}
var TEX={
  grain:function(){return {bg:TX('g',{f:.85,o:2,r:0,g:0,b:0,k:1.5,c:-.55,s:180}),op:.5};},
  paper:function(){return {bg:spots(4,'rgba(140,95,40,.16)',30,90)+','+TX('pg',{f:.75,o:3,r:.3,g:.2,b:.1,k:1.5,c:-.55,s:200})+','+TX('pm',{f:.02,o:3,r:.35,g:.24,b:.12,k:1.1,c:-.42,s:520,seed:7}),op:.6};},
  card:function(){var x=rn(55,80).toFixed(0),y=rn(15,40).toFixed(0);
    return {bg:'radial-gradient(circle at '+x+'% '+y+'%,rgba(0,0,0,0) 0 34px,rgba(110,70,30,.22) 35px 38px,rgba(110,70,30,.08) 39px 41px,rgba(0,0,0,0) 42px),'+spots(3,'rgba(120,80,30,.16)',40,110)+','+TX('pg',{f:.75,o:3,r:.3,g:.2,b:.1,k:1.5,c:-.55,s:200})+','+TX('pm',{f:.02,o:3,r:.35,g:.24,b:.12,k:1.1,c:-.42,s:520,seed:7}),op:.7,sh:'inset 0 0 40px rgba(90,55,20,.35)'};},
  parch:function(){return {bg:spots(5,'rgba(150,100,40,.18)',20,70)+','+TX('pg',{f:.75,o:3,r:.3,g:.2,b:.1,k:1.5,c:-.55,s:200})+','+TX('pm',{f:.02,o:3,r:.35,g:.24,b:.12,k:1.1,c:-.42,s:520,seed:7}),op:.7,sh:'inset 0 0 90px rgba(120,75,25,.4)'};},
  velvet:function(){return {bg:TX('vl',{f:.008,o:3,r:1,g:.85,b:.85,k:.4,c:-.16,s:700,seed:5})+','+TX('vd',{f:.55,o:3,r:0,g:0,b:0,k:1.5,c:-.5,s:220}),op:.75};},
  weave:function(){return {bg:TX('wh',{f:'0.9 0.06',o:2,r:0,g:0,b:0,k:1.3,c:-.45,s:200})+','+TX('wv',{f:'0.06 0.9',o:2,r:0,g:0,b:0,k:1.3,c:-.45,s:200,seed:9})+','+TX('wl',{f:.01,o:3,r:1,g:1,b:1,k:.6,c:-.22,s:600,seed:4}),op:.6};},
  metal:function(){return {bg:TX('ml',{f:'0.002 0.7',o:2,r:1,g:1,b:.9,k:1.2,c:-.35,s:400})+','+TX('md',{f:'0.002 0.7',o:2,r:0,g:0,b:0,k:1.2,c:-.4,s:400,seed:8}),op:.55};},
  canvas:function(){return {bg:TX('cs',{f:'0.002 0.3',o:3,r:0,g:0,b:0,k:1.6,c:-.55,s:600})+','+TX('cl',{f:'0.003 0.45',o:2,r:1,g:.85,b:.8,k:1,c:-.38,s:600,seed:6})+','+TX('wh',{f:'0.9 0.06',o:2,r:0,g:0,b:0,k:1.3,c:-.45,s:200}),op:.75};},
  leather:function(){return {bg:TX('lf',{f:.35,o:4,r:0,g:0,b:0,k:1.9,c:-.62,s:260})+','+TX('lm',{f:.03,o:3,r:.08,g:.03,b:0,k:1.2,c:-.4,s:520,seed:2})+','+TX('ll',{f:.02,o:2,r:1,g:.8,b:.6,k:.5,c:-.2,s:600,seed:11}),op:.75};},
  slate:function(){return {bg:TX('sl',{f:.4,o:4,r:.8,g:.85,b:.8,k:.8,c:-.32,s:300})+','+TX('sm',{f:.01,o:3,r:0,g:0,b:0,k:1,c:-.35,s:700,seed:12}),op:.45};},
  wax:function(){return {bg:TX('wx',{f:.15,o:2,r:.3,g:.2,b:.1,k:.9,c:-.3,s:120}),op:.55};},
  fog:function(){return {bg:TX('fg',{f:.006,o:4,r:.62,g:.6,b:.58,k:1.3,c:-.38,s:900}),op:1};},
  ember:function(){return {bg:TX('em',{f:.008,o:4,r:.25,g:.12,b:.08,k:1.3,c:-.38,s:900,seed:13}),op:1};},
  ink:function(){return {bg:TX('ik',{f:.9,o:2,r:.9,g:.8,b:.6,k:1,c:-.5,s:160})+','+TX('im',{f:.015,o:3,r:.2,g:.12,b:.05,k:1,c:-.35,s:600,seed:10}),op:.35};},
  gloss:function(){return {bg:TX('gl',{f:'0.004 0.05',o:3,r:1,g:.6,b:.6,k:.9,c:-.35,s:700,seed:14}),op:.5};}
};
function texIn(el,name){var t=TEX[name]&&TEX[name]();if(!t)return null;var d=document.createElement('div');
  d.style.cssText='position:absolute;inset:0;border-radius:inherit;pointer-events:none;background:'+t.bg+';opacity:'+t.op+(t.sh?';box-shadow:'+t.sh:'');el.appendChild(d);return d;}
/* ── Шторки v2.21: многослойные сцены ── */
function dv(p,st,cls){var tn=null;st=st.replace(/tex:([a-z]+);/,function(_,n){tn=n;return '';});var d=document.createElement('div');d.style.cssText='position:absolute;'+st;if(cls)d.className=cls;p.appendChild(d);if(tn)texIn(d,tn);return d;}
function rn(a,b){return a+Math.random()*(b-a);}
function at(kf,dl,D){var o=Math.max(0,Math.min(.97,dl/D));if(!o)return kf;var has=kf.some(function(f){return f.offset!=null;}),m=kf.length-1,out=[kf[0]],k0={};
  for(var k in kf[0])if(k!=='offset')k0[k]=kf[0][k];k0.offset=o;out.push(k0);
  for(var i=1;i<=m;i++){var f={};for(var q in kf[i])f[q]=kf[i][q];
    if(f.offset!=null)f.offset=o+(1-o)*f.offset;else if(!has&&i<m)f.offset=o+(1-o)*i/m;out.push(f);}
  return out;}
function sparks(P,n,D,o){o=o||{};var L=[];for(var i=0;i<n;i++){
  var x=o.x!=null?o.x+rn(-o.w/2,o.w/2):rn(0,innerWidth),y=o.y!=null?(typeof o.y==='function'?0:o.y+rn(-20,20)):rn(innerHeight*.45,innerHeight+10),
      z=rn(2,o.big||5),t0=o.t?o.t(i):rn(0,o.spread==null?.55:o.spread),rise=rn(innerHeight*(o.r0||.2),innerHeight*(o.r1||.6)),dx=rn(-70,70);
  if(typeof o.y==='function')y=o.y(t0);
  var e=dv(P,'left:'+x.toFixed(0)+'px;top:'+y.toFixed(0)+'px;width:'+z.toFixed(1)+'px;height:'+z.toFixed(1)+'px;border-radius:50%;background:'+(o.c||'#FFC778')+';box-shadow:0 0 '+(z*2.4).toFixed(0)+'px '+(z*.7).toFixed(1)+'px '+(o.g||'rgba(255,110,30,.85)')+';opacity:0');
  var a=Math.min(.9,t0),b=Math.min(.96,a+.06);
  L.push([e,[{opacity:0,transform:'translate(0,0)'},{opacity:0,transform:'translate(0,0)',offset:a},{opacity:1,offset:b},{opacity:0,transform:'translate('+dx.toFixed(0)+'px,'+(-rise).toFixed(0)+'px) scale(.4)'}],D,'ease-out']);}
  return L;}
function motes(P,n,D,box,col){var L=[];for(var i=0;i<n;i++){var x=rn(box[0],box[2]),y=rn(box[1],box[3]),z=rn(1.5,3.2);
  var e=dv(P,'left:'+x+'px;top:'+y+'px;width:'+z+'px;height:'+z+'px;border-radius:50%;background:'+col+';opacity:0');
  L.push([e,at([{opacity:0,transform:'none'},{opacity:.9,offset:.4},{opacity:0,transform:'translate('+rn(-40,40).toFixed(0)+'px,'+rn(-60,-10).toFixed(0)+'px)'}],rn(0,D*.4),D),D,'ease-out']);}
  return L;}

/* Титул: пепел и угли, корона, пелена прогорает снизу вверх */
WIPES.ash=function(W,fn){var Wd=innerWidth,H=innerHeight,box=dv(W,'inset:0;overflow:hidden'),D=1300;
  var bg=dv(box,'inset:0;background:radial-gradient(ellipse at 50% 62%,#2E150C,#130907 58%,#060302);opacity:0');
  var glow=dv(box,'left:-10vw;right:-10vw;bottom:-25vh;height:65vh;background:radial-gradient(ellipse at 50% 100%,rgba(232,119,42,.5),rgba(232,119,42,0) 70%);opacity:0');
  var inA=[[bg,[{opacity:0},{opacity:1}],420,'ease-in'],[glow,[{opacity:0},{opacity:1},{opacity:.7},{opacity:1}],D,'ease-in-out']];
  for(var i=0;i<4;i++){var r=Math.max(Wd,H)*rn(.35,.55),s=dv(box,'left:'+(rn(0,Wd)-r).toFixed(0)+'px;top:'+(H*.65-r).toFixed(0)+'px;width:'+(2*r).toFixed(0)+'px;height:'+(2*r).toFixed(0)+'px;border-radius:50%;background:radial-gradient(circle,rgba(80,58,50,.5),rgba(80,58,50,0) 64%);opacity:0');
    inA.push([s,[{opacity:0,transform:'translateY(22vh) scale(.8)'},{opacity:1,transform:'translateY(-8vh) scale(1.12)'}],D,'ease-out']);}
  var fogA=dv(box,'left:-20%;top:-20%;width:140%;height:140%;tex:ember;opacity:0'),fogB=dv(box,'left:-20%;top:-20%;width:140%;height:140%;tex:fog;opacity:0;mix-blend-mode:screen');
  inA.push([fogA,[{opacity:0,transform:'translate(0,6vh)'},{opacity:.6,transform:'translate(-3vw,-4vh)'}],D,'ease-out'],[fogB,[{opacity:0,transform:'translate(0,8vh) scale(1.1)'},{opacity:.1,transform:'translate(4vw,-6vh) scale(1)'}],D,'ease-out']);
  var g=glyph(W,'crown','#EBA552','#170B06',176);box.appendChild(g);g.style.setProperty('--gd','420ms');
  inA.push([g,[{opacity:0,transform:'translateY(16px) scale(.9)'},{opacity:0,transform:'translateY(16px) scale(.9)',offset:.3},{opacity:1,transform:'none'}],D,'cubic-bezier(.2,.7,.3,1)']);
  inA=inA.concat(sparks(box,Math.round(Wd/20),D,{spread:.75}));
  var n=30,J=[];for(var k=0;k<=n;k++)J.push(rn(-1.2,1.2));
  function edge(y){var a=['0% 0%','100% 0%'];for(var k=n;k>=0;k--)a.push((k*100/n).toFixed(1)+'% '+(y+J[k]).toFixed(1)+'%');return 'polygon('+a.join(',')+')';}
  var ln=flameStrip(W,Wd),FB=ln._base;ln.style.opacity=0;
  var D2=1000,outA=[[box,[{clipPath:edge(105)},{clipPath:edge(-8)}],D2,'linear'],
    [ln,[{opacity:1,transform:'translateY('+(H*1.05-FB).toFixed(0)+'px)'},{opacity:1,transform:'translateY('+(-FB)+'px)',offset:.93},{opacity:0,transform:'translateY('+(-H*.08-FB).toFixed(0)+'px)'}],D2,'linear']];
  outA=outA.concat(sparks(W,Math.round(Wd/14),D2,{t:function(){return rn(.03,.88);},y:function(t){return H*(1.05-1.13*t);},r0:.06,r1:.2,big:4}));
  return seq(inA,fn,outA);};

/* Эден: ламбрекен, бархатные кулисы с неоновой кромкой, прожектор */
WIPES.curtain=function(W,fn){var D=1150;
  var vel='repeating-linear-gradient(90deg,#2E040D 0,#5A0A1C 10px,#8E1630 18px,#B42642 21px,#7A0F26 27px,#3A0511 40px)';
  var sh='linear-gradient(180deg,rgba(0,0,0,.55),rgba(0,0,0,0) 22%,rgba(0,0,0,0) 72%,rgba(0,0,0,.55))';
  function panel(s){var p=dv(W,(s<0?'left:0;':'right:0;')+'top:0;bottom:0;width:52vw;tex:velvet;background:'+sh+','+vel+';box-shadow:'+(s<0?'14px':'-14px')+' 0 30px rgba(0,0,0,.6);transform:translateX('+(s*100)+'%)');
    dv(p,(s<0?'right:0;':'left:0;')+'top:0;bottom:0;width:18px;background:linear-gradient(90deg,'+(s<0?'rgba(255,42,79,0),rgba(255,42,79,.55)':'rgba(255,42,79,.55),rgba(255,42,79,0)')+')');
    dv(p,'left:0;right:0;bottom:0;height:30px;border-top:3px solid #D9B65C;background:repeating-linear-gradient(90deg,#D9B65C 0 2px,#8A6A24 2px 4px,rgba(0,0,0,0) 4px 7px);-webkit-mask-image:linear-gradient(180deg,#000 60%,transparent);mask-image:linear-gradient(180deg,#000 60%,transparent)');
    return p;}
  var back=dv(W,'inset:0;background:#0A0206;opacity:0'),L=panel(-1),R=panel(1);
  var spot=dv(W,'left:50%;top:0;width:70vw;margin-left:-35vw;height:100vh;background:linear-gradient(180deg,rgba(255,220,232,.26),rgba(255,42,79,.06) 75%,rgba(255,42,79,0));clip-path:polygon(44% 0,56% 0,100% 100%,0 100%);opacity:0');
  var seam=dv(W,'left:50%;top:15vh;bottom:0;width:3px;margin-left:-1.5px;background:#FF5A78;box-shadow:0 0 16px 5px rgba(255,42,79,.75);opacity:0;transform:scaleY(0);transform-origin:50% 0');
  var val=dv(W,'left:0;right:0;top:0;height:15vh;tex:velvet;background:linear-gradient(180deg,rgba(0,0,0,.35),rgba(0,0,0,0) 70%),'+vel+';border-bottom:3px solid #D9B65C;box-shadow:0 10px 24px rgba(0,0,0,.6);transform:translateY(-130%)');
  dv(val,'left:0;right:0;bottom:-21px;height:20px;background:radial-gradient(circle at 50% 0,#6E0B22 0 15px,#D9B65C 15px 17px,rgba(0,0,0,0) 17.5px) 0 0/36px 36px repeat-x');
  var inA=[[back,[{opacity:0},{opacity:.85}],300,'ease-in'],[val,[{transform:'translateY(-130%)'},{transform:'translateY(4%)',offset:.8},{transform:'none'}],420,'cubic-bezier(.5,0,.3,1)'],
    [L,at([{transform:'translateX(-100%) skewX(0)'},{transform:'translateX(1.5%) skewX(-2deg)',offset:.8},{transform:'none'}],120,880),880,'cubic-bezier(.6,0,.35,1)'],
    [R,at([{transform:'translateX(100%) skewX(0)'},{transform:'translateX(-1.5%) skewX(2deg)',offset:.8},{transform:'none'}],120,880),880,'cubic-bezier(.6,0,.35,1)'],
    [seam,at([{opacity:0,transform:'scaleY(0)'},{opacity:1,transform:'scaleY(1)'}],820,D),D,'ease-out'],
    [spot,at([{opacity:0},{opacity:.9,offset:.5},{opacity:.35,offset:.62},{opacity:1}],760,D),D,'linear']];
  var outA=[[spot,[{opacity:1},{opacity:0}],220,'ease-out'],[seam,[{opacity:1},{opacity:0}],200,'ease-out'],
    [L,[{transform:'none'},{transform:'translateX(-50%) skewX(3deg)',offset:.5},{transform:'translateX(-104%)'}],760,'cubic-bezier(.55,0,.4,1)'],
    [R,[{transform:'none'},{transform:'translateX(50%) skewX(-3deg)',offset:.5},{transform:'translateX(104%)'}],760,'cubic-bezier(.55,0,.4,1)'],
    [val,at([{transform:'none'},{transform:'translateY(-130%)'}],520,880),880,'ease-in'],[back,at([{opacity:.85},{opacity:0}],300,880),880,'ease-out']];
  return seq(inA,fn,outA);};

/* Досье: папка, три листа падают веером, фото со скрепкой и штамп */
WIPES.folder=function(W,fn){var H=innerHeight,Wd=innerWidth,D=1300;
  var bg=dv(W,'inset:0;tex:grain;background:radial-gradient(ellipse at 50% 40%,#2C251C,#100D0A 70%);opacity:0');
  var fw=Math.min(Wd*.84,700),fh=Math.min(H*.78,860),fx=(Wd-fw)/2,fy=(H-fh)/2+8;
  var back=dv(W,'left:'+(fx-16)+'px;top:'+(fy-8)+'px;width:'+(fw+32)+'px;height:'+(fh+22)+'px;tex:card;background:repeating-linear-gradient(115deg,rgba(255,255,255,.04) 0 2px,rgba(0,0,0,.03) 2px 5px),linear-gradient(160deg,#D2B57E,#B8975F);border-radius:6px;box-shadow:0 22px 50px rgba(0,0,0,.65);transform:translateY('+H+'px)');
  dv(back,'left:6%;top:-25px;width:28%;height:27px;background:#CBAC74;border-radius:9px 9px 0 0');
  var rot=[-3.5,2.6,-1],sheets=[],st=null,inA=[[bg,[{opacity:0},{opacity:1}],320,'ease-in'],[back,[{transform:'translateY('+H+'px)'},{transform:'translateY(-8px)',offset:.8},{transform:'none'}],560,'cubic-bezier(.3,.7,.3,1)']];
  for(var i=0;i<3;i++){var s=dv(W,'left:'+fx+'px;top:'+fy+'px;width:'+fw+'px;height:'+fh+'px;tex:paper;background:linear-gradient(180deg,#F5EFE0,#E8DFC9);box-shadow:0 8px 18px rgba(0,0,0,.35);transform:translateY('+(-H*1.15).toFixed(0)+'px) rotate('+(rot[i]*4)+'deg)');
    dv(s,'left:9%;top:7%;width:46%;height:15px;background:#2B2620');dv(s,'left:9%;top:calc(7% + 24px);width:30%;height:6px;background:rgba(43,38,32,.45)');
    var y0=i===2?46:20;for(var k=0;k<14;k++){var yy=y0+k*3.8;if(yy>90)break;dv(s,'left:9%;top:'+yy+'%;height:5px;width:'+rn(52,82).toFixed(0)+'%;background:rgba(43,38,32,'+rn(.3,.6).toFixed(2)+')');}
    if(i===2){var ph=dv(s,'right:9%;top:6%;width:27%;height:33%;background:linear-gradient(180deg,#8E8A82,#5C5852);box-shadow:inset 0 0 0 7px #F5EFE0,0 4px 8px rgba(0,0,0,.35);transform:rotate(3deg)');
      dv(ph,'left:50%;top:22%;width:30%;height:28%;margin-left:-15%;border-radius:50%;background:#34312C');dv(ph,'left:22%;right:22%;bottom:7px;height:32%;border-radius:50% 50% 0 0;background:#34312C');
      dv(ph,'right:16%;top:-17px;width:16px;height:54px;border:3px solid #A9B1BA;border-radius:9px');
      st=dv(s,'left:9%;top:23%;width:30%;height:44px;border:3px solid rgba(150,25,25,.8);border-radius:4px;transform:rotate(-6deg);opacity:0');dv(st,'left:10%;right:10%;top:15px;height:6px;background:rgba(150,25,25,.8)');}
    sheets.push(s);
    inA.push([s,at([{transform:'translateY('+(-H*1.15).toFixed(0)+'px) rotate('+(rot[i]*4)+'deg)'},{transform:'translateY(8px) rotate('+rot[i]+'deg)',offset:.8},{transform:'rotate('+rot[i]+'deg)'}],320+i*170,880+i*170),880+i*170,'cubic-bezier(.35,.6,.3,1)']);}
  inA.push([st,at([{opacity:0,transform:'rotate(-6deg) scale(1.9)'},{opacity:1,transform:'rotate(-6deg) scale(1)'}],1080,D),D,'cubic-bezier(.5,0,.6,1)']);
  var outA=[];sheets.slice().reverse().forEach(function(s,j){var i=2-j;outA.push([s,at([{transform:'rotate('+rot[i]+'deg)'},{transform:'translate('+((i-1)*90)+'px,-118vh) rotate('+(rot[i]*5)+'deg)'}],j*90,620+j*90),620+j*90,'cubic-bezier(.55,0,.5,1)']);});
  outA.push([back,at([{transform:'none'},{transform:'translateY(-120vh)'}],260,900),900,'cubic-bezier(.55,0,.5,1)'],[bg,at([{opacity:1},{opacity:0}],420,900),900,'ease-out']);
  return seq(inA,fn,outA);};

/* Летопись: чернильная клякса с брызгами, золотой росчерк пера, чернила уходят в точку */
WIPES.ink=function(W,fn,pt){var Wd=innerWidth,H=innerHeight,x=pt?pt.x:Wd/2,y=pt?pt.y:H/2,R=Math.hypot(Math.max(x,Wd-x),Math.max(y,H-y))+40,D=1300;
  var NS='http://www.w3.org/2000/svg',svg=document.createElementNS(NS,'svg');svg.setAttribute('width',Wd);svg.setAttribute('height',H);svg.style.cssText='position:absolute;left:0;top:0;overflow:visible';W.appendChild(svg);
  function circ(cx,cy,r,f){var c=document.createElementNS(NS,'circle');c.setAttribute('cx',cx.toFixed(0));c.setAttribute('cy',cy.toFixed(0));c.setAttribute('r',r.toFixed(0));c.setAttribute('fill',f||'#20150C');c.style.transformBox='fill-box';c.style.transformOrigin='center';c.style.transform='scale(0)';svg.appendChild(c);return c;}
  var inA=[];
  for(var i=0;i<26;i++){var a=rn(0,6.28),d=rn(70,Math.max(Wd,H)*.55),c=circ(x+Math.cos(a)*d,y+Math.sin(a)*d,rn(3,15));inA.push([c,at([{transform:'scale(0)'},{transform:'scale(1.25)',offset:.7},{transform:'scale(1)'}],rn(60,420),900),900,'ease-out']);}
  for(var j=0;j<12;j++){var a2=rn(0,6.28),d2=rn(30,R*.45),c2=circ(x+Math.cos(a2)*d2,y+Math.sin(a2)*d2,rn(40,R*.4));inA.push([c2,at([{transform:'scale(0)'},{transform:'scale(1)'}],rn(80,300),950),950,'cubic-bezier(.4,0,.3,1)']);}
  var main=circ(x,y,R);inA.push([main,[{transform:'scale(0)'},{transform:'scale(.07)',offset:.15},{transform:'scale(1)'}],950,'cubic-bezier(.55,0,.35,1)']);
  var sheen=dv(W,'inset:0;tex:ink;background:radial-gradient(circle at '+(x-70).toFixed(0)+'px '+(y-70).toFixed(0)+'px,rgba(255,236,200,.12),rgba(255,236,200,0) 38%),repeating-linear-gradient(0deg,rgba(255,255,255,.012) 0 1px,transparent 1px 4px);opacity:0');
  inA.push([sheen,at([{opacity:0},{opacity:1}],700,D),D,'ease-out']);
  var Lw=Math.min(Wd*.72,640),sx=(Wd-Lw)/2,cy=H/2,amp=[-22,30,-16,26,-30,18,-24,12],dd='M'+sx.toFixed(0)+' '+cy;
  for(var k=1;k<=8;k++){var px=sx+Lw*k/8;dd+=' Q'+(px-Lw/16).toFixed(0)+' '+(cy+amp[k-1])+' '+px.toFixed(0)+' '+cy;}
  dd+=' C'+(sx+Lw+40).toFixed(0)+' '+(cy-30)+' '+(sx+Lw+10).toFixed(0)+' '+(cy-52)+' '+(sx+Lw-12).toFixed(0)+' '+(cy-26);
  var fl=document.createElementNS(NS,'path');fl.setAttribute('d',dd);fl.setAttribute('fill','none');fl.setAttribute('stroke','#D2AE5E');fl.setAttribute('stroke-width','2.6');fl.setAttribute('stroke-linecap','round');fl.setAttribute('pathLength','1');
  fl.style.strokeDasharray='1 1';fl.style.strokeDashoffset='1';fl.style.filter='drop-shadow(0 0 4px rgba(210,174,94,.7))';svg.appendChild(fl);
  inA.push([fl,at([{strokeDashoffset:1},{strokeDashoffset:0}],760,D),D,'cubic-bezier(.45,0,.3,1)']);
  var outA=[[fl,[{opacity:1},{opacity:0}],220,'ease-out'],[sheen,[{opacity:1},{opacity:0}],260,'ease-out'],
    [svg,[{clipPath:'circle('+R.toFixed(0)+'px at '+x.toFixed(0)+'px '+y.toFixed(0)+'px)'},{clipPath:'circle(0px at '+x.toFixed(0)+'px '+y.toFixed(0)+'px)'}],820,'cubic-bezier(.6,0,.4,1)']];
  return seq(inA,fn,outA);};

/* Витрина: бархатные створки с золотой кантовкой, прожектор, подушка, блик по стеклу */
WIPES.vitrine=function(W,fn){var D=1450;
  var vel='radial-gradient(ellipse at 50% 120%,rgba(130,24,46,.4),rgba(0,0,0,0) 60%),repeating-linear-gradient(90deg,rgba(255,255,255,.018) 0 1px,rgba(0,0,0,.05) 1px 3px),#1A060C';
  var t=dv(W,'left:0;right:0;top:0;height:51vh;tex:velvet;background:'+vel+';box-shadow:inset 0 -2px 0 #D9B65C,inset 0 -9px 0 #1A060C,inset 0 -10px 0 rgba(217,182,92,.55),0 8px 20px rgba(0,0,0,.6);transform:translateY(-100%)');
  var b=dv(W,'left:0;right:0;bottom:0;height:51vh;tex:velvet;background:'+vel+';box-shadow:inset 0 2px 0 #D9B65C,inset 0 9px 0 #1A060C,inset 0 10px 0 rgba(217,182,92,.55),0 -8px 20px rgba(0,0,0,.6);transform:translateY(100%)');
  var spot=dv(W,'left:50%;top:0;width:70vw;margin-left:-35vw;height:100vh;background:linear-gradient(180deg,rgba(255,236,190,.3),rgba(255,236,190,.06) 75%,rgba(255,236,190,0));clip-path:polygon(44% 0,56% 0,80% 100%,20% 100%);opacity:0');
  var pool=dv(W,'left:50%;top:50%;width:380px;height:90px;margin:66px 0 0 -190px;border-radius:50%;background:radial-gradient(ellipse,rgba(255,226,160,.28),rgba(255,226,160,0) 70%);opacity:0');
  var cush=dv(W,'left:50%;top:50%;width:210px;height:48px;margin:60px 0 0 -105px;border-radius:50%;tex:velvet;background:radial-gradient(ellipse at 50% 32%,#8A1C36,#3A0814 72%);box-shadow:0 10px 18px rgba(0,0,0,.65),inset 0 -4px 8px rgba(0,0,0,.4);opacity:0');
  var g=glyph(W,W.dataset.glyph||'sparrow','#DDBB62');g.style.setProperty('--gd','560ms');
  var gl=dv(W,'left:0;top:-20vh;width:24vw;height:140vh;background:linear-gradient(90deg,rgba(255,255,255,0),rgba(255,255,255,.14) 42%,rgba(255,255,255,.34) 50%,rgba(255,255,255,.14) 58%,rgba(255,255,255,0));transform:translateX(-40vw) skewX(-18deg)');
  var cl='cubic-bezier(.6,0,.4,1)',inA=[[t,[{transform:'translateY(-100%)'},{transform:'translateY(1.5%)',offset:.85},{transform:'none'}],520,cl],[b,[{transform:'translateY(100%)'},{transform:'translateY(-1.5%)',offset:.85},{transform:'none'}],520,cl],
    [spot,at([{opacity:0},{opacity:.7,offset:.4},{opacity:.3,offset:.55},{opacity:1}],480,D),D,'linear'],[pool,at([{opacity:0},{opacity:1}],520,D),D,'ease-out'],
    [cush,at([{opacity:0,transform:'translateY(10px)'},{opacity:1,transform:'none'}],460,900),900,'ease-out'],
    [g,at([{opacity:0,transform:'translateY(-10px)'},{opacity:1,transform:'none'}],520,1000),1000,'ease-out'],
    [gl,at([{transform:'translateX(-40vw) skewX(-18deg)'},{transform:'translateX(130vw) skewX(-18deg)'}],860,D),D,'cubic-bezier(.45,0,.35,1)']];
  var outA=[[g,[{opacity:1},{opacity:0}],520,'ease-in-out'],[cush,[{opacity:1},{opacity:0}],220,'ease-out'],[pool,[{opacity:1},{opacity:0}],220,'ease-out'],[spot,[{opacity:1},{opacity:0}],260,'ease-out'],
    [t,at([{transform:'none'},{transform:'translateY(-100%)'}],140,700),700,cl],[b,at([{transform:'none'},{transform:'translateY(100%)'}],140,700),700,cl]];
  return seq(inA,fn,outA);};

/* Геральдика: золотое древко, полотно с вышитой каймой и кистью, знак проступает вышивкой */
WIPES.banner=function(W,fn){var c=W.dataset.crest||'#8E3BC4',H=innerHeight,Wd=innerWidth,D=1350;
  var bw=Math.min(Wd*.88,760),bx=(Wd-bw)/2,bh=H*1.02,NS='http://www.w3.org/2000/svg';
  var back=dv(W,'inset:0;tex:grain;background:radial-gradient(ellipse at 50% 40%,#1B1418,#07050A 75%);opacity:0');
  var ban=dv(W,'left:'+bx.toFixed(0)+'px;top:0;width:'+bw.toFixed(0)+'px;height:'+bh.toFixed(0)+'px;transform-origin:50% 0;transform:translateY('+(-bh-80).toFixed(0)+'px);filter:drop-shadow(0 14px 22px rgba(0,0,0,.7))');
  var cloth=dv(ban,'inset:0;tex:weave;clip-path:polygon(0 0,100% 0,100% 84%,50% 100%,0 84%);background:linear-gradient(90deg,rgba(0,0,0,.55),rgba(0,0,0,.12) 16%,rgba(255,255,255,.07) 30%,rgba(0,0,0,.22) 46%,rgba(255,255,255,.06) 62%,rgba(0,0,0,.26) 80%,rgba(0,0,0,.6)),repeating-linear-gradient(0deg,rgba(255,255,255,.025) 0 1px,rgba(0,0,0,.06) 1px 3px),'+c);
  var svg=document.createElementNS(NS,'svg');svg.setAttribute('viewBox','0 0 100 100');svg.setAttribute('preserveAspectRatio','none');svg.style.cssText='position:absolute;inset:0;width:100%;height:100%;overflow:visible';
  svg.innerHTML='<path d="M4.5 0 V82.3 L50 96.4 L95.5 82.3 V0" fill="none" stroke="#E2C266" stroke-width="2.2" vector-effect="non-scaling-stroke"/><path d="M7 0 V80.8 L50 94 L93 80.8 V0" fill="none" stroke="#E2C266" stroke-opacity=".55" stroke-width="1" vector-effect="non-scaling-stroke"/>'+
    '<path d="M0 84 L50 100 L100 84" fill="none" stroke="#C9A44C" stroke-width="7" stroke-dasharray="2 3" vector-effect="non-scaling-stroke"/>';
  ban.appendChild(svg);
  var cord=dv(ban,'left:50%;top:100%;width:2px;height:16px;margin-left:-1px;background:#B68C34');
  var tas=dv(ban,'left:50%;top:calc(100% + 14px);width:18px;height:50px;margin-left:-9px;background:repeating-linear-gradient(90deg,#F0D27A 0 2px,#A8812C 2px 4px);clip-path:polygon(30% 0,70% 0,100% 100%,0 100%);border-top:8px solid #D9B65C');
  var rod=dv(W,'left:'+(bx-34).toFixed(0)+'px;width:'+(bw+68).toFixed(0)+'px;top:-2px;height:16px;border-radius:8px;tex:metal;background:linear-gradient(180deg,#F5DC94,#B68C34 55%,#6E5016);box-shadow:0 5px 10px rgba(0,0,0,.6);transform:translateY(-44px)');
  dv(rod,'left:-16px;top:-7px;width:30px;height:30px;border-radius:50%;background:radial-gradient(circle at 35% 35%,#FFEBB0,#B68C34 60%,#5A3F10)');dv(rod,'right:-16px;top:-7px;width:30px;height:30px;border-radius:50%;background:radial-gradient(circle at 35% 35%,#FFEBB0,#B68C34 60%,#5A3F10)');
  var gn=W.dataset.glyph||'crown',g=glyph(W,gn,'#EBCB70','#0E0A0C',190);ban.appendChild(g);g.style.top='42%';g.style.opacity=1;g.style.setProperty('--gd','640ms');
  var shn=dv(ban,'inset:0;clip-path:polygon(0 0,100% 0,100% 84%,50% 100%,0 84%);overflow:hidden;pointer-events:none');ban.insertBefore(shn,g);
  var sb=dv(shn,'left:-70%;top:0;bottom:0;width:70%;background:linear-gradient(100deg,rgba(255,255,255,0),rgba(255,240,200,.14) 45%,rgba(0,0,0,.1) 70%,rgba(255,255,255,0))');
  micro(sb,[{transform:'translateX(0)'},{transform:'translateX('+(bw*2.4).toFixed(0)+'px)'}],3400,500,{dir:'alternate'});
  cord.style.transformOrigin='50% 0';tas.style.transformOrigin='50% 0';
  micro(tas,[{transform:'rotate(0deg)'},{transform:'rotate(2.6deg)',offset:.25},{transform:'rotate(0deg)',offset:.5},{transform:'rotate(-2.2deg)',offset:.75},{transform:'rotate(0deg)'}],2100,(D+60)*TSc);
  micro(cord,[{transform:'rotate(0deg)'},{transform:'rotate(1.6deg)',offset:.25},{transform:'rotate(0deg)',offset:.5},{transform:'rotate(-1.4deg)',offset:.75},{transform:'rotate(0deg)'}],2100,(D+60)*TSc);
  var inA=[[back,[{opacity:0},{opacity:1}],320,'ease-in'],[rod,[{transform:'translateY(-44px)'},{transform:'none'}],260,'cubic-bezier(.3,.7,.3,1)'],
    [ban,at([{transform:'translateY('+(-bh-80).toFixed(0)+'px) rotate(0deg)'},{transform:'translateY(16px) rotate(.9deg)',offset:.62},{transform:'translateY(-5px) rotate(-.55deg)',offset:.82},{transform:'none'}],140,1060),1060,'cubic-bezier(.5,0,.3,1)'],
    [cloth,[{backgroundPosition:'0 0,0 0,0 0'},{backgroundPosition:(bw*.35).toFixed(0)+'px 0,0 0,0 0'}],D,'ease-in-out'],
    [tas,at([{transform:'rotate(0deg)'},{transform:'rotate(9deg)',offset:.35},{transform:'rotate(-6deg)',offset:.65},{transform:'rotate(0deg)'}],700,D),D,'ease-in-out']];
  var outA=[[ban,[{transform:'none'},{transform:'translateY(12px) rotate(-.4deg)',offset:.16},{transform:'translateY('+(-bh-80).toFixed(0)+'px) rotate(.7deg)'}],700,'cubic-bezier(.6,0,.6,1)'],
    [rod,at([{transform:'none'},{transform:'translateY(-44px)'}],520,820),820,'ease-in'],[back,at([{opacity:1},{opacity:0}],300,820),820,'ease-out']];
  return seq(inA,fn,outA);};

/* Справочник: доска с сеткой, весы проступают гравюрой, пять точек наливаются золотом */
WIPES.dots=function(W,fn){var D=1350;
  var bg=dv(W,'inset:0;tex:slate;background:radial-gradient(ellipse at 50% 45%,#17211F,#0A0F0E 70%,#050707);opacity:0');
  var grid=dv(W,'inset:0;background:repeating-linear-gradient(0deg,rgba(201,164,92,.07) 0 1px,transparent 1px 32px),repeating-linear-gradient(90deg,rgba(201,164,92,.07) 0 1px,transparent 1px 32px);opacity:0');
  var g=glyph(W,'scales','#C9A45C',null,172);g.style.marginTop='-150px';g.style.setProperty('--gd','260ms');
  var rule=dv(W,'left:50%;top:calc(50% + 34px);width:280px;margin-left:-140px;height:1px;background:linear-gradient(90deg,rgba(201,164,92,0),#D9B65C,rgba(201,164,92,0));transform:scaleX(0)');
  var inA=[[bg,[{opacity:0},{opacity:1}],260,'ease-in'],[grid,[{opacity:0,transform:'scale(1.06)'},{opacity:1,transform:'none'}],700,'ease-out'],
    [g,at([{opacity:0},{opacity:1}],200,600),600,'ease-out'],[rule,at([{transform:'scaleX(0)'},{transform:'scaleX(1)'}],320,900),900,'cubic-bezier(.5,0,.3,1)']],outA=[];
  for(var i=0;i<5;i++){var d=dv(W,'left:calc(50% + '+((i-2)*44-13)+'px);top:calc(50% + 54px);width:26px;height:26px;border-radius:50%;border:2px solid #C9A45C;box-shadow:inset 0 2px 5px rgba(0,0,0,.8),0 0 0 3px rgba(201,164,92,.08);opacity:0');
    var f=dv(d,'left:3px;top:3px;right:3px;bottom:3px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#FFEDB2,#DDBA60 45%,#8E6A24);box-shadow:0 0 14px rgba(235,195,95,.75);transform:scale(0)');
    inA.push([d,at([{opacity:0,transform:'translateY(8px)'},{opacity:1,transform:'none'}],380+i*60,900),900,'ease-out']);
    inA.push([f,at([{transform:'scale(0)'},{transform:'scale(1.3)',offset:.65},{transform:'scale(1)'}],700+i*120,D),D,'ease-out']);
    outA.push([d,at([{opacity:1,transform:'none'},{opacity:0,transform:'translateY(-30px)'}],i*50,520+i*50),520+i*50,'ease-in']);}
  outA.push([g,[{opacity:1},{opacity:0}],520,'ease-in-out'],[rule,[{opacity:1},{opacity:0}],260,'ease-out'],[grid,at([{opacity:1},{opacity:0}],200,760),760,'ease-out'],[bg,at([{opacity:1},{opacity:0}],320,760),760,'ease-out']);
  return seq(inA,fn,outA);};

/* Галерея: кисть прописывает мазки по холсту, с брызгами; вихрь красного неба, рама проступает */
WIPES.brush=function(W,fn){var H=innerHeight,Wd=innerWidth,cols=['#2A0B0E','#7A0E14','#B3261E','#4A0A10','#1A0708','#8E1A16'],inA=[],outA=[],D=1650;
  var canv=dv(W,'inset:0;tex:canvas;background:#1A0D0B;opacity:0');inA.push([canv,[{opacity:0},{opacity:1}],380,'ease-out']);
  var n=6,MK='linear-gradient(90deg,transparent 0,transparent 31%,#000 35.5%,#000 64%,transparent 68.5%,transparent 100%)';
  for(var i=0;i<n;i++){var h=H/n+H*.17,top=i*H/n-H*.085,dir=i%2?-1:1,rot=rn(-3,3).toFixed(1),dl=i*150,dur=820;
    var pts=['0% 8%'];for(var k=1;k<40;k++)pts.push((k*2.5)+'% '+rn(2,11).toFixed(1)+'%');pts.push('100% 8%','100% 92%');for(var q=39;q>0;q--)pts.push((q*2.5)+'% '+rn(89,98).toFixed(1)+'%');pts.push('0% 92%');
    var s=dv(W,'left:-10vw;width:120vw;top:'+top.toFixed(0)+'px;height:'+h.toFixed(0)+'px;tex:canvas;transform:rotate('+rot+'deg);clip-path:polygon('+pts.join(',')+');'+
      'background:linear-gradient(180deg,rgba(0,0,0,.35),rgba(255,255,255,.08) 22%,rgba(255,255,255,0) 40%,rgba(0,0,0,.18) 70%,rgba(0,0,0,.4)),'+cols[i]+';'+
      '-webkit-mask-image:'+MK+';mask-image:'+MK+';-webkit-mask-size:300% 100%;mask-size:300% 100%;-webkit-mask-repeat:no-repeat;mask-repeat:no-repeat;-webkit-mask-position:'+(dir>0?'100%':'0%')+' 0;mask-position:'+(dir>0?'100%':'0%')+' 0');
    var p0=dir>0?'100% 0':'0% 0',p1='50% 0',p2=dir>0?'0% 0':'100% 0';
    inA.push([s,at([{WebkitMaskPosition:p0,maskPosition:p0},{WebkitMaskPosition:p1,maskPosition:p1}],dl,dl+dur),dl+dur,'cubic-bezier(.45,0,.3,1)']);
    for(var j=0;j<5;j++){var fx=rn(.1,.9),x=dir>0?Wd*fx:Wd*(1-fx),y=top+(Math.random()<.5?rn(-25,0):h+rn(0,25)),z=rn(3,9);
      var sp=dv(W,'left:'+x.toFixed(0)+'px;top:'+y.toFixed(0)+'px;width:'+z.toFixed(0)+'px;height:'+z.toFixed(0)+'px;border-radius:50%;background:'+cols[i]+';opacity:0;transform:scale(0)');
      inA.push([sp,at([{opacity:0,transform:'scale(0)'},{opacity:1,transform:'scale(1.3)',offset:.5},{opacity:1,transform:'scale(1)'}],dl+dur*.45*(fx+.4),dl+dur+200),dl+dur+200,'ease-out']);outA.push([sp,[{opacity:1},{opacity:0}],400,'ease-out']);micro(sp,[{transform:'scale(1)'},{transform:'scale(1.16) translateY(1.5px)',offset:.5},{transform:'scale(1)'}],rn(1300,2200),(dl+dur+230)*TSc);}
    outA.push([s,at([{WebkitMaskPosition:p1,maskPosition:p1},{WebkitMaskPosition:p2,maskPosition:p2}],(n-1-i)*90,(n-1-i)*90+760),(n-1-i)*90+760,'cubic-bezier(.5,0,.4,1)']);}
  var sw=dv(W,'left:50%;top:50%;width:160vmax;height:160vmax;margin:-80vmax 0 0 -80vmax;border-radius:50%;background:repeating-conic-gradient(from 0deg,rgba(200,40,30,0) 0 9deg,rgba(200,40,30,.38) 14deg,rgba(80,10,14,0) 22deg);-webkit-mask-image:radial-gradient(circle,#000 20%,transparent 62%);mask-image:radial-gradient(circle,#000 20%,transparent 62%);opacity:0');
  var g=glyph(W,W.dataset.glyph||'frame','#DDB65C','#120607',176);g.style.setProperty('--gd','1050ms');
  inA.push([sw,at([{opacity:0,transform:'rotate(0deg)'},{opacity:1,transform:'rotate(35deg)'}],900,D),D,'ease-out'],[g,at([{opacity:0,transform:'scale(.9)'},{opacity:1,transform:'none'}],1000,D+150),D+150,'ease-out']);
  micro(sw,[{transform:'rotate(35deg)'},{transform:'rotate(49deg)'}],5200,(D+30)*TSc,{dir:'alternate'});
  outA.push([sw,[{opacity:1},{opacity:0}],420,'ease-in-out'],[g,[{opacity:1},{opacity:0}],520,'ease-in-out'],[canv,at([{opacity:1},{opacity:0}],400,1100),1100,'ease-out']);
  return seq(inA,fn,outA);};

/* Гримуар: кожаный переплёт с тиснением и застёжкой, свеча, книга раскрывается светом */
WIPES.page=function(W,fn){W.style.perspective='1800px';var H=innerHeight,Wd=innerWidth,D=1350;
  var bg=dv(W,'inset:0;tex:grain;background:radial-gradient(ellipse at 50% 60%,#2C1A0D,#0E0805 70%);opacity:0');
  var cw=Math.min(Wd*.8,620),ch=Math.min(H*.84,860),cx=(Wd-cw)/2,cy=(H-ch)/2;
  var pg=dv(W,'left:'+cx+'px;top:'+cy+'px;width:'+cw+'px;height:'+ch+'px;tex:parch;background:radial-gradient(ellipse at 40% 40%,#F7EBCF,#DCC59A 80%);box-shadow:0 0 70px rgba(255,200,120,.45);opacity:0');
  dv(pg,'left:11%;right:11%;top:10%;bottom:10%;background:repeating-linear-gradient(180deg,transparent 0 15px,rgba(80,50,20,.28) 15px 17px,transparent 17px 24px)');
  var cov=dv(W,'left:'+cx+'px;top:'+cy+'px;width:'+cw+'px;height:'+ch+'px;tex:leather;border-radius:4px 12px 12px 4px;transform-origin:0 50%;transform:rotateY(-110deg);'+
    'background:repeating-radial-gradient(circle at 30% 20%,rgba(255,255,255,.025) 0 2px,rgba(0,0,0,.06) 2px 4px),linear-gradient(135deg,#5E3519,#3A1E0C 60%,#2A1408);'+
    'box-shadow:inset 0 0 0 12px rgba(0,0,0,.25),inset 0 0 0 14px #B8923E,inset 0 0 0 22px rgba(0,0,0,.22),inset 0 0 0 23px rgba(184,146,62,.6),inset 16px 0 30px rgba(0,0,0,.55),0 24px 54px rgba(0,0,0,.75)');
  ['left:30px;top:30px','right:30px;top:30px','left:30px;bottom:30px','right:30px;bottom:30px'].forEach(function(p){dv(cov,p+';width:18px;height:18px;background:#C9A44C;transform:rotate(45deg);box-shadow:inset 0 0 0 4px #6E5016');});
  dv(cov,'left:0;top:0;bottom:0;width:28px;background:linear-gradient(90deg,#160904,rgba(0,0,0,0))');
  var g=glyph(W,'book','#D9B65C','#24110A',178);cov.appendChild(g);g.style.opacity=1;g.style.setProperty('--gd','760ms');
  var cl=dv(W,'left:'+(cx+cw-26)+'px;top:'+(cy+ch/2-27)+'px;width:62px;height:54px;border-radius:8px;background:linear-gradient(180deg,#F5DC94,#B68C34 55%,#6E5016);box-shadow:0 4px 8px rgba(0,0,0,.6);opacity:0');
  dv(cl,'right:11px;top:16px;width:22px;height:22px;border-radius:50%;border:3px solid #5A3F10;box-sizing:border-box');
  var light=dv(W,'left:-15vw;bottom:-25vh;width:80vw;height:80vh;border-radius:50%;background:radial-gradient(circle,rgba(255,170,80,.3),rgba(255,170,80,0) 64%);opacity:0');
  var inA=[[bg,[{opacity:0},{opacity:1}],320,'ease-in'],[light,[{opacity:0},{opacity:1},{opacity:.6},{opacity:.95},{opacity:.7},{opacity:1}],D,'linear'],
    [cov,at([{transform:'rotateY(-110deg)'},{transform:'rotateY(7deg)',offset:.78},{transform:'rotateY(0deg)'}],100,880),880,'cubic-bezier(.4,0,.2,1)'],
    [pg,[{opacity:0},{opacity:0,offset:.95},{opacity:1}],880,'linear'],[cl,at([{opacity:0,transform:'translateX(30px)'},{opacity:1,transform:'none'}],820,1100),1100,'ease-out']];
  var outA=[[cl,[{opacity:1,transform:'none'},{opacity:0,transform:'translateX(40px)'}],260,'ease-in'],
    [cov,at([{transform:'rotateY(0deg)',opacity:1},{transform:'rotateY(-85deg)',opacity:1,offset:.7},{transform:'rotateY(-118deg)',opacity:0}],180,880),880,'cubic-bezier(.55,0,.35,1)'],
    [pg,at([{opacity:1,filter:'brightness(1)'},{opacity:1,filter:'brightness(1.25)',offset:.4},{opacity:0,filter:'brightness(1.5)'}],520,1100),1100,'ease-out'],
    [bg,at([{opacity:1},{opacity:0}],600,1100),1100,'ease-out'],[light,at([{opacity:1},{opacity:0}],500,1100),1100,'ease-out']];
  return seq(inA,fn,outA);};

/* Бродячий кот: удар брызг сверху, вязкие потёки с утолщениями, лужа поднимается с волной и бликами, уходит вниз */
WIPES.blood=function(W,fn){var H=innerHeight,Wd=innerWidth,NS='http://www.w3.org/2000/svg',D=1350,inA=[],outA=[],parts=[];
  var n=Math.max(10,Math.min(22,Math.round(Wd/70)));
  var sv=document.createElementNS(NS,'svg');sv.setAttribute('width',Wd);sv.setAttribute('height',H);sv.style.cssText='position:absolute;left:0;top:0;overflow:visible';W.appendChild(sv);
  sv.innerHTML='<defs><linearGradient id="bdS" x1="0" x2="1"><stop offset="0" stop-color="#3E0308"/><stop offset=".35" stop-color="#8E0F1A"/><stop offset=".5" stop-color="#D23C48"/><stop offset=".62" stop-color="#8E0F1A"/><stop offset="1" stop-color="#3E0308"/></linearGradient>'+
    '<radialGradient id="bdB" cx=".38" cy=".38" r=".7"><stop offset="0" stop-color="#F07A84"/><stop offset=".18" stop-color="#B0141F"/><stop offset="1" stop-color="#4A040A"/></radialGradient></defs>';
  /* полоса удара: неровный край */
  var tp='M0 0 H'+Wd+' V'+(H*.05).toFixed(0);for(var k=24;k>=0;k--){var x=k*Wd/24;tp+=' Q'+(x+Wd/48).toFixed(0)+' '+(H*.05+rn(-6,26)).toFixed(0)+' '+x.toFixed(0)+' '+(H*.05+rn(0,14)).toFixed(0);}tp+=' Z';
  var top=document.createElementNS(NS,'path');top.setAttribute('d',tp);top.setAttribute('fill','url(#bdS)');top.style.transformOrigin='50% 0';top.style.transform='scaleY(0)';sv.appendChild(top);
  inA.push([top,[{transform:'scaleY(0)'},{transform:'scaleY(1.15)',offset:.7},{transform:'scaleY(1)'}],320,'ease-out']);
  /* брызги удара */
  for(var s=0;s<26;s++){var bx=rn(0,Wd),by=rn(H*.04,H*.26),br=rn(2,9),b=document.createElementNS(NS,'ellipse');b.setAttribute('cx',bx.toFixed(0));b.setAttribute('cy',by.toFixed(0));b.setAttribute('rx',br.toFixed(1));b.setAttribute('ry',(br*rn(.6,1.4)).toFixed(1));b.setAttribute('fill','url(#bdB)');
    b.style.transformBox='fill-box';b.style.transformOrigin='center';b.style.transform='scale(0)';sv.appendChild(b);parts.push(b);
    inA.push([b,at([{transform:'scale(0)'},{transform:'scale(1.3)',offset:.6},{transform:'scale(1)'}],rn(120,320),700),700,'ease-out']);}
  /* потёки: сужающееся тело и капля на конце, текут рывками */
  for(var i=0;i<n;i++){var x0=(i+.5)*Wd/n+rn(-.35,.35)*Wd/n,w=rn(6,15),len=H*rn(.28,.86),dl=rn(160,460),wb=rn(-6,6);
    var d='M'+(x0-w/2).toFixed(1)+' 0 C'+(x0-w/2).toFixed(1)+' '+(len*.4).toFixed(0)+' '+(x0-w*.25+wb).toFixed(1)+' '+(len*.7).toFixed(0)+' '+(x0-w*.22+wb).toFixed(1)+' '+(len-w).toFixed(0)+
      ' L'+(x0+w*.22+wb).toFixed(1)+' '+(len-w).toFixed(0)+' C'+(x0+w*.25+wb).toFixed(1)+' '+(len*.7).toFixed(0)+' '+(x0+w/2).toFixed(1)+' '+(len*.4).toFixed(0)+' '+(x0+w/2).toFixed(1)+' 0 Z';
    var g=document.createElementNS(NS,'g');g.style.transformOrigin='0 0';g.style.transform='scaleY(0)';
    var st=document.createElementNS(NS,'path');st.setAttribute('d',d);st.setAttribute('fill','url(#bdS)');g.appendChild(st);sv.appendChild(g);
    var hd=document.createElementNS(NS,'ellipse');hd.setAttribute('cx',(x0+wb*.9).toFixed(1));hd.setAttribute('cy','0');hd.setAttribute('rx',(w*.62).toFixed(1));hd.setAttribute('ry',(w*.82).toFixed(1));hd.setAttribute('fill','url(#bdB)');sv.appendChild(hd);
    var kf=[{transform:'scaleY(0)'},{transform:'scaleY(.38)',offset:.3},{transform:'scaleY(.44)',offset:.46},{transform:'scaleY(.82)',offset:.7},{transform:'scaleY(.86)',offset:.82},{transform:'scaleY(1)'}];
    var hk=kf.map(function(f){var y=parseFloat(/[\d.]+/.exec(f.transform)[0])*(len-w*.4),o={transform:'translateY('+y.toFixed(0)+'px) scale('+(.6+.4*Math.min(1,y/len*2)).toFixed(2)+')'};if(f.offset!=null)o.offset=f.offset;return o;});
    inA.push([g,at(kf,dl,D),D,'ease-in-out'],[hd,at(hk,dl,D),D,'ease-in-out']);parts.push(g,hd);}
  /* лужа с волной и бликами */
  var flood=dv(W,'left:-2vw;right:-2vw;bottom:0;height:0;tex:gloss;background:linear-gradient(180deg,#9A1320 0,#6E0912 18%,#45040A 55%,#260205)');
  var wv=document.createElementNS(NS,'svg');wv.setAttribute('viewBox','0 0 400 40');wv.setAttribute('preserveAspectRatio','none');wv.style.cssText='position:absolute;left:0;top:-26px;width:200%;height:30px;overflow:visible';
  var wd='M0 40 V22';for(var q=0;q<=16;q++)wd+=' Q'+(q*25+12.5)+' '+(q%2?30:12)+' '+(q*25+25)+' 22';wd+=' V40 Z';
  wv.innerHTML='<path d="'+wd+'" fill="#9A1320"/><path d="'+wd.replace(/ V40 Z$/,'')+'" fill="none" stroke="rgba(255,150,160,.55)" stroke-width="1.6" vector-effect="non-scaling-stroke"/>';flood.appendChild(wv);
  var spec=dv(flood,'left:0;right:0;top:4px;height:40%;background:repeating-linear-gradient(90deg,rgba(255,170,175,0) 0 60px,rgba(255,170,175,.12) 90px,rgba(255,170,175,0) 130px);filter:blur(3px)');
  inA.push([flood,[{height:'0vh'},{height:'0vh',offset:.42},{height:'116vh'}],D,'cubic-bezier(.5,0,.6,1)'],[wv,[{transform:'translateX(0)'},{transform:'translateX(-25%)'}],D,'linear'],[spec,[{transform:'translateX(-60px)'},{transform:'translateX(60px)'}],D,'ease-in-out']);
  outA.push([flood,[{transform:'none'},{transform:'translateY(106%)'}],820,'cubic-bezier(.6,0,.6,1)'],[wv,[{transform:'translateX(-25%)'},{transform:'translateX(-50%)'}],820,'linear'],
    [top,[{transform:'scaleY(1)',opacity:1},{transform:'scaleY(0)',opacity:0}],480,'ease-in']);
  parts.forEach(function(p){outA.push([p,[{opacity:1},{opacity:0}],460,'ease-out']);});
  return seq(inA,fn,outA);};

/* Клеймо Дьявольского пожара: иней прорастает узорами с краёв, лёд заполняет экран, изнутри прожигают огненные трещины, лёд раскалывается на осколки с гранями */
TEX.frost=function(){return {bg:TX('fr',{f:.9,o:3,r:1,g:1,b:1,k:1.4,c:-.52,s:200})+','+TX('fs',{f:'0.02 0.45',o:2,r:.8,g:.9,b:1,k:1.1,c:-.38,s:520,seed:18})+','+TX('fm',{f:.012,o:3,r:.5,g:.65,b:.8,k:1,c:-.35,s:700,seed:19}),op:.75};};
WIPES.ice=function(W,fn){var Wd=innerWidth,H=innerHeight,cx=Wd/2,cy=H*.48,NS='http://www.w3.org/2000/svg',D=1500,inA=[],outA=[];
  var ice='linear-gradient(160deg,#D9ECF7,#A6C8DE 55%,#C6E0F1)';
  var fill=dv(W,'inset:0;tex:frost;background:'+ice+';opacity:0');
  var svg=document.createElementNS(NS,'svg');svg.setAttribute('width',Wd);svg.setAttribute('height',H);svg.style.cssText='position:absolute;left:0;top:0;overflow:visible';W.appendChild(svg);
  svg.innerHTML='<defs><filter id="icG" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="3" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>';
  /* иней: ветвящиеся узоры от краёв */
  function fern(x,y,a,L,dep,out){var x2=x+Math.cos(a)*L,y2=y+Math.sin(a)*L;out.push('M'+x.toFixed(0)+' '+y.toFixed(0)+' L'+x2.toFixed(0)+' '+y2.toFixed(0));
    if(dep>0)for(var k=1;k<=3;k++){var t=k/4,bx=x+(x2-x)*t,by=y+(y2-y)*t;fern(bx,by,a+.7,L*.38,dep-1,out);fern(bx,by,a-.7,L*.38,dep-1,out);}}
  var ferns=[],per=2*(Wd+H);for(var f=0;f<18;f++){var u=rn(0,per),x,y,a;if(u<Wd){x=u;y=0;a=Math.PI/2;}else if(u<Wd+H){x=Wd;y=u-Wd;a=Math.PI;}else if(u<2*Wd+H){x=2*Wd+H-u;y=H;a=-Math.PI/2;}else{x=0;y=per-u;a=0;}
    var o=[];fern(x,y,a+rn(-.4,.4),rn(.18,.32)*Math.min(Wd,H),2,o);var p=document.createElementNS(NS,'path');p.setAttribute('d',o.join(' '));p.setAttribute('fill','none');p.setAttribute('stroke','rgba(255,255,255,.75)');p.setAttribute('stroke-width','1.3');p.setAttribute('stroke-linecap','round');
    p.setAttribute('pathLength','1');p.style.strokeDasharray='1 1';p.style.strokeDashoffset='1';svg.appendChild(p);ferns.push(p);inA.push([p,at([{strokeDashoffset:1},{strokeDashoffset:0}],rn(0,200),900),900,'ease-out']);}
  inA.push([fill,[{opacity:0},{opacity:0,offset:.18},{opacity:1,offset:.5},{opacity:1}],D,'ease-in']);
  /* огненное ядро и трещины с ответвлениями */
  var core=dv(W,'left:'+(cx-160)+'px;top:'+(cy-160)+'px;width:320px;height:320px;border-radius:50%;background:radial-gradient(circle,rgba(255,170,60,.85),rgba(255,90,20,.35) 35%,rgba(255,90,20,0) 70%);mix-blend-mode:screen;opacity:0;transform:scale(.3)');
  inA.push([core,at([{opacity:0,transform:'scale(.3)'},{opacity:1,transform:'scale(1)',offset:.6},{opacity:.7,transform:'scale(.9)',offset:.8},{opacity:1,transform:'scale(1.05)'}],900,D),D,'ease-out']);
  var n=9,pts=[];for(var i=0;i<n;i++){var u2=(i+.3+Math.random()*.4)/n*per,px,py;if(u2<Wd){px=u2;py=0;}else if(u2<Wd+H){px=Wd;py=u2-Wd;}else if(u2<2*Wd+H){px=Wd-(u2-Wd-H);py=H;}else{px=0;py=H-(u2-2*Wd-H);}pts.push([px,py]);}
  var cracks=[];pts.forEach(function(p,i){var d='M'+cx.toFixed(0)+' '+cy.toFixed(0),k=8,br='';for(var j=1;j<=k;j++){var t=j/k,jx=(j<k?rn(-24,24):0),jy=(j<k?rn(-24,24):0),qx=cx+(p[0]-cx)*t+jx,qy=cy+(p[1]-cy)*t+jy;d+=' L'+qx.toFixed(0)+' '+qy.toFixed(0);
      if(j>1&&j<k&&Math.random()<.55){var ang=Math.atan2(p[1]-cy,p[0]-cx)+(Math.random()<.5?.8:-.8),L=rn(30,90);br+=' M'+qx.toFixed(0)+' '+qy.toFixed(0)+' l'+(Math.cos(ang)*L).toFixed(0)+' '+(Math.sin(ang)*L).toFixed(0);}}
    [[d,3.6,'#FF7A1A'],[d,1.2,'#FFE0A0'],[br,1.8,'#FF8A2A']].forEach(function(c,ci){if(!c[0])return;var e=document.createElementNS(NS,'path');e.setAttribute('d',c[0]);e.setAttribute('pathLength','1');e.setAttribute('fill','none');e.setAttribute('stroke',c[2]);e.setAttribute('stroke-width',c[1]);
      e.setAttribute('stroke-linecap','round');if(ci===0)e.setAttribute('filter','url(#icG)');e.style.strokeDasharray='1 1';e.style.strokeDashoffset='1';svg.appendChild(e);cracks.push(e);
      inA.push([e,at([{strokeDashoffset:1},{strokeDashoffset:0}],(ci===2?1220:1020)+i*25,D),D,'cubic-bezier(.3,.6,.4,1)']);});});
  for(var s=0;s<24;s++){var z=rn(2,4),gl=dv(W,'left:'+rn(0,Wd).toFixed(0)+'px;top:'+rn(0,H).toFixed(0)+'px;width:'+z+'px;height:'+z+'px;border-radius:50%;background:#fff;box-shadow:0 0 8px 3px rgba(220,240,255,.9);opacity:0');
    inA.push([gl,at([{opacity:0,transform:'scale(.3)'},{opacity:1,transform:'scale(1.4)',offset:.5},{opacity:.2,transform:'scale(.6)'}],rn(500,1100),D),D,'ease-in-out']);}
  /* осколки: лёд с фактурой, светлая грань, падают с вращением */
  var shards=[];pts.forEach(function(p,i){var q=pts[(i+1)%n],corners=[];
    [[0,0],[Wd,0],[Wd,H],[0,H]].forEach(function(c){var a0=Math.atan2(p[1]-cy,p[0]-cx),a1=Math.atan2(q[1]-cy,q[0]-cx),ac=Math.atan2(c[1]-cy,c[0]-cx),span=(a1-a0+2*Math.PI)%(2*Math.PI),off=(ac-a0+2*Math.PI)%(2*Math.PI);if(off>0&&off<span)corners.push([off,c]);});
    corners.sort(function(a,b){return a[0]-b[0];});
    var poly=[[cx,cy],p].concat(corners.map(function(c){return c[1];})).concat([q]).map(function(v){return v[0].toFixed(1)+'px '+v[1].toFixed(1)+'px';}).join(',');
    var sh=dv(W,'inset:0;tex:frost;background:linear-gradient('+rn(120,200).toFixed(0)+'deg,#E4F2FB,#9EC2DA 60%,#CFE6F4);clip-path:polygon('+poly+');opacity:0');
    dv(sh,'inset:0;background:linear-gradient('+rn(0,360).toFixed(0)+'deg,rgba(255,255,255,.35),rgba(255,255,255,0) 30%,rgba(255,255,255,0) 70%,rgba(255,255,255,.25))');
    var mx=((p[0]+q[0])/2-cx),my=((p[1]+q[1])/2-cy),L=Math.hypot(mx,my)||1;sh._dx=mx/L*Wd*.55;sh._dy=my/L*H*.5+H*.45;sh._r=rn(-35,35);shards.push(sh);});
  outA.push([fill,[{opacity:1},{opacity:0,offset:.02},{opacity:0}],820,'linear'],[svg,[{opacity:1},{opacity:0}],320,'ease-out'],[core,[{opacity:1,transform:'scale(1.05)'},{opacity:0,transform:'scale(1.8)'}],420,'ease-out']);
  shards.forEach(function(sh,i){outA.push([sh,[{opacity:1,transform:'none'},{opacity:1,offset:.12,transform:'none'},{opacity:0,transform:'translate('+sh._dx.toFixed(0)+'px,'+sh._dy.toFixed(0)+'px) rotate('+sh._r.toFixed(1)+'deg) scale(.9)'}],820+i*20,'cubic-bezier(.5,0,.8,.6)']);});
  outA=outA.concat(sparks(W,Math.round(Wd/14),900,{x:cx,w:120,y:cy,t:function(){return rn(0,.25);},r0:.15,r1:.45,big:4}));
  return seq(inA,fn,outA);};

/* Анархи: рваный флаг колышется, кулак-гравюра, флаг прогорает снизу с искрами */
WIPES.flag=function(W,fn){var H=innerHeight,Wd=innerWidth,box=dv(W,'inset:0;overflow:hidden;clip-path:inset(0 0 0 0)'),pts=['0 0','100% 0'],n=26;
  for(var i=n;i>=0;i--)pts.push((i*100/n).toFixed(2)+'% '+(i%2?87+Math.random()*4:93+Math.random()*6).toFixed(1)+'%');
  var f=dv(box,'left:-2vw;right:-2vw;top:0;height:114vh;tex:weave;transform:translateY(-114vh);clip-path:polygon('+pts.join(',')+');background:repeating-linear-gradient(90deg,rgba(0,0,0,.16) 0 4px,transparent 4px 70px),linear-gradient(180deg,#B4360A,#E8641A 40%,#F08A2C 78%,#B4360A)');
  var wave=dv(f,'inset:0;background:repeating-linear-gradient(100deg,rgba(0,0,0,.2) 0 50px,rgba(255,235,200,.08) 90px,rgba(0,0,0,.2) 140px)');
  var g=glyph(W,'fist','#F6B866','#1A0A05',196);box.appendChild(g);g.style.setProperty('--gd','480ms');
  var e=flameStrip(W,Wd),FB=e._base;e.style.opacity=0;e.style.transform='translateY(100vh)';
  var tick=dv(W,'width:0;height:0'),D=760,t0=0,DB=D*TSc;
  function burn(now){if(!t0)t0=now;var k=Math.min(1,(now-t0)/DB),y=H*(1-k);
    box.style.clipPath='inset(0 0 '+(k*100).toFixed(2)+'% 0)';e.style.transform='translateY('+(y-FB).toFixed(1)+'px)';e.style.opacity=k<.95?1:(1-k)*20;
    if(k<1)requestAnimationFrame(burn);}
  var inA=[[f,[{transform:'translateY(-114vh)'},{transform:'translateY(1.5vh)',offset:.8},{transform:'none'}],560,'cubic-bezier(.6,0,.4,1)'],
    [wave,[{backgroundPosition:'0 0'},{backgroundPosition:'280px 0'}],1050,'linear'],[g,at([{opacity:0,transform:'scale(.92)'},{opacity:1,transform:'none'}],380,1050),1050,'ease-out']];
  var outA=[[tick,[{opacity:0},{opacity:1}],D+20,'linear']].concat(sparks(W,Math.round(Wd/16),D+200,{t:function(){return rn(.02,.8);},y:function(t){return H*(1-t*1.2);},r0:.05,r1:.18,big:4}));
  return seq(inA,function(){fn();requestAnimationFrame(burn);},outA);};

/* Больница: одно полотно занавески со складками едет по карнизу на кольцах, мерцает лампа */
WIPES.ribbons=function(W,fn){var Wd=innerWidth,H=innerHeight,D=1250,n=16;
  var lamp=dv(W,'left:0;right:0;top:0;height:34vh;background:linear-gradient(180deg,rgba(236,255,246,.6),rgba(236,255,246,0));opacity:0;z-index:3');
  var tube=dv(W,'left:15vw;right:15vw;top:18px;height:5px;border-radius:3px;background:#F4FFF9;box-shadow:0 0 18px 6px rgba(220,255,240,.7);opacity:0;z-index:3');
  var rail=dv(W,'left:0;right:0;top:0;height:12px;tex:metal;background:linear-gradient(180deg,#D3DED8,#93AA9E 60%,#6E8A7D);box-shadow:0 3px 8px rgba(0,0,0,.25);transform:translateY(-14px);z-index:2');
  var fold='linear-gradient(90deg,#8FB0A2 0%,#DCEAE2 18%,#FAFDFB 38%,#EEF6F1 58%,#C3D9CE 80%,#8FB0A2 100%)';
  var cur=dv(W,'left:0;top:8px;height:calc(100vh - 8px);width:7vw;background:'+fold+';background-size:14px 100%;box-shadow:10px 0 26px rgba(0,0,0,.35);transform-origin:0 0');
  var tw=texIn(cur,'weave');tw.style.opacity=.14;
  dv(cur,'left:0;right:0;bottom:0;height:18px;background:rgba(46,139,98,.22);box-shadow:inset 0 2px 0 rgba(46,139,98,.35)');
  dv(cur,'left:0;right:0;bottom:-10px;height:12px;background:radial-gradient(ellipse at 50% 0,rgba(140,175,160,1) 0 45%,rgba(0,0,0,0) 46%) 0 0/40px 12px repeat-x');
  var edge=dv(cur,'right:0;top:0;bottom:0;width:22px;background:linear-gradient(90deg,rgba(0,0,0,0),rgba(70,110,95,.35))');
  var rings=[];for(var i=0;i<n;i++)rings.push(dv(cur,'left:'+((i+.5)*100/n).toFixed(2)+'%;top:-12px;width:13px;height:13px;margin-left:-6.5px;border:2px solid #8FA79B;border-radius:50%;box-sizing:border-box;background:rgba(255,255,255,.2)'));
  var cw=dv(cur,'inset:0;overflow:hidden;pointer-events:none'),cb=dv(cw,'left:-40vw;top:0;bottom:0;width:40vw;background:linear-gradient(90deg,rgba(255,255,255,0),rgba(255,255,255,.3) 50%,rgba(120,160,140,.12) 75%,rgba(255,255,255,0))');
  micro(cb,[{transform:'translateX(0)'},{transform:'translateX(150vw)'}],3000,700,{dir:'alternate'});
  rings.forEach(function(rg){micro(rg,[{transform:'translateY(0) rotate(0deg)'},{transform:'translateY(-1.6px) rotate(7deg)',offset:.3},{transform:'translateY(.8px) rotate(-5deg)',offset:.7},{transform:'translateY(0) rotate(0deg)'}],rn(900,1500),1250*TSc+rn(0,300));});
  micro(tube,[{opacity:1},{opacity:.84,offset:.2},{opacity:1,offset:.3},{opacity:.92,offset:.62},{opacity:1}],2300,(D+40)*TSc);
  micro(edge,[{opacity:.6},{opacity:.85,offset:.5},{opacity:.6}],2600,1250*TSc);
  var E='cubic-bezier(.55,0,.25,1)',inA=[[rail,[{transform:'translateY(-14px)'},{transform:'none'}],220,'ease-out'],
    [cur,at([{width:'7vw',backgroundSize:'14px 100%',transform:'skewX(0deg)'},{width:'60vw',backgroundSize:'46px 100%',transform:'skewX(-2.5deg)',offset:.55},{width:'103vw',backgroundSize:'70px 100%',transform:'skewX(1deg)',offset:.88},{width:'101vw',backgroundSize:'68px 100%',transform:'skewX(0deg)'}],140,1050),1050,E],
    [edge,at([{opacity:1},{opacity:.6}],140,1050),1050,'linear'],
    [lamp,at([{opacity:0},{opacity:.9,offset:.2},{opacity:.15,offset:.32},{opacity:.85,offset:.45},{opacity:.3,offset:.52},{opacity:1}],820,D),D,'linear'],
    [tube,at([{opacity:0},{opacity:1,offset:.2},{opacity:.2,offset:.32},{opacity:1,offset:.45},{opacity:.4,offset:.52},{opacity:1}],820,D),D,'linear']];
  var outA=[[lamp,[{opacity:1},{opacity:0}],260,'ease-out'],[tube,[{opacity:1},{opacity:0}],260,'ease-out'],
    [cur,at([{left:'0vw',width:'101vw',backgroundSize:'68px 100%',transform:'skewX(0deg)'},{left:'45vw',width:'55vw',backgroundSize:'38px 100%',transform:'skewX(2.5deg)',offset:.55},{left:'101vw',width:'7vw',backgroundSize:'14px 100%',transform:'skewX(0deg)'}],80,980),980,E],
    [rail,at([{transform:'none'},{transform:'translateY(-14px)'}],880,1080),1080,'ease-in']];
  return seq(inA,fn,outA);};

/* Библиотека: страницы с текстом листаются под зелёной лампой, пылинки в луче */
WIPES.leaves=function(W,fn){W.style.perspective='1800px';var n=4,els=[],inA=[],outA=[],Wd=innerWidth,H=innerHeight;
  var back=dv(W,'inset:0;tex:grain;background:radial-gradient(ellipse at 50% 30%,#1C2618,#0B0F0A 70%);opacity:0');inA.push([back,[{opacity:0},{opacity:1}],260,'linear']);
  for(var i=0;i<n;i++){var e=dv(W,'inset:0;will-change:transform;backface-visibility:hidden;transform-origin:0 50%;transform:rotateY(-100deg);background:linear-gradient(90deg,rgba(70,45,15,.38),rgba(70,45,15,0) 9%),radial-gradient(ellipse at 35% 45%,#F3E6CB,#DCC79E 78%,#C9B07E);border-right:1px solid rgba(120,90,40,.35)');if(i===n-1)texIn(e,'parch');
    dv(e,'left:12%;right:12%;top:11%;bottom:11%;background:repeating-linear-gradient(180deg,transparent 0 15px,rgba(70,48,22,.3) 15px 17px,transparent 17px 24px)');
    if(i===n-1)dv(e,'left:12%;top:11%;width:62px;height:72px;background:radial-gradient(circle at 50% 50%,#7A2A16 0 40%,transparent 41%),#E9D9B4;box-shadow:inset 0 0 0 2px #7A5A2A');
    els.push(e);inA.push([e,[{transform:'rotateY(-100deg)'},{transform:'rotateY(-100deg)',offset:i/(n+1)},{transform:'rotateY(0deg)'}],560+i*80,'cubic-bezier(.45,0,.25,1)']);}
  var lamp=dv(W,'left:50%;top:-30vh;width:110vw;height:85vh;margin-left:-55vw;border-radius:50%;background:radial-gradient(circle,rgba(160,215,140,.32),rgba(160,215,140,0) 60%);opacity:0');
  inA.push([lamp,at([{opacity:0},{opacity:1}],700,1100),1100,'ease-out']);inA=inA.concat(motes(W,10,1100,[Wd*.2,H*.05,Wd*.8,H*.6],'rgba(255,248,220,.9)'));
  els.forEach(function(e,i){outA.push([e,[{transform:'rotateY(0deg)',opacity:1},{transform:'rotateY(0deg)',opacity:1,offset:i/(n+2)},{transform:'rotateY(80deg)',opacity:1,offset:.85},{transform:'rotateY(100deg)',opacity:0}],500+i*75,'cubic-bezier(.6,0,.6,1)']);});
  outA.push([lamp,[{opacity:1},{opacity:0}],300,'ease-out'],[back,[{opacity:1},{opacity:1,offset:.6},{opacity:0}],680,'linear']);
  return seq(inA,fn,outA);};

/* Великий пожар: дым клубится над заревом, сквозь него летят искры */
(function(){var base=WIPES.smoke;WIPES.smoke=function(W,fn){var H=innerHeight,Wd=innerWidth;
  var fog=dv(W,'left:-20%;top:-20%;width:140%;height:140%;tex:fog;opacity:0'),st=base(W,fn),glow=dv(W,'left:-10vw;right:-10vw;bottom:-30vh;height:80vh;background:radial-gradient(ellipse at 50% 100%,rgba(240,110,30,.6),rgba(200,70,20,.2) 45%,rgba(240,110,30,0) 72%);mix-blend-mode:screen;opacity:0'),ex=[[fog,[{opacity:0,transform:'translateY(10vh)'},{opacity:.85,transform:'translateY(-4vh)',offset:.45},{opacity:0,transform:'translateY(-20vh)'}],1700,'ease-in-out'],[glow,[{opacity:0},{opacity:1},{opacity:.65},{opacity:1},{opacity:.4},{opacity:0}],1500,'ease-in-out']].concat(sparks(W,Math.round(Wd/18),1300,{spread:.8}));
  ex.forEach(function(x){st.anims.push(x[0].animate(x[1],{duration:x[2]*TSc,easing:EZ[x[3]]||x[3],fill:'forwards'}));});return st;};})();

/* Свечи: восковые свечи вокруг чаши, пламя дрожит, гаснут с дымком */
WIPES.candles=function(W,fn){var Wd=innerWidth,H=innerHeight,D=1250;
  var d=dv(W,'inset:0;tex:grain;background:radial-gradient(ellipse at 50% 55%,#1A120B,#0A0705 70%);opacity:0');
  var g=glyph(W,W.dataset.glyph||'bowl','#C9A45C','#120B0D',150);g.style.setProperty('--gd','300ms');
  var R=Math.min(175,Wd*.36),cx=Wd/2,cy=H/2,BIG=Math.hypot(Wd,H)+40,fl=[],bits=[],smk=[];
  var inA=[[d,[{opacity:0},{opacity:1}],220,'ease-in'],[g,at([{opacity:0},{opacity:1}],180,600),600,'ease-out']];
  for(var i=0;i<5;i++){var a=-Math.PI/2+i*2*Math.PI/5,x=cx+R*Math.cos(a),y=cy+R*.82*Math.sin(a)-16,hg=rn(36,58),dl=180+i*130;
    var pool=dv(W,'left:'+(x-70).toFixed(0)+'px;top:'+(y-60).toFixed(0)+'px;width:140px;height:140px;border-radius:50%;background:radial-gradient(circle,rgba(255,180,80,.28),rgba(255,180,80,0) 65%);opacity:0');
    var body=dv(W,'left:'+(x-9).toFixed(0)+'px;top:'+(y+2).toFixed(0)+'px;width:18px;height:'+hg.toFixed(0)+'px;tex:wax;border-radius:5px 5px 2px 2px;background:linear-gradient(90deg,#B5A07A,#F4E9D0 40%,#DCCAA6 70%,#A28A62);box-shadow:0 6px 10px rgba(0,0,0,.6);opacity:0');
    dv(body,'left:3px;top:0;width:5px;height:'+(hg*.45).toFixed(0)+'px;border-radius:0 0 3px 3px;background:#F7EEDA');
    var wick=dv(W,'left:'+(x-1).toFixed(0)+'px;top:'+(y-5).toFixed(0)+'px;width:2px;height:8px;background:#1A1410;opacity:0');
    var f=dv(W,'left:'+(x-7).toFixed(0)+'px;top:'+(y-28).toFixed(0)+'px;width:14px;height:26px;transform-origin:50% 100%;border-radius:50% 50% 50% 50%/62% 62% 38% 38%;background:radial-gradient(circle at 50% 72%,#FFF6D0,#FFB347 45%,#E8641A 75%,rgba(232,100,26,0));box-shadow:0 0 20px 7px rgba(255,170,70,.5);opacity:0');
    var sm=dv(W,'left:'+(x-6).toFixed(0)+'px;top:'+(y-60).toFixed(0)+'px;width:12px;height:60px;border-radius:50%;background:linear-gradient(0deg,rgba(170,160,150,.6),rgba(170,160,150,0));filter:blur(3px);opacity:0');
    inA.push([body,at([{opacity:0,transform:'translateY(8px)'},{opacity:1,transform:'none'}],dl-120,700),700,'ease-out'],[wick,at([{opacity:0},{opacity:1}],dl,700),700,'linear'],
      [pool,at([{opacity:0},{opacity:1}],dl+60,D),D,'ease-out'],
      [f,at([{opacity:0,transform:'scale(.2)'},{opacity:1,transform:'scale(1)',offset:.3},{transform:'scale(1.1,.9) skewX(5deg)',offset:.45},{transform:'scale(.94,1.08) skewX(-4deg)',offset:.6},{transform:'scale(1.06,.95) skewX(3deg)',offset:.78},{transform:'scale(1)'}],dl,D),D,'ease-in-out']);
    fl.push(f);bits.push(body,wick,pool);smk.push(sm);}
  var hole=dv(W,'left:50%;top:50%;width:0;height:0;border-radius:50%;transform:translate(-50%,-50%);box-shadow:0 0 0 '+BIG.toFixed(0)+'px #0A0705,inset 0 0 40px 20px #0A0705;opacity:0');
  var outA=[[hole,[{opacity:1,width:'0px',height:'0px'},{opacity:1,width:'0px',height:'0px',offset:.32},{opacity:1,width:(BIG*2).toFixed(0)+'px',height:(BIG*2).toFixed(0)+'px'}],900,'cubic-bezier(.5,0,.3,1)'],
    [d,[{opacity:1},{opacity:0,offset:.33},{opacity:0}],900,'linear'],[g,[{opacity:1},{opacity:0,offset:.3},{opacity:0}],900,'linear']];
  fl.forEach(function(f){outA.push([f,[{opacity:1,transform:'scale(1)'},{opacity:0,transform:'scale(.2,.5) translateY(-10px)',offset:.18},{opacity:0}],900,'ease-in']);});
  smk.forEach(function(s,i){outA.push([s,[{opacity:0,transform:'none'},{opacity:.9,transform:'translateY(-10px)',offset:.15},{opacity:0,transform:'translateY(-70px) scaleX(2)',offset:.45},{opacity:0}],900,'ease-out']);});
  bits.forEach(function(b){outA.push([b,[{opacity:1},{opacity:0,offset:.3},{opacity:0}],900,'linear']);});
  return seq(inA,fn,outA);};

/* ── v2.40: лоршит «Казнь Джареда Трелли» — шторка «Рассвет на крыше» ──
   Ночное небо и звёзды, вдали гравюра горизонта, снизу поднимается каменный парапет «Эдена» с пинаклями
   и слепыми стрельчатыми арками, справа водонапорная башня. Над городом прорисовывается урна с чёрной розой,
   с её крышки тянется струйка пепла. Снизу поднимается заря, последней загорается кромка парапета.
   Уход: парапет по столбцам осыпается пеплом, ветер уносит его вправо, небо и заря гаснут. */
GART.urnrose={b:C_(50,9,3.2)+'M41 12 H59 C60 14 62 15 64 16 H36 C38 15 40 14 41 12 Z M35 16 H65 V20 H35 Z'+
  'M37 20 C30 23 24 30 24 42 C24 56 31 66 40 72 L41 76 H59 L60 72 C69 66 76 56 76 42 C76 30 70 23 63 20 Z'+
  'M41 76 C41 79 38 81 36 82 H64 C62 81 59 79 59 76 Z M32 82 H68 V87 H32 Z',
  s:'M55 0 H100 V100 H55 Z M0 70 H100 V100 H0 Z',
  l:['M36 16 H64','M35 20 H65','M27 29 C40 32.5 60 32.5 73 29','M36 69.5 C44 71.5 56 71.5 64 69.5','M34 84.5 H66','M31 40 C30 46 31 52 34 57','M69 40 C70 46 69 52 66 57','M41 46.0 C40 38.5 46 34.5 51 35.5 C57 36.5 60.5 41.0 59.5 46.5 C58.5 52.0 53.5 54.5 49 54.0 C44 53.5 41.5 50.5 41 46.0','M44.5 44.0 C45.5 40.0 50 38.5 53.5 40.0 C56.5 41.5 57 45.5 55 48.0','M50.5 41.5 C48 41.5 47.5 44.5 49.5 45.5 C51.5 46.5 53.5 44.5 52.5 42.5 C51.5 40.5 48 40.0 46.5 42.5','M42 48.0 C45 51.5 51 52.5 55.5 50.0','M47 36.5 C46 39.0 46 41.5 47.5 43.5','M56 38.0 C55 40.0 55.5 42.5 57.5 44.0','M46 53.0 L44 56.0 L48.5 54.5','M54 53.0 L56 56.0 L51.5 54.5','M50 54.5 C48.5 58.0 51.5 62.0 50 66.5','M49.8 59.0 C46 55.5 41 56.0 39 59.0 C42.5 62.0 46.5 62.0 49.8 59.0','M49.5 59.0 L42 59.0','M50.2 63.5 C54 60.0 59 60.5 61 63.5 C57.5 66.5 53.5 66.5 50.2 63.5','M50.5 63.5 L58 63.5','M49.4 61.5 L47.9 60.7','M50.3 65.2 L51.8 64.5'],
  d:C_(50,9,1)+'M49 43.5 C49.5 44.8 51 44.8 51.3 43.6 C50.6 44.0 49.7 44.0 49 43.5 Z'};
HOLD_OF.dawn=600;
WIPES.dawn=function(W,fn){var Wd=innerWidth,H=innerHeight,NS='http://www.w3.org/2000/svg',D=1500,inA=[],outA=[],ph=TOUCH;
  var PH=Math.max(150,Math.round(H*.27)),top0=H-PH,cop=Math.round(PH*.3);
  /* небо: ночь, лёгкий туман, звёзды */
  var sky=dv(W,'inset:0;tex:grain;background:linear-gradient(180deg,#04050B 0%,#0A0F21 42%,#161632 68%,#2B1528 100%);opacity:0');
  var fog=dv(W,'left:-15%;top:-10%;width:130%;height:90%;tex:fog;opacity:0;mix-blend-mode:screen');
  inA.push([sky,[{opacity:0},{opacity:1}],320,'ease-in'],[fog,[{opacity:0,transform:'translate(0,2vh)'},{opacity:.08,transform:'translate(-2vw,-1vh)'}],D,'ease-out']);
  var stars=[];for(var i=0,n=ph?18:30;i<n;i++){var z=rn(1.2,2.6),st=dv(W,'left:'+rn(2,98).toFixed(1)+'%;top:'+rn(3,55).toFixed(1)+'%;width:'+z.toFixed(1)+'px;height:'+z.toFixed(1)+'px;border-radius:50%;background:#F4EEDC;box-shadow:0 0 '+(z*3).toFixed(0)+'px rgba(220,230,255,.7);opacity:0');
    stars.push(st);inA.push([st,at([{opacity:0},{opacity:rn(.5,.95)},{opacity:rn(.2,.5)},{opacity:rn(.05,.25)}],rn(60,420),D),D,'ease-in-out']);}
  /* заря поднимается из-за горизонта: два слоя цвета и тонкая золотая линия */
  var dawn=dv(W,'left:-15%;right:-15%;top:0;height:'+(H*1.05).toFixed(0)+'px;background:radial-gradient(ellipse 70% 52% at 50% 74%,rgba(255,226,160,.95) 0,rgba(246,160,80,.78) 22%,rgba(196,52,62,.5) 46%,rgba(86,24,70,.18) 66%,rgba(40,16,50,0) 80%);opacity:0');
  var dawn2=dv(W,'left:-10%;right:-10%;top:'+(H*.1).toFixed(0)+'px;height:'+(H*.9).toFixed(0)+'px;background:radial-gradient(ellipse 85% 40% at 35% 78%,rgba(255,120,90,.38),rgba(255,120,90,0) 70%),radial-gradient(ellipse 70% 36% at 72% 80%,rgba(255,200,120,.3),rgba(255,200,120,0) 70%);opacity:0');
  inA.push([dawn,at([{opacity:0,transform:'translateY(28vh)'},{opacity:1,transform:'translateY(0)'}],420,D),D,'cubic-bezier(.3,.6,.35,1)'],
    [dawn2,at([{opacity:0,transform:'translateY(20vh) scaleX(.9)'},{opacity:1,transform:'none'}],600,D),D,'ease-out']);
  /* горизонт Манхэттена гравюрой, вдали */
  var sk=dv(W,'left:0;right:0;top:'+(top0-H*.16).toFixed(0)+'px;height:'+(H*.2).toFixed(0)+'px;opacity:0');
  if(GART.skyline){sk.className='gx';sk.innerHTML=engrave('skyline','#B89A78','#0C0A12');sk.style.setProperty('--gd','260ms');}
  inA.push([sk,at([{opacity:0},{opacity:.62}],200,900),900,'ease-out']);
  /* парапет: столбцы с общей фактурой камня, пинакли, слепые стрельчатые арки */
  var nC=ph?7:11,cw=Wd/nC,pin=[],k;for(k=1;k<nC;k+=2)pin.push(k*cw);
  function poly(x0,x1){var p=[[x0,PH],[x0,cop]];pin.forEach(function(px){var a=px-13,b=px+13;if(b<x0||a>x1)return;
      var pts=[[a,cop],[a,cop*.42],[px,0],[b,cop*.42],[b,cop]];pts.forEach(function(q){if(q[0]>=x0&&q[0]<=x1)p.push(q);});});
    p.push([x1,cop],[x1,PH]);return 'polygon('+p.map(function(q){return (q[0]-x0).toFixed(1)+'px '+q[1].toFixed(1)+'px';}).join(',')+')';}
  var cols=[];for(k=0;k<nC;k++){var x0=Math.floor(k*cw),x1=Math.ceil((k+1)*cw)+1;
    var c=dv(W,'left:'+x0+'px;top:'+top0+'px;width:'+(x1-x0)+'px;height:'+PH+'px;overflow:hidden;clip-path:'+poly(x0,x1)+';opacity:0');
    var inn=dv(c,'left:'+(-x0)+'px;top:0;width:'+Wd+'px;height:'+PH+'px;tex:stone;background:linear-gradient(180deg,#2A2430 0,#17141C '+cop+'px,#110F15 55%,#09080B)');
    dv(c,'left:0;right:0;top:'+(cop-2)+'px;height:5px;background:linear-gradient(180deg,rgba(255,236,200,.16),rgba(0,0,0,.45))');
    c._x=x0;cols.push(c);}
  var arch=document.createElementNS(NS,'svg');arch.setAttribute('width',Wd);arch.setAttribute('height',PH);arch.style.cssText='position:absolute;left:0;top:'+top0+'px;overflow:visible;opacity:0';
  var aw=cw,ad='',ah='';for(k=0;k<nC;k++){var ax=k*aw+aw*.18,bx=(k+1)*aw-aw*.18,mx=(ax+bx)/2,ya=cop+PH*.3,yb=PH*.94,yt=cop+PH*.1;
    ad+='M'+ax.toFixed(0)+' '+yb.toFixed(0)+' V'+ya.toFixed(0)+' Q'+ax.toFixed(0)+' '+(yt+6).toFixed(0)+' '+mx.toFixed(0)+' '+yt.toFixed(0)+' Q'+bx.toFixed(0)+' '+(yt+6).toFixed(0)+' '+bx.toFixed(0)+' '+ya.toFixed(0)+' V'+yb.toFixed(0)+' ';
    ah+='M'+(ax+5).toFixed(0)+' '+yb.toFixed(0)+' V'+(ya+3).toFixed(0)+' Q'+(ax+5).toFixed(0)+' '+(yt+12).toFixed(0)+' '+mx.toFixed(0)+' '+(yt+7).toFixed(0)+' M'+mx.toFixed(0)+' '+(yt+16).toFixed(0)+' V'+yb.toFixed(0)+' ';}
  arch.innerHTML='<path d="'+ad+'" fill="rgba(0,0,0,.28)" stroke="rgba(214,176,128,.32)" stroke-width="1.4" pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="1"/>'+
    '<path d="'+ah+'" fill="none" stroke="rgba(0,0,0,.55)" stroke-width="1.2" pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="1"/>'+
    '<path d="M0 '+cop+' H'+Wd+'" stroke="rgba(214,176,128,.3)" stroke-width="1"/>';
  W.appendChild(arch);var apaths=[].slice.call(arch.querySelectorAll('path'),0,2);
  /* водонапорная башня на опорах, гравюрой */
  var tw=document.createElementNS(NS,'svg'),TH=Math.min(H*.3,240),TWd=TH*.62,tx=Wd*(ph?.72:.8);
  tw.setAttribute('viewBox','0 0 62 100');tw.setAttribute('width',TWd.toFixed(0));tw.setAttribute('height',TH.toFixed(0));
  tw.style.cssText='position:absolute;left:'+(tx-TWd/2).toFixed(0)+'px;top:'+(top0+cop-TH+2).toFixed(0)+'px;overflow:visible;opacity:0';
  var tb='M31 2 L52 20 H10 Z M12 20 H50 V60 H12 Z',tl='M14 60 L8 99 M48 60 L54 99 M24 60 L22 99 M38 60 L40 99 M10 78 H52 M12 70 L50 88 M50 70 L12 88',
      hoops='M12 28 H50 M12 37 H50 M12 46 H50 M12 55 H50',planks='M19 20 V60 M26 20 V60 M33 20 V60 M40 20 V60 M46 20 V60';
  tw.innerHTML='<defs><pattern id="twH" width="2.4" height="2.4" patternUnits="userSpaceOnUse" patternTransform="rotate(-38)"><line x1="0" y1="0" x2="0" y2="2.4" stroke="#B9946A" stroke-width=".6"/></pattern>'+
    '<clipPath id="twC"><path d="'+tb+'"/></clipPath><linearGradient id="twI" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#E7C893"/><stop offset=".5" stop-color="#B78E5E"/><stop offset="1" stop-color="#6E4A5A"/></linearGradient></defs>'+
    '<path d="'+tb+'" fill="#0D0B10"/><g clip-path="url(#twC)"><path d="M34 0 H62 V100 H34 Z" fill="url(#twH)" opacity=".7"/></g>'+
    '<path d="'+planks+'" stroke="rgba(185,148,106,.35)" stroke-width=".6" fill="none"/>'+
    ['M'+tb.slice(1),hoops,tl].map(function(d,i){return '<path class="twl" d="'+d+'" fill="none" stroke="url(#twI)" stroke-width="'+(i===2?1.6:1.2)+'" stroke-linecap="round" stroke-linejoin="round" pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="1"/>';}).join('');
  W.appendChild(tw);var twl=[].slice.call(tw.querySelectorAll('.twl'));
  cols.forEach(function(c,i){inA.push([c,at([{opacity:0,transform:'translateY('+(PH*.55).toFixed(0)+'px)'},{opacity:1,transform:'none'}],200+i*28,1050),1050,'cubic-bezier(.2,.7,.3,1)']);});
  inA.push([arch,at([{opacity:0,transform:'translateY('+(PH*.55).toFixed(0)+'px)'},{opacity:1,transform:'none'}],260,1050),1050,'cubic-bezier(.2,.7,.3,1)']);
  apaths.forEach(function(p,i){inA.push([p,at([{strokeDashoffset:1},{strokeDashoffset:0}],760+i*160,D),D,'ease-out']);});
  inA.push([tw,at([{opacity:0},{opacity:1}],640,1000),1000,'ease-out']);
  twl.forEach(function(p,i){inA.push([p,at([{strokeDashoffset:1},{strokeDashoffset:0}],700+i*140,D),D,'ease-out']);});
  /* последний луч: золотая кромка по верху парапета загорается вместе с зарёй */
  var edge=dv(W,'left:0;right:0;top:'+(top0+cop-3)+'px;height:6px;background:linear-gradient(90deg,rgba(255,214,150,0),rgba(255,214,150,.9) 30%,rgba(255,180,110,.75) 70%,rgba(255,180,110,0));box-shadow:0 0 18px 4px rgba(255,170,90,.35);transform-origin:0 50%;opacity:0');
  inA.push([edge,at([{opacity:0,transform:'scaleX(0)'},{opacity:1,transform:'scaleX(1)'}],1080,D),D,'cubic-bezier(.4,0,.2,1)']);
  /* знак: урна с чёрной розой, над ней струйка пепла */
  var GZ=ph?150:190,gy=Math.max(GZ*.62,(top0-H*.06)*.55);
  var g=glyph(W,W.dataset.glyph||'urnrose','#D6B06A','#120B0D',GZ);g.style.top=gy.toFixed(0)+'px';g.style.setProperty('--gd','320ms');
  inA.push([g,at([{opacity:0,transform:'translateY(14px) scale(.94)'},{opacity:1,transform:'none'}],240,900),900,'cubic-bezier(.2,.7,.3,1)']);
  var wy=gy-GZ*.5+GZ*.06,wisp=[];for(i=0;i<3;i++){var ws=dv(W,'left:'+(Wd/2-4+(i-1)*4).toFixed(0)+'px;top:'+(wy-54+i*6).toFixed(0)+'px;width:'+(7-i)+'px;height:'+(56-i*8)+'px;border-radius:50%;background:linear-gradient(0deg,rgba(170,160,150,.5),rgba(170,160,150,0));filter:blur(2.5px);transform-origin:50% 100%;opacity:0');
    wisp.push(ws);inA.push([ws,at([{opacity:0,transform:'scaleY(.2)'},{opacity:.7-i*.15,transform:'scaleY(1) skewX('+(i-1)*14+'deg)'}],1150+i*120,D),D,'ease-out']);}
  inA=inA.concat(motes(W,ph?10:16,D,[0,H*.15,Wd,top0],'rgba(196,186,176,.7)'));
  /* микродвижения на паузе: звёзды мерцают, заря дышит, пепел над урной качается */
  stars.forEach(function(s){micro(s,[{opacity:.15},{opacity:.6}],rn(900,1800),D*TSc,{dir:'alternate'});});
  micro(dawn,[{transform:'none'},{transform:'translateY(-6px) scale(1.01)'}],2400,D*TSc,{dir:'alternate'});
  wisp.forEach(function(w,i){micro(w,[{transform:'scaleY(1) skewX(-5deg) translateX(0)'},{transform:'scaleY(1.12) skewX(6deg) translateX(3px)'}],1500+i*300,D*TSc,{dir:'alternate'});});
  /* уход: столбцы парапета осыпаются пеплом слева направо, ветер уносит хлопья вправо */
  var D2=1150;
  outA.push([g,[{opacity:1,transform:'none'},{opacity:0,transform:'translateY(-8px) scale(1.02)'}],520,'ease-in-out']);
  wisp.forEach(function(w){outA.push([w,[{opacity:.7},{opacity:0,transform:'translate(60px,-30px) scaleY(1.4)'}],600,'ease-out']);});
  cols.forEach(function(c,i){var dl=120+i*(520/nC);outA.push([c,at([{opacity:1,transform:'none'},{opacity:1,transform:'translate(2px,3px) rotate(.4deg)',offset:.2},{opacity:.6,transform:'translate('+rn(60,110).toFixed(0)+'px,'+rn(-30,4).toFixed(0)+'px) rotate('+rn(2,6).toFixed(0)+'deg) scale(.93)',offset:.55},{opacity:0,transform:'translate('+rn(140,240).toFixed(0)+'px,'+rn(-60,10).toFixed(0)+'px) rotate('+rn(4,12).toFixed(0)+'deg) scale(.82)'}],dl,D2*.75),D2*.75,'cubic-bezier(.5,0,.75,.6)']);});
  outA.push([arch,[{opacity:1},{opacity:0,offset:.45},{opacity:0}],D2,'ease-in'],[edge,[{opacity:1},{opacity:0}],420,'ease-out'],
    [tw,at([{opacity:1,transform:'none'},{opacity:0,transform:'translate(160px,-24px) rotate(7deg) scale(.88)'}],440,D2*.7),D2*.7,'cubic-bezier(.5,0,.75,.6)'],
    [sk,[{opacity:.62},{opacity:0}],700,'ease-out'],[fog,[{opacity:.08},{opacity:0}],600,'linear'],
    [dawn,at([{opacity:1,transform:'none'},{opacity:0,transform:'translateY(-6vh)'}],420,D2),D2,'ease-in-out'],[dawn2,at([{opacity:1},{opacity:0}],380,D2),D2,'ease-in-out'],
    [sky,at([{opacity:1},{opacity:1,offset:.25},{opacity:0}],720,D2),D2,'ease-in-out']);
  stars.forEach(function(s){outA.push([s,[{opacity:.3},{opacity:0}],300,'linear']);});
  /* хлопья пепла: три тона, светлый блик, сносит ветром вправо и вверх */
  for(i=0;i<(ph?34:60);i++){var fx=rn(0,Wd),fy=top0+rn(0,PH*.7),z2=rn(3,7),tone=['#8E857C','#6E6A6A','#B8AEA2'][i%3],t0=Math.min(.85,fx/Wd*.6+rn(0,.2));
    var fl=dv(W,'left:'+fx.toFixed(0)+'px;top:'+fy.toFixed(0)+'px;width:'+z2.toFixed(1)+'px;height:'+(z2*.55).toFixed(1)+'px;border-radius:50%;background:radial-gradient(ellipse at 35% 35%,rgba(230,214,190,.7),'+tone+' 55%);opacity:0');
    outA.push([fl,[{opacity:0,transform:'none'},{opacity:0,transform:'none',offset:t0},{opacity:.95,offset:Math.min(.95,t0+.06)},{opacity:0,transform:'translate('+rn(180,420).toFixed(0)+'px,'+rn(-200,-30).toFixed(0)+'px) rotate('+rn(90,360).toFixed(0)+'deg)'}],D2,'ease-out']);}
  return seq(inA,fn,outA);};
/* ── Фоны, заголовки, частицы (v2.24): стандарт качества шторок ── */
GART.urn={b:'M38 10 H62 V16 H38 Z'+C_(50,7,3)+'M40 16 C40 22 30 26 28 38 C26 54 34 66 42 72 L40 80 H60 L58 72 C66 66 74 54 72 38 C70 26 60 22 60 16 Z M34 80 H66 V86 H34 Z M30 86 H70 V92 H30 Z',
  s:'M50 0 H100 V100 H50 Z M0 84 H100 V100 H0 Z',
  l:['M31 34 C42 38 58 38 69 34','M29 50 C42 55 58 55 71 50','M50 39 C45 42 45 47 50 49 C55 47 55 42 50 39','M30 30 C22 30 20 42 28 44','M70 30 C78 30 80 42 72 44','M34 83 H66']};
GART.tower={b:'M30 92 V40 H26 V30 H32 V24 H38 V30 H44 V24 H56 V30 H62 V24 H68 V30 H74 V40 H70 V92 Z',s:'M50 0 H100 V100 H50 Z',
  l:['M50 24 V10 L61 13 L50 16','M44 52 V45 C44 40 56 40 56 45 V52 Z','M37 70 V64 C37 60 44 60 44 64 V70 Z','M56 70 V64 C56 60 63 60 63 64 V70 Z','M44 92 V83 C44 76 56 76 56 83 V92',
     'M30 40 H70 M30 58 H70 M30 76 H70','M40 58 V64 M60 58 V64 M50 70 V76 M36 82 V88 M64 82 V88']};
GART.greyhound={b:'M10 52 C14 44 22 42 30 44 L52 42 C60 40 66 38 70 32 L74 24 L78 26 L80 22 L84 28 C90 30 94 34 94 36 L86 38 C82 40 80 44 76 48 C74 54 72 58 70 60 L72 80 L68 80 L64 62 C56 62 46 62 38 60 L32 80 L28 80 L30 58 C26 56 22 52 20 50 C16 54 10 60 6 62 C6 58 8 54 10 52 Z',
  s:'M0 50 H100 V100 H0 Z',l:['M44 46 C46 51 46 55 44 59','M50 45 C52 50 52 54 50 58','M56 44 C58 49 58 53 56 57','M78 26 L82 31','M70 34 L77 41','M26 48 C30 46 34 46 38 47'],d:C_(86,31,1)};
TEX.wood=function(){return {bg:TX('wd',{f:'0.006 0.18',o:4,r:.18,g:.1,b:.04,k:1.4,c:-.5,s:600})+','+TX('wg',{f:.8,o:2,r:0,g:0,b:0,k:1.2,c:-.45,s:160,seed:15}),op:.6};};
TEX.stone=function(){return {bg:TX('st',{f:.05,o:5,r:0,g:0,b:0,k:1.3,c:-.5,s:500,seed:16})+','+TX('sg',{f:.7,o:3,r:.9,g:.9,b:.9,k:.6,c:-.25,s:200,seed:17}),op:.55};};

var TEX_SC={dossier:'paper',chronicle:'parch',vitrine:'velvet',street:'stone',banners:'stone',drawer:'wood',alley:'stone',scales:'slate',gallery:'canvas',grimoire:'leather',club:'velvet',
  ashfall:'paper',candles:'grain',glowsnow:'stone',riot:'ember'};
function artScene(nw){try{var sc=nw.querySelector('.sc');if(!sc)return;var nm=(sc.className.match(/sc-([\w-]+)/)||[])[1]||'',tn=TEX_SC[nm]||(nm.indexOf('crest-')===0?'stone':null);
  if(tn){var t=texIn(sc,tn);if(t){t.classList.add('sc-tex');t.style.opacity=(parseFloat(t.style.opacity)*.65).toFixed(2);sc.insertBefore(t,sc.firstChild);}}
  [].slice.call(sc.querySelectorAll('.sc-sil')).forEach(function(el){var m=el.className.match(/sil-([\w-]+)/),n=m&&m[1];if(!n||!GART[n])return;
    el.classList.add('gx');el.innerHTML=engrave(n,'currentColor','rgba(0,0,0,.22)');});
}catch(e){}}

/* Заголовки: богаче и в 1,3 раза медленнее */
ENTER.type={kf:[{opacity:0,transform:'translateY(-3px)',filter:'blur(1.5px)',textShadow:'0 0 6px rgba(0,0,0,.5)'},{opacity:1,transform:'translateY(.5px)',filter:'blur(0)',offset:.6},{opacity:1,transform:'none',textShadow:'0 0 0 rgba(0,0,0,0)'}],dur:160,each:.07};
ENTER.sign={kf:[{opacity:0,transform:'translateY(-30%)'},{opacity:.85,transform:'none',offset:.18},{opacity:.12,offset:.28},{opacity:1,offset:.42},{opacity:.55,offset:.52},{opacity:1}],dur:760,each:.035};
ENTER.stamp={kf:[{opacity:0,transform:'scale(2) rotate(-6deg)',filter:'blur(4px)'},{opacity:1,transform:'scale(.93) rotate(1deg)',filter:'blur(0)',offset:.55},{opacity:1,transform:'scale(1.03)',offset:.78},{opacity:1,transform:'none'}],dur:620,each:.06};
ENTER.ink={kf:[{opacity:0,filter:'blur(10px)',transform:'scale(1.25)',textShadow:'0 0 16px rgba(20,12,6,.7)'},{opacity:.85,filter:'blur(2px)',transform:'scale(1.04)',offset:.5},{opacity:1,filter:'blur(0)',transform:'none',textShadow:'0 0 0 rgba(0,0,0,0)'}],dur:1150,each:.06};
ENTER.engrave={kf:[{opacity:0,transform:'translateY(8px)',color:'#FFF6D8',textShadow:'0 0 0 rgba(255,236,170,0)'},{opacity:1,transform:'none',color:'#FFF6D8',textShadow:'0 0 14px rgba(255,236,170,.8)',offset:.45},{opacity:1,textShadow:'0 0 0 rgba(255,236,170,0)'}],dur:1100,each:.05};
ENTER.ember={kf:[{opacity:0,color:'#F2D27A',filter:'blur(6px)',textShadow:'0 0 26px #D4AF37'},{opacity:1,color:'#FFE6A0',filter:'blur(0)',textShadow:'0 0 18px rgba(232,140,40,.9)',offset:.4},{opacity:.82,offset:.55},{opacity:1,offset:.7},{opacity:1}],dur:1200,each:.06};
for(var ek in ENTER)if(!ENTER[ek].__s){ENTER[ek].dur=Math.round(ENTER[ek].dur*1.3);ENTER[ek].__s=1;}

/* Частицы: угли и искры светятся и оставляют след, дождь в три плана с брызгами, пепел и снег мягкие */
spawn=function(kind,init){var W=innerWidth,H=innerHeight,z=Math.random();
  if(kind==='ash')return {x:Math.random()*W,y:init?Math.random()*H:-10,z:z,r:(z*2.2+.7),vy:z*.4+.15,ph:Math.random()*6.28,rot:Math.random()*6.28,snow:Math.random()<.45};
  if(kind==='embers'||kind==='sparks')return {x:Math.random()*W,y:init?Math.random()*H:H+10,z:z,r:z*1.9+.6,vy:-(z*.7+.22),vx:(Math.random()-.5)*.3,ph:Math.random()*6.28,px:0,py:0};
  if(kind==='splash')return null;
  return {x:Math.random()*(W+200)-100,y:init?Math.random()*H:-20,z:z,l:z*16+7,v:z*5+6,gy:H*(.55+Math.random()*.45)};};
var SPL=[];
draw=function(dt){dt=Math.max(0,dt||0);var g=FX.ctx,W=innerWidth,H=innerHeight;g.clearRect(0,0,W,H);
  FX.parts.forEach(function(p,i){
    if(FX.kind==='ash'){p.ph+=.02*dt;p.rot+=.01*dt;p.y+=p.vy*dt;p.x+=Math.sin(p.ph)*.35*dt;
      if(p.snow){var gr=g.createRadialGradient(p.x,p.y,0,p.x,p.y,p.r*1.8);gr.addColorStop(0,'rgba(255,255,255,'+(.55+p.z*.4).toFixed(2)+')');gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.beginPath();g.arc(p.x,p.y,p.r*1.8,0,6.283);g.fill();}
      else{g.save();g.translate(p.x,p.y);g.rotate(p.rot);g.fillStyle='rgba(70,64,60,'+(.3+p.z*.3).toFixed(2)+')';g.beginPath();g.ellipse(0,0,p.r*1.3,p.r*.6,0,0,6.283);g.fill();g.restore();}
      if(p.y>H+10)FX.parts[i]=spawn('ash');}
    else if(FX.kind==='embers'||FX.kind==='sparks'){var sp=FX.kind==='sparks';p.ph+=.03*dt;var ox=p.x,oy=p.y;p.x+=(p.vx+Math.sin(p.ph)*.25)*dt;p.y+=p.vy*(sp?1.8:1)*dt;
      var a=.35+.5*Math.abs(Math.sin(p.ph*1.7)),col=sp?'255,'+(110+Math.round(70*a))+',40':'250,'+(170+Math.round(45*a))+',90';
      g.strokeStyle='rgba('+col+','+(a*.35).toFixed(2)+')';g.lineWidth=p.r*.9;g.beginPath();g.moveTo(ox,oy);g.lineTo(p.x-(p.x-ox)*6,p.y-(p.y-oy)*6);g.stroke();
      g.shadowColor='rgba('+col+',.9)';g.shadowBlur=6+p.r*4;g.fillStyle='rgba('+col+','+(a*.9).toFixed(2)+')';g.beginPath();g.arc(p.x,p.y,p.r,0,6.283);g.fill();g.shadowBlur=0;
      if(p.y<-10)FX.parts[i]=spawn(FX.kind);}
    else{p.y+=p.v*dt;p.x-=p.v*.18*dt;g.strokeStyle='rgba(170,190,220,'+(.07+p.z*.16).toFixed(2)+')';g.lineWidth=.6+p.z*.8;g.beginPath();g.moveTo(p.x,p.y);g.lineTo(p.x+p.l*.18,p.y-p.l);g.stroke();
      if(p.y>p.gy){if(p.z>.45&&SPL.length<40)SPL.push({x:p.x,y:p.y,t:0,z:p.z});FX.parts[i]=spawn('rain');}}
  });
  if(FX.kind==='rain'){for(var j=SPL.length-1;j>=0;j--){var s=SPL[j];s.t+=.06*dt;if(s.t>=1){SPL.splice(j,1);continue;}
    g.strokeStyle='rgba(170,190,220,'+((1-s.t)*.25).toFixed(2)+')';g.lineWidth=.8;g.beginPath();g.ellipse(s.x,s.y,2+s.t*9*s.z,.8+s.t*2.4*s.z,0,0,6.283);g.stroke();}}
  else if(SPL.length)SPL.length=0;};
/* ── v2.28: роза-гравюра, пламя на кромке, папка дела, гравюры фонов ── */
GART.rose={b:'M50 58 C38 57 27 50 25.5 38 C24.5 30 28 23 33.5 19 C31.5 25 35.5 29.5 40 31 C38.5 23 41.5 14.5 50 10 C58.5 14.5 61.5 23 60 31 C64.5 29.5 68.5 25 66.5 19 C72 23 75.5 30 74.5 38 C73 50 62 57 50 58Z M50 56 L39 64 L45.5 61.5 L50 67 L54.5 61.5 L61 64Z M48.6 62 C47.6 73 50.6 84 47.6 97 H52 C55 84 52 73 52.4 62Z M51.5 72 L58 68.5 L52.5 75Z M48.5 85 L42 82.5 L48 88Z M52.5 79 C58 71 70 68 78 72 C72 80 61 83 52.5 80Z M48 68 C42 61 30 60 24 64 C31 71 41 71 48 69.5Z',
  s:'M50 0 H100 V100 H50 Z M0 44 H100 V58 H0 Z',
  l:['M43.5 27 C43 20 56.5 19.5 56.5 26.5 C56.5 32 47 32.5 47 27.5 C47 24.5 52.5 24.5 52.5 27.5','M40 31 C44 34 56 34 60 31','M40 31 C40.5 40 44.5 47 50 49.5','M60 31 C59.5 40 55.5 47 50 49.5',
     'M33.5 19 C30.5 33 36 45 46 52.5','M66.5 19 C69.5 33 64 45 54 52.5','M55 76.5 C61 74 68 72 74 72','M45.5 66.5 C40 64.5 33 63.5 28 64'],
  p:'M67 41 C71 39 75 42 73 46 C71 49 67 47 67 41 Z'};


/* Гангрел (v2.29, перерисован): белоголовый орёл в парящем полёте, вид снизу — крылья раскинуты, голова в профиль.
   Крыло = кроющие перья + ряд маховых пёрышко к пёрышку (первостепенные «пальцы» веером на конце, второстепенные
   вдоль заднего края), у каждого пера стержень; хвост веером; голова, хвост и клюв цветом чернил, глаз, бровь,
   разрез клюва и перья затылка — цветом заливки */
(function(){function F(v){return (Math.round(v*10)/10).toString();}function P(x,y){return F(x)+' '+F(y);}
 var B='',L=[],D='',E='';
 function wing(sg){var X=function(x){return 50+sg*(x-50);};
   var S=[X(55.5),40],Wr=[X(83),26],Sb=[X(55),58];
   /* база маховых: от запястья вниз к телу; первые 5 — первостепенные */
   var base=[[83,26],[86.2,29.4],[87.4,33.6],[87,38],[85.2,42.2],[82.4,45.8],[78.6,48.6],[74.6,50.8],[70.6,52.8],[66.6,54.6],[62.6,56],[58.6,57.2],[55,58]];
   var ang=[-62,-42,-22,-3,16,42,56,64,70,75,80,85],len=[12.5,15,16,15.5,14,10.5,10,9.6,9.2,8.6,8,7.2],k;
   /* кроющие: передний край от плеча к запястью, затем база маховых обратно к телу */
   var cov='M'+P(S[0],S[1])+' C'+P(X(62),34.5)+' '+P(X(73),27.5)+' '+P(Wr[0],Wr[1]);
   for(k=0;k<base.length;k++)cov+=' L'+P(X(base[k][0]),base[k][1]);cov+=' L'+P(Sb[0],Sb[1])+' Z';B+=cov+' ';
   for(k=0;k<base.length-1;k++){var a=ang[k]*Math.PI/180,dx=sg*Math.cos(a),dy=Math.sin(a),l=len[k],
       b0=[X(base[k][0]),base[k][1]],b1=[X(base[k+1][0]),base[k+1][1]],prim=k<5,
       w=Math.hypot(b1[0]-b0[0],b1[1]-b0[1]),nx=-dy*sg,ny=dx*sg,
       m=[(b0[0]+b1[0])/2,(b0[1]+b1[1])/2],t=[m[0]+dx*l,m[1]+dy*l],
       nar=prim?1:.95,
       s0=[m[0]+(b0[0]-m[0])*nar+dx*l*.78,m[1]+(b0[1]-m[1])*nar+dy*l*.78],s1=[m[0]+(b1[0]-m[0])*nar+dx*l*.78,m[1]+(b1[1]-m[1])*nar+dy*l*.78];
     B+='M'+P(b0[0],b0[1])+' C'+P(b0[0]+dx*l*.4,b0[1]+dy*l*.4)+' '+P(s0[0]-dx*l*.15,s0[1]-dy*l*.15)+' '+P(s0[0],s0[1])+
        ' C'+P(s0[0]+dx*l*.14,s0[1]+dy*l*.14)+' '+P(t[0]+(s0[0]-m[0]-dx*l*.78)*.55,t[1]+(s0[1]-m[1]-dy*l*.78)*.55)+' '+P(t[0],t[1])+
        ' C'+P(t[0]+(s1[0]-m[0]-dx*l*.78)*.55,t[1]+(s1[1]-m[1]-dy*l*.78)*.55)+' '+P(s1[0]+dx*l*.14,s1[1]+dy*l*.14)+' '+P(s1[0],s1[1])+
        ' C'+P(s1[0]-dx*l*.15,s1[1]-dy*l*.15)+' '+P(b1[0]+dx*l*.4,b1[1]+dy*l*.4)+' '+P(b1[0],b1[1])+' Z ';
     /* стержень и бородки */
     L.push({d:'M'+P(m[0]-dx*1.5,m[1]-dy*1.5)+' L'+P(m[0]+dx*l*.86,m[1]+dy*l*.86),w:.7});
     if(prim)L.push({d:'M'+P(m[0]+dx*l*.3+(b0[0]-m[0])*.5,m[1]+dy*l*.3+(b0[1]-m[1])*.5)+' L'+P(m[0]+dx*l*.55,m[1]+dy*l*.55)+' M'+P(m[0]+dx*l*.45+(b0[0]-m[0])*.45,m[1]+dy*l*.45+(b0[1]-m[1])*.45)+' L'+P(m[0]+dx*l*.7,m[1]+dy*l*.7),w:.5,o:.7});}
   /* ряды кроющих: чешуя полукругами, параллельно базе маховых */
   [.3,.58].forEach(function(f,r){var d='';for(var q=r;q<base.length-1;q+=1){var bx=X(base[q][0]),by=base[q][1],bx2=X(base[q+1][0]),by2=base[q+1][1],
       cx=bx+(S[0]-bx)*f*(1-q/base.length*.5),cy=by+(S[1]-by)*f*(1-q/base.length*.5)+(r?-1:0),cx2=bx2+(S[0]-bx2)*f*(1-(q+1)/base.length*.5),cy2=by2+(S[1]-by2)*f*(1-(q+1)/base.length*.5)+(r?-1:0);
       var mx=(cx+cx2)/2-(by2-by)*.35*sg,my=(cy+cy2)/2+(bx2-bx)*.35*sg;
       d+=(q===r?'M'+P(cx,cy):'')+' Q'+P(mx,my)+' '+P(cx2,cy2);}L.push({d:d,w:.75});});
   /* перо-крылышко у запястья и линия переднего края */
   L.push({d:'M'+P(X(58),40.5)+' C'+P(X(64),36)+' '+P(X(73),30)+' '+P(X(81),27.4),w:.7,o:.8});
 }
 wing(1);wing(-1);
 /* тело и «штаны» */
 B+='M43.5 40 C42.5 35.5 46 33 50 33 C54 33 57.5 35.5 56.5 40 C59.5 48 59.5 58 56 65 C54 68.5 46 68.5 44 65 C40.5 58 40.5 48 43.5 40 Z ';
 B+='M44.4 58 C40.6 62 39.8 67 41.2 70.6 L44.6 70.4 L46.6 63 Z M55.6 58 C59.4 62 60.2 67 58.8 70.6 L55.4 70.4 L53.4 63 Z ';
 for(var r=0;r<6;r++){var y=40+r*4.2,n=r%2?4:5,d='';for(var c=0;c<n;c++){var x=50+(c-(n-1)/2)*3.1;d+=' M'+P(x-1.5,y)+' Q'+P(x,y+2.6)+' '+P(x+1.5,y);}L.push({d:d,w:.6,o:.8});}
 L.push({d:'M42.4 63 L41.6 67 M44 62.5 L43.4 68 M45.4 63 L45 67.6 M57.6 63 L58.4 67 M56 62.5 L56.6 68 M54.6 63 L55 67.6',w:.55,o:.7});
 /* хвост веером (светлый), когти (светлые) */
 var tail='';for(var t=0;t<7;t++){var a=(90-(t-3)*11)*Math.PI/180,bx=44+t*2,by=65.5,ln=21-Math.abs(t-3)*1.5,tx=bx+Math.cos(a)*ln,ty=by+Math.sin(a)*ln,
   px=-Math.sin(a),py=Math.cos(a);
   tail+='M'+P(bx-1.2,by)+' L'+P(tx+px*2.5-Math.cos(a)*1.6,ty+py*2.5-Math.sin(a)*1.6)+' C'+P(tx+px*2.4+Math.cos(a)*.6,ty+py*2.4+Math.sin(a)*.6)+' '+P(tx-px*2.4+Math.cos(a)*.6,ty-py*2.4+Math.sin(a)*.6)+' '+P(tx-px*2.5-Math.cos(a)*1.6,ty-py*2.5-Math.sin(a)*1.6)+' L'+P(bx+1.2,by)+' Z ';
   if(t>0){var a2=a+.096,sx=bx-1+Math.cos(a2)*6,sy=by+Math.sin(a2)*6,ex=bx-1+Math.cos(a2)*(ln-1.8),ey=by+Math.sin(a2)*(ln-1.8);E+='M'+P(sx-.18,sy)+' L'+P(ex-.18,ey)+' L'+P(ex+.18,ey)+' L'+P(sx+.18,sy)+' Z ';}}
 B+=tail;D+=tail;
 var claws='';[[42.2,70.2,-1],[57.8,70.2,1]].forEach(function(f){[-1,0,1].forEach(function(q){var x=f[0]+q*1.5,y=f[1],bx=x+q*1.4,by=y+5.2;
   claws+='M'+P(x-.55,y)+' L'+P(bx-.5,by-1.2)+' C'+P(bx-.4,by+.6)+' '+P(bx+1.1,by+.8)+' '+P(bx+1.5,by-.4)+' C'+P(bx+.6,by)+' '+P(bx+.5,by-.8)+' '+P(bx+.55,by-1.4)+' L'+P(x+.55,y)+' Z ';});});
 E+=claws;
 /* голова в профиль: белая, с рваной кромкой перьев на шее; клюв крюком */
 var head='M44.6 33 C43.6 26 46.6 20 52.6 19 C56.6 18.4 60.6 20 62.1 23 C63.1 25.5 62.1 28.5 59.6 30 L57.2 31.6 L58.4 33.6 L55.8 33.4 L56.4 35.8 L53.6 34.8 L52.6 37.2 L50.8 35 L48.8 37 L48.2 34.4 L45.6 35.6 L46.2 33.4 Z',
     beak='M61.2 21 C65.6 20.4 69.6 22.4 70.8 26 C71.4 29.2 69.4 31 67.7 29.3 C66.9 28.2 65.6 28.7 63.4 30 C62.4 27.2 61.8 24.4 61.2 21 Z';
 B+=head+' '+beak;D+=' '+head+' '+beak;
 E+=C_(56.4,23.6,1.3)+' M52.8 21.4 C55.4 20.2 58.6 20.4 61.2 21.8 L60.8 22.8 C58.3 21.7 55.6 21.6 53.1 22.5 Z'+
   ' M63.5 27.6 C65.4 27 67.1 27.3 68.8 28.1 L68.6 28.8 C67 28.1 65.4 27.9 63.7 28.4 Z M65.6 23.6 C66.4 23.1 67.3 23.2 67.9 23.7 L67.6 24.2 C67 23.9 66.4 23.9 65.8 24.1 Z'+
   ' M47.4 26 L49.6 25 L48.2 26.7 Z M46.8 29.4 L49 28.6 L47.6 30.2 Z M50.4 30.6 L52.4 29.6 L51.2 31.4 Z';
 GART.eagle={b:B,s:'M0 47 H100 V100 H0 Z M50 0 H100 V47 H50 Z',l:L,w:1.25,hs:2.6,d:D,e:E};
})();

/* широкие гравюры фонов: viewBox своей формы */
function ART_W(vb,par,o){o.vb=vb;o.par=par;return o;}
(function(){var R=function(a,b){return a+Math.random()*(b-a);};
  /* горизонт Манхэттена: башни со ступенями, шпили, баки на крышах, ряды окон */
  var b='',s='',l=[],x=0;
  while(x<1000){var w=R(22,52),h=R(40,128),top=160-h;if(Math.random()<.08)h=R(132,150),top=160-h;
    b+='M'+x.toFixed(0)+' 160 V'+top.toFixed(0)+' H'+(x+w).toFixed(0)+' V160 Z ';s+='M'+(x+w*.62).toFixed(0)+' 160 V'+top.toFixed(0)+' H'+(x+w).toFixed(0)+' V160 Z ';
    if(h>110&&Math.random()<.6){var cx=x+w/2;b+='M'+(cx-w*.25).toFixed(0)+' '+top.toFixed(0)+' V'+(top-14).toFixed(0)+' H'+(cx+w*.25).toFixed(0)+' V'+top.toFixed(0)+' Z M'+(cx-2).toFixed(0)+' '+(top-14).toFixed(0)+' L'+cx.toFixed(0)+' '+(top-38).toFixed(0)+' L'+(cx+2).toFixed(0)+' '+(top-14).toFixed(0)+' Z ';}
    else if(Math.random()<.35){var tx=x+R(4,w-16);b+='M'+tx.toFixed(0)+' '+top.toFixed(0)+' V'+(top-9).toFixed(0)+' C'+tx.toFixed(0)+' '+(top-13).toFixed(0)+' '+(tx+12).toFixed(0)+' '+(top-13).toFixed(0)+' '+(tx+12).toFixed(0)+' '+(top-9).toFixed(0)+' V'+top.toFixed(0)+' Z ';l.push('M'+(tx+2).toFixed(0)+' '+top.toFixed(0)+' L'+(tx+4).toFixed(0)+' '+(top+4)+' M'+(tx+10).toFixed(0)+' '+top.toFixed(0)+' L'+(tx+8).toFixed(0)+' '+(top+4));}
    var wl='';for(var y=top+7;y<154;y+=7)wl+='M'+(x+4).toFixed(0)+' '+y.toFixed(0)+' H'+(x+w-4).toFixed(0)+' ';l.push({d:wl,dash:'2.2 2.6',w:1.4});
    x+=w+R(-4,3);}
  GART.skyline=ART_W('0 0 1000 160','xMidYMax slice',{b:b,s:s,l:l,w:1.2,hs:3.2});
  /* толпа со спины (v2.29): единый силуэт по огибающей; у переднего ряда головы на шеях, плечи, руки растут из плеч:
     кулаки вверх, свечи в поднятой руке, древко с полотнищем; кромка подсвечена заревом */
  (function(){var N=501,env=[],i,figs=[],cl=[],extra='';for(i=0;i<N;i++)env[i]=160;
    function fig(x,hy,hr,sh,row){var f={x:x,hy:hy,hr:hr,sh:sh,row:row,col:[]},sTop=hy+hr*.95+1.5;f.sTop=sTop;
      f.h=function(X){var y=160,dx=X-x;
        if(Math.abs(dx)<sh){var q=dx/sh;y=Math.min(y,sTop+16*(1-Math.sqrt(1-q*q))+(Math.abs(q)>.92?(Math.abs(q)-.92)*500:0));}
        if(Math.abs(dx)<hr*.55)y=Math.min(y,hy+hr*.6);
        if(Math.abs(dx)<hr)y=Math.min(y,hy-Math.sqrt(hr*hr-dx*dx)*1.12);
        f.col.forEach(function(c){if(X>=c[0]&&X<=c[1])y=Math.min(y,c[2](X));});return y;};
      figs.push(f);return f;}
    function arm(f,side,top,w,cap){var ax=f.x+side*f.sh*.42,x0=ax-w/2,x1=ax+w/2;
      f.col.push([x0,x1,function(){return top;}]);if(cap)f.col.push(cap);return ax;}
    /* задний ряд */
    for(var x=-20;x<1020;x+=R(30,40))fig(x+R(-4,4),R(54,64),R(7,9),R(24,30),0);
    /* передний ряд: фигуры не перекрывают друг друга */
    var xs=[];for(x=0;x<1010;){var sh=R(25,31);x+=sh;xs.push([x,sh]);x+=sh+R(2,8);}
    xs.forEach(function(p){var f=fig(p[0],R(70,82),R(8.5,11),p[1],1),u=Math.random(),side=Math.random()<.5?-1:1;
      if(u<.36){var top=f.hy-R(26,40),ax=arm(f,side,top+10,6.5);
        extra+='M'+(ax-5).toFixed(1)+' '+(top+10).toFixed(1)+' V'+(top+3).toFixed(1)+' C'+(ax-5).toFixed(1)+' '+(top-.5).toFixed(1)+' '+(ax+5).toFixed(1)+' '+(top-.5).toFixed(1)+' '+(ax+5).toFixed(1)+' '+(top+3).toFixed(1)+' V'+(top+10).toFixed(1)+' Z ';
        cl.push('M'+(ax-4.5).toFixed(1)+' '+(top+3).toFixed(1)+' H'+(ax+4.5).toFixed(1)+' M'+(ax-1.5).toFixed(1)+' '+(top+.5).toFixed(1)+' V'+(top+3).toFixed(1)+' M'+(ax+1.5).toFixed(1)+' '+(top+.5).toFixed(1)+' V'+(top+3).toFixed(1)+' M'+(ax-4.5).toFixed(1)+' '+(top+7).toFixed(1)+' C'+(ax-2).toFixed(1)+' '+(top+8.5).toFixed(1)+' '+(ax+2).toFixed(1)+' '+(top+8.5).toFixed(1)+' '+(ax+4.5).toFixed(1)+' '+(top+7).toFixed(1));}
      else if(u<.48){var hand=f.hy-R(2,10),ax2=arm(f,side,hand,6);
        f.col.push([ax2-1.6,ax2+1.6,function(){return hand-11;}]);
        cl.push({d:'M'+ax2.toFixed(1)+' '+(hand-11.5).toFixed(1)+' C'+(ax2-3).toFixed(1)+' '+(hand-15).toFixed(1)+' '+(ax2+2).toFixed(1)+' '+(hand-18).toFixed(1)+' '+ax2.toFixed(1)+' '+(hand-22).toFixed(1)+' C'+(ax2+3).toFixed(1)+' '+(hand-18).toFixed(1)+' '+(ax2+2).toFixed(1)+' '+(hand-14).toFixed(1)+' '+ax2.toFixed(1)+' '+(hand-11.5).toFixed(1),c:'#FFC060',w:1.3});
        cl.push('M'+(ax2-3).toFixed(1)+' '+(hand+1).toFixed(1)+' H'+(ax2+3).toFixed(1));}
      else if(u<.53){var px=f.x+side*f.sh*.35,pt=f.hy-R(56,66);f.col.push([px-1.3,px+1.3,function(){return pt;}]);
        var dir=side,fw=R(34,42),pts='M'+px.toFixed(1)+' '+(pt+1).toFixed(1)+' C'+(px+dir*fw*.35).toFixed(1)+' '+(pt+5).toFixed(1)+' '+(px+dir*fw*.65).toFixed(1)+' '+(pt-3).toFixed(1)+' '+(px+dir*fw).toFixed(1)+' '+(pt+3).toFixed(1)+' L'+(px+dir*(fw-2)).toFixed(1)+' '+(pt+24).toFixed(1)+' C'+(px+dir*fw*.65).toFixed(1)+' '+(pt+18).toFixed(1)+' '+(px+dir*fw*.35).toFixed(1)+' '+(pt+28).toFixed(1)+' '+px.toFixed(1)+' '+(pt+23).toFixed(1)+' Z ';
        extra+=pts;cl.push('M'+(px+dir*5).toFixed(1)+' '+(pt+9).toFixed(1)+' C'+(px+dir*fw*.4).toFixed(1)+' '+(pt+13).toFixed(1)+' '+(px+dir*fw*.65).toFixed(1)+' '+(pt+6).toFixed(1)+' '+(px+dir*(fw-4)).toFixed(1)+' '+(pt+11).toFixed(1));}
    });
    /* огибающая всей толпы = заливка; контуры переднего ряда целиком видны поверх */
    for(i=0;i<N;i++){var X=i*2;figs.forEach(function(f){if(Math.abs(X-f.x)<f.sh+12)env[i]=Math.min(env[i],f.h(X));});}
    var cb='M0 160';for(i=0;i<N;i++)cb+=' L'+(i*2)+' '+env[i].toFixed(1);cb+=' L1000 160 Z '+extra;
    figs.forEach(function(f){if(!f.row)return;var d='',X0=Math.floor((f.x-f.sh-10)/1)*1,X1=f.x+f.sh+10,first=true;
      for(var X=X0;X<=X1;X+=1){var y=f.h(X);if(y>=159.5){if(!first){d+=' L'+X+' 160';first=true;}continue;}d+=(first?' M'+X+' 160 L':' L')+X+' '+y.toFixed(1);first=false;}
      cl.unshift(d);
      cl.push({d:'M'+(f.x-f.hr*.7).toFixed(1)+' '+(f.hy+f.hr*.2).toFixed(1)+' C'+(f.x-f.hr*.3).toFixed(1)+' '+(f.hy+f.hr*.55).toFixed(1)+' '+(f.x+f.hr*.3).toFixed(1)+' '+(f.hy+f.hr*.55).toFixed(1)+' '+(f.x+f.hr*.7).toFixed(1)+' '+(f.hy+f.hr*.2).toFixed(1),w:.9,o:.7});});
    GART.crowd=ART_W('0 0 1000 160','xMidYMax slice',{b:cb,s:'M0 122 H1000 V160 H0 Z',l:cl,w:1.4,hs:3,ink:'#E8641A',fill:'#050202',op:.85});
  })();
  /* вихрь: спиральные рукава вокруг чёрного солнца */
  var vl=[];for(var k=0;k<6;k++){var a0=k*Math.PI/3,d='';for(var t=0;t<=1.0001;t+=.04){var r=10+t*88,a=a0+t*4.2;d+=(t?' L':'M')+(100+r*Math.cos(a)).toFixed(1)+' '+(100+r*Math.sin(a)).toFixed(1);}vl.push(d);}
  for(var k2=0;k2<6;k2++){var a1=k2*Math.PI/3+.45,d2='';for(var t2=0;t2<=1.0001;t2+=.05){var r2=16+t2*70,a2=a1+t2*3.6;d2+=(t2?' L':'M')+(100+r2*Math.cos(a2)).toFixed(1)+' '+(100+r2*Math.sin(a2)).toFixed(1);}vl.push({d:d2,w:.8});}
  GART.vortex=ART_W('0 0 200 200','xMidYMid meet',{b:C_(100,100,96),s:'M100 0 H200 V200 H100 Z',l:vl,d:C_(100,100,9),w:1,hs:3.4,op:.09});
  /* руины 1835 года: выгоревшие коробки домов, пустые окна, купол биржи с колоннами, дымы */
  var rb='',rl=[];x=0;
  while(x<1000){if(x>440&&x<470){rb+='M440 160 V96 H560 V160 Z M446 96 C452 60 548 60 554 96 Z ';var col='';for(var cx2=452;cx2<=548;cx2+=12)col+='M'+cx2+' 100 V156 ';rl.push(col,'M446 96 H554','M470 74 L478 88 L486 70 L494 84 L504 66 L512 80');x=560;continue;}
    var w2=R(30,60),h2=R(38,92),t0=160-h2,jag='';for(var j=0;j<=6;j++)jag+=' L'+(x+w2*j/6).toFixed(0)+' '+(t0+(j%2?R(4,16):R(-4,4))).toFixed(0);
    rb+='M'+x.toFixed(0)+' 160'+jag+' L'+(x+w2).toFixed(0)+' 160 Z ';
    var win='';for(var wy=t0+16;wy<150;wy+=16)for(var wx=x+6;wx<x+w2-10;wx+=11)win+='M'+wx.toFixed(0)+' '+wy.toFixed(0)+' h6 v9 h-6 Z ';rl.push({d:win,w:1});
    if(Math.random()<.3)rl.push({d:'M'+(x+w2/2).toFixed(0)+' '+(t0-4).toFixed(0)+' C'+(x+w2/2-10).toFixed(0)+' '+(t0-24).toFixed(0)+' '+(x+w2/2+12).toFixed(0)+' '+(t0-40).toFixed(0)+' '+(x+w2/2).toFixed(0)+' '+(t0-62).toFixed(0),w:1.6,o:.6});
    x+=w2+R(2,10);}
  GART.ruins=ART_W('0 0 1000 160','xMidYMax slice',{b:rb,s:'M0 110 H1000 V160 H0 Z',l:rl,w:1.3,hs:3});
  /* луна: моря, кратеры, штриховка тени */
  var ml=[C_(38,40,10),C_(62,58,14),C_(44,70,7),C_(68,30,6),C_(30,62,5),C_(55,40,4)].map(function(d){return {d:d,w:.9};});
  ml.push('M14 50 C20 30 34 18 50 14','M86 50 C80 70 66 82 50 86');
  GART.moon=ART_W('0 0 100 100','xMidYMid meet',{b:C_(50,50,42),s:'M58 0 H100 V100 H58 Z',l:ml,d:C_(38,40,2)+C_(62,58,3),w:1.1,hs:2.4});
})();

/* engrave с собственным viewBox, цветом и штрихом для отдельных линий */
engrave=function(name,ink,fill){var a=GART[name];if(!a)return '';var id='gx'+(++gUID),sw=a.w||1.7,hs=a.hs||2.6,vb=a.vb||'0 0 100 100',par=a.par||'xMidYMid meet';ink=a.ink||ink;fill=a.fill||fill;
  var h='<svg viewBox="'+vb+'" preserveAspectRatio="'+par+'" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><defs>'+
   '<pattern id="'+id+'h" width="'+hs+'" height="'+hs+'" patternUnits="userSpaceOnUse" patternTransform="rotate(-38)"><line x1="0" y1="0" x2="0" y2="'+hs+'" stroke="'+ink+'" stroke-width="'+(hs*.29).toFixed(2)+'"/></pattern>'+
   '<clipPath id="'+id+'c"><path d="'+a.b+'"'+(a.r?' clip-rule="evenodd"':'')+'/></clipPath></defs>'+
   '<path class="gl-base" d="'+a.b+'" fill="'+fill+'"'+(a.r?' fill-rule="evenodd"':'')+'/>'+
   '<g class="gl-sh" clip-path="url(#'+id+'c)"><path d="'+a.s+'" fill="url(#'+id+'h)"'+(a.sr?' fill-rule="evenodd"':'')+'/></g>'+
   '<path class="gl-ln" pathLength="1" d="'+a.b+'" fill="none" stroke="'+ink+'" stroke-width="'+sw+'" stroke-linejoin="round"/>';
  (a.l||[]).forEach(function(L,i){var o=typeof L==='string'?{d:L}:L,dl='calc((var(--gd,0ms) + '+(.18+Math.min(i,24)*.04).toFixed(2)+'s) * var(--ts,1))';
    h+=o.dash?'<path class="gl-sh" d="'+o.d+'" fill="none" stroke="'+(o.c||ink)+'" stroke-width="'+(o.w||1.15)+'" stroke-dasharray="'+o.dash+'"/>':
      '<path class="gl-ln" pathLength="1" style="animation-delay:'+dl+'" d="'+o.d+'" fill="none" stroke="'+(o.c||ink)+'" stroke-opacity="'+(o.o||1)+'" stroke-width="'+(o.w||1.15)+'" stroke-linecap="round" stroke-linejoin="round"/>';});
  if(a.d)h+='<path class="gl-dt" d="'+a.d+'" fill="'+ink+'"/>';
  if(a.e)h+='<path class="gl-dt" d="'+a.e+'" fill="'+fill+'"/>';
  if(a.p)h+='<path class="gl-petal" d="'+a.p+'" fill="'+fill+'" stroke="'+ink+'" stroke-width="1"/>';
  return h+'</svg>';};

/* фоны: широкие гравюры вместо плоских силуэтов, руины и луна */
var artScene0=artScene;artScene=function(nw){artScene0(nw);try{var sc=nw.querySelector('.sc');if(!sc)return;
  [].slice.call(sc.querySelectorAll('.sc-sil.gx')).forEach(function(el){var m=el.className.match(/sil-([\w-]+)/),a=m&&GART[m[1]];if(a&&a.op!=null)el.style.setProperty('opacity',a.op,'important');if(a&&a.ink)el.style.color=a.ink;});
  [['.ruins','ruins','.5','#3A2614','rgba(58,38,20,.28)'],['.moon','moon','.4','rgba(240,232,210,.95)','rgba(240,232,210,.07)']].forEach(function(q){var el=sc.querySelector(q[0]);if(!el)return;
    el.style.background='none';el.style.clipPath='none';el.style.webkitClipPath='none';el.style.opacity=q[2];el.classList.add('gx');el.innerHTML=engrave(q[1],q[3],q[4]);});
}catch(e){}};

/* языки пламени вдоль кромки: внешнее пламя, ядро, обугленный край, отсвет */
function flameStrip(P,Wd){var NS='http://www.w3.org/2000/svg',H0=150,B=126,n=Math.max(16,Math.round(Wd/24)),s=document.createElementNS(NS,'svg');
  s.setAttribute('width',Wd+80);s.setAttribute('height',H0);s.style.cssText='position:absolute;left:-40px;top:0;overflow:visible;pointer-events:none';
  var h='<defs><linearGradient id="flO" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#FFB040"/><stop offset=".35" stop-color="#F06A1A"/><stop offset=".75" stop-color="#B8260A" stop-opacity=".75"/><stop offset="1" stop-color="#6A1005" stop-opacity="0"/></linearGradient>'+
    '<linearGradient id="flI" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#FFFBE0"/><stop offset=".45" stop-color="#FFD670"/><stop offset="1" stop-color="#FF9A30" stop-opacity="0"/></linearGradient>'+
    '<linearGradient id="flC" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#140603" stop-opacity=".95"/><stop offset=".5" stop-color="#3A1206" stop-opacity=".55"/><stop offset="1" stop-color="#3A1206" stop-opacity="0"/></linearGradient>'+
    '<linearGradient id="flG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FF8A30" stop-opacity=".6"/><stop offset="1" stop-color="#FF8A30" stop-opacity="0"/></linearGradient></defs>'+
    '<rect x="0" y="'+(B-36)+'" width="'+(Wd+80)+'" height="38" fill="url(#flC)"/><rect x="0" y="'+B+'" width="'+(Wd+80)+'" height="24" fill="url(#flG)"/>'+
    '<rect x="0" y="'+(B-2)+'" width="'+(Wd+80)+'" height="4" fill="#FFD27A" style="filter:blur(1.5px)"/>';
  for(var i=0;i<n;i++){var x=(i+.5)*(Wd+80)/n+(Math.random()-.5)*14,w=14+Math.random()*22,hh=40+Math.random()*80,tx=(Math.random()-.5)*w*.6,
      o='M'+(x-w/2).toFixed(1)+' '+B+' C'+(x-w/2).toFixed(1)+' '+(B-hh*.42).toFixed(1)+' '+(x-w*.1+tx*.4).toFixed(1)+' '+(B-hh*.7).toFixed(1)+' '+(x+tx).toFixed(1)+' '+(B-hh).toFixed(1)+' C'+(x+w*.2+tx*.4).toFixed(1)+' '+(B-hh*.62).toFixed(1)+' '+(x+w/2).toFixed(1)+' '+(B-hh*.4).toFixed(1)+' '+(x+w/2).toFixed(1)+' '+B+' Z',
      hi=hh*.55,wi=w*.5,c='M'+(x-wi/2).toFixed(1)+' '+B+' C'+(x-wi/2).toFixed(1)+' '+(B-hi*.45).toFixed(1)+' '+(x+tx*.3).toFixed(1)+' '+(B-hi*.75).toFixed(1)+' '+(x+tx*.5).toFixed(1)+' '+(B-hi).toFixed(1)+' C'+(x+wi*.2).toFixed(1)+' '+(B-hi*.6).toFixed(1)+' '+(x+wi/2).toFixed(1)+' '+(B-hi*.4).toFixed(1)+' '+(x+wi/2).toFixed(1)+' '+B+' Z',
      d=(.22+Math.random()*.3).toFixed(2),dl=(-Math.random()).toFixed(2);
    h+='<g class="fl" style="animation-duration:'+d+'s;animation-delay:'+dl+'s"><path d="'+o+'" fill="url(#flO)"/><path d="'+c+'" fill="url(#flI)"/></g>';}
  s.innerHTML=h;P.appendChild(s);s._base=B;return s;}

/* Досье: в точном месте и размере верхней папки заметки собирается её копия: задник, листы, обложка закрывается,
   фото на скрепке, имя, штамп с номером дела; затем папка ложится на заметку и подменяется настоящей */
HOLD_OF.folder=3600;
var SKIP_CSS=/^(animation|transition|will-change|view-transition)/;
function cssCopy(src,dst,pseudo){var cs=getComputedStyle(src,pseudo||null),t=dst.style;
  for(var i=0;i<cs.length;i++){var n=cs[i];if(SKIP_CSS.test(n))continue;t.setProperty(n,cs.getPropertyValue(n));}}
function pseudoEl(src,which){var cs=getComputedStyle(src,which),c=cs.getPropertyValue('content');
  if(!c||c==='none'||c==='normal')return null;var e=document.createElement('span');cssCopy(src,e,which);
  e.textContent=c.replace(/^["']|["']$/g,'').replace(/\\"/g,'"');return e;}
function deepClone(src){var c=src.cloneNode(false);if(src.nodeType!==1)return c;cssCopy(src,c);c.removeAttribute('id');
  var b=pseudoEl(src,'::before');if(b)c.appendChild(b);
  for(var k=src.firstChild;k;k=k.nextSibling)c.appendChild(deepClone(k));
  var a=pseudoEl(src,'::after');if(a)c.appendChild(a);
  if(b)b.setAttribute('data-ps','b');if(a)a.setAttribute('data-ps','a');return c;}
function settleApp(){try{document.getAnimations().forEach(function(a){var t=a.effect&&a.effect.target;
  if(!t||!t.closest||!t.closest('#app'))return;var it=a.effect.getTiming().iterations;if(it===Infinity)return;try{a.finish();}catch(e){}});}catch(e){}}
WIPES.folder=function(W,fn){var H=innerHeight,Wd=innerWidth;
  var bg=dv(W,'inset:0;tex:grain;background:radial-gradient(ellipse at 50% 40%,#2C251C,#100D0A 72%);opacity:0');
  var inA=[[bg,[{opacity:0},{opacity:1}],320,'ease-in']],outA=[];
  var A=function(el,kf,dl,du,ez){return el.animate(kf,{duration:du*TSc,delay:dl*TSc,easing:ez||'ease',fill:'both'});};
  var go=function(){fn();setTimeout(function(){
    settleApp();var src=document.querySelector('#app .jcard-id');var r=src&&src.getBoundingClientRect();
    if(!r||r.width<60||getComputedStyle(src).display==='contents'){outA.push([bg,[{opacity:1},{opacity:0}],600,'ease-out']);return;}
    /* корпус: обёртка с точным прямоугольником, слегка приподнята над заметкой */
    var fk=Math.min(1.035,(H-36)/r.height),fdy=(r.top<10||r.bottom>H-10||fk<1.035)?(H/2-(r.top+r.height/2)):-14,lift='translateY('+fdy.toFixed(1)+'px) scale('+fk.toFixed(4)+')',wr=dv(W,'left:'+r.left+'px;top:'+r.top+'px;width:'+r.width+'px;height:'+r.height+'px;perspective:2200px;transform-origin:50% 50%;transform:'+lift);
    var rep=deepClone(src);
    /* настоящая папка прячется, пока копия не ляжет на её место */
    src.style.visibility='hidden';setTimeout(function(){src.style.visibility='';},Math.max(0,HOLDc-70)+900*TSc*.56);
    var ps=rep.querySelectorAll('[data-ps]');
    var tab=null,dash=null;for(var i=0;i<ps.length;i++){if(ps[i].parentNode!==rep)continue;if(ps[i].getAttribute('data-ps')==='b')tab=ps[i];else dash=ps[i];}
    var cs=rep.style;cs.position='absolute';cs.left='0';cs.top='0';cs.margin='0';cs.width=r.width+'px';cs.height=r.height+'px';cs.boxSizing='border-box';cs.transform='none';
    /* задник: та же папка без содержимого, к нему крепится ярлык «Архив Камарильи» */
    var back=document.createElement('div');back.style.cssText='position:absolute;left:0;top:0;width:'+r.width+'px;height:'+r.height+'px;box-sizing:border-box;'+
      'background:'+cs.background+';border:'+cs.border+';border-radius:'+cs.borderRadius+';box-shadow:0 26px 50px -10px rgba(0,0,0,.7);filter:brightness(.82)';
    wr.appendChild(back);if(tab){back.appendChild(tab);tab.style.filter='brightness(1.2)';}
    /* листы дела */
    var rot=[-2.6,1.9,-.8],sh=[];for(var j=0;j<3;j++){var s=dv(wr,'left:16px;top:14px;right:16px;bottom:14px;tex:paper;background:linear-gradient(180deg,#F5EFE0,#E8DFC9);box-shadow:0 6px 14px rgba(0,0,0,.3)');
      dv(s,'left:9%;top:7%;width:46%;height:12px;background:#2B2620');for(var k=0;k<14;k++){var yy=18+k*5;if(yy>90)break;dv(s,'left:9%;top:'+yy+'%;height:4px;width:'+rn(50,82).toFixed(0)+'%;background:rgba(43,38,32,'+rn(.25,.55).toFixed(2)+')');}
      sh.push(s);}
    /* обложка = сама копия папки */
    cs.transformOrigin='0 50%';cs.backfaceVisibility='visible';wr.appendChild(rep);
    var por=rep.querySelector('.portrait'),hh=rep.querySelector('h1'),cn=rep.querySelector('.case-no'),inner=[];
    for(var c=rep.firstChild;c;c=c.nextSibling)if(c.nodeType===1&&c!==tab)inner.push(c);
    inner.forEach(function(e){e.style.opacity='0';});
    /* сборка */
    A(back,[{transform:'translateY('+(H-r.top+40)+'px)'},{transform:'translateY(-6px)',offset:.82},{transform:'none'}],0,560,'cubic-bezier(.3,.7,.3,1)');
    sh.forEach(function(s,j){var d=-H*1.1-r.top;A(s,[{transform:'translateY('+d.toFixed(0)+'px) rotate('+(rot[j]*4)+'deg)',opacity:1},{transform:'translateY(6px) rotate('+rot[j]+'deg)',offset:.8,opacity:1},{transform:'rotate('+rot[j]+'deg)',opacity:1}],300+j*150,540,'cubic-bezier(.35,.6,.3,1)');});
    A(rep,[{transform:'rotateY(-178deg)',filter:'brightness(.7)',opacity:0},{opacity:1,offset:.08},{transform:'rotateY(4deg)',filter:'brightness(1)',opacity:1,offset:.86},{transform:'rotateY(0deg)',filter:'brightness(1)',opacity:1}],900,620,'cubic-bezier(.45,0,.25,1)');
    sh.forEach(function(s){A(s,[{opacity:1},{opacity:0}],1500,10,'linear');});
    if(dash)A(dash,[{opacity:0},{opacity:1}],1450,260,'linear');
    inner.forEach(function(e){if(e!==por&&e!==hh&&e!==cn&&e!==dash)A(e,[{opacity:0},{opacity:1}],1480,240,'linear');});
    if(por){var pt=por.style.transform&&por.style.transform!=='none'?por.style.transform:'';
      A(por,[{opacity:0,transform:'translateY(-46px) '+pt+' rotate(4deg)'},{opacity:1,transform:'translateY(4px) '+pt,offset:.75},{opacity:1,transform:'translateY(0) '+pt}],1480,380,'cubic-bezier(.3,.7,.3,1)');
      var clip=por.querySelector('[data-ps="b"]');if(clip)A(clip,[{opacity:0,transform:'translateY(-14px)'},{opacity:1,transform:'none'}],1780,180,'cubic-bezier(.3,.7,.3,1)');}
    if(hh)A(hh,[{opacity:1,clipPath:'inset(0 100% 0 0)'},{opacity:1,clipPath:'inset(0 0 0 0)'}],1820,420,'steps(14,end)');
    if(cn){var ct=cn.style.transform&&cn.style.transform!=='none'?cn.style.transform:'';
      A(cn,[{opacity:0,transform:ct+' scale(2.4)'},{opacity:1,transform:ct+' scale(.94)',offset:.7},{opacity:1,transform:ct+' scale(1)'}],2160,260,'cubic-bezier(.5,0,.6,1)');
      A(wr,[{transform:lift},{transform:lift+' translateY(3px)',offset:.4},{transform:lift}],2330,160,'ease-out');}
    /* папка ложится на заметку: опускается, фон уходит, копия растворяется в настоящей */
    outA.push([wr,[{transform:lift,opacity:1},{transform:'none',opacity:1,offset:.55},{transform:'none',opacity:1,offset:.78},{transform:'none',opacity:0}],900,'cubic-bezier(.5,0,.3,1)'],
      [back,[{boxShadow:'0 26px 50px -10px rgba(0,0,0,.7)'},{boxShadow:'0 6px 10px -6px rgba(0,0,0,.4)',offset:.55},{boxShadow:'0 6px 10px -6px rgba(0,0,0,.4)'}],900,'ease'],
      [bg,[{opacity:1},{opacity:1,offset:.2},{opacity:0,offset:.6},{opacity:0}],900,'ease-out']);
  },70);};
  return seq(inA,go,outA);};
/* ── v2.39: «Журнал дела» — шторка личностей в оформлении «Журнал». Кожаный переплёт с золотым тиснением и знаком
   раздела, ремень с сургучной печатью; печать трескается, обложка и два листа переворачиваются, под ними точная копия
   книги заметки, на которой проявляются портрет, имя чернилами и штамп дела; копия растворяется в настоящей книге ── */
HOLD_OF.journal=3800;
function gxPerson(hid){try{for(var i=0;i<PEOPLE.length;i++)if(PEOPLE[i].id===hid)return PEOPLE[i];}catch(e){}return null;}
function gxTf(el){var t=getComputedStyle(el).transform;return t&&t!=='none'?t:'';}
WIPES.journal=function(W,fn){var H=innerHeight,Wd=innerWidth,ph=Wd<700,P=gxPerson(W.dataset.hid);
  var bg=dv(W,'inset:0;tex:grain;background:radial-gradient(ellipse at 46% 40%,#2B2018,#120E0B 62%,#0A0807);opacity:0');
  var halo=dv(bg,'left:-20%;top:-20%;width:90%;height:90%;background:radial-gradient(closest-side,rgba(255,190,110,.10),rgba(255,170,90,.04) 55%,transparent);border-radius:50%');
  micro(halo,[{transform:'translate(0,0) scale(1)'},{transform:'translate(2%,1.5%) scale(1.04)'}],5200,0,{dir:'alternate'});
  var motes=[];for(var i=0;i<(ph?9:18);i++){var z=i%5?rn(1,2.2):rn(4,7),m=dv(bg,'left:'+rn(4,96).toFixed(1)+'%;top:'+rn(6,94).toFixed(1)+'%;width:'+z.toFixed(1)+'px;height:'+z.toFixed(1)+'px;border-radius:50%;background:rgba(255,'+(196+(i%3)*14)+',150,'+(z>3?.22:rn(.35,.65)).toFixed(2)+')'+(z>3?';filter:blur(2px)':''));motes.push(m);}
  motes.forEach(function(m,k){micro(m,[{transform:'translate(0,0)'},{transform:'translate('+rn(-16,16).toFixed(0)+'px,'+rn(-26,-8).toFixed(0)+'px)'}],rn(3600,6800),k*40,{dir:'alternate'});});
  var inA=[[bg,[{opacity:0},{opacity:1}],320,'ease-in']],outA=[];
  var A=function(el,kf,dl,du,ez){return el.animate(kf,{duration:du*TSc,delay:dl*TSc,easing:EZ[ez]||ez||EZ.ease,fill:'both'});};
  function build(book){settleApp();
    var r=book.getBoundingClientRect(),desk=book.closest('.gx-desk'),top=Math.max(r.top,0),mg=ph?22:42;
    /* книга целиком в кадре: закрытый журнал стоит по центру экрана, раскрывается там и лишь потом ложится на своё место (урок папки дела v2.33) */
    var hv=Math.max(160,Math.min(r.bottom-top,H-2*mg)),kS=Math.min(1,(Wd-2*mg)/r.width,(H-2*mg)/hv);
    var dx=(Wd-r.width*kS)/2-r.left,dy=(H-hv*kS)/2-top,STG='translate('+dx.toFixed(1)+'px,'+dy.toFixed(1)+'px) scale('+kS.toFixed(4)+')';
    var wr=dv(W,'left:'+r.left.toFixed(1)+'px;top:'+top.toFixed(1)+'px;width:'+r.width.toFixed(1)+'px;height:'+hv.toFixed(1)+'px;perspective:'+(ph?1500:2800)+'px;transform-origin:0 0;transform:'+STG);
    /* точная копия книги: та же разметка в обёртке с тем же data-pg, чтобы вкладки показывали ту же страницу */
    var clip=dv(wr,'inset:0;overflow:hidden;border-radius:5px'),dk=document.createElement('div');
    dk.className='gx-desk';dk.setAttribute('data-pg',desk?(desk.getAttribute('data-pg')||'notes'):'notes');
    dk.style.cssText='display:block;margin:0;position:absolute;left:0;top:'+(r.top-top).toFixed(1)+'px;width:'+r.width.toFixed(1)+'px';
    var cp=book.cloneNode(true);cp.style.margin='0';[].forEach.call(cp.querySelectorAll('[id]'),function(e){e.removeAttribute('id');});
    dk.appendChild(cp);clip.appendChild(dk);
    var L=cp.querySelector('.gx-left'),R=cp.querySelector('.gx-right'),por=L&&L.querySelector('.portrait'),h1=L&&L.querySelector('h1'),cn=L&&L.querySelector('.case-no');
    var lift=[];if(L)[].forEach.call(L.querySelectorAll('.jcard > *, .jcard-top > *'),function(e){if(e!==por&&e!==h1&&e!==cn&&!e.contains(por)&&!e.contains(h1)&&(e.getBoundingClientRect().top-top-dy)/kS<hv)lift.push(e);});
    var rs=[];if(R)[].forEach.call(R.children,function(e){var b=e.getBoundingClientRect();if(b.height>0&&(b.top-top-dy)/kS<hv)rs.push(e);});
    /* листы под обложкой: пергамент с линовкой и красным полем */
    var lv=[];for(var j=0;j<2;j++){var lf=dv(wr,'inset:'+(4+j*3)+'px '+(6-j*2)+'px '+(4+j*3)+'px 6px;transform-origin:0 50%;transform-style:preserve-3d');
      var lfa=dv(lf,'inset:0;backface-visibility:hidden;tex:parch;background:linear-gradient(90deg,rgba(60,36,14,.22),transparent 7%),repeating-linear-gradient(180deg,transparent 0 27px,rgba(70,46,22,.16) 27px 28px),linear-gradient(180deg,#EADCB8,#E2D1A9);border-radius:2px 6px 6px 2px;box-shadow:0 1px 0 rgba(0,0,0,.2),inset -18px 0 30px -20px rgba(60,36,14,.45)');
      dv(lfa,'left:'+(ph?34:62)+'px;top:0;bottom:0;width:1px;background:rgba(158,31,36,.35)');
      dv(lf,'inset:0;backface-visibility:hidden;transform:rotateY(180deg);tex:parch;background:linear-gradient(270deg,rgba(60,36,14,.25),transparent 8%),#DCCBA2;border-radius:6px 2px 2px 6px');
      lv.push(lf);}
    /* обложка: кожа, двойная золотая рамка, звёзды по углам, бинты на корешке */
    var cv=dv(wr,'inset:-3px -5px -3px -2px;transform-origin:0 50%;transform-style:preserve-3d');
    var fr=dv(cv,'inset:0;backface-visibility:hidden;border-radius:4px 9px 9px 4px;tex:leather;background:radial-gradient(130% 95% at 34% 28%,#6A2A22,#3E1713 46%,#1F0B09 100%);box-shadow:inset 0 0 0 1px rgba(0,0,0,.7),inset 0 0 70px rgba(0,0,0,.6),0 34px 70px -14px rgba(0,0,0,.9)');
    var sp=dv(fr,'left:0;top:0;bottom:0;width:'+(ph?16:28)+'px;border-radius:4px 0 0 4px;background:linear-gradient(90deg,#160806,#3A1511 55%,#240C0A);box-shadow:inset -1px 0 0 rgba(214,180,100,.35)');
    [18,50,82].forEach(function(y){dv(sp,'left:0;right:0;top:'+y+'%;height:'+(ph?8:12)+'px;margin-top:-6px;background:linear-gradient(180deg,#2A0E0B,#5A221C 45%,#1A0706);box-shadow:0 1px 0 rgba(214,180,100,.25),0 -1px 0 rgba(0,0,0,.6)');});
    var pad=ph?18:30,f1=dv(fr,'left:'+(pad+(ph?14:26))+'px;right:'+pad+'px;top:'+pad+'px;bottom:'+pad+'px;border:1.5px solid rgba(217,183,106,.75);border-radius:2px;box-shadow:0 0 0 1px rgba(0,0,0,.35),inset 0 0 0 1px rgba(0,0,0,.35)');
    var f2=dv(fr,'left:'+(pad+(ph?20:34))+'px;right:'+(pad+(ph?6:8))+'px;top:'+(pad+(ph?6:8))+'px;bottom:'+(pad+(ph?6:8))+'px;border:1px solid rgba(217,183,106,.45)');
    var stars=[];[[0,0],[1,0],[0,1],[1,1]].forEach(function(q){var s=dv(f1,(q[0]?'right':'left')+':-9px;'+(q[1]?'bottom':'top')+':-9px;width:18px;height:18px;background:linear-gradient(135deg,#F4DC94,#C8A75E 50%,#8A6526);-webkit-mask:var(--gx-star) center/contain no-repeat;mask:var(--gx-star) center/contain no-repeat');stars.push(s);});
    /* знак раздела гравюрой, имя и номер дела золотым тиснением */
    var ez=Math.round(Math.min(ph?120:180,r.width*.3,hv*.3)),cxp=ph?50:46;
    var em=dv(fr,'left:'+cxp+'%;top:'+(ph?30:36)+'%;width:'+ez+'px;height:'+ez+'px;margin:'+(-ez/2)+'px 0 0 '+(-ez/2)+'px');
    var gname=(GART['gx-cameo']?'gx-cameo':(GART.book?'book':null));
    if(gname)em.innerHTML='<span class="gx-ic draw gxj-emb" style="display:block;width:100%;height:100%">'+engrave(gname,'#D9B76A','#1A0F0B')+'</span>';
    var nmTxt=P?P.name:(cp.querySelector('h1')||{}).textContent||'';
    var nm=dv(fr,'left:12%;right:12%;top:calc('+(ph?30:36)+'% + '+(ez/2+(ph?16:26))+'px);text-align:center;font:400 '+(ph?22:Math.round(Math.min(40,r.width*.034)))+'px/1.1 var(--gx-disp);letter-spacing:.14em;color:#D9B76A;text-shadow:0 1px 0 rgba(0,0,0,.85),0 -1px 0 rgba(255,232,170,.28)');
    nm.textContent=nmTxt;nm.style.left=(cxp-38)+'%';nm.style.right=(100-cxp-38)+'%';
    var cnTxt=cn?cn.textContent.trim():'';
    var sub=dv(fr,'left:'+(cxp-38)+'%;right:'+(100-cxp-38)+'%;top:calc('+(ph?30:36)+'% + '+(ez/2+(ph?48:76))+'px);text-align:center;font:400 '+(ph?10:12)+'px/1.5 var(--gx-disp);letter-spacing:'+(ph?'.22em':'.32em')+';color:rgba(217,183,106,.7);text-transform:uppercase');
    sub.textContent=ph?(cnTxt||'Архив Камарильи'):(cnTxt?'Архив Камарильи · '+cnTxt:'Архив Камарильи');
    var sheen=dv(fr,'inset:0;border-radius:inherit;background:linear-gradient(105deg,transparent 38%,rgba(255,226,170,.13) 47%,rgba(255,240,210,.18) 50%,rgba(255,226,170,.13) 53%,transparent 62%) 0 0/300% 100% no-repeat;background-position:120% 0');
    /* ремень с сургучной печатью у переднего обреза */
    var stX=ph?'right:7%':'right:9%',st=dv(fr,stX+';top:-3%;bottom:-3%;width:'+(ph?30:44)+'px;tex:leather;background:linear-gradient(90deg,#1A0907,#3A1612 30%,#2A0F0C 70%,#120605);box-shadow:-4px 0 10px rgba(0,0,0,.55),4px 0 8px rgba(0,0,0,.4)');
    dv(st,'left:4px;right:4px;top:0;bottom:0;border-left:1px dashed rgba(217,183,106,.45);border-right:1px dashed rgba(217,183,106,.45)');
    var sz=ph?54:74,seal=dv(fr,stX.replace(/(\d+)%/,function(_,n){return 'calc('+n+'% + '+((ph?30:44)/2-sz/2)+'px)';})+';top:50%;width:'+sz+'px;height:'+sz+'px;margin-top:'+(-sz/2)+'px');
    var JAG='polygon(50% 0,63% 4%,74% 2%,82% 11%,95% 16%,96% 30%,100% 42%,95% 55%,99% 68%,90% 78%,84% 92%,70% 95%,58% 100%,46% 96%,33% 99%,24% 90%,10% 85%,7% 72%,0 60%,4% 47%,1% 34%,9% 22%,15% 9%,29% 7%,38% 1%)';
    var halves=[0,1].map(function(k){var h=dv(seal,'inset:0;clip-path:inset(0 '+(k?0:50)+'% 0 '+(k?50:0)+'%)');
      dv(h,'inset:0;clip-path:'+JAG+';background:radial-gradient(circle at 50% 50%,transparent 33%,rgba(0,0,0,.28) 34%,transparent 38%),radial-gradient(circle at 36% 30%,#D24A44,#9A1A1E 52%,#5E0A0D);box-shadow:inset 0 -3px 6px rgba(0,0,0,.35)');
      dv(h,'left:30%;top:30%;width:40%;height:40%;background:linear-gradient(135deg,#7A0E12,#4A0608);-webkit-mask:var(--gx-star) center/contain no-repeat;mask:var(--gx-star) center/contain no-repeat;opacity:.85');
      return h;});
    var crack=dv(seal,'left:47%;top:-4%;width:8%;height:108%;background:#2A0405;clip-path:polygon(40% 0,70% 14%,30% 30%,75% 46%,25% 62%,70% 78%,35% 100%,55% 100%,90% 78%,45% 62%,95% 46%,50% 30%,90% 14%,60% 0);opacity:0');
    /* тёплый свет свечи на переплёте; уходит до того, как ляжет копия */
    var glow=dv(wr,'inset:-8%;pointer-events:none;background:radial-gradient(42% 38% at 34% 30%,rgba(255,196,120,.18),transparent 72%)');
    micro(glow,[{transform:'translate(0,0)'},{transform:'translate(1.5%,1%)'}],4200,0,{dir:'alternate'});
    if(em.firstChild)micro(em.firstChild,[{transform:'scale(1)'},{transform:'scale(1.018)'}],2600,1300*TSc,{dir:'alternate'});
    /* сборка: переплёт ложится, знак прорисовывается, проявляются имя и номер, по золоту проходит блик */
    A(cv,[{transform:'translateY(-18px) scale(1.035)',opacity:0},{transform:'translateY(3px) scale(1)',opacity:1,offset:.75},{transform:'none',opacity:1}],0,300,'cubic-bezier(.3,.7,.3,1)');
    lv.forEach(function(l){A(l,[{opacity:0},{opacity:1}],60,200,'linear');});
    A(f1,[{opacity:0,transform:'scale(.985)'},{opacity:1,transform:'none'}],120,380,'ease-out');A(f2,[{opacity:0},{opacity:1}],220,380,'ease-out');
    stars.forEach(function(s,k){A(s,[{opacity:0,transform:'scale(.2) rotate(-90deg)'},{opacity:1,transform:'none'}],260+k*70,320,'cubic-bezier(.3,.7,.3,1)');});
    A(nm,[{opacity:1,clipPath:'inset(0 100% 0 0)'},{opacity:1,clipPath:'inset(0 0 0 0)'}],520,420,'cubic-bezier(.5,0,.5,1)');
    A(sub,[{opacity:0,letterSpacing:'.5em'},{opacity:1,letterSpacing:ph?'.22em':'.32em'}],760,360,'ease-out');
    A(sheen,[{backgroundPosition:'120% 0'},{backgroundPosition:'-20% 0'}],700,700,'cubic-bezier(.45,0,.3,1)');
    A(glow,[{opacity:0},{opacity:1,offset:.3},{opacity:1,offset:.7},{opacity:0}],0,1400,'ease');
    /* печать трескается, половинки и ремень соскальзывают */
    A(crack,[{opacity:0,transform:'scaleY(.2)'},{opacity:1,transform:'scaleY(1)'}],820,140,'ease-out');
    A(halves[0],[{transform:'none',opacity:1},{transform:'translate(-4px,2px) rotate(-6deg)',opacity:1,offset:.25},{transform:'translate(-16px,'+(H*.5).toFixed(0)+'px) rotate(-38deg)',opacity:0}],960,520,'cubic-bezier(.5,0,.75,.4)');
    A(halves[1],[{transform:'none',opacity:1},{transform:'translate(5px,1px) rotate(7deg)',opacity:1,offset:.25},{transform:'translate(20px,'+(H*.55).toFixed(0)+'px) rotate(44deg)',opacity:0}],980,540,'cubic-bezier(.5,0,.75,.4)');
    A(crack,[{opacity:1},{opacity:0}],1000,80,'linear');
    A(st,[{transform:'none',opacity:1},{transform:'translateX(14px) rotate(1.5deg)',opacity:1,offset:.4},{transform:'translateX('+(ph?60:110)+'px) rotate(5deg)',opacity:0}],1000,420,'cubic-bezier(.4,0,.6,1)');
    /* обложка и два листа переворачиваются на петле у корешка */
    var turn=function(el,dl,du){A(el,[{transform:'rotateY(0deg)',opacity:1},{transform:'rotateY(-14deg)',opacity:1,offset:.16},{transform:'rotateY(-118deg)',opacity:1,offset:.66},{transform:'rotateY(-172deg)',opacity:0}],dl,du,'cubic-bezier(.45,0,.3,1)');};
    turn(cv,1160,700);A(fr,[{filter:'brightness(1)'},{filter:'brightness(1.12)',offset:.2},{filter:'brightness(.45)'}],1160,520,'ease-in');
    turn(lv[1],1420,560);turn(lv[0],1560,560);
    /* страница дела: портрет падает под скрепку, имя пишется чернилами, штамп ставится с отдачей */
    lift.forEach(function(e,k){A(e,[{opacity:0,transform:'translateY(6px)'},{opacity:1,transform:'none'}],1720+k*50,320,'ease-out');});
    if(por){var pt=gxTf(por);A(por,[{opacity:0,transform:'translateY(-44px) rotate(5deg) '+pt},{opacity:1,transform:'translateY(4px) '+pt,offset:.72},{opacity:1,transform:pt||'none'}],1760,380,'cubic-bezier(.3,.7,.3,1)');}
    if(h1)A(h1,[{opacity:1,clipPath:'inset(-10% 100% -10% 0)'},{opacity:1,clipPath:'inset(-10% 0 -10% 0)'}],1900,460,'cubic-bezier(.55,0,.45,1)');
    if(cn){var ct=gxTf(cn);A(cn,[{opacity:0,transform:'scale(2.3) '+ct},{opacity:1,transform:'scale(.93) '+ct,offset:.7},{opacity:1,transform:ct||'none'}],2200,240,'cubic-bezier(.5,0,.6,1)');
      A(clip,[{transform:'none'},{transform:'translateY(2px)',offset:.4},{transform:'none'}],2340,160,'ease-out');}
    rs.forEach(function(e,q){A(e,[{opacity:0,transform:'translateY(8px)'},{opacity:1,transform:'none'}],1700+q*70,360,'ease-out');});
    /* раскрытая книга опускается со сцены на своё место на странице */
    A(wr,[{transform:STG},{transform:'none'}],2400,460,'cubic-bezier(.55,0,.25,1)');
    /* фон уходит, копия растворяется в настоящей книге без шва */
    outA.push([bg,[{opacity:1},{opacity:0}],700,'ease-out'],[wr,[{opacity:1},{opacity:1,offset:.55},{opacity:0}],760,'ease']);
  }
  var go=function(){fn();var n=0;(function wait(){var book=document.querySelector('#app .gx-book');
    if(!book&&n++<16){setTimeout(wait,40);return;}
    if(!book){outA.push([bg,[{opacity:1},{opacity:0}],600,'ease-out']);return;}
    try{build(book);}catch(e){outA.push([bg,[{opacity:1},{opacity:0}],600,'ease-out']);}})();};
  return seq(inA,go,outA);};

/* ── v2.32: глубина цвета. Гравюры с тональным переходом чернил, объёмом, перекрёстной штриховкой и бликом;
   у сцен цветной свет, плывущая дымка и виньетка; у фактур цветные разводы; частицы с глубиной и сменой цвета ── */
function C3(c){var m;c=String(c||'');
  if((m=/^#([0-9a-f]{6})$/i.exec(c))){var n=parseInt(m[1],16);return [n>>16,(n>>8)&255,n&255,1];}
  if((m=/^rgba?\(([^)]+)\)/i.exec(c))){var p=m[1].split(/[\s,\/]+/).filter(Boolean).map(parseFloat);if(p.length>=3)return [p[0],p[1],p[2],p[3]==null||isNaN(p[3])?1:p[3]];}
  return null;}
function HSL_(c){var r=c[0]/255,g=c[1]/255,b=c[2]/255,mx=Math.max(r,g,b),mn=Math.min(r,g,b),l=(mx+mn)/2,h=0,s=0,d=mx-mn;
  if(d){s=l>.5?d/(2-mx-mn):d/(mx+mn);h=mx===r?((g-b)/d+(g<b?6:0)):mx===g?((b-r)/d+2):((r-g)/d+4);h*=60;}return [h,s,l];}
function RGB_(h,s,l){h=((h%360)+360)%360/360;function f(p,q,t){t=(t+1)%1;return t<1/6?p+(q-p)*6*t:t<.5?q:t<2/3?p+(q-p)*(2/3-t)*6:p;}
  var q=l<.5?l*(1+s):l+s-l*s,p=2*l-q;return [f(p,q,h+1/3),f(p,q,h),f(p,q,h-1/3)].map(function(v){return Math.round(Math.max(0,Math.min(1,v))*255);});}
/* сдвиг тона: dh — оттенок в градусах, ds и dl — насыщенность и светлота */
function tone(c,dh,ds,dl){var q=HSL_(c);return RGB_(q[0]+dh,Math.max(0,Math.min(1,q[1]+ds)),Math.max(0,Math.min(1,q[2]+dl)));}
/* свет уходит к жёлтому, тень — к фиолетовому, по короткой дуге цветового круга */
function lean(c,to,by,ds,dl){var q=HSL_(c),d=((to-q[0]+540)%360)-180,k=Math.max(-by,Math.min(by,d));return RGB_(q[0]+k,Math.max(0,Math.min(1,q[1]+ds)),Math.max(0,Math.min(1,q[2]+dl)));}
function rgbS(a){return 'rgb('+a[0]+','+a[1]+','+a[2]+')';}
var GX_LITE=false;
/* плавность: стандартные кривые шторок заменены более мягкими */
var EZ={'ease-in':'cubic-bezier(.4,0,.6,1)','ease-out':'cubic-bezier(.22,.8,.3,1)','ease':'cubic-bezier(.3,.1,.25,1)','ease-in-out':'cubic-bezier(.6,0,.3,1)'};
/* микродвижение: бесконечная мелкая анимация, запускается после задержки, чтобы лечь поверх основной */
function micro(el,kf,dur,delay,o){o=o||{};if(RM||!el)return;setTimeout(function(){try{if(el.isConnected)el.animate(kf,{duration:dur,iterations:Infinity,direction:o.dir||'normal',easing:o.ez||'ease-in-out'});}catch(e){}},Math.max(0,delay||0));}
engrave=function(name,ink,fill,lite){var a=GART[name];if(!a)return '';lite=lite||GX_LITE;
  var id='gx'+(++gUID),sw=a.w||1.7,hs=a.hs||2.6,vb=a.vb||'0 0 100 100',par=a.par||'xMidYMid meet';ink=a.ink||ink;fill=a.fill||fill;
  var V=vb.split(/\s+/).map(Number),x0=V[0],y0=V[1],vw=V[2],vh=V[3],x1=x0+vw,y1=y0+vh;
  var c=C3(ink),al=c?c[3]:1,dk=c?(c[0]*.3+c[1]*.59+c[2]*.11)<90:false;
  var mid=c?rgbS(c):ink,hi=c?rgbS(lean(c,55,14,.06,dk?.12:.2)):ink,lo=c?rgbS(lean(c,270,26,.08,dk?-.03:-.2)):ink;
  var U=' gradientUnits="userSpaceOnUse" x1="'+x0+'" y1="'+y0+'" x2="'+x1+'" y2="'+y1+'"',so=function(k){return ' stop-opacity="'+(al*k).toFixed(2)+'"';};
  var fx=!lite&&!a.vb&&!dk;
  var h='<svg viewBox="'+vb+'" preserveAspectRatio="'+par+'" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><defs>'+
   '<linearGradient id="'+id+'i"'+U+'><stop offset="0" stop-color="'+hi+'"'+so(1)+'/><stop offset=".48" stop-color="'+mid+'"'+so(1)+'/><stop offset="1" stop-color="'+lo+'"'+so(1)+'/></linearGradient>'+
   '<radialGradient id="'+id+'v" gradientUnits="userSpaceOnUse" cx="'+(x0+vw*.36)+'" cy="'+(y0+vh*.28)+'" r="'+(Math.max(vw,vh)*.72)+'"><stop offset="0" stop-color="'+hi+'"'+so(dk?.1:.16)+'/><stop offset=".55" stop-color="'+mid+'"'+so(.06)+'/><stop offset="1" stop-color="'+lo+'" stop-opacity="0"/></radialGradient>'+
   '<linearGradient id="'+id+'m"'+U+'><stop offset="0" stop-color="#fff" stop-opacity=".42"/><stop offset="1" stop-color="#fff"/></linearGradient>'+
   '<linearGradient id="'+id+'n"'+U+'><stop offset=".4" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#fff" stop-opacity=".85"/></linearGradient>'+
   '<mask id="'+id+'a" maskUnits="userSpaceOnUse" x="'+x0+'" y="'+y0+'" width="'+vw+'" height="'+vh+'"><rect x="'+x0+'" y="'+y0+'" width="'+vw+'" height="'+vh+'" fill="url(#'+id+'m)"/></mask>'+
   '<mask id="'+id+'b" maskUnits="userSpaceOnUse" x="'+x0+'" y="'+y0+'" width="'+vw+'" height="'+vh+'"><rect x="'+x0+'" y="'+y0+'" width="'+vw+'" height="'+vh+'" fill="url(#'+id+'n)"/></mask>'+
   '<pattern id="'+id+'h" width="'+hs+'" height="'+hs+'" patternUnits="userSpaceOnUse" patternTransform="rotate(-38)"><line x1="0" y1="0" x2="0" y2="'+hs+'" stroke="'+mid+'" stroke-opacity="'+al+'" stroke-width="'+(hs*.29).toFixed(2)+'"/></pattern>'+
   '<pattern id="'+id+'k" width="'+(hs*1.2).toFixed(2)+'" height="'+(hs*1.2).toFixed(2)+'" patternUnits="userSpaceOnUse" patternTransform="rotate(52)"><line x1="0" y1="0" x2="0" y2="'+(hs*1.2).toFixed(2)+'" stroke="'+lo+'" stroke-opacity="'+al+'" stroke-width="'+(hs*.2).toFixed(2)+'"/></pattern>'+
   '<clipPath id="'+id+'c"><path d="'+a.b+'"'+(a.r?' clip-rule="evenodd"':'')+'/></clipPath>'+
   (fx?'<filter id="'+id+'g" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="'+(vw*.022).toFixed(2)+'"/></filter>'+
       '<linearGradient id="'+id+'s" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="'+hi+'" stop-opacity=".5"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>':'')+
   '</defs>'+
   '<path class="gl-base" d="'+a.b+'" fill="'+fill+'"'+(a.r?' fill-rule="evenodd"':'')+'/>'+
   '<path class="gl-base" d="'+a.b+'" fill="url(#'+id+'v)"'+(a.r?' fill-rule="evenodd"':'')+'/>'+
   '<g class="gl-sh" clip-path="url(#'+id+'c)"><g mask="url(#'+id+'a)"><path d="'+a.s+'" fill="url(#'+id+'h)"'+(a.sr?' fill-rule="evenodd"':'')+'/></g>'+
     '<g mask="url(#'+id+'b)"><path d="'+a.s+'" fill="url(#'+id+'k)"'+(a.sr?' fill-rule="evenodd"':'')+'/></g>'+
     (fx?'<path d="'+a.b+'" fill="none" stroke="'+hi+'" stroke-width="'+(sw*2.8).toFixed(2)+'" stroke-opacity=".22" filter="url(#'+id+'g)"/>':'')+'</g>'+
   '<path class="gl-ln" pathLength="1" d="'+a.b+'" fill="none" stroke="url(#'+id+'i)" stroke-width="'+sw+'" stroke-linejoin="round"/>';
  (a.l||[]).forEach(function(L,i){var o=typeof L==='string'?{d:L}:L,dl='calc((var(--gd,0ms) + '+(.18+Math.min(i,24)*.04).toFixed(2)+'s) * var(--ts,1))',st=o.c||'url(#'+id+'i)';
    h+=o.dash?'<path class="gl-sh" d="'+o.d+'" fill="none" stroke="'+st+'" stroke-width="'+(o.w||1.15)+'" stroke-dasharray="'+o.dash+'"/>':
      '<path class="gl-ln" pathLength="1" style="animation-delay:'+dl+'" d="'+o.d+'" fill="none" stroke="'+st+'" stroke-opacity="'+(o.o||1)+'" stroke-width="'+(o.w||1.15)+'" stroke-linecap="round" stroke-linejoin="round"/>';});
  if(a.d)h+='<path class="gl-dt" d="'+a.d+'" fill="url(#'+id+'i)"/>';
  if(a.e)h+='<path class="gl-dt" d="'+a.e+'" fill="'+fill+'"/>';
  if(!dk&&!a.vb)h+='<path class="gl-sh gl-rim" d="'+a.b+'" fill="none" stroke="'+hi+'" stroke-opacity="'+(al*.55).toFixed(2)+'" stroke-width="'+(sw*.3).toFixed(2)+'" stroke-linejoin="round" transform="translate(-.4 -.4)"/>';
  if(a.p)h+='<path class="gl-petal" d="'+a.p+'" fill="'+fill+'" stroke="url(#'+id+'i)" stroke-width="1"/>';
  if(fx)h+='<g clip-path="url(#'+id+'c)"><rect class="gl-sheen" x="'+(x0-vw*.2)+'" y="'+y0+'" width="'+(vw*.4)+'" height="'+vh+'" fill="url(#'+id+'s)"/></g>';
  return h+'</svg>';};

/* цветной шум в два тона: красный канал шума выбирает цвет между A и B, зелёный — прозрачность пятен */
function NZ2(o){var A=o.a,B=o.b,q=o.q||3,row=function(i){var d=(B[i]-A[i])/255;return (d*q).toFixed(3)+' 0 0 0 '+(A[i]/255+d*(.5-.5*q)).toFixed(3);};
  var s='<svg xmlns="http://www.w3.org/2000/svg" width="'+o.s+'" height="'+o.s+'"><filter id="n" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency="'+o.f+'" numOctaves="'+(o.o||3)+'" seed="'+(o.seed||21)+'" stitchTiles="stitch"/>'+
  '<feColorMatrix values="'+row(0)+' '+row(1)+' '+row(2)+' 0 '+o.k+' 0 0 '+o.c+'"/></filter><rect width="100%" height="100%" filter="url(#n)"/></svg>';
  return 'url("data:image/svg+xml,'+encodeURIComponent(s)+'") 0 0/'+o.s+'px '+o.s+'px';}
var TXH={paper:[[170,95,60],[95,115,85]],card:[[170,95,60],[95,115,85]],parch:[[176,88,50],[110,112,70]],velvet:[[200,40,96],[96,34,160]],weave:[[206,164,84],[124,40,66]],
  metal:[[120,152,196],[214,172,104]],canvas:[[56,112,124],[176,112,60]],leather:[[156,62,30],[76,32,66]],slate:[[58,134,122],[72,72,136]],wax:[[226,124,60],[164,40,44]],
  wood:[[196,112,50],[96,40,26]],stone:[[78,112,92],[136,82,60]],frost:[[140,204,244],[196,164,236]]};
Object.keys(TXH).forEach(function(n,i){var f=TEX[n],P=TXH[n];if(!f)return;TEX[n]=function(){var t=f();
  t.bg=TXC['hu'+n]||(TXC['hu'+n]=NZ2({a:P[0],b:P[1],f:.003,o:2,q:2,k:(/paper|card|parch/.test(n)?.55:.8),c:(/paper|card|parch/.test(n)?-.25:-.34),s:800,seed:30+i}));t.bg+=','+f().bg;return t;};});

/* сцены: цветной свет [цвет, сила, x%, y%, радиус%], дымка в два тона, виньетка */
var GRADE={club:[['255,42,120',.2,10,90,62],['120,60,255',.2,90,8,58],['0,200,220',.09,55,104,46]],
  street:[['240,150,50',.16,6,96,58],['60,120,210',.2,92,6,62],['200,60,140',.08,96,92,40]],
  alley:[['236,170,70',.12,50,0,50],['40,130,116',.16,2,60,52],['150,20,34',.18,70,104,56]],
  vitrine:[['240,190,110',.1,50,0,52],['96,30,120',.2,4,96,58],['190,30,50',.14,98,70,50]],
  scales:[['60,170,150',.14,8,10,56],['56,64,150',.2,94,92,62],['200,160,90',.07,90,6,40]],
  gallery:[['40,90,170',.2,6,12,60],['204,150,60',.13,60,0,46],['40,150,126',.14,94,96,56]],
  grimoire:[['240,160,70',.13,4,100,56],['126,20,34',.2,96,90,56],['96,56,150',.16,84,4,54]],
  drawer:[['226,164,84',.13,50,0,56],['126,42,22',.18,2,98,56],['70,90,60',.12,98,90,50]],
  riot:[['246,120,40',.2,50,104,62],['170,20,36',.18,4,50,52],['60,72,120',.2,92,4,58]],
  candles:[['250,170,70',.12,6,100,54],['160,40,30',.14,96,96,50],['30,90,100',.16,60,0,60]],
  glowsnow:[['150,200,240',.16,50,0,60],['250,130,50',.14,50,104,52],['130,90,200',.14,2,50,50]],
  
  dossier:[['190,110,84',.1,4,6,58],['84,108,132',.11,96,96,60],['200,160,80',.08,92,4,40]],
  chronicle:[['214,150,60',.1,2,2,54],['126,56,40',.1,98,98,58],['92,112,84',.08,96,6,46]],
  ashfall:[['210,120,110',.11,40,0,56],['90,104,130',.12,96,90,58],['230,130,50',.09,4,100,44]],
  };
var HAZE={club:[[255,60,140],[110,70,255]],street:[[70,130,220],[240,150,60]],alley:[[40,140,120],[170,30,40]],vitrine:[[200,40,70],[220,170,90]],scales:[[70,180,160],[80,80,170]],
  gallery:[[50,110,190],[210,160,70]],grimoire:[[150,40,50],[230,150,70]],drawer:[[220,150,80],[120,50,30]],riot:[[250,110,40],[80,90,140]],candles:[[250,160,70],[40,110,120]],
  glowsnow:[[150,200,240],[250,140,70]],dossier:[[180,100,80],[90,110,130]],chronicle:[[200,140,60],[130,70,50]],ashfall:[[200,120,110],[100,110,130]]};
var DUSTY={vitrine:1,gallery:1,grimoire:1,scales:1,drawer:1,crest:1,club:1,candles:1};
function gradeBg(L){return L.map(function(g){return 'radial-gradient(circle at '+g[2]+'% '+g[3]+'%,rgba('+g[0]+','+g[1]+') 0,rgba('+g[0]+','+(g[1]*.45).toFixed(3)+') '+(g[4]*.42).toFixed(0)+'vmax,rgba('+g[0]+',0) '+g[4]+'vmax)';}).join(',');}
var artScene1=artScene;artScene=function(nw){GX_LITE=true;try{artScene1(nw);}finally{GX_LITE=false;}
  try{var sc=nw.querySelector('.sc');if(!sc)return;var nm=(sc.className.match(/sc-([\w-]+)/)||[])[1]||'',light=ROOT.getAttribute('data-mode')==='light';
    /* гравюры фона перерисовываются настоящим цветом темы, чтобы у чернил был тональный переход */
    var fg=getComputedStyle(ROOT).getPropertyValue('--rfg').trim();
    [].slice.call(sc.querySelectorAll('.sc-sil.gx')).forEach(function(el){var m=el.className.match(/sil-([\w-]+)/),n=m&&m[1];if(!n||!GART[n])return;if(GART[n].vb)el.classList.add('gx-wide');if(!C3(fg))return;el.innerHTML=engrave(n,fg,'rgba(0,0,0,.22)',true);});
    var G=GRADE[nm],Hz=HAZE[nm];
    if(!G&&nm.indexOf('crest-')===0){var cc=C3(CREST[nm.slice(6)]||'#8E3BC4'),c2=tone(cc,-40,0,-.04);
      G=[[cc.slice(0,3).join(','),.2,8,14,60],[c2.join(','),.13,94,92,58],['201,164,92',.08,56,0,44]];Hz=[cc.slice(0,3),c2];}
    if(!G)return;
    var after=sc.querySelector('.sc-sil,.ruins,.moon');
    var g=document.createElement('div');g.className='sc-grade';g.style.background=gradeBg(G);sc.insertBefore(g,after);
    if(Hz){var hz=document.createElement('div');hz.className='sc-haze2';hz.style.background=hazeBg(Hz);hz.style.opacity=light?.34:.5;sc.insertBefore(hz,after);}
    if(!light&&DUSTY[nm.indexOf('crest-')===0?'crest':nm]){var dc=Hz?Hz[0].join(','):'230,220,200',d2=Hz?Hz[1].join(','):'230,220,200';
      ['a','b'].forEach(function(k,i){var d=document.createElement('div');d.className='sc-dust2 '+k;var c=i?d2:dc;
        d.style.background='radial-gradient(circle,rgba('+c+',.5) 0 1px,rgba('+c+',0) 2.2px) 0 0/'+(i?330:210)+'px '+(i?290:250)+'px,radial-gradient(circle,rgba(255,244,224,.42) 0 .8px,rgba(255,244,224,0) 1.8px) '+(i?90:40)+'px '+(i?150:70)+'px/'+(i?470:370)+'px '+(i?410:330)+'px,radial-gradient(circle,rgba('+c+',.16) 0 3px,rgba('+c+',0) 9px) 120px 60px/'+(i?610:530)+'px '+(i?570:490)+'px';
        sc.insertBefore(d,after);});}
    var v=document.createElement('div');v.className='sc-vig2';
    v.style.background=light?'radial-gradient(ellipse at 50% 42%,rgba(0,0,0,0) 58%,rgba(84,48,18,.12) 84%,rgba(60,30,10,.22))':'radial-gradient(ellipse at 50% 40%,rgba(0,0,0,0) 50%,rgba(0,0,0,.28) 82%,rgba(0,0,0,.5))';
    sc.appendChild(v);
  }catch(e){}};

/* шторки: цветной свет с двух сторон и виньетка поверх сцены; эталоны, метро и папка дела не трогаются */
var WGRADE={ash:['250,120,40','150,24,30'],curtain:['255,60,120','120,50,220'],ink:['40,60,120','150,90,40'],vitrine:['240,190,110','110,30,130'],
  dots:['60,170,150','70,70,160'],page:['240,160,70','110,40,90'],blood:['220,30,40','60,20,90'],flag:['250,120,40','60,70,130'],leaves:['230,180,90','60,110,90'],
  smoke:['220,120,100','80,96,130'],candles:['250,170,70','40,100,110'],ice:['150,200,240','250,140,60'],dawn:['255,176,100','90,60,150']};
var WAMB={banner:['240,200,110','120,40,70'],brush:['224,150,60','40,120,110'],ribbons:['200,255,235','110,160,140'],subway:['240,170,70','60,110,200']};
/* v2.41 — тип хищника «Кровавая пиявка»: знак-пиявка кольцом вокруг капли, гравюра настольной лампы,
   шторка «Узы» (две нити крови с краёв сплетаются в узел вокруг знака; уход — узел распускается, нити втягиваются в него),
   сцена «Свет лампы» и заголовок, проступающий кровью (en:'bleed'). Сказано рассказчиком 4 декабря 2026 года. */
GART.leech={b:'M61.5 17.5 L64.0 19.1 L66.4 20.8 L68.6 22.6 L70.6 24.5 L72.5 26.5 L74.3 28.6 L75.9 30.7 L77.4 32.9 L78.7 35.2 L79.9 37.6 L80.9 40.0 L81.7 42.5 L82.3 45.0 L82.8 47.6 L83.0 50.2 L83.1 52.7 L83.0 55.3 L82.8 57.9 L82.5 60.5 L82.0 63.1 L81.3 65.6 L80.5 68.1 L79.5 70.6 L78.3 73.1 L76.9 75.4 L75.3 77.7 L73.5 79.8 L71.4 81.7 L69.2 83.4 L66.8 84.9 L64.3 86.2 L61.7 87.2 L59.0 87.9 L56.2 88.4 L53.4 88.6 L50.6 88.5 L47.9 88.3 L45.1 87.9 L42.5 87.2 L39.9 86.4 L37.3 85.5 L34.8 84.4 L32.4 83.1 L30.0 81.8 L27.7 80.2 L25.6 78.6 L23.5 76.7 L21.5 74.7 L19.7 72.6 L18.1 70.2 L16.7 67.8 L15.6 65.2 L14.7 62.4 L14.1 59.7 L13.7 56.8 L13.7 54.0 L13.9 51.2 L14.4 48.4 L15.2 45.7 L16.2 43.1 L17.4 40.6 L18.7 38.2 L20.2 36.0 L21.8 33.8 L23.6 31.8 L25.4 30.0 L27.4 28.2 L29.4 26.6 L31.6 25.1 L33.8 23.7 L36.1 22.6 L38.6 21.6 A4.0 4.0 0 0 1 41.3 29.0 L39.6 30.2 L38.1 31.4 L36.6 32.7 L35.3 34.1 L34.0 35.5 L32.8 36.9 L31.7 38.4 L30.7 39.8 L29.7 41.4 L28.8 43.0 L27.9 44.6 L27.2 46.3 L26.6 48.1 L26.2 49.9 L25.9 51.8 L25.8 53.7 L25.9 55.5 L26.2 57.4 L26.6 59.2 L27.3 61.0 L28.2 62.7 L29.2 64.3 L30.3 65.7 L31.6 67.1 L32.9 68.3 L34.3 69.4 L35.7 70.5 L37.2 71.4 L38.7 72.3 L40.3 73.1 L41.8 73.9 L43.5 74.5 L45.1 75.2 L46.8 75.7 L48.6 76.1 L50.4 76.4 L52.3 76.6 L54.1 76.6 L56.0 76.5 L57.9 76.1 L59.8 75.6 L61.5 74.9 L63.2 73.9 L64.8 72.8 L66.3 71.6 L67.6 70.2 L68.8 68.7 L69.8 67.1 L70.7 65.4 L71.5 63.7 L72.2 61.9 L72.8 60.2 L73.3 58.4 L73.7 56.5 L74.1 54.7 L74.3 52.8 L74.5 50.9 L74.6 48.9 L74.5 47.0 L74.3 45.0 L73.9 42.9 L73.3 41.0 L72.7 39.0 L71.8 37.0 L70.9 35.0 L69.8 33.0 L68.6 31.1 L67.2 29.2 L65.7 27.3 L64.0 25.5 L62.1 23.7 L60.1 21.9 A2.3 2.3 0 0 1 61.5 17.5 Z M38.2 23.7 a5.8 5.8 0 1 0 11.6 0 a5.8 5.8 0 1 0 -11.6 0 Z M57.5 19.3 a1.9 1.9 0 1 0 3.8 0 a1.9 1.9 0 1 0 -3.8 0 Z',s:'M50 0 H100 V100 H50 Z M0 72 H100 V100 H0 Z',hs:2.4,
  l:['M69.9 26.9 L72.5 30.2 L74.8 33.6 L76.7 37.2 L78.2 40.8 L79.2 44.6 L79.7 48.4 L79.8 52.3 L79.5 56.1 L79.0 59.8 L78.1 63.5 L76.8 67.2 L75.1 70.7 L72.9 74.1 L70.3 77.1 L67.2 79.7 L63.7 81.7 L59.9 83.1 L55.9 83.9 L51.9 84.0 L47.9 83.6 L44.1 82.8 L40.4 81.6 L36.9 80.1 L33.5 78.3 L30.3 76.2 L27.2 73.7 L24.5 70.8 L22.1 67.6 L20.2 64.0 L18.9 60.1 L18.3 56.1 L18.4 52.0 L19.1 48.1 L20.4 44.3 L22.1 40.7 L24.2 37.5 L26.6 34.5 L29.2 31.7 L32.0 29.1 L35.1 26.9','M66.3 26.9 Q68.1 25.5 68.6 23.2 M70.8 32.9 Q73.1 31.7 74.4 29.5 M73.8 39.3 Q76.6 38.4 78.7 36.4 M75.5 45.7 Q78.6 45.5 81.5 44.0 M75.6 52.1 Q79.0 52.6 82.4 51.9 M74.7 58.2 Q78.1 59.6 81.8 59.8 M72.9 64.1 Q76.1 66.5 79.9 67.6 M69.9 69.7 Q72.6 72.8 76.2 75.0 M65.5 74.3 Q67.4 78.2 70.5 81.3 M59.8 77.3 Q60.8 81.7 63.2 85.6 M53.6 78.3 Q53.5 83.0 54.9 87.5 M47.4 77.6 Q46.3 82.3 46.4 87.1 M41.7 75.7 Q39.5 80.0 38.4 84.8 M36.5 73.0 Q33.2 76.7 31.0 81.2 M31.6 69.5 Q27.5 72.3 24.3 76.1 M27.5 64.9 Q22.9 66.6 18.9 69.5 M24.8 59.3 Q20.0 59.8 15.5 61.6 M24.1 53.0 Q19.4 52.3 14.7 53.0 M25.3 46.8 Q21.1 45.1 16.5 44.7 M27.9 41.3 Q24.5 38.7 20.4 37.3 M31.5 36.3 Q29.0 33.2 25.6 31.0 M35.7 31.8 Q34.3 28.5 31.7 25.9','M63.5 24.0 Q65.0 22.6 65.2 20.4 M68.7 29.9 Q70.8 28.5 71.7 26.2 M72.5 36.1 Q75.0 35.0 76.7 32.9 M74.9 42.4 Q77.8 41.9 80.3 40.1 M75.7 48.9 Q79.0 49.1 82.1 47.9 M75.3 55.2 Q78.7 56.2 82.3 55.8 M73.9 61.2 Q77.3 63.1 81.0 63.7 M71.5 67.0 Q74.5 69.7 78.3 71.4 M67.8 72.1 Q70.2 75.7 73.6 78.3 M62.8 76.0 Q64.3 80.2 67.0 83.7 M56.7 78.0 Q57.2 82.6 59.1 86.9 M50.4 78.1 Q49.8 82.9 50.6 87.6 M44.5 76.8 Q42.8 81.3 42.3 86.2 M39.1 74.5 Q36.3 78.5 34.6 83.2 M34.0 71.4 Q30.3 74.7 27.5 78.8 M29.5 67.4 Q25.0 69.6 21.4 73.0 M26.0 62.2 Q21.2 63.3 16.9 65.7 M24.2 56.2 Q19.4 56.1 14.7 57.3 M24.5 49.9 Q20.0 48.6 15.3 48.7 M26.5 44.0 Q22.6 41.8 18.3 40.8 M29.6 38.7 Q26.6 35.8 22.8 34.0 M33.5 34.0 Q31.5 30.7 28.5 28.3 M38.2 29.8 Q37.3 26.5 35.1 23.8','M41.4 55 C41.4 47.2 48.4 42 50 36'],
  d:'M58.5 19.3 a0.9 0.9 0 1 0 1.8 0 a0.9 0.9 0 1 0 -1.8 0 ZM41.8 23.7 a2.2 2.2 0 1 0 4.4 0 a2.2 2.2 0 1 0 -4.4 0 ZM75.3 35.9 a0.7 0.7 0 1 0 1.4 0 a0.7 0.7 0 1 0 -1.4 0 ZM77.9 42.3 a0.7 0.7 0 1 0 1.5 0 a0.7 0.7 0 1 0 -1.5 0 ZM78.9 49.0 a0.8 0.8 0 1 0 1.5 0 a0.8 0.8 0 1 0 -1.5 0 ZM78.8 55.7 a0.8 0.8 0 1 0 1.6 0 a0.8 0.8 0 1 0 -1.6 0 ZM77.6 62.3 a0.8 0.8 0 1 0 1.7 0 a0.8 0.8 0 1 0 -1.7 0 ZM75.3 68.7 a0.9 0.9 0 1 0 1.7 0 a0.9 0.9 0 1 0 -1.7 0 ZM71.6 74.7 a0.9 0.9 0 1 0 1.8 0 a0.9 0.9 0 1 0 -1.8 0 ZM66.4 79.5 a0.9 0.9 0 1 0 1.8 0 a0.9 0.9 0 1 0 -1.8 0 ZM60.1 82.7 a0.9 0.9 0 1 0 1.9 0 a0.9 0.9 0 1 0 -1.9 0 ZM53.1 84.0 a0.9 0.9 0 1 0 1.9 0 a0.9 0.9 0 1 0 -1.9 0 ZM46.1 83.5 a1.0 1.0 0 1 0 1.9 0 a1.0 1.0 0 1 0 -1.9 0 ZM39.5 81.6 a1.0 1.0 0 1 0 1.9 0 a1.0 1.0 0 1 0 -1.9 0 ZM33.4 78.8 a1.0 1.0 0 1 0 2.0 0 a1.0 1.0 0 1 0 -2.0 0 ZM27.7 75.0 a1.0 1.0 0 1 0 2.0 0 a1.0 1.0 0 1 0 -2.0 0 ZM22.8 70.0 a1.0 1.0 0 1 0 2.0 0 a1.0 1.0 0 1 0 -2.0 0 ZM19.2 63.9 a1.0 1.0 0 1 0 1.9 0 a1.0 1.0 0 1 0 -1.9 0 ZM17.4 57.0 a1.0 1.0 0 1 0 1.9 0 a1.0 1.0 0 1 0 -1.9 0 ZM17.8 49.9 a0.9 0.9 0 1 0 1.9 0 a0.9 0.9 0 1 0 -1.9 0 ZM19.9 43.3 a0.9 0.9 0 1 0 1.8 0 a0.9 0.9 0 1 0 -1.8 0 ZM23.4 37.3 a0.9 0.9 0 1 0 1.8 0 a0.9 0.9 0 1 0 -1.8 0 ZM27.8 32.2 a0.9 0.9 0 1 0 1.7 0 a0.9 0.9 0 1 0 -1.7 0 Z',p:'M50 36 C51.6 42 58.6 47.2 58.6 55 C58.6 60.4 54.8 64.2 50 64.2 C45.2 64.2 41.4 60.4 41.4 55 C41.4 47.2 48.4 42 50 36 Z'};
GART.desklamp={b:'M14 34 C22 24 78 24 86 34 L80 46 H20 Z M47.5 46 V80 H52.5 V46 Z M26 88 C30 80 70 80 74 88 V92 H26 Z'+C_(50,47,3),
  s:'M50 0 H100 V100 H50 Z M0 40 H100 V48 H0 Z',
  l:['M20 46 H80','M18 38 C30 32 70 32 82 38','M26 30 C40 27 60 27 74 30','M62 46 V58','M28 88 H72','M30 84 C40 81 60 81 70 84'],d:C_(62,60,1.6)};
TH_('leech','dark','PT Serif',{sc:'lamp',en:'bleed',wp:'bonds'});
ACCENT['predator/blood-leech']='leech';GLYPH['blood-leech']='leech';HOLD_OF.bonds=600;
SCENES.lamp=function(){return '<div class="cone"></div><div class="pool"></div>'+sil('desklamp','s-lamp-1');};
TEX_SC.lamp='grain';DUSTY.lamp=1;
GRADE.lamp=[['150,210,140',.13,50,0,52],['150,24,40',.16,96,98,56],['96,74,40',.1,2,96,50]];
HAZE.lamp=[[120,190,130],[160,40,50]];
WGRADE.bonds=['130,196,130','176,30,46'];
ENTER.bleed={kf:[{opacity:0,filter:'blur(8px)',color:'#7A0E18',textShadow:'0 0 18px rgba(150,20,30,.8)'},{opacity:.9,filter:'blur(1.5px)',color:'#A3202C',textShadow:'0 0 10px rgba(150,20,30,.45)',offset:.5},{opacity:1,filter:'blur(0)',textShadow:'0 0 0 rgba(0,0,0,0)'}],dur:1500,each:.06,__s:1};
WIPES.bonds=function(W,fn){var Wd=innerWidth,H=innerHeight,NS='http://www.w3.org/2000/svg',D=1600,inA=[],outA=[],ph=TOUCH;
  /* тёмная комната и зелёный свет лампы сверху */
  var bg=dv(W,'inset:0;tex:grain;background:radial-gradient(ellipse 60% 48% at 50% 6%,rgba(96,150,96,.2),rgba(40,70,50,.07) 55%,rgba(0,0,0,0) 80%),linear-gradient(180deg,#0A0F0C 0%,#070A09 55%,#0C0708 100%);opacity:0');
  var fog=dv(W,'left:-15%;top:-10%;width:130%;height:110%;tex:fog;opacity:0;mix-blend-mode:screen');
  var cw=Math.min(Wd*1.15,1300),cone=dv(W,'left:'+((Wd-cw)/2).toFixed(0)+'px;top:-4vh;width:'+cw.toFixed(0)+'px;height:'+(H*.96).toFixed(0)+'px;background:radial-gradient(ellipse 46% 80% at 50% 0%,rgba(176,218,146,.2),rgba(110,170,100,.07) 52%,rgba(0,0,0,0) 78%);clip-path:polygon(41% 0,59% 0,100% 100%,0 100%);opacity:0');
  inA.push([bg,[{opacity:0},{opacity:1}],340,'ease-in'],[fog,[{opacity:0},{opacity:.06}],D,'ease-out'],[cone,at([{opacity:0},{opacity:1}],160,900),900,'ease-out']);
  /* нити крови: с двух краёв к узлу, потом каждая обвивает знак кольцом, кольца переплетаются */
  var GZ=ph?150:190,cx=Wd/2,cy=H*.47,Rk=GZ*.62,sw=ph?6:8,A=sw*1.7;
  var sv=document.createElementNS(NS,'svg');sv.setAttribute('width',Wd);sv.setAttribute('height',H);sv.style.cssText='position:absolute;left:0;top:0;overflow:visible';W.appendChild(sv);
  sv.innerHTML='<defs><linearGradient id="bnL" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="'+cx+'" y2="0"><stop offset="0" stop-color="#3A0308"/><stop offset=".6" stop-color="#8A0E1A"/><stop offset="1" stop-color="#C02E3A"/></linearGradient>'+
    '<linearGradient id="bnR" gradientUnits="userSpaceOnUse" x1="'+Wd+'" y1="0" x2="'+cx+'" y2="0"><stop offset="0" stop-color="#3A0308"/><stop offset=".6" stop-color="#8A0E1A"/><stop offset="1" stop-color="#C02E3A"/></linearGradient>'+
    '<linearGradient id="bnK" gradientUnits="userSpaceOnUse" x1="'+(cx-Rk)+'" y1="'+(cy-Rk)+'" x2="'+(cx+Rk)+'" y2="'+(cy+Rk)+'"><stop offset="0" stop-color="#D2404C"/><stop offset=".5" stop-color="#8E0F1A"/><stop offset="1" stop-color="#4A050C"/></linearGradient></defs>';
  function P(d,st){var p=document.createElementNS(NS,'path');p.setAttribute('d',d);p.setAttribute('fill','none');p.setAttribute('pathLength','1');p.setAttribute('stroke-linecap','round');p.setAttribute('stroke-linejoin','round');
    p.style.cssText='stroke-dasharray:1 1;stroke-dashoffset:1;'+st;return p;}
  var parts=[],tails=[],loops=[],drops=[];
  var gK=document.createElementNS(NS,'g');gK.style.transformOrigin=cx+'px '+cy+'px';
  [-1,1].forEach(function(sd,si){
    var x0=sd<0?-40:Wd+40,y0=cy+sd*H*.14,ax=cx+sd*Rk,td='M'+x0+' '+y0.toFixed(0)+' C'+(x0+(ax-x0)*.36).toFixed(0)+' '+(y0-sd*H*.16).toFixed(0)+' '+ax.toFixed(0)+' '+(cy-sd*H*.09).toFixed(0)+' '+ax.toFixed(0)+' '+cy.toFixed(0);
    var th0=sd<0?Math.PI:0,ld='M'+ax.toFixed(1)+' '+cy.toFixed(1);for(var i=1,n=96;i<=n;i++){var t=i/n*2*Math.PI,th=th0+t,r=Rk-sd*A*Math.sin(3*th);ld+=' L'+(cx+r*Math.cos(th)).toFixed(1)+' '+(cy+r*Math.sin(th)).toFixed(1);}
    var gr=sd<0?'url(#bnL)':'url(#bnR)';
    var tsh=P(td,'stroke:rgba(0,0,0,.5);stroke-width:'+(sw*1.7).toFixed(1)+'px;transform:translate(2px,4px)'),tb=P(td,'stroke:'+gr+';stroke-width:'+sw+'px'),th=P(td,'stroke:rgba(255,176,180,.42);stroke-width:'+(sw*.22).toFixed(1)+'px;transform:translate(0,-'+(sw*.22).toFixed(1)+'px)');
    var lsh=P(ld,'stroke:rgba(0,0,0,.55);stroke-width:'+(sw*1.9).toFixed(1)+'px'),lb=P(ld,'stroke:url(#bnK);stroke-width:'+sw+'px'),lh=P(ld,'stroke:rgba(255,176,180,.4);stroke-width:'+(sw*.22).toFixed(1)+'px;transform:translate(0,-'+(sw*.2).toFixed(1)+'px)');
    [tsh,tb,th].forEach(function(p){sv.appendChild(p);});var gl=document.createElementNS(NS,'g');gl.style.transformOrigin=cx+'px '+cy+'px';[lsh,lb,lh].forEach(function(p){gl.appendChild(p);});gK.appendChild(gl);
    var t0=140+si*90;[tsh,tb,th].forEach(function(p){inA.push([p,at([{strokeDashoffset:1},{strokeDashoffset:0}],t0,820),820,'cubic-bezier(.45,.05,.3,1)']);});
    [lsh,lb,lh].forEach(function(p){inA.push([p,at([{strokeDashoffset:1},{strokeDashoffset:0}],820+si*60,D),D,'cubic-bezier(.4,0,.25,1)']);});
    tails.push(tsh,tb,th);loops.push(gl);parts.push(lh,th);
    /* капля на конце нити бежит перед ней */
    var hd=document.createElementNS(NS,'circle');hd.setAttribute('r',(sw*.78).toFixed(1));hd.setAttribute('fill','#D4404C');hd.setAttribute('cx','0');hd.setAttribute('cy','0');hd.style.opacity=0;sv.appendChild(hd);drops.push(hd);
    tb._len=0;try{var L=tb.getTotalLength(),kf=[];for(var q=0;q<=12;q++){var pt=tb.getPointAtLength(L*q/12);kf.push({transform:'translate('+pt.x.toFixed(0)+'px,'+pt.y.toFixed(0)+'px)',opacity:q===0?0:(q===12?0:1)});}
      inA.push([hd,at(kf,t0,820),820,'cubic-bezier(.45,.05,.3,1)']);}catch(e){}
  });
  sv.appendChild(gK);
  inA.push([gK,at([{transform:'scale(1.06)'},{transform:'scale(1.06)',offset:.7},{transform:'scale(.985)',offset:.88},{transform:'scale(1)'}],0,D),D,'ease-in-out']);
  /* капли срываются с нижней петли */
  var drip=[];for(var k=0;k<(ph?2:3);k++){var dx=cx+(k-1)*Rk*.42,dy=cy+Rk*(1-.12*Math.abs(k-1))+sw*.4,e=dv(W,'left:'+(dx-3).toFixed(0)+'px;top:'+dy.toFixed(0)+'px;width:6px;height:8px;border-radius:50% 50% 50% 50% / 60% 60% 40% 40%;background:radial-gradient(circle at 40% 35%,#F07A84,#9A1320 55%,#4A040A);opacity:0');drip.push(e);}
  /* знак: пиявка кольцом вокруг капли */
  var g=glyph(W,W.dataset.glyph||'leech','#D8C58C','#0F0B09',GZ);g.style.top=cy.toFixed(0)+'px';g.style.setProperty('--gd','1000ms');
  inA.push([g,at([{opacity:0,transform:'scale(.92)'},{opacity:1,transform:'none'}],900,D),D,'cubic-bezier(.2,.7,.3,1)']);
  var dp=g.querySelector('.gl-petal');if(dp){dp.style.animation='none';dp.setAttribute('fill','#7A0C16');dp.style.transformBox='fill-box';dp.style.transformOrigin='50% 70%';dp.style.opacity='0';inA.push([dp,at([{opacity:0},{opacity:1}],1250,D),D,'ease-out']);}
  inA=inA.concat(motes(W,ph?10:18,D,[cx-cw*.3,0,cx+cw*.3,H*.75],'rgba(206,232,186,.75)'));
  /* микродвижения: лампа дышит, узел чуть дышит, по нитям бежит блик, капля бьётся, с петли срываются капли */
  micro(cone,[{opacity:1},{opacity:.84}],1700,D*TSc,{dir:'alternate'});
  micro(gK,[{transform:'scale(1)'},{transform:'scale(1.014)'}],1600,D*TSc+120,{dir:'alternate'});
  parts.forEach(function(p,i){micro(p,[{opacity:1},{opacity:.35}],900+i*170,D*TSc,{dir:'alternate'});});
  if(dp)micro(dp,[{transform:'scale(1)'},{transform:'scale(1.09)'}],820,D*TSc,{dir:'alternate'});
  drip.forEach(function(e,i){micro(e,[{transform:'translateY(0) scale(.5)',opacity:0},{transform:'translateY(4px) scale(1)',opacity:.95,offset:.25},{transform:'translateY('+(ph?34:48)+'px) scale(.8,1.25)',opacity:0}],1500+i*260,D*TSc+i*300,{});});
  /* уход: знак гаснет, кольца распускаются в разные стороны, хвосты нитей втягиваются в узел, комната гаснет последней */
  var D2=1150;
  outA.push([g,[{opacity:1,transform:'none'},{opacity:0,transform:'scale(.95)'}],480,'ease-in-out']);
  loops.forEach(function(gl,i){var s=i?1:-1;outA.push([gl,at([{transform:'none',opacity:1},{transform:'rotate('+(s*34)+'deg) scale(1.35)',opacity:0}],80,D2*.6),D2*.6,'cubic-bezier(.45,0,.6,1)']);});
  tails.forEach(function(p){outA.push([p,at([{strokeDashoffset:0,opacity:1},{strokeDashoffset:-.82,opacity:1,offset:.78},{strokeDashoffset:-1,opacity:0}],40,D2*.6),D2*.6,'cubic-bezier(.6,0,.4,1)']);});
  drops.forEach(function(e){outA.push([e,[{opacity:0},{opacity:0}],100,'linear']);});
  drip.forEach(function(e){outA.push([e,[{opacity:.6},{opacity:0}],200,'linear']);});
  outA.push([cone,at([{opacity:1},{opacity:0}],380,D2),D2,'ease-in-out'],[fog,[{opacity:.06},{opacity:0}],500,'linear'],[bg,at([{opacity:1},{opacity:1,offset:.3},{opacity:0}],760,D2),D2,'ease-in-out']);
  return seq(inA,fn,outA);};
/* v2.48 — «Адепты Хаоса»: отпечаток угольной ладони, шторка «Уголь» (лист бумаги заштриховывают углём, в черноте проступает
   ладонь; уход — чернота сгорает снизу вверх фиолетовым пламенем). Сказано рассказчиком 28 декабря 2026 года. */
GART.palm={b:'M44.6 85.6 43.8 87.5 43 88.4 42.9 89 42.1 90 42.1 90.4 41.6 91.1 41.8 91.5 42.5 91.4 43.1 90.8 44.1 88.9 44.8 86ZM72.1 78.2 71.2 78.2 71 78.5 70.9 79.2 70.2 80.1 69.6 81.8 68.2 84 67.6 84.6 67.4 85.2 62.5 90.6 61 93 61 93.2 62.4 92.6 63.5 91.2 66.1 88.6 66.2 88.2 68.5 85.6 71 81.5ZM68 75.2 67.5 75.1 65.9 79.2 65.2 80.5 64.2 81.9 63.8 83.1 63.2 83.6 62.2 85.2 61.4 87.6 57.1 94.1 57.5 94.1 59.4 93 61.6 89.8 63 88.4 63.8 88 64.4 87.1 65.2 86.4 68.2 82 69.4 79.8 69.4 78.9 70 77.8 69.6 77 69.1 77.2 68.2 79.6 67.8 80.2 67.2 81.5 66.5 82.2 66.1 83.2 63.6 86.6 63 87 62.8 86.9 63.5 85.1 65.8 81.9 67.2 78.9 67.4 78 68.2 76.1 68.2 75.6ZM66.1 73.6 65.6 73.5 65.4 73.8 64.2 77.8 63.6 78.5 61.5 82.8 60.1 84.6 59.6 85.9 58.9 86.5 58.6 87.6 57.1 89.6 56.9 90.4 56 91.1 55.8 91.9 54 93.6 53.8 94.5 54.5 94.6 56 93.5 56.2 93 57.6 91.5 58.2 90.4 59.9 88.2 60.1 87.4 61.1 85.4 61.9 84.4 63.5 81.1 64.5 79.6 65.6 77.1 65.8 76.1 66.5 74.4ZM30.1 72.8 29.9 72.8 29.5 73.4 29.6 75.8 29 77.6 29.4 78.2 29.9 78 30.4 77.1 30.4 75.9 30.6 74.9 30.1 73.4ZM76.5 72 75.5 73.2 74.5 75.1 74.4 75.9 73.9 76.9 73.8 78 71.5 82.8 70 85.1 69.1 86 68.4 87.4 67.8 88 67.6 88.4 66.6 89.2 66.2 90 65.8 90.5 65.4 91.4 66.4 90.9 67.9 89.4 68.6 88.1 70.2 86.2 70.4 85.8 71 85 72.2 82.6 72.6 82.2 73.2 80.6 74.5 78.6 74.8 76.4 76.2 73.5ZM64.1 72 63.8 72 63.1 73.2 63.2 74.2 63 75.4 61.6 78.1 61 78.9 60.9 79.6 60.1 81 59.5 81.6 59.1 82.5 57.6 84.2 56.9 86 55.9 87.2 55.8 87.8 54.9 89.1 54 90.1 53.5 91.1 51.1 93.8 50.9 94.5 51.1 94.6 51.8 94.5 53.5 93.1 54 92.1 56.4 89.4 56.6 88.8 57.2 88.1 57.4 87.6 58.4 86.2 58.8 85.1 60.6 82.4 61.6 80.1 62.2 79.4 62.9 78.1 63.1 77.1 63.6 76.5 63.8 75.2 64.6 73 64.6 72.6ZM31.6 70.5 31.1 71.4 31.1 72.2 31.5 73.1 31.8 75.4 31.5 76 31.5 77 31 77.9 31 78.8 30.6 79.8 30.6 80.2 30.9 80.5 31.8 79.8 32.1 79 32.6 77 32.6 73.5ZM51.9 70 51.6 70.1 51.5 71.8 51.1 72.8 51 77 49.6 80.8 47.6 83.9 47.2 85.2 46.8 86 46.1 89.5 46.4 88.8 46.8 88.4 47 87.6 47.4 87.2 48.6 84.8 49.2 83.1 50.5 81.5 50.8 81.5 51.1 82 51 82.6 50.5 83.8 50 84.2 49.4 85.8 48.9 86.4 48.5 87.4 48 87.9 47.8 88.8 46.6 91 45.9 91.9 45.8 92.2 45.9 93.5 46.6 93.4 47.8 92.4 47.6 91.1 48.4 89.8 48.5 89.1 51 84.9 51.4 83.9 51.9 83.4 52.1 82.5 52.8 81.6 54 78.9 54.4 77.6 55.6 75.6 56 74.4 57 73.6 57.4 72.2 57.1 72.2 55.1 74.4 53.9 76.9 53.1 77.8 52 80 51.6 81.2 51.1 81.5 50.8 81.2 50.8 80.8 51.2 80 51.2 79.4 51.8 78.6 52.4 76.8 53.5 75.2 53.5 74.9 54.1 73.9 54.4 72.4 53.9 72 53 73.8 52.5 75.4 51.9 75.6 51.6 75.2 51.8 73.9 52 73.2ZM60.5 69.4 60.1 69.6 59.9 70.6 59.4 71.5 59.2 73 58.6 73.9 58.6 74.5 58.4 74.8 57.8 74.5 56.1 76.5 55.8 77.6 53.8 81.6 53.6 82.4 51.2 86.8 50.4 87.9 48.2 91.8 48.4 92.2 48.6 92.2 49.8 91.2 50.1 90.4 50.9 89.4 51.1 88.6 53.2 85.5 53.6 84.5 55.4 81.4 55.5 80.4 57.6 76.1 57.8 75.5 58 75.2 58.4 75.2 58.5 75.8 56.8 79.6 56.6 80.8 56.1 81.4 56.2 81.8 56.1 82.2 55 84.2 54.9 84.9 53.8 86.9 52.8 88 52.4 88.9 51.1 90.8 48.2 93.8 48.4 94.1 48.8 94.2 49.2 94.1 51.4 92.2 51.8 91.4 52.6 90.5 53.2 89.4 54.2 88.4 55.9 85.4 57.1 83.9 57.1 83.5 57.5 82.9 59 81.4 59.4 80.4 60.5 78.8 60.5 78.1 61.5 76.1 61.6 75.4 62.4 74.1 62.2 73.6 61.6 73.9 61.2 74.2 59 79.2 58.4 79.9 58.2 80.2 57.9 80.6 57.8 80.5 57.8 80 58.9 77.8 59.4 76.2 59.5 75.1 60 74.1 60.8 73.1 61.5 72.8 62.8 71.4 62.8 71 62.1 70.6 61.1 71.8 60.9 72.5 60.5 72.9 59.8 72.9 59.6 72.4 60.1 71.5 60.1 71.1 61 69.9ZM58.9 68.4 58.5 68.8 58.4 69.1 58.5 69.6 57.9 70.4 57.9 70.9 58.1 70.9 58.4 69.8 59.1 69 59.1 68.5ZM31.9 67.6 31.4 68.2 30.4 68.9 28.9 70.8 28.5 71.9 28.5 72.5 27.9 73.8 28 75.4 28.4 75.8 28.8 75.2 28.8 74 29.1 72.9 29.8 72.1 30 71.1 31.9 68.9 33.2 71.5 33.4 73 33.9 74.5 33.9 76.9 33.2 78.5 33.1 79.4 32.6 80 32.2 81.4 32.5 82.4 33.2 81.8 33.9 80.4 34.2 78.8 35 77.4 35.1 74.9 34.9 74.5 34.6 72.4 34.1 71.1 34.1 70.6 33.4 69ZM49.5 64.9 49.8 65.4 50.9 66.1 50.9 65.8 50.4 65.1ZM76 64.2 75.9 64.2 76 64.6 74.9 65.8 74.6 66.4 73.6 67.8 73.4 68.5 72.8 69.2 71.5 71.9 71.5 72.2 70.1 74.6 70.5 75.4 70.9 75.5 71.1 75.2 71.5 73.8 72.6 72 72.8 71.5 75 67.6 76.1 66.6 76.2 67.9 74.5 70.6 73.5 72.6 73.5 73.1 71.9 76 71.9 76.6 72.4 77.5 72.6 77.2 72.8 76.2 73.4 75.2 74.1 73.4 74.6 72.9 74.8 72.4 75.5 71.4 76.4 69.4 77.4 67.8 77.6 66.5 77.5 66.1 76.8 66.6 76.1 66.5 76.2 65.9 77.1 64.9 76.1 64.5ZM29 64.2 26.8 66.1 25.1 68.1 24.4 70 24.5 71.6 24.9 72.2 25.4 70.4 26.1 68.6 27.9 66.4 28.9 65.4 30 65 30.4 65.6 28.1 68 26.8 70.2 26.6 71.1 26 72.4 26.1 73.8 26.5 74.2 26.9 73.9 27.4 71.8 28.1 69.9 28.9 68.8 30.9 66.9 31.1 66.1 31.8 66.2 33.2 67.4 34.6 68.9 35.2 69.9 35.5 70.9 35.5 72.1 36 74.2 36.1 76.8 35.2 80.1 33.9 82.9 33.8 83.6 33.9 84.1 34.1 84.1 34.5 83.8 35.4 82.2 37.4 76.8 37.4 75.1 37 74.1 37 73.2 36.8 72.6 36.8 71.9 37 71.8 37.2 72 38.1 73.9 38.1 75 38.4 75.8 38.2 77.5 37.9 78.1 37.6 79.5 37.1 80.4 36.9 81.5 34.9 85.2 35 85.6 35.2 85.8 35.9 85.4 36.8 84.2 37 83.4 38.2 80.9 38.2 80.1 39 78.5 39.5 76.4 39.4 74.9 39 74 39 73.5 38.5 72.6 38.4 71.9 37.4 70.2 36.4 69.4 36.1 68.8 34.5 67 31.9 65.2 30.5 65 29.9 64.4ZM45.5 63.4 45.4 63.9 46.6 64.9 47.2 65.1 48.5 66.9 49.2 69.4 49.1 70.2 49.2 71.4 48.9 72.5 48.8 75.6 48.4 77.2 48.5 77.8 47.9 79.6 48 79.8 47.9 80.9 48.4 81.1 48.6 80.9 49.2 79.1 49.6 76.6 49.9 76.1 50 73.6 49.8 71.6 49.9 68.9 49.2 67.8 49.1 66.6 48.6 65.5 48.2 65.1 48.1 64.5 46.8 63.6 46.1 63.4ZM54.1 63.2 54.2 63.5 55.6 64.2 57.2 64.4 58.9 64.1 58.9 63.8 58.5 63.5ZM43.6 63.1 44.4 64.8 46.8 68.8 46.6 70.6 47.1 72.4 47.2 74.8 47.5 75 47.6 71.6 47.9 70.4 47.6 69.8 47.4 67.9 46.8 66.9 46.6 66.1 45.9 65.6ZM19.4 61 18.6 61.6 18.2 62.2 18.4 62.9 19 62.1ZM26.9 61.2 25.4 62 25.1 62.5 24.2 63.4 23.6 64.5 22.9 66.9 22.5 67.5 22.4 69.2 22.8 69.8 23 69.8 23.5 68.5 23.6 67.6 24.2 66.8 24.4 66 24.6 66.2 25.1 66.2 27.2 64.4 28.2 63.8 29 63.5 30.8 63.6 31.6 64.1 32.4 64.2 33.8 65.2 34.6 65.6 35.6 66.5 38.2 69.6 39.1 71.9 39.5 72.2 40.2 74.5 40.2 77.8 39.1 81.8 38.2 83.6 37.8 84.2 37.4 85.4 36.4 86.8 36.4 87.1 36.9 87.2 37.6 86.6 38.9 84.9 39.2 83.8 40 82.4 40 81.9 40.9 79.6 40.9 78.5 41.2 77.2 41.1 74.9 41.2 74.2 40 70.4 39.2 69.4 38.8 68.2 37.5 66.8 34.5 64.4 30.9 62.6 29.8 62.5 28 62.9 26.5 63.8 24.9 65.4 24.5 65.4 24.4 65.1 24.9 64 25.5 63.2 27.9 61.8 29.4 61.4 31.6 61.5 32 61.6 33 62.5 34.6 63.1 35.1 63.6 36 64 37.1 64.9 39.1 67 40.8 69.6 41.2 71.1 41.4 72.1 41.9 72.8 42.2 74.4 42.2 78.5 42 79 41.2 82.5 39.9 85.5 39.8 86.1 39 86.8 37.9 88.6 38.2 89 38.8 88.8 40 87.4 41.9 83.8 42.6 81.8 43.1 79.4 43 78.8 43.4 75.9 43.1 73 41.5 68.1 40 66.1 36.6 63.2 34.8 62.2 33.2 62 32.8 61.5 33.1 61.1 33.6 61 34.1 61.2 35.9 61.5 37.8 62.5 41.4 66 42.8 68.2 43.9 71.1 43.9 71.8 44.2 73 44.2 78.8 43.6 82 42.6 84.2 42.5 85.1 41.2 87.5 39.9 89.5 39.8 90.1 40 90.4 40.4 90.4 41.6 89 43 86.6 43.1 85.9 43.9 84.6 44 83.8 44.8 82.1 44.8 81.1 45.1 80.1 45.1 78 45.4 77.1 45.1 72.8 44.8 71.8 44.6 70.5 44.1 68.8 43.2 66.6 41.6 64.4 39.6 62.8 39.5 62 38.1 61.2 34.9 60.4 30.9 60.4 30.8 60.2 29.4 60.6 29 60.5 27.6 61.1ZM30.6 58.6 30.4 58.4 29.2 58.4 27.8 58.9 26.6 59 26 59.2 25.1 60 23.9 60.5 22.8 61.9 22.4 62.8 21.5 64 20.6 66.5 20.9 67.4 21.1 67.4 22.8 63.5 24.2 61.6 25.2 60.8 27.1 59.9 28.6 59.4 30.5 59.2ZM56.6 56.4 57 56.8 58.2 57.4 61.2 58.4 66.1 59.5 69.1 59.8 68.4 59.2 67.4 59.1 66.9 58.8 65.9 58.8 63.6 58 59.4 57.1 58.5 56.8 57.6 56.8ZM14.5 56.4 13.8 56.5 13.4 57.2 13.4 57.5 13.8 57.9 14.5 57.2 14.6 57ZM26.6 55.6 26.2 55.5 25.2 55.9 24.6 56.5 25.5 56.2ZM19.4 65.1 19.8 65.2 21.4 61.9 21.9 61.4 22.2 60.6 23.8 59 26.5 57.9 27.9 57.8 28.8 57.4 30.2 57.4 30.8 57.1 33.2 57.2 35.4 57.1 37 57.8 41.2 58.5 42.4 59 43.1 58.9 44.1 59.2 45.1 59.2 46 59.9 47.4 60.5 52.6 61.8 53.5 61.8 54 62 55.9 62 57.6 62.4 58.9 62.4 60 62.9 62.8 63 63.2 63.4 62.8 63.9 61.8 64.1 59.5 64 57.8 65.2 58.2 65.9 58.6 65.9 59.4 64.9 59.8 64.6 60.4 64.6 60.5 65.1 59.6 66.2 59.6 66.6 60.1 67 60.6 66.6 62.2 64.5 63 64.4 63.1 64.9 61.2 67.5 61.4 67.9 61.8 68.1 62.2 67.9 63.2 66.4 64.6 64.9 65.2 64.6 66 63.9 66.8 63.8 67 64.1 66.6 64.5 66 64.6 65.1 65.2 63.1 68.4 63 69 63.5 69.4 64.1 69.2 64.2 68.6 64.9 67.9 65.1 67.2 66 66.4 66.5 65.2 67.5 64.6 67.2 63.9 67.9 63.4 68.9 63.2 69.2 63.6 67.5 65.1 66.9 66.6 64.8 69.9 64.8 70.2 65.4 70.8 65.6 70.8 66 70.4 67.9 66.6 68.6 65.9 69 65.1 70.5 64 71 63.9 71.1 64.1 70.2 64.9 68.9 67.1 68.6 67.9 67.5 69.5 67.5 70 66.6 71.5 66.6 71.8 67.1 72.2 67.5 72.2 68.2 70.5 70.9 66 72.8 64.4 73.1 64.4 73.2 64.8 71.9 66.2 71.1 68.1 69.6 70.5 69.1 72 68.5 72.9 68.5 73.4 69 73.9 69.4 73.9 69.9 72.8 69.9 72.2 70.5 71.5 71.1 69.9 72.6 67 75.4 64.2 74.9 63.6 75.8 63.5 76.2 63.9 77.5 64 77.6 63.2 76.6 62.5 75.6 62.1 73.2 62 73.1 62.1 73.5 62.5 74.4 62.9 75 63.5 74.8 63.8 74.2 63.8 73.6 63.2 72.8 63.2 71.2 62.4 70.1 62.2 68.6 61.6 63.6 60.8 61.8 60.1 60.8 60 59.6 59.5 58.1 59.2 56.9 58.8 55.9 58.8 55 58.4 53.8 58.2 53 57.9 52.5 58 50.1 57.9 48.5 58.1 43.9 58 42.6 57.6 41 57.6 40 57.2 39.2 57.2 38 56.8 37.6 56.4 37.8 56.1 38.1 56 39.9 56.4 43 56.5 46.8 57 52.4 56.6 53.4 56.9 53 56.4 51.8 55.6 50.8 55.6 49.8 55.9 46.2 55.9 45.1 55.6 42.9 55.6 41.9 55.4 39.2 55.2 38.8 55.5 37.9 55.5 37.5 55.6 37.1 56.1 36.2 56.2 32.1 56.1 31.5 56.4 29.8 56.4 28.8 56.9 27.2 56.9 23.5 58.1 20.9 60.8 20.8 61.5 20 62.5 19.5 63.8ZM46.9 59.1 48 58.6 48.6 58.9 50.6 58.8 51.9 59.1 53.1 59.1 54.4 59.5 55.9 59.6 56.9 60 57.6 60 60.2 60.6 61.1 60.6 62.2 61 63 61 63.8 61.4 64.8 61.4 65.8 61.6 66.8 62.2 66.5 62.5 64.2 62.4 62.5 62.1 62 61.9 59.8 61.8 58.9 61.4 56.9 61.2 55.6 60.8 53.4 60.8 52 60.2 49.4 60 48.5 59.6 47.1 59.6ZM24.5 54.1 23.5 54.1 23 54.4 21.1 56.1 20 56.6 18.2 58 16.8 59.8 16.6 61 16.9 61.1 17.1 60.6 18.4 59.5 18.6 58.8 19.5 58 20.5 57.9 21.4 56.8 22.9 55.4 24.1 54.8ZM29.2 55.4 30.8 55.5 32.5 55.1 35.2 55 39.1 54.1 41.8 54.1 43.4 54.4 47 54.5 48.4 54.9 49 54.8 50.5 54.9 50.5 54.6 49.9 54 49.5 53.9 48.4 53.9 47.8 53.6 46.9 53.8 45.6 53.4 44.1 53.5 43.5 53.2 40.5 53.2 40.4 53.4 38.6 53.2 38.1 53.5 37 53.5 36.6 53.8 35.9 53.8 34.9 54.1 30.1 54.6 29.2 55ZM50.6 52.2 51.8 53.5 54 54.6 55.2 54.8 60.8 56.4 62 56.5 64 57.1 64.6 57.1 67 57.9 67.8 57.9 74.2 60.4 75.1 60.5 76.5 60.4 75.9 59.8 75.1 59.6 73.2 58.6 71.1 58.1 69.8 57.5 67.2 56.8 66.2 56.6 65.9 56.4 65.4 56.4 64.6 56 63.1 55.9 62.5 55.5 59.6 54.9 58.9 54.5 56.8 54.1 54.2 53.4 53 53.2 52.4 52.9 51.1 52.6ZM48.1 52.2 47.5 51.5 45.4 51 44.5 51.1 42.8 50.8 41 50.8 39.8 51 37.4 51.1 36.5 51.6 35.4 51.8 34.6 52.1 33.4 52.2 32.8 52.6 32 52.6 31.5 53 31.5 53.2 32.5 53.2 33.2 53 36.1 52.6 37.4 52.6 39.4 52 43.8 51.9 45.8 52.2 46.9 52.2 47.6 52.5 48.1 52.5ZM21.9 50.5 21.5 50.5 20 51.2 19.5 52.5 18.6 53.6 18.9 54.2 18.4 55 17.6 55.8 16.8 56.2 15.2 58 14.9 58.8 14.9 59.2 15.2 59.4 17.2 57.5 17.5 57 19.6 55.1 20.1 55 21.8 53.8 23.2 52.9 23.6 52.4 23.4 52.1 22.6 52.2 19.9 54.4 19.4 54.5 19 54.2 19.5 53.4 21.4 51.5 21.9 51.2 22 51ZM71.4 50.4 71.9 51 72.8 51.2 73.9 52.2 74.2 52.4 74.5 52.1 74.2 51.4 72.5 50.6ZM13.9 49.6 13.6 50.4 14.2 51 14.5 49.9 14.4 49.6ZM48.2 49.6 48.9 50.5 50.1 51 52.8 51.5 53.6 52 55.8 52.6 56.4 52.6 57.2 53.1 58 53.1 59.1 53.6 59.8 53.6 61.2 54.4 62.1 54.4 62.6 54.6 63.5 54.6 65.1 55.1 65.9 55.1 68.8 56.1 70.2 56.4 71.4 56.9 72 57.4 72.8 57.5 73.9 58.1 74.4 58.1 75.6 58.9 76.6 59 76.9 58.9 76.9 58.4 76.6 58 74 56.5 73.2 56.5 71 55.6 70 55.5 69.4 55.1 68.2 55 66.9 54.4 66.1 54.4 64.6 53.8 61 53 57.8 51.9 55 51.4 54.4 51 52.8 50.5 51.2 50.4 48.5 49.5ZM67.9 49.2 68.6 49.8 69.4 49.8 70.5 50.1 68.2 49.1ZM46.2 49.1 46 48.9 44.8 48.5 43.5 48.4 41.2 48.6 38.9 48.5 37 49 35.8 49.9 36.1 50.1 36.8 50.1 37.6 49.8 39.2 49.6 39.9 49.4 40.6 49.6 43.1 49.4 43.8 49.6 45.1 49.6 46.1 50ZM46.4 47.9 46.9 48.2 51.1 48.9 52.4 49.5 53.4 49.5 54.6 49.8 55.4 50.1 56.1 50.1 57.4 50.8 58.6 51 60 51.6 61.5 51.9 62.6 52.4 64.8 52.8 65.8 53.1 67.6 53.4 69.6 54.1 70.4 54.1 74.9 56 75.6 55.9 75.6 55.6 74.6 54.8 73.9 54.6 73.1 54.1 71.5 53.9 69.8 53.1 67.8 52.8 67.1 52.4 63.8 51.5 63.4 51.2 62.9 51.2 61.2 50.6 59.4 50.2 57.2 49.4 54.1 48.8 53.1 48.2 52.2 48.2 49.2 47.6 48.2 47.8 47.4 47.5ZM13.6 47.1 12.9 47.4 11.4 49.1 11.4 51.1 12.1 52.2 13.5 53.1 14.2 53.4 15.8 52.6 15.8 52 16.4 51.2 16.8 50.4 16.6 49.6 16.8 48.9 16.5 48.1 16 47.9 15.6 47.4ZM13.6 48.2 14.9 48.4 15.4 48.8 15.5 49.1 15.4 50.8 14.2 51.9 13.5 51.9 12.6 51 12.4 50.5 12.8 49.1ZM67.8 47.5 68 47.8 69.8 47.9 70.4 48.2 71.2 48.4 74.2 49.8 74.9 50.2 75.4 50.2 75.4 50 74.6 49 72.5 47.9 69.4 47 68.5 47.1ZM42.1 46.2 41.4 45.9 41 46 39 45.9 38.4 46.4 36.9 46.6 34.8 47.6 34.1 48.4 34 48.9 34.5 49 37.1 47.8 38.1 47.6 39.1 47.2 40 47.2 42 46.8ZM45.8 46 45.8 46.2 46 46.4 47.6 46.2 49.2 46.5 51.6 46.5 52 46.1 51.8 45.9 49.6 45.5 49.1 45.2 47.4 45.2 46.5 45.5ZM68.2 45.4 68.2 45.8 69.1 46 70 45.9 70.9 46.1 71.9 46.6 72.9 46.8 73.8 47.4 75.6 48.2 76.1 48.1 76.1 47.8 74.6 46.6 73.5 46.4 72.8 45.9 72 45.8 71.4 45.4 70 45 69.1 45ZM14.2 44.5 13.6 44.8 12.4 44.9 11.4 45.5 10.4 46.8 9 49.2 8.9 51.9 9.4 51.9 9.9 52.4 10.4 53.5 11.4 54.6 13.4 55.5 14.2 55.5 15 55.8 15.5 55.6 17.4 54 17.8 52.8 18.4 52 18.9 51 19.2 48.9 19 48.5 19.1 47.5 18.4 46.8 17.4 46.1 16.5 45.1 15.8 44.6ZM13.8 45.6 15.5 45.8 17.5 47.5 18 48.5 17.9 48.8 18 49.8 17.8 50.4 17.8 51 17 52.4 16.1 52.9 16.2 53.5 15.9 53.9 14.5 54.4 12.9 54.1 12 53.6 10.8 52.2 10 50.8 10 49.4 10.5 48.4 11.9 46.8 12.2 46.6 12.9 46ZM42.1 44.2 41.6 43.9 40.6 43.9 35.9 45.5 33.8 46 33 46.4 32.6 47.1 33 47.5 35.8 45.8 39.6 44.8 40.2 44.9 41.8 44.8 42.1 44.5ZM11.8 43.5 11.2 43.5 10.2 44 8.8 45.6 7.8 47.1 7.6 49 7.9 48.9 7.9 48.5 8.8 46.9 9.8 45.6 11.5 44ZM53.2 46.9 53.6 47.2 56.2 47.9 60.4 49.6 62.2 49.9 63.4 50.4 64.5 50.5 67.4 51.4 68.8 51.5 70.4 52 72.1 52.9 72.8 52.8 72.4 52.1 71.1 51.6 70.2 51.5 68.5 50.6 67.4 50.5 65.4 49.6 63.9 49.4 62.2 48.9 62 48.6 60.9 48.6 59.4 48.1 59 47.8 59.5 47.2 61.8 47.8 63.4 47.5 63.6 47.1 62.2 46.4 61.2 46.1 60.8 45.4 61 45 62.6 45.2 63.6 45.9 64.2 46 64.8 45.9 64.8 45.5 64 44.6 63.1 44.1 62.1 44 60.8 43.5 56.5 43.2 55.4 43.6 55.1 43.9 55.2 44.4 59.2 44.2 60.2 44.5 60.5 44.9 60.4 45 59.4 44.9 58.9 45.1 57.6 45 56 45.6 55.9 46 56.1 46.1 59.1 46 59.8 46.5 59.4 47 58.2 47 57.8 47.2 56.4 47.1 55.8 47.2 55.4 47ZM69.4 43.2 69.4 43.5 71.2 44 72.2 44.6 73.1 44.8 75.9 46.2 76.6 46.1 76.4 45.4 71.5 43.1 70.6 42.9 69.8 42.9ZM53.6 43.8 52.5 42.8 49 42.6 46.1 43.4 45.5 43.9 44.9 44 44.4 44.5 44.4 44.9 44.8 45 45.1 44.8 46.6 44.5 47.5 44 49.9 43.8 50.1 44 50.2 44.6 52.6 44.6 53.5 44.1ZM45.9 42.2 45.8 42.1 44.2 42.2 43.8 42.6 43.6 43.1 43.9 43.4 44.4 43.2ZM72.4 41.9 76.2 43.5 76.1 43.1 74.9 42.5ZM41.5 42 40.6 41.5 38.1 41.6 35.4 42.2 32.9 43.6 32 44.5 31.9 45 32 45.2 32.4 45.2 34.5 43.9 36.2 43.1 36.9 43.1 38.4 42.6 41.4 42.4ZM55.4 41.6 56 42 64.1 42.8 64.1 42.5 63.6 42.2 63 42.2 62.2 41.8 61.1 41.4 60.8 41.5 58.9 41.4 57.9 41 57.4 41.2 56 41.2ZM40.2 40.4 39.4 39.6 37.1 39.6 35.5 39.9 33.4 40.5 32.9 41 32.2 41.2 31.2 42.4 31.4 43 31.8 43 32.9 42.5 33.8 41.8 35 41.2 37 40.8 38.9 40.6 39.6 40.4 40.2 40.5ZM43.5 40.8 44.6 40.9 45.6 40.1 46.9 39.6 48.6 39.2 50.6 39.4 52.5 39.8 53.5 39.8 53.8 39.6 53.8 39.4 52.9 38.6 47.8 38.5 46.6 39 45.6 39.1 44.4 39.8ZM71 38.4 70.9 38.6 71 38.9 71.9 39.1 72 39 73.9 39.1 74.4 39.5 74.4 39.8 73.6 40.1 72.1 40 70.8 40.4 70.4 40.6 70.6 41.1 71.5 41.4 72.8 41 74.5 41.1 77.4 42.8 77.8 42.6 77.6 42 77 41.4 75.9 40.6 75.1 40.5 74.6 40 74.6 39.8 74.9 39.5 75.8 39.5 77.2 40.2 77.6 40.6 78.5 40.8 78.6 40.1 77.9 39.4 75.6 38.2 74.8 38.2 73.5 37.9 72.6 37.9 71.4 38.1ZM40.4 38.6 39.8 38.1 38.5 37.8 37.1 37.6 35.4 37.9 34.9 37.8 33.6 38.2 32.8 38.4 31.5 39 30.8 40 30.8 40.6 31.1 40.8 31.9 40.5 33.2 39.5 34.9 39 37.2 38.8 40.2 38.9ZM55.6 39.2 55.8 39.9 57 40.2 57.5 40.6 60.1 40.5 61 40.9 61.8 40.9 62.5 41.2 63.9 41.2 64.1 41.5 65.4 41.6 65.4 40.9 64.8 40.4 62.9 40.1 62.4 39.9 61.5 39.9 60.8 39.5 59.8 39.5 58.9 39.2 58.6 39 59.1 38.6 60 38.5 60.5 38.8 61.2 38.8 62.8 39.1 63.9 39.6 64.5 39.6 64.6 39.2 64.2 38.8 61.9 37.8 60.9 37.8 60.2 37.5 58.9 37.5 58.4 37.8 57.5 37.8ZM53.5 37.4 52.4 36.6 51.2 36.6 50.9 36.4 47.1 36.5 45.9 36.8 44.1 37.5 43.5 38.1 43.5 38.5 43.6 38.6 44.8 38.5 45.8 37.9 47.8 37.5 48.5 37.1 50.2 37.2 52.4 37.8 53.4 37.8ZM72 36.6 72.5 36.9 74.9 36.9 76.5 37.5 77.1 37.5 77.6 38 78.5 38.2 78 37.8 77.2 37.6 76.2 37 74 36.2 72.6 36.1ZM39.5 36.6 39 36 37.5 35.9 36.4 36.2 35.8 36.2 34.8 36.8 35.9 36.9 36.4 36.6 38.1 36.6 38.6 36.9 39.2 36.9ZM56 36.8 56 37.1 56.6 37 57.5 37.1 58.5 36.6 59.6 36.8 60.9 36.6 63 37.1 64.8 38 65.1 38.4 65.6 38.5 65.6 37.8 64.1 36.4 63.6 36.2 62.8 35.6 59.2 35.4 56.6 36ZM43.1 36 43.5 36.4 44.6 36.1 45.2 35.8 47.8 35.2 50.6 35.4 52.1 35.9 53.4 35.9 53.4 35.4 52.2 34.9 49.9 34.4 49.4 34.5 47.2 34.4 45.5 34.6 44.8 35.1 44.2 35.1 43.5 35.5ZM59.2 33.2 62.2 33.5 64.2 33.9 63.6 33.5 61.2 33 60 33ZM29.4 35.4 29.6 35.9 30.1 35.9 32.6 34.6 33 34.8 33.1 34.6 36.1 34.6 36.2 34.8 37.6 34.6 38.2 34.4 38.2 33.9 37.8 33.6 35 33.4 33.8 33.5 33.2 33 30.4 34.4ZM43.5 33.5 43.5 34 44.9 33.9 46 33.4 47.1 33.2 49.9 33.2 51.1 33.4 52.6 33.9 53.1 33.8 52.8 33 51.9 32.6 49.6 32.4 48.9 32.1 47.4 32.1 46.8 32.4 45.4 32.5ZM38.1 31.9 37.4 31.5 36 31.4 34.9 31.5 33.9 32 33.5 32.4 33.5 32.9 34.6 32.8 35.1 32.5 37.9 32.4ZM56.8 31.8 56.9 32.1 57.1 32.2 57.5 32.1 58 32.2 58.5 32 61.4 32 61.5 32.1 63 32 64.8 32.6 65.9 32.4 65.9 32.1 64.9 31.4 62.2 30.6 60.1 30.6 59.5 30.9 58.1 30.9 56.9 31.4ZM43.8 31.1 44.6 31.2 47.8 30.8 51.2 30.8 51.4 30.6 50.5 30.1 49.9 30.2 48.5 30 47.1 30 46.5 30.2 45 30.4ZM37.5 29.8 37.1 29.5 36.2 29.4 34.1 29.6 33 30.2 32.4 30.4 31.6 31.1 29.5 32.2 29 32.8 28.9 33.4 29.1 33.6 30 33.2 31.8 32.1 32.8 31.8 34.6 30.4 37.5 30.1ZM57 29.4 57.2 29.9 60.4 29.5 61.9 29.5 64.4 29.9 65.8 30.4 66.1 30.2 66 29.6 65.5 29.2 62.4 28.4 61.1 28.5 60.4 28.4 58.2 28.6 57.1 29.1ZM43.1 29.8 43.2 29.9 44.1 29.8 45.5 29.1 46.5 29.1 47.1 28.9 48.6 29 49.8 28.9 51 29.2 52.4 29.2 52.5 28.9 51.2 28.1 50.4 27.9 50.1 28 46.4 27.9 44.1 28.6 43.2 29.4ZM74.9 28.2 74.5 29.2 75.6 28.6 76.4 28.6 76.5 28.9 75.9 30 74.6 31.5 74.6 32.6 74.9 33 74.8 34 76 34.8 76.8 34.8 77.2 35.1 78.1 35.1 78.9 35.9 79.6 36 79.1 35.5 79.1 35.2 79.5 34.9 79.1 34 80.4 32.9 80.9 32 81 30 80.8 29.1 80.1 28.5 78.2 27.6 76.4 27.5ZM78 30.2 77.5 30.9 76.8 30.8 77.5 30.1ZM78.6 29 79.2 29.5 79.9 30.6 79.6 32.1 78.5 33.2 76.8 33.4 76 32.5 75.9 31.6 76.2 31.2 76.6 31.2 77.2 32.1 77.6 32.1 78.6 31.4 78.6 30.8 78 30 77.9 29.1 78.2 28.9ZM36.1 27.5 35.9 27.2 34.4 27.4 33 27.9 31.5 28.8 30.8 28.9 29.4 29.6 28.5 30.5 28.5 31.2 29 31.1 30.1 30.2 31.8 29.8 32.6 29.1 36 27.9ZM57.4 27 57.5 27.5 58.9 27.5 61.4 27.1 63.8 27.2 65.6 27.9 66 27.8 66 27.2 65.6 26.9 63 26 59 26.1ZM76.4 26.4 76.4 26.5 77.8 26.5 78.9 27 79.4 27 81.8 28.1 81.6 27.4 80.9 26.6 79.5 26 77.8 25.8 76.9 26ZM42.9 27.9 43.4 27.9 45.1 27.1 45.9 27.1 48 26.6 50.2 26.8 51.4 27.1 52.5 27.1 52.5 26.8 50.2 25.6 48.6 25.5 47.4 25.6 46.8 25.4 43.2 27 42.9 27.4ZM35.4 25.2 34.4 25.1 33.5 25.4 32.6 25.9 31.9 26 31.4 26.4 30 26.6 28.8 27.2 28.5 27.6 29.6 27.5 31.9 26.6 34.6 26 35.1 25.8ZM52 24.1 50.2 23.4 49.4 23.5 49 23.2 47.4 23.2 46.9 23.5 44.4 24 42.9 25 42.8 25.2 42.9 25.5 43.6 25.5 47.5 24.5 48.9 24.4 50.4 24.5 51.1 24.9 51.8 24.9 52.1 24.6ZM58.2 22.9 58.2 23.1 59.6 24.1 61.8 24.1 64.6 24.6 65.8 24.5 64.5 23.9 63.6 23.9 62.1 23.4 61.5 23.4 59.8 22.8ZM51.5 22.1 51.1 21.6 50.8 21.5 46.4 21.6 44.6 21.9 43.5 22.2 43.1 22.6 43.1 23.1 44.2 23.2 45.6 22.6 47.4 22.5 47.8 22.2 48.9 22.4 49.6 22.2 50.5 22.5 51.5 22.5ZM28.6 19.1 28.2 19.5 28.2 20.5 28.8 22 30.1 22.6 30.9 22.4 31.4 21.9 31.5 21.1 31.9 20.5 31.8 20 30.9 19.6 30.6 19.8 30.5 20.8 30 21 29.5 20.6 29.5 20.1 30 19.9 30.1 19.5 29.5 19.1ZM32.5 18 31.8 17.6 31.2 17.6 30.5 17.2 29.2 17 27.6 17.2 26.4 18.1 25.8 19.2 26 21.1 27 23.4 28.5 24.4 28.5 24.6 28 25 27.1 25 26.9 25.6 27 26 30 25.4 31 24.9 31.8 24.8 32.9 24.1 34 24 35 23.4 35 23.2 34.2 23.4 33.8 23 34 22.4 34 20.5 33.4 18.9ZM28.1 18.1 30.1 18.2 31.1 18.6 31.9 18.6 32.5 19.1 32.9 20 33 21.6 32.1 22.9 31.2 23.6 30 24 29.2 23.4 28.2 23 27.4 22.1 27.4 21.5 27 20.6 27 19.4ZM32.9 16.2 32.4 15.8 30 15 27.4 15.2 25.6 16.2 25.1 16.8 24.9 17.2 24.9 17.8 25.5 17.1 27.2 16.1 29.5 15.9 30.4 16 32 16.6 32.9 16.6ZM60.2 15.8 59.4 17 59.4 18.5 59.6 19 59.8 20 58.6 20.2 58.1 20.9 58.1 21.2 59.9 22 62 22.1 63.1 22.5 64.4 22.4 65.4 22.8 66.4 22.8 66.5 22.6 66.4 22.2 65.8 22 65.1 22.1 64.9 21.6 65.8 21.4 66.2 20.9 66.8 20 66.6 19.6 65.5 20.6 64.8 20.9 63.9 20.6 63.2 21.2 61.6 20.9 61.1 20.4 61.4 19.9 63.6 19.8 64.5 19.9 65 19.5 65.5 18.6 65.5 16.9 64.8 15.8 62.9 14.9 61.6 15ZM60.6 17.5 60.9 16.9 61.5 16.1 61.8 16 63.1 16.1 64.1 16.9 64 17.2 64.4 17.8 64.4 18.5 64.1 18.8 62.8 18.9 62.4 18.5 62.4 18.2 62.8 17.9 63.1 17.9 63.2 17.6 63.1 17.2 62.8 17.2 62.5 17.8 61.8 17.6 61.6 18.5 60.9 19.1 60.6 18.8ZM58.8 14.5 58.9 14.9 59.9 14.9 60.8 14.2 61.4 14.2 62 13.9 64 14 65.6 15 66.9 16.4 67.2 16.2 67.2 15.4 67 14.9 65.8 13.6 64.1 12.9 62 12.6 60.8 13 59.4 13.8ZM45.4 12.9 45.8 13.9 46.5 14.2 47.4 14.1 47.6 13.2 47.1 12.1 46 12.4ZM47.9 9.9 45.8 10.1 44.1 11.5 43.6 12.8 43.6 14.4 43.8 14.8 44.8 15.9 44.6 16.4 43.8 16.2 42.5 15 42.4 14.5 42.1 14.4 42.4 15 42.2 16.1 42.5 16.6 43.5 17.5 43 17.9 42.6 17.9 42.5 18.4 42.8 18.6 43.9 18.8 44.5 19.1 44.2 19.6 43 20.1 43.1 20.8 45.1 20.5 46.4 20 48.9 20 49 19.9 50.9 20 51.2 19.8 51.4 19.4 51.2 19.1 49.6 18.8 49.2 18.5 48.8 18.6 47.8 18.4 45.8 18.5 44.5 18 44 18 43.5 17.5 43.8 17.1 45.1 16.8 45.6 17.2 47.4 17 47.9 17.5 49 18.1 49.6 17.8 50.9 17.6 51.5 17.4 51.5 16.9 50.5 16.5 50.6 15.9 51.2 15.4 51.2 14.9 51 14.9 50.9 15.5 50.4 15.9 50.4 16.2 50 16.6 48.9 17.1 47.9 17 48 16.6 49.1 15.8 50.2 13.9 50 13.2 50.2 12.5 50.1 12 48.8 10.4ZM47.2 10.9 48.2 11.6 48.9 12.9 48.9 13.6 48.1 15 46.4 15.5 45.4 15 44.6 13.8 44.6 13.2 45 12.4 45.8 11.6ZM50.8 9.8 49.6 8.5 48.1 7.5 46.4 7.4 45.8 7.8 45.4 7.8 43.4 9.2 41.9 11.4 41.8 12.6 42 13.4 42.2 13.2 42.5 12.1 43.1 11 44.8 9.4 45.6 8.9 46.5 8.6 47.5 8.6 49 9.4 50.9 10.8Z',r:1,
  s:'M56 0 H100 V100 H46 C60 80 62 40 56 0 Z',w:.45,hs:2.1,l:[]};
TH_('charcoal','dark','Cormorant Garamond',{sc:'charcoal',en:'smoke',wp:'charcoal'});
ACCENT['sect/adepts']='charcoal';GLYPH.adepts='palm';CREST.adepts='#8B63D6';HOLD_OF.charcoal=750;
SCENES.charcoal=function(){return sil('palm','s-palm-1')+sil('palm','s-palm-2');};
TEX_SC.charcoal='paper';DUSTY.charcoal=1;
GRADE.charcoal=[['140,92,220',.15,88,96,60],['70,50,120',.14,4,4,54],['150,140,170',.07,50,40,56]];
HAZE.charcoal=[[120,90,180],[70,66,90]];
WGRADE.charcoal=['150,110,230','60,40,110'];
function violetFlame(P,Wd){var s=flameStrip(P,Wd),m={'#FFB040':'#C9A2FF','#F06A1A':'#8A45F0','#B8260A':'#5420B8','#6A1005':'#260A66','#FFFBE0':'#FBF6FF','#FFD670':'#DDBEFF','#FF9A30':'#A566FF','#140603':'#08050F','#3A1206':'#1C1038','#FF8A30':'#8F50F5','#FFD27A':'#E6CFFF'};
  var h=s.innerHTML.replace(/#[0-9A-F]{6}/g,function(c){return m[c]||c;}).replace(/id="fl([OICG])"/g,'id="vf$1"').replace(/url\(#fl/g,'url(#vf').replace(/url\(&quot;#fl/g,'url(&quot;#vf');
  s.innerHTML=h;return s;}
WIPES.charcoal=function(W,fn){var Wd=innerWidth,H=innerHeight,ph=TOUCH||Wd<600,D=1900,inA=[],outA=[];
  var box=dv(W,'inset:0;overflow:hidden;opacity:0;background:#CFC7B8');
  var pap=dv(box,'inset:-3%;tex:paper;background:radial-gradient(ellipse at 42% 36%,#E9E2D3,#D3CABA 58%,#B3A996)');
  /* холст: штрихи ложатся зерном, по зубу бумаги */
  var cv=document.createElement('canvas');cv.width=Wd;cv.height=H;cv.style.cssText='position:absolute;left:0;top:0;width:100%;height:100%';box.appendChild(cv);var cx=cv.getContext('2d');
  var tooth=document.createElement('canvas');tooth.width=tooth.height=220;
  var gr=dv(box,'inset:0;opacity:.5;mix-blend-mode:screen;background:url('+(function(){var t=tooth.getContext('2d'),im=t.createImageData(220,220);for(var i=0;i<im.data.length;i+=4){var v=Math.random();im.data[i]=196;im.data[i+1]=188;im.data[i+2]=176;im.data[i+3]=v<.16?190:v<.4?70:0;}t.putImageData(im,0,0);return tooth.toDataURL();})()+')');
  var BW=Math.max(40,Math.min(84,Wd*.07)),ST=[];
  /* проходы: крупная диагональная штриховка, встречная, затем растушёвка до черноты */
  function pass(ang,gap,t0,t1,w,al){var c=Math.cos(ang),s=Math.sin(ang),R=Math.hypot(Wd,H)/2+BW,n=Math.ceil(2*R/gap);
    for(var i=0;i<=n;i++){var o=-R+i*gap+rn(-gap*.16,gap*.16),L=R*rn(.92,1.05),fl=i%2?1:-1,a=t0+(t1-t0)*i/(n+1);
      ST.push({x0:Wd/2+c*-L*fl-s*o,y0:H/2+s*-L*fl+c*o,x1:Wd/2+c*L*fl-s*(o+gap*.7),y1:H/2+s*L*fl+c*(o+gap*.7),a:a,b:a+(t1-t0)*1.7/(n+1),w:w*rn(.86,1.14),al:al,b0:rn(-9,9),p:0});}}
  pass(-.72,BW*.8,.1,.56,BW*1.02,.5);pass(.5,BW*.95,.42,.8,BW*1.15,.55);pass(-.2,BW*1.05,.66,.95,BW*1.5,.72);
  /* мягкие пятна угля: к краю сходят на нет, внутри продольные прочёсы и зерно; несколько вариантов, чтобы штрих не повторялся */
  var BR=[];for(var bi=0;bi<5;bi++){var br=document.createElement('canvas');br.width=br.height=160;(function(b){var g0=b.createRadialGradient(80,80,10,80,80,80);g0.addColorStop(0,'rgba(13,11,16,.95)');g0.addColorStop(.55,'rgba(13,11,16,.7)');g0.addColorStop(1,'rgba(13,11,16,0)');b.fillStyle=g0;b.fillRect(0,0,160,160);
    b.globalCompositeOperation='destination-out';for(var i=0;i<9;i++){b.globalAlpha=rn(.12,.5);b.fillRect(0,rn(0,160),160,rn(.6,3.4));}
    b.globalAlpha=1;for(var j=0;j<420;j++){b.globalAlpha=rn(.2,.9);b.fillRect(rn(0,160),rn(0,160),rn(.6,2.6),rn(.6,2.2));}})(br.getContext('2d'));BR.push(br);}
  /* зуб бумаги вычитается из каждого прохода в координатах листа, а не штриха */
  function seg(S,k){if(k<=S.p)return;var n=Math.max(1,Math.ceil((k-S.p)*Math.hypot(S.x1-S.x0,S.y1-S.y0)/(S.w*.3))),an=Math.atan2(S.y1-S.y0,S.x1-S.x0),nx=-Math.sin(an),ny=Math.cos(an);
    for(var i=1;i<=n;i++){var q=S.p+(k-S.p)*i/n,wb=Math.sin(q*9+S.b0)*S.w*.07+Math.sin(q*Math.PI)*S.b0*1.6,x=S.x0+(S.x1-S.x0)*q+nx*wb,y=S.y0+(S.y1-S.y0)*q+ny*wb,pr=.72+.28*Math.sin(q*7+S.b0*2),h=S.w*(.82+.18*pr);
      cx.save();cx.translate(x,y);cx.rotate(an+rn(-.05,.05));cx.globalAlpha=S.al*pr*.62;cx.drawImage(BR[(Math.random()*5)|0],-S.w*.6,-h/2*1.25,S.w*1.2,h*1.25);cx.restore();}S.p=k;}
  var full=false;function solid(){if(full)return;full=true;ST.forEach(function(S){seg(S,1);});cx.globalAlpha=.8;cx.fillStyle='#0C0A10';cx.fillRect(0,0,Wd,H);cx.globalAlpha=1;}
  var t0=0,DA=D*TSc,dust=0;function draw(now){if(full||!cv.isConnected)return;if(!t0)t0=now;var k=Math.min(1,(now-t0)/DA);
    ST.forEach(function(S){if(k>S.a)seg(S,Math.min(1,(k-S.a)/(S.b-S.a)));});
    if(k>.72){var v=Math.min(1,(k-.72)/.24);if(v-dust>.05){cx.globalAlpha=.11;cx.fillStyle='#0C0A10';cx.fillRect(0,0,Wd,H);cx.globalAlpha=1;dust=v;}}
    if(k<1)requestAnimationFrame(draw);else solid();}
  requestAnimationFrame(draw);
  /* растушёвка пальцами и ладонь, стёртая в черноте */
  var Z=Math.min(ph?250:330,H*.44),glow=dv(box,'left:50%;top:47%;width:'+(Z*2.2).toFixed(0)+'px;height:'+(Z*2.2).toFixed(0)+'px;margin:'+(-Z*1.1).toFixed(0)+'px 0 0 '+(-Z*1.1).toFixed(0)+'px;background:radial-gradient(circle,rgba(150,105,240,.34),rgba(96,64,170,.14) 42%,rgba(0,0,0,0) 68%);opacity:0');
  var g=glyph(W,'palm','#D9CEEE','#CFC3E6',Z);box.appendChild(g);g.style.top='47%';g.style.setProperty('--gd','900ms');
  inA.push([box,[{opacity:0},{opacity:1}],320,'ease-out'],[pap,[{transform:'scale(1.03) rotate(-.4deg)'},{transform:'none'}],D,'ease-out'],[gr,[{opacity:.5},{opacity:.42,offset:.6},{opacity:.09}],D,'ease-in-out'],
    [glow,at([{opacity:0,transform:'scale(.8)'},{opacity:1,transform:'none'}],D*.68,D+300),D+300,'ease-out'],
    [g,at([{opacity:0,transform:'scale(1.1) rotate(-3deg)',filter:'blur(5px)'},{opacity:1,transform:'scale(.985) rotate(-3deg)',filter:'blur(0px)',offset:.93},{opacity:1,transform:'scale(1) rotate(-3deg)',filter:'blur(0px)'}],D*.7,D+300),D+300,'cubic-bezier(.2,.7,.3,1)']);
  /* угольная крошка сыплется из-под штрихов */
  for(var i=0;i<(ph?14:26);i++){var z=rn(1.5,4),e=dv(box,'left:'+rn(0,Wd).toFixed(0)+'px;top:'+rn(-10,H*.7).toFixed(0)+'px;width:'+z.toFixed(1)+'px;height:'+(z*rn(.7,1.3)).toFixed(1)+'px;border-radius:40%;background:#17131C;opacity:0');
    inA.push([e,at([{opacity:0,transform:'none'},{opacity:.9,offset:.25},{opacity:0,transform:'translate('+rn(-26,26).toFixed(0)+'px,'+rn(80,220).toFixed(0)+'px) rotate('+rn(-200,200).toFixed(0)+'deg)'}],rn(120,D*.6),D),D,'ease-in']);}
  inA=inA.concat(motes(box,ph?10:18,D+300,[Wd*.2,H*.2,Wd*.8,H*.8],'rgba(206,184,250,.8)'));
  micro(glow,[{opacity:1},{opacity:.72}],1500,(D+300)*TSc,{dir:'alternate'});
  micro(g,[{transform:'scale(1) rotate(-3deg)'},{transform:'scale(1.012) rotate(-2.6deg)'}],1700,(D+300)*TSc,{dir:'alternate'});
  /* уход: фиолетовое пламя */
  var fl=violetFlame(W,Wd),FB=fl._base;fl.style.opacity=0;fl.style.transform='translateY(100vh)';
  var D2=950,s0=0,DB=D2*TSc,tick=dv(W,'width:0;height:0');
  function burn(now){if(!box.isConnected)return;if(!s0)s0=now;var q=Math.min(1,(now-s0)/DB),k=q<.5?2*q*q:1-Math.pow(-2*q+2,2)/2,y=H*(1-k);
    box.style.clipPath='inset(0 0 '+(k*100).toFixed(2)+'% 0)';fl.style.transform='translateY('+(y-FB).toFixed(1)+'px)';fl.style.opacity=k<.93?1:(1-k)*14;if(q<1)requestAnimationFrame(burn);}
  outA=[[tick,[{opacity:0},{opacity:1}],D2+20,'linear']].concat(sparks(W,Math.round(Wd/20),D2+260,{t:function(){return rn(.06,.8);},y:function(t){return H*(1-t*1.1);},r0:.05,r1:.2,big:4,c:'#E2CCFF',g:'rgba(140,80,255,.85)'}));
  return seq(inA,function(){solid();fn();requestAnimationFrame(burn);},outA);};
Object.keys(WIPES).forEach(function(k){if(k==='folder'||k==='journal'||k==='fade')return;var f=WIPES[k],P=WGRADE[k]||WAMB[k]||['230,200,150','90,90,140'];WIPES[k]=function(W,fn,pt){var s=f(W,fn,pt);
  try{var C=dv(W,'inset:0;pointer-events:none;opacity:0;z-index:6'),va=k==='ribbons'?.1:.34;
    var G=dv(C,'inset:-4%;background:radial-gradient(circle at 6% 10%,rgba('+P[0]+',.17) 0,rgba('+P[0]+',0) 62vmax),radial-gradient(circle at 94% 92%,rgba('+P[1]+',.2) 0,rgba('+P[1]+',0) 66vmax),radial-gradient(ellipse at 50% 46%,rgba(0,0,0,0) 54%,rgba(0,0,0,'+va+'))');
    /* свет дышит и чуть плывёт */
    if(!RM)G.animate([{opacity:.78,transform:'translate3d(0,0,0) scale(1)'},{opacity:1,transform:'translate3d(1.2%,-1%,0) scale(1.03)'}],{duration:2600,direction:'alternate',iterations:Infinity,easing:'ease-in-out'});
    /* пылинки в свету: мелкие резкие и крупные размытые, у каждой свой путь и срок */
    for(var i=0,n=innerWidth<600?10:18;i<n;i++){var big=Math.random()<.28,z=big?rn(6,11):rn(1.6,3.2),c=P[i%2],d=rn(2600,5400);
      var m=dv(C,'left:'+rn(2,98).toFixed(1)+'%;top:'+rn(6,96).toFixed(1)+'%;width:'+z.toFixed(1)+'px;height:'+z.toFixed(1)+'px;border-radius:50%;opacity:0;background:radial-gradient(circle,rgba('+c+','+(big?.2:.8)+') 0,rgba('+c+',0) 70%)');
      m.animate([{transform:'translate3d(0,0,0)',opacity:0},{opacity:1,offset:.3},{opacity:.8,offset:.7},{transform:'translate3d('+rn(-28,28).toFixed(0)+'px,'+rn(-36,-8).toFixed(0)+'px,0)',opacity:0}],{duration:d,delay:-rn(0,d),iterations:Infinity,easing:'linear'});}
    C.animate([{opacity:0},{opacity:1}],{duration:420*TSc,delay:140*TSc,easing:EZ['ease-in'],fill:'forwards'});
    var iv=setInterval(function(){if(!C.isConnected){clearInterval(iv);return;}if(s.called||s.done){clearInterval(iv);
      setTimeout(function(){try{C.animate([{opacity:1},{opacity:0}],{duration:320*TSc,easing:EZ['ease-out'],fill:'forwards'});}catch(e){}},s.done?0:HOLDc);}},40);
    /* медленный наезд камеры на всю сцену */
    if(k!=='subway'&&!TOUCH){var cam=W.animate([{transform:'scale(1)'},{transform:'scale(1.022)'}],{duration:5200,easing:'cubic-bezier(.3,0,.4,1)',fill:'forwards'});s.promise.then(function(){try{cam.cancel();}catch(e){}});}
  }catch(e){}return s;};});

/* частицы: глубина в три плана, свечение спрайтами, цвет углей меняется с высотой, боке на переднем плане */
var SPR={};function sprite(rgb,soft){var k=rgb+'|'+soft;if(SPR[k])return SPR[k];var c=document.createElement('canvas');c.width=c.height=64;var g=c.getContext('2d'),r=g.createRadialGradient(32,32,0,32,32,32);
  r.addColorStop(0,'rgba('+rgb+',1)');r.addColorStop(soft?.12:.22,'rgba('+rgb+','+(soft?.5:.85)+')');r.addColorStop(.5,'rgba('+rgb+',.16)');r.addColorStop(1,'rgba('+rgb+',0)');g.fillStyle=r;g.fillRect(0,0,64,64);return SPR[k]=c;}
var HEAT=[[255,244,204],[255,196,96],[250,128,44],[214,58,30],[120,24,26]];
function heat(t){t=Math.max(0,Math.min(.999,t))*(HEAT.length-1);var i=Math.floor(t),f=t-i,A=HEAT[i],B=HEAT[i+1];return [0,1,2].map(function(j){return Math.round(A[j]+(B[j]-A[j])*f);}).join(',');}
var spawn2=spawn;spawn=function(kind,init){var p=spawn2(kind,init);if(!p)return p;p.c=Math.random();p.tw=Math.random()*6.28;
  if(kind==='embers'||kind==='sparks'){p.h0=Math.random()*.35;p.bk=p.z>.93;}
  if(kind==='ash')p.bk=p.z>.94;
  return p;};
draw=function(dt){dt=Math.max(0,dt||0);var g=FX.ctx,W=innerWidth,H=innerHeight;g.clearRect(0,0,W,H);
  var tn=performance.now(),wind=Math.sin(tn*.00035)*.34+Math.sin(tn*.0011)*.12;
  var em=FX.kind==='embers'||FX.kind==='sparks';if(em)g.globalCompositeOperation='lighter';
  FX.parts.forEach(function(p,i){
    if(FX.kind==='ash'){p.ph+=.02*dt;p.rot+=.012*dt;p.tw+=.03*dt;p.y+=p.vy*dt;p.x+=(Math.sin(p.ph)*.35+Math.sin(p.ph*.37)*.2+wind*(.4+p.z))*dt;
      if(p.snow){var R=p.bk?p.r*7:p.r*2.2,a=(p.bk?.16:.5+p.z*.4)*(.8+.2*Math.sin(p.tw));g.globalAlpha=a;g.drawImage(sprite(p.c<.5?'226,238,255':'255,246,230',p.bk),p.x-R,p.y-R,R*2,R*2);g.globalAlpha=1;}
      else{var w=p.c<.33?'96,84,74':p.c<.66?'70,66,66':'58,62,72',sq=.35+.65*Math.abs(Math.cos(p.rot*1.3));g.save();g.translate(p.x,p.y);g.rotate(p.rot);
        g.fillStyle='rgba('+w+','+(.28+p.z*.34).toFixed(2)+')';g.beginPath();g.ellipse(0,0,p.r*1.4,p.r*.7*sq,0,0,6.283);g.fill();
        g.fillStyle='rgba(214,190,160,'+(.1+p.z*.14).toFixed(2)+')';g.beginPath();g.ellipse(-p.r*.3,-p.r*.12*sq,p.r*.7,p.r*.22*sq,0,0,6.283);g.fill();g.restore();}
      if(p.y>H+16)FX.parts[i]=spawn('ash');}
    else if(em){var sp=FX.kind==='sparks';p.ph+=.03*dt;p.tw+=.11*dt;var ox=p.x,oy=p.y;p.x+=(p.vx+Math.sin(p.ph)*.25+Math.sin(p.ph*2.3)*.08+wind*.5)*dt;p.y+=p.vy*(sp?1.8:1)*dt;
      var t=Math.min(1,p.h0+(1-p.y/H)*(sp?.95:.8)),col=heat(t),fl=.55+.45*Math.abs(Math.sin(p.tw)),a2=(.35+.6*p.z)*fl*(1-t*.5);
      if(p.bk){var Rb=p.r*14;g.globalAlpha=.1*fl;g.drawImage(sprite(heat(t*.7+.2),1),p.x-Rb,p.y-Rb,Rb*2,Rb*2);}
      else{var tx=p.x-(p.x-ox)*9,ty=p.y-(p.y-oy)*9,lg=g.createLinearGradient(p.x,p.y,tx,ty);lg.addColorStop(0,'rgba('+col+','+(a2*.6).toFixed(2)+')');lg.addColorStop(1,'rgba('+heat(Math.min(1,t+.3))+',0)');
        g.globalAlpha=1;g.strokeStyle=lg;g.lineWidth=p.r*.9;g.lineCap='round';g.beginPath();g.moveTo(p.x,p.y);g.lineTo(tx,ty);g.stroke();
        var Rg=p.r*(4.2+2*fl);g.globalAlpha=a2;g.drawImage(sprite(col,0),p.x-Rg,p.y-Rg,Rg*2,Rg*2);
        g.globalAlpha=Math.min(1,a2*1.2);g.fillStyle='rgb('+heat(t*.5)+')';g.beginPath();g.arc(p.x,p.y,p.r*.55,0,6.283);g.fill();}
      g.globalAlpha=1;if(p.y<-20)FX.parts[i]=spawn(FX.kind);}
    else{p.y+=p.v*dt;p.x-=(p.v*.18-wind*1.1)*dt;var warm=p.c<.2,rc=warm?'236,176,96':p.z<.4?'120,140,176':'176,198,232',a3=.06+p.z*.2;
      var rg=g.createLinearGradient(p.x,p.y,p.x+p.l*.18,p.y-p.l);rg.addColorStop(0,'rgba('+rc+','+(a3*1.5).toFixed(2)+')');rg.addColorStop(1,'rgba('+rc+',0)');
      g.strokeStyle=rg;g.lineWidth=.5+p.z*1;g.lineCap='round';g.beginPath();g.moveTo(p.x,p.y);g.lineTo(p.x+p.l*.18,p.y-p.l);g.stroke();
      if(p.y>p.gy){if(p.z>.45&&SPL.length<40)SPL.push({x:p.x,y:p.y,t:0,z:p.z,c:rc});FX.parts[i]=spawn('rain');}}
  });
  g.globalCompositeOperation='source-over';
  if(FX.kind==='rain'){for(var j=SPL.length-1;j>=0;j--){var s=SPL[j];s.t+=.06*dt;if(s.t>=1){SPL.splice(j,1);continue;}var q=1-s.t;
    g.strokeStyle='rgba('+s.c+','+(q*.3).toFixed(2)+')';g.lineWidth=.8;g.beginPath();g.ellipse(s.x,s.y,2+s.t*9*s.z,.8+s.t*2.4*s.z,0,0,6.283);g.stroke();
    g.strokeStyle='rgba('+s.c+','+(q*.16).toFixed(2)+')';g.beginPath();g.ellipse(s.x,s.y,1+s.t*5*s.z,.4+s.t*1.3*s.z,0,0,6.283);g.stroke();
    g.fillStyle='rgba('+s.c+','+(q*.5).toFixed(2)+')';for(var d=-1;d<=1;d+=2){g.beginPath();g.arc(s.x+d*s.t*6*s.z,s.y-Math.sin(s.t*3.14)*7*s.z,.7,0,6.283);g.fill();}}}
  else if(SPL.length)SPL.length=0;};

/* ── v2.34: шторки без мигания на телефоне ──
   Фактуры и дымка были SVG-шумом (feTurbulence): браузер растрирует такую картинку под плотность экрана, на телефоне
   втрое, и не всегда успевает — тогда участок шторки пропадает и видна заметка. Шум один раз переводится в PNG-плитку
   (крупный шум в 1×, мелкое зерно в 2×), рисунок тот же. Пока идёт шторка, анимации фона под ней стоят. */
var TOUCH=false;try{TOUCH=matchMedia('(pointer:coarse)').matches||innerWidth<700;}catch(e){}
function hazeBg(Hz){var k='hz'+Hz[0].join('.')+'_'+Hz[1].join('.');return TXC[k]||(TXC[k]=NZ2({a:Hz[0],b:Hz[1],f:.0016,o:2,q:2,k:1.7,c:-.66,s:1400,seed:40}));}
var TXR={},TXQ=[],TXOLD={};
/* уже построенный фон страницы тоже переходит на PNG, по мере готовности плиток */
function texSwap1(k){var o={};o[k]=TXOLD[k];var T=TXOLD;TXOLD=o;texSwap();TXOLD=T;}
function texSwap(){try{var ks=Object.keys(TXOLD);if(!ks.length)return;[].forEach.call(document.querySelectorAll('#rdDeco *'),function(e){var g=e.style.background;if(!g||g.indexOf('svg+xml')<0)return;
  ks.forEach(function(k){var a=TXOLD[k].slice(4,TXOLD[k].indexOf('") 0 0/')+1),b=TXC[k].slice(4,TXC[k].indexOf('") 0 0/')+1);if(g.indexOf(a)>=0)g=g.split(a).join(b);});e.style.background=g;});}catch(e){}}
function texPng(key,done){var v=TXC[key],m=v&&/^url\("data:image\/svg\+xml,([^"]+)"\) 0 0\/(\d+)px (\d+)px$/.exec(v);if(!m||TXR[key]){done();return;}TXR[key]=1;
  var sz=+m[2],k=sz<=320?Math.min(2,window.devicePixelRatio||1):1,img=new Image(),fin=false,end=function(){if(!fin){fin=true;done();}};
  img.onload=function(){try{var c=document.createElement('canvas');c.width=c.height=Math.round(sz*k);c.getContext('2d').drawImage(img,0,0,c.width,c.height);
      c.toBlob(function(b){try{if(b){TXOLD[key]=v;}if(b)TXC[key]='url("'+URL.createObjectURL(b)+'") 0 0/'+sz+'px '+sz+'px';}catch(e){}end();},'image/png');}catch(e){end();}};
  img.onerror=end;setTimeout(end,4000);img.src='data:image/svg+xml,'+m[1];}
function texWarm(){try{Object.keys(TEX).forEach(function(n){try{TEX[n]();}catch(e){}});Object.keys(HAZE).forEach(function(n){hazeBg(HAZE[n]);});
    Object.keys(CREST).forEach(function(n){var cc=C3(CREST[n]);if(cc)hazeBg([cc.slice(0,3),tone(cc,-40,0,-.04)]);});}catch(e){}
  TXQ=Object.keys(TXC);(function next(){var key=TXQ.shift();if(!key)return;texPng(key,function(){if(TXOLD[key])texSwap1(key);setTimeout(next,0);});})();}
setTimeout(texWarm,700);
/* шторка идёт: фон под ней не анимируется, движок и видеопамять заняты только шторкой */
var WIPING=0;
Object.keys(WIPES).forEach(function(k){var f=WIPES[k];WIPES[k]=function(W,fn,pt){var s=f(W,fn,pt),on=true;WIPING++;ROOT.classList.add('rd-wiping');
  var off=function(){if(!on)return;on=false;if(--WIPING<=0){WIPING=0;ROOT.classList.remove('rd-wiping');}};
  try{s.promise.then(off,off);var f0=s.finish;s.finish=function(){off();return f0.apply(this,arguments);};}catch(e){off();}return s;};});
/*ART-END*/
var WIPE_OF={alley:'blood',home:'ash',eden:'curtain',dossier:'folder',chronicle:'ink',vitrine:'vitrine',city:'subway',heraldry:'banner',reference:'dots',gallery:'brush',grimoire:'page',riot:'flag',ward:'ribbons',reading:'leaves'};
WIPE_OF.leech='bonds'; /* v2.41 — «Кровавая пиявка» */
WIPE_OF.charcoal='charcoal'; /* v2.48 — «Адепты Хаоса» */
var lastNav=0;
function wipeKind(href){
  var to=routeKey(href),kt=kindOf(href),kf=kindOf();
  if(running.length&&Date.now()-lastNav<700)return null;
  if(kt==='home'&&kf!=='home')return 'ash';
  if(kt==='note'&&(kf==='home'||kf==='list')&&ROOT.getAttribute('data-ui')==='grim'&&/^person\//.test(normH(href)))return 'journal';
  if(kt==='note'&&(kf==='home'||kf==='list')&&to&&WIPE_OF[to]){var ov=OVR[normH(href)];return ov&&ov.wp?ov.wp:WIPE_OF[to];}
  return null;}
function div(W,st){var d=document.createElement('div');d.style.cssText='position:absolute;'+st;W.appendChild(d);return d;}
var GLYPH_IMG={};
function glyph(W,name,col,fill,size){var g=div(W,'');
  if(GLYPH_IMG[name]){g.className='glyph silimg-'+name;if(size){var y=Math.round(size*.82);g.style.width=g.style.height=y+'px';g.style.margin=(-y/2)+'px 0 0 '+(-y/2)+'px';g.style.backgroundSize='contain';}}
  else if(GART[name]){g.className='glyph gx';var dk=isDark(col);
    g.innerHTML=engrave(name,col,fill||(dk?'rgba(40,20,10,.08)':'#120B0D'));
    var z=size||150;g.style.width=g.style.height=z+'px';g.style.margin=(-z/2)+'px 0 0 '+(-z/2)+'px';
    if(!dk)g.style.filter='drop-shadow(0 0 9px '+col+'66) drop-shadow(0 5px 12px rgba(0,0,0,.65))';}
  else{g.className='glyph sil-'+name;g.style.background=col;}
  g.style.opacity=0;return g;}
var running=[];
function seq(inA,fn,outA){
  var st={anims:[],fn:fn,done:false,called:false,finish:null};
  function call(){if(st.called)return;st.called=true;try{fn();}catch(e){}}
  function play(list){return Promise.all(list.map(function(x){var a=x[0].animate(x[1],{duration:x[2]*TSc,easing:EZ[x[3]]||x[3],fill:'forwards'});st.anims.push(a);return a.finished.catch(function(){});}));}
  st.promise=play(inA).then(function(){if(st.done)return;call();return new Promise(function(r){setTimeout(r,HOLDc);});})
    .then(function(){if(st.done)return;return play(outA);});
  st.finish=function(){st.done=true;call();st.anims.forEach(function(a){try{a.cancel();}catch(e){}});};
  return st;
}
function flushWipes(){running.forEach(function(s){s.finish();});running=[];var W=document.getElementById('rdWipe');if(W)W.innerHTML='';}
function wipeTo(href,pt){
  flushWipes();
  var kind=wipeKind(href)||'fade';
  TSc=(kind==='subway'||kind==='fade')?1:1.3;HOLDc=(kind==='subway'||kind==='fade')?60:(HOLD_OF[kind]||250);
  var W=document.getElementById('rdWipe');
  var hid=normH(href).split('/')[1];
  if(W){W.dataset.crest=CLOTH[hid]||CREST[hid]||'#8E3BC4';W.dataset.glyph=GLYPH[hid]||'';W.style.perspective='';W.style.setProperty('--ts',TSc);W.dataset.hid=hid;}
  var go=function(){location.hash=href.replace(/^#/,'');};
  if(RM||!W){go();return;}
  try{var s=WIPES[kind](W,go,pt);running.push(s);
    s.promise.then(function(){var i=running.indexOf(s);if(i>=0)running.splice(i,1);if(!running.length)W.innerHTML='';});
  }catch(e){go();}
}
document.addEventListener('click',function(e){
  if(e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
  var a=e.target.closest&&e.target.closest('a[href^="#/"]');if(!a||a.target)return;
  var href=a.getAttribute('href');if(href===location.hash||('#'+location.hash.replace(/^#/,''))===href)return;
  var kind=wipeKind(href);
  if(!kind)return;
  e.preventDefault();wipeTo(href,{x:e.clientX,y:e.clientY});lastNav=Date.now();
},true);

function init(){
  var d=document.createElement('div');d.id='rdDeco';d.setAttribute('aria-hidden','true');
  var bg=document.getElementById('bgfx');if(bg&&bg.parentNode)bg.parentNode.insertBefore(d,bg.nextSibling);else document.body.insertBefore(d,document.body.firstChild);
  var w=document.createElement('div');w.id='rdWipe';w.setAttribute('aria-hidden','true');document.body.appendChild(w);
  addEventListener('hashchange',function(){setTimeout(decorate,0);});
  try{if(typeof window.route==='function'&&!window.route._rd){var orig=window.route;window.route=function(){var r=orig.apply(this,arguments);setTimeout(decorate,0);return r;};window.route._rd=1;}}catch(e){}
  if(TEST_ONLY){try{var tp=document.createElement('details');tp.id='rdTest';
    tp.innerHTML='<summary>Тест дизайна · '+TEST.length+' примеров</summary><ol>'+TEST.map(function(x){return '<li><a href="#/'+x[0]+'">'+x[1]+'</a> <i>— '+x[2]+'</i></li>';}).join('')+'</ol>';
    document.body.appendChild(tp);}catch(e){}}
  decorate();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
window.RD_TEST={engrave:function(){return engrave.apply(null,arguments);},TH:TH,applyTheme:applyTheme,decorate:decorate,wipeTo:wipeTo,WIPES:WIPES,glyph:glyph,GART:GART};
})();

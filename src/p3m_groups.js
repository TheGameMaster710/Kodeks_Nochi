/* Прототип «Граф групп» v2 для Кодекса Ночи.
   Всё — папки: город › секта › клан › личность › вид связи › личность…
   Заметку открывают кнопкой, только когда нужна подробность. */
var KG=null;
function kgView(box){if(!KG)KG=kgInit();KG(box);}
function kgInit(){
var WEAK=false,PATH=['G:city'],SEL=null,ROOT=null;
function $(s){return ROOT.querySelector(s);}
function plain(s){return String(s||'').replace(/\[\[([^\]|]+)\|([^\]]+)\]\]/g,'$2').replace(/\[\[([^\]]+)\]\]/g,'$1');}

/* ---------- все заметки по имени ---------- */
var CAT={PEOPLE:['person','people'],CLANS:['clan','clans'],SECTS:['sect','sects'],PLACES:['place','places'],DOMAINS:['domain','domains'],
  ITEMS:['item','items'],LORESHEETS:['lore','loresheets'],MERITS:['merit','merits'],PREDATORS:['predator','predators']};
var NOTE={};
Object.keys(CAT).forEach(function(k){(window[k]||[]).forEach(function(e){if(e.see)return;
  var r={name:e.name,cat:CAT[k][1],route:'#/'+CAT[k][0]+'/'+e.id,id:e.id,x:e};
  [e.name].concat(e.aliases||[]).forEach(function(n){if(n&&!NOTE[n])NOTE[n]=r;});});});
var PERSON={};
PEOPLE.forEach(function(p){PERSON[p.name]={name:p.name,clan:p.clan,sect:p.sect,note:NOTE[p.name],dead:p.dead,x:p};});
Object.keys(GHOST_META).forEach(function(n){if(!PERSON[n])PERSON[n]={name:n,clan:GHOST_META[n].clan||''};});
(GHOSTS.people||[]).forEach(function(n){if(!PERSON[n])PERSON[n]={name:n,clan:''};});
function isPerson(n){return !!PERSON[n];}
function person(n){if(PERSON[n])return PERSON[n];var R=NOTE[n];return {name:n,clan:'',note:R,x:R?R.x:null,cat:R?R.cat:null};}
function catOf(n){return isPerson(n)?'people':(NOTE[n]?NOTE[n].cat:null);}
var CATNAME={places:'Локация',domains:'Домен',loresheets:'Событие',items:'Предмет',merits:'Преимущество',predators:'Тип охоты',clans:'Клан',sects:'Секта'};
var CATCOL={places:'#5C8DF0',domains:'#3F9FA8',loresheets:'#E9D7A0',items:'#E0A93A',merits:'#7FE0C4',predators:'#C58AF0'};

/* ---------- статичные группы ---------- */
var G={};
function grp(id,name,o){G[id]=Object.assign({id:id,name:name,kids:[],members:[],chips:[],gm:false,note:null,sub:''},o||{});return G[id];}
function add(g,n){if(n&&g.members.indexOf(n)<0)g.members.push(n);}
function seatHolders(s){return (s.holders||[]).concat(s.holder?[s.holder]:[]);}
grp('city','Нью-Йорк');
var cam=grp('camarilla','Камарилья',{note:'Камарилья',sub:'около 850'});
var ana=grp('anarchs','Анархи',{note:'Анархи',sub:'около 650'});
var det=grp('detroit','Детройт',{sub:'Барон Крейг Мулард'});
G.city.kids=['camarilla','anarchs','gangrel','detroit','cat-places','cat-events','cat-items','cat-mech'];
[['cat-places','Места',['PLACES','DOMAINS']],['cat-events','События',['LORESHEETS']],['cat-items','Вещи',['ITEMS']],['cat-mech','Механика',['MERITS','PREDATORS']]].forEach(function(c){
  var g=grp(c[0],c[1],{sub:'',catg:true});c[2].forEach(function(k){(window[k]||[]).forEach(function(e){if(!e.see)add(g,e.name);});});});
var court=grp('court','Двор',{sub:'должности',assembly:true}),council=grp('council','Совет примогенов',{sub:'примогены кланов',assembly:true});
COURT[0].seats.forEach(function(s){seatHolders(s).forEach(function(n){add(s.tier<4?court:council,n);});});
add(council,'Геката');cam.kids.push('court','council');
CLAN_COURT.forEach(function(c,i){
  var home=c.sect==='Камарилья'?cam:c.sect==='Анархи'?ana:null,head=seatHolders(c.seats[0])[0]||'';
  var id=c.sect==='Вне сект'?'gangrel':('br'+i);
  var dupe=CLAN_COURT.filter(function(d){return d.clan===c.clan&&d.sect===c.sect;}).length>1;
  var g=grp(id,c.sect==='Анархи'?('Ячейка '+c.clan+(dupe?' · '+head.split(' ')[0]:'')):c.clan,{note:c.clan,sub:c.sect==='Вне сект'?'вне сект':''});
  c.seats.forEach(function(s){var h=seatHolders(s);if(h.length)h.forEach(function(n){add(g,n);});else if(s.text)g.chips.push(s.title+': '+s.text);});
  PEOPLE.forEach(function(p){if(p.clan===c.clan&&p.sect===c.sect&&c.sect!=='Вне сект'&&!(c.clan==='Малкавиан'&&c.sect==='Анархи'&&p.name!=='Мэри Таунсвилл'))add(g,p.name);});
  if(home)home.kids.push(id);
});
var ade=grp('adepts','Адепты Хаоса',{sub:'15, кочуют',note:'Адепты Хаоса'});ana.kids.push('adepts');
['Фабио Лекуро','Арслан Ценк','Касатка','Джонатан'].forEach(function(n){add(ade,n);});
['Крейг Мулард','Владимир Марлев','Чарльз Оданго'].forEach(function(n){add(det,n);});
function inAny(n){return Object.keys(G).some(function(id){return G[id].members.indexOf(n)>=0;});}
RELATIONS.forEach(function(r){if(r.type!=='sire')return;Object.keys(G).forEach(function(id){var g=G[id];
  if(g.members.indexOf(r.a)>=0&&!inAny(r.b)&&person(r.b).clan===person(r.a).clan&&!g.kids.length)add(g,r.b);});});

var GLINKS=[
 {a:'camarilla',b:'anarchs',type:'enmity',note:'Вражда за город; с 2012 года открыто объявлен договор о Маскараде'},
 {a:'camarilla',b:'detroit',type:'enmity',note:'Детройт Камарилья проиграла Барону Крейгу Муларду'},
 {a:'anarchs',b:'detroit',type:'other',note:'В 1835 году в городе жила анархическая делегация из Детройта'},
 {a:'adepts',b:'detroit',type:'other',note:'Главная база течения; его глава Владимир Марлев живёт там'},
 {a:'camarilla',b:'adepts',type:'enmity',note:'Ловит их много лет; у Селены Василиу есть список из пятнадцати имён'},
 {a:'camarilla',b:'gangrel',type:'other',note:'Примоген Гангрел сидит в Совете, хотя клан живёт вне сект'}
];
/* тайные группы и связи групп приходят из слоя мастера (GM_KG, p3i_gm.js) */
var GMKEYS=[];
function syncGm(){
  GMKEYS.forEach(function(id){var p=parentOf(id);if(p)G[p].kids=G[p].kids.filter(function(k){return k!==id;});delete G[id];});GMKEYS=[];
  ((window.GM_KG&&GM_KG.groups)||[]).forEach(function(g){if(G[g.id])return;var x=grp(g.id,g.name,{gm:true,sub:g.sub||''});(g.members||[]).forEach(function(n){add(x,n);});
    var p=G[g.parent]?g.parent:'city';G[p].kids.push(g.id);GMKEYS.push(g.id);});}
function allLinks(){return GLINKS.concat(((window.GM_KG&&GM_KG.links)||[]).map(function(l){var o={};for(var k in l)o[k]=l[k];o.gm=true;return o;}));}


/* ---------- связи людей ---------- */
function rels(){
  var out=RELATIONS.filter(gmOk).map(function(r){return {a:r.a,b:r.b,type:r.type,note:r.note||'',noteB:r.noteB||'',gm:!!r.gm};});
  PEOPLE.forEach(function(p){if(p.sire&&!out.some(function(r){return r.type==='sire'&&r.a===p.sire&&r.b===p.name;}))out.push({a:p.sire,b:p.name,type:'sire',note:''});});
  return out;
}
function tiesOf(n){var p=person(n);return ((p.x&&p.x.ties)||[]).filter(gmOk).map(function(s){return typeof s==='string'?{text:s}:{text:s.text||'',gm:!!s.gm};});}
/* обратные ссылки: кто упоминает n первой ссылкой в своих связях */
var BACK=null;
function backOf(n){var out=[];Object.keys(NOTE).forEach(function(src){var R=NOTE[src];if(R.name!==src)return;
  tiesOf(src).forEach(function(t){var m=/^\s*\[\[([^\]|]+)/.exec(t.text);if(!m||m[1].trim()!==n)return;
    out.push({src:src,why:t.text.replace(/^\s*\[\[[^\]]+\]\]\s*—\s*/,''),gm:t.gm});});});return out;}

/* ---------- папки личности: роли ----------
   Папка = роль другого человека (или места) для этой личности. Имена выводятся
   из типа связи, должностей и текста связи; «иное» раскладывается по смыслу. */
var ORDER=['Держатель','Владения','Живут здесь','Бывают здесь','Участники','Владельцы','Ищут','Автор','Носители','Представители','Сир','Потомки','Линия крови','Княгиня','Господин','Кому служит','Правая рука','Свита','Гули','Совет','Двор',
  'Союзники','Сердце','Уважает','Коллеги','Подопечные','Соперники','Враги','Неприязнь','Не доверяет','Пешки','Палач','Казнённые',
  'Наследие','Наследники','Знакомые','Связанные лица','Логово','Бывает','Ищет','Места','События','Вещи','Преимущества','Тип охоты','Не доверяют ему','Уважают его','Неприязнь к нему','Покровители','Кукловод','Творения'];
function inG(id,n){return G[id]&&G[id].members.indexOf(n)>=0;}
function byText(t){t=(t||'').toLowerCase();
  if(/правая рука/.test(t))return 'Правая рука';
  if(/сир его сира|линии крови|линия крови/.test(t))return 'Линия крови';
  if(/казнил|привёл .*приговор|привёл в исполнение/.test(t))return 'Казнённые';
  if(/пешк|использовать как/.test(t))return 'Пешки';
  if(/не доверя|скользк/.test(t))return 'Не доверяет';
  if(/наслед/.test(t))return 'Наследие';
  if(/коллег/.test(t))return 'Коллеги';
  if(/уважа|восхища/.test(t))return 'Уважает';
  if(/презира|глупец|терпеть не может|раздража|ненавид|злит/.test(t))return 'Неприязнь';
  if(/опекает|покровител|по-отцовски|бережёт/.test(t))return 'Подопечные';
  if(/соперни/.test(t))return 'Соперники';
  if(/гул[ья]/.test(t))return 'Гули';
  return null;}
function byPlace(t){t=(t||'').toLowerCase();
  if(/логов|живёт|резиденц|крепость|убежищ|проводит день|дом /.test(t))return 'Логово';
  if(/бывает|почти каждый|заглядывает|ходит сюда|собира/.test(t))return 'Бывает';return 'Места';}
function relRole(r,n){var me=r.a===n,t=r.type,txt=me?r.note:(r.noteB||'');
  if(t==='sire')return me?'Потомки':'Сир';
  if(t==='serve'){var lo=txt.toLowerCase(),other=me?r.b:r.a;
    if(me&&/сделал[аи]? его гул|сделал[аи]? её гул/.test(lo))return 'Гули';   /* связь записана от господина */
    if(me)return (other==='Геката'&&(inG('court',n)||inG('council',n)))?'Княгиня':'Господин';
    if(/правая рука/.test(lo))return 'Правая рука';if(/гул/.test(lo))return 'Гули';
    if(n==='Геката'&&(inG('court',other)||inG('council',other)))return 'Двор';return 'Свита';}
  if(t==='bond')return me?'Господин':'Гули';
  if(t==='love')return 'Сердце';
  if(t==='ally'){var o=me?r.b:r.a;if(o==='Геката'&&(inG('court',n)||inG('council',n)))return 'Княгиня';return 'Союзники';}
  if(t==='enmity')return 'Враги';if(t==='rival')return 'Соперники';
  var o2=me?r.b:r.a,k=byText(txt);
  if(k==='Казнённые'&&!me)k='Палач';
  if(k)return k;
  if(o2==='Геката'&&(inG('court',n)||inG('council',n)))return 'Княгиня';
  if(inG('council',n)&&inG('council',o2))return 'Совет';
  if(inG('court',n)&&inG('court',o2))return 'Двор';
  return 'Знакомые';}
function catRole(c){return c==='places'||c==='domains'?'Места':c==='loresheets'?'События':c==='items'?'Вещи':c==='merits'?'Преимущества':c==='predators'?'Тип охоты':null;}
function tieRole(src,o,why,F){var sc=catOf(src),oc=catOf(o);if(!oc||!sc||oc==='clans'||oc==='sects'||sc==='clans'||sc==='sects')return null;var low=(why||'').toLowerCase();
  if(sc==='people'){
    if(oc==='people'){var k=byText(why);if(!k&&/^(его|её) сир\b/.test(low))k='Сир';if(!k&&/^(его|её) потом/.test(low))k='Потомки';
      if(k)return k;if(o==='Геката'&&(inG('court',src)||inG('council',src)))return 'Княгиня';if(inG('council',src)&&inG('council',o))return 'Совет';return 'Знакомые';}
    if(oc==='places'||oc==='domains')return byPlace(why);if(oc==='items'&&/наслед/.test(low))return 'Наследие';
    if(oc==='items'&&/ищет|охот|нужн|хочет/.test(low))return 'Ищет';return catRole(oc);}
  if(oc==='people'){
    if(sc==='places'||sc==='domains')return /держ|хозя|владе|принадлеж/.test(low)?'Держатель':/живёт|живут|логов|проводит день|резиденц/.test(low)?'Живут здесь':/бывает|заглядыва|ходит|собира|почти каждый/.test(low)?'Бывают здесь':'Связанные лица';
    if(sc==='items')return /написал|создал|нарисовал|автор|сделал/.test(low)?'Автор':/ищет|охот|собира|нужн|хочет/.test(low)?'Ищут':/владе|носит|хранит|принадлеж|купил|держит/.test(low)?'Владельцы':'Связанные лица';
    if(sc==='loresheets')return 'Участники';if(sc==='merits')return /носит|носител|владеет|получил/.test(low)?'Носители':'Связанные лица';if(sc==='predators')return /представит|охотит|кормится|пакетчик|кот\b/.test(low)?'Представители':'Связанные лица';return 'Связанные лица';}
  return catRole(oc);}
var REV={'Логово':'Живут здесь','Бывает':'Бывают здесь','Места':'Связанные лица','События':'Участники','Вещи':'Владельцы','Преимущества':'Носители','Тип охоты':'Представители',
  'Наследие':'Наследники','Ищет':'Ищут','Держатель':'Владения','Живут здесь':'Логово','Бывают здесь':'Бывает','Участники':'События','Владельцы':'Вещи','Ищут':'Ищет','Автор':'Творения',
  'Носители':'Преимущества','Представители':'Тип охоты','Не доверяет':'Не доверяют ему','Уважает':'Уважают его','Неприязнь':'Неприязнь к нему','Подопечные':'Покровители','Правая рука':'Господин',
  'Пешки':'Кукловод','Казнённые':'Палач','Сир':'Потомки','Потомки':'Сир','Княгиня':'Двор','Совет':'Совет','Коллеги':'Коллеги','Соперники':'Соперники','Линия крови':'Линия крови','Знакомые':'Знакомые'};
function personFolders(n){
  var F={};
  function put(role,who,why,gm){if(!role||!who||who===n)return;var f=F[role]||(F[role]={});var e=f[who]||(f[who]={name:who,why:[],gm:true});
    why=plain(why||'');if(why&&e.why.indexOf(why)<0)e.why.push(why);if(!gm)e.gm=false;}
  function has(who){return Object.keys(F).some(function(k){return F[k][who];});}
  if(isPerson(n))rels().forEach(function(r){if(r.a!==n&&r.b!==n)return;var o=r.a===n?r.b:r.a;put(relRole(r,n),o,r.a===n?r.note:(r.noteB||''),r.gm);});
  tiesOf(n).forEach(function(t){var m=/^\s*\[\[([^\]|]+)/.exec(t.text);if(!m)return;var o=m[1].trim(),why=t.text.replace(/^\s*\[\[[^\]]+\]\]\s*—\s*/,'');
    var k=tieRole(n,o,why);if(!k)return;
    if(catOf(o)==='people'&&k==='Знакомые'&&has(o)){Object.keys(F).forEach(function(kk){if(F[kk][o])put(kk,o,why,t.gm);});return;}
    put(k,o,why,t.gm);});
  backOf(n).forEach(function(b){if(has(b.src))return;var f=tieRole(b.src,n,b.why);if(!f)return;
    var rv=REV[f]||catRole(catOf(b.src))||'Связанные лица';if(catOf(b.src)==='people'&&!REV[f])rv='Связанные лица';
    put(rv,b.src,'со стороны «'+b.src+'»: '+b.why,b.gm);});
  return F;}
function rolesSorted(F){return Object.keys(F).sort(function(a,b){var i=ORDER.indexOf(a),j=ORDER.indexOf(b);return (i<0?99:i)-(j<0?99:j);});}

/* ---------- узлы-папки ---------- */
function visible(id){var g=G[id];return g&&(!g.gm||gmOn());}
function deep(id,acc){acc=acc||{};if(!visible(id))return acc;var g=G[id];g.members.forEach(function(n){acc[n]=1;});g.kids.forEach(function(k){deep(k,acc);});return acc;}
function groupsOf(n){return Object.keys(G).filter(function(id){return visible(id)&&G[id].members.indexOf(n)>=0;});}
function parentOf(id){return Object.keys(G).filter(function(k){return G[k].kids.indexOf(id)>=0;})[0];}
function pathTo(id){var p=[id];while(parentOf(p[0]))p.unshift(parentOf(p[0]));return p;}
function canonPath(n){if(!isPerson(n)){var c=catOf(n),cg=c==='places'||c==='domains'?'cat-places':c==='loresheets'?'cat-events':c==='items'?'cat-items':'cat-mech';return ['G:city','G:'+cg,'P:'+n];}
  var g=groupsOf(n).filter(function(id){return !G[id].assembly;})[0]||groupsOf(n)[0];
  return (g?pathTo(g):['city']).map(function(x){return 'G:'+x;}).concat(['P:'+n]);}
function label(key){var t=key.slice(0,2),v=key.slice(2);if(t==='G:')return G[v].name;if(t==='P:')return v;
  return v.split('|')[1];}

function level(){
  var key=PATH[PATH.length-1],t=key.slice(0,2),v=key.slice(2),nodes=[],edges=[],info={chips:[],note:null};
  if(t==='G:'){var cur=G[v];info.chips=cur.chips;info.note=cur.note?NOTE[cur.note]:null;
    cur.kids.filter(visible).forEach(function(k){var g=G[k];
      nodes.push({id:'G:'+k,kind:'group',name:g.name,sub:g.sub,count:Object.keys(deep(k)).length,gm:g.gm,assembly:g.assembly,note:g.note?NOTE[g.note]:null});});
    cur.members.forEach(function(n){nodes.push(personNode(n,groupsOf(n).filter(function(id){return id!==v;}).length));});
    aggregate(nodes,edges,function(id){var x=id.slice(2);return id[0]==='G'?deep(x):(o={},o[x]=1,o);});
    allLinks().forEach(function(l){if(l.gm&&!gmOn())return;var a='G:'+l.a,b='G:'+l.b;if(!nodes.some(function(x){return x.id===a;})||!nodes.some(function(x){return x.id===b;}))return;
      edges.push({a:a,b:b,kind:'link',type:l.type,note:l.note,gm:l.gm});});
  }else if(t==='P:'){var F=personFolders(v),p=person(v);info.note=p.note||null;info.person=v;
    nodes.push({id:'S:'+v,kind:'self',name:v,clan:p.clan,cat:catOf(v),dead:p.dead});
    rolesSorted(F).forEach(function(role){var list=Object.keys(F[role]).map(function(n){return F[role][n];}).filter(function(e){return gmOn()||!e.gm;});
      if(list.length){nodes.push({id:'R:'+v+'|'+role,kind:'rel',name:role,sub:list.length===1?list[0].name:'',count:list.length,gm:list.every(function(e){return e.gm;})});}});
  }else{var pr=v.split('|'),F2=personFolders(pr[0]),L2=F2[pr[1]];info.whyOf=L2;
    Object.keys(L2).forEach(function(n){var e=L2[n];if(e.gm&&!gmOn())return;
      if(catOf(n))nodes.push(personNode(n,0,e));});
  }
  var idx={};nodes.forEach(function(x){idx[x.id]=x;});
  return {key:key,info:info,nodes:nodes,edges:edges,idx:idx};
}
var o;
function noteNode(n,extra,e){var F=personFolders(n),seen={};Object.keys(F).forEach(function(k){Object.keys(F[k]).forEach(function(x){seen[x]=1;});});
  return {id:'P:'+n,kind:'note',name:n,cat:catOf(n),count:Object.keys(seen).length,extra:extra||0,why:e?e.why:null,gm:e?e.gm:false};}
function personNode(n,extra,e){if(!isPerson(n))return noteNode(n,extra,e);var p=person(n),F=personFolders(n),seen={};Object.keys(F).forEach(function(k){Object.keys(F[k]).forEach(function(x){seen[x]=1;});});var cnt=Object.keys(seen).length;
  return {id:'P:'+n,kind:'person',name:n,clan:p.clan,note:p.note,dead:p.dead,count:cnt,extra:extra||0,why:e?e.why:null,gm:e?e.gm:false};}
function aggregate(nodes,edges,membersOf){
  var mem={};nodes.forEach(function(x){if(x.kind!=='leaf')mem[x.id]=membersOf(x.id);});
  function owners(n){return nodes.filter(function(x){return mem[x.id]&&mem[x.id][n];}).map(function(x){return x.id;});}
  var agg={},byId={};nodes.forEach(function(x){byId[x.id]=x;});
  rels().forEach(function(r){owners(r.a).forEach(function(oa){owners(r.b).forEach(function(ob){if(oa===ob)return;
    if(byId[oa].assembly||byId[ob].assembly)return;if(byId[oa].kind!=='group'||byId[ob].kind!=='group')return;var k=oa<ob?oa+'|'+ob:ob+'|'+oa;
    (agg[k]=agg[k]||{a:oa,b:ob,list:[],direct:byId[oa].kind==='person'&&byId[ob].kind==='person'}).list.push(r);});});});
  Object.keys(agg).forEach(function(k){var e=agg[k],c={};e.list.forEach(function(r){c[r.type]=(c[r.type]||0)+1;});
    if(!e.direct&&!WEAK&&e.list.length<2)return;
    var dom=Object.keys(c).sort(function(x,y){return c[y]-c[x];})[0];
    edges.push({a:e.a,b:e.b,kind:e.direct?'direct':'agg',type:dom,count:e.list.length,list:e.list,counts:c});});
}

/* ---------- раскладка и изгиб связей ---------- */
var COL=function(t){return (REL_TYPES[t]||REL_TYPES.other)[1];},TNAME=function(t){return (REL_TYPES[t]||REL_TYPES.other)[0];};
function boxOf(n,PH){var big=n.kind==='group'||n.kind==='rel';var w=big?(PH?Math.max(130,n.name.length*11+30):Math.max(160,n.name.length*11+44)):Math.max(90,n.name.length*7.2+20);
  if(big&&!PH)w=Math.max(w,((n.count||'')+' в заметках · '+(n.sub||'')).length*6.6+24);if(!big&&PH)w=Math.max(110,n.name.length*9.6+22);if(n.kind==='self'){w=Math.max(PH?190:200,n.name.length*(PH?12:10)+40);return {w:w,h:74};}
  var h=big?64:52;return {w:w,h:h};}
function hitsBox(ax,ay,qx,qy,bx,by,B,pad){for(var i=1;i<20;i++){var t=i/20,x=(1-t)*(1-t)*ax+2*(1-t)*t*qx+t*t*bx,y=(1-t)*(1-t)*ay+2*(1-t)*t*qy+t*t*by;
  if(x>B.x-B.w/2-pad&&x<B.x+B.w/2+pad&&y>B.y-B.h/2-pad&&y<B.y+B.h/2+pad)return true;}return false;}
function segCross(p,q){/* число пересечений двух кривых по ломаным из 12 отрезков */
  function pts(e){var a=[];for(var i=0;i<=12;i++){var t=i/12;a.push([(1-t)*(1-t)*e.ax+2*(1-t)*t*e.qx+t*t*e.bx,(1-t)*(1-t)*e.ay+2*(1-t)*t*e.qy+t*t*e.by]);}return a;}
  function x(a,b,c,d){function o(p,q,r){return (q[0]-p[0])*(r[1]-p[1])-(q[1]-p[1])*(r[0]-p[0]);}return o(a,b,c)*o(a,b,d)<0&&o(c,d,a)*o(c,d,b)<0;}
  var A=pts(p),B=pts(q),n=0;for(var i=0;i<12;i++)for(var j=0;j<12;j++)if(x(A[i],A[i+1],B[j],B[j+1]))n++;return n;}
function route(L,PH){var placed=[];
  L.edges.forEach(function(e){var A=L.idx[e.a],B=L.idx[e.b];if(e.kind==='spoke'){e.c={ax:A.x,ay:A.y,bx:B.x,by:B.y,qx:(A.x+B.x)/2,qy:(A.y+B.y)/2};return;}var mx=(A.x+B.x)/2,my=(A.y+B.y)/2,dx=B.x-A.x,dy=B.y-A.y,len=Math.hypot(dx,dy)||1,
    nx=-dy/len,ny=dx/len,best=null;
    [0,50,-50,100,-100,150,-150,210,-210,280,-280].forEach(function(off){
      var c={ax:A.x,ay:A.y,bx:B.x,by:B.y,qx:mx+nx*off*2,qy:my+ny*off*2},cost=Math.abs(off)*.02;
      L.nodes.forEach(function(n){if(n===A||n===B)return;if(hitsBox(c.ax,c.ay,c.qx,c.qy,c.bx,c.by,Object.assign({x:n.x,y:n.y},n.box),12))cost+=40;});
      placed.forEach(function(p){if((p.e.a===e.a&&p.e.b===e.b)||(p.e.a===e.b&&p.e.b===e.a)){if(Math.abs(p.off-off)<60)cost+=30;return;}cost+=segCross(c,p.c)*6;});
      if(!best||cost<best.cost)best={cost:cost,c:c,off:off};});
    e.c=best.c;placed.push({e:e,c:best.c,off:best.off});});}

function fit(t,w,cw){var m=Math.floor((w-14)/cw);return t.length>m?t.slice(0,m-1)+'…':t;}
function render(){
  var L=level(),st=$('#kg-stage'),PH=(st.clientWidth||1000)<620,W=PH?640:1000;
  var self=L.nodes.filter(function(n){return n.kind==='self';})[0];var big=L.nodes.filter(function(n){return n.kind==='group'||n.kind==='rel';}),small=L.nodes.filter(function(n){return n.kind==='person'||n.kind==='note';});
  L.nodes.forEach(function(n){n.box=boxOf(n,PH);});
  var H=Math.max(PH?720:600,180+L.nodes.length*(PH?40:30)),cx=W/2,cy=H/2;
  function ring(list,rx,ry,start){list.forEach(function(n,i){var a=start+i*2*Math.PI/list.length;n.x=cx+rx*Math.cos(a);n.y=cy+ry*Math.sin(a);});}
  var GRID=!!self;
  if(GRID){var cols=PH?2:4,cw=W/cols;H=150+Math.ceil(big.length/cols)*(PH?104:96)+40;self.x=W/2;self.y=60;
    big.forEach(function(n,i){var col=i%cols,row=Math.floor(i/cols);n.x=cw*(col+.5);n.y=170+row*(PH?104:96);n.box.w=Math.min(n.box.w,cw-18);});}
  else{if(self){self.x=cx;self.y=cy;}
  var rb=self?Math.min(PH?230:300,140+big.length*(PH?14:18)):big.length<=1?0:Math.min(PH?230:330,70+big.length*(PH?30:38));
  ring(big,rb*(PH?1:1.15),rb*(PH?1.45:.85),-Math.PI/2);}
  var SGRID=!GRID&&!big.length&&small.length>9;
  if(SGRID){var cols2=PH?2:5,cw2=W/cols2;H=80+Math.ceil(small.length/cols2)*(PH?86:80);
    small.forEach(function(n,i){n.x=cw2*(i%cols2+.5);n.y=60+Math.floor(i/cols2)*(PH?86:80);n.box.w=Math.min(n.box.w,cw2-14);});}
  if(!GRID&&!SGRID&&small.length){var rs=big.length?rb+(PH?150:170):Math.min(PH?240:330,60+small.length*16);ring(small,rs*(PH?.95:1.2),rs*(PH?1.3:.8),-Math.PI/2+Math.PI/Math.max(2,small.length));}
  var minX=1e9,maxX=-1e9,minY=1e9,maxY=-1e9;L.nodes.forEach(function(n){minX=Math.min(minX,n.x-n.box.w/2);maxX=Math.max(maxX,n.x+n.box.w/2);minY=Math.min(minY,n.y-n.box.h/2-10);maxY=Math.max(maxY,n.y+n.box.h/2+24);});
  route(L,PH);
  L.edges.forEach(function(e){var c=e.c;minX=Math.min(minX,c.qx/2+(c.ax+c.bx)/4);maxX=Math.max(maxX,c.qx/2+(c.ax+c.bx)/4);minY=Math.min(minY,c.qy/2+(c.ay+c.by)/4);maxY=Math.max(maxY,c.qy/2+(c.ay+c.by)/4);});
  var pad=30,vb=[Math.min(0,minX-pad),Math.min(0,minY-pad),0,0];vb[2]=Math.max(W,maxX+pad)-vb[0];vb[3]=Math.max(H,maxY+pad)-vb[1];
  var s='<svg viewBox="'+vb.join(' ')+'" class="gsvg'+(PH?' ph':'')+'">';
  L.edges.forEach(function(e,i){var c=e.c,d='M'+c.ax+' '+c.ay+' Q'+c.qx+' '+c.qy+' '+c.bx+' '+c.by;
    var w=e.kind==='agg'?Math.min(2+e.count*1.2,10):e.kind==='link'?3.2:e.kind==='spoke'?1.2:2.2,dash=e.kind==='agg'?' stroke-dasharray="7 6"':e.kind==='spoke'?' stroke-dasharray="2 5"':'';if(e.kind==='spoke'){s+='<path d="'+d+'" stroke="#6B6370" stroke-width="1.4" fill="none"'+dash+'/>';return;}
    s+='<path class="edge'+(e.gm?' gm':'')+'" d="'+d+'" stroke="'+COL(e.type)+'" stroke-width="'+w+'" fill="none"'+dash+'/>';
    s+='<path class="ehit" data-e="'+i+'" d="'+d+'" stroke="transparent" stroke-width="22" fill="none"/>';
    if(e.kind==='agg'){var lx=.25*c.ax+.5*c.qx+.25*c.bx,ly=.25*c.ay+.5*c.qy+.25*c.by;
      s+='<g class="elab" data-e="'+i+'"><circle cx="'+lx+'" cy="'+ly+'" r="13" fill="#15111A" stroke="'+COL(e.type)+'"/><text x="'+lx+'" y="'+(ly+4.5)+'">'+e.count+'</text></g>';}});
  L.nodes.forEach(function(n){var b=n.box,x0=n.x-b.w/2,y0=n.y-b.h/2;
    if(n.kind==='group'||n.kind==='rel'){var subT=(n.count?n.count+(n.kind==='rel'?'':' в заметках'):'')+((!PH||n.kind==='rel')&&n.sub?(n.count?' · ':'')+n.sub:'');var mx=Math.floor((b.w-18)/(PH?8.2:6.6));if(subT.length>mx)subT=subT.slice(0,mx-1)+'…';
      s+='<g class="node gnode '+n.kind+(n.gm?' gm':'')+(n.assembly?' asm':'')+'" data-k="'+esc(n.id)+'"><path class="tab" d="M'+(x0+12)+' '+(y0+1)+' l8 -9 h44 l8 9 z"/><rect x="'+x0+'" y="'+y0+'" width="'+b.w+'" height="'+b.h+'" rx="12"/>'+
        '<text class="gt" x="'+n.x+'" y="'+(n.y-3)+'">'+esc(n.name)+'</text><text class="gs" x="'+n.x+'" y="'+(n.y+18)+'">'+esc(subT)+'</text></g>';}
    else if(n.kind==='person'||n.kind==='note'){var c=n.kind==='note'?(CATCOL[n.cat]||'#9A93A6'):((CLAN_COLORS&&CLAN_COLORS[n.clan])||'#9A93A6');if(n.kind==='note'){n.clan=CATNAME[n.cat]||'';n.note=true;}
      s+='<g class="node pnode'+(n.gm?' gm':'')+'" data-k="'+esc(n.id)+'"><path class="tab" d="M'+(x0+8)+' '+(y0+1)+' l6 -7 h28 l6 7 z" style="fill:'+c+'"/><rect x="'+x0+'" y="'+y0+'" width="'+b.w+'" height="'+b.h+'" rx="9" style="stroke:'+c+'"'+(n.note?'':' stroke-dasharray="5 4"')+(n.dead?' opacity=".6"':'')+'/>'+
        '<text class="pt" x="'+n.x+'" y="'+(n.y-2)+'">'+esc(fit(n.name,b.w,PH?9.6:7.4))+'</text><text class="ps" x="'+n.x+'" y="'+(n.y+15)+'">'+esc((n.clan||'')+(n.count?' · '+n.count+' связ.':''))+'</text>'+
        (n.extra?'<g class="multi"><circle cx="'+(x0+b.w-4)+'" cy="'+(y0+4)+'" r="9"/><text x="'+(x0+b.w-4)+'" y="'+(y0+7.5)+'">+'+n.extra+'</text></g>':'')+'</g>';}
    else if(n.kind==='self'){var c2=(CLAN_COLORS&&CLAN_COLORS[n.clan])||'#9A93A6';s+='<g class="node self" data-k="'+esc(n.id)+'"><rect x="'+x0+'" y="'+y0+'" width="'+b.w+'" height="'+b.h+'" rx="14" style="stroke:'+c2+'"/><text class="st" x="'+n.x+'" y="'+(n.y-6)+'">'+esc(n.name)+'</text><text class="so" x="'+n.x+'" y="'+(n.y+19)+'">'+esc(n.cat==='people'?(n.clan||'личность'):(CATNAME[n.cat]||''))+(n.dead?' · торпор':'')+'</text></g>';}
    else{s+='<g class="node leaf'+(n.gm?' gm':'')+'" data-k="'+esc(n.id)+'"><rect x="'+x0+'" y="'+y0+'" width="'+b.w+'" height="'+b.h+'" rx="20"/><text class="lt" x="'+n.x+'" y="'+(n.y+5)+'">'+esc(n.name)+'</text></g>';}});
  s+='</svg>';st.innerHTML=s;
  $('#kg-crumbs').innerHTML=PATH.map(function(k,i){return i<PATH.length-1?'<a data-up="'+i+'">'+esc(label(k))+'</a>':'<b>'+esc(label(k))+'</b>';}).join(' <span>›</span> ');
  var I=L.info;$('#kg-chips').innerHTML=(I.chips||[]).map(function(c){return '<span class="chip">'+esc(c)+'</span>';}).join('')+
    (I.note?'<a class="chip note" data-open="'+esc(I.note.name)+'">📄 открыть заметку «'+esc(I.note.name)+'»</a>':'');
  st.querySelectorAll('.node').forEach(function(el){el.onclick=function(){tap(L,el.dataset.k);};});
  st.querySelectorAll('.ehit,.elab').forEach(function(el){el.onclick=function(){showEdge(L,L.edges[+el.dataset.e]);};});
  ROOT.querySelectorAll('#kg-crumbs [data-up]').forEach(function(el){el.onclick=function(){PATH=PATH.slice(0,+el.dataset.up+1);SEL=null;render();};});
  ROOT.querySelectorAll('[data-open]').forEach(function(el){el.onclick=function(){openNote(el.dataset.open);};});
  legend(L);
  if(!SEL)$('#kg-panel').innerHTML=hint(L);
}
function hint(L){var t=L.key.slice(0,2);
  if(t==='P:')return '<p class="hint">Папки — связи этой заметки по ролям, в том числе обратные: кто и что ссылается на неё. Саму заметку открывает кнопка над графом.</p>';
  if(t==='R:'){var W=L.info.whyOf,h='<p class="hint">Почему они здесь:</p><ul>';Object.keys(W).forEach(function(n){var e=W[n];if(e.gm&&!gmOn())return;
    h+='<li><b>'+esc(n)+'</b>'+(e.gm?' <em class="gmtag">мастер</em>':'')+(e.why.length?' — '+esc(e.why.join('; ')):'')+'</li>';});return h+'</ul>';}
  return '<p class="hint">Нажмите на папку, чтобы войти. Нажмите на линию или число, чтобы увидеть, из каких связей она сложена.</p>';}
function tap(L,k){var n=L.idx[k];if(n.kind==='self')return;

  if((n.kind==='person'||n.kind==='note')&&L.key.slice(0,2)==='R:'){PATH=canonPath(n.name);SEL=null;render();return;}
  PATH.push(k);SEL=null;render();}
function openNote(name){var h=hrefOf(name);if(h)location.hash=h;}
function legend(L){var t={};L.edges.forEach(function(e){if(e.kind!=='spoke')t[e.type]=1;});
  $('#kg-legend').innerHTML=Object.keys(t).map(function(k){return '<span><i style="background:'+COL(k)+'"></i>'+TNAME(k)+'</span>';}).join('')+
   '<span class="lk"><b class="sol"></b>записанная связь</span><span class="lk"><b class="dsh"></b>собрано из связей людей</span><span class="lk"><b class="dot">+1</b>есть и в других группах</span><span class="lk"><b class="asmk"></b>собрание: состав без линий</span>';}
function showEdge(L,e){SEL=e;var h='<h3>'+esc(L.idx[e.a].name)+' — '+esc(L.idx[e.b].name)+'</h3>';
  if(e.kind==='link')h+='<p><i style="color:'+COL(e.type)+'">'+TNAME(e.type)+'</i>'+(e.gm?' <em class="gmtag">мастер</em>':'')+'</p><p>'+esc(e.note)+'</p>';
  else{h+='<p class="cnt">'+Object.keys(e.counts).map(function(k){return '<span style="color:'+COL(k)+'">'+TNAME(k)+': '+e.counts[k]+'</span>';}).join(' · ')+'</p><ul>';
    e.list.forEach(function(r){h+='<li><b>'+esc(r.a)+'</b> → <b>'+esc(r.b)+'</b> <i style="color:'+COL(r.type)+'">'+TNAME(r.type)+'</i>'+(r.gm?' <em class="gmtag">мастер</em>':'')+(r.note?'<br><small>'+esc(plain(r.note))+'</small>':'')+'</li>';});h+='</ul>';}
  $('#kg-panel').innerHTML=h;$('#kg-panel').scrollIntoView({behavior:'smooth',block:'nearest'});}

var bound=false;
return function(box){ROOT=box;
  box.innerHTML='<div class="kg-top"><div id="kg-crumbs"></div><label class="kg-wk"><input type="checkbox" id="kg-weak"'+(WEAK?' checked':'')+'> одиночные связи</label></div>'+
    '<div id="kg-chips"></div><div id="kg-stage"></div><div id="kg-legend"></div><div id="kg-panel"></div>';
  var wk=$('#kg-weak');wk.onchange=function(){WEAK=wk.checked;SEL=null;render();};
  PATH=PATH.filter(function(k){return k.slice(0,2)!=='G:'||visible(k.slice(2));});if(!PATH.length)PATH=['G:city'];
  if(!bound){bound=true;window.addEventListener('resize',function(){if(ROOT&&document.body.contains(ROOT))render();});}
  syncGm();render();};
}

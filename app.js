const paths={
 tower:'<path d="M3 21V4l11-2v19M14 9h7v12M1 21h22M7 7h3M7 11h3M7 15h3M17 13h1M17 17h1"/>',
 book:'<path d="M12 6Q7 3 2 5v15q5-2 10 1 5-3 10-1V5q-5-2-10 1v15"/>',
 mark:'<path d="M5 5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16l-7-5-7 5z"/>',
 help:'<circle cx="12" cy="12" r="9.5"/><path d="M9 9a3 3 0 1 1 4.4 2.7Q12 12.4 12 14m0 3h.01"/>',
 search:'<circle cx="10.5" cy="10.5" r="7.8"/><path d="m16.5 16.5 5 5"/>',
 close:'<path d="m6 6 12 12M6 18 18 6"/>',
 grid:'<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
 list:'<path d="M3 5h1m5 0h12M3 12h1m5 0h12M3 19h1m5 0h12"/>',
 chair:'<path d="M6 11V5q0-2 2-2h8q2 0 2 2v6M5 14v-2a2 2 0 0 0-4 0l1 5q.3 2 3 2h14q2.7 0 3-2l1-5a2 2 0 0 0-4 0v2ZM5 19v2m14-2v2"/>',
 monitor:'<rect x="2" y="3.5" width="20" height="14" rx="2"/><path d="M12 18v3m-5 0h10"/>',
 printer:'<path d="M6 8V3h12v5M6 17H2v-7q0-2 2-2h16q2 0 2 2v7h-4m-12-3h12v7H6zM6 11h1"/>',
 coffee:'<path d="M3 9h14v6a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5zm14 1h2a3 3 0 1 1 0 6h-2M6 3v2m4-2v2m4-2v2"/>',
 air:'<path d="M2 8h9a3 3 0 1 0-3-3m-6 7h17a3 3 0 1 0-3-3M3 16h10a3 3 0 1 1-3 3"/>',
 pin:'<path d="M20 10q0 5-8 12-8-7-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
 link:'<path d="m9 15 6-6m-4-2 3-3a5 5 0 0 1 7 7l-3 3m-5 3-3 3a5 5 0 0 1-7-7l3-3"/>'
};
const icon=(i,w=19)=>`<svg width="${w}" height="${w}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" aria-hidden="true">${paths[i]}</svg>`;
const $=s=>document.querySelector(s);
document.querySelectorAll('i[data-i]').forEach(el=>el.outerHTML=icon(el.dataset.i,el.dataset.i==='search'?23:20));
const categories=['全部','通勤路线','大楼服务','办公设备'];
const groups=['全部设备','办公家具','会议设备','打印网络','茶水间'];
const q=$('#q'),cards=$('#cards'),dlg=$('dialog'),panel=$('#panel');
let sub=0,cat=0,onlySaved=false,favs=new Set(),timer,opened=false;
try{favs=new Set(JSON.parse(localStorage.getItem('office-saved')||'[]'))}catch{}
const filters=$('#filters');
filters.innerHTML=categories.map((c,i)=>`<button data-cat="${i}">${icon(['grid','pin','tower','monitor'][i],18)}${c}</button>`).join('');
const subs=$('#subfilters');
subs.innerHTML=groups.map((g,i)=>`<button data-sub="${i}">${g}</button>`).join('');
subs.onclick=e=>{const b=e.target.closest('button');if(b){sub=+b.dataset.sub;render()}};
const normalize=v=>v.normalize('NFKC').toLowerCase().replace(/[\s·，。、？！,.!?\-]/g,'').replace(/不出声/g,'没声').replace(/怎么办|怎么用|怎样用|如何用|怎么|怎样|如何|为什么|请问|我的|我想|我要|一下|是什么|在哪个位置|在哪儿|在哪里|在哪|哪里|哪儿|在几楼|能不能|可以|需要|使用|方法|的|了|呀|吗|呢|把|我/g,'');
function match(d,term){
 const [, ,name,group,place,words,qs]=d;
 if(!term)return {score:1,index:0};
 const base=normalize([name,place,words].join('|'));
 let best={score:0,index:0};
 qs.forEach(([tag,title,alias,...steps],index)=>{
  const key=normalize(tag+'|'+title+'|'+alias),full=normalize(steps.join('|'));
  const weight=s=>normalize(name).includes(s)?10:key.includes(s)?8:base.includes(s)?6:full.includes(s)?2:0;
  let score=weight(term)*10 || (normalize(group)===term?40:0);
  if(guides.has(d[0])&&key.includes(term))score+=30;
  if(guides.has(d[0])&&term.length>1&&alias.split(' ').some(w=>normalize(w)===term))score+=15;
  if(!score&&term.length>2&&!/^[a-z]+[0-9]+$/.test(term)){
   // 分开匹配设备与问题，优先保留完整词组。
   for(let i=1;i<term.length;i++){
    const a=term.slice(0,i),b=term.slice(i);
    if(weight(a)&&weight(b)&&(a.length>1||weight(a)>5)&&(b.length>1||weight(b)>5))score=Math.max(score,weight(a)+weight(b)+Math.min(i,b.length));
   }
  }
  if(score>best.score)best={score,index};
 });
 return best;
}
function thumb(d){return illustration(guides.has(d[0]),d[1])}
const loc=d=>furniture[d[0]]?`<span class="location product">${furniture[d[0]].model}</span>`:`<span class="location">${guides.has(d[0])?'':'<small>示例</small>'}${icon('pin',15)}${d[4]}</span>`;
const bookMark=d=>`<button class="mark" data-save="${d[0]}" aria-label="${favs.has(d[0])?'取消收藏':'收藏'}${d[2]}" aria-pressed="${favs.has(d[0])}">${icon('mark',20)}</button>`;
function render(){
 const term=normalize(q.value).slice(0,64);
 $('#clear').hidden=!q.value;
 $('#all').classList.toggle('on',!onlySaved);
 $('#saved').classList.toggle('on',onlySaved);
 $('#saved').setAttribute('aria-pressed',onlySaved);
 [...filters.children].forEach((el,i)=>el.setAttribute('aria-pressed',i===cat));
 subs.hidden=cat!==3;
 [...subs.children].forEach((b,i)=>b.setAttribute('aria-pressed',sub===i));
 let found=devices.filter(d=>(!onlySaved||favs.has(d[0]))&&(!cat||(cat===3?!guides.has(d[0])&&(!sub||d[3]===groups[sub]):d[3]===categories[cat]))).map(d=>({d,...match(d,term)})).filter(x=>x.score).sort((a,b)=>b.score-a.score);
 if(found[0]?.score>=100)found=found.filter(r=>r.score>=40);
 const info=$('#info');
 info.innerHTML=(onlySaved||term||cat)?`${onlySaved?'我的收藏 · ':''}${term?'找到 ':''}${found.length} 条指南<button id="reset">查看全部</button>`:'';
 if($('#reset'))$('#reset').onclick=()=>reset(false);
 let lastGroup='';
 cards.innerHTML=found.map(({d,index})=>{
  const [id,,name,,,,qs]=d;
  const group=guides.has(id)?d[3]:categories[3];
  const heading=!term&&!cat&&!onlySaved&&group!==lastGroup?`<h2 class="sectionTitle">${group}</h2>`:'';
  lastGroup=group;
  return heading+`<article><button class="card" data-open="${id}/${index}">${thumb(d)}<span class="copy"><span class="name">${name}</span><span class="topics">${term?qs[index][1]:furniture[id]?.brief||guides.get(id)?.brief||qs.map(a=>a[0]).join(' · ')}</span>${loc(d)}</span></button>${bookMark(d)}</article>`;
 }).join('');
 if(!found.length){
  const empty=onlySaved&&!devices.some(d=>favs.has(d[0]));
  cards.innerHTML=`<div class="empty"><h2>${empty?'还没有收藏的指南':'没有找到匹配的指南'}</h2><p>${empty?'点击卡片右上角的书签，就能在这里快速找到它。':'试试更短的关键词，如「投屏」或「打印」。'}</p><button class="primary">${(cat||onlySaved)&&term?'在全部指南中搜索':'浏览全部指南'}</button></div>`;
  $('.empty button').onclick=()=>reset(false,!!((cat||onlySaved)&&term));
 }
}
function reset(saved,keep=false){
 sub=0;cat=0;filters.scrollLeft=0;onlySaved=saved;if(!keep)q.value='';render();
}
$('#home').onclick=$('#all').onclick=()=>reset(false);
$('#saved').onclick=()=>reset(!onlySaved);
q.oninput=render;
$('form').onsubmit=e=>{e.preventDefault();render();q.blur();if(cards.getBoundingClientRect().top>innerHeight-110) $('.catalog').scrollIntoView({block:'start'})};
$('#clear').onclick=()=>{q.value='';render();q.focus()};
document.querySelectorAll('.hot button').forEach(b=>b.onclick=()=>{q.value=b.textContent;reset(false,true)});
filters.onclick=e=>{
 const el=e.target.closest('button');if(!el)return;
 cat=+el.dataset.cat;sub=0;render();el.scrollIntoView({inline:'nearest',block:'nearest'});
};
for(const id of ['grid','list'])$('#'+id).onclick=()=>{
 cards.classList.toggle('list',id==='list');
 for(const v of ['grid','list'])$('#'+v).setAttribute('aria-pressed',id===v);
};
function toast(t){
 clearTimeout(timer);const el=$(dlg.open?'#notice':'#toast');el.textContent=t;
 timer=setTimeout(()=>el.textContent='',2500);
}
function save(id){
 if(favs.has(id))favs.delete(id);else favs.add(id);
 try{localStorage.setItem('office-saved',JSON.stringify([...favs]));toast(favs.has(id)?'已加入我的收藏':'已取消收藏')}catch{toast('浏览器限制存储，收藏仅在当前页面有效')}
 render();
}
cards.onclick=e=>{
 const b=e.target.closest('button');if(!b)return;
 if(b.dataset.save)save(b.dataset.save);
 if(b.dataset.open){opened=true;location.hash=b.dataset.open}
};
function show(){
 $('#notice').textContent='';$('#toast').textContent='';
 // Start on the static title. Tab still reveals focus on the first action.
 const title=panel.querySelector('#title');
 title.tabIndex=-1;
 title.setAttribute('autofocus','');
 title.style.outline='none';
 if(!dlg.open)dlg.showModal();
 if(document.activeElement!==title)title.focus({preventScroll:true});
 dlg.scrollTop=0;
}
const labels={5:'周边道路与落客区',6:'LG1 · 地铁连通口',7:'LG2 · 换乘商场客梯',8:'4 楼 · 换扶梯到 3 楼',9:'3 楼 · B 座连接口',10:'一楼 · 地面入口',11:'LG1 · 非机动车库',12:'B1 · C 区电梯厅',13:'B1 · 行车路线',18:'3 楼 · 智能外卖柜'};
const mapView=$('#mapview'),mapImg=$('.pan img');
let pageList=[],pageNo=0;
function showMap(){
 const num=pageList[pageNo];
 $('#maplabel').textContent=mapImg.alt=labels[num];
 mapImg.src='maps/map-'+String(num).padStart(2,'0')+'.jpg';
 $('.pan').classList.remove('large');$('#zoom').textContent='放大';
 $('.mapfoot').hidden=pageList.length<2;
 $('#count').textContent=(pageNo+1)+' / '+pageList.length;
 $('#prev').disabled=pageNo===0;
 $('#next').disabled=pageNo===pageList.length-1;
 if(!mapView.open)mapView.showModal();
}
$('#prev').onclick=()=>{pageNo--;showMap()};
$('#next').onclick=()=>{pageNo++;showMap()};
$('#closemap').onclick=()=>mapView.close();
$('#zoom').onclick=mapImg.onclick=()=>{
 const pan=$('.pan'),big=pan.classList.toggle('large');
 $('#zoom').textContent=big?'缩小':'放大';
 pan.scrollTo((pan.scrollWidth-pan.clientWidth)/2,(pan.scrollHeight-pan.clientHeight)/2);
};
function bodyOf(meta,steps){
 const [,,,source,,maps=[],copy]=meta||[];
 const linkify=t=>t.replace(/021-3401 36(?:88|00)|400-903-9757|182 1756 7892/g,t=>`<a href="tel:${t.replace(/\D/g,'')}">${t}</a>`);
 const list=steps.map((t,k)=>`<li><div>${linkify(t)}${maps[k]?`<button class="showMap" data-map="${maps[k]}">${icon('pin',16)}查看路线图 · ${labels[maps[k]]}</button>`:''}</div></li>`).join('');
 return `<ol>${list}</ol>`+(copy?`<button class="secondary copyAddress" data-text="${copy}">复制${copy===drop?'落客区名称':'地址'}</button>`:'')+(meta?`<div class="source">来源 · ${source.replace(/(手册) ([0-9、–]+)/g,'$1 PDF 第 $2 页')}</div>`:'');
}
async function copyText(value,message){
 try{await navigator.clipboard.writeText(value);toast(message)}
 catch{let field=$('#manual-copy');if(!field){field=document.createElement('input');field.id='manual-copy';field.style.cssText='width:100%;margin-top:16px';field.readOnly=true;panel.append(field)}field.value=value;field.select();toast('请手动复制选中的内容')}
}

function route(){
 const [id,n]=location.hash.slice(1).split('/'),d=devices.find(d=>d[0]===id);
 mapView.close();$('#preview').close();
 if(!d){dlg.close();opened=false;return}
 const idx=/^\d+$/.test(n)&&d[6][+n]?+n:0;
 const guideData=guides.get(id),actual=!!furniture[id];
 dlg.classList.toggle('productGuide',actual);
 const note=id==='chair'?'左右以坐在椅子上为准。调整后确认已锁定，手指避开活动部件。':id==='desk'?'按键按实物顺序排列，深蓝色标出本项用键。升降前请清空桌面上下的障碍。':'';

 const first=actual?'<p class="tip">'+note+'</p>':guideData?'':'<p class="tip">示例步骤，请以现场型号和设备说明书为准。</p>';
 panel.innerHTML=`<div class="dialogHead">${thumb(d)}<div><h2 id="title">${d[2]}</h2>${loc(d)}</div></div> ${first}`+d[6].map(([,title,,...steps],i)=>`<details data-index="${i}" name="question" ${i===idx?'open':''}><summary>${title}</summary>${actual?furnitureBody(id,i,steps):bodyOf(guideData?.questions[i],steps)}</details>`).join('')+`<div class="actions"><button class="secondary fav"></button><button class="secondary" id="copy">${icon('link')}复制链接</button></div>`;
 panel.querySelectorAll('[data-map]').forEach(btn=>btn.onclick=()=>{
  pageList=guideData.questions[+btn.closest('details').dataset.index][5].filter(Boolean);
  pageNo=pageList.indexOf(+btn.dataset.map);showMap()
 });
 panel.querySelectorAll('[data-text]').forEach(b=>b.onclick=()=>copyText(b.dataset.text,'已复制'+b.textContent.slice(2)));
 const fav=$('.fav');
 function checked(){fav.setAttribute('aria-pressed',favs.has(id));fav.innerHTML=icon('mark')+(favs.has(id)?'已收藏':'收藏')}
 checked();fav.onclick=()=>{save(id);checked()};
 const items=panel.querySelectorAll('details');
 items.forEach((el,i)=>el.ontoggle=()=>{
  if(el.open&&el.isConnected){
   items.forEach(other=>{if(el!==other)other.open=false});
   history.replaceState(null,'','#'+id+'/'+i);
  }
 });
 $('#copy').onclick=()=>copyText(location.href,'已复制当前问题的链接');
 show();
 if(actual)bindFurniture(d,idx);
}
$('#help').onclick=()=>{
 dlg.classList.remove('productGuide');
 panel.innerHTML='<h2 id="title">使用帮助</h2><p class="tip">通勤路线与大楼服务来自楼方提供的两份手册，标注的页码从 PDF 封面起算。办公椅和升降桌已按厂家资料整理，其余办公设备标有「示例」。</p><p><b>找路线、服务和设备</b><br>输入「地铁路线」「外卖柜」「投屏没声音」等关键词，也可以按分类浏览。点击椅子示意图可放大，升降桌可按问题观看字幕短片。路线图放大后可拖动查看。</p><p><b>收藏指南</b><br>点击书签加入「我的收藏」。收藏保存在当前浏览器，不会同步到其他设备。再次点击「我的收藏」可返回全部指南。</p><p><b>分享某个操作</b><br>展开对应问题，点击「复制链接」。接收人需要有网站访问权限。</p>';
 show();
};
function closeDialog(){
 dlg.close();
 if(location.hash){if(opened)history.back();else history.replaceState(null,'',location.pathname+location.search)}
}
$('#close').onclick=closeDialog;
dlg.oncancel=e=>{e.preventDefault();closeDialog()};
dlg.onclick=e=>{if(e.target===dlg)closeDialog()};
window.onhashchange=route;
render();route();

// Stable question indices keep existing shared links and bookmarks working.
const furniture={
 desk:{model:'圣奥 UP2 · ZC04 手控器',brief:'桌高调节 · 坐站记忆 · 故障复位',
   media:[
    ['adjust','00:09–00:20','23'],['memory','00:22–00:46','01'],['rst','01:49–02:08','3'],
    ['home','01:41–01:49','5'],['motion','00:46–01:07','4'],['timer','01:07–01:41','234'],
    ['unit','00:09–00:34','1235'],['limit','00:34–01:15','235'],['calibrate','01:15–01:37','235'],['factory','01:37–01:57','23']
   ]},
 chair:{model:'奥卡姆拉 Portone / Portone Smart',brief:'座高 · 坐深 · 后仰 · 扶手',
   media:[
    ['height','smart-height'],['tilt','smart-tilt'],['arms'],['depth','smart-depth'],['tension'],['lumbar'],['head']
   ]}
};
const padKeys=[
 ['站姿','<circle cx="10" cy="4" r="1.6"/><path d="M10 9V20M10 10H16"/>'],
 ['坐姿','<circle cx="9" cy="4" r="1.6"/><path d="M9 9V14H15V20M9 10H13"/>'],
 ['上升','<path d="M5 15L12 8L19 15"/>'],['下降','<path d="M5 9L12 16L19 9"/>'],
 ['动态','<path d="M2 12Q6 1 12 12T22 12"/><circle cx="12" cy="12" r="1.2"/>'],
 ['归位','<circle cx="12" cy="12" r="7.5"/>']
];
function pad(active){
 return '<div class="pad" aria-label="手控器按键从左到右">'+padKeys.map(([key,d],i)=>
 `<span class="${active.includes(String(i))?'lit':''}"><svg viewBox="0 0 24 24" width="22" height="22" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" fill="none">${d}</svg>${key}</span>`).join('')+'</div>'
}
function furnitureBody(id,index,steps){
 const meta=furniture[id],refs=meta.media[index],isDesk=id==='desk';
 const instructions=steps.map((step,i)=>{
  const parts=step.split('｜');
  const text=parts.length===2?`<b class="model">${parts[0]}</b>${parts[1]}`:step;
  return `<li><div>${id==='desk'&&index===9&&!i?'<b class="model">操作前请确认</b>':''}${text}</div></li>`
 }).join('');
 const play='<svg width="17" height="17" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="10" cy="10" r="9"/><path fill="currentColor" stroke="none" d="M8 5.8v8.4l6-4.2Z"/></svg>';
 const gallery=isDesk?`<button class="showMap watch" data-clip="${refs[0]}">${play}观看操作演示</button>`:
  '<div class="diagrams">'+refs.map(name=>{
    const label=name.startsWith('smart-')?'Portone Smart':refs.length>1||name==='tension'?'Portone':'两款通用';
    return `<button data-diagram="${name}" aria-label="放大${label}操作图"><img src="howto/${name}.png" loading="lazy" alt=""><span>${icon('search',15)}${label}</span></button>`
  }).join('')+'</div>';
 const source=isDesk?`圣奥 UP2《${index<6?'常用功能':'参数设置'}》 ${refs[1]}`:
 `奥卡姆拉座椅说明书 第 ${refs.length===2||index===4?'3–4':'3'} 页`;
 return (isDesk?pad(refs[2]):'')+'<ol>'+instructions+'</ol>'+gallery+'<div class="source">来源 · '+source+'</div>';
}
function bindFurniture(d,index){
 const preview=$('#preview'),viewer=$('#visual');
 panel.querySelectorAll('[data-clip],[data-diagram]').forEach(btn=>btn.onclick=()=>{
   const title=d[6][+btn.closest('details').dataset.index][0];
   const {clip,diagram}=btn.dataset;
   $('#media-title').textContent=clip?title+' · 操作演示':title+' · '+btn.textContent;
   const media=document.createElement(clip?'video':'img');
   viewer.replaceChildren(media);
   if(clip){
     media.controls=true;media.playsInline=true;media.muted=true;
     media.src='howto/'+clip+'.mp4';media.setAttribute('aria-label',title+'，无声字幕演示');
   }else{media.src='howto/'+diagram+'.png';media.alt=$('#media-title').textContent}
   preview.showModal();
   if(clip)media.play().catch(()=>{});
 });
 preview.onclose=()=>viewer.replaceChildren();
 $('#dismissMedia').onclick=()=>preview.close();
 preview.onclick=e=>{if(e.target===preview)preview.close()};
 const focusQuestion=el=>{
   if(!dlg.open||!el?.open||!el.isConnected)return;
   const head=panel.querySelector('.dialogHead');
   panel.scrollTop=el===panel.querySelector('details')?0:panel.scrollTop+el.getBoundingClientRect().top-head.getBoundingClientRect().bottom-4;
 };
 panel.querySelectorAll('details').forEach(el=>el.addEventListener('toggle',()=>focusQuestion(el)));
 requestAnimationFrame(()=>focusQuestion(panel.querySelectorAll('details')[index]));
}

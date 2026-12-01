(function(){
  'use strict';
  const selected=new Map();
  let sortMode='relevance';
  const css='.enhance-toolbar{display:flex;justify-content:flex-end;gap:8px;margin:0 0 12px}.enhance-sort{border:1px solid #e4e5f2;background:#fff;border-radius:11px;padding:9px 12px;color:#656b89;font:700 11px inherit}.enhance-pin{border:1px solid #e5e4f5;background:#fff;border-radius:10px;padding:8px 10px;font-size:10px;font-weight:850;color:#6d65d8;cursor:pointer}.enhance-pin.active{background:#edeaff;border-color:#bdb4ff;color:#5142c9}.enhance-tray{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-top:16px;padding:16px 18px;border-radius:20px;background:linear-gradient(110deg,#1c2c69,#4b3ba1 65%,#8051c9);color:white;box-shadow:0 15px 35px #4940a52c}.enhance-tray strong{font-size:13px}.enhance-tray small{display:block;color:#cbd6ff;font-size:11px;margin-top:4px}.enhance-tray button{border:1px solid #ffffff55;background:#ffffff17;color:white;padding:10px 13px;border-radius:11px;font-size:11px;font-weight:850;cursor:pointer}';
  const style=document.createElement('style');style.textContent=css;document.head.appendChild(style);
  const cards=document.getElementById('results');if(!cards)return;
  const toolbar=document.createElement('div');toolbar.className='enhance-toolbar';
  toolbar.innerHTML='<select class="enhance-sort" aria-label="Sort search results"><option value="relevance">✦ Best match</option><option value="price">↓ Lowest listed price</option><option value="name">A–Z</option></select>';
  cards.parentNode.insertBefore(toolbar,cards);
  const tray=document.createElement('div');tray.className='enhance-tray';tray.hidden=true;
  tray.innerHTML='<div><strong class="enhance-count">0 tools shortlisted</strong><small class="enhance-names">Pin tools to build a quick shortlist.</small></div><button type="button" class="enhance-clear">Clear shortlist ×</button>';
  cards.parentNode.insertBefore(tray,cards.nextSibling);
  function updateTray(){const items=[...selected.values()];tray.hidden=!items.length;tray.querySelector('.enhance-count').textContent=items.length+' tool'+(items.length===1?'':'s')+' shortlisted';tray.querySelector('.enhance-names').textContent=items.map(x=>x.name).join(' · ');}
  function applySort(){const items=[...cards.querySelectorAll('.tool')];items.sort((a,b)=>{if(sortMode==='name')return a.querySelector('h3').textContent.localeCompare(b.querySelector('h3').textContent);if(sortMode==='price'){const price=el=>{const t=el.querySelector('.price')?.textContent||'';const m=t.match(/\\$(\\d+(?:\\.\\d+)?)/);return m?Number(m[1]):Infinity};return price(a)-price(b);}const score=el=>{const t=el.querySelector('.match')?.textContent||'';const m=t.match(/[\\d.]+/);return m?Number(m[0]):0};return score(b)-score(a);});items.forEach(el=>cards.appendChild(el));}
  function enhance(){cards.querySelectorAll('.tool').forEach(card=>{const title=card.querySelector('h3')?.textContent?.trim();const foot=card.querySelector('.tool-foot');if(!title||!foot||foot.querySelector('.enhance-pin'))return;const btn=document.createElement('button');btn.type='button';btn.className='enhance-pin';btn.textContent='＋ Shortlist';btn.setAttribute('aria-label','Add '+title+' to shortlist');btn.addEventListener('click',()=>{if(selected.has(title)){selected.delete(title);btn.classList.remove('active');btn.textContent='＋ Shortlist';}else{selected.set(title,{name:title,card});btn.classList.add('active');btn.textContent='✓ Shortlisted';}updateTray();});foot.insertBefore(btn,foot.firstChild);});}
  toolbar.querySelector('select').addEventListener('change',e=>{sortMode=e.target.value;applySort();});
  tray.querySelector('.enhance-clear').addEventListener('click',()=>{selected.clear();cards.querySelectorAll('.enhance-pin').forEach(b=>{b.classList.remove('active');b.textContent='＋ Shortlist';});updateTray();});
  new MutationObserver(()=>enhance()).observe(cards,{childList:true,subtree:true});
  enhance();
})();
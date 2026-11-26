(() => {
 const q=document.querySelector('#query'),n=document.querySelector('#count'),nav=document.querySelector('.research-tabs');
 if(!q||!n||!nav)return;
 const tabs=[...nav.querySelectorAll('a')],sections=tabs.map(a=>document.getElementById(a.hash.slice(1)));
 const filter=q.closest('.filter');
 const normalize=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
 function update(){
  let active=tabs.findIndex(a=>a.hash===location.hash); if(active<0)active=0;
  const projects=sections[active].id==='projects';filter.hidden=projects;n.hidden=projects;
  let count=0;const terms=normalize(q.value).trim().split(/\s+/);
  tabs.forEach((a,i)=>{if(i===active)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');sections[i].hidden=i!==active;});
  sections[active].querySelectorAll('.pub').forEach(p=>{const ok=terms.every(t=>normalize(p.textContent).includes(t));p.hidden=!ok;if(ok)count++;});
  n.textContent=count+' '+(sections[active].id==='work-in-progress'?'manuscript':'publication')+(count===1?'':'s')+(q.value.trim()?' matching your search':'');
 }
 tabs.forEach(a=>a.addEventListener('click',e=>{e.preventDefault();q.value='';history.pushState(null,'',a.hash);update();}));
 window.addEventListener('popstate',update);window.addEventListener('hashchange',update);q.addEventListener('input',update);update();
})();

// Policy engagement and Teaching: category tabs, without a search or count.
(() => {
 const nav=document.querySelector('.policy-tabs, .teaching-tabs');
 if(!nav)return;
 const tabs=[...nav.querySelectorAll('a')];
 const sections=tabs.map(a=>document.getElementById(a.hash.slice(1)));
 if(sections.some(s=>!s))return;
 function update(){
  let active=tabs.findIndex(a=>a.hash===location.hash);
  if(active<0)active=0;
  tabs.forEach((a,i)=>{
   if(i===active)a.setAttribute('aria-current','location');
   else a.removeAttribute('aria-current');
   sections[i].hidden=i!==active;
  });
 }
 tabs.forEach(a=>a.addEventListener('click',e=>{
  if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
  e.preventDefault();
  if(location.hash!==a.hash)history.pushState(null,'',a.hash);
  update();
 }));
 window.addEventListener('popstate',update);
 window.addEventListener('hashchange',update);
 update();
})();

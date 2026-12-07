// Haul Off Texas prototype: booking request flow (they quote by phone, so no prices are shown).
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const mb=$('#menu');if(mb)mb.onclick=()=>{const o=$('nav').classList.toggle('open');mb.setAttribute('aria-expanded',o)};
const SIZES={'15':{dims:"12' × 7.5' × 5'",roof:'up to about 25 squares'},'20':{dims:"12' × 7.5' × 6.5'",roof:'up to about 35 squares'}};
const WHEN={same:'Same day',next:'Next day',sched:'Pick a date'};
const bk=$('#booking');
if(bk){const q=new URLSearchParams(location.search);
 const st={size:q.get('size')||'20',days:q.get('days')||'7',when:'next',proj:'Remodel'};
 const d=$('#date');{const t=new Date();t.setDate(t.getDate()+2);t.setMinutes(t.getMinutes()-t.getTimezoneOffset());d.min=new Date().toISOString().slice(0,10);d.value=t.toISOString().slice(0,10)}
 const fmt=x=>x.toLocaleDateString('en-US',{weekday:'short',month:'short',day:'numeric'});
 const dropDate=()=>{const x=new Date();if(st.when==='next')x.setDate(x.getDate()+1);if(st.when==='sched')return new Date(d.value+'T12:00');return x};
 const render=()=>{
  $$('[data-size]').forEach(b=>b.classList.toggle('on',b.dataset.size===st.size));
  $$('[data-days]').forEach(b=>b.classList.toggle('on',b.dataset.days===st.days));
  $$('[data-when]').forEach(b=>b.classList.toggle('on',b.dataset.when===st.when));
  $$('[data-proj]').forEach(b=>b.classList.toggle('on',b.dataset.proj===st.proj));
  $('#datewrap').style.display=st.when==='sched'?'grid':'none';
  $('#sameday').style.display=st.when==='same'?'block':'none';
  const drop=dropDate(),pick=new Date(drop);pick.setDate(pick.getDate()+(+st.days));
  $('#s-size').textContent=`${st.size}-yard (${SIZES[st.size].dims})`;
  $('#s-proj').textContent=st.proj;$('#s-days').textContent=`${st.days} days`;
  $('#s-drop').textContent=`${WHEN[st.when]==='Pick a date'?'':WHEN[st.when]+', '}${fmt(drop)}`;
  $('#s-pick').textContent=`By ${fmt(pick)}`;
 };
 ['size','days','when','proj'].forEach(k=>$$(`[data-${k}]`).forEach(b=>b.onclick=()=>{st[k]=b.dataset[k];render()}));
 d.onchange=render;render();
 bk.onsubmit=e=>{e.preventDefault();$('#msg').textContent='Prototype only: nothing was sent. On the live site Haul Off Texas gets this request by text instantly and texts back your price and drop-off time. We haul when you call.'};
}

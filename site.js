{
const page=document.body.dataset.page||'';
const L=[['index.html','Home'],['work.html','Work'],['designer.html','The Designer'],['studio.html','Services & Process'],['contact.html','Contact']];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

document.body.insertAdjacentHTML('afterbegin',`<nav id="nav"><a class="logo brand" href="index.html"><img class="mk l" src="img/mark-light.png" alt=""><img class="mk d" src="img/mark-dark.png" alt=""><span>GREENS<b>.</b>DESIGNS</span></a>
<div class="links" id="links">${L.map(([h,t])=>`<a href="${h}"${h.startsWith(page)&&page?' aria-current="page"':''}>${t}</a>`).join('')}</div>
<a class="btn solid" href="contact.html">Start a project</a>
<button class="burger" id="burger" aria-label="Open menu" aria-expanded="false"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 7h18M3 12h18M3 17h18"/></svg></button></nav>`);

document.body.insertAdjacentHTML('beforeend',`<footer><div class="wrap">
<div><a class="logo" href="index.html">GREENS<b style="color:var(--green)">.</b>DESIGNS</a><p style="margin:10px 0 0;max-width:34ch">Architecture, interiors and landscape. Studio in Cairo, projects across five continents.</p></div>
<div><h4>Explore</h4>${L.map(([h,t])=>`<a href="${h}">${t}</a>`).join('')}</div>
<div><h4>Contact</h4><a href="https://wa.me/201021400679">WhatsApp +20 102 140 0679</a><span>greensdesign0@gmail.com</span><span style="display:block;padding-top:3px">Cairo, Egypt</span></div>
<div><h4>Follow</h4><a href="https://www.instagram.com/greens.designs/">Instagram</a><a href="https://www.facebook.com/greensdesign0/">Facebook</a><a href="https://www.linkedin.com/company/greensdesigns/">LinkedIn</a></div>
</div><div class="copy">© Greens Designs · Islam Hesham</div></footer>
<a class="wa" href="https://wa.me/201021400679" aria-label="Chat on WhatsApp"><svg viewBox="0 0 32 32" width="30" height="30" fill="#fff" aria-hidden="true"><path d="M16 3C9 3 3.3 8.7 3.3 15.7c0 2.5.7 4.9 2 7L3 29l6.5-2.1c2 1.1 4.2 1.7 6.5 1.7 7 0 12.7-5.7 12.7-12.7S23 3 16 3zm6.1 14.9c-.3-.2-2-1-2.3-1.1-.3-.1-.5-.2-.8.2-.2.3-.9 1.1-1.1 1.3-.2.2-.4.3-.7.1-.3-.2-1.4-.5-2.7-1.7-1-.9-1.7-2-1.9-2.3-.2-.3 0-.5.1-.7l.5-.6c.2-.2.2-.3.3-.6.1-.2.1-.4 0-.6l-1-2.5c-.3-.7-.6-.6-.8-.6h-.7c-.2 0-.6.1-.9.4-.3.3-1.2 1.2-1.2 2.9s1.2 3.4 1.4 3.6c.2.2 2.4 3.7 5.9 5.2 2.2.9 3 1 4.1.8.7-.1 2-.8 2.3-1.6.3-.8.3-1.5.2-1.6-.1-.2-.3-.3-.6-.4z"/></svg></a>`);


/* intro splash: home page, once per visit */
if(page==='index'){let seen=false;try{seen=sessionStorage.getItem('gd-splash')}catch(e){}if(location.hash==='#intro')seen=false;
 if(!seen){const cities=["CAIRO","DUBAI","RIYADH","KUWAIT","NEW YORK","TORONTO","FROM SKETCH TO SPACE"];
  document.body.insertAdjacentHTML('afterbegin',`<div class="splash" id="splash" aria-label="Greens Designs">
   <div class="half t"></div><div class="half b"></div><div class="grid"></div><div class="lineH"></div><div class="lineV"></div>
   <div class="corner c1">GREENS DESIGNS</div><div class="corner c2">EST. CAIRO</div><div class="corner c3">ARCHITECTURE · INTERIORS · LANDSCAPE</div><div class="corner c4" id="cnt">0</div>
   <div class="stage"><div class="box"><div class="logo-wrap"><img src="img/logo.jpg" alt="Greens Designs logo"><div class="scan"></div></div>
   <div class="tag"><div>${cities.map(c=>`<div>${c}</div>`).join('')}</div></div></div></div>
   <button class="skip" type="button">Skip intro</button></div>`);
  const sp=document.getElementById('splash'),cnt=document.getElementById('cnt'),hero=document.querySelector('.hero');
  document.documentElement.style.overflow='hidden';
  const t0=performance.now(),D=5200;let raf;
  const tick=t=>{const p=Math.min(1,(t-t0)/(D-400));cnt.textContent=Math.round(p*100);if(p<1)raf=requestAnimationFrame(tick)};raf=requestAnimationFrame(tick);
  let gone=false;const done=()=>{if(gone)return;gone=true;cancelAnimationFrame(raf);cnt.textContent='100';sp.classList.add('go');
   if(hero)hero.classList.add('reveal');document.documentElement.style.overflow='';setTimeout(()=>sp.remove(),1200);try{sessionStorage.setItem('gd-splash','1')}catch(e){}};
  const tm=setTimeout(done,D);sp.addEventListener('click',()=>{clearTimeout(tm);done()});}}
const nav=document.getElementById('nav'),links=document.getElementById('links'),burger=document.getElementById('burger');
burger.addEventListener('click',()=>{const o=links.classList.toggle('open');burger.setAttribute('aria-expanded',o)});
const hero=document.querySelector('.hero');
if(!hero)document.body.classList.add('light-top');
const onScroll=()=>nav.classList.toggle('solid',!!hero&&scrollY>hero.offsetHeight*.75);
addEventListener('scroll',onScroll,{passive:true});onScroll();

/* shared renderers */
window.GD={esc,
 tile(p,wide){const cover=p.cover||p.img[0];
  return `<a class="tile${wide?' w':''}" data-c="${esc(p.c)}" href="project.html#${esc(p.k)}"><img loading="lazy" src="${esc(cover)}" alt="${esc(p.n)}"><div class="cap"><div><small>${esc(p.type||p.c)}</small><h3>${esc(p.n)}</h3></div><span class="arr" aria-hidden="true">→</span></div></a>`},
 strip(el,items){el.innerHTML=[...items,...items].map(c=>`<span>${esc(c)}</span>`).join('')},
 chips(el,items){el.innerHTML=items.map(c=>`<span>${esc(c)}</span>`).join('')},
 reveal(){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});document.querySelectorAll('.rv:not(.in)').forEach(el=>io.observe(el))}
};

/* lead form (preview only) */
const form=document.getElementById('form');
/* sends each enquiry to the Greens Designs Google Form -> "Greens Designs — Leads" sheet + email alert */
const GFORM='https://docs.google.com/forms/d/e/1FAIpQLScc1bz7F_eaj9wxXpheZu-CvtuwTKKzK_K7CzmVz-bOWczOZA/formResponse';
const ENTRIES=['entry.1199684849','entry.897171303','entry.1254446077','entry.242022781','entry.1703489917','entry.1831303865','entry.979794564','entry.970092293','entry.1204259183'];
const SRC='entry.1489443508';
try{const q=new URLSearchParams(location.search);const keep=['utm_source','utm_medium','utm_campaign','utm_content','gclid','fbclid'].filter(k=>q.get(k)).map(k=>k+'='+q.get(k));
  if(keep.length)sessionStorage.setItem('gd-src',keep.join(' | '));
  if(!sessionStorage.getItem('gd-ref'))sessionStorage.setItem('gd-ref',document.referrer||'direct');}catch(e){}
if(form)form.addEventListener('submit',async e=>{e.preventDefault();
  const req=[...form.querySelectorAll('[required]')];let ok=true;
  req.forEach(x=>{const bad=!x.value.trim();x.style.borderColor=bad?'#d9534f':'';if(bad)ok=false});
  if(!ok)return;
  const fields=[...form.querySelectorAll('input,select,textarea')];
  const body=new URLSearchParams();
  fields.forEach((f,i)=>{if(ENTRIES[i])body.append(ENTRIES[i],f.value.trim())});
  let src='';try{src=(sessionStorage.getItem('gd-src')||'no utm')+' | ref: '+(sessionStorage.getItem('gd-ref')||'')}catch(x){}
  body.append(SRC,src+' | page: '+page);
  const btn=form.querySelector('button[type=submit]'),msg=document.getElementById('ok');
  btn.disabled=true;btn.textContent='Sending…';
  try{await fetch(GFORM,{method:'POST',mode:'no-cors',body});
    msg.textContent='Thank you! Your project details have been sent. Islam will contact you on WhatsApp soon.';form.reset();
    try{window.fbq&&fbq('track','Lead');window.gtag&&gtag('event','generate_lead')}catch(x){}
  }catch(err){msg.innerHTML='Sorry, something went wrong. Please message us on <a href="https://wa.me/201021400679">WhatsApp</a>.'}
  msg.style.display='block';btn.disabled=false;btn.textContent='Send my project details';});

const s=document.getElementById('steps');
if(s){const steps=[["Pre-concept","Listening, site visit and brief","We start by understanding how you live or work, the site, the budget and the story you want the space to tell."],["Concept","Mood, story and direction","A clear design idea with mood boards, materials and first sketches, so we agree on the direction early."],["2D drawings","Layouts that work","Detailed plans and space planning that make every square metre count."],["3D design","See it before it is built","Photo-real renders of every key space, refined with you until it feels right."],["Schematics","Details and documents","Schematic and construction drawings ready for approvals, contractors and site."],["Supervision","From drawings to reality","Design follow-up on site so the finished space matches the vision, detail by detail."]];
  s.innerHTML=steps.map(x=>s.classList.contains('long')?`<div class="rv"><h3>${x[0]}</h3><p><b>${x[1]}.</b> ${x[2]}</p></div>`:`<div><h3>${x[0]}</h3><p>${x[1]}</p></div>`).join('')}

const sv=document.getElementById('svc');
if(sv){const svc=[["Architecture","Villas, compounds, hospitality and mixed-use, from massing to facades."],["Interior design","Homes and workplaces with a clear story, down to every material and light."],["Landscape","Gardens, pools and outdoor living that extend the architecture."],["3D visualization","Photo-real renders so you see the space before it is built."],["Drawings & permits","2D, schematic and construction drawings ready for approval and site."],["Site supervision","Design follow-up on site so the result matches the vision."]];
  sv.innerHTML=svc.map(x=>`<div class="rv"><h3>${x[0]}</h3><p>${x[1]}</p></div>`).join('')}

const fq=document.getElementById('faq');
if(fq){const q=[["Do you work with clients outside Egypt?","Yes. We design for clients in Egypt, Saudi Arabia, the UAE, Kuwait and further abroad. Remote projects run through video meetings, shared drawings and 3D reviews, so distance never slows the design down."],["What do I need to get started?","Just the basics: where the space is, its size, and what you want from it. Plans or photos help, but if you have none we can start with a site visit or measurements."],["Can you handle only part of the project?","Of course. Some clients want the full journey from concept to supervision, others only 3D design, drawings for permits, or a concept to give their contractor."],["Will I see the design before work starts?","Yes. You review photo-real 3D renders of every key space and we refine them with you until it feels right, before anything is built."],["How is the design fee calculated?","It depends on the size of the space and the stages you need. After a short call we send a clear proposal with the scope and fee, with no surprises later."],["Do you supervise the work on site?","Yes, where needed. Site supervision makes sure the finished space matches the design, detail by detail."]];
 fq.innerHTML=q.map(x=>`<details><summary>${x[0]}</summary><p>${x[1]}</p></details>`).join('')}
const ba=document.getElementById('ba');
if(ba){const r=document.getElementById('baR');r.addEventListener('input',()=>ba.style.setProperty('--p',r.value+'%'));
 const io2=new IntersectionObserver(es=>{if(es[0].isIntersecting){io2.disconnect();let v=50,t0=performance.now();const sweep=t=>{const k=(t-t0)/1600;if(k>1||r.matches(':active'))return;v=50+40*Math.sin(k*Math.PI*2)*(1-k);r.value=v;ba.style.setProperty('--p',v+'%');requestAnimationFrame(sweep)};requestAnimationFrame(sweep)}},{threshold:.5});io2.observe(ba)}
document.querySelectorAll('.track').forEach(t=>GD.strip(t,["Cairo","Dubai","Riyadh","Jeddah","Kuwait","USA","Canada","Australia","Europe"]));
document.querySelectorAll('.places').forEach(t=>GD.chips(t,["Egypt","UAE","Saudi Arabia","Kuwait","USA","Canada","Australia","Europe"]));
addEventListener('load',()=>GD.reveal());GD.reveal();
}

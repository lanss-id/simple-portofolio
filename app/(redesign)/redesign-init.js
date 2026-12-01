// @ts-nocheck
/* eslint-disable */
// Imperative behaviour of the redesign home (ported from the mockup).
export function initRedesign(){

const I18N={
 id:{nav_work:'Karya',priv:'Privasi',nav_about:'Tentang',nav_contact:'Kontak',h1:'Maulana Kayyis',role:'Full-stack engineer, AI dev',where:'Jakarta, Indonesia',now:'Sekarang di CFactory, bikin Gamgen',about_h:'Tentang',
  about_p1:'Gue bikin aplikasi web, integrasi API, dan otomasi AI.',about_p2:'Full-stack engineer. Kerja di produk tim dan proyek sendiri, dari backend sampai UI.',contact_h:'Ayo ngobrol',nav_blog:"Blog",blog_h:"Blog",f_title:"Mulai dari kebutuhan lo",f_sub:"Nggak perlu spesifikasi lengkap. Ceritain aja lagi ngadepin apa.",f_name:"Nama",f_company:"Perusahaan (opsional)",f_service:"Butuh bantuan apa",f_unsure:"Belum yakin",f_s1:"Sistem bisnis",f_s2:"Otomasi AI",f_s3:"Engineering berkelanjutan",f_problem:"Masalah yang mau diberesin",b0:"Pilih range (opsional)",b1:"Rp 8-20 juta · Fitur atau integrasi kecil",b2:"Rp 20-50 juta · Aplikasi atau otomasi AI",b3:"Rp 50-120 juta · Sistem bisnis lengkap",b4:"Di atas Rp 120 juta · Sistem besar atau jangka panjang",b5:"Belum tau, diskusi dulu",t0:"Pilih timeline (opsional)",t1:"Secepatnya · Kurang dari 2 minggu",t2:"2-4 minggu",t3:"1-3 bulan",t4:"Lebih dari 3 bulan",t5:"Fleksibel",f_budget:"Budget (opsional)",f_time:"Timeline (opsional)",f_consent:"Gue setuju datanya dipakai buat bales inquiry ini.",f_send:"Kirim inquiry",c_title:"Pilih waktu yang cocok",c_sub:"Jadwalin call atau ketemuan",c_mail:"Email",c_wa:"WhatsApp",c_tz:"Indonesia, UTC+7 \u00b7 Bahasa Indonesia atau Inggris",tip:'Lihat case study',cs:'Case study',role_l:'Peran',stack_l:'Stack',kind_l:'Jenis'},
 en:{nav_work:'Work',priv:'Privacy',nav_about:'About',nav_contact:'Contact',h1:'Maulana Kayyis',role:'Full-stack engineer, AI dev',where:'Jakarta, Indonesia',now:'Currently at CFactory, building Gamgen',about_h:'About',
  about_p1:'I build web apps, API integrations and AI automation.',about_p2:'Full-stack engineer. Team products and my own projects, from backend to UI.',contact_h:"Let's talk",nav_blog:"Blog",blog_h:"Blog",f_title:"Start with what you need",f_sub:"No full spec needed. Just tell me what you are dealing with.",f_name:"Name",f_company:"Company (optional)",f_service:"What do you need help with",f_unsure:"Not sure yet",f_s1:"Business systems",f_s2:"AI automation",f_s3:"Continuous engineering",f_problem:"The problem to solve",b0:"Choose a range (optional)",b1:"Rp 8-20 million · Small feature or integration",b2:"Rp 20-50 million · App or AI automation",b3:"Rp 50-120 million · Full business system",b4:"Over Rp 120 million · Large or long-running system",b5:"Not sure, let's discuss",t0:"Choose a timeline (optional)",t1:"As soon as possible · Under 2 weeks",t2:"2-4 weeks",t3:"1-3 months",t4:"More than 3 months",t5:"Flexible",f_budget:"Budget (optional)",f_time:"Timeline (optional)",f_consent:"I agree my details are used to reply to this inquiry.",f_send:"Send inquiry",c_title:"Pick a time that works",c_sub:"Book a call or meetup",c_mail:"Email",c_wa:"WhatsApp",c_tz:"Indonesia, UTC+7 \u00b7 English or Bahasa Indonesia",tip:'View case study',cs:'Case study',role_l:'Role',stack_l:'Stack',kind_l:'Type'}
};
const ART={'trading-holic':`<div class="art"><div class="tg"><s></s>Trading Holic bot</div><div class="nd"><span class="ic"></span><span>Kirim 3 chart<small>H1 · M15 · M5</small></span></div><div class="ar"></div><div class="nd"><span class="ic"></span><span>Bot cek & simpan<small>Database</small></span></div><div class="ar"></div><div class="nd"><span class="ic"></span><span>AI baca chart<small>Vision + validasi</small></span></div><div class="ar"></div><div class="bub">Balasan: bias + setup</div></div>`};
const P=[
 {slug:'repro-doctor',cls:'t1',title:'Repro Doctor',img:'/redesign/assets/repro-doctor-mobile.png',shots:{l:'/redesign/assets/rd-how.jpg',r:'/redesign/assets/rd-result.jpg'},
  cat:{id:'Open source · Proyek pribadi',en:'Open source · Personal project'},kind:{id:'Proyek sendiri',en:'Own project'},
  sum:{id:'Harness yang nyuruh model benerin repository TypeScript yang rusak, terus nilai patch-nya pake tes yang belum pernah diliat model',en:'A harness that lets a model repair a broken TypeScript repository, then judges the patch with a test the model never saw'},
  role:{id:'Proyek pribadi',en:'Personal project'},stack:['TypeScript','Node','Sandbox'],chips:['140 runs','+12.9 pts','10 fixtures']},
 {slug:'gamgen',cls:'t2',title:'Gamgen',desk:1,img:'/redesign/assets/gamgen-audio.jpg',shots:{l:'/redesign/assets/gamgen-music.jpg',r:'/redesign/assets/gamgen-cinema.jpg'},
  cat:{id:'Produk AI · Pekerjaan',en:'AI product · Employment'},kind:{id:'Produk tim',en:'Team product'},
  sum:{id:'Fitur audio generation dan MCP buat produk AI gambar, video, dan audio, dikerjain sebagai full-stack engineer dalam tim',en:'Audio generation and MCP features for an AI image, video and audio product, built as a full-stack engineer on a team'},
  role:{id:'Full-Stack Engineer di CFactory',en:'Full-Stack Engineer at CFactory'},stack:['TypeScript','React','MCP'],chips:['Audio studio','MCP UI','Speech-to-text']},
 {slug:'trading-holic',cls:'t3',title:'Trading Holic',shots:{l:'/redesign/assets/th-l.jpg',r:'/redesign/assets/th-r.jpg'},
  cat:{id:'Otomasi AI · Proyek pribadi',en:'AI automation · Personal project'},kind:{id:'Proyek sendiri',en:'Own project'},
  sum:{id:'Bot Telegram yang baca tiga screenshot chart forex pake model vision terus bales dengan analisis terstruktur',en:'A Telegram bot that reads three forex chart screenshots with a vision model and replies with a structured analysis'},
  role:{id:'Proyek pribadi',en:'Personal project'},stack:['Telegram','Vision model','Database'],chips:['3 charts','Vision','Structured']},
 {slug:'emis-government',cls:'t4',title:'EMIS',desk:1,img:'/redesign/assets/emis-c.jpg',shots:{l:'/redesign/assets/emis-l.jpg',r:'/redesign/assets/emis-r.jpg'},
  cat:{id:'Sistem pendidikan · Pekerjaan',en:'Education systems · Employment'},kind:{id:'Sistem tim',en:'Team system'},
  sum:{id:'Kerjaan backend di API data pendidikan dalam sistem pemerintah yang udah jalan',en:'Backend work on education data APIs inside an existing government system'},
  role:{id:'Backend',en:'Backend'},stack:['API','Backend','Data'],chips:['Education data','APIs','Backend']}
];
let lang=localStorage.getItem('mk-lang')||window.__LANG0||'id';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
const ARW='<svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M2 6h8M6.5 2.5 10 6l-3.5 3.5"/></svg>';

/* split text into chars/words with a stagger index */
function split(el){
  const mode=el.dataset.reveal;const txt=el.dataset.src||el.textContent;el.dataset.src=txt;el.textContent='';
  const d0=+(el.dataset.d0||0);el.style.setProperty('--d0',d0+'ms');
  let i=0;
  if(mode==='words'){
    txt.split(/(\s+)/).forEach(w=>{ if(!w.trim()){el.append(w);return}
      const s=document.createElement('span');s.className='rc';s.style.setProperty('--i',i++);s.textContent=w;el.append(s);});
  } else {
    txt.split(' ').forEach((w,wi,arr)=>{const rw=document.createElement('span');rw.className='rw';
      [...w].forEach(c=>{const s=document.createElement('span');s.className='rc';s.style.setProperty('--i',i++);s.textContent=c;rw.append(s)});
      el.append(rw);if(wi<arr.length-1)el.append(' ');});
  }
  el.classList.add('is-split');
}
const TAG={'repro-doctor':{id:'Menguji patch AI, tes tersembunyi',en:'Testing AI patches, hidden test'},'gamgen':{id:'Audio generation dan MCP untuk produk AI',en:'Audio generation and MCP for an AI product'},'trading-holic':{id:'Bot Telegram analisis chart forex',en:'Telegram bot for forex chart analysis'},'emis-government':{id:'Backend API data pendidikan',en:'Backend for education data APIs'}};
function applyLang(){setTimeout(()=>{typeof renderCal==='function'&&renderCal()},0);
  document.documentElement.lang=lang;$('#lang').textContent=lang==='id'?'EN':'ID';
  $$('[data-i18n]').forEach(e=>{const t=I18N[lang][e.dataset.i18n];if(t==null)return;
    if(e.dataset.reveal){const was=e.classList.contains('is-in');e.dataset.src=t;e.classList.remove('is-in');split(e);if(was)requestAnimationFrame(()=>requestAnimationFrame(()=>e.classList.add('is-in')))}else e.textContent=t});
  $$('.tile').forEach((t,i)=>{const p=P[i];$('.cap span',t).textContent=p.cat[lang];$('.cap p',t).textContent=(TAG[p.slug]||p.sum)[lang]||p.sum[lang];$('.cs-btn b',t).textContent=I18N[lang].cs});
  $('#tipt').textContent=I18N[lang].tip;placeInd();typeof refreshSelects==='function'&&refreshSelects();
}
/* build tiles */
function pcs(p){
  const mid=p.img?`<img src="${p.img}" alt="" loading="lazy">`:ART[p.slug]?ART[p.slug]:`<div class="in"><span class="chip">${p.title}</span><b>${p.chips[0]}</b><i></i><i class="s"></i><div class="bars"><u style="height:40%"></u><u style="height:70%"></u><u style="height:55%"></u><u style="height:90%"></u></div></div>`;
  const l=p.shots?`<img src="${p.shots.l}" alt="" loading="lazy">`:`<div class="in"><span class="chip">${p.chips[1]}</span><b>${p.chips[2]}</b><i></i><i></i><i class="s"></i></div>`;
  const r=p.shots?`<img src="${p.shots.r}" alt="" loading="lazy">`:`<div class="in"><span class="chip">${p.stack[0]}</span><i></i><i class="s"></i><div class="bars"><u style="height:60%"></u><u style="height:35%"></u><u style="height:80%"></u></div></div>`;
  return `<div class="stage"><div class="pc l">${l}</div><div class="pc r">${r}</div><div class="pc c">${mid}</div></div>`;
}
P.forEach((p,i)=>{
  const b=document.createElement('button');b.className='tile '+p.cls+(p.desk?' desk':'');b.dataset.i=i;
  b.innerHTML=`<div class="cap"><h3>${p.title}</h3><span></span><p></p></div><span class="cs-btn"><b></b>${ARW}</span>${pcs(p)}`;
  $('#grid').append(b);
});
/* size each tile's mockups from the tile's own box (cq units can't be used here: .pc is itself a container) */
(function(){const mq=matchMedia('(max-width:760px)');
  const fit=st=>{const w=st.clientWidth,h=st.clientHeight;if(!w||!h)return;const t=st.closest('.tile'),i=+t.dataset.i,desk=t.classList.contains('desk'),m=mq.matches;
    const [a,b]=m?(desk?[.46,.8]:[.34,.62]):(desk?(i===1?[.42,.9]:[.34,.9]):(i===2?[.36,.8]:[.3,.62]));
    const W=Math.max(90,Math.min(a*w,b*h));st.style.setProperty('--W',W+'px');st.style.setProperty('--T',((!m&&i===2)?h*.2:W*.5)+'px')};
  const ro=new ResizeObserver(es=>es.forEach(e=>fit(e.target)));
  $$('.tile .stage').forEach(st=>{ro.observe(st);fit(st)});mq.addEventListener&&mq.addEventListener('change',()=>$$('.tile .stage').forEach(fit))})();
/* reveal on view */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add(e.target.classList.contains('tile')?'seen':'is-in');io.unobserve(e.target)}}),{threshold:.18,rootMargin:'0px 0px -6% 0px'});
function observe(){$$('.tile').forEach(t=>io.observe(t));$$('[data-reveal]').forEach(e=>{if(!e.closest('.hero'))io.observe(e)})}
/* pill indicator + scrollspy */
const pill=$('#pill'),ind=$('#ind');let curA=$('.pillnav a.on');
function placeInd(a=curA){if(!a)return;ind.style.width=a.offsetWidth+'px';ind.style.transform=`translateX(${a.offsetLeft}px)`}
function setOn(a){curA=a;$$('.pillnav a').forEach(x=>x.classList.toggle('on',x===a));placeInd(a)}
$$('.pillnav a').forEach(a=>{
  a.addEventListener('mouseenter',()=>{placeInd(a);$$('.pillnav a').forEach(x=>x.classList.toggle('on',x===a))});
  a.addEventListener('click',e=>{e.preventDefault();const t=$(a.getAttribute('href'));lenis?lenis.scrollTo(t,{offset:-10,duration:1.1}):t.scrollIntoView({behavior:'smooth'})});
});
pill.addEventListener('mouseleave',()=>setOn(curA));
const spy=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const a=$(`.pillnav a[data-sec="${e.target.id}"]`);if(a)setOn(a)}}),{rootMargin:'-45% 0px -50% 0px'});
['work','about','blog','contact'].forEach(id=>spy.observe($('#'+id)));
/* smooth scroll */
let lenis=null;
if(window.Lenis&&!reduce){lenis=new Lenis({duration:1.1,easing:t=>Math.min(1,1.001-Math.pow(2,-10*t))});(function raf(t){lenis.raf(t);requestAnimationFrame(raf)})(0)}
/* hover glow + cursor tip */
const tip=$('#tip');let tx=0,ty=0,cx=0,cy=0,tipOn=false;
(function loop(){cx+=(tx-cx)*.2;cy+=(ty-cy)*.2;tip.style.transform=`translate(${cx+16}px,${cy+16}px)`;requestAnimationFrame(loop)})();
$$('.tile').forEach(t=>{
  t.addEventListener('pointermove',e=>{const r=t.getBoundingClientRect();t.style.setProperty('--mx',(e.clientX-r.left)+'px');t.style.setProperty('--my',(e.clientY-r.top)+'px');tx=e.clientX;ty=e.clientY});
  t.addEventListener('pointerenter',e=>{if(e.pointerType==='touch')return;cx=tx=e.clientX;cy=ty=e.clientY;tip.classList.add('show')});
  t.addEventListener('pointerleave',()=>tip.classList.remove('show'));
  t.addEventListener('click',()=>openCase(+t.dataset.i,t));
});
/* case overlay: clip-path morph from the tile rect */
const cs=$('#case'),sheet=$('#sheet');let openTile=null;

const CS={'repro-doctor':{
 en:{facts:[['140','runs, 70 per mode'],['+12.9','pts advanced vs baseline, null result'],['10','own fixtures plus a real repo'],['7','harness defects found and fixed']],
  h_ctx:'The problem',ctx:['Once a coding agent hands back a diff, one question matters: do I believe it?','Running the tests is not enough. An agent that can see the check can make it pass without fixing anything, and in a transcript the two outcomes look the same. Reviewing a patch closely enough to trust it costs about as much attention as writing it.'],
  h_flow:'How a run works',flow_a:'Inside the sandbox (the agent can see this)',flow_b:'Out of the agent\'s reach',
  fa:[['Broken repo','TypeScript'],['Copy + checksum','hash before'],['Repair loop','4 tools, 12 calls, no network']],
  fb:[['Session ends','workspace is frozen'],['Fresh copy','of the repaired tree'],['Hidden oracle','read-only, separate container'],['Verdict','hash after, must match']],
  h_ann:'The project page, point by point',ann_img:'/redesign/assets/rd-how.jpg',
  ann:[['The repository is copied, never touched','The tree is checksummed before and after, and every run publishes both hashes. "It did not modify my code" becomes something you check.'],['The agent works in an empty container','No network, read-only root, all capabilities dropped, no Docker socket, no credentials. Four tools, twelve calls, one deadline.'],['The oracle runs afterwards, on a fresh copy','One Node script, mounted read-only, run after the session has ended. You write down what the repository should do once, as a script.']],
  h_dec:'Decisions',dec:[['Oracle outside the workspace','An agent that can see the check can pass it without fixing anything. The pass/fail signal comes from a program the agent cannot reach.'],['Same model, same budget, two structures','Baseline gets a generic instruction. Advanced adds a preflight, a hypothesis ledger, a minimal-patch rule and one feedback retry. The extra turn and oracle run it spends are written down in docs/EVALUATION.md.'],['Test on a repository I did not write','My ten fixtures are mine, so a good score could mean I wrote both halves of the puzzle. I added commander.js, using the regression test from the PR that fixed the bug as the oracle.']],
  why:'Why',h_out:'Outcome',
  out:['After 140 runs, advanced minus baseline is +12.9 points with a 95% interval of -2.8 to +27.6. The interval includes zero, so by the rule fixed before the batch ran, this is a null result, and the repository says so.','On commander.js all 1,371 of its own tests pass while the bug is still present. The patches the agent made on two real repositories each looked plausible, and each was rejected by the upstream project\'s own regression test. That is the failure the harness is built to catch.','The real-repository runs also exposed seven defects in the harness, not in the agent. All are fixed and covered by regression tests.'],
  fig:'/redesign/assets/rd-result.jpg',figcap:'Points of verified repair rate lost by removing each piece, on the five hard cases, 70 runs each. Removing the retry turn and its reserved call costs 34.3, the turn alone 25.7. Neither interval crosses zero.',
  quote:'A benchmark you cannot trust is worse than no benchmark.',
  links:[['Code and evaluation notes','https://github.com/lanss-id/repro-doctor'],['Read the write-up','/en/blog/judging-an-ai-patch-with-a-hidden-test']]},
 id:{facts:[['140','run, 70 per mode'],['+12,9','poin advanced vs baseline, hasil null'],['10','fixture sendiri plus satu repo asli'],['7','cacat harness ditemukan dan diperbaiki']],
  h_ctx:'Masalahnya',ctx:['Begitu coding agent ngasih balik sebuah diff, pertanyaannya cuma satu: gue percaya nggak?','Jalanin tes aja nggak cukup. Agent yang bisa liat pengecekannya bisa bikin tes lolos tanpa benerin apa-apa, dan di transkrip dua hasil itu keliatan sama. Review patch sampai bisa dipercaya makan perhatian hampir sebanyak nulisnya.'],
  h_flow:'Cara satu run jalan',flow_a:'Di dalam sandbox (agent bisa liat ini)',flow_b:'Di luar jangkauan agent',
  fa:[['Repo rusak','TypeScript'],['Salin + checksum','hash sebelum'],['Loop perbaikan','4 tool, 12 call, tanpa network']],
  fb:[['Sesi selesai','workspace dibekukan'],['Salinan baru','dari tree hasil perbaikan'],['Oracle tersembunyi','read-only, container terpisah'],['Verdict','hash sesudah, harus sama']],
  h_ann:'Halaman proyeknya, poin per poin',ann_img:'/redesign/assets/rd-how.jpg',
  ann:[['Repository disalin, tidak pernah disentuh','Tree di-checksum sebelum dan sesudah, dan tiap run mempublikasikan kedua hash. "Kode gue nggak diubah" jadi sesuatu yang bisa dicek.'],['Agent kerja di container kosong','Tanpa network, root read-only, semua capability dibuang, tanpa Docker socket, tanpa kredensial. Empat tool, dua belas call, satu deadline.'],['Oracle jalan belakangan, di salinan baru','Satu script Node, di-mount read-only, dijalanin setelah sesi selesai. Lo cukup nulis sekali apa yang harus dilakukan repository-nya, sebagai script.']],
  h_dec:'Keputusan',dec:[['Oracle di luar workspace','Agent yang bisa liat pengecekannya bisa meloloskannya tanpa benerin apa-apa. Sinyal lolos/gagal datang dari program yang nggak bisa dijangkau agent.'],['Model sama, budget sama, dua struktur','Baseline dapat instruksi generik. Advanced nambah preflight, hypothesis ledger, aturan patch minimal, dan satu retry berdasarkan feedback. Giliran dan run oracle ekstra yang dipakai dicatat di docs/EVALUATION.md.'],['Tes di repository yang bukan gue tulis','Sepuluh fixture itu gue yang bikin, jadi skor bagus bisa berarti gue nulis dua sisi teka-tekinya. Gue tambah commander.js, pakai regression test dari PR yang benerin bug-nya sebagai oracle.']],
  why:'Kenapa',h_out:'Hasil',
  out:['Setelah 140 run, advanced dikurangi baseline adalah +12,9 poin dengan interval 95% dari -2,8 sampai +27,6. Interval itu mencakup nol, jadi menurut aturan yang ditetapkan sebelum batch jalan, ini hasil null, dan repository-nya bilang begitu.','Di commander.js, semua 1.371 tesnya sendiri lolos padahal bug-nya masih ada. Patch yang dibikin agent di dua repository asli sama-sama keliatan masuk akal, dan masing-masing ditolak regression test milik project upstream-nya. Itu kegagalan yang memang mau ditangkap harness ini.','Run di repository asli juga membongkar tujuh cacat di harness, bukan di agent. Semuanya sudah diperbaiki dan ditutup regression test.'],
  fig:'/redesign/assets/rd-result.jpg',figcap:'Poin verified repair rate yang hilang kalau tiap bagian dicopot, di lima kasus sulit, masing-masing 70 run. Mencopot turn retry beserta call cadangannya menghilangkan 34,3, turn-nya saja 25,7. Kedua interval tidak melewati nol.',
  quote:'Benchmark yang nggak bisa dipercaya lebih buruk daripada nggak punya benchmark.',
  links:[['Kode dan catatan evaluasi','https://github.com/lanss-id/repro-doctor'],['Baca tulisannya','/id/blog/judging-an-ai-patch-with-a-hidden-test']]}
}};
function csExtra(p){const c=CS[p.slug];if(!c)return '';const t=c[lang];let k=4;const n=()=>`style="--k:${k++}"`;
  const node=(a)=>`<div class="cnode"><b>${a[0]}</b><small>${a[1]}</small></div>`;
  const lane=(label,arr,cl)=>`<div class="clane ${cl}"><span class="clab">${label}</span><div class="crow">${arr.map(node).join('<i class="carr"></i>')}</div></div>`;
  return `<div class="cs-x">
  <div class="cs-facts fx" ${n()}>${t.facts.map(f=>`<div><b>${f[0]}</b><span>${f[1]}</span></div>`).join('')}</div>
  <section class="cs-sec fx" ${n()}><h3>${t.h_ctx}</h3><div>${t.ctx.map(x=>`<p>${x}</p>`).join('')}</div></section>
  <section class="cs-wide fx" ${n()}><h3>${t.h_flow}</h3><div class="cflow">${lane(t.flow_a,t.fa,'a')}${lane(t.flow_b,t.fb,'b')}</div></section>
  <section class="cs-sec cs-ann fx" ${n()}><h3>${t.h_ann}</h3><div class="cann"><figure><img src="${t.ann_img}" alt="" loading="lazy"><i class="pin" style="top:41.5%">1</i><i class="pin" style="top:67%">2</i><i class="pin" style="top:92.5%">3</i></figure><ol>${t.ann.map((a,i)=>`<li><i>${i+1}</i><div><b>${a[0]}</b><p>${a[1]}</p></div></li>`).join('')}</ol></div></section>
  <section class="cs-sec fx" ${n()}><h3>${t.h_dec}</h3><div class="cdec">${t.dec.map((d,i)=>`<div><span>0${i+1}</span><div><b>${d[0]}</b><p>${d[1]}</p></div></div>`).join('')}</div></section>
  <section class="cs-sec fx" ${n()}><h3>${t.h_out}</h3><div>${t.out.map(x=>`<p>${x}</p>`).join('')}<figure class="cfig"><img src="${t.fig}" alt="" loading="lazy"><figcaption>${t.figcap}</figcaption></figure></div></section>
  <blockquote class="cs-quote fx" ${n()}>${t.quote}</blockquote>
  <div class="cs-links fx" ${n()}>${t.links.map(l=>`<a href="${l[1]}" ${l[1][0]=='h'?'target="_blank" rel="noopener"':''}>${l[0]} <span>&#8599;</span></a>`).join('')}</div>
  </div>`}
function sheetHTML(p){const L=I18N[lang];
  return `<div class="hd ${p.cls}"><div class="hdst seen${p.desk?' desk':''}">${pcs(p)}</div></div><div class="body"><div class="kick fx" style="--k:0">${p.cat[lang]}</div><h2 class="fx" style="--k:1">${p.title}</h2><p class="lead fx" style="--k:2">${p.sum[lang]}</p>
  <dl class="fx" style="--k:3"><dt>${L.role_l}</dt><dd>${p.role[lang]}</dd><dt>${L.kind_l}</dt><dd>${p.kind[lang]}</dd><dt>${L.stack_l}</dt><dd><div class="chips">${p.stack.map(s=>`<span>${s}</span>`).join('')}</div></dd></dl></div>${csExtra(p)}`}
function clipFrom(t){let r=t.getBoundingClientRect();const s=sheet.getBoundingClientRect();
  /* the page is scaled while the sheet is open; aim at where the tile will be once it is back at scale 1 */
  const pg=$('.page'),k=new DOMMatrix(getComputedStyle(pg).transform).a||1;
  if(k!==1){const pr=pg.getBoundingClientRect(),ox=pr.left+pr.width/2,oy=pr.top;
    r={left:ox+(r.left-ox)/k,right:ox+(r.right-ox)/k,top:oy+(r.top-oy)/k,bottom:oy+(r.bottom-oy)/k}}
  const top=Math.max(0,r.top-s.top),left=Math.max(0,r.left-s.left),right=Math.max(0,s.right-r.right),bottom=Math.max(0,s.bottom-r.bottom);
  return `inset(${top}px ${right}px ${bottom}px ${left}px round 36px)`}
let ctok=0;
function openCase(i,t,html){
  ctok++;cs.classList.remove('closing');openTile=t;sheet.innerHTML=html||sheetHTML(P[i]);sheet.scrollTop=0;sheet.classList.remove('morph');
  cs.classList.add('open');cs.setAttribute('aria-hidden','false');
  sheet.style.setProperty('--clip',clipFrom(t));void sheet.offsetWidth;
  document.documentElement.classList.add('case-open');lenis&&lenis.stop();tip.classList.remove('show');
  requestAnimationFrame(()=>{sheet.classList.add('morph');sheet.style.setProperty('--clip','inset(0 round 40px)');cs.classList.add('show');sheet.focus({preventScroll:true})});
}
function closeCase(){
  if(!cs.classList.contains('open'))return;
  if(cs.classList.contains('closing'))return;
  const tok=++ctok;
  cs.classList.remove('show');cs.classList.add('closing');
  sheet.style.setProperty('--clip',clipFrom(openTile));
  document.documentElement.classList.remove('case-open');
  setTimeout(()=>{if(tok!==ctok)return;
    sheet.classList.remove('morph');cs.classList.remove('open');cs.setAttribute('aria-hidden','true');
    void sheet.offsetWidth;cs.classList.remove('closing');
    if(lenis){lenis.scrollTo(window.scrollY,{immediate:true,force:true});lenis.start()}},800);
}
$('#x').addEventListener('click',closeCase);$('#scrim').addEventListener('click',closeCase);
addEventListener('keydown',e=>{if(e.key==='Escape')closeCase()});
$('#lang').addEventListener('click',()=>{lang=lang==='id'?'en':'id';localStorage.setItem('mk-lang',lang);applyLang()});
addEventListener('resize',()=>placeInd());


/* themed dropdowns: native <select> stays as the form value, a button + listbox sits on top */
const SELS=[];
function ddMain(t){return (t||'').split(' · ')[0]}
function ddBuild(o){const sel=o.sel;
  o.list.innerHTML=[...sel.options].map((op,i)=>{const p=(op.textContent||'').split(' · ');return `<li role="option" id="${sel.id}-o${i}" data-i="${i}" aria-selected="${i===sel.selectedIndex}"><span>${p[0]}</span>${p[1]?`<small>${p[1]}</small>`:''}</li>`}).join('');
  $('.dd-v',o.btn).textContent=ddMain(sel.options[sel.selectedIndex].textContent);
  o.btn.classList.toggle('ph',sel.options[sel.selectedIndex].value==='');}
function refreshSelects(){SELS.forEach(ddBuild)}
function ddSet(o,i,close){o.hl=i;$$('li',o.list).forEach((li,k)=>li.classList.toggle('hl',k===i));
  const li=o.list.children[i];if(li){const t=li.offsetTop,b=t+li.offsetHeight;if(t<o.list.scrollTop)o.list.scrollTop=t-6;else if(b>o.list.scrollTop+o.list.clientHeight)o.list.scrollTop=b-o.list.clientHeight+6}}
function ddOpen(o){SELS.forEach(x=>x!==o&&ddClose(x));
  const r=o.btn.getBoundingClientRect();o.wrap.classList.toggle('up',innerHeight-r.bottom<300&&r.top>innerHeight-r.bottom);
  o.wrap.classList.add('open');o.btn.setAttribute('aria-expanded','true');ddSet(o,o.sel.selectedIndex)}
function ddClose(o){o.wrap.classList.remove('open');o.btn.setAttribute('aria-expanded','false')}
function ddPick(o,i){o.sel.selectedIndex=i;o.sel.dispatchEvent(new Event('change',{bubbles:true}));ddBuild(o);ddClose(o)}
function initSelects(){
  $$('#cform select').forEach(sel=>{
    const wrap=document.createElement('div');wrap.className='dd';sel.parentNode.insertBefore(wrap,sel);wrap.append(sel);
    sel.classList.add('dd-native');sel.tabIndex=-1;sel.setAttribute('aria-hidden','true');
    const btn=document.createElement('button');btn.type='button';btn.className='dd-btn';btn.setAttribute('aria-haspopup','listbox');btn.setAttribute('aria-expanded','false');
    btn.innerHTML='<span class="dd-v"></span><svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 4.5 6 8l3.5-3.5"/></svg>';
    const list=document.createElement('ul');list.className='dd-list';list.setAttribute('role','listbox');list.tabIndex=-1;
    wrap.append(btn,list);
    const lab=document.querySelector('label[for="'+sel.id+'"]');if(lab){lab.id=lab.id||sel.id+'-l';btn.setAttribute('aria-labelledby',lab.id);lab.addEventListener('click',e=>{e.preventDefault();btn.focus()})}
    const o={sel,wrap,btn,list,hl:0};SELS.push(o);ddBuild(o);
    btn.addEventListener('click',()=>wrap.classList.contains('open')?ddClose(o):ddOpen(o));
    list.addEventListener('pointerdown',e=>e.preventDefault());
    list.addEventListener('click',e=>{const li=e.target.closest('li');if(li)ddPick(o,+li.dataset.i);btn.focus()});
    list.addEventListener('pointermove',e=>{const li=e.target.closest('li');if(li)ddSet(o,+li.dataset.i)});
    btn.addEventListener('keydown',e=>{const n=sel.options.length,open=wrap.classList.contains('open');
      if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();if(!open)return ddOpen(o);ddSet(o,(o.hl+(e.key==='ArrowDown'?1:n-1))%n)}
      else if(e.key==='Home'&&open){e.preventDefault();ddSet(o,0)}else if(e.key==='End'&&open){e.preventDefault();ddSet(o,n-1)}
      else if(e.key==='Enter'||e.key===' '){e.preventDefault();open?ddPick(o,o.hl):ddOpen(o)}
      else if(e.key==='Escape'&&open){e.preventDefault();e.stopPropagation();ddClose(o)}
      else if(e.key==='Tab')ddClose(o)});
  });
  document.addEventListener('pointerdown',e=>SELS.forEach(o=>{if(!o.wrap.contains(e.target))ddClose(o)}));
}

/* blog + contact */
const POSTS=[{"slug": "judging-an-ai-patch-with-a-hidden-test", "title": "Judging a coding agent's patch with a test it never saw", "date": "2026-11-30", "sum": "I built Repro Doctor, a harness that lets a model repair a broken TypeScript repo, then grades the patch with a hidden test. The honest results, including where it does not work.", "tags": "ai, evaluation", "html": "<p>Once a coding agent hands back a diff, there is one question that matters: do I believe it?</p>\n<p>The obvious check is to run the tests. The problem is that an agent that can see the check can make the check pass without fixing anything, and in a transcript the two outcomes look identical. Reviewing a patch closely enough to trust it costs about as much attention as writing it.</p>\n<h2>The idea: an oracle the agent cannot reach</h2>\n<p>Repro Doctor is my attempt at an answer. It is a harness that copies a broken TypeScript repository into a sandbox, lets a model run a repair loop on the copy, and only after the session ends scores the result with a test the model never saw.</p>\n<p>A few design choices matter more than the code:</p>\n<ul>\n<li><strong>The oracle lives outside the workspace.</strong> The pass/fail signal comes from a program stored outside the workspace, mounted read-only, run in a separate container on a fresh copy of the repaired tree, after the session has ended. The repository is checksummed before and after to show it was not touched.</li>\n<li><strong>Same model, same budget, two structures.</strong> The baseline gets a generic instruction. The advanced setup adds a preflight, a hypothesis ledger, a minimal-patch instruction and one feedback retry. Everything else is held equal, and the extra turn and oracle run the advanced setup spends are written down in <code>docs/EVALUATION.md</code> instead of left for the reader to find.</li>\n<li><strong>Test on a repository I did not write.</strong> My ten fixtures are mine, so a good score could just mean I wrote both halves of a puzzle. I added a real case on commander.js, using commander's own regression test from the PR that fixed the bug as the oracle.</li>\n</ul>\n<h2>The honest results</h2>\n<p>After 140 runs (70 per mode), advanced minus baseline is +12.9 points, with a 95% confidence interval of -2.8 to +27.6. That interval includes zero, and the repository says so out loud: by the decision rule fixed before the batch ran, that is a null result. The headline comparison is not statistically distinguishable from noise yet.</p>\n<p>On commander.js the result was more interesting than a score. All 1,371 of its own tests pass while the bug is still present. The agent did not repair it. The patches it produced on commander and on a second real repository each looked plausible, and each was rejected by the upstream project's own regression tests. That is exactly the failure mode the harness exists to catch.</p>\n<p>The real-repository runs also exposed seven defects in my own harness, not in the agent: stripped dependencies, a budget line off by six calls, a file reader that showed only the first 4% of an 87,607-byte file, and four more. All fixed and covered by regression tests. A benchmark you cannot trust is worse than no benchmark.</p>\n<h2>Where this leaves the harness</h2>\n<p>The repair scoring is still an open question; the numbers do not yet establish that the advanced structure helps. Separate from the scoring, the harness has a <code>verify</code> command: it applies any unified diff, from another agent, a colleague or git, and returns a verdict with no model and no API key. Docker and an OpenAI API key are only needed for the repair loop.</p>\n<p>Code and evaluation notes: <a href=\"https://github.com/lanss-id/repro-doctor\">github.com/lanss-id/repro-doctor</a>, with the walkthrough on the <a href=\"https://lanss-id.github.io/repro-doctor/\">project page</a>.</p>"}, {"slug": "the-147-file-branch", "title": "The 147-file branch", "date": "2026-11-30", "sum": "The first version of an audio studio redesign I worked on grew to 147 files on one branch. The case study on my work page records how it shipped instead. Some notes on small pull requests.", "tags": "workflow, code-review", "html": "<p>The work page of this site carries a case study I can only tell in public-safe detail, because the code is my employer's and private. The facts it records are these: I redesigned an audio studio from separate tools into one page with a single session feed for Text to Speech, Music, Sound Effects and Transform. The first version of that redesign grew to 147 files on one branch. I split it into small pull requests, in increments of at most about 400 lines, so reviewers could actually review it. Change Voice, Transcribe and Video to Sound each have an end-to-end journey, and each journey passed before the redesign went to the team's staging environment in early November 2026.</p>\n<p>That is the documented part. What follows is not a claim about what happened there, just the general practice the story points at, spelled out because I get asked about it.</p>\n<p>A pull request has two budgets, and they are not the same. The author budget is how much context the person who wrote the change can hold. The reviewer budget is how much a colleague can actually read in one sitting, and it is almost always smaller. A branch that only respects the author budget tends to get a ceremonial review: scroll, nod, approve the shape of the diff.</p>\n<p>A size limit like 400 lines is not really about the number. It is a forcing function with two useful effects. It keeps each PR inside a reviewer's sitting, so feedback comes back about substance instead of about the diff's shape. And it makes coupling visible early: a change that cannot be split into pieces that each stand alone is usually telling you something about its own design.</p>\n<p>The other habit the case study records is cutting verification along user journeys rather than along files. \"This journey works end to end\" is a statement a reviewer can check and disagree with. \"These 40 files changed\" is not.</p>\n<p>None of this is exotic. It is the same advice floating around every engineering team, written down here so the next time a branch starts growing past one sitting, the rule is already on record: split it before it gets a PR.</p>"}];
const FM={id:{ok:'Inquiry sudah tersimpan. Alan bakal baca dan ngabarin lewat email.',bad:'Inquiry-nya belum kekirim. Coba lagi, atau hubungi lewat email atau WhatsApp.',inv:'Cek dulu kolom yang ditandai.',req:'Kolom ini wajib diisi',short:'Ceritain dikit lebih lengkap, minimal 20 karakter',emailbad:'Cek isi email',sending:'Mengirim…',soon:'Booking online belum aktif. Email aja beberapa pilihan waktu (UTC+7), nanti Alan konfirmasi.',sched:'Jadwalin lewat email',open:'Buka halaman jadwal',rate:'Kebanyakan inquiry dalam waktu singkat. Tunggu 10 menit atau hubungi lewat email.',read:'Baca'},
 en:{ok:'Inquiry saved. Alan will read it and follow up by email.',bad:'The inquiry did not send. Try again, or reach out by email or WhatsApp.',inv:'Check the marked fields first.',req:'This field is required',short:'Add a little more detail, at least 20 characters',emailbad:'Check the email address',sending:'Sending…',soon:'Online booking is not live yet. Email a few time options (UTC+7) and Alan will confirm.',sched:'Schedule by email',open:'Open booking page',rate:'Too many inquiries in a short time. Wait 10 minutes or email instead.',read:'Read'}};
const CAL_URL=window.__CAL_URL||'';
function renderBlog(){const g=$('#posts');if(!g)return;
  g.innerHTML=POSTS.map((p,i)=>`<button class="post-card" data-p="${i}" type="button"><div class="cv"><img src="/redesign/assets/${p.slug}.svg" alt="" loading="lazy"></div><div class="pt"><div class="meta">${p.date} · ${p.tags}</div><h3>${p.title}</h3><p>${p.sum}</p></div></button>`).join('');
  $$('.post-card',g).forEach(b=>b.addEventListener('click',()=>{const p=POSTS[+b.dataset.p];
    openCase(0,b,`<div class="hd t1"><img src="/redesign/assets/${p.slug}.svg" alt=""></div><div class="body"><div class="kick">${p.date} · ${p.tags}</div><h2>${p.title}</h2><div class="post-body">${p.html}</div></div>`)}));}
function calStart(){const fr=$('#cal-slot iframe');if(!fr||fr.src)return;fr.src=fr.dataset.src}
function renderCal(){const f=FM[lang],el=$('#cal-slot');if(!el)return;
  if(!CAL_URL){el.innerHTML=`<p style="margin:0 0 14px;color:var(--muted)">${f.soon}</p><a class="btn" href="mailto:maulanakayyis354@gmail.com?subject=${encodeURIComponent(lang==='id'?'Jadwal call':'Schedule a call')}">${f.sched}</a>`;return}
  const link=el.querySelector('p a.ul');
  if(link){link.textContent=f.open;return}
  const src=CAL_URL+(CAL_URL.includes('?')?'&':'?')+'embed=true';
  el.innerHTML=`<div class="calfr"><div class="cal-sk" aria-hidden="true"><i></i><i></i><i></i></div><iframe data-src="${src}" title="Cal"></iframe></div><p><a class="ul" href="${CAL_URL}">${f.open}</a></p>`;
  const fr=el.querySelector('iframe'),fx=el.querySelector('.calfr');
  fr.addEventListener('load',()=>fx.classList.add('ready'));
  /* start loading Cal right after the page is idle, not when the user scrolls to it */
  const go=()=>{('requestIdleCallback' in window)?requestIdleCallback(calStart,{timeout:2500}):setTimeout(calStart,1200)};
  document.readyState==='complete'?go():addEventListener('load',go,{once:true});
  if('IntersectionObserver' in window){new IntersectionObserver((en,o)=>{if(en.some(x=>x.isIntersecting)){calStart();o.disconnect()}},{rootMargin:'1500px 0px'}).observe(el)}}
/* auto-fit the Cal embed height to its content (Cal posts __dimensionChanged to the parent) */
if(!window.__calFit){window.__calFit=true;addEventListener('message',e=>{
  try{const d=e.data;if(!d||d.originator!=='CAL'||d.type!=='__dimensionChanged')return;
    const f=document.querySelector('#cal-slot iframe');if(!f||!window.__CAL_URL)return;
    if(e.origin!==new URL(window.__CAL_URL).origin)return;
    const h=Math.ceil(d.data&&d.data.iframeHeight);if(h>100&&h<3000)f.style.height=h+'px'}catch(_){}})}
try{if(window.__CAL_URL){const o=new URL(window.__CAL_URL).origin;if(!document.querySelector('link[rel=preconnect][href^="'+o+'"]')){const l=document.createElement('link');l.rel='preconnect';l.href=o;l.crossOrigin='';document.head.appendChild(l)}}}catch(_){}
let attempt=null;
const cf=$('#cform');initSelects();cf.addEventListener('reset',()=>setTimeout(refreshSelects,0));
cf.addEventListener('submit',async e=>{e.preventDefault();const f=FM[lang];
  $$('.err',cf).forEach(x=>x.textContent='');const msg=$('#fmsg');msg.className='fmsg';msg.textContent='';
  const d=new FormData(cf);const errs={};
  const name=(d.get('name')||'').trim(),email=(d.get('email')||'').trim(),problem=(d.get('problem')||'').trim();
  if(!name)errs.name=f.req;if(!email)errs.email=f.req;else if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))errs.email=f.emailbad;
  if(!problem)errs.problem=f.req;else if(problem.length<20)errs.problem=f.short;if(!d.get('consent'))errs.consent=f.req;
  if(Object.keys(errs).length){for(const k in errs){const x=$('[data-e="'+k+'"]',cf);if(x)x.textContent=errs[k]}msg.className='fmsg bad';msg.textContent=f.inv;return}
  const payload={locale:lang,name,email,company:d.get('company'),problem,service:d.get('service'),budget:d.get('budget'),timeline:d.get('timeline'),website:d.get('website'),consent:true,
    attribution:{source:'',medium:'',campaign:'',landingPage:location.pathname,referrer:''}};
  const ser=JSON.stringify(payload);if(!attempt||attempt.p!==ser)attempt={p:ser,id:crypto.randomUUID()};
  const btn=$('#f-send');btn.disabled=true;msg.textContent=f.sending;
  try{const r=await fetch('/api/inquiries',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...payload,submissionId:attempt.id}),signal:AbortSignal.timeout(20000)});
    const j=await r.json().catch(()=>({}));
    if(r.ok&&j.ok===true&&typeof j.id==='string'){msg.className='fmsg ok';msg.textContent=f.ok+' ('+j.id+')';cf.reset();attempt=null}
    else{if(r.status===409)attempt=null;if(j.fieldErrors)for(const k in j.fieldErrors){const x=$('[data-e="'+k+'"]',cf);if(x)x.textContent=f.inv}
      msg.className='fmsg bad';msg.textContent=r.status===429?f.rate:r.status===422?f.inv:f.bad}}
  catch(_){msg.className='fmsg bad';msg.textContent=f.bad}
  btn.disabled=false});
/* boot */
applyLang();renderBlog();renderCal();observe();
const go=()=>{document.documentElement.classList.add('go');$$('.hero [data-reveal]').forEach(e=>e.classList.add('is-in'))};
document.fonts.ready.then(()=>{placeInd();setTimeout(go,150)});

}

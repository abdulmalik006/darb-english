/* اضغط على أي كلمة إنجليزية: معناها، متى تستخدمها، ليش جات هنا، ولو شلناها وش يصير */
const X=(()=>{
const WRE=/[A-Za-zé]+(?:['’][A-Za-z]+)?(?:-[A-Za-z]+)*/g;const D=window.D2;
/* نفس تقطيع سكربت التجهيز */
const PW=/[A-Za-zé'’]+(?:-[A-Za-z]+)*/g;
const toks=s=>[...s.matchAll(PW)].map(m=>({w:m[0].replace(/’/g,"'").replace(/^'+|'+$/g,''),a:m.index,b:m.index+m[0].length}));
let VOC=null,EXS=null,PHR=null;
const clean=t=>t.replace(/\s*\(.*?\)\s*$/,'').trim();
function voc(){if(VOC)return VOC;VOC={};Object.values(W).forEach(w=>{const k=clean(w.en).toLowerCase();if(!VOC[k])VOC[k]=w});return VOC}
function phrases(){if(PHR)return PHR;PHR=Object.keys(voc()).filter(k=>/\s/.test(k)).map(k=>[k,k.split(/\s+/)]);return PHR}
function exs(){if(EXS)return EXS;EXS=[];const add=(l,r)=>{const t=speakText(l[0]);if(/\s/.test(t))EXS.push([t,l[1].replace(/^[أب]:\s*|^(الطبيب|المريض|الدكتور):\s*/,''),r])};
  DATA.forEach((L,k)=>L.days.forEach(d=>{if(d.type==='learn'){d.sents.forEach(s=>add(s,k));d.story.forEach(s=>add(s,k));d.rule.ex.forEach(s=>add(s,k))}}));return EXS}
const CTR={"i'm":['I','am'],"you're":['you','are'],"he's":['he','is'],"she's":['she','is'],"it's":['it','is'],"we're":['we','are'],"they're":['they','are'],"that's":['that','is'],"i'll":['I','will'],"you'll":['you','will'],"he'll":['he','will'],"we'll":['we','will'],"i've":['I','have'],"we've":['we','have'],"name's":['name','is']};
function bases(w){const c=[];if(/'s$/.test(w))c.push([w.slice(0,-2),"حق (الملكية)"]);if(/s'$/.test(w))c.push([w.slice(0,-1),'حقهم']);
  (Chk.FORM[w]||[]).forEach(f=>{if(f.k!=='b')c.push([f.b,{s:'مع he / she / it',g:'مستمر (ing)',p:'ماضي',n:'تصريف ثالث'}[f.k]])});
  if(/ies$/.test(w))c.push([w.slice(0,-3)+'y','جمع']);if(/es$/.test(w))c.push([w.slice(0,-2),'جمع']);if(/s$/.test(w))c.push([w.slice(0,-1),'جمع']);
  if(/ly$/.test(w))c.push([w.slice(0,-2),'حال: كيف صار الشي']);if(/ied$/.test(w))c.push([w.slice(0,-3)+'y','ماضي']);if(/ed$/.test(w))c.push([w.slice(0,-2),'ماضي'],[w.slice(0,-1),'ماضي'],[w.slice(0,-3),'ماضي']);if(/ing$/.test(w))c.push([w.slice(0,-3),'مستمر (ing)'],[w.slice(0,-3)+'e','مستمر (ing)'],[w.slice(0,-4),'مستمر (ing)']);return c}
const fwm=w=>{const k=Object.keys(D.fw).find(k=>k===w||k.split(':')[0]===w);return k?D.fw[k][0]:''};
function mean(w){w=w.toLowerCase();const v=voc();if(v[w])return{ar:v[w].ar,base:w};if(D.g[w])return{ar:D.g[w],base:(Chk.FORM[w]||[{b:w}])[0].b};
  const f=fwm(w);if(f)return{ar:f,base:w};for(const[b,n]of bases(w)){const a=v[b]?v[b].ar:D.g[b]||fwm(b);if(a)return{ar:a,base:b,note:`${n} ${b}`}}return{ar:'',base:w}}
/* شرح دور الكلمة حسب مكانها */
function role(code,T){const c=code[0],r=code[1],t=T[+code.slice(2)];const g=code.length>2&&t?`<b class="en">${esc(t.w)}</b>`:'';const o=(k,y,m,v)=>({kind:k,why:y,rem:m,v});
  if(c==='N')return({s:()=>o('اسم','هي الفاعل: اللي نتكلم عنه أو اللي سوى الفعل. ومكانه بالإنجليزي قبل الفعل.','تنكسر الجملة، لأن ما نعرف مين اللي نتكلم عنه.','N'),
    o:()=>o('اسم',g?`هي المفعول: الشي اللي وقع عليه الفعل ${g}. ومكانه بعد الفعل.`:'هي المفعول، ومكانه بعد الفعل.',g?`تنقص الجملة: ${g} وش بالضبط؟`:'تنقص الجملة.','N'),
    p:()=>o('اسم',`تكمل ${g}. الكلمة ${g} ما توقف لحالها، لازم بعدها اسم.`,`تبقى ${g} معلقة وما بعدها شي، وتنكسر الجملة.`,'N'),
    b:()=>o('اسم','هي الخبر: تقول وش هو أو مين هو اللي نتكلم عنه.','توقف الجملة في النص وما تعطي معنى.','N'),
    c:()=>o('اسم',`جات قبل ${g} عشان تحدد نوعه: أي ${g}؟`,`تبقى الجملة صح غالباً، بس يضيع أي ${g} نقصد.`,'M'),
    t:()=>o('كلمة وقت','تقول متى صار الشي أو كم مرة.','تبقى الجملة صح غالباً، بس ما نعرف متى.','M'),
    e:()=>o('اسم','هي الشي الموجود. there is و there are لازم بعدها اسم.','تنكسر الجملة: فيه... وش اللي فيه؟','N'),
    v:()=>o('اسم','اسم اللي نناديه أو نكلمه، وعشان كذا مفصول بفاصلة.','تنشال عادي وما يتغير معنى الجملة.','O'),
    g:()=>o('ملكية',`الـ <b class="en">'s</b> معناها «حق»، وجات قبل ${g||'الشي'} عشان تقول حق مين.`,`تبقى الجملة صح غالباً، بس ما نعرف ${g||'الشي'} حق مين.`,'M')}[r]||(()=>o('اسم','اسم يكمل معنى الجملة هنا.','ينقص معنى الجملة.','M')))();
  if(c==='V')return({m:()=>o('فعل',`هي الفعل الأساسي: تقول وش سوى ${g||'الفاعل'}.`,'تنكسر الجملة. كل جملة إنجليزية لازم لها فعل.','N'),
    i:()=>o('فعل','جات بعد to، وبعد to الفعل يبقى على أصله بدون s ولا ed.','تبقى to معلقة وما نعرف وش المطلوب.','N'),
    a:()=>o('فعل',`جات بعد ${g||'فعل مساعد'}، وبعدها الفعل يبقى على أصله بدون s ولا ed.`,'تنكسر الجملة، لأن ما بقى فيها فعل أساسي.','N'),
    g:()=>o('فعل + ing','معها ing لأن الشي قاعد يصير، ولازم قبلها be ‏(am / is / are / was / were).','تنكسر الجملة، وما نعرف وش قاعد يصير.','N'),
    h:()=>o('فعل (تصريف ثالث)','جات بعد have، وبعد have نستخدم التصريف الثالث.','تنكسر الجملة.','N'),
    z:()=>o('فعل (تصريف ثالث)','جات بعد be: توصف حالة الشي، أو شي انسوى وما ذكرنا مين سواه.','تنكسر الجملة.','N'),
    c:()=>o('فعل أمر','الجملة طلب أو أمر، وعشان كذا بدأت بالفعل على طول بدون you.','يروح الطلب كله وتنكسر الجملة.','N')}[r]||(()=>o('فعل + ing','فعل مع ing يشتغل هنا كأنه اسم أو وصف.','ينقص معنى الجملة.','M')))();
  if(c==='J')return r==='a'?o('صفة',`توصف ${g}. والصفة بالإنجليزي تجي قبل الاسم، عكس العربي.`,`تبقى الجملة صح، بس يضيع الوصف وما نعرف كيف ${g}.`,'M'):r==='b'?o('صفة','هي الخبر: توصف الفاعل، وتجي بعد be.','توقف الجملة في النص: هو... وش فيه؟','N'):o('صفة','توصف الكلام اللي قبلها.','ينقص الوصف.','M');
  if(c==='R')return o('ظرف','تزيد تفصيل: كيف أو متى أو وين أو كم مرة.','تبقى الجملة صح غالباً، بس يضيع هالتفصيل.','O');
  if(c==='U')return r==='a'?o('رقم',`تحدد عدد ${g}.`,'يضيع العدد، وممكن تنكسر الجملة.','M'):o('رقم','رقم يحدد الوقت أو العدد.','يضيع الوقت أو العدد، وغالباً تنكسر الجملة.','N');
  if(c==='P')return o('تكملة فعل',g?`تكمل ${g}، ومعنى الاثنين مع بعض غير معنى كل وحدة لحالها.`:'تكمل الفعل اللي قبلها.',g?`يتغير معنى ${g} أو ينقص.`:'يتغير معنى الفعل.','M');
  if(c==='E')return o('حرف جر','تحدد المكان أو العلاقة بين الكلمتين.','تنكسر الجملة وتضيع العلاقة بينهم.','N');
  if(c==='I')return o('كلمة مستقلة','ترحيب أو رد، وتوقف لحالها.','تنشال وما تنكسر الجملة اللي بعدها.','O');
  return o('','تكمل معنى الجملة هنا.','ينقص معنى الجملة.','M')}
const VD={N:['ضرورية هنا','n'],M:['مؤثرة: بدونها يتغير المعنى','m'],O:['إضافية: تنشال عادي','o']};
/* يلف الكلمات عشان تنضغط */
function wz(text,ar,opt={}){const s=opt.s||speakText(text);const off=text.length-s.length;let h=esc(text.slice(0,off)),p=0;
  toks(s).forEach((t,i)=>{const raw=s.slice(t.a,t.b);const lead=raw.match(/^['’]*/)[0].length;const a=t.a+lead;if(!t.w)return;h+=esc(s.slice(p,a))+`<span class="w" data-i="${i}">${esc(s.slice(a,a+t.w.length))}</span>`;p=a+t.w.length});
  return `<span class="wz" dir="ltr" data-s="${esc(s)}" data-a="${esc(ar||'')}">${h+esc(s.slice(p))}</span>`}
const one=(w,ar)=>`<span class="wz" dir="ltr" data-s="${esc(clean(w))}" data-a="${esc(ar||'')}" data-one="1"><span class="w" data-i="0">${esc(w)}</span></span>`;
function info(s,i){const T=toks(s),t=T[i];if(!t)return null;const w=t.w,l=w.toLowerCase();const m=mean(w);const tag=(D.tag[TTS.fnv(s).toString(36)]||'').split(' ')[i];
  const r={w,l,ar:m.ar,note:m.note||'',base:m.base,T,t};
  if(tag&&tag[0]==='='){const f=D.fw[tag.slice(1)];if(f)Object.assign(r,{ar:f[0],when:f[1],why:f[2],rem:f[3],v:f[4],kind:'كلمة ربط وبناء'})}
  else if(CTR[l]){const[a,b]=CTR[l];Object.assign(r,{ar:r.ar||[fwm(a.toLowerCase()),b==='will'?'راح / بـ (مستقبل)':fwm(b)].filter(Boolean).join(' + '),kind:'اختصار',why:`كلمتين في وحدة: <b class="en">${a} ${b}</b>. الأولى الفاعل، والثانية ${b==='will'?'تخليها مستقبل':b==='have'?'تكمل المضارع التام':'تربطه باللي بعده'}.`,when:`في الكلام والرسائل العادية. في الإيميل الرسمي اكتبها كاملة: ${a} ${b}.`,rem:'تنكسر الجملة، لأن الفاعل والفعل راحوا مع بعض.',v:'N'})}
  else if(tag){Object.assign(r,role(tag,T))}
  else{const k=Object.keys(D.fw).filter(k=>k.split(':')[0]===l);if(k.length===1&&T.length>1){const f=D.fw[k[0]];Object.assign(r,{ar:f[0],when:f[1],why:f[2],rem:f[3],v:f[4]})}else if(k.length){r.ar=k.map(x=>D.fw[x][0]).slice(0,3).join(' · ');r.when=k.map(x=>D.fw[x][1]).slice(0,2).join(' ')}}
  const u=D.u[l]||D.u[m.base];if(u)r.when=u;
  const vb=Chk.V[m.base]&&(!tag||tag[0]==='V'||T.length===1)&&m.base!=='be'?Chk.V[m.base]:null;if(vb)r.vf=vb;
  const lw=T.map(x=>x.w.toLowerCase());r.ph=phrases().find(([k,p])=>{for(let a=Math.max(0,i-p.length+1);a<=i&&a+p.length<=T.length;a++)if(p.every((z,q)=>lw[a+q]===z||(q===0&&(Chk.FORM[lw[a]]||[]).some(f=>f.b===z))))return true});
  const lk=LV[S.cur]?DATA.findIndex(x=>x.id===S.cur):0;const re=new Set([l]);r.ex=exs().filter(e=>e[0]!==s&&e[2]<=Math.max(lk,view.lv?DATA.findIndex(x=>x.id===view.lv):0)&&toks(e[0]).some(x=>re.has(x.w.toLowerCase()))).sort((a,b)=>a[0].length-b[0].length).slice(0,40);
  if(r.ex.length>2)r.ex=pick(r.ex,2);return r}
let el=null,onClose=null;
const sayW=w=>TTS.say(w.toLowerCase()==='i'?'I':w.toLowerCase(),{alt:[w,w[0].toUpperCase()+w.slice(1)]});
function open(s,i,ar){const r=info(s,i);if(!r)return;if(!el){el=document.createElement('div');el.className='xp';el.setAttribute('role','dialog');el.setAttribute('aria-label','شرح الكلمة');document.body.appendChild(el);
    el.addEventListener('click',e=>{if(e.target===el||e.target.closest('.xpx')){e.stopPropagation();close()}else if(e.target.closest('.xpsay')){sayW(el._w)}else if(e.target.closest('.xpslow')){TTS.say(el._w.toLowerCase()==='i'?'I':el._w.toLowerCase(),{slow:true,alt:[el._w]})}else if(e.target.closest('.xprem')){const w=voc()[el._k];if(w){srsBad(w);addHard(w);Store.save();toast('أضفتها لكلماتك، وترجع لك بكرة')}}})}
  document.querySelectorAll('.w.sel').forEach(x=>x.classList.remove('sel'));
  el._w=r.w;el._k=voc()[r.l]?r.l:r.base;const V0=r.v&&VD[r.v];const sent=r.T.length>1;
  const cut=sent?`<span class="en">${esc(s.slice(0,r.t.a))}<s>${esc(s.slice(r.t.a,r.t.b))}</s>${esc(s.slice(r.t.b))}</span>`:'';
  el.innerHTML=`<div class="xpc"><div class="xph"><button class="play xpsay" aria-label="استمع">${ic('play')}</button><button class="play xpslow" aria-label="ببطء">${ic('slow')}</button><div class="xpw"><b class="en">${esc(r.w)}</b>${r.kind?`<small>${r.kind}</small>`:''}</div><button class="iconbtn xpx" aria-label="إغلاق">${ic('close')}</button></div>
   <p class="xpm">${esc(r.ar||'ما عندي معنى مسجل لها')}${r.note?` <small>(<bdi>${esc(r.note)}</bdi>)</small>`:''}</p>
   ${r.ph?`<p class="xpp">هنا جزء من عبارة: <b class="en">${esc(r.ph[0])}</b> = ${esc(voc()[r.ph[0]].ar)}</p>`:''}
   ${V0&&sent?`<p class="xpv ${V0[1]}">${V0[0]}</p>`:''}
   ${r.vf?`<div class="xpf en"><span>${r.vf.b}<small>أصل</small></span><span>${r.vf.s}<small>he/she/it</small></span><span>${r.vf.p}<small>ماضي</small></span><span>${r.vf.n}<small>بعد have</small></span><span>${r.vf.g}<small>الحين</small></span></div>`:''}
   ${r.when?`<section><h4>متى تستخدمها</h4><p>${esc(r.when)}</p></section>`:''}
   ${sent&&r.why?`<section><h4>ليش جات هنا</h4><p>${r.why}</p></section>`:''}
   ${sent&&r.rem?`<section><h4>لو شلناها</h4><p class="cut">${cut}</p><p>${r.rem}</p></section>`:''}
   ${r.ex.length?`<section><h4>أمثلة ثانية</h4>${r.ex.map(e=>`<div class="xpe">${sayBtn(e[0])}<div><span class="en">${esc(e[0])}</span><small>${esc(e[1])}</small></div></div>`).join('')}</section>`:''}
   ${voc()[el._k]?'<button class="btn ghost sm xprem">ذكرني فيها بكرة</button>':''}</div>`;
  el.classList.add('show');document.dispatchEvent(new CustomEvent('xopen'));sayW(r.w)}
function close(){if(!el||!el.classList.contains('show'))return;el.classList.remove('show');document.querySelectorAll('.w.sel').forEach(x=>x.classList.remove('sel'));document.dispatchEvent(new CustomEvent('xclose'))}
const fire=w=>{const z=w.closest('.wz');open(z.dataset.s,+w.dataset.i,z.dataset.a);w.classList.add('sel')};
document.addEventListener('click',e=>{const w=e.target.closest&&e.target.closest('.wz .w');if(!w)return;e.stopPropagation();e.preventDefault();if(w.closest('.nox'))return;fire(w)},true);
document.addEventListener('mouseup',e=>{const s=window.getSelection&&getSelection();if(!s||s.isCollapsed||!s.anchorNode)return;const n=s.anchorNode.parentElement;const w=n&&n.closest&&n.closest('.wz .w');if(w&&e.target!==w)setTimeout(()=>fire(w),0)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')close()});
/* الماوس فوق الكلمة: يطلع معناها */
let tip=null;if(window.matchMedia&&matchMedia('(hover:hover)').matches){document.addEventListener('mouseover',e=>{const w=e.target.closest&&e.target.closest('.wz .w');if(!w){if(tip)tip.classList.remove('show');return}
  const z=w.closest('.wz');if(z.closest('.nox'))return;const r=info(z.dataset.s,+w.dataset.i);if(!r||!r.ar)return;if(!tip){tip=document.createElement('div');tip.className='xtip';document.body.appendChild(tip)}tip.textContent=r.ar;const b=w.getBoundingClientRect();tip.style.left=Math.min(innerWidth-90,Math.max(90,b.left+b.width/2))+'px';tip.style.top=(b.top-8)+'px';tip.classList.add('show')})}
return {wz,one,open,close,info,mean,toks,isOpen:()=>!!(el&&el.classList.contains('show')),exs,clean,sayW}})();

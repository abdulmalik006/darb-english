/* تمارين درب: الكيبورد الإنجليزي، المراجعة المتباعدة، الكتابة، المحادثة، وقصص الاستماع */
const D2=window.D2,TALES=window.TALES||{};
DATA.forEach(L=>L.days.forEach(d=>{d.key=L.id+'-'+d.n}));

/* ---------- كلمات من برا الدروس ---------- */
const XW={};// lv-n -> words
DATA.forEach(L=>{const l=D2.x[L.id]||[];let k=0;L.days.forEach(d=>{if(d.type!=='learn')return;XW[d.key]=l.slice(k,k+4).map((x,i)=>{const o={id:`x-${d.key}-${i}`,en:x[0],ar:x[1],pr:'',lv:L.id,day:d.n,x:1};W[o.id]=o;return o});k+=4})});
[...Object.values(W).flatMap(w=>w.en.toLowerCase().match(/[a-z]{2,}/g)||[]),...Object.keys(D2.g).filter(k=>/^[a-z]+$/.test(k))].forEach(w=>Chk.COMMON.add(w));
X.exs().concat(Object.values(TALES).flatMap(t=>t.l)).forEach(s=>(s[0].toLowerCase().match(/[a-z]{2,}/g)||[]).forEach(w=>Chk.COMMON.add(w)));

/* ---------- المراجعة المتباعدة: الكلمة ترجع بعد ٣ ثم ٤ ثم ٥ ثم ٧ ثم ١٤ ثم ٣٠ يوم ---------- */
const IV=[3,4,5,7,14,30];
const dnum=()=>{const d=new Date();return Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5)};
const srsGet=id=>{const v=(S.srs||{})[id];if(!v)return null;const[a,b]=String(v).split('|');return{s:+a||0,due:+b||0}};
const srsSet=(id,s,due)=>{(S.srs=S.srs||{})[id]=s+'|'+due};
function srsOk(w){if(!w)return;const r=srsGet(w.id),t=dnum();if(!r){srsSet(w.id,0,t+IV[0]);return}if(r.due>t)return;const s=Math.min(IV.length-1,r.s+1);srsSet(w.id,s,t+IV[s])}
function srsBad(w){if(!w)return;srsSet(w.id,0,dnum()+1)}
function hit(w,ok){if(!w)return;if(ok){srsOk(w);easeHard(w)}else{srsBad(w);addHard(w)}}
const dayIdx=(lv,n)=>DATA.findIndex(x=>x.id===lv)*30+n;
function learned(lv,n){const m=dayIdx(lv,n);return ALLW.filter(w=>{const i=dayIdx(w.lv,w.day);return i<m||(dayRec(w.lv,w.day).best||0)>=80&&i!==m})}
function dueWords(lv,n,skip){const t=dnum();const due=[],never=[];learned(lv,n).forEach(w=>{if(skip.has(w.id))return;const r=srsGet(w.id);if(!r)never.push(w);else if(r.due<=t)due.push([r.due,w])});
  Object.keys(S.srs||{}).forEach(id=>{const w=W[id];if(w&&w.x&&!skip.has(id)){const r=srsGet(id);if(r.due<=t)due.push([r.due,w])}});
  due.sort((a,b)=>a[0]-b[0]);return{due:due.map(x=>x[1]),never:shuffle(never)}}
function prevLesson(lv,n){let li=DATA.findIndex(x=>x.id===lv),k=n-1;while(li>=0){const ds=DATA[li].days;for(let i=Math.min(k,ds.length);i>=1;i--)if(ds[i-1].type==='learn')return ds[i-1];li--;k=30}return null}

/* ---------- المهمات ---------- */
M_LEARN.length=0;M_LEARN.push(
 {id:'rule',ic:'book',t:'قاعدة اليوم',d:'اقرأ القاعدة، واضغط أي كلمة تبي تعرف ليش جات هنا',xp:10},
 {id:'cards',ic:'cards',t:'بطاقات الكلمات',d:'اسمع كل كلمة وكررها ٣ مرات بصوت عالي',xp:10},
 {id:'listen',ic:'ear',t:'اسمع واختر',d:'٣٠ سؤال: كلمات اليوم، والدرس السابق، ومراجعة، وكلمات من برا',xp:10},
 {id:'spell',ic:'keys',t:'اكتب كلمات اليوم',d:'نص كلمات اليوم. إذا غلطت تصلحها وتكمل',xp:10},
 {id:'order',ic:'blocks',t:'رتّب الجملة',d:'ركّب جمل اليوم كلمة كلمة، واسمعها كاملة',xp:10},
 {id:'write',ic:'pencil',t:'اكتب الجملة كاملة',d:'٤ جمل بس. تشوف المعنى وتكتبها، وأقول لك وين الخطأ',xp:15},
 {id:'story',ic:'chat',t:'قصة اليوم',d:'اسمع القصة ٣ مرات بالطريقة المشروحة',xp:10},
 {id:'quiz',ic:'target',t:'اختبار اليوم',d:'١٠ أسئلة. تحتاج ٨٠٪ عشان يفتح اليوم الجاي',xp:20},
 {id:'tale',ic:'ear',t:'قصة الاستماع',d:'',xp:15,tale:1},
 {id:'task',ic:'pencil',t:'اكتب من راسك',d:'اكتب اللي تبي بكلمات اليوم، والموقع يراجع كتابتك',xp:20,opt:1},
 {id:'chat',ic:'chat',t:'سولف مع درب',d:'ترد على حوار الدرس، وبعدها ٣ أسئلة عنك',xp:10,opt:1},
 {id:'speak',ic:'mic',t:'تحدي الكلام',d:'سجل صوتك واسمعه جنب الصوت الأصلي',xp:10,opt:1},
 {id:'match',ic:'puzzle',t:'لعبة التوصيل',d:'وصّل كل كلمة بمعناها بأسرع وقت',xp:10,opt:1});
M_REVIEW.length=0;M_REVIEW.push(
 {id:'cards',ic:'cards',t:'بطاقات الأسبوع',d:'مراجعة سريعة لكل كلمات الأسبوع',xp:10},
 {id:'listen',ic:'ear',t:'اسمع واختر',d:'٣٠ سؤال من كلمات الأسبوع والمراجعة',xp:10},
 {id:'spell',ic:'keys',t:'اكتب اللي تسمعه',d:'١٠ كلمات من الأسبوع. إذا غلطت تصلحها',xp:10},
 {id:'write',ic:'pencil',t:'اكتب الجملة كاملة',d:'٤ جمل من دروس الأسبوع',xp:15},
 {id:'quiz',ic:'target',t:'اختبار الأسبوع',d:'١٥ سؤال من كل الأسبوع',xp:30},
 {id:'match',ic:'puzzle',t:'توصيل سريع',d:'٣ جولات من كلمات الأسبوع',xp:10,opt:1});
M_EXAM[0].d='٣٠ كلمة من كل المستوى';
missionsFor=d=>(d.type==='learn'?M_LEARN:d.type==='review'?M_REVIEW:M_EXAM).filter(m=>!m.tale||TALES[d.key]).map(m=>m.tale?Object.assign({},m,{d:`${TALES[d.key].ar}: حوالي ${arNum(Math.round(TALES[d.key].d/60))} دقايق بكلمات الدرس`}):m);
const useOf=w=>D2.u[X.clean(w.en).toLowerCase()]||'';
const coreM=d=>missionsFor(d).filter(m=>!m.opt);

/* ---------- الكيبورد: إنجليزي دايم ---------- */
const KB=(()=>{
const CODE={Quote:["'",'"'],Comma:[',','<'],Period:['.','>'],Slash:['/','?'],Semicolon:[';',':'],Minus:['-','_'],Space:[' ',' '],Digit1:['1','!'],Digit2:['2','@'],Digit3:['3','#'],Digit4:['4','$'],Digit5:['5','%'],Digit6:['6','^'],Digit7:['7','&'],Digit8:['8','*'],Digit9:['9','('],Digit0:['0',')']};
const AR={'ض':'q','ص':'w','ث':'e','ق':'r','ف':'t','غ':'y','ع':'u','ه':'i','خ':'o','ح':'p','ش':'a','س':'s','ي':'d','ب':'f','ل':'g','ا':'h','أ':'h','ت':'j','ن':'k','م':'l','ك':';','ط':"'",'ئ':'z','ء':'x','ؤ':'c','ر':'v','ى':'n','ة':'m','و':',','ز':'.','ظ':'/','؟':'?','،':',','؛':';'};
const ISL=[...'\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669'];
let ar=false,cur=null,el=null,shift=false,num=false,rep=0;
const put=(i,t)=>{const a=i.selectionStart??i.value.length,b=i.selectionEnd??a;i.setRangeText(t,a,b,'end');i.dispatchEvent(new Event('input',{bubbles:true}))};
const del=i=>{let a=i.selectionStart,b=i.selectionEnd;if(a===b){if(!a)return;a--}i.setRangeText('',a,b,'end');i.dispatchEvent(new Event('input',{bubbles:true}))};
const touch=()=>S.set.kb!=='dev'&&matchMedia('(pointer:coarse)').matches;
const R1=['qwertyuiop','asdfghjkl','zxcvbnm'],R2=['1234567890','-:;()&"','.,?!\''];
function draw(){const rows=num?R2:R1;const k=c=>`<button type="button" class="k" data-k="${esc(c)}">${esc(shift&&!num?c.toUpperCase():c)}</button>`;
  el.innerHTML=`<div class="kr">${[...rows[0]].map(k).join('')}</div><div class="kr">${[...rows[1]].map(k).join('')}</div><div class="kr"><button type="button" class="k f ${shift?'on':''}" data-f="sh" aria-label="حرف كبير">⇧</button>${[...rows[2]].map(k).join('')}<button type="button" class="k f" data-f="bs" aria-label="مسح">⌫</button></div>
   <div class="kr"><button type="button" class="k f" data-f="num">${num?'abc':'123'}</button><button type="button" class="k" data-k="'">'</button><button type="button" class="k" data-k=",">,</button><button type="button" class="k sp" data-k=" ">space</button><button type="button" class="k" data-k=".">.</button><button type="button" class="k" data-k="?">?</button><button type="button" class="k f go" data-f="go">${cur&&cur._kb.go||'تحقق'}</button></div>`}
function show(){if(!el){el=document.createElement('div');el.className='kbd';el.dir='ltr';document.body.appendChild(el);
    const down=e=>{const b=e.target.closest('.k');if(!b){e.preventDefault();return}e.preventDefault();if(!cur||!document.body.contains(cur))cur=[...document.querySelectorAll('.inp')].find(x=>x._kb)||null;if(!cur)return;b.classList.add('hit');setTimeout(()=>b.classList.remove('hit'),110);
      if(b.dataset.k!=null){put(cur,shift&&!num?b.dataset.k.toUpperCase():b.dataset.k);if(shift){shift=false;draw()}}
      else if(b.dataset.f==='bs'){del(cur);clearInterval(rep);const c=cur;rep=setInterval(()=>{if(c===cur)del(c)},110);rep._=1}
      else if(b.dataset.f==='sh'){shift=!shift;draw()}else if(b.dataset.f==='num'){num=!num;draw()}
      else if(b.dataset.f==='go'){const f=cur._kb.enter;if(f)f()}};
    el.addEventListener('pointerdown',down);['pointerup','pointercancel','pointerleave'].forEach(x=>el.addEventListener(x,()=>clearInterval(rep)));el.addEventListener('mousedown',e=>e.preventDefault());el.addEventListener('click',e=>{e.preventDefault();e.stopPropagation()})}
  if(!el.classList.contains('show')||el._c!==cur)draw();el._c=cur;el.classList.add('show');document.documentElement.style.setProperty('--kbh',el.offsetHeight+'px');document.body.classList.add('kbon');if(cur)setTimeout(()=>cur&&cur.scrollIntoView({block:'nearest'}),30)}
function hide(){clearInterval(rep);if(el)el.classList.remove('show');document.body.classList.remove('kbon');cur=null;shift=false;num=false}
function bind(i,o={}){i._kb=o;i.setAttribute('lang','en');i.setAttribute('dir','ltr');['autocomplete','autocorrect','autocapitalize'].forEach(a=>i.setAttribute(a,'off'));i.setAttribute('spellcheck','false');
  if(touch())i.setAttribute('inputmode','none');
  const on=()=>{cur=i;if(touch())show()};i.addEventListener('focus',on);i.addEventListener('click',on);if(!o.lazy&&touch())setTimeout(()=>{if(document.body.contains(i))on()},0);
i.addEventListener('blur',()=>{if(cur===i)setTimeout(()=>{if(document.activeElement!==i&&cur===i)hide()},60)});
  i.addEventListener('keydown',e=>{if(e.isComposing&&e.keyCode===229)return;
    if(e.key==='Enter'&&!(o.multi&&e.shiftKey)){if(o.multi&&!o.enterChecks)return;e.preventDefault();if(o.enter)o.enter();return}
    if(e.ctrlKey||e.metaKey||e.altKey||e.key.length!==1&&e.key!=='Dead'&&!/[\u0600-\u06FF]/.test(e.key))return;
    const L=/^Key([A-Z])$/.exec(e.code);if(L){if(/[A-Za-z]/.test(e.key)&&e.key.length===1){ar=false;return}ar=true;e.preventDefault();put(i,e.shiftKey!==e.getModifierState('CapsLock')?L[1]:L[1].toLowerCase());return}
    const c=CODE[e.code];if(c&&(ar&&e.key!==' '||e.key.charCodeAt(0)>127)){e.preventDefault();put(i,c[e.shiftKey?1:0])}});
  i.addEventListener('input',()=>{const v=i.value;if(!/[\u0600-\u06FF\u200e\u200f‘’“”]/.test(v))return;const p=i.selectionStart;const t=v.replace(/لا/g,'b').replace(/[‘’]/g,"'").replace(/[“”]/g,'"').replace(/[\u200e\u200f]/g,'').replace(/[\u0600-\u06FF]/g,c=>AR[c]!=null?AR[c]:ISL.includes(c)?String(ISL.indexOf(c)):'');if(t!==v){i.value=t;const q=Math.max(0,p+t.length-v.length);i.setSelectionRange(q,q)}});
  return i}
return {bind,hide,touch}})();

/* ---------- الرد على الإجابة: الصح يمشي لحاله، والخطأ يوقف ---------- */
const alive=sh=>()=>document.body.contains(sh);
let flT=0;
function flash(html,ms,next){const live=alive($('#actSheet'));let f=$('.fl');if(!f){f=document.createElement('button');f.className='fl';document.body.appendChild(f)}
  f.innerHTML=`${ic('check')}<span>${html}</span>`;void f.offsetWidth;f.classList.add('show');let done=false;clearTimeout(flT);
  const go=()=>{if(done)return;if(Hs.on){clearTimeout(flT);flT=setTimeout(go,400);return}done=true;clearTimeout(flT);f.classList.remove('show');if(live())next()};flT=setTimeout(go,ms);f.onclick=go}
function hideFb(){const fb=$('.fb');if(fb)fb.classList.remove('show');const f=$('.fl');if(f)f.classList.remove('show')}
function fbar(cls,html){let fb=$('.fb');if(!fb){fb=document.createElement('div');fb.className='fb';document.body.appendChild(fb)}fb.className='fb '+cls;fb.innerHTML=`<div class="wrap">${html}</div>`;void fb.offsetWidth;fb.classList.add('show');return fb}
function feedback(ok,corr,next,o={}){KB.hide();if(ok){flash(corr||'صح عليك!',o.ms||900,next);return}
  const live=alive($('#actSheet'));fbar('bad',`<h4>غلط. الصح:</h4><div class="corr">${corr||''}</div><button class="btn bad" id="fbNext">فهمت، كمّل</button>`);
  $('#fbNext').onclick=()=>{hideFb();if(live())next()};$('#fbNext').focus({preventScroll:true})}
/* بعد ما تركب الجملة: تسمعها، وتقدر تعيدها، وتكمل لحالها */
function sentFb(ok,s,next){const live=alive($('#actSheet'));let t=0,over=false;
  fbar(ok?'ok':'bad',`<h4>${ok?pick(['صح عليك!','بالضبط!','ممتاز!'],1)[0]:'غلط. الجملة الصحيحة:'}</h4><div class="corr big">${X.wz(s[0],s[1])}</div><small class="tip">اضغط أي كلمة تعرف ليش جات هنا</small><div class="row2"><button class="btn ghost" id="fbRe">${ic('play')} اسمعها مرة ثانية</button><button class="btn ${ok?'ok':'bad'}" id="fbNext">${ok?'التالي':'فهمت، كمّل'}</button></div>`);
  const go=()=>{if(over)return;over=true;clearTimeout(t);hideFb();X.close();if(live()){TTS.stop();next()}};
  const arm=()=>{clearTimeout(t);if(ok&&!over)t=setTimeout(()=>{if(over)return;if(!live()){over=true;return}if(X.isOpen()||Hs.on){arm();return}go()},2600)};
  const play=()=>{clearTimeout(t);TTS.say(s[0]).then(()=>{if(!over)arm()})};
  $('#fbNext').onclick=go;$('#fbRe').onclick=play;play()}

/* ---------- السابق: يرجع يشوف وش كتب وليش، وسؤاله الحالي يبقى مثل ما هو ---------- */
const Hs={on:false,k:0,el:null,foc:null,
  add(o){if(!A)return;(A.hist=A.hist||[]).push(o);const w=document.querySelector('#actSheet .shead .wrap');if(w&&!w.querySelector('#hBack')){const b=document.createElement('button');b.className='tg';b.id='hBack';b.textContent='السابق';b.onclick=()=>this.open();w.appendChild(b)}},
  open(){if(!A||!A.hist||!A.hist.length)return;this.foc=document.querySelector('#actBody .inp');KB.hide();TTS.stop();this.k=A.hist.length-1;if(!this.el){this.el=document.createElement('div');this.el.className='hs';this.el.setAttribute('role','dialog');this.el.setAttribute('aria-label','إجاباتك السابقة');document.body.appendChild(this.el);
      this.el.addEventListener('click',e=>{const b=e.target.closest('[data-h]');if(!b)return;const h=b.dataset.h;if(h==='x')this.close();else{this.k+=h==='p'?-1:1;TTS.stop();this.draw()}})}
    this.on=true;this.el.classList.add('show');this.draw()},
  off(){this.on=false;if(this.el)this.el.classList.remove('show')},
  close(){this.off();X.close();TTS.stop();const i=this.foc;if(i&&document.body.contains(i)&&!i.classList.contains('yes')&&!i.disabled){i.focus({preventScroll:true});if(KB.touch())i.click()}},
  draw(){const l=A.hist,h=l[this.k],sent=/\s/.test(h.en)&&!h.w;const f=(h.tries||[]).length;const res=!h.ok||f?['m',h.ok?'غلطت فيها وصلحتها':'كانت غلط']:h.help?['m','صح، مع تلميح']:['o','صح من أول مرة'];
    this.el.innerHTML=`<div class="shead"><div class="wrap"><button class="iconbtn" data-h="x" aria-label="رجوع لمكاني">${ic('close')}</button><h3>إجاباتك السابقة</h3><span class="cnt">${arNum(this.k+1)} من ${arNum(l.length)}</span></div></div>
     <div class="wrap sbody hsb"><p class="arbig" style="font-size:22px;text-align:center">${esc(h.ar)}</p><p class="xpv ${res[0]}">${res[1]}</p>
     ${h.mine?`<section><h4>${h.lbl||'كتبت'}</h4><p class="hsm en ${h.ok?'':'bad'}">${esc(h.mine)}</p></section>`:''}
     ${f?`<section><h4>أخطاءك فيها</h4><div class="why"><ul>${h.tries.map(t=>`<li>${t.m?`<p class="mk en">${t.m}</p>`:''}${t.x.map(x=>`<p>${x}</p>`).join('')}</li>`).join('')}</ul></div></section>`:''}
     <section><h4>الصح</h4><div class="hsc">${sayBtn(h.en)}<p class="en">${h.w?X.one(h.en,h.ar):X.wz(h.en,h.ar)}</p></div><small class="tip">اضغط أي كلمة يطلع لك شرحها</small></section>
     ${sent?`<details><summary>ليش انكتبت كذا؟ كلمة كلمة</summary><ul class="hsw">${X.toks(h.en).map((t,i)=>{const r=X.info(h.en,i);return`<li><p><b class="en">${esc(t.w)}</b> <span>${esc(r.ar||'')}</span></p><p>${r.why||''}</p></li>`}).join('')}</ul></details>`:h.w&&useOf(h.w)?`<section><h4>متى تستخدمها</h4><p>${esc(useOf(h.w))}</p></section>`:''}
      <div class="foot"><div class="row2" ${l.length<2?'hidden':''}><button class="btn ghost" data-h="p" ${this.k?'':'disabled'}>اللي قبله</button><button class="btn ghost" data-h="n" ${this.k<l.length-1?'':'disabled'}>اللي بعده</button></div><button class="btn" data-h="x" style="margin-top:10px">رجوع لمكاني</button></div></div>`;this.el.scrollTop=0}};
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&Hs.on&&!X.isOpen())Hs.close()},true);
document.addEventListener('click',e=>{if(e.target.closest('[data-hist]'))Hs.open()});

/* ---------- المقارنة بين اللي كتبته والمطلوب ---------- */
const EXP={"i'm":'i am',"you're":'you are',"he's":'he is',"she's":'she is',"it's":'it is',"we're":'we are',"they're":'they are',"that's":'that is',"what's":'what is',"where's":'where is',"who's":'who is',"there's":'there is',"here's":'here is',"how's":'how is',"don't":'do not',"doesn't":'does not',"didn't":'did not',"can't":'can not',cannot:'can not',"won't":'will not',"isn't":'is not',"aren't":'are not',"wasn't":'was not',"weren't":'were not',"couldn't":'could not',"wouldn't":'would not',"shouldn't":'should not',"mustn't":'must not',"haven't":'have not',"hasn't":'has not',"i'll":'i will',"you'll":'you will',"he'll":'he will',"we'll":'we will',"i've":'i have',"we've":'we have',"i'd":'i would',"let's":'let us',ok:'okay'};
const NOAP={};Object.keys(EXP).forEach(k=>{const n=k.replace("'",'');if(n!==k&&!/^(were|well|ill|wont|cant|hell|shell|id|its|lets)$/.test(n))NOAP[n]=k});NOAP.wont="won't";NOAP.cant="can't";
const normW=s=>norm(s).split(' ').filter(Boolean).map(w=>NOAP[w]||w);
const expand=a=>a.flatMap(w=>(EXP[w]||w).split(' '));
const same=(a,b)=>expand(normW(a)).join(' ')===expand(normW(b)).join(' ');
function diff(a,b){const n=a.length,m=b.length,d=[...Array(n+1)].map(()=>Array(m+1).fill(0));for(let i=0;i<=n;i++)for(let j=0;j<=m;j++)d[i][j]=!i?j:!j?i:Math.min(d[i-1][j-1]+(a[i-1]===b[j-1]?0:1.1),d[i-1][j]+1,d[i][j-1]+1);
  const o=[];let i=n,j=m;while(i||j){if(i&&j&&a[i-1]===b[j-1]){o.push(['=',a[--i],b[--j],i,j]);continue}if(i&&j&&Math.abs(d[i][j]-d[i-1][j-1]-1.1)<1e-6){i--;j--;o.push(['~',a[i],b[j],i,j]);continue}if(i&&Math.abs(d[i][j]-d[i-1][j]-1)<1e-6){i--;o.push(['-',a[i],null,i,j]);continue}j--;o.push(['+',null,b[j],i,j])}return o.reverse()}
const levd=(a,b)=>{const d=[...Array(b.length+1).keys()];for(let i=1;i<=a.length;i++){let p=d[0];d[0]=i;for(let j=1;j<=b.length;j++){const t=d[j];d[j]=Math.min(d[j]+1,d[j-1]+1,p+(a[i-1]===b[j-1]?0:1));p=t}}return d[b.length]};
/* التلميح: يحافظ على اللي كتبته، ويعالج أول مشكلة موجودة، وإذا ما فيه مشكلة يعطيك اللي بعده */
function nextFix(a,b){let best=null;for(let m=0;m<=b.length;m++){const ops=diff(a,b.slice(0,m));const c=ops.reduce((x,o)=>x+(o[0]==='='?0:1),0)+Math.abs(m-a.length)*.01;if(!best||c<best.c-1e-9)best={c,ops}}
  const k=best.ops.findIndex(o=>o[0]!=='=');if(k<0)return a.length<b.length?{k:'next',i:a.length,j:a.length}:null;const o=best.ops[k];return{k:o[0],i:o[3],j:o[4]}}
function hintLetter(v,t){const c=[...v.replace(/^\s+/,'')],T=[...t];const lc=x=>x.map(z=>z.toLowerCase());const f=nextFix(lc(c),lc(T));const B=(x,cl='')=>`<b class="en ${cl}">${x===' '?'مسافة':esc(x)}</b>`;
  if(!f)return{v:c.join(''),msg:'كتابتك كاملة، اضغط تحقق.'};
  if(f.k==='next'){c.push(T[f.j]);return{v:c.join(''),msg:`الحرف اللي بعده: ${B(T[f.j])}`}}
  if(f.k==='~'){const o=c[f.i];c[f.i]=T[f.j];return{v:c.join(''),msg:`هنا الخطأ: ${B(o,'bad')} لازم تصير ${B(T[f.j],'okc')}. صلّحته لك.`}}
  if(f.k==='-'){const o=c.splice(f.i,1)[0];return{v:c.join(''),msg:`هنا الخطأ: حرف ${B(o,'bad')} زايد. شلته لك.`}}
  c.splice(f.i,0,T[f.j]);return{v:c.join(''),msg:T[f.j]===' '?'هنا الخطأ: ناقصة مسافة. حطيتها لك.':`هنا الخطأ: ناقص حرف ${B(T[f.j],'okc')}. حطيته لك.`}}
const wkey=t=>normW(t).join(' ');
function forms(t){const w=t.split(' ').filter(wkey);const cs=(src,x)=>/^[A-Z]/.test(src)?x[0].toUpperCase()+x.slice(1):x;const fixI=x=>x.replace(/^i(?=$|')/,'I');
  const ex=w.flatMap(x=>{const k=wkey(x),e=EXP[k];if(!e||k==='ok')return[x];const p=(x.match(/[.,!?;:]+$/)||[''])[0];const q=cs(x,e).split(' ');q[q.length-1]+=p;return q.map(fixI)});
  const INV={};Object.entries(EXP).forEach(([k,e])=>{if(k.includes("'")&&!INV[e])INV[e]=k});const co=[];for(let i=0;i<w.length;i++){const y=w[i+1]&&!/[.,!?;:]$/.test(w[i])&&INV[wkey(w[i])+' '+wkey(w[i+1])];if(y){co.push(fixI(cs(w[i],y))+(w[i+1].match(/[.,!?;:]+$/)||[''])[0]);i++}else co.push(w[i])}
  return[w,ex,co]}
function hintWord(v,t){const c=v.split(/\s+/).filter(wkey),k=c.map(wkey);let T=null,bc=1e9;forms(t).forEach(f=>{const q=f.map(wkey);let m=1e9;for(let n=0;n<=q.length;n++)m=Math.min(m,diff(k,q.slice(0,n)).filter(o=>o[0]!=='=').length);if(m<bc){bc=m;T=f}});
  const f=nextFix(k,T.map(wkey));const B=(x,cl='')=>`<b class="en ${cl}">${esc(x.replace(/[.,!?;:]+$/,''))}</b>`;const out=()=>c.join(' ')+(c.length<T.length?' ':'');
  if(!f)return{v:v.trim(),msg:'جملتك كاملة، اضغط تحقق.'};
  if(f.k==='next'){c.push(T[f.j]);return{v:out(),msg:`الكلمة اللي بعدها: ${B(T[f.j])}`}}
  if(f.k==='~'){const o=c[f.i],part=f.i===c.length-1&&!/\s$/.test(v)&&wkey(T[f.j]).startsWith(wkey(o));c[f.i]=T[f.j];return{v:out(),msg:part?`كمّلت لك الكلمة: ${B(T[f.j])}`:`هنا الخطأ: ${B(o,'bad')} لازم تصير ${B(T[f.j],'okc')}. صلّحتها لك.`}}
  if(f.k==='-'){const o=c.splice(f.i,1)[0];return{v:out(),msg:`هنا الخطأ: ${B(o,'bad')} زايدة. شلتها لك.`}}
  c.splice(f.i,0,T[f.j]);return{v:out(),msg:`هنا الخطأ: ناقصة ${B(T[f.j],'okc')}. حطيتها لك.`}}
const putHint=(inp,h)=>{inp.value=h.v;inp.classList.remove('no');$('#why').innerHTML=`<p class="hnt">${h.msg}</p>`;inp.focus({preventScroll:true});inp.setSelectionRange(h.v.length,h.v.length)};
/* يرجع قائمة الأخطاء بالكلام العادي */
function explainDiff(got,s,reveal){const a=normW(got),b=normW(s[0]);const ops=diff(a,b);const Iw=w=>w==='i'?'I':/^i'/.test(w)?'I'+w.slice(1):w;const E=w=>`<b class="en">${esc(Iw(w))}</b>`;const msgs=[];
  const why=j=>{const i=X.info(speakText(s[0]),j);return i&&i.why?i.why:''};
  if(a.length===b.length&&a.slice().sort().join()===b.slice().sort().join())msgs.push('كلماتك كلها صح، بس الترتيب غلط.');
  else ops.forEach(([k,x,y,i,j])=>{if(k==='=')return;const ex=X.mean(y||'');
    if(k==='~'){const fx=(Chk.FORM[x]||[]).map(f=>f.b),fy=(Chk.FORM[y]||[]).map(f=>f.b);if(fx.some(q=>fy.includes(q)))msgs.push(`الفعل صح بس شكله غلط: ${E(x)} لازم تصير ${E(y)}. ${ex.note?`(${esc(ex.note)})`:''} ${why(j)}`);
      else if(levd(x,y)<=(y.length>4?2:1)&&!Chk.okW(x))msgs.push(`خطأ كتابة: ${E(x)} والصح ${E(y)}.`);
      else msgs.push(reveal?`مكان ${E(x)} نقول ${E(y)} (${esc(ex.ar)}). ${why(j)}`:`${E(x)} مو مكانها هنا. نحتاج كلمة معناها «${esc(ex.ar)}».`)}
    else if(k==='-')msgs.push(`${E(x)} زايدة، شيلها.`);
    else msgs.push(reveal||(X.info(speakText(s[0]),j)||{}).kind==='كلمة ربط وبناء'?`ناقصة ${E(y)}. ${why(j)}`:`ناقصة كلمة معناها «${esc(ex.ar)}».`)});
  const marked=ops.map(([k,x,y])=>k==='='?`<span>${esc(Iw(x))}</span>`:k==='~'?`<span class="bad">${esc(Iw(x))}</span>`:k==='-'?`<span class="bad cutw">${esc(Iw(x))}</span>`:`<span class="gap">＿</span>`).join(' ');
  return{msgs:msgs.slice(0,4),marked}}

/* ---------- القاعدة ---------- */
function actRule(sh){const r=A.d.rule;const lvl=A.lv==='l1'?'قاعدة نطق':'قاعدة اليوم';
  sh.innerHTML=actShell(lvl);
  $('#actBody').innerHTML=`<div class="rule"><p class="dayhead"><span class="kick">${lvl}</span></p><h2>${esc(r.t)}</h2><p class="x">${esc(r.x)}</p>
  <div class="exs">${r.ex.map(e=>`<div class="ex">${sayBtn(e[0])}<div class="tx"><div class="e">${X.wz(e[0],e[1])}</div><small>${esc(e[1])}${e[2]?' · النطق: '+esc(e[2]):''}</small></div><button class="play" data-say="${esc(e[0])}" data-slow="1" aria-label="ببطء">${ic('slow')}</button></div>`).join('')}</div>
  <div class="note gold" style="margin-top:16px"><p><b>جرّب:</b> اضغط أي كلمة في الأمثلة. يطلع لك معناها، ومتى تستخدمها، وليش جات هنا، ووش يصير لو شلناها.</p></div>
  <div class="foot"><button class="btn" id="done">فهمت القاعدة</button></div></div>`;
  $('#done').onclick=()=>finish()}

/* ---------- اسمع واختر: ٣٠ ---------- */
function listenQueue(){const own=A.words,N=30;if(A.hardMode)return pick(own,Math.min(N,own.length)).map(w=>({w,k:''}));
  const q=[],used=new Set();const add=(l,k,max)=>{let c=0;for(const w of l){if(q.length>=N||c>=max)break;if(used.has(w.id))continue;used.add(w.id);q.push({w,k});c++}};
  if(A.d.type!=='learn'){const D=dueWords(A.lv,A.n,new Set(own.map(w=>w.id)));add(shuffle(own),'',D.due.length?24:30);add(D.due,'مراجعة',N);add(shuffle(own),'',N);return shuffle(q)}
  own.forEach(w=>used.add(w.id));const pl=prevLesson(A.lv,A.n);const own2=shuffle(own).map(w=>({w,k:''}));
  if(pl)add(shuffle(pl.wl),'الدرس السابق',7);const D=dueWords(A.lv,A.n,used);add(D.due,'مراجعة',7);
  const c0=q.length;if(c0<14)add(D.never,'مراجعة',14-c0);add(XW[A.d.key]||[],'كلمة جديدة من برا',4);
  let rest=shuffle(q.concat(own2));const again=shuffle(own);let i=0;while(rest.length<N&&i<again.length)rest.push({w:again[i++],k:'',m:'ar'});return rest}
function actListen(sh){const qs=listenQueue();const total=qs.length;let i=0,left=total;sh.innerHTML=actShell('',0);
  const pool=ALLW.concat(Object.values(XW).flat());
  const near=(w,n)=>{const ok=x=>x.id!==w.id&&x.en.toLowerCase()!==w.en.toLowerCase()&&x.ar!==w.ar;const lv=pool.filter(x=>x.lv===w.lv&&ok(x));const sim=lv.filter(x=>x.en[0].toLowerCase()===w.en[0].toLowerCase()&&Math.abs(x.en.length-w.en.length)<3);const a=pick(sim,1);return a.concat(pick(lv.filter(x=>!a.includes(x)&&!a.some(y=>y.ar===x.ar||y.en===x.en)),n-a.length))};
  const draw=()=>{const q=qs[i],w=q.w;sh.querySelector('.prog i').style.width=(i/qs.length*100)+'%';const first=w.x&&!srsGet(w.id);const mode=q.m||(first?'en':i%2?'ar':'en');
    const opts=shuffle([w].concat(near(w,3)));
    $('#actBody').innerHTML=`<p class="cnt">${arNum(Math.min(i+1,qs.length))} من ${arNum(qs.length)}${q.k?` · <b>${q.k}</b>`:q.re?' · <b>إعادة</b>':''}</p><div class="qprompt"><p class="lbl">${mode==='en'?'اسمع واختر الكلمة المكتوبة':'اسمع واختر المعنى'}</p>
     <button class="speaker" data-say="${esc(w.en)}" aria-label="استمع">${ic('play')}</button>
     <div style="margin-top:12px"><button class="tg" data-say="${esc(w.en)}" data-slow="1">${ic('slow')} ببطء</button></div></div>
     <div class="opts two">${opts.map(o=>`<button class="opt ${mode==='en'?'en':''}" data-k="${o.id}">${esc(mode==='en'?o.en:o.ar)}</button>`).join('')}</div>`;
    const live=alive(sh);setTimeout(()=>{if(live()&&qs[i]===q)TTS.say(w.en)},200);
    document.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{document.querySelectorAll('.opt').forEach(x=>x.disabled=true);const ok=b.dataset.k===w.id;
      b.classList.add(ok?'right':'wrong');document.querySelector(`.opt[data-k="${w.id}"]`).classList.add('right');
      if(ok){A.right++;if(!q.re)hit(w,true)}else{A.wrong++;hit(w,false);if(!q.re)qs.push({w,k:'',re:1,m:mode==='en'?'ar':'en'})}
      if(!ok)TTS.say(w.en);
      Hs.add({w,en:w.en,ar:w.ar,ok,lbl:'اخترت',mine:ok?'':b.textContent});
      feedback(ok,`${X.one(w.en,w.ar)} = ${esc(w.ar)}`,()=>{i++;if(i>=qs.length)finish();else draw()},{ms:first?1900:850})})};
  if(!qs.length){finish();return}draw()}

/* ---------- كتابة كلمة: إذا غلطت تصلحها ---------- */
function spellBox(host,w,done){const cl=X.clean(w.en);let bad=0,over=false,help=false;const tries=[];
  host.innerHTML=`<div class="qprompt"><p class="lbl">اسمع واكتب الكلمة</p><button class="speaker" data-say="${esc(cl)}" aria-label="استمع">${ic('play')}</button>
    <p style="margin-top:12px;color:var(--muted)">المعنى: <b style="color:var(--ink)">${esc(w.ar)}</b></p></div>
    <input class="inp" id="sp" aria-label="اكتب الكلمة"><div class="blanks" id="bl">${esc(cl).replace(/[A-Za-z']/g,'_ ')}</div><div id="why" class="why" role="status"></div>
    <div class="row2" style="margin-top:14px"><button class="btn ghost sm" id="hint">تلميح</button><button class="btn ghost sm" data-say="${esc(cl)}" data-slow="1">${ic('slow')} ببطء</button></div>
    <div class="foot"><button class="btn" id="chk">تحقق</button></div>`;
  const inp=$('#sp');const live=alive(host);
  const check=()=>{if(over||!inp.value.trim())return;const v=norm(inp.value),t=norm(cl);const ok=v===t||v.replace(/[' ]/g,'')===t.replace(/[' ]/g,'');
    if(ok){over=true;inp.classList.remove('no');inp.classList.add('yes');Hs.add({w,en:cl,ar:w.ar,ok:true,help,tries,mine:inp.value.trim()});flash(bad?`تصلحت: <b class="en">${esc(cl)}</b>`:`<b class="en">${esc(cl)}</b> = ${esc(w.ar)}`,bad?1000:800,()=>done(!bad));return}
    bad++;inp._l=inp.value;inp.classList.add('no');TTS.say(cl);const g=[...v],c=[...t];const o=diff(g,c);tries.push({m:o.map(([k,x,y])=>k==='='?`<span>${esc(x)}</span>`:k==='+'?'<span class="gap">＿</span>':`<span class="bad">${esc(x)}</span>`).join(''),x:[]});
    $('#why').innerHTML=`<p class="mk en">${o.map(([k,x,y])=>k==='='?`<span>${esc(x)}</span>`:k==='+'?'<span class="gap">＿</span>':`<span class="bad">${esc(x)}</span>`).join('')}</p><p>${bad>1?`الصح: <b class="en big">${esc(cl)}</b>. اكتبها صح عشان نكمل.`:'فيه خطأ: الأحمر غلط أو زايد، والخط مكان حرف ناقص. صلّحها.'}</p>`;inp.focus({preventScroll:true})};
  KB.bind(inp,{enter:check});inp.addEventListener('input',()=>inp.classList.remove('no'));
  $('#chk').onclick=check;$('#hint').onclick=()=>{if(over)return;help=true;const h=hintLetter(inp.value,cl);if(/^هنا/.test(h.msg)&&inp._l!==inp.value)tries.push({x:[h.msg.replace(/ (صلّحته|شلته|حطيته|حطيتها) لك\.$/,'')]});putHint(inp,h)};
  setTimeout(()=>{if(live())TTS.say(cl)},200);inp.focus({preventScroll:true})}
function actSpell(sh){const own=A.words;const N=A.hardMode?20:A.d.type==='learn'?Math.ceil(own.length/2):10;const qs=shuffle(shuffle(own).sort((a,b)=>(S.hard[b.id]||0)-(S.hard[a.id]||0)).slice(0,N));let i=0;sh.innerHTML=actShell('',0);
  const draw=()=>{sh.querySelector('.prog i').style.width=(i/qs.length*100)+'%';spellBox($('#actBody'),qs[i],ok=>{ok?A.right++:A.wrong++;hit(qs[i],ok);i++;if(i>=qs.length)finish();else draw()})};draw()}

/* ---------- ترتيب الجملة ---------- */
function orderQ(s,host,onDone){const toks=s[0].split(' ');let bank=shuffle(toks.map((t,k)=>({t,k})));if(toks.length>2&&bank.every((b,j)=>b.k===j))bank.reverse();let ans=[];
  host.innerHTML=`<div class="qprompt"><p class="lbl">رتّب الكلمات عشان تكوّن الجملة</p><p class="arbig" style="font-size:22px">${esc(s[1])}</p></div>
    <div class="answer" id="ans"></div><div class="bank" id="bank">${bank.map((b,j)=>`<button class="wtile" data-j="${j}">${esc(b.t)}</button>`).join('')}</div>
    <p class="cnt" id="ohint"></p><div class="foot"><button class="btn" id="ock" disabled>تأكيد</button></div>`;
  let over=false;
  const paint=()=>{$('#ans').innerHTML=ans.map((j,p)=>`<button class="wtile" data-p="${p}">${esc(bank[j].t)}</button>`).join('');
    document.querySelectorAll('#bank .wtile').forEach(b=>b.classList.toggle('used',ans.includes(+b.dataset.j)));const full=ans.length===toks.length;$('#ock').disabled=!full||over;$('#ohint').textContent=full?'تبي تغيّر؟ اضغط أي كلمة فوق وترجع تحت':''};
  $('#ock').onclick=()=>{if(over||ans.length!==toks.length)return;over=true;$('#ock').disabled=true;$('#ohint').textContent='';const got=ans.map(j=>bank[j].t).join(' ');const ok=norm(got)===norm(s[0]);$('#ans').classList.add(ok?'yes':'no');setTimeout(()=>{if(document.body.contains(host)){Hs.add({en:s[0],ar:s[1],ok,lbl:'رتبتها',mine:got});onDone(ok)}},ok?250:500)};
  $('#bank').onclick=e=>{const b=e.target.closest('.wtile');if(!b||over||b.classList.contains('used'))return;ans.push(+b.dataset.j);const sw=bank[+b.dataset.j].t.replace(/[^A-Za-z']/g,'');if(sw)TTS.say(sw);paint()};
  $('#ans').onclick=e=>{const b=e.target.closest('.wtile');if(!b||over)return;ans.splice(+b.dataset.p,1);paint()}}
function actOrder(sh){const ss=shuffle(A.d.sents);let i=0;const re=new Set();sh.innerHTML=actShell('',0);
  const draw=()=>{sh.querySelector('.prog i').style.width=(i/ss.length*100)+'%';const s=ss[i];orderQ(s,$('#actBody'),ok=>{ok?A.right++:A.wrong++;if(!ok&&!re.has(s)){re.add(s);ss.push(s)}sentFb(ok,s,()=>{i++;if(i>=ss.length)finish();else draw()})})};draw()}

/* ---------- اكتب الجملة كاملة ---------- */
const arLine=a=>a.replace(/^[أب]:\s*|^(الطبيب|المريض|الدكتور):\s*/,'');
function writeItems(){const ok=s=>{const n=s[0].split(' ').length;return n>=3&&n<=12};const seen=new Set();const uniq=l=>l.filter(s=>{const k=norm(s[0]);if(seen.has(k))return false;seen.add(k);return true});
  const st=d=>d.story.map(l=>[speakText(l[0]),arLine(l[1])]);
  if(A.d.type!=='learn'){const ds=LV[A.lv].days.slice(Math.max(0,A.n-7),A.n-1).filter(x=>x.type==='learn');return pick(uniq(ds.flatMap(d=>d.sents)).filter(ok),4)}
  const d=A.d,pl=prevLesson(A.lv,A.n);const ex=d.rule.ex.filter(e=>/\s/.test(e[0])&&!/[(\/→]/.test(e[0]));
  const own=uniq(d.sents).filter(ok),rest=pick(uniq(ex).filter(ok),1).concat(pl?pick(uniq(pl.sents).filter(ok),1).map(s=>[s[0],s[1],'الدرس السابق']):[]);
  const main=pick(own,4-rest.length);return main.concat(rest,pick(uniq(st(d)).filter(ok),4-main.length-rest.length))}
function writeBox(host,s,done,o={}){let bad=0,over=false;const tries=[];const live=alive(host);
  host.innerHTML=`${s[2]?`<p class="cnt"><b>${s[2]}</b></p>`:''}<div class="qprompt"><p class="lbl">${o.lbl||'اكتبها بالإنجليزي'}</p><p class="arbig" style="font-size:23px">${esc(s[1])}</p></div>
   <textarea class="inp ta" id="wr" rows="2" aria-label="اكتب الجملة بالإنجليزي"></textarea><div id="why" class="why" role="status"></div>
   <div class="row2" style="margin-top:14px"><button class="btn ghost sm" id="hint">تلميح</button><button class="btn ghost sm" id="hear">${ic('play')} سمّعني إياها</button></div>
   <div class="foot"><button class="btn" id="chk">تحقق</button></div>`;
  const inp=$('#wr');let helped=false;
  const check=()=>{if(over||!inp.value.trim())return;
    if(same(inp.value,s[0])){over=true;KB.hide();inp.classList.remove('no');inp.classList.add('yes');$('#why').innerHTML='';Hs.add({en:s[0],ar:s[1],ok:true,help:helped,tries,mine:inp.value.trim()});sentFb(true,s,()=>done(!bad&&!helped));return}
    bad++;inp._l=inp.value;inp.classList.add('no');const r=explainDiff(inp.value,s,bad>1);tries.push({m:r.marked,x:explainDiff(inp.value,s,true).msgs});
    $('#why').innerHTML=`<p class="mk en">${r.marked}</p><ul>${r.msgs.map(m=>`<li>${m}</li>`).join('')}</ul>${bad>1?`<p class="ans">الجملة: ${X.wz(s[0],s[1])}</p><p>اكتبها صح عشان نكمل.</p>`:'<p>صلّح جملتك وتحقق مرة ثانية.</p>'}`;if(bad>1)TTS.say(s[0]);inp.focus({preventScroll:true});$('#why').scrollIntoView({block:'nearest'})};
  KB.bind(inp,{enter:check,multi:1,enterChecks:1});inp.addEventListener('input',()=>inp.classList.remove('no'));$('#chk').onclick=check;
  $('#hint').onclick=()=>{if(over)return;helped=true;const h=hintWord(inp.value,s[0]);if(/^هنا/.test(h.msg)&&inp._l!==inp.value)tries.push({x:[h.msg.replace(/ (صلّحتها|شلتها|حطيتها) لك\.$/,'')]});putHint(inp,h)};$('#hear').onclick=()=>{helped=true;TTS.say(s[0])};
  inp.focus({preventScroll:true})}
function actWrite(sh){const qs=writeItems();let i=0;sh.innerHTML=actShell('',0);const draw=()=>{sh.querySelector('.prog i').style.width=(i/qs.length*100)+'%';writeBox($('#actBody'),qs[i],ok=>{ok?A.right++:A.wrong++;i++;if(i>=qs.length)finish();else draw()})};draw()}

/* ---------- قصة اليوم ---------- */
function actStory(sh){const lines=A.d.story;let showEn=true,showA=showAr(A.lv,'story'),playing=false,run=0;
  const voiceOf=l=>/^B:|^Patient:/.test(l)?1:0;sh.innerHTML=actShell('قصة اليوم');
  const paint=()=>{$('#actBody').innerHTML=`<div class="note gold"><ol class="steps">
      <li>اضغط «شغّل القصة» واسمع بدون ما تقرأ (أخفِ النص).</li><li>اسمعها مرة ثانية وأنت تقرأ النص الإنجليزي.</li><li>شغّل الترجمة، واضغط أي كلمة ما فهمتها.</li></ol></div>
    <div class="toggles" style="margin-top:14px"><button class="tg" id="tEn" aria-pressed="${showEn}">النص الإنجليزي</button><button class="tg" id="tAr" aria-pressed="${showA}">الترجمة العربية</button></div>
    <div class="row2" style="margin-bottom:14px"><button class="btn sm" id="pl" style="width:100%">${ic('play')} ${playing?'إيقاف':'شغّل القصة'}</button><button class="btn ghost sm" id="pls" style="width:100%">${ic('slow')} ببطء</button></div>
    <div class="lines">${lines.map((l,k)=>`<div class="line" data-k="${k}"><button class="play lp" data-l="${k}" aria-label="استمع">${ic('play')}</button><span class="t"><span class="e ${showEn?'':'blur nox'}">${X.wz(l[0],l[1])}</span>${showA?`<span class="a">${esc(l[1])}</span>`:''}</span></div>`).join('')}</div>
    <div class="foot"><button class="btn" id="done">سمعتها ٣ مرات وفهمتها</button></div>`;
    $('#tEn').onclick=()=>{showEn=!showEn;paint()};$('#tAr').onclick=()=>{showA=!showA;paint()};
    const playAll=async slow=>{const me=++run;if(playing){TTS.stop();playing=false;paint();return}playing=true;paint();
      for(let k=0;k<lines.length&&me===run&&document.body.contains(sh);k++){document.querySelectorAll('.line').forEach((x,j)=>x.classList.toggle('on',j===k));await TTS.say(speakText(lines[k][0]),{slow,voice:voiceOf(lines[k][0])});await new Promise(r=>setTimeout(r,350))}
      if(me===run&&document.body.contains(sh)){playing=false;paint()}};
    $('#pl').onclick=()=>playAll(false);$('#pls').onclick=()=>playAll(true);
    document.querySelectorAll('[data-l]').forEach(b=>b.onclick=()=>{run++;playing=false;document.querySelectorAll('.line').forEach(x=>x.classList.toggle('on',x.dataset.k===b.dataset.l));const l=lines[+b.dataset.l][0];TTS.say(speakText(l),{voice:voiceOf(l)})});
    $('#done').onclick=()=>{run++;finish()}};
  sh._x=()=>{run++;if(playing){playing=false;paint()}};paint()}

/* ---------- المدقق ---------- */
let lexP=null;
function needLex(){if(Chk.ready())return Promise.resolve();return lexP||(lexP=loadScript('lex.js?v=5').then(()=>{Chk.loadLex(window.LEXR);window.LEXR=''}).catch(e=>{lexP=null;throw e}))}
const ERRN=n=>n===1?'خطأ واحد':n===2?'خطأين':n<11?arNum(n)+' أخطاء':arNum(n)+' خطأ';
/* مربع كتابة حرة مع تصحيح */
function freeBox(host,o){// o:{min,words,idea,place,go,loose,key,done(text)}
  const ign=[];Chk.setDict(S.dict||[]);let last='';const live=alive(host);
  host.innerHTML=`${o.head||''}${o.words?`<div class="chips" id="chips">${o.words.map(w=>`<button class="wc" data-w="${esc(w.id)}">${esc(X.clean(w.en))}</button>`).join('')}</div>`:''}
   <textarea class="inp ta free" id="fw" rows="${o.rows||6}" placeholder="${o.place||'Write here...'}" aria-label="اكتب بالإنجليزي"></textarea>
   <p class="cnt" id="fc"></p><div id="fr" class="why" role="status"></div>
   <div class="row2" style="margin-top:10px">${o.idea?'<button class="btn ghost sm" id="idea">أعطني فكرة</button>':''}<button class="btn ghost sm" id="rd">${ic('play')} اسمع كتابتي</button></div><p id="ideaT" class="note" hidden style="margin-top:10px"></p>
   <div class="foot"><button class="btn" id="chk">راجع كتابتي</button></div>`;
  const inp=$('#fw'),btn=$('#chk');let okText=null;
  if(o.key){try{const v=localStorage.getItem('darb-draft:'+o.key);if(v)inp.value=v}catch(e){}}
  const used=()=>{const t=new Set(Chk.tokens(inp.value.toLowerCase()).map(x=>x.w));const all=norm(inp.value);const f=w=>{const c=X.clean(w.en).toLowerCase();if(/\s/.test(c))return all.includes(norm(c))||[c.split(' ')].some(p=>Chk.V[p[0]]&&[...'sgpn'].some(k=>all.includes(norm([Chk.V[p[0]][k],...p.slice(1)].join(' ')))));if(t.has(c))return true;const v=Chk.V[c];return !!(v&&[v.s,v.g,v.p,v.n].some(z=>t.has(z)))||t.has(c+'s')||t.has(c+'es')||t.has(c.replace(/y$/,'ies'))};return(o.words||[]).filter(f)};
  const count=()=>{const n=Chk.check(inp.value,{loose:1}).sents.filter(s=>s.n>=2).length;const u=used();if(o.words)document.querySelectorAll('#chips .wc').forEach(b=>b.classList.toggle('on',u.some(w=>w.id===b.dataset.w)));$('#fc').textContent=`الجمل: ${arNum(n)} من ${arNum(o.min)}${o.words?` · استخدمت ${arNum(u.length)} من كلمات اليوم`:''}`;return n};
  const reset=()=>{if(okText!==null&&inp.value!==okText){okText=null;btn.textContent='راجع كتابتي';btn.classList.remove('ok')}};
  const check=async()=>{if(okText!==null&&inp.value===okText){KB.hide();if(o.key)try{localStorage.removeItem('darb-draft:'+o.key)}catch(e){}o.done(inp.value.trim(),used());return}
    if(!inp.value.trim()){inp.focus();return}btn.disabled=true;try{await needLex()}catch(e){btn.disabled=false;toast('ما قدرت أحمّل القاموس. تأكد من النت وجرب مرة ثانية');return}if(!live())return;btn.disabled=false;
    const v=inp.value,r=Chk.check(v,{ignore:ign,loose:o.loose});const n=count();const fr=$('#fr');
    if(r.errs.length){last=v;let h='',p=0;r.errs.forEach((e,k)=>{if(e.a<p)return;h+=esc(v.slice(p,e.a))+`<mark data-e="${k}">${esc(v.slice(e.a,e.b))}</mark>`;p=e.b});h+=esc(v.slice(p));
      fr.innerHTML=`<h4 class="badh">${ERRN(r.errs.length)}. صلّحها وراجع مرة ثانية</h4><p class="txt en">${h}</p><ul class="el">${r.errs.map((e,k)=>`<li data-e="${k}"><p><b class="en bad">${esc(e.frag)}</b>${e.fix?` ← <b class="en okc">${esc(e.fix)}</b>`:''}</p><p>${esc(e.msg)}</p><div class="eb">${/^(cap|first|end)$/.test(e.id)&&e.fix?`<button class="tg" data-fix="${k}">صلّحها لي</button>`:''}<button class="tg" data-ign="${k}">متأكد إنها صح</button></div></li>`).join('')}</ul>`;
      fr.onclick=ev=>{const f=ev.target.closest('[data-fix]'),g=ev.target.closest('[data-ign]'),m=ev.target.closest('mark');if(f){const e=r.errs[+f.dataset.fix];if(inp.value!==last){toast('غيرت النص، اضغط «راجع كتابتي» من جديد');return}inp.value=v.slice(0,e.a)+e.fix+v.slice(e.b);save();check()}
        else if(g){const e=r.errs[+g.dataset.ign];if(e.id==='sp'){const w=e.frag.toLowerCase();S.dict=(S.dict||[]).filter(x=>x!==w).concat(w).slice(-300);Chk.setDict(S.dict);Store.save()}else ign.push(e.id+':'+e.frag.toLowerCase());check()}
        else if(m){const e=r.errs[+m.dataset.e];inp.focus();inp.setSelectionRange(e.a,e.b)}};fr.scrollIntoView({block:'nearest',behavior:'smooth'});return}
    if(n<o.min){fr.innerHTML=`<h4 class="okh">ما لقيت خطأ</h4><p>باقي ${arNum(o.min-n)} ${o.min-n===1?'جملة':'جمل'} وتخلص.</p>`;return}
    fr.innerHTML=`<h4 class="okh">${ic('check')} ما لقيت خطأ في كتابتك</h4>${r.warns.map(w=>`<p>${esc(w.msg)} <b class="en">${esc(w.frag)}</b></p>`).join('')}<p class="hintx">المراجعة تمسك الأخطاء الشائعة، مو كل شي.</p>`;okText=v;btn.textContent=o.go||'خلصت';btn.classList.add('ok');if(o.auto)check()};
  const save=()=>{if(o.key)try{localStorage.setItem('darb-draft:'+o.key,inp.value)}catch(e){}};
  KB.bind(inp,{enter:check,multi:1,enterChecks:o.enter,go:'راجع',lazy:1});let ct=0;inp.addEventListener('input',()=>{reset();save();clearTimeout(ct);ct=setTimeout(()=>{if(live())count()},200)});btn.onclick=check;
  $('#rd').onclick=()=>{if(inp.value.trim())TTS.speechSay(inp.value.trim())};if($('#idea'))$('#idea').onclick=()=>{$('#ideaT').hidden=false;$('#ideaT').textContent=o.idea};
  const ch=$('#chips');if(ch)ch.onclick=e=>{const b=e.target.closest('.wc');if(b)X.open(X.clean(W[b.dataset.w].en),0,'')};
  count();if(!KB.touch())inp.focus({preventScroll:true})}
function saveWrite(t,x){(S.writes=S.writes||[]).push({t:t.slice(0,6000),d:today(),lv:A&&A.lv||S.cur,n:A&&A.n||0,x:x||''});while(S.writes.length>1&&S.writes.reduce((a,w)=>a+w.t.length,0)>3e5)S.writes.shift();Store.save()}
const ideaOf=t=>t.replace(/في دفترك\s*/g,'').replace(/ارسم شجرة عائلتك و?/,'اكتب عن عائلتك و').replace(/\s*ثم قلها بصوت عالي\.?/,'.');
function actTask(sh){sh.innerHTML=actShell('اكتب من راسك');const min={l1:2,l2:2,l3:3}[A.lv];
  freeBox($('#actBody'),{min,words:A.words,idea:ideaOf(A.d.task),key:A.d.key,go:'خلصت، احفظها',head:`<div class="rule"><h2>اكتب اللي تبي</h2><p class="x">أي شي في بالك: يومك، قصة، رأيك. ${min>2?arNum(min)+' جمل':'جملتين'} أو أكثر. الكلمات تحت تنوّر إذا استخدمتها.</p></div>`,
   done:t=>{saveWrite(t,'task');finish()}})}

/* ---------- المحادثة ---------- */
function bubble(who,t,ar,cls=''){const b=$('#chatL');const d=document.createElement('div');d.className='bub '+who+' '+cls;d.innerHTML=`${who==='bot'?sayBtn(t):''}<div><span class="en">${who==='bot'?X.wz(t,ar):esc(t)}</span>${ar?`<small>${esc(ar)}</small>`:''}</div>`;b.appendChild(d);const sh=$('#actSheet');sh.scrollTop=sh.scrollHeight;return d}
const botSay=async(t,ar,v)=>{bubble('bot',t,ar);await TTS.say(t,{voice:v||0})};
/* الترجمة تحت كلام درب مخفية، وتطلع بس إذا ضغط الزر فوق */
function chatAr(sh){const b=document.createElement('button');b.className='tg';b.id='chAr';let on=false;const p=()=>{sh.classList.toggle('noar',!on);b.textContent=on?'أخفِ الترجمة':'اكشف الترجمة';b.setAttribute('aria-pressed',on)};b.onclick=()=>{on=!on;p()};sh.querySelector('.shead .wrap').appendChild(b);p()}
/* رد المستخدم: target إذا فيه جواب معروف */
function userTurn(sh,o){return new Promise(res=>{const box=$('#chatIn');let bad=0;box.innerHTML=`${o.hint?`<p class="lbl2">${o.hint}</p>`:''}<div id="why" class="why"></div><textarea class="inp ta" id="ci" rows="2" placeholder="Type your answer..." aria-label="ردك"></textarea><div class="row2" style="margin-top:8px"><button class="btn" id="chk">أرسل</button>${SR()?`<button class="btn ghost" id="mic" style="flex:0 0 58px" aria-label="تكلم">${ic('mic')}</button>`:''}</div>`;
  const inp=$('#ci');const send=async()=>{const v=inp.value.trim();if(!v)return;if(o.target&&same(v,o.target[0])){box.innerHTML='';KB.hide();bubble('me',v);res({v,ok:!bad});return}
      try{await needLex()}catch(e){}if(!document.body.contains(inp))return;const r=Chk.check(v,{loose:1});
      if(!r.errs.length){if(o.target){const a=new Set(expand(normW(v))),b=expand(normW(o.target[0]));const sc=b.filter(x=>a.has(x)).length/b.length;if(sc<.5&&bad<2){bad++;$('#why').innerHTML=`<p>جملتك ما فيها خطأ، بس المطلوب هنا: «${esc(arLine(o.target[1]))}».</p>${bad>1?`<p class="ans">${X.wz(o.target[0],o.target[1])}</p>`:''}`;inp.focus();return}}
        box.innerHTML='';KB.hide();bubble('me',v);res({v,ok:!bad,alt:!!o.target});return}
      bad++;A.wrong++;inp.classList.add('no');$('#why').innerHTML=`<ul>${r.errs.slice(0,3).map(e=>`<li><b class="en bad">${esc(e.frag)}</b>${e.fix?` ← <b class="en okc">${esc(e.fix)}</b>`:''}. ${esc(e.msg)}</li>`).join('')}</ul><p>صلّحها وأرسل. <button class="tg" id="ignA">متأكد إنها صح</button></p>`;$('#ignA').onclick=()=>{box.innerHTML='';KB.hide();bubble('me',v);res({v,ok:false})};inp.focus();const s=$('#actSheet');s.scrollTop=s.scrollHeight};
  KB.bind(inp,{enter:send,multi:1,enterChecks:1,go:'أرسل'});inp.addEventListener('input',()=>inp.classList.remove('no'));$('#chk').onclick=send;if($('#mic'))$('#mic').onclick=()=>dictate(inp,$('#mic'));inp.focus({preventScroll:true});const s=$('#actSheet');s.scrollTop=s.scrollHeight})}
const wait=ms=>new Promise(r=>setTimeout(r,ms));
async function actChat(sh){sh.innerHTML=actShell('سولف مع درب');chatAr(sh);$('#actBody').innerHTML='<div id="chatL" class="chat"></div><div id="chatIn"></div>';const live=alive(sh);const C=D2.chat;
  await botSay(...C.hello[0]);if(!live())return;const st=A.d.story;
  if(st.some(l=>/^(B|Patient):/.test(l[0]))){for(const l of st){if(!live())return;const t=speakText(l[0]),ar=arLine(l[1]);
      if(/^(B|Patient):/.test(l[0])){const r=await userTurn(sh,{target:[t,l[1]],hint:`رد عليه: «${esc(ar)}»`});if(!live())return;r.ok?A.right++:0;await wait(250)}else{await wait(250);await botSay(t,ar)}}}
  const qs=D2.ask[A.d.key]||[];const rp=pick(C.reply,qs.length);
  for(let k=0;k<qs.length;k++){if(!live())return;await botSay(qs[k][0],qs[k][1]);if(!live())return;const r=await userTurn(sh,{hint:'جاوب من عندك'});if(!live())return;if(r.ok)A.right++;await wait(250);await botSay(...rp[k])}
  if(!live())return;await botSay(...C.hello[2]);if(!live())return;$('#chatIn').innerHTML='<button class="btn" id="done">خلصت</button>';$('#done').onclick=()=>finish();sh.scrollTop=sh.scrollHeight}
/* نكمل قصة سوا */
async function actCowrite(sh){sh.innerHTML=actShell('نكمل قصة سوا');chatAr(sh);$('#actBody').innerHTML='<div id="chatL" class="chat"></div><div id="chatIn"></div>';const live=alive(sh);const C=D2.chat;const story=[];
  const si=Math.random()*C.start.length|0,s=C.start[si];const he=![2,8,9].includes(si);const tw=shuffle(C.twist.filter((t,i)=>he||[1,2,9,12].includes(i)));
  await botSay(...C.hello[1]);if(!live())return;await wait(200);await botSay(...s);story.push(s[0]);
  for(let k=0;k<4;k++){if(!live())return;if(k===0){await wait(200);await botSay(...C.ask[0])}if(!live())return;const r=await userTurn(sh,{hint:'كمّل القصة بجملة أو أكثر'});if(!live())return;A.right++;story.push(fixEnd(r.v));if(k<3&&tw[k]){await wait(200);await botSay(...tw[k]);story.push(tw[k][0])}}
  await wait(200);await botSay(...C.end[0]);if(!live())return;const r=await userTurn(sh,{hint:'اكتب النهاية'});if(!live())return;story.push(fixEnd(r.v));const full=story.join(' ');await botSay(...C.end[1]);if(!live())return;saveWrite(full,'co');addXP(15);Store.save();confetti();
  $('#chatIn').innerHTML=`<div class="note"><p class="en" style="text-align:left">${esc(full)}</p></div><div class="row2" style="margin-top:12px"><button class="btn ghost" id="rd">${ic('play')} اسمعها كاملة</button><button class="btn" data-go="writes">قصصي</button></div>`;$('#rd').onclick=()=>TTS.speechSay(full);sh.scrollTop=sh.scrollHeight}
const fixEnd=t=>{t=t.trim();t=t[0].toUpperCase()+t.slice(1);return/[.!?]["']?$/.test(t)?t:t+'.'};
function actCompose(sh){sh.innerHTML=actShell('اكتب قصة');freeBox($('#actBody'),{min:1,rows:9,key:'compose',go:'احفظ القصة',head:'<div class="rule"><h2>قصتك أنت</h2><p class="x">اكتب بقد ما تبي. تنحفظ المسودة لحالها، وترجع لها متى ما تبي.</p></div>',done:t=>{saveWrite(t,'free');addXP(15);confetti();go({name:'writes'})}})}

/* ---------- الصوت: تسجيل وسماع، وتحويل الكلام لنص اختياري ---------- */
const SR=()=>window.SpeechRecognition||window.webkitSpeechRecognition;
function srAsk(cb){if(S.set.sr===true){cb();return}const f=fbar('ok',`<h4>قبل ما تتكلم</h4><p class="corr">عشان يتحول كلامك لنص، المتصفح يرسل صوتك لخدمة أبل أو قوقل. إذا ما تبي، اكتب بيدك أو استخدم «سجّل صوتي» لأنه يبقى في جهازك.</p><div class="row2"><button class="btn ghost" id="srN">لا</button><button class="btn ok" id="srY">موافق</button></div>`);$('#srN').onclick=hideFb;$('#srY').onclick=()=>{S.set.sr=true;Store.save();hideFb();cb()}}
function dictate(inp,b){srAsk(()=>{TTS.stop();const r=new(SR())();r.lang='en-US';r.interimResults=true;const base=inp.value?inp.value.trim()+' ':'';b.classList.add('rec');r.onresult=e=>{inp.value=base+[...e.results].map(x=>x[0].transcript).join('');inp.dispatchEvent(new Event('input'))};r.onend=()=>b.classList.remove('rec');r.onerror=e=>{b.classList.remove('rec');if(e.error!=='no-speech'&&e.error!=='aborted')toast('ما اشتغل المايك. تأكد من إذن المايك')};try{r.start()}catch(e){b.classList.remove('rec')}})}
let recS=null;function recStop(){if(recS){try{recS.stop()}catch(e){}}}
function actSpeak(sh){const items=A.d.sents.concat(pick(A.d.story,2).map(l=>[speakText(l[0]),arLine(l[1])]));let i=0;sh.innerHTML=actShell('',0);const canRec=!!(navigator.mediaDevices&&window.MediaRecorder);
  const draw=()=>{const s=items[i];let url=null,au=null;sh.querySelector('.prog i').style.width=(i/items.length*100)+'%';
    $('#actBody').innerHTML=`<div class="qprompt"><p class="lbl">اسمع، وقلها بصوتك، وقارن</p><p class="big" style="font-size:clamp(22px,6vw,30px);line-height:1.4">${X.wz(s[0],s[1])}</p><p style="color:var(--muted);margin-top:8px">${esc(s[1])}</p></div>
      <div style="justify-content:center;display:flex;gap:14px"><button class="speaker" data-say="${esc(s[0])}" aria-label="استمع">${ic('play')}</button><button class="speaker alt" data-say="${esc(s[0])}" data-slow="1" aria-label="ببطء">${ic('slow')}</button></div>
      <div class="recb">${canRec?`<button class="btn" id="rec">${ic('mic')} سجّل صوتي</button><button class="btn ghost" id="mine" disabled>${ic('play')} اسمع صوتي</button>`:''}${SR()?`<button class="btn ghost" id="srb">${ic('ear')} تأكد إن كلامي واضح</button>`:''}</div><div id="why" class="why"></div>
      <div class="foot"><button class="btn ok" id="ok">التالي</button></div>`;
    const live=alive(sh);setTimeout(()=>{if(live()&&items[i]===s)TTS.say(s[0])},250);
    if(canRec){const b=$('#rec');b.onclick=async()=>{if(recS){recStop();return}TTS.stop();let st;try{st=await navigator.mediaDevices.getUserMedia({audio:true})}catch(e){toast('ما فيه إذن للمايك. افتحه من إعدادات المتصفح');return}
        const ch=[];recS=new MediaRecorder(st);recS.ondataavailable=e=>ch.push(e.data);recS.onstop=()=>{const type=recS.mimeType;recS=null;st.getTracks().forEach(t=>t.stop());if(!document.body.contains(b))return;b.innerHTML=ic('mic')+' سجّل مرة ثانية';b.classList.remove('bad');if(url)URL.revokeObjectURL(url);url=URL.createObjectURL(new Blob(ch,{type}));$('#mine').disabled=false;$('#mine').click()};
        recS.start();b.innerHTML=ic('mic')+' وقّف التسجيل';b.classList.add('bad');setTimeout(()=>{if(recS&&document.body.contains(b))recStop()},15000)};
      $('#mine').onclick=()=>{TTS.stop();if(au)au.pause();au=new Audio(url);au.play()}}
    if($('#srb'))$('#srb').onclick=()=>srAsk(()=>{TTS.stop();const r=new(SR())();r.lang='en-US';$('#srb').classList.add('rec');r.onresult=e=>{const t=e.results[0][0].transcript;const ok=same(t,s[0]);const g=diff(expand(normW(t)),expand(normW(s[0])));const miss=g.filter(x=>x[0]!=='=');$('#why').innerHTML=ok||!miss.length?'<h4 class="okh">واضح تماماً!</h4>':`<p>سمعت: <b class="en">${esc(t)}</b></p><p>انتبه لنطق: ${[...new Set(miss.map(x=>x[2]).filter(Boolean))].slice(0,4).map(w=>`<button class="tg en" data-say="${esc(w==='i'?'I':w)}">${esc(w)}</button>`).join(' ')||'الجملة كاملة'}</p>`};r.onend=()=>{const b=$('#srb');if(b)b.classList.remove('rec')};r.onerror=e=>{if(e.error!=='aborted')toast(e.error==='no-speech'?'ما سمعت شي. جرب مرة ثانية':'ما اشتغل المايك')};try{r.start()}catch(e){}});
    $('#ok').onclick=()=>{recStop();if(au)au.pause();if(url)URL.revokeObjectURL(url);i++;if(i>=items.length)finish();else draw()}};draw()}

/* ---------- قصة الاستماع: الكلام يتلون مع الصوت ---------- */
const Tale={el:null,stop(){if(this.el){this.el.pause()}}};
const _stop=TTS.stop.bind(TTS);TTS.stop=()=>{_stop();Tale.stop();recStop()};
function talePage(sh,key,onEnd){const t=TALES[key];if(!t)return;let sAr=false,sEn=true,rate=S.set.trate||1,raf=0,cl=-1,cw=-1,was=false,heard=0;
  if(!Tale.el){Tale.el=new Audio();Tale.el.preload='metadata';Tale.el.setAttribute('playsinline','')}const au=Tale.el;au.pause();au.src=`audio/tale-${key}.mp3`;au.defaultPlaybackRate=rate;au.playbackRate=rate;try{au.preservesPitch=true;au.webkitPreservesPitch=true}catch(e){}
  const keys=Object.keys(TALES);const mm=s=>`${Math.floor(s/60)}:${String(Math.floor(s%60)).padStart(2,'0')}`;
  $('#actBody').innerHTML=`<div class="taleh"><small>الحلقة ${arNum(keys.indexOf(key)+1)} من ${arNum(keys.length)}</small><h2 class="en">${esc(t.en)}</h2><p>${esc(t.ar)}</p></div>
   <div class="toggles"><button class="tg" id="tEn" aria-pressed="true">النص</button><button class="tg" id="tAr" aria-pressed="false">الترجمة</button><button class="tg en" id="tR">${rate}×</button></div>
   <div class="tale" id="tl">${t.l.map((l,k)=>`<div class="tln" data-k="${k}"><p class="e">${X.wz(l[0],l[1])}</p><p class="a" hidden>${esc(l[1])}</p></div>`).join('')}</div>
   <div class="tbar"><div class="tpr" id="tpr"><i></i></div><div class="tct"><button class="iconbtn" id="tb" aria-label="السطر السابق">${ic('loop')}</button><button class="speaker sm" id="tp" aria-label="تشغيل">${ic('play')}</button><span class="en" id="tt">0:00 / ${mm(t.d)}</span><button class="btn sm" id="done">${onEnd?'خلصت القصة':'رجوع'}</button></div></div>`;
  const L=[...document.querySelectorAll('.tln')],WS=L.map(x=>[...x.querySelectorAll('.w')]);
  const paint=()=>{const c=au.currentTime*100;let k=t.c.length-1;while(k>0&&t.c[k][0]>c+5)k--;if(k!==cl){if(L[cl])L[cl].classList.remove('on');L[k].classList.add('on');if(!au.paused){const r=L[k].getBoundingClientRect(),s=sh.getBoundingClientRect();if(r.top<s.top+90||r.bottom>s.bottom-150)sh.scrollTo({top:sh.scrollTop+r.top-s.top-s.height*.32,behavior:'smooth'})}cl=k;cw=-1;document.querySelectorAll('.tln .hot').forEach(x=>x.classList.remove('hot'))}
    let q=t.c[k].length-2;while(q>=0&&t.c[k][q+1]>c+4)q--;if(q!==cw){if(WS[k][cw])WS[k][cw].classList.remove('hot');if(WS[k][q])WS[k][q].classList.add('hot');cw=q}
    const D=au.duration||t.d;$('#tpr i').style.width=Math.min(100,au.currentTime/D*100)+'%';$('#tt').textContent=mm(au.currentTime)+' / '+mm(D)};
  const loop=()=>{if(!document.body.contains(L[0])){au.pause();return}paint();if(!au.paused)raf=requestAnimationFrame(loop)};
  const icon=()=>{const b=$('#tp');if(b)b.innerHTML=au.paused?ic('play'):'<svg viewBox="0 0 24 24"><rect x="6" y="5" width="4" height="14" rx="1.2" fill="currentColor"/><rect x="14" y="5" width="4" height="14" rx="1.2" fill="currentColor"/></svg>'};
  au.onplay=()=>{icon();cancelAnimationFrame(raf);loop()};au.onpause=icon;au.onerror=()=>{if(document.body.contains(L[0]))toast('ما قدرت أشغل القصة. تأكد من النت')};au.onended=()=>{icon();heard=1;const b=$('#done');if(b)b.classList.add('ok')};
  const play=()=>{_stop();au.playbackRate=rate;const p=au.play();if(p)p.catch(()=>{})};
  $('#tp').onclick=()=>au.paused?play():au.pause();$('#tb').onclick=()=>{au.currentTime=t.c[Math.max(0,au.currentTime*100-t.c[Math.max(0,cl)][0]<150?cl-1:cl)][0]/100;paint();play()};
  $('#tEn').onclick=e=>{sEn=!sEn;e.currentTarget.setAttribute('aria-pressed',sEn);$('#tl').classList.toggle('hid',!sEn);$('#tl').classList.toggle('nox',!sEn)};
  $('#tAr').onclick=e=>{sAr=!sAr;e.currentTarget.setAttribute('aria-pressed',sAr);document.querySelectorAll('.tln .a').forEach(x=>x.hidden=!sAr)};
  $('#tR').onclick=e=>{rate=rate===1?.85:rate===.85?1.15:1;S.set.trate=rate;Store.save();au.playbackRate=rate;e.currentTarget.textContent=rate+'×'};
  $('#tpr').onclick=e=>{const r=e.currentTarget.getBoundingClientRect();au.currentTime=(e.clientX-r.left)/r.width*(au.duration||t.d);paint()};
  L.forEach((x,k)=>x.querySelector('.e').addEventListener('click',e=>{if(e.target.closest('.w')&&sEn)return;au.currentTime=t.c[k][0]/100;play()}));
  sh._x=()=>{was=!au.paused;au.pause()};sh._y=()=>{if(was&&document.body.contains(L[0]))play();was=false};
  $('#done').onclick=()=>{au.pause();if(!onEnd){go({name:'writes'});return}if(heard||au.currentTime>(au.duration||t.d)*.85||sh._sure){onEnd();return}sh._sure=1;toast('ما كملت سماع القصة. اضغط مرة ثانية إذا تبي تنهيها')};paint()}
document.addEventListener('xopen',()=>{const s=$('#actSheet');if(s&&s._x)s._x()});document.addEventListener('xclose',()=>{const s=$('#actSheet');if(s&&s._y)s._y()});
function actTale(sh){sh.innerHTML=actShell('قصة الاستماع');talePage(sh,A.d.key,()=>finish())}
function actTaleLib(sh){sh.innerHTML=actShell('قصة الاستماع');talePage(sh,view.extra,null)}

/* ---------- صفحة قصصي ---------- */
function writesHTML(){const ws=(S.writes||[]).map((w,i)=>({w,i})).reverse();const tl=Object.keys(TALES).filter(k=>{const[lv,n]=k.split('-');return dayRec(lv,+n).m.tale||dayDone(lv,+n)});
  const nm={task:'مهمة اليوم',co:'قصة كتبناها سوا',free:'قصة'};
  return `<div class="shead"><div class="wrap"><button class="iconbtn" data-go="home" aria-label="رجوع">${ic('back')}</button><h3>قصصي وكتاباتي</h3></div></div><div class="wrap sbody">
   <div class="quick" style="margin-top:0"><button class="qbtn" data-actx="cowrite"><span class="ic" style="background:var(--lv-soft);color:var(--lv)">${ic('chat')}</span><span><b>نكمل قصة سوا</b><small>أنا أبدأ وأنت تكمل</small></span></button><button class="qbtn" data-actx="compose"><span class="ic" style="background:var(--gold-soft);color:var(--gold-deep)">${ic('pencil')}</span><span><b>اكتب قصة</b><small>من راسك، وأراجعها لك</small></span></button></div>
   ${tl.length?`<section class="sec"><h3>${ic('ear')} قصص سمعتها</h3><div class="missions">${tl.map(k=>`<button class="mis" data-tale="${k}"><span class="ic">${ic('play')}</span><span class="tx"><b class="en" style="text-align:right">${esc(TALES[k].en)}</b><small>${esc(TALES[k].ar)}</small></span></button>`).join('')}</div></section>`:''}
   <section class="sec"><h3>${ic('pencil')} كتاباتي <small>${ws.length?arNum(ws.length):''}</small></h3>${ws.length?ws.map(({w,i})=>`<article class="note wri"><small>${esc(nm[w.x]||'كتابة')} · <span class="en">${esc(w.d)}</span></small><p class="en">${esc(w.t)}</p><div class="eb"><button class="tg" data-wrd="${i}">${ic('play')} اسمعها</button><button class="tg" data-wdel="${i}">احذف</button></div></article>`).join(''):'<div class="note"><p>كل شي تكتبه في الموقع ينحفظ هنا.</p></div>'}</section></div>`}
document.addEventListener('click',e=>{const t=e.target.closest('button');if(!t)return;
  if(t.dataset.actx){go({name:'act',lv:S.cur,n:curDay(S.cur),id:t.dataset.actx,back:'writes'});return}
  if(t.dataset.tale){go({name:'act',lv:t.dataset.tale.split('-')[0],n:+t.dataset.tale.split('-')[1],id:'talelib',extra:t.dataset.tale,back:'writes'});return}
  if(t.dataset.wrd){TTS.speechSay(S.writes[+t.dataset.wrd].t);return}
  if(t.dataset.wdel){if(t.dataset.sure){S.writes.splice(+t.dataset.wdel,1);Store.save();render()}else{t.dataset.sure=1;t.textContent='متأكد؟ اضغط مرة ثانية'}}});

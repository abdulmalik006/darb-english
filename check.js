/* مدقق الكتابة: يشتغل داخل الجهاز بس، ولا يرسل ولا حرف لأي خدمة. يمسك الأخطاء الشائعة عند المتكلم العربي، مو كل شي. */
const Chk=(()=>{
const sp=s=>s.trim().split(/\s+/);const set=s=>new Set(sp(s));
/* ---------- الأفعال ---------- */
const IRR=`be:was:been become:became:become begin:began:begun break:broke:broken bring:brought:brought build:built:built buy:bought:bought catch:caught:caught choose:chose:chosen come:came:come cost:cost:cost cut:cut:cut do:did:done draw:drew:drawn drink:drank:drunk drive:drove:driven eat:ate:eaten fall:fell:fallen feed:fed:fed feel:felt:felt fight:fought:fought find:found:found fly:flew:flown forget:forgot:forgotten get:got:got give:gave:given go:went:gone grow:grew:grown have:had:had hear:heard:heard hide:hid:hidden hit:hit:hit hold:held:held hurt:hurt:hurt keep:kept:kept know:knew:known lead:led:led learn:learned:learned leave:left:left lend:lent:lent let:let:let lose:lost:lost make:made:made mean:meant:meant meet:met:met pay:paid:paid put:put:put read:read:read ride:rode:ridden ring:rang:rung run:ran:run say:said:said see:saw:seen sell:sold:sold send:sent:sent set:set:set shake:shook:shaken show:showed:shown sing:sang:sung sit:sat:sat sleep:slept:slept speak:spoke:spoken spend:spent:spent stand:stood:stood steal:stole:stolen swim:swam:swum take:took:taken teach:taught:taught tell:told:told think:thought:thought throw:threw:thrown understand:understood:understood wake:woke:woken wear:wore:worn win:won:won write:wrote:written`;
const REG=`ask answer agree disagree arrive apologize appreciate accept add advise allow believe borrow belong brush call carry change check clean climb close complain cook cross cry count cancel collect compare confirm create celebrate cover connect decide depend describe die discuss dream drop download enter enjoy exercise explain expect finish fix follow fail focus happen hate help hope hurry improve invite introduce jump join kiss knock laugh like listen live look lock love manage marry miss move need notice open order offer own pack paint pick plan play practice pray prefer prepare promise protect pull push postpone paint rain reach realize receive recommend refuse relax remember remind rent repeat reply reserve rest return save search share shop shout smell smile smoke solve start stay stop study succeed suggest support surprise talk taste text thank touch travel transfer translate try turn use update visit wait walk want wash watch welcome whisper wish work worry withdraw`;
const V={},FORM={};// FORM[word]=[{b,k}] k: b s g p n(pp)
const dbl=set('stop plan drop shop get put run sit swim cut let hit set begin forget win chat hug step travel cancel prefer');dbl.delete('travel');dbl.delete('cancel');
const esF=b=>b==='have'?'has':b==='be'?'is':/(s|x|z|ch|sh|o)$/.test(b)?b+'es':/[^aeiou]y$/.test(b)?b.slice(0,-1)+'ies':b+'s';
const ingF=b=>dbl.has(b)?b+b.slice(-1)+'ing':/ie$/.test(b)?b.slice(0,-2)+'ying':/[^eoy]e$/.test(b)&&b!=='be'?b.slice(0,-1)+'ing':b+'ing';
const edF=b=>dbl.has(b)?b+b.slice(-1)+'ed':/e$/.test(b)?b+'d':/[^aeiou]y$/.test(b)?b.slice(0,-1)+'ied':b+'ed';
const addV=(b,p,n)=>{const v={b,s:esF(b),g:ingF(b),p,n};V[b]=v;[['b',b],['s',v.s],['g',v.g],['p',p],['n',n]].forEach(([k,f])=>{(FORM[f]=FORM[f]||[]).push({b,k})})};
sp(IRR).forEach(x=>{const[a,b,c]=x.split(':');addV(a,b,c)});sp(REG).forEach(b=>{if(!V[b])addV(b,b==='withdraw'?'withdrew':edF(b),b==='withdraw'?'withdrawn':edF(b))});
const has=(w,k)=>(FORM[w]||[]).find(f=>f.k===k);const isV=w=>!!FORM[w];
/* أفعال ما تجي أسماء ولا صفات، نقدر نحكم عليها بثقة */
const PURE=set('go eat buy give take bring come become see speak say tell think know learn teach read write sing sit sleep stand swim drive forget find get have hear keep lose make meet pay send sell understand wear arrive ask agree disagree believe belong borrow carry decide depend enjoy explain follow happen improve invite introduce listen pray prepare prefer receive recommend refuse relax remember remind return succeed solve study want need wait travel try choose build catch lend enter finish cook use live love like play work watch wash visit help talk walk call start stop open close clean');
const PURE2=set('go eat buy give take bring come become see speak say tell think know learn teach write sing sit sleep stand swim forget find get have hear keep lose make meet pay send sell understand wear arrive ask agree disagree believe belong borrow carry decide depend enjoy explain follow happen improve invite introduce listen pray prepare prefer receive recommend refuse relax remember remind succeed solve study want wait travel choose build catch lend enter cook live play');
const PASTONLY=set('went ate bought gave took brought came became spoke said told thought knew taught wrote sang sat slept stood swam drove forgot got had heard kept lost made met paid sent sold understood wore arrived asked agreed decided enjoyed explained followed happened invited listened prayed remembered studied wanted needed waited traveled tried chose caught was were did worked visited cooked played watched walked talked started helped lived liked loved called');
/* ---------- قوائم ---------- */
const PRO=set('i you he she it we they'),P3=set('he she it'),PX=set('i you we they');
const MOD=set("can could will would should must might may can't couldn't won't wouldn't shouldn't mustn't cannot i'll you'll he'll she'll it'll we'll they'll");
const DO=set("do does did don't doesn't didn't");const BE=set("am is are was were isn't aren't wasn't weren't i'm you're he's she's it's we're they're that's what's where's who's there's here's how's");
const ADV=set('always usually often sometimes never rarely also really just still already not only even almost probably very now finally');
const AMBL=set('work help love need visit call travel play walk talk study cook dance swim');const AMBV=(y,z)=>AMBL.has(y)||y==='like'&&!!z&&!/^(me|him|her|you|us|them|it|this|that|these|those|a|an|the|my|your|his|their|our|its|i|he|she|we|they|one|every|all|any|some)$/.test(z)&&!PERSON.has(z)&&!NAMES.has(z);
const ADJ=set('happy sad tired angry hungry thirsty busy sick big small tall short old new young beautiful nice bad cold hot rich poor strong weak heavy easy difficult hard expensive cheap interesting boring important famous dangerous comfortable noisy quiet bored excited worried afraid ready late early sure proud lazy smart clever funny friendly shy generous honest crowded modern huge tiny delicious spicy healthy hot dirty empty full scared surprised stressed relaxed confused grateful upset married lonely different wrong amazing sweet dark brave calm crazy lucky polite serious');
const COLOR=set('red blue green black white yellow brown gray pink orange');
const SHORTADJ={big:'bigger',small:'smaller',tall:'taller',short:'shorter',old:'older',new:'newer',young:'younger',nice:'nicer',cold:'colder',hot:'hotter',rich:'richer',poor:'poorer',strong:'stronger',weak:'weaker',heavy:'heavier',easy:'easier',hard:'harder',cheap:'cheaper',happy:'happier',sad:'sadder',fast:'faster',slow:'slower',long:'longer',good:'better',bad:'worse',busy:'busier',dirty:'dirtier',clean:'cleaner',noisy:'noisier',high:'higher',low:'lower',early:'earlier',late:'later'};
const SUP={good:'the best',bad:'the worst',big:'the biggest',hot:'the hottest',sad:'the saddest'};
const COMP=new Set(Object.values(SHORTADJ)),SUPS=new Set(Object.values(SHORTADJ).filter(x=>/er$/.test(x)&&x!=='better').map(x=>x.replace(/er$/,'est')).concat(['best','worst']));
const PERSON=set('father mother brother sister son daughter friend uncle aunt wife husband cousin grandfather grandmother boss manager teacher doctor man woman boy girl neighbor cat dog car house phone company team family child baby student driver colleague king nurse');
const PLUR=set('friends brothers sisters sons daughters parents children people men women boys girls students teachers uncles aunts cousins books cars houses phones shops streets neighbors colleagues guests customers cats dogs shoes keys days bags doors pictures cameras movies stories words languages countries cities');
const COUNT=set('book pen car house phone bag door window table chair bed key room shop street city friend brother sister son daughter teacher doctor student cat dog bird camera picture movie story word language country day week month year hour minute riyal ticket apple egg cup bottle shirt computer question problem idea game boy girl plan job letter photo shoe meeting email message village hotel restaurant school mosque project customer guest cousin uncle aunt language sentence');
const SOLO=set('car house phone book pen bag camera ticket computer meeting appointment question problem idea plan job brother sister son daughter friend cat dog key shirt bike laptop reservation headache fever cold party garden small big new good nice beautiful old');['cold','party','small','big','new','good','nice','beautiful','old'].forEach(x=>SOLO.delete(x));
const PROF=set('teacher doctor student driver engineer manager photographer farmer nurse lawyer pilot worker cook designer accountant father mother');
const UNC={informations:'information',advices:'advice',homeworks:'homework',furnitures:'furniture',moneys:'money',musics:'music',traffics:'traffic',luggages:'luggage',knowledges:'knowledge',equipments:'equipment',breads:'bread',rices:'rice',sugars:'sugar',weathers:'weather'};
const UNCS=set('information advice homework furniture money luggage traffic weather knowledge equipment bread rice news');
const NUM=set('two three four five six seven eight nine ten eleven twelve twenty thirty forty fifty many these those few several');
const DAYS=set('monday tuesday wednesday thursday friday saturday sunday'),MON=set('january february april june july august september october november december');
const CAP={};sp('Monday Tuesday Wednesday Thursday Friday Saturday Sunday January February April June July August September October November December English Arabic French Saudi Arabia Riyadh Jeddah Mecca Makkah Medina Madinah Dammam Abha Taif Dubai London Paris Islam Ramadan Allah Quran Eid Omar Ali Khalid Khaled Fahad Fahd Saad Sara Sarah Noura Majed Nasser Saleh Huda Yasser Faisal Ahmed Mohammed Muhammad Abdulmalik Abdullah Abdulaziz Egypt Kuwait Qatar Bahrain Oman Jordan Turkey Malaysia America American Google YouTube').forEach(w=>CAP[w.toLowerCase()]=w);
delete CAP.turkey;
const NAMES=new Set(sp('Omar Ali Khalid Khaled Fahad Fahd Saad Sara Sarah Noura Majed Nasser Saleh Huda Yasser Faisal Ahmed Mohammed Muhammad Abdulmalik Abdullah Abdulaziz').map(x=>x.toLowerCase()));
const DET=set('a an the my your his her its our their this that these those');
const MISS={dont:"don't",doesnt:"doesn't",didnt:"didn't",cant:"can't",wont:"won't",isnt:"isn't",arent:"aren't",wasnt:"wasn't",werent:"weren't",im:"I'm",ive:"I've",thats:"that's",whats:"what's",youre:"you're",theyre:"they're",shouldnt:"shouldn't",couldnt:"couldn't",wouldnt:"wouldn't",havent:"haven't",hasnt:"hasn't",lets:"let's",alot:'a lot',wen:'when',thier:'their',ther:'there',tha:'the',teh:'the',hte:'the',adn:'and',wich:'which',whith:'with',wiht:'with',becuse:'because',becaus:'because',becouse:'because',beacuse:'because',cuz:'because',recieve:'receive',beleive:'believe',freind:'friend',frend:'friend',tomorow:'tomorrow',tommorow:'tomorrow',tommorrow:'tomorrow',yesturday:'yesterday',untill:'until',realy:'really',verry:'very',allways:'always',somtimes:'sometimes',diffrent:'different',intresting:'interesting',beatiful:'beautiful',beutiful:'beautiful',buetiful:'beautiful',begining:'beginning',writting:'writing',studing:'studying',comming:'coming',goood:'good',engish:'English',englsh:'English',arabia:'Arabia',wather:'water',whater:'water',wether:'whether',scool:'school',skool:'school',shcool:'school',brothr:'brother',mather:'mother',fater:'father',gona:'going to',gonna:'going to',wanna:'want to',u:'you',ur:'your',r:'are',pls:'please',thx:'thanks',hav:'have',lik:'like',wos:'was',wer:'were',bot:'but',tow:'two',goed:'went',eated:'ate',buyed:'bought',taked:'took',maked:'made',comed:'came',gived:'gave',sayed:'said',writed:'wrote',drinked:'drank',sleeped:'slept',runned:'ran',thinked:'thought',knowed:'knew',teached:'taught',speaked:'spoke',finded:'found',leaved:'left',meeted:'met',losed:'lost',haved:'had',getted:'got',bringed:'brought',feeled:'felt',keeped:'kept',sended:'sent',childs:'children',mans:'men',womans:'women',foots:'feet',tooths:'teeth',peoples:'people',persones:'people',gooder:'better',badder:'worse',goodest:'best',baddest:'worst'};
delete MISS.arabia;
const IRRP=set('goed eated buyed taked maked comed gived sayed writed drinked sleeped runned thinked knowed teached speaked finded leaved meeted losed haved getted bringed feeled keeped sended');
const COMMON=new Set();// كلمات المنصة، تتقدم في الاقتراحات
let LEX=null,DICT=new Set();
function loadLex(raw){if(LEX)return;const L=new Set();let pv='';const re=/([0-9A-Z])([a-z]*)/g;let m;while((m=re.exec(raw))){const k=/[0-9]/.test(m[1])?+m[1]:m[1].charCodeAt(0)-55;pv=pv.slice(0,k)+m[2];L.add(pv)}LEX=L}
/* ---------- الاقتراحات ---------- */
const AB='abcdefghijklmnopqrstuvwxyz';
function edits(w){const o=new Set();for(let i=0;i<=w.length;i++){const a=w.slice(0,i),b=w.slice(i);if(b){o.add(a+b.slice(1));if(b.length>1)o.add(a+b[1]+b[0]+b.slice(2))}for(const c of AB){if(b)o.add(a+c+b.slice(1));o.add(a+c+b)}}o.delete(w);return o}
const okW=w=>COMMON.has(w)||(LEX&&LEX.has(w));
function lev(a,b){const d=[...Array(b.length+1).keys()];for(let i=1;i<=a.length;i++){let p=d[0];d[0]=i;for(let j=1;j<=b.length;j++){const t=d[j];d[j]=Math.min(d[j]+1,d[j-1]+1,p+(a[i-1]===b[j-1]?0:1));p=t}}return d[b.length]}
function suggest(w){w=w.toLowerCase();if(MISS[w])return[MISS[w]];
  const sc=x=>(COMMON.has(x)?0:3)+(x[0]===w[0]?0:1.5)+Math.abs(x.length-w.length)*.4+([...x].sort().join('')===[...w].sort().join('')?-1:0);
  const e1=[...edits(w)].filter(okW);const far=[...COMMON].filter(x=>x.length>3&&Math.abs(x.length-w.length)<3&&lev(x,w)===2);
  const r=e1.map(x=>[sc(x),x]).concat(far.map(x=>[sc(x)+2.2,x]));r.sort((a,b)=>a[0]-b[0]);return[...new Set(r.map(x=>x[1]))].slice(0,3)}
/* ---------- التقطيع ---------- */
function tokens(text){const re=/[A-Za-zé]+(?:['’][A-Za-z]+)?(?:-[A-Za-z]+)*['’]?|\d+(?:[:.,]\d+)*|[\u0600-\u06FF]+/g;const T=[];let m;while((m=re.exec(text)))T.push({w:m[0].replace(/’/g,"'").replace(/'$/,''),a:m.index,b:m.index+m[0].replace(/['’]$/,'').length});return T}
function sentences(text){const T=tokens(text);const out=[];let cur=[];T.forEach((t,i)=>{cur.push(t);const nx=T[i+1];const gap=text.slice(t.b,nx?nx.a:text.length);const abbr=/^(mr|mrs|ms|dr)$/i.test(t.w)&&/^\./.test(gap);
    t.gap=gap;if(!nx||(!abbr&&/[.!?\n]/.test(gap))){out.push(cur);cur=[]}});return out}
/* ---------- القواعد ---------- */
function check(text,opt={}){
  text=String(text||'');const E=[];const ign=new Set(opt.ignore||[]);const used=[];
  const add=(a,b,id,msg,fix,warn)=>{const frag=text.slice(a,b);if(ign.has(id+':'+frag.toLowerCase()))return;if(!warn&&used.some(u=>a<u[1]&&b>u[0]))return;if(!warn)used.push([a,b]);E.push({a,b,id,msg,fix:fix||'',warn:!!warn,frag})};
  const SS=sentences(text);
  SS.forEach((S,si)=>{const qt=si>0&&/[?!.…]\s*["”»]/.test(SS[si-1][SS[si-1].length-1].gap);const n=S.length,w=S.map(t=>t.w.toLowerCase());const brk=i=>i<n-1&&/[,;:"“”()«»—]/.test(S[i].gap);const last=S[n-1];const endq=/^\s*["”']?\s*\?/.test(last.gap)||/\?/.test(last.gap.slice(0,3));
    const at=(i,j,id,msg,fix,warn)=>add(S[i].a,S[j].b,id,msg,fix,warn);
    const nx=i=>i+1<n&&!brk(i)?w[i+1]:'';const pv=i=>i>0&&!brk(i-1)?w[i-1]:'';
    const cl0=i=>{let j=i;while(j>0&&!brk(j-1)&&!/^(and|but|because|so|when|if|that|then|or|after|before|while)$/.test(w[j-1]))j--;return j};
    const span=(i,j)=>text.slice(S[i].a,S[j].b);
    // عربي
    S.forEach((t,i)=>{if(/[\u0600-\u06FF]/.test(t.w))at(i,i,'ar','اكتبها بالإنجليزي.')});
    // إملاء
    S.forEach((t,i)=>{const x=t.w,l=w[i];if(/[\d\u0600-\u06FF]/.test(x)||l==='i'||l==='a'||l==="o'clock"||l==='café'||l==='m'&&text[t.a-1]==='.')return;const base=l.replace(/'s$/,'').replace(/'$/,'');
      if(MISS[l]&&!DICT.has(l)&&!(l==='lets'&&P3.has(pv(i)))&&!(x==='R'||x==='U')){if(l==='tow'&&!(/s$/.test(nx(i))||PLUR.has(nx(i))))return;if(l==='peoples')return at(i,i,'sp','people هي أصلاً جمع، ما تحتاج s.','people');
        at(i,i,'sp',IRRP.has(l)?`الفعل هذا شاذ في الماضي، ما ياخذ ed. الصح ${MISS[l]}.`:/'/.test(MISS[l])?'ناقصة الفاصلة العلوية.':'الكلمة مكتوبة غلط.',MISS[l]);return}
      if(UNC[l]){at(i,i,'unc',`${UNC[l]} ما تنجمع بالإنجليزي، بدون s.`,UNC[l]);return}
      if(l.includes('-')){if(l.split('-').every(p=>okW(p)||DICT.has(p)))return}
      if(okW(base)||okW(l)||DICT.has(l)||DICT.has(base)||CAP[base]||isV(base)||COUNT.has(base))return;
      if(/^[A-Z]/.test(x)&&(i>0||/^(al|abu|abdul|bin)/i.test(x))){return}// اسم علم
      if(x.length<2){at(i,i,'sp','حرف لحاله، كمّل الكلمة أو احذفه.');return}
      if(l.includes("'")&&/^(i|you|he|she|it|we|they|that|what|where|who|there|here|how|name|is|are|was|were|do|does|did|ca|wo|should|could|would|must|have|has|had|let)n?'(m|re|s|ll|ve|d|t)$/.test(l))return;
      const s=suggest(base);at(i,i,'sp',s.length?`ما لقيت هالكلمة. تقصد: ${s.join(' أو ')}؟`:'ما لقيت هالكلمة. تأكد من كتابتها.',s[0]||'')});
    // تكرار
    for(let i=0;i<n-1;i++)if(w[i]===w[i+1]&&!brk(i)&&!/^(ha|that|had|very|so|no|bye|really|again|tick|\d.*)$/.test(w[i]))at(i,i+1,'rep','الكلمة مكررة مرتين.',S[i].w);
    // a / an
    for(let i=0;i<n-1;i++){if(brk(i))continue;const y=w[i+1];if(w[i]!=='a'&&w[i]!=='an')continue;if(/^\d/.test(y)||/^(tv|mp|x)/.test(y)&&y.length<3)continue;
      const vow=/^[aeiou]/.test(y)&&!/^(uni|use|usu|euro|one|once|ur[^g])/.test(y)||/^(hour|honest|honor|heir)/.test(y);
      if(w[i]==='a'&&vow)at(i,i+1,'an','قبل صوت حرف علة (a e i o u) نقول an.',`an ${S[i+1].w}`);
      if(w[i]==='an'&&!vow&&/^[a-z]/.test(y))at(i,i+1,'an','قبل حرف ساكن نقول a، مو an.',`a ${S[i+1].w}`);
      if(UNCS.has(y)&&w[i+2]!=='store')at(i,i+1,'unc',`${y} ما تنعد، فما ينحط قبلها a. قل some ${y}.`,`some ${y}`);
      else if((ADJ.has(y)||COLOR.has(y))&&!brk(i+1)&&PLUR.has(w[i+2]))at(i,i+2,'pl','a للمفرد بس، والاسم هنا جمع. احذف a أو خل الاسم مفرد.',S[i+1].w+' '+S[i+2].w);
      else if(PLUR.has(y))at(i,i+1,'pl','a للمفرد بس، والاسم بعدها جمع. احذف a أو خل الاسم مفرد.',S[i+1].w)}
    for(let i=0;i<n;i++){const x=w[i],a=nx(i),p=pv(i),b=i+2<n&&!brk(i)&&!brk(i+1)?w[i+2]:'';const c0=cl0(i);const before=w.slice(c0,i);
      const free=!before.some(z=>MOD.has(z)||DO.has(z)||BE.has(z)||/^(let|make|makes|made|help|helps|helped|see|saw|watch|hear|heard|to|have|has|had|let's|should)$/.test(z));
      // be مع الضمير
      if(PRO.has(x)&&/^(am|is|are|was|were|isn't|aren't|wasn't|weren't)$/.test(a)&&p!=='and'&&!/^(if|wish|than|about|for|with|to|of|like|though|between|from|at|on|near|behind|by)$/.test(p)&&!(x==='you'&&/^(and|with|like|about)$/.test(p))&&!(x==='it'&&['like','of','with','about','in','on'].includes(p))){
        const neg=/n't$/.test(a),pst=/^w/.test(a);const want=pst?(x==='i'||P3.has(x)?'was':'were'):x==='i'?'am':P3.has(x)?'is':'are';const got=a.replace("n't",'');
        if(got!==want)at(i,i+1,'be',`مع ${x==='i'?'I':x} نقول ${want}، مو ${got}.`,(x==='i'?'I':S[i].w)+' '+(neg?(want==='am'?'am not':want+"n't"):want))}
      if(/^(is|are|am|was|were)$/.test(x)&&PRO.has(a)&&endq&&(i===0||/^(what|where|how|why|who|when)$/.test(p))){const pst=/^w/.test(x);const want=pst?(a==='i'||P3.has(a)?'was':'were'):a==='i'?'am':P3.has(a)?'is':'are';if(x!==want&&!(x==='is'&&0))at(i,i+1,'be',`مع ${a==='i'?'I':a} نقول ${want}.`,want+' '+(a==='i'?'I':a))}
      // he go / they goes
      if(PRO.has(x)&&free&&!(x==='it'&&before.length&&isV(before[before.length-1]))&&!(x==='you'&&before.length&&(isV(before[before.length-1])))){let j=i+1;while(j<n&&!brk(j-1)&&/^(always|usually|often|sometimes|never|rarely|also|really|just|still)$/.test(w[j]))j++;
        if(j<n&&!brk(j-1)&&!(/^(and|or|than|like|with|for|about|of|to|between)$/.test(p))){const y=w[j];
          if(P3.has(x)&&has(y,'b')&&!has(y,'p')&&y!=='be'&&!(p==='if'||p==='suggest')&&!(DO.has(p)||MOD.has(p))&&!endq0(i))at(i,j,'s3',`مع ${x} الفعل في المضارع ياخذ s: ${V[y].s}. (وإذا تقصد الماضي: ${V[y].p})`,span(i,j-1)+' '+V[y].s);
          else if(P3.has(x)&&/^(don't)$/.test(y))at(i,j,'s3',`مع ${x} نقول doesn't، مو don't.`,span(i,j-1)+" doesn't");
          else if(P3.has(x)&&y==='do'&&nx(j)==='not')at(i,j,'s3',`مع ${x} نقول does not.`,span(i,j-1)+' does');
          else if(PX.has(x)&&y==="doesn't")at(i,j,'s3',`مع ${x==='i'?'I':x} نقول don't، مو doesn't.`,span(i,j-1)+" don't");
          else if(PX.has(x)&&has(y,'s')&&y!=='is'&&!(FORM[y].some(f=>f.k!=='s'))&&!(x==='you'&&p&&isV(p)))at(i,j,'s3',`مع ${x==='i'?'I':x} الفعل بدون s: ${has(y,'s').b}.`,span(i,j-1)+' '+has(y,'s').b)}}
      if(DET.has(p)&&PERSON.has(x)&&i===c0+1&&P3.has(a)&&(BE.has(b)||has(b,'s')))at(i,i+1,'dbl',`ذكرت الفاعل مرتين. قل ${S[i].w} ${b} على طول بدون ${a}.`,S[i].w);
      // أسماء الأشخاص + فعل
      if(free&&((/^(my|his|her|our|your|their|the)$/.test(p)&&PERSON.has(x))||(NAMES.has(x)&&(i===c0)))&&(i===c0||i===c0+1)&&w[c0-1]!=='and'&&!endq){let j=i+1;while(j<n&&!brk(j-1)&&/^(always|usually|often|sometimes|never|rarely|also|really|just|still)$/.test(w[j]))j++;const y=j<n&&!brk(j-1)?w[j]:'';
        if(y&&(PURE.has(y)||y==='have')&&has(y,'b')&&!has(y,'p')&&!(j===i+1&&/^(work|help|call|visit|walk|talk|use|watch|play|start|stop|love|cook|open|close|clean)$/.test(y)&&(!nx(j)||/^(is|was|are)$/.test(nx(j)))))at(j,j,'s3',`${S[i].w} مفرد (مثل he أو she)، فالفعل ياخذ s: ${V[y].s}.`,V[y].s);
        else if(y==="don't")at(j,j,'s3',`مع المفرد نقول doesn't.`,"doesn't");else if(/^(are|were|am)$/.test(y))at(j,j,'be',`${S[i].w} مفرد، فنقول ${y==='were'?'was':'is'}.`,y==='were'?'was':'is')}
      if(PLUR.has(x)&&free&&(i===c0||(i===c0+1&&/^(my|his|her|our|your|their|the|these|those|many|some|all|two|three)$/.test(p)))&&w[c0-1]!=='and'){if(/^(is|was|isn't|wasn't)$/.test(a))at(i,i+1,'be',`${S[i].w} جمع، فنقول ${/^i/.test(a)?'are':'were'}.`,S[i].w+' '+(/^i/.test(a)?'are':'were'));
        else if(has(a,'s')&&!FORM[a].some(f=>f.k!=='s')&&PURE.has(has(a,'s').b)&&a!=='is')at(i,i+1,'s3',`${S[i].w} جمع (مثل they)، فالفعل بدون s: ${has(a,'s').b}.`,S[i].w+' '+has(a,'s').b)}
      if(/^(there)$/.test(x)&&/^(is|was)$/.test(a)&&(NUM.has(b)||PLUR.has(b)||/^[2-9]/.test(b)))at(i+1,i+1,'be',`بعدها جمع، فنقول there ${a==='is'?'are':'were'}.`,a==='is'?'are':'were');
      if(x==='there'&&/^(are|were)$/.test(a)&&/^(a|an|one)$/.test(b)&&!(b==='a'&&/^(lot|few)$/.test(w[i+3]||'')))at(i+1,i+1,'be',`بعدها مفرد، فنقول there ${a==='are'?'is':'was'}.`,a==='are'?'is':'was');
      if(x==='there'&&/^(have|has)$/.test(a)&&i===c0)at(i,i+1,'be','«فيه» بالإنجليزي there is للمفرد و there are للجمع، بدون have.','there is');
      // be + فعل
      if((/^(am|is|are|was|were)$/.test(x)||/^(i'm|he's|she's|we're|they're|you're)$/.test(x))&&!endq){let j=i+1;const neg=w[j]==='not'&&!brk(i);if(neg)j++;const y=j<n&&!brk(j-1)?w[j]:'';
        const pr=/'/.test(x)?x[0]!=='t':PRO.has(p)&&p!=='it';if(y&&(PURE2.has(y)||pr&&AMBV(y,w[j+1]))&&has(y,'b')&&!has(y,'n')&&!(p==='all'||/^(is|was)$/.test(x)&&/^(to)$/.test(nx(j)))&&i>0-(/'/.test(x)?1:0)&&!(i>0&&/^(what|how|where|goal|plan|job)$/.test(p))){
          const subj=/'/.test(x)?x.split("'")[0]:'';const pst=/^w/.test(x);const third=/^(is|he's|she's)$/.test(x);const f=neg?(pst?"didn't "+y:(third?"doesn't ":"don't ")+y):pst?V[y].p:third?V[y].s:y;
          at(i,j,'bev',`ما نجمع ${/'/.test(x)?'be':x} مع فعل عادي. يا تقول ${subj?(subj==='i'?'I':subj)+' ':''}${f}، يا تضيف ing للي يصير الحين: ${V[y].g}.`,(subj?(subj==='i'?'I':cap(subj,S[i].w))+' ':'')+f)}}
      if(/^(am|is|are|was|were)$/.test(x)&&PRO.has(a)&&endq&&b&&(PURE2.has(b)||a!=='it'&&AMBV(b,w[i+3]))&&has(b,'b')&&!has(b,'n')&&(i===0||/^(what|where|when|why|how)$/.test(p))){const d=/^w/.test(x)?'did':P3.has(a)?'does':'do';at(i,i+2,'bev',`السؤال عن فعل عادي يبدأ بـ ${d}، مو ${x}.`,`${i===0?cap(d,'A'):d} ${a==='i'?'I':a} ${b}`)}
      // modal
      if(MOD.has(x)&&!(x==='might'&&0)){let j=i+1;if(PRO.has(w[j])&&endq)j++;while(/^(not|always|never|also|really|just|probably)$/.test(w[j]))j++;if(j<n&&!brk(j-1)){const y=w[j];
          if(y==='to'&&!(x==='would'))at(i,j,'mod',`بعد ${x} يجي الفعل على طول بدون to.`,span(i,j-1));
          else if(FORM[y]&&!FORM[y].some(f=>f.k==='b')&&!(COUNT.has(y))&&y!=='left')at(i,j,'mod',`بعد ${x} الفعل يرجع لأصله: ${FORM[y][0].b}.`,span(i,j-1)+' '+FORM[y][0].b);
          else if(/^(is|are|am|was|were)$/.test(y))at(i,j,'mod',`بعد ${x} نقول be.`,span(i,j-1)+' be')
          else if(ADJ.has(y)&&!isV(y)&&!endq&&!/^(early|late|hard)$/.test(y))at(i,j,'mod',`ناقص be بعد ${x}.`,span(i,j-1)+' be '+S[j].w)}}
      // do/does/did
      if(DO.has(x)){let j=i+1;const q=endq&&(i===0||/^(what|where|when|why|how|who|which|much|many)$/.test(p)||before.length<4&&/^(what|how|which)$/.test(w[c0]));if(w[j]==='not')j++;else if(!/n't$/.test(x)&&q){if(PRO.has(w[j]))j++;else if(DET.has(w[j]))j+=2;else if(NAMES.has(w[j]))j++}else if(!/n't$/.test(x))j=n;
        while(/^(always|usually|often|really|also|ever|never)$/.test(w[j]))j++;
        if(j<n&&!brk(j-1)){const y=w[j];if(FORM[y]&&!FORM[y].some(f=>f.k==='b')&&!COUNT.has(y))at(i,j,'did',`${x} شالت الزمن، فالفعل بعدها يرجع لأصله: ${FORM[y][0].b}.`,span(i,j-1)+' '+FORM[y][0].b);
          else if(/^(is|are|am|was|were)$/.test(y))at(i,j,'did',`ما نجمع ${x} مع ${y}. احذف وحدة منهم.`)
          else if(y==='to')at(i,j,'did',`بعد ${x} يجي الفعل بدون to.`,span(i,j-1))}
        if(q&&/^(do|did|does)$/.test(x)&&PRO.has(a)&&(i===0||/^(what|where|when|why|how|who|which|much|many)$/.test(p)||DET.has(w[c0+1]))&&!before.some(z=>MOD.has(z))){const want=P3.has(a);if(x==='do'&&want)at(i,i+1,'s3',`مع ${a} السؤال بـ does.`,(i===0?'Does ':'does ')+a);if(x==='does'&&!want)at(i,i+1,'s3',`مع ${a==='i'?'I':a} السؤال بـ do.`,(i===0?'Do ':'do ')+(a==='i'?'I':a))}}
      // to + ماضي
      if(x==='to'&&PASTONLY.has(a)&&!FORM[a]?.some(f=>f.k==='b'))at(i,i+1,'to',`بعد to الفعل يرجع لأصله: ${FORM[a][0].b}.`,'to '+FORM[a][0].b);
      if(/^(want|wants|wanted|need|needs|needed)$/.test(x)&&p!=='to'+0&&PURE2.has(a)&&has(a,'b')&&!has(a,'n'))at(i,i+1,'want',`بعد ${x} لازم to قبل الفعل.`,`${S[i].w} to ${a}`);
      if(/^(like|likes|love|loves|hate|hates)$/.test(x)&&PURE2.has(a)&&has(a,'b')&&!(p==='looks'||p==='look')&&a!=='sleep')at(i,i+1,'want',`بعد ${x} نقول to ${a} أو ${V[a].g}.`,`${S[i].w} to ${a}`);
      if(/^(enjoy|enjoys|enjoyed)$/.test(x)&&(a==='to'||PURE2.has(a)&&has(a,'b')))at(i,a==='to'&&b?i+2:i+1,'want',`بعد enjoy الفعل ياخذ ing.`,`${S[i].w} ${V[a==='to'?b:a]?V[a==='to'?b:a].g:'...ing'}`);
      // ناقص be
      if(PRO.has(x)&&i===c0&&!endq&&(i===0||brk(i-1)||/^(and|but|because|so|when|if|that)$/.test(w[i-1]))&&!/^(make|makes|made|keep|find|help|let)$/.test(w[i-1]||'')){let j=i+1;const neg=w[j]==='not';if(neg)j++;if(/^(very|so|really|always|too)$/.test(w[j])&&j+1<n)j++;const y=j<n&&!brk(j-1)?w[j]:'';const be=x==='i'?'am':P3.has(x)?'is':'are';
        if(y&&(ADJ.has(y)||COLOR.has(y)||has(y,'g'))&&!(isV(y)&&!has(y,'g'))&&!(/^(hard|early|late)$/.test(y)&&0))at(i,j,'nobe',`ناقص ${be}. بالعربي نقول «أنا تعبان» بدون فعل، بالإنجليزي لازم ${x==='i'?'I':x} ${be}.`,`${S[i].w==='i'?'I':S[i].w} ${be} ${span(i+1,j)}`);
        else if(neg&&FORM[y])at(i,j,'noneg',`النفي بالإنجليزي يحتاج ${P3.has(x)?"doesn't":"don't"} قبل الفعل، مو not لحالها.`,`${S[i].w} ${P3.has(x)?"doesn't":"don't"} ${FORM[y][0].b}`);
        else if(w[i+1]==='no'&&FORM[w[i+2]])at(i,i+2,'noneg',`للنفي نقول ${P3.has(x)?"doesn't":"don't"}، مو no.`,`${S[i].w} ${P3.has(x)?"doesn't":"don't"} ${FORM[w[i+2]][0].b}`);
        else if(/^(a|an|the|my|in|from|at|on)$/.test(w[i+1])&&w[i+2]&&!w.slice(i+1).some(z=>isV(z)&&!COUNT.has(z)))at(i,i+1,'nobe',`ناقص ${be} بعد ${x==='i'?'I':x}.`,`${S[i].w} ${be} ${S[i+1].w}`)}
      if(/^(my|his|her|your)$/.test(x)&&a==='name'&&b&&(i===0||!BE.has(w[i-1]))&&!BE.has(b)&&/^[A-Z]/.test(S[i+2].w))at(i,i+2,'nobe','ناقص is.',`${S[i].w} name is ${S[i+2].w}`);
      // مقارنة
      if(x==='more'&&COMP.has(a))at(i,i+1,'cmp',`${a} فيها معنى «أكثر» أصلاً، احذف more.`,a);
      if(x==='more'&&SHORTADJ[a]&&(b==='than'||a==='good'||a==='bad'))at(i,i+1,'cmp',`الصفة القصيرة ما تاخذ more: نقول ${SHORTADJ[a]}.`,SHORTADJ[a]);
      if(x==='most'&&(SUPS.has(a)||SHORTADJ[a]&&p==='the'))at(i,i+1,'cmp',`الصفة القصيرة ما تاخذ most.`,SUPS.has(a)?a:(SUP[a]||'the '+SHORTADJ[a].replace(/er$/,'est')).replace('the ',''));
      if(COMP.has(x)&&a==='from'&&x!=='later')at(i,i+1,'cmp','في المقارنة نقول than، مو from.',S[i].w+' than');
      if(SHORTADJ[x]&&a==='than'&&!/^(more|less|rather|other)$/.test(p))at(i,i+1,'cmp',`في المقارنة الصفة تصير ${SHORTADJ[x]}.`,SHORTADJ[x]+' than');
      // العدد والجمع
      if(NUM.has(x)||/^([2-9]|[1-9]\d+)$/.test(x)){let j=i+1;if(ADJ.has(w[j])||COLOR.has(w[j]))j++;if(COUNT.has(w[j])&&!brk(j-1)&&!/^(old)$/.test(w[j+1]||'')&&!(w[j+1]&&!brk(j)&&(COUNT.has(w[j+1])||PLUR.has(w[j+1])||/^(shops|rooms)$/.test(w[j+1])))&&!/^(hundred|thousand)$/.test(w[j])&&!(x!=='many'&&(p==='number'||p==='day'))&&!(/^\d/.test(x)&&a==='riyal'))at(i,j,'pl',`بعد ${x} الاسم يكون جمع.`,span(i,j-1)+' '+plural(w[j]))}
      if(/^(every|each|one|another)$/.test(x)&&PLUR.has(a)&&a!=='people')at(i,i+1,'pl',`بعد ${x} الاسم يكون مفرد.`,S[i].w+' '+a.replace(/ies$/,'y').replace(/s$/,''));
      if(x==='much'&&PLUR.has(a))at(i,i+1,'pl','للي ينعد نقول many، مو much.','many '+a);
      if(x==='many'&&UNCS.has(a))at(i,i+1,'pl','للي ما ينعد نقول much أو a lot of، مو many.','a lot of '+a);
      if(x==='this'&&PLUR.has(a))at(i,i+1,'pl','للجمع القريب نقول these.','these '+a);if(x==='that'&&PLUR.has(a)&&!isV(p)&&a!=='people')at(i,i+1,'pl','للجمع البعيد نقول those.','those '+a);
      // ناقص a
      if(/^(have|has|had|buy|bought|want|wants|need|needs|got|lost|found)$/.test(x)&&SOLO.has(a)&&(!b||/^(and|but|in|with|for|now|because|so|yesterday|today|from|at|on)$/.test(b)))at(i,i+1,'art',`الاسم المفرد اللي ينعد لازم قبله a أو my أو the.`,`${S[i].w} ${/^[aeiou]/.test(a)?'an':'a'} ${a}`);
      if((/^(am|is|was|are)$/.test(x)||/^(i'm|he's|she's)$/.test(x))&&!endq&&(PROF.has(a)||SOLO.has(a))&&!NUM.has(b)&&(!b||/^(and|but|in|at|from|with|for|now)$/.test(b)))at(i,i+1,'art',`قبل ${a} لازم a أو my.`,`${S[i].w} ${/^[aeiou]/.test(a)?'an':'a'} ${a}`);
      if(DET.has(x)&&DET.has(a)&&!(/^(this|that|these|those|her)$/.test(x))&&!brk(i))at(i,i+1,'det','كلمتين تعريف مع بعض. خل وحدة منهم بس.',S[i+1].w);
      // صفة بعد الاسم
      if(/^(a|an)$/.test(p)&&COUNT.has(x)&&(COLOR.has(a)||/^(big|small|new|old|beautiful|nice|expensive|cheap|good|bad)$/.test(a))&&(!b||/^(and|but|in)$/.test(b)))at(i,i+1,'adj','بالإنجليزي الصفة تجي قبل الاسم، عكس العربي.',`${a} ${x}`);
      // حروف الجر
      if(/^(go|goes|went|going|come|comes|came|get|gets|got|arrive|arrived|return|returned)$/.test(x)&&a==='to'&&/^(home|here|there)$/.test(b))at(i,i+2,'prep',`${b} ما ياخذ to قبله.`,`${S[i].w} ${b}`);
      if(/^(go|goes|went|going)$/.test(x)&&(/^(school|work|bed|riyadh|jeddah)$/.test(a)&&b!=='out'||/^(the|my)$/.test(a)&&/^(market|mosque|gym|house|school|office|mall|park|restaurant|hospital|airport|beach|bank|desert)$/.test(b)))at(i,i+1,'prep','بعد go نحط to قبل المكان.',`${S[i].w} to ${S[i+1].w}`);
      if(/^(in|at)$/.test(x)&&DAYS.has(a)||/^(in|at)$/.test(x)&&a==='the'&&DAYS.has(b)&&!/^(morning|evening)$/.test(b))at(i,a==='the'?i+2:i+1,'prep','مع أيام الأسبوع نستخدم on.','on '+CAP[a==='the'?b:a]);
      if(/^(on|at)$/.test(x)&&MON.has(a)&&!/^\d/.test(b))at(i,i+1,'prep','مع الشهور نستخدم in.','in '+CAP[a]);
      if(/^(on|at)$/.test(x)&&a==='the'&&/^(morning|afternoon|evening)$/.test(b)&&w[i+3]!=='of')at(i,i+2,'prep',`نقول in the ${b}.`,'in the '+b);
      if(/^(in|on)$/.test(x)&&a==='night')at(i,i+1,'prep','نقول at night.','at night');
      if(/^(in|on)$/.test(x)&&(/^(\d{1,2}(:\d\d)?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve)$/.test(a)&&/^(o'clock|pm|am)$/.test(b)))at(i,i+1,'prep','مع الساعة نستخدم at.','at '+S[i+1].w);
      if(/^(listen|listens|listened|listening)$/.test(x)&&a&&!/^(to|and|carefully|again|every|well|now|please|for|but|here|quietly|then|when|because)$/.test(a)&&(DET.has(a)||/^(me|him|it|them|us|music)$/.test(a)))at(i,i+1,'prep','listen دايم معها to.',`${S[i].w} to ${S[i+1].w}`);
      if(/^(wait|waits|waited|waiting)$/.test(x)&&/^(me|him|her|you|them|us|my|the)$/.test(a))at(i,i+1,'prep','wait معها for قبل الشخص أو الشي.',`${S[i].w} for ${S[i+1].w}`);
      if(/^(look|looks|looked|looking)$/.test(x)&&/^(me|him|them|us|the|my|this)$/.test(a)&&!/^(way|same)$/.test(b))at(i,i+1,'prep','look معها at قبل الشي اللي تطالعه.',`${S[i].w} at ${S[i+1].w}`);
      if(/^(talk|talks|talked|speak|speaks|spoke)$/.test(x)&&/^(me|him|them|us|my|her)$/.test(a))at(i,i+1,'prep',`${x} معها to أو with قبل الشخص.`,`${S[i].w} to ${S[i+1].w}`);
      if(/^(say|says|said)$/.test(x)&&/^(me|him|them|us)$/.test(a))at(i,i+1,'say','مع الشخص مباشرة نستخدم tell، مو say.',(x==='say'?'tell':x==='says'?'tells':'told')+' '+a);
      if(/^(tell|tells|told|ask|asked|asks|call|called)$/.test(x)&&a==='to'&&/^(me|him|her|them|us|my)$/.test(b))at(i,i+2,'prep',`${x} بعدها الشخص على طول بدون to.`,`${S[i].w} ${S[i+2].w}`);
      if(/^(explain|explained)$/.test(x)&&/^(me|him|them|us)$/.test(a))at(i,i+1,'prep','explain معها to قبل الشخص.',`${S[i].w} it to ${a}`);
      if(/^(depend|depends|depended)$/.test(x)&&/^(of|in|to|at|from)$/.test(a))at(i,i+1,'prep','depend معها on.',S[i].w+' on');
      if(/^(arrive|arrives|arrived)$/.test(x)&&a==='to')at(i,i+1,'prep','arrive معها at للمكان و in للمدينة، مو to.',S[i].w+' at');
      if(x==='married'&&/^(with|from)$/.test(a))at(i,i+1,'prep','نقول married to.','married to');
      if(x==='good'&&a==='in'&&(isV(b)||/^(english|football|math)$/.test(b)))at(i,i+1,'prep','نقول good at.','good at');
      if(x==='interested'&&/^(on|at|about|with|to)$/.test(a))at(i,i+1,'prep','نقول interested in.','interested in');
      if(x==='afraid'&&/^(from|about)$/.test(a))at(i,i+1,'prep','نقول afraid of.','afraid of');
      if(/^(discuss|discussed)$/.test(x)&&a==='about')at(i,i+1,'prep','discuss بعدها الموضوع على طول بدون about.',S[i].w);
      if(x==='since'&&(NUM.has(a)||/^\d$/.test(a))&&/^(years?|days?|hours?|months?|weeks?|minutes?)$/.test(b)&&w[i+3]!=='ago')at(i,i+1,'prep','للمدة نستخدم for. وsince لنقطة البداية (since 2020).','for '+S[i+1].w);
      // very like, have went, have 25 years, agree
      if(x==='very'&&/^(like|love|want|enjoy|need)$/.test(a))at(i,i+1,'very','very ما تجي قبل الفعل. قل really قبله، أو very much في الآخر.','really '+a);
      if(/^(have|has|haven't|hasn't|i've|we've|they've)$/.test(x)&&!endq){let j=i+1;while(/^(not|never|ever|just|already|always)$/.test(w[j]))j++;const y=w[j];if(y&&!brk(j-1)&&/^(went|ate|saw|did|took|gave|wrote|spoke|drove|came|became|forgot|knew|began|drank|flew|broke|chose|swam|sang|was|were)$/.test(y))at(i,j,'pp',`بعد ${x} نستخدم التصريف الثالث: ${/^wa|^we/.test(y)&&y!=='went'?'been':FORM[y][0].b==='be'?'been':V[FORM[y][0].b].n}.`,span(i,j-1)+' '+(/^(was|were)$/.test(y)?'been':V[FORM[y][0].b].n));
        if(/^(have|has)$/.test(x)&&(/^\d+$/.test(a)||NUM.has(a))&&b==='years'&&(i+3>=n||w[i+3]==='old'))at(i,i+2,'age','العمر بالإنجليزي مع be، مو have.',`${pv(i)==='i'?'am':P3.has(pv(i))?'is':'am'} ${S[i+1].w} years old`)}
      // سؤال بدون do أو بترتيب غلط
      if(i===0&&/^(what|where|when|why|how)$/.test(x)&&endq){if(PRO.has(a)&&b&&PURE2.has(b)&&(has(b,'b')||has(b,'s'))){const d=P3.has(a)?'does':'do';at(0,2,'q',`السؤال يحتاج ${d} قبل ${a}.`,`${S[0].w} ${d} ${a==='i'?'I':a} ${FORM[b][0].b}`)}
        else if(PRO.has(a)&&/^(am|is|are|was|were|can|will|should|could)$/.test(b)&&n>3)at(0,2,'q',`في السؤال ${b} تجي قبل ${a}.`,`${S[0].w} ${b} ${a==='i'?'I':a}`)}
      if(i===0&&PRO.has(x)&&0)0;
      if(/^(do|does|make|makes|made|did)$/.test(x)){if(/^(make|makes|made)$/.test(x)&&/^(homework|sport|exercise|sports)$/.test(a)||/^(make|made|makes)$/.test(x)&&/^(my|his|her)$/.test(a)&&b==='homework')at(i,i,'make','مع الواجب والرياضة نقول do.',x==='make'?'do':x==='makes'?'does':'did');if(/^(do|does|did)$/.test(x)&&/^(a|the)$/.test(a)&&/^(mistake|decision|plan|noise)$/.test(b))at(i,i,'make',`نقول make a ${b}.`,x==='do'?'make':x==='does'?'makes':'made')}
      // أسماء تنكتب كبيرة
      if(CAP[x]&&S[i].w!==CAP[x]&&S[i].w[0]!==CAP[x][0]&&!(i===0))at(i,i,'cap','الأسماء والأيام والشهور واللغات تبدأ بحرف كبير.',CAP[x]);
      if(S[i].w==='i'||/^i'(m|ll|ve|d)$/.test(S[i].w))at(i,i,'cap','I دايم حرف كبير.','I'+S[i].w.slice(1))}
    // ماضي مع مضارع
    const pastT=w.findIndex((z,i)=>z==='yesterday'||z==='ago'||z==='last'&&/^(week|month|year|night|weekend|friday|summer)$/.test(w[i+1]||''));
    const fut=w.indexOf('tomorrow');
    if(pastT>=0&&!endq){for(let i=0;i<n-1;i++){const s=PRO.has(w[i])||PERSON.has(w[i])&&DET.has(w[i-1]);if(!s)continue;let j=i+1;while(/^(always|also|just|really)$/.test(w[j]))j++;const y=w[j];if(y&&((PURE2.has(y)||PRO.has(w[i])&&isV(y))&&!w.some(z=>PASTONLY.has(z)||/^(was|were|did|had|didn't|saw)$/.test(z)||/ed$/.test(z)&&FORM[z])&&has(y,'b')||has(y,'s')&&PURE2.has(has(y,'s').b)&&y!=='is')&&!has(y,'p')&&!w.slice(cl0(i),i).some(z=>DO.has(z)||MOD.has(z))&&!/^(that|if)$/.test(w[i-1]||'')){const bb=FORM[y][0].b;at(j,j,'past',`الكلام عن الماضي (${S[pastT].w})، فالفعل يصير ماضي: ${V[bb].p}.`,V[bb].p);break}
        if(/^(am|is|are)$/.test(y)&&!w.some(z=>PASTONLY.has(z))){at(j,j,'past',`الكلام عن الماضي (${S[pastT].w})، فنقول ${y==='are'?'were':'was'}.`,y==='are'?'were':'was');break}}}
    if(fut>=0&&pastT<0&&!endq&&(fut===0||fut===n-1)){for(let i=0;i<n-1;i++)if(PRO.has(w[i])&&PASTONLY.has(w[i+1])&&/^(went|ate|bought|gave|took|came|met|visited|cooked|played|worked|traveled)$/.test(w[i+1])){const bb=FORM[w[i+1]][0].b;at(i+1,i+1,'past',`tomorrow مستقبل، فنقول will ${bb}.`,'will '+bb);break}}
    // أول الجملة وآخرها
    const f=S[0].w;if(/^[a-z]/.test(f)&&!(f==='m')&&!(si>0&&/^(m|p\.m|a\.m)$/i.test(SS[si-1][SS[si-1].length-1].w))&&f!=='i'&&!/^i'/.test(f)&&!opt.loose&&!qt)add(S[0].a,S[0].a+f.length,'first','أول كلمة في الجملة تبدأ بحرف كبير.',f[0].toUpperCase()+f.slice(1));
    if(!opt.loose&&!/^\s*["”']?[.!?…:]/.test(last.gap)&&!/^["”'’)]*\s*[.!?…]/.test(last.gap))add(last.a,last.b,'end','ناقصة نقطة أو علامة سؤال في آخر الجملة.',text.slice(last.a,last.b)+(/^(what|where|when|why|how|who|do|does|did|are|is|can|will)$/.test(w[0])&&(PRO.has(w[1])||BE.has(w[1])||DO.has(w[1])||MOD.has(w[1]))?'?':'.'));
    else if(!opt.loose&&n>2&&/^\s*\./.test(last.gap)&&(/^(do|does|did|are|is|am|can|will)$/.test(w[0])&&PRO.has(w[1])||/^(what|where|when|why|how|who)$/.test(w[0])&&(DO.has(w[1])||/^(is|are|was|were|can|will)$/.test(w[1]))&&PRO.has(w[2])))add(last.a,last.b,'end','هذا سؤال، فآخره علامة سؤال ؟',text.slice(last.a,last.b)+'?');
    if(n>=3&&!w.some(z=>isV(z)||BE.has(z)||MOD.has(z)||DO.has(z)||/'(s|re|m|ll|ve|d)$/.test(z)||/(ed|ing|s)$/.test(z)))add(S[0].a,last.b,'noverb','ما لقيت فعل في هالجملة. كل جملة إنجليزية تحتاج فعل. تأكد منها.','',true);
    function endq0(i){return endq&&i>0&&(DO.has(w[i-1])||MOD.has(w[i-1]))}
  });
  E.sort((a,b)=>a.a-b.a);
  return {errs:E.filter(e=>!e.warn),warns:E.filter(e=>e.warn),sents:SS.map(S=>({a:S[0].a,b:S[S.length-1].b,n:S.length,w:S.map(t=>t.w.toLowerCase())}))}}
const cap=(x,like)=>/^[A-Z]/.test(like)?x[0].toUpperCase()+x.slice(1):x;
const plural=x=>({man:'men',woman:'women',child:'children',shoe:'shoes'}[x]||(/[^aeiou]y$/.test(x)?x.slice(0,-1)+'ies':/(s|x|ch|sh)$/.test(x)?x+'es':x+'s'));
return {check,loadLex,suggest,V,FORM,COMMON,tokens,okW,setDict:a=>{DICT=new Set((a||[]).map(x=>x.toLowerCase()))},ready:()=>!!LEX}})();
if(typeof module!=='undefined')module.exports=Chk;

(function(){
"use strict";
/* ───── storage. The look before 26 Dec 2026 kept its progress under mt_..., which stays as it was. ───── */
// While this is a preview it works on its own copy (mtp_...), so nothing tried here changes the real app's progress.
const mem={},PRE=window.PREVIEW?"mtp_":"mt2_";
const store={get(k,d){try{const v=localStorage.getItem(PRE+k);return v==null?(k in mem?mem[k]:d):JSON.parse(v)}catch(e){return k in mem?mem[k]:d}},set(k,v){mem[k]=v;try{localStorage.setItem(PRE+k,JSON.stringify(v))}catch(e){}}};
// The preview starts with a copy of the real progress, plus anything done in the separate Business Mandarin app. Both originals are only read.
if(window.PREVIEW&&!store.get("copied",0)){
  try{for(const k of Object.keys(localStorage))if(k.startsWith("mt2_"))store.set(k.slice(4),JSON.parse(localStorage.getItem(k)))}catch(e){}
  const biz=(k,d)=>{try{const v=JSON.parse(localStorage.getItem("mb_"+k));return v==null?d:v}catch(e){return d}};
  for(const k of["known","favs","cards","done"])if(biz(k,[]).length)store.set(k,[...new Set([...store.get(k,[]),...biz(k,[])])]);
  store.set("srs",{...biz("srs",{}),...store.get("srs",{})});store.set("copied",1)}
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const hash=s=>{let h=5381;for(let i=0;i<s.length;i++)h=(h*33)^s.charCodeAt(i);return(h>>>0).toString(36)};
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const strip=s=>s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
const dayNo=()=>Math.floor((Date.now()-new Date().getTimezoneOffset()*6e4)/864e5);
const dkey=(o=0)=>{const d=new Date();d.setDate(d.getDate()-o);return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")};
const I=(p,s=22,f)=>`<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="${f?"currentColor":"none"}" stroke="${f?"none":"currentColor"}" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const IC={
  say:'<path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/>',ok:'<path d="m5 12.5 4.5 4.5L19 7.5"/>',
  star:'<path d="M12 3.5l2.7 5.5 6 .9-4.4 4.2 1 6-5.3-2.8-5.3 2.8 1-6L3.3 9.9l6-.9z"/>',back:'<path d="M15 6l-6 6 6 6"/>',go:'<path d="M9 6l6 6-6 6"/>',play:'<path d="M7 5v14l12-7z"/>',pause:'<path d="M7 5h4v14H7zM13 5h4v14h-4z"/>',
  mic:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',x:'<path d="M6 6l12 12M18 6 6 18"/>',find:'<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
  home:'<path d="M4 11l8-7 8 7v8a1 1 0 0 1-1 1h-4v-6h-6v6H5a1 1 0 0 1-1-1z"/>',bag:'<rect x="4" y="8" width="16" height="12" rx="2"/><path d="M9 8V5h6v3M4 13h16"/>',me:'<circle cx="12" cy="8" r="4"/><path d="M4 20c1.5-4 4.5-6 8-6s6.5 2 8 6"/>',
  big:'<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',slow:'<path d="M4 16h14a3 3 0 0 0 3-3v-1h-3"/><path d="M5 16a6 6 0 0 1 12 0M8 16v3M15 16v3"/>',ear:'<path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="14" width="4" height="6" rx="1.5"/><rect x="17" y="14" width="4" height="6" rx="1.5"/>',
  talk:'<path d="M4 5h12v8H9l-5 4zM18 9h2v11l-4-3h-6v-1"/>',num:'<path d="M9 4 7 20M17 4l-2 16M4 9h16M3 15h16"/>',bulb:'<path d="M9 18h6M10 21h4M8 14a6 6 0 1 1 8 0c-.7.7-1 1.3-1 2H9c0-.7-.3-1.3-1-2z"/>',set:'<path d="M4 8h8.4M17.6 8H20M4 16h2.4M11.6 16H20"/><circle cx="15" cy="8" r="2.6"/><circle cx="9" cy="16" r="2.6"/>',aa:'<path d="M3 18 8 6l5 12M5 14h6M15 18l3-7 3 7M16 16h4"/>',next:'<path d="M6 5v14l9-7zM18 5v14"/>',help:'<circle cx="12" cy="12" r="9"/><path d="M9.3 9.4a2.8 2.8 0 1 1 4 2.6c-.9.4-1.3 1-1.3 1.9"/><path d="M12 17.2v.1"/>'
};
const ic=(n,s,f)=>I(IC[n],s,f);
const gear=`<button class="round plain gear" data-a="settings" aria-label="Settings">${ic("set",24)}</button>`;

/* ───── phrases: same files and same ids as today's app, so progress carries over ───── */
const DICT={};MTX.words.split("|").forEach(w=>{const i=w.indexOf(" ");DICT[w.slice(0,i)]=w.slice(i+1)});
// Business words explain a tapped word on both sides, but only decide where words split in business sentences, so everyday ones stay as they were.
const BIZW=new Set(),BIZ=new Set(MTX.biz.day.map(d=>d[0]));MTX.biz.words.split("|").forEach(w=>{const i=w.indexOf(" "),z=w.slice(0,i);if(!DICT[z])BIZW.add(z);DICT[z]=w.slice(i+1)});
function parse(id,text){
  const G=[];let g=null;
  text.split("\n").forEach(raw=>{const l=raw.trim();if(!l||l.startsWith("//"))return;
    if(l[0]==="#"){const[t,z]=l.slice(1).split("|").map(s=>s.trim());g={title:t,zh:z||"",items:[]};G.push(g);return}
    const p=l.split("|").map(s=>s.trim());let lvl="M";if(/^[EMH]$/.test(p[0]))lvl=p.shift();const[en,zr,note]=p;if(!en||!zr)return;
    let zh="",ov={};for(let i=0;i<zr.length;i++){if(zr[i]==="["){const j=zr.indexOf("]",i);ov[zh.length-1]=zr.slice(i+1,j);i=j;continue}zh+=zr[i]}
    if(!g){g={title:"Phrases",zh:"",items:[]};G.push(g)}
    (note||"").split(/ · |\. (?=[一-鿿])/).forEach(s=>{const r=s.match(/^([一-鿿]{1,8})(?: [^\s=]+)?\s*=\s*(.+)$/);if(r&&!DICT[r[1]]){DICT[r[1]]=r[2].replace(/\.$/,"");if(BIZ.has(id))BIZW.add(r[1])}});
    g.items.push({id:id+"-"+hash(zh),mod:id,en,zh,ov,lvl,note:note||"",group:g.title})});
  // In the business lessons every key word is also a word you can tap for its meaning.
  G.filter(x=>x.title==="Key words").forEach(x=>x.items.forEach(p=>{if(!DICT[p.zh]){DICT[p.zh]=p.en;BIZW.add(p.zh)}}));
  return G}
const M=MT.modules.map(d=>{const groups=parse(d.id,d.phrases);return{...d,groups,items:groups.flatMap(g=>g.items),
  keys:(d.keys||"").split("\n").map(s=>s.trim()).filter(Boolean).map(l=>{const i=l.indexOf("|");return[l.slice(0,i).trim(),l.slice(i+1).trim()]})}});
const BY=Object.fromEntries(M.map(m=>[m.id,m]));
const mine=()=>store.get("mine",[]).map(([en,zr,note])=>{let zh="",ov={};for(let i=0;i<zr.length;i++){if(zr[i]==="["&&zr.indexOf("]",i)>0){const j=zr.indexOf("]",i);ov[zh.length-1]=zr.slice(i+1,j);i=j;continue}zh+=zr[i]}return{id:"mine-"+hash(zh),mod:"mine",en,zh,ov,lvl:"M",note:note||"",group:"Your own"}});
const ALL=()=>M.flatMap(m=>m.items).concat(mine());

/* ───── conversations: 字[pīn] fixes a reading, as in the phrase files ───── */
const OV={},TK=Object.fromEntries(MTX.talks.map(t=>[t.id,t])),done=new Set(store.get("done",[]));
MTX.talks.forEach(t=>t.lines.forEach(l=>[l.t,...l.a].forEach(c=>{const ov={};let z="";for(let i=0;i<c[0].length;i++){if(c[0][i]==="["){const j=c[0].indexOf("]",i);ov[z.length-1]=c[0].slice(i+1,j);i=j;continue}z+=c[0][i]}c[0]=z;if(Object.keys(ov).length)OV[z]=ov})));

/* ───── words: characters stay evenly spaced, pinyin sits under the whole word ───── */
const TONE={1:"āēīōūǖ",2:"áéíóúǘ",3:"ǎěǐǒǔǚ",4:"àèìòùǜ"};
const toneOf=py=>{for(const t in TONE)if([...py].some(c=>TONE[t].includes(c)))return+t;return 5};
const seg=window.Intl&&Intl.Segmenter?new Intl.Segmenter("zh",{granularity:"word"}):null,isHan=c=>/[一-鿿]/.test(c);
// Everyday words whose second part is said lightly, with no tone mark.
const NEU=Object.fromEntries("谢谢 xiè xie|舒服 shū fu|麻烦 má fan|时候 shí hou|地方 dì fang|消息 xiāo xi|朋友 péng you|告诉 gào su|商量 shāng liang|先生 xiān sheng|认识 rèn shi|关系 guān xi|客气 kè qi|味道 wèi dao|衣服 yī fu|早上 zǎo shang|晚上 wǎn shang|肚子 dù zi|毯子 tǎn zi|东西 dōng xi|清楚 qīng chu|生意 shēng yi|漂亮 piào liang|打算 dǎ suan|收拾 shōu shi|知道 zhī dao|窗户 chuāng hu|钥匙 yào shi|名字 míng zi|明白 míng bai|喜欢 xǐ huan|困难 kùn nan|没收到 méi shōu dào|还没 hái méi".split("|").map(s=>[s.slice(0,s.indexOf(" ")),s.slice(s.indexOf(" ")+1)]));
const inDict=(zh,i,n,biz)=>{const z=zh.substr(i,n);return i+n<=zh.length&&DICT[z]&&(biz||!BIZW.has(z))};
function words(zh,ov={},biz){
  let py=[];try{py=pinyinPro.pinyin(zh,{type:"array"})}catch(e){}
  for(const k in NEU)for(let i=zh.indexOf(k);i>=0;i=zh.indexOf(k,i+1))NEU[k].split(" ").forEach((p,j)=>py[i+j]=p);
  // 得 after a verb or adjective is the light de. As "must" it is written 得[děi] in the lesson files.
  for(let i=1;i<zh.length;i++)if(zh[i]==="得"&&zh[i+1]!=="到"&&!"不值获取".includes(zh[i-1]))py[i]="de";
  for(let i=1;i<zh.length;i++)if(zh[i]==="儿"&&/[这那哪点]/.test(zh[i-1]))py[i]="r";   // 哪儿 is nǎr, one sound
  const out=[];let lead="";
  const push=(a,b)=>{const t=zh.slice(a,b),han=isHan(t[0]);out.push({t,han,head:lead,tail:"",syl:han?[...t].map((c,i)=>{const p=ov[a+i]||py[a+i]||"";return{p,t:toneOf(p)}}):[]});lead=""};
  const cut={};if(seg)for(const s of seg.segment(zh))cut[s.index]=s.index+s.segment.length;
  const lat=/[A-Za-z0-9.:%]/;
  for(let i=0;i<zh.length;){
    if(lat.test(zh[i])){let j=i+1;while(j<zh.length&&lat.test(zh[j]))j++;push(i,j);i=j;continue}
    if(!isHan(zh[i])){const p=out[out.length-1];if(/[“‘（《]/.test(zh[i])||!p)lead+=zh[i];else if(zh[i].trim())p.tail+=zh[i];i++;continue}
    let j=0;for(let n=6;n>1&&!j;n--)if(inDict(zh,i,n,biz))j=i+n;
    const nm=zh.slice(i).match(/^[零一二两三四五六七八九十百千万亿]{2,}/);if(!j&&nm){let s=nm[0];if(s.length>6)s=s.match(/^.+?[亿万]|^.+/)[0];j=i+s.length}
    if(!j&&/[我你您他她这那]/.test(zh[i])&&inDict(zh,i+1,1,biz))j=i+1;
    if(!j){j=cut[i]||i+1;for(let k=i+1;k<j;k++){let hit=false;for(let n=6;n>1;n--)if(k+n>j&&inDict(zh,k,n,biz))hit=true;if(hit){j=k;break}}}
    push(i,j);i=j}
  return out}
const wcache={},W=p=>{const b=BIZ.has(p.mod),k=(b?"b":"")+p.zh;return wcache[k]||(wcache[k]=words(p.zh,p.ov,b))};
const pyHTML=w=>w.syl.map((s,i)=>`<s class="t${s.t}">${i&&/^[aāáǎàeēéěèoōóǒò]/.test(s.p)?"'":""}${s.p}</s>`).join("");
const zHTML=(p,tap)=>`<span class="z" lang="zh-CN">${W(p).map((w,i)=>`<span class="wd"${tap&&w.han?` data-w="${i}" role="button" tabindex="0"`:""}><b>${esc(w.head+w.t+w.tail)}</b><i>${pyHTML(w)||"&nbsp;"}</i></span>`).join("")}</span>`;
const pyText=p=>W(p).map(w=>w.syl.map(s=>s.p).join("")).join("");

/* ───── progress ───── */
const IOS=/iP(hone|ad|od)/.test(navigator.userAgent)||(/Mac/.test(navigator.platform)&&navigator.maxTouchPoints>1);
const S=Object.assign({pinyin:true,tones:true,fs:1,theme:"auto",slow:false,autoplay:true,engine:IOS?"online":"device",goal:10,motion:true,tips:true},store.get("settings",{}));
// First visit after the new look: bring over progress, saved phrases, your own phrases and settings from the old look, once.
if(!store.get("seeded",0)){
  const old=(k,d)=>{try{const v=JSON.parse(localStorage.getItem("mt_"+k+"_v1"));return v==null?d:v}catch(e){return d}};
  const k=old("known",[]),g=old("game",{}),s=old("settings",{}),r=old("srs",{});
  k.forEach((id,i)=>{if(!r[id])r[id]=[1,dayNo()+1+i%14]});
  store.set("known",k);store.set("favs",old("fav",[]));store.set("cards",old("favkeys",[]));store.set("srs",r);store.set("days",g.days||{});store.set("reviews",g.reviews||0);store.set("last",old("last","changi"));
  store.set("mine",String(old("mine","")).split("\n").map(l=>l.trim()).filter(l=>l&&!/^(#|\/\/)/.test(l)).map(l=>{const p=l.split("|").map(x=>x.trim());if(/^[EMH]$/i.test(p[0]))p.shift();return p.slice(0,3)}).filter(p=>p[0]&&p[1]));
  for(const x of["pinyin","tones","fs","theme","slow","autoplay","engine"])if(x in s)S[x]=s[x];if(g.goal)S.goal=g.goal;
  store.set("settings",S);store.set("seeded",1)}
const known=new Set(store.get("known",[])),favs=new Set(store.get("favs",[])),SRS=store.get("srs",{}),days=store.get("days",{}),slips=store.get("slips",{}),GAP=[1,3,7,14,30,60];
let reviews=store.get("reviews",0);const counted=new Set();
const save=()=>{store.set("known",[...known]);store.set("favs",[...favs]);store.set("srs",SRS);store.set("days",days);store.set("slips",slips);store.set("reviews",reviews);store.set("settings",S);store.set("cards",[...cards])};
const cards=new Set(store.get("cards",[]));   // starred "Remember these" cards
const today=()=>days[dkey()]||[0,0];
function streak(){let n=0,o=today()[1]?0:1;while((days[dkey(o)]||[])[1]){n++;o++}return n}
const inRow=()=>{const n=streak();return`${n} day${n===1?"":"s"} in a row`};
function bump(id){if(counted.has(id))return;counted.add(id);const d=days[dkey()]||[0,0];days[dkey()]=d;d[0]++;if(d[0]>=S.goal&&!d[1]){d[1]=1;toast("Today's goal reached. "+inRow()+".");lanterns(9)}}
function got(p){const b=SRS[p.id]?Math.min(SRS[p.id][0]+1,5):0;SRS[p.id]=[b,dayNo()+GAP[b]];known.add(p.id);reviews++;if(slips[p.id]&&--slips[p.id]<1)delete slips[p.id];bump(p.id);save();return GAP[b]}
function slip(p){SRS[p.id]=[0,dayNo()];slips[p.id]=(slips[p.id]||0)+1;reviews++;save()}
const due=()=>ALL().filter(p=>SRS[p.id]&&SRS[p.id][1]<=dayNo()),kn=a=>a.reduce((n,p)=>n+known.has(p.id),0);
const LV=[[0,"新手","Newcomer"],[50,"学徒","Apprentice"],[150,"旅客","Traveller"],[300,"常客","Regular"],[500,"空乘","Cabin Crew"],[800,"乘务长","Purser"],[1200,"副驾驶","First Officer"],[2000,"机长","Captain"],[3500,"总监","Director"],[6000,"总裁","President"],[9000,"董事长","Chairman"]];

/* ───── voice ───── */
let playNo=0,LT=0,keepU=null,toldVoice=0;const clip=new Audio();
const audioMode=t=>{try{if(navigator.audioSession)navigator.audioSession.type=t}catch(e){}};audioMode("playback");
const voices=()=>window.speechSynthesis?speechSynthesis.getVoices():[],CN=/zh[-_]CN/i;
const pickVoice=()=>{const v=voices();return v.find(x=>CN.test(x.lang)&&/ting|婷|xiaoxiao|晓晓|yun/i.test(x.name))||v.find(x=>CN.test(x.lang))||v.find(x=>/^cmn/i.test(x.lang))||v.find(x=>/^zh/i.test(x.lang)&&!/HK|yue/i.test(x.lang))||null};
const cutVoice=()=>{try{const on=speechSynthesis.speaking||speechSynthesis.pending;speechSynthesis.cancel();return on}catch(e){return false}};
// Uses the voice picked in Settings. If that one will not play, it tries the other one, then says so.
function speak(zh,btn,then,rate){
  const no=++playNo,cut=cutVoice();clip.pause();$$(".playing").forEach(b=>b.classList.remove("playing"));if(btn)btn.classList.add("playing");
  let over=false;const tried={},live=()=>!over&&no===playNo,done=()=>{if(over)return;over=true;if(btn)btn.classList.remove("playing");if(no===playNo&&then)then()};
  const tell=m=>{if(!toldVoice){toldVoice=1;toast(m)}};
  const online=()=>{tried.o=1;let bad=false;const fail=()=>{if(bad||!live())return;bad=true;if(!tried.d&&pickVoice()){tell("The online voice did not load, so this device's voice is playing.");device()}else{tell("No sound. Check your internet, or change the voice in Settings.");done()}};
    clip.src="https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=zh-CN&q="+encodeURIComponent(zh);clip.defaultPlaybackRate=clip.playbackRate=rate?.6:S.slow?.7:1;clip.onended=done;clip.onerror=fail;clip.play().catch(e=>{if(e.name!=="AbortError")fail()})};
  const device=()=>{tried.d=1;const swap=()=>{if(!live()||on)return;on=true;u.onend=u.onerror=null;cutVoice();if(tried.o||navigator.onLine===false){tell("This device's voice did not start.");done()}else online()};
    const u=keepU=new SpeechSynthesisUtterance(zh);let on=false;u.lang="zh-CN";u.voice=pickVoice();u.rate=rate||(S.slow?.6:.9);
    u.onstart=()=>on=true;u.onend=done;u.onerror=()=>on?done():swap();
    const go=()=>{if(!live())return;try{speechSynthesis.resume()}catch(e){}speechSynthesis.speak(u);setTimeout(swap,1800)};cut?setTimeout(go,90):go()};
  if(window.speechSynthesis&&(S.engine==="device"||navigator.onLine===false))device();else online()}
const auto=(...a)=>{if(S.autoplay)speak(...a)};   // sound that plays by itself, unless switched off in Settings
const hush=()=>{playNo++;try{speechSynthesis.cancel()}catch(e){}clip.pause();clearTimeout(LT)};
/* ───── motion. One switch in Settings decides, whatever the phone's or computer's own reduce-motion setting says. ───── */
const OUT="cubic-bezier(.2,.8,.2,1)";
const anim=(e,k,o)=>{if(S.motion&&e&&e.animate)return e.animate(k,{duration:280,easing:OUT,fill:"backwards",...o})};
const slide=(e,x,y,o)=>anim(e,[{transform:`translate(${x},${y})`,opacity:0},{transform:"none",opacity:1}],o);
const shake=e=>anim(e,[0,-9,8,-6,4,0].map(x=>({transform:`translateX(${x}px)`})),{duration:360,easing:"ease-out"});
const pop=(e,o)=>anim(e,[{transform:"scale(1)"},{transform:"scale(1.05)"},{transform:"scale(1)"}],{duration:320,easing:"ease-out",...o});
const enter=(x=34)=>$$(".run main>*").forEach((e,i)=>slide(e,x+"px","0",{delay:Math.min(i,5)*35}));
// The scenery keeps one clock, so redrawing a page never makes a train or a plane jump back.
const sync=()=>{if(S.motion&&document.getAnimations)document.getAnimations().forEach(a=>{if(/^mv-/.test(a.animationName||""))a.startTime=0})};
// Pictures out of sight stand still, to save battery.
const eye=window.IntersectionObserver&&new IntersectionObserver(es=>{es.forEach(e=>e.target.classList.toggle("still",!e.isIntersecting));sync()});
const watch=()=>{if(eye){eye.disconnect();$$(".stop,.mh").forEach(e=>eye.observe(e))}sync()};
// A closed panel slides away as a picture of itself. The real one is already gone.
function away(box){const s=$(".shade",box);if(!s||!S.motion)return;const c=s.cloneNode(true),p=$(".sheet",c),y=$(".sheet",s).scrollTop;[c,...$$("*",c)].forEach(e=>{e.removeAttribute("id");e.removeAttribute("data-a");e.removeAttribute("role")});c.classList.remove("fresh");c.classList.add("leaving");c.setAttribute("aria-hidden","true");c.inert=true;document.body.appendChild(c);p.scrollTop=y;
  const o={duration:200,easing:"ease-in",fill:"forwards"};anim(c,[{backgroundColor:"#120a1a99"},{backgroundColor:"#120a1a00"}],o);anim(p,innerWidth<900?[{transform:"none"},{transform:"translateY(100%)"}]:[{transform:"none",opacity:1},{transform:"translateY(16px)",opacity:0}],o);setTimeout(()=>c.remove(),210)}
// Sky lanterns for reaching the day's goal, or a round with no mistakes.
function lanterns(n){if(!S.motion||$(".skyl"))return;const d=document.createElement("div");d.className="skyl";d.setAttribute("aria-hidden","true");d.innerHTML=Array.from({length:n},()=>`<svg viewBox="0 0 60 80"><path d="M9,14 Q30,-6 51,14 L45,66 Q30,72 15,66Z" fill="#e2571e"/><path d="M19,13 Q30,1 41,13 L37,67 Q30,70 23,67Z" fill="#ff9d3f"/><ellipse cx="30" cy="62" rx="13" ry="9" fill="#ffe7a3"/><path d="M15,66 Q30,72 45,66" fill="none" stroke="#8c2f0c" stroke-width="2.5"/></svg>`).join("");document.body.appendChild(d);
  $$("svg",d).forEach((e,i)=>{const w=34+(i*17)%30,x=(i+.5)/n*100+(i%3-1)*3;e.style.cssText=`width:${w}px;left:calc(${x}% - ${w/2}px)`;const s=i%2?1:-1;anim(e,[{transform:"translate(0,0) rotate(0)",opacity:0},{opacity:1,offset:.12},{transform:`translate(${s*18}px,-55vh) rotate(${s*5}deg)`,opacity:1,offset:.55},{transform:`translate(${-s*10}px,-118vh) rotate(${-s*4}deg)`,opacity:1}],{duration:3600+(i*617)%1500,delay:(i*263)%900,easing:"cubic-bezier(.35,.1,.55,.9)",fill:"both"})});setTimeout(()=>d.remove(),6100)}
let tt;function toast(m){const t=$("#toast");t.textContent=m;t.classList.add("on");clearTimeout(tt);tt=setTimeout(()=>t.classList.remove("on"),3000)}

/* ───── two sides, one app. Everyday is one visit from dawn to night, Business one year from spring to winter. Each hill is the next stop's sky.
   Progress, goal, reviews, saved phrases and settings are shared. Which side shows is kept in "side". ───── */
const SD={day:{name:"Everyday",head:"One visit",list:MTX.day,end:"#1f1238",first:"everyday",groups:MTX.talkGroups},biz:{name:"Business",head:"20 lessons",list:MTX.biz.day,end:"#0d3444",first:"meet",groups:MTX.biz.talkGroups}};
const DB={};for(const k in SD)SD[k].stops=SD[k].list.map(([id,sky,w],i,l)=>DB[id]={id,sky,w,side:k,n:i+1,s:Math.floor(i/5),next:(l[i+1]||[0,SD[k].end])[1]});
let SIDE=store.get("side","day");if(!SD[SIDE])SIDE="day";
const inSide=mod=>DB[mod].side===SIDE,sideTalks=()=>MTX.talks.filter(t=>inSide(t.mod));
function setSide(k){if(!SD[k]||k===SIDE)return;SIDE=k;P.tg=0;store.set("side",k);document.documentElement.dataset.side=k}
/* ───── the path. Each lesson is a few steps: reminders, its topics, its conversation. One step at a time is marked "Next".
   Nothing extra is saved for a topic: it counts as done once three in four of its phrases are known. ───── */
const read=new Set(store.get("read",[]));   // lessons whose reminders have been opened
const path=store.get("path",null)||{day:{at:known.size&&DB[store.get("last","")]?store.get("last",""):SD.day.first},biz:{at:SD.biz.first}};
const savePath=()=>{store.set("path",path);store.set("read",[...read])};
const topicDone=g=>kn(g.items)>=Math.ceil(g.items.length*.75);
const steps=id=>{const m=BY[id];return[...(m.keys.length?[{id,k:"keys",t:"Remember these first",h:"#/keys/"+id,min:1,done:read.has(id)||kn(m.items)>0}]:[]),...m.groups.map((g,i)=>({id,k:"t",i,t:g.title,h:`#/t/${id}/${i}`,min:4,done:topicDone(g)})),...MTX.talks.filter(t=>t.mod===id).map(t=>({id,k:"talk",t:t.title,h:"#/talk/"+t.id,min:2,done:done.has(t.id)}))]};
const lessonDone=id=>steps(id).every(s=>s.done);
// The order of lessons: the route picked on the start page first, then the rest of that side.
const order=k=>{const r=MTX.routes.find(r=>r.id===path[k].r),l=SD[k].stops.map(d=>d.id);return r?[...new Set([...r.order,...l])]:l};
function nextFrom(id){const o=order(DB[id].side),i=o.indexOf(id);for(let j=0;j<o.length;j++){const s=steps(o[(i+j)%o.length]).find(s=>!s.done);if(s)return s}return null}
const guide=(k=SIDE)=>nextFrom(path[k].at);
const nameOf=id=>MTX.short[id]||BY[id].title;
// Reviews that are due come first, once a day. Then the next step.
const reviewFirst=()=>store.get("rday","")!==dkey()?Math.min(due().length,Math.max(5,S.goal)):0;
// The bar under a page: turn the page on the left, move along on the right.
const gbar=(label,href,act)=>`<div class="gbar"><div class="pnav"></div>${act?`<button class="btn main" data-a="${act}" data-k="${href}"><span>${label}</span></button>`:`<a class="btn main" href="${href}"><span>${label}</span></a>`}</div>`;
const nextName=(s,from)=>"Next: "+esc(s.id===from||!from?s.t:nameOf(s.id));   // a new lesson goes by its own name
const nextBar=(s,from)=>s?gbar(nextName(s,from),s.h):gbar("All finished","#/");
const swt=(c="")=>`<div class="swt ${c}" role="group" aria-label="Which lessons to show">${Object.keys(SD).map(k=>`<button data-a="side" data-v="${k}" aria-pressed="${k===SIDE}">${SD[k].name}</button>`).join("")}</div>`;
const VB={cabin:"400 -10 360 310",changi:"380 20 420 270",airport:"360 10 440 290",transport:"400 70 400 230",banquet:"440 -10 340 300",everyday:"440 10 340 290",leaders:"430 60 370 240",party:"440 -10 340 300",inout:"420 70 360 210",company:"400 70 380 210",goodbye:"400 70 400 230",opening:"430 40 360 230"};
// Where the sun is: only where the picture leaves it room.
const ORB={airport:[37,52],changi:[17,7],transport:[36,18],hotel:[32,12],leaders:[26,9],meetings:[36,9],chinaaviation:[8,10],industry:[7,18],negotiation:[8,26],office:[37,42],everyday:[7,12],habits:[30,16],tasks:[42,14],venue:[43,20],goodbye:[10,14]};
const SEASON=[["春","Spring"],["夏","Summer"],["秋","Autumn"],["冬","Winter"]];
// Petals in spring, leaves in autumn, snow in winter. Summer is clear.
const DRIFT=["M0,-4C4,-4 5,2 0,5C-5,2 -4,-4 0,-4Z","","M-6,0Q0,-6 6,0Q0,6 -6,0Z","M0,-3A3,3 0 1 0 .1,-3Z"],DC=["#e0708f","","#fff3","#fff"];
const drift=d=>{if(!DRIFT[d.s])return"";const c=d.s===2?(d.w?"#f0b45c":"#a83f2f"):DC[d.s];return`<svg class="drift s${d.s}" viewBox="0 0 200 100" preserveAspectRatio="xMaxYMid slice" aria-hidden="true">${[0,1,2,3,4,5,6].map(i=>`<g transform="translate(${88+(i*41+d.n*17)%108},${10+(i*29+d.n*13)%72})"><path class="mv-drift" style="--i:${i}" d="${DRIFT[d.s]}" fill="${c}"/></g>`).join("")}</svg>`};
function ridge(seed,h){let a=0;for(const c of seed)a=(a*31+c.charCodeAt(0))>>>0;const r=()=>{a=(a+0x6D2B79F5)|0;let t=Math.imul(a^(a>>>15),1|a);t=(t+Math.imul(t^(t>>>7),61|t))^t;return((t^(t>>>14))>>>0)/4294967296};
  const P=Array.from({length:5},(_,i)=>({x:40+i*88+r()*50,h:h*(.4+.6*r()),s:26+r()*46}));let d=`M0,${h}`;
  for(let x=0;x<=400;x+=5){let y=0;for(const p of P)y=Math.max(y,p.h*Math.exp(-Math.pow(Math.abs(x-p.x)/p.s,1.25)));d+=`L${x},${(h-3-y*.88-r()*1.1).toFixed(1)}`}return d+`L400,${h}Z`}
function scenery(d,h,fill){
  let art=MTArt.scene(MTArt.pick(BY[d.id]));if(d.id!=="cabin")art=art.replace(/<circle[^>]*class="seal"[^>]*>/,"");
  art=art.replace(/viewBox="[^"]+"/,`viewBox="${VB[d.id]||"420 30 380 270"}"`).replace("xMidYMid slice","xMaxYMax slice");
  const o=ORB[d.id];return`${o?`<span class="orb" style="right:${o[0]}%;top:${o[1]}%"></span>`:""}<span class="obj art">${art}</span>${d.side==="biz"?drift(d):""}<svg class="ridge" viewBox="0 0 400 ${h}" preserveAspectRatio="none" aria-hidden="true"><path d="${ridge(d.id,h)}" fill="${fill||d.next}"/></svg>`}
const skyVars=d=>`--sky:${d.sky};--si:${d.w?"#ffffffd9":"#1d1526c9"};--sun:${d.w?"#ffd27a":"#c8372d"}`;
const visit=()=>{const at=(guide()||{}).id;return SD[SIDE].stops.map(d=>{const m=BY[d.id],k=kn(m.items),fin=k&&lessonDone(d.id);return`<a class="stop ${d.w?"w":""} ${d.id===at?"here":""}" href="#/m/${d.id}" style="${skyVars(d)}">${scenery(d,32)}<div class="tx"><div class="zt" lang="zh-CN">${m.zh}${d.side==="biz"&&d.n%5===1?`<span class="sn">${SEASON[d.s][0]} ${SEASON[d.s][1]}</span>`:""}${fin?`<span class="kn fin" role="img" aria-label="Finished">${ic("ok",16)}</span>`:k?`<span class="kn">${k}/${m.items.length}</span>`:""}</div><div class="en">${d.side==="biz"?d.n+". ":""}${esc(MTX.short[m.id]||m.title)}</div></div></a>`}).join("")}
// Everyday practice puts reviews first. Business keeps three in ten for new phrases, or a long review pile would never let it start.
function plan(){const n=Math.max(5,S.goal-today()[0]),last=BY[(guide()||path[SIDE]).id||path[SIDE].at],src=[last,...SD[SIDE].stops.map(d=>BY[d.id])].find(m=>kn(m.items)<m.items.length)||last,left=src.items.some(p=>!known.has(p.id)),d=shuffle(due()).slice(0,n-(SIDE==="biz"&&left?Math.ceil(n*.3):0));
  const fresh=src.items.filter(p=>!known.has(p.id)&&!d.includes(p)).slice(0,n-d.length);return{d,fresh,src}}
function todayHTML(){const t=today(),left=Math.max(0,S.goal-t[0]),rv=reviewFirst(),nx=guide(),wd=(new Date().getDay()+6)%7,st=streak(),what=nx?esc(nx.k==="keys"?nameOf(nx.id):nx.t):"";
  return`<section class="today"><div class="top"><b class="notphone">Mandarin Talk</b>${swt("phoneonly")}<a class="round plain" href="#/search" aria-label="Search">${ic("find")}</a>${gear}</div>
  <div class="in"><h1>${left?`${left} more today`:"Done for today"}</h1><p>${rv?`First, ${rv} phrase${rv>1?"s":""} to review${nx?`, then ${what}`:""}.`:nx?`Next: ${what}.`:"You have finished every lesson here."}${st?` ${inRow()}.`:""}</p>
  <div class="week" aria-label="This week">${["M","T","W","T","F","S","S"].map((l,i)=>{const r=days[dkey(wd-i)]||[0,0];return`<i class="${i>wd?"":r[1]?"ok":i===wd?"now":""}" style="--p:${Math.min(100,r[0]/S.goal*100)}%">${l}</i>`}).join("")}</div>
  <div class="two"><a class="btn main" href="${rv?"#/practise/due":nx?nx.h:"#/practise"}">${ic("play",18,1)} ${rv?"Review":known.size?"Continue":"Start"}, ${rv?Math.max(1,Math.round(rv*.4)):nx?nx.min:4} min</a><a class="btn" href="#/prep">Get ready</a></div></div></section>`}

/* ───── pages ───── */
const main=$("#main"),over=$("#over");
const top=(t,href,right="")=>`<div class="bartop"><a class="round plain" href="${href}" aria-label="Back">${ic("back",24)}</a><h2>${t}</h2>${right}${gear}</div>`;
const pinyinBtn=()=>`<button class="pill" data-a="py" aria-pressed="${S.pinyin}">Pinyin</button>`;
const phrase=(p,href)=>`<div class="ph" data-id="${p.id}" data-href="${href||""}"><div class="g">${zHTML(p)}<div class="e">${esc(p.en)}</div></div><div class="side"><button class="round" data-a="say" aria-label="Listen">${ic("say")}</button><button class="round ${known.has(p.id)?"on":""}" data-a="know" aria-pressed="${known.has(p.id)}" aria-label="I know this">${ic("ok")}</button></div></div>`;
const pie=(k,n)=>`<span class="pie ${k===n?"full":""}" style="--p:${k/n*100}%">${k===n?ic("ok",18):""}</span>`;
const item=(href,icon,title,sub,extra="")=>`<a href="${href}">${icon}<span class="g"><b>${title}</b><span class="small">${sub}</span></span>${extra}${ic("go",20)}</a>`;
const chip=n=>`<span class="chipico">${ic(n)}</span>`,stepn=n=>`<span class="stepn">${n}</span>`;
const talkRow=id=>{const t=TK[id];return item(`#/talk/${id}`,done.has(id)?`<span class="pie full" style="--p:100%">${ic("ok",18)}</span>`:chip("talk"),esc(t.title),esc(t.role))};
// On a computer the visit is always on the left, so the home page has room for these.
const deskHome=()=>`<div class="deskonly"><div class="sec"><h2>Try a conversation</h2></div><div class="rows">${sideTalks().filter(t=>!done.has(t.id)).concat(sideTalks()).slice(0,4).map(t=>talkRow(t.id)).join("")}${item("#/talks",chip("talk"),"All conversations",`${sideTalks().length} to choose from`)}</div></div>`;
const plain=s=>s.replace(/([一-鿿])\[[^\]]*\]/g,"$1");
const cardRow=(mod,[t,b],savedOnly)=>{const id=mod+"~"+hash(plain(t)+"|"+plain(b)),on=cards.has(id);if(savedOnly&&!on)return"";const z=(plain(t+" "+b).match(/[一-鿿]+/)||[""])[0];
  return`<div class="cd"><button class="g" data-a="sayraw" data-z="${z}"><b style="font-size:calc(19px*var(--fs))">${esc(plain(t))}</b><span>${esc(plain(b))}</span></button><button class="round" data-a="sayraw" data-z="${z}" aria-label="Listen">${ic("say")}</button><button class="round plain st" data-a="card" data-k="${id}" aria-pressed="${on}" aria-label="Save card">${ic("star",22,on)}</button></div>`};
const P={
  home(){return`<div class="page">${todayHTML()}<div class="seclabel v"><h2>${SD[SIDE].head}</h2><div class="pnav"></div></div><div class="visit pg" data-even="1">${visit()}</div>${deskHome()}</div>`},
  m(id){const m=BY[id],d=DB[id];if(!m)return P.home();const tk=MTX.talks.filter(t=>t.mod===id),st=steps(id),nx=guide(d.side),here=nx&&nx.id===id?nx.h:"",fin=lessonDone(id),tick=`<span class="pie full" style="--p:100%">${ic("ok",18)}</span>`;
    return`<div class="page"><div class="mh ${d.w?"w":""}" style="${skyVars(d)}">${scenery(d,30,"var(--bg)")}<div class="mhtop"><a class="back" href="#/">${ic("back")} Home</a>${gear}</div><div class="zt" lang="zh-CN">${m.zh}</div><h1>${esc(m.title)}</h1><div>${d.side==="biz"?`Lesson ${d.n}, ${SEASON[d.s][1].toLowerCase()}. `:""}${st.filter(s=>s.done).length} of ${st.length} steps done</div></div>
    <div class="trio"><a class="btn" href="#/practise/${id}">${ic("play",17,1)} Practise</a><a class="btn" href="#/listen/${id}">${ic("ear",20)} Listen</a><a class="btn" href="#/speak/${id}">${ic("mic",20)} Speak</a></div>
    <div class="rows pg">${m.keys.length?item(`#/keys/${id}`,st[0].done?tick:chip("bulb"),"Remember these first",`${m.keys.length} ideas that make the rest easier`):""}
    ${m.groups.map((g,i)=>`<a href="#/t/${id}/${i}">${topicDone(g)?tick:pie(kn(g.items),g.items.length)}<span class="g"><b>${esc(g.title)}</b><span class="zz" lang="zh-CN">${g.zh}</span></span><span class="small">${kn(g.items)}/${g.items.length}</span>${ic("go",20)}</a>`).join("")}
    ${tk.length?`<div class="sec"><h2>Conversations</h2></div>${tk.map(t=>talkRow(t.id)).join("")}`:""}</div>${fin?nextBar(nextFrom(id),id):here?"":gbar("Follow the path from here",id,"from")}</div>`.replace(here?`href="${here}"`:"\0",`class="here" href="${here}"`)},
  t(id,i){const m=BY[id],g=m.groups[+i],f=P.f||"all",it=g.items.filter(p=>f==="all"||!known.has(p.id));
    return`<div class="page">${top(esc(g.title),"#/m/"+id,`<a class="round plain" href="#/practise/${id}/${i}" aria-label="Practise this topic">${ic("play",20,1)}</a>`)}
    <div class="filters"><button class="pill" data-a="f" data-f="all" aria-pressed="${f==="all"}">All ${g.items.length}</button><button class="pill" data-a="f" data-f="new" aria-pressed="${f==="new"}">Learning ${g.items.length-kn(g.items)}</button>${pinyinBtn()}</div>
    <div class="pg">${it.map(p=>phrase(p,`#/t/${id}/${i}/${g.items.indexOf(p)}`)).join("")||`<p class="more">You know every phrase in this topic. Practise will bring them back before you forget.</p>`}
</div>${topicDone(g)?nextBar(nextFrom(id),id):gbar(kn(g.items)?`Practise ${Math.min(10,g.items.length-kn(g.items))} more`:`Practise ${g.items.length>10?"the first 10":"these "+g.items.length}`,`#/practise/${id}/${i}`)}</div>`},
  keys(id){read.add(id);savePath();return`<div class="page">${top("Remember these first","#/m/"+id)}<div class="rows pg">${BY[id].keys.map(k=>cardRow(id,k)).join("")}</div>${nextBar(nextFrom(id),id)}</div>`},
  start(){return`<div class="page"><div class="sec"><div class="hd"><h1>Where will you use Chinese first?</h1>${gear}</div><p class="small" style="margin-top:6px">Pick one and follow the steps marked Next. You can change this any time.</p></div>
    <div class="rows">${MTX.routes.map(r=>`<button class="r ${path[r.side].r===r.id&&SIDE===r.side?"on":""}" data-a="route" data-k="${r.id}"><span class="chipico" style="background:${DB[r.order[0]].sky}"></span><span class="g"><b style="font-size:calc(18px*var(--fs))">${r.title}</b><span class="small">${r.sub}</span></span>${ic("go",20)}</button>`).join("")}</div>
    <div class="sec"><h2>How a lesson goes</h2><ol class="how">${["Read a few reminders.","Learn a topic, about ten phrases at a time.","Use them in a conversation.","Next day, a short review brings them back."].map((x,i)=>`<li>${stepn(i+1)}<span>${x}</span></li>`).join("")}</ol></div><div class="more"><a class="btn wide" href="#/">Just let me look around</a></div></div>`},
  prep(){return`<div class="page"><div class="sec"><div class="hd"><h1>What's coming up?</h1>${gear}</div><p class="small notphone" style="margin-top:6px">Pick one and get only the lines you need for it.</p>${swt("phoneonly")}</div>
    <div class="rows pg">${MTX.packs.filter(k=>inSide(k.mod)).map(k=>`<a href="#/pack/${k.id}"><span class="chipico" style="background:${DB[k.mod].sky}"></span><span class="g"><b style="font-size:calc(18px*var(--fs))">${k.title}</b><span class="zz" lang="zh-CN">${k.zh}</span></span>${ic("go",20)}</a>`).join("")}
    <div class="sec"><h2>Any time</h2></div>${item("#/numbers",chip("num"),"Big numbers","Type a figure, hear it in Chinese")}${item("#/talks",chip("talk"),"Conversations",`${sideTalks().length} to try, about two minutes each`)}</div></div>`},
  talks(){const G=SD[SIDE].groups,all=sideTalks(),dn=all.filter(t=>done.has(t.id)).length;return`<div class="page">${top("Conversations","#/prep")}<div class="pad phoneonly">${swt()}</div><p class="more small notphone" style="padding-bottom:0">They speak, you choose the reply. ${dn?`${dn} of ${all.length} done.`:"Each takes about two minutes."}</p><div class="filters phoneonly">${G.map(([g],i)=>`<button class="pill" data-a="tg" data-n="${i}" aria-pressed="${i===(P.tg||0)}">${g}</button>`).join("")}</div>${G.map(([g,ids],i)=>`<div class="tgp ${i===(P.tg||0)?"on":""}"><div class="sec"><h2>${g}</h2></div><div class="rows pg">${ids.map(talkRow).join("")}</div></div>`).join("")}</div>`},
  pack(id){const k=MTX.packs.find(x=>x.id===id),n=P.mins||10,it=packItems(k,n),m=BY[k.mod],st=[];
    if(n===20&&m.keys.length)st.push([`#/keys/${k.mod}`,`Read ${m.keys.length} reminders`,"Starting with "+esc(plain(m.keys[0][0]))]);
    st.push([`#/listen/pack-${id}`,`Hear the ${it.length} lines`,"Hands free, with a gap to repeat"],[`#/practise/pack-${id}`,"Practise them","Listen, build and recall"]);
    if(n===20&&k.num)st.push(["#/numbers","Check your figures","Say any big number"]);
    (n===5?[]:n===10?k.talks.slice(0,1):k.talks).forEach(id=>st.push([`#/talk/${id}`,"Conversation",esc(TK[id].title)]));
    const pv=P.pv||"steps";return`<div class="page pv-${pv}">${top(k.title,"#/prep")}<div class="ask"><h2>How long do you have to prepare?</h2><p class="small">${{5:"Just the 6 lines you need most.",10:"12 lines, then one conversation.",20:"20 lines, reminders and conversations."}[n]}</p></div><div class="filters">${[5,10,20].map(x=>`<button class="pill" data-a="mins" data-n="${x}" aria-pressed="${x===n}">${x} min</button>`).join("")}</div>
    <div class="tabs phoneonly"><button data-a="pv" data-v="steps" aria-pressed="${pv==="steps"}">What to do</button><button data-a="pv" data-v="lines" aria-pressed="${pv==="lines"}">Your ${it.length} lines</button></div>
    <div class="rows steps pg">${st.map((s,i)=>item(s[0],stepn(i+1),s[1],s[2])).join("")}</div>
    <div class="lines"><div class="sec"><h2>Your ${it.length} lines</h2></div><div class="pg">${it.map((p,i)=>phrase(p,`#/pack/${id}/${i}`)).join("")}</div></div></div>`},
  saved(){const f=ALL().filter(p=>favs.has(p.id)),own=mine(),cd=M.flatMap(m=>m.keys.map(k=>cardRow(m.id,k,1))).filter(Boolean);return`<div class="page ${P.add||!(f.length+own.length+cd.length)?"adding":""}"><div class="sec"><div class="hd"><h1>Saved</h1>${gear}</div></div>${f.length+own.length+cd.length?`<div class="filters">${f.length?`<a class="pill" href="#/listen/saved">Listen</a><a class="pill" href="#/practise/saved">Practise</a>`:""}${pinyinBtn()}<button class="pill phoneonly" data-a="add" aria-pressed="${!!P.add}">Add</button></div>`:""}${f.length+cd.length?"":`<p class="more">Open any phrase and tap Save. It waits here, ready to play or show.</p>`}
    <div class="pg">${f.map((p,i)=>phrase(p,`#/saved/${i}`)).join("")}${own.map((p,i)=>phrase(p,`#/saved/m${i}`)).join("")}${cd.join("")}</div>
    <div class="sec addbox"><h2>Add your own</h2><form id="add" style="display:grid;gap:10px;margin:12px 0 18px"><input type="text" id="aEn" placeholder="In English" aria-label="In English" required><input type="text" id="aZh" placeholder="In Chinese (pinyin fills in)" aria-label="In Chinese" required><button class="btn main">Add phrase</button></form></div></div>`},
  me(){const x=known.size*10+reviews*2,i=LV.filter(l=>x>=l[0]).length-1,nx=LV[i+1],up=Array.from({length:7},(_,j)=>Object.values(SRS).filter(s=>j?s[1]===dayNo()+j:s[1]<=dayNo()).length),mx=Math.max(...up,1),all=ALL(),sl=Object.entries(slips).sort((a,b)=>b[1]-a[1]).map(([id])=>all.find(p=>p.id===id)).filter(Boolean).slice(0,4);
    const dn=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"],td=new Date().getDay();
    return`<div class="page"><div class="sec"><div class="lvl"><div style="flex:1"><div class="hd"><div class="zt" lang="zh-CN">${LV[i][1]}</div>${gear}</div><b>${LV[i][2]}, level ${i+1}</b><div class="lin"><i style="width:${nx?(x-LV[i][0])/(nx[0]-LV[i][0])*100:100}%"></i></div><span class="small">${nx?`${nx[0]-x} points to ${nx[2]}`:"Top level"}. ${known.size} phrases known, ${inRow()}.</span></div></div></div>
    <div class="sec"><h2>Coming back for review</h2><div class="bars">${up.map((n,j)=>`<div>${n||""}<i style="height:${n/mx*72}%"></i>${j?dn[(td+j)%7]:"Now"}</div>`).join("")}</div></div>
    ${sl.length?`<div class="notphone"><div class="sec"><h2>These keep slipping</h2></div>${sl.map(p=>phrase(p,`#/me/${p.id}`)).join("")}<div class="more"><a class="btn wide" href="#/practise/slips">Practise just these</a></div></div>`:""}
    <div class="sec"><h2>Daily goal</h2><div class="filters" style="padding:12px 0">${[5,10,20].map(g=>`<button class="pill" data-a="goal" data-n="${g}" aria-pressed="${S.goal===g}">${g} phrases</button>`).join("")}</div></div>
    <div class="rows">${item("#/start",chip("home"),"Your path",guide()?`${esc(nameOf(guide().id))}, ${steps(guide().id).filter(s=>s.done).length} of ${steps(guide().id).length} steps done`:"Every lesson finished")}</div>
    <div class="rows phoneonly">${sl.length?item("#/practise/slips",chip("play"),`${sl.length} phrase${sl.length>1?"s":""} keep${sl.length>1?"":"s"} slipping`,"Practise just these"):""}<button class="r" data-a="move" aria-expanded="${!!P.move}">${chip("me")}<span class="g"><b>Move to another phone</b><span class="small">Take your progress with you</span></span>${ic("go",20)}</button></div>
    <div class="sec movebox ${P.move?"on":""}"><h2>Move to another phone</h2><p class="small" style="margin:6px 0 12px">Copy your progress here, paste it on the other phone.</p><textarea id="code" rows="2" placeholder="Paste a progress code here" aria-label="Progress code"></textarea><div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:10px 0"><button class="btn main" data-a="export">Copy my progress</button><button class="btn" data-a="import">Use this code</button></div></div></div>`},
  search(){const q=P.q||"";return`<div class="page"><div class="bartop"><a class="round plain" href="#/" aria-label="Back">${ic("back",24)}</a><input type="search" id="q" value="${esc(q)}" placeholder="English, 中文, pinyin or a number" aria-label="Search" style="margin:6px 2px 6px 0">${gear}</div><div id="hits">${hits(q)}</div></div>`}
};
function packItems(k,n){const want={5:6,10:12,20:20}[n],per=Math.ceil(want/k.from.length);return k.from.flatMap(([m,g])=>BY[m].groups[g].items.slice().sort((a,b)=>"EMH".indexOf(a.lvl)-"EMH".indexOf(b.lvl)).slice(0,per)).slice(0,want)}
let idx=null;
function hits(q){q=q.trim();
  if(!q)return`<div class="sec"><h2>Often needed</h2></div><div class="filters">${(SIDE==="biz"?["discount","contract","receipt","sorry","deliver","percent","visa","cheers"]:["delayed","receipt","WeChat","allergic","seat","thank you","airline","toast"]).map(x=>`<button class="pill" data-a="try" data-q="${x}">${x}</button>`).join("")}</div>`;
  const n=q.replace(/[,\s]/g,"");if(/^\d{1,12}$/.test(n))return`<div class="more" style="display:grid;gap:16px">${numHTML(+n)}</div>`;
  if(!idx)idx=ALL().map(p=>[p,(p.en+" "+p.note).toLowerCase(),p.zh,strip(pyText(p))]);const l=q.toLowerCase(),s=strip(q).replace(/\s/g,"");
  const h=idx.filter(([,e,z,y])=>e.includes(l)||z.includes(q)||(s.length>1&&y.includes(s))).sort((a,b)=>b[0].en.toLowerCase().includes(l)-a[0].en.toLowerCase().includes(l)).map(x=>x[0]);
  return h.length?`<p class="more small">${h.length} phrase${h.length>1?"s":""}</p><div class="pg">${h.slice(0,40).map(p=>phrase(p,"#/search/"+p.id)).join("")}</div>`:`<p class="more">No phrase has “${esc(q)}”. Try one simpler word, or pinyin without tone marks, such as xingli.</p>`}

/* ───── one phrase ───── */
let cur=null,backTo="#/";
function sheet(p,back){if(!p)return;cur=p;backTo=back;over.innerHTML=`<div class="shade ${$(".sheet",over)?"":"fresh"}" data-a="shut"><div class="sheet" role="dialog" aria-label="Phrase"><div style="display:flex;align-items:center;margin-right:-10px"><span class="small" style="flex:1">${esc(p.group)}</span><button class="round plain" data-a="shut" aria-label="Close">${ic("x")}</button></div>
  ${zHTML(p,true)}<p style="font-size:calc(19px*var(--fs));font-weight:600;margin-top:12px">${esc(p.en)}</p><div class="gloss" id="gloss"><span>${p.note?esc(p.note):"Tap any word above for its meaning."}</span></div>
  <div class="four"><button data-a="psay">${ic("say",24)}Listen</button><button data-a="pslow">${ic("slow",24)}Slow</button><button data-a="psaid">${ic("mic",24)}Say it</button><button data-a="show">${ic("big",24)}Show</button></div>
  <div class="btns"><button class="btn" data-a="fav" aria-pressed="${favs.has(p.id)}">${ic("star",20,favs.has(p.id))} ${favs.has(p.id)?"Saved":"Save"}</button><button class="btn main" data-a="pknow">${known.has(p.id)?"Known, tap to undo":"I know this"}</button></div></div></div>`}
function word(i){const w=W(cur)[i];$$(".sheet .wd").forEach(e=>e.classList.toggle("on",e.dataset.w==i));speak(w.t);
  const g=DICT[w.t]||(numVal(w.t)||"")||(w.t.length>1?[...w.t].map(c=>DICT[c]?`${c} ${DICT[c]}`:"").filter(Boolean).join(", "):"");
  $("#gloss").innerHTML=`<b lang="zh-CN">${w.t}</b><span><span style="font-weight:600">${pyHTML(w)}</span><br>${esc(g||"No meaning added yet.")}</span>`}
// The phrase as large as the phone allows, turned sideways, for a driver or a waiter to read.
function show(p){const n=[...p.zh].length,side=innerWidth>innerHeight,w=(side?innerWidth:innerHeight)-110,h=(side?innerHeight:innerWidth)-120;let px=20;for(let s=20;s<=150;s++){const per=Math.floor(w/s);if(per<1||Math.ceil(n/per)*s*1.25>h)break;px=s}
  const d=document.createElement("div");d.className="show";d.id="show";d.innerHTML=`<div class="rot"${side?' style="transform:none;width:100vw;height:100vh"':""}><b lang="zh-CN" style="--big:${px}px">${esc(p.zh)}</b><p>${esc(p.en)}</p></div><button class="round x" data-a="unshow" aria-label="Close">${ic("x")}</button><button class="round p" data-a="psay" aria-label="Listen">${ic("say")}</button>`;document.body.appendChild(d);anim(d,[{opacity:0,transform:"scale(.94)"},{opacity:1,transform:"none"}],{duration:240})}

// After a round or a conversation: what was finished, and one button that moves along.
const finished=(id,was)=>!was&&lessonDone(id)?`<p class="fine">${ic("ok",20)} You finished ${esc(nameOf(id))}.</p>`:"";
const onward=(first,s,label,from)=>`<div class="onward">${first}${s?`<a class="btn main" href="${s.h}"><span>${label||nextName(s,from)}</span></a>`:""}</div>`;
/* ───── practice: hear it, build it, recall it ───── */
let R=null;
function source(a,b){if(!a){const{d,fresh}=plan();return d.concat(fresh)}if(a==="due")return shuffle(due()).slice(0,Math.max(5,S.goal));if(a==="saved")return ALL().filter(p=>favs.has(p.id));if(a==="slips")return ALL().filter(p=>slips[p.id]);if(a.startsWith("pack-"))return packItems(MTX.packs.find(k=>k.id===a.slice(5)),P.mins||10);
  const m=BY[a];if(!m)return ALL().filter(p=>p.id===a);const it=b!=null?m.groups[+b].items:m.items,nw=it.filter(p=>!known.has(p.id));return(nw.length?nw:it).slice(0,10)}
function kind(p,i){const n=W(p).length;return i%3===1&&n>=3&&n<=8?"build":i%3===0?"hear":"recall"}
const backOf=(a,b)=>!a||a==="due"?"#/":a==="saved"?"#/saved":a==="slips"?"#/me":a.startsWith("pack-")?"#/pack/"+a.slice(5):BY[a]?(b!=null?`#/t/${a}/${b}`:"#/m/"+a):"#/";
function practise(a,b){const it=source(a,b);if(!it.length){location.hash=backOf(a,b);return}R={q:it.map((p,i)=>({p,k:kind(p,i)})),i:0,n:it.length,right:0,log:[],back:backOf(a,b),a,b,was:BY[a]&&lessonDone(a)};drawQ()}
let was=0,runs=null;   // where the progress bar stood, so it grows instead of jumping
const frame=(pct,body,foot="",cls="")=>{const first=runs!==R;if(first){runs=R;was=0}document.body.classList.add("busy");over.innerHTML=`<div class="run"><header><a class="round plain" href="${R.back}" aria-label="Close">${ic("x")}</a><div class="prog"><i style="width:${pct}%"></i></div>${gear}</header><main>${body}</main><footer class="${cls}"><div>${foot}</div></footer></div>`;if(first)slide($(".run"),"0","28px",{duration:170});if(pct!==was)anim($(".prog i"),[{width:was+"%"},{width:pct+"%"}],{duration:420});was=pct};
const rise=()=>anim($(".run footer"),[{transform:"translateY(45%)",opacity:.3},{transform:"none",opacity:1}],{duration:260});
function drawQ(){const Q=R.q[R.i];askQ(Q,R.i/R.q.length*100);enter();if(!Q&&(R.fin||R.right===R.n))lanterns(R.fin?9:5)}
function askQ(Q,pct){
  if(!Q){const mod=BY[R.a],g=mod&&R.b!=null&&mod.groups[+R.b],more=g&&!topicDone(g);if(!R.a||R.a==="due")store.set("rday",dkey());const s=more?{h:`#/practise/${R.a}/${R.b}`}:mod?nextFrom(R.a):!R.a||R.a==="due"?guide():null,fm=mod?finished(R.a,R.was):"";R.fin=!!fm;
    return frame(100,`<h1>${R.right} of ${R.n} right first time</h1>${fm}<div class="rows" style="margin:0 -20px">${R.log.map(([p,d])=>`<a><span class="g"><span lang="zh-CN" style="font-size:calc(20px*var(--fs))">${p.zh}</span><br><span class="small">${esc(p.en)}</span></span><span class="small" style="font-weight:600;text-align:right">${d?`Back in ${d} day${d>1?"s":""}`:"Again today"}</span></a>`).join("")}</div>`,s?onward(`<a class="btn" href="${R.back}">Stop here</a>`,s,more?`Practise ${Math.min(10,g.items.length-kn(g.items))} more`:"",R.a==="due"?"":R.a):`<a class="btn main wide" href="${R.back}">Finish</a>`)}
  const p=Q.p;
  if(Q.k==="hear"){const pool=shuffle((BY[p.mod]||{items:ALL()}).items.filter(x=>x.id!==p.id&&Math.abs(x.en.length-p.en.length)<22)).slice(0,2);Q.o=shuffle([p,...pool]);
    frame(pct,`<h2>What did you hear?</h2><button class="bigplay" data-a="qsay" aria-label="Play">${ic("say",52)}</button><div class="opts">${Q.o.map((o,i)=>`<button class="opt" data-a="pick" data-i="${i}">${esc(o.en)}</button>`).join("")}</div>`,`<button class="btn wide" data-a="qslow">${ic("slow")} Play it slower</button>`);auto(p.zh)}
  else if(Q.k==="build"){Q.w=W(p);Q.t=shuffle(Q.w.map((w,i)=>i));Q.a=[];build()}
  else frame(pct,`<h2>How do you say this?</h2><div class="q">${esc(p.en)}</div>`,`<button class="btn main wide" data-a="reveal">Show the Chinese</button>`)}
function build(){const Q=R.q[R.i],box=s=>Object.fromEntries($$(s).map(e=>[e.dataset.i,e.getBoundingClientRect()])),same=Q.drawn,line=same?box(".line .tile"):{},tray=same?box(".tiles .tile"):{},tile=(i,a)=>`<button class="tile ${a==="tile"&&Q.a.includes(i)?"used":""}" data-a="${a}" data-i="${i}" lang="zh-CN">${Q.w[i].t}<small>${pyHTML(Q.w[i])}</small></button>`;
  frame(R.i/R.q.length*100,`<h2>Put it in order</h2><div class="q" style="font-size:calc(22px*var(--fs))">${esc(Q.p.en)}</div><div class="line">${Q.a.map(i=>tile(i,"untile")).join("")}</div><div class="tiles">${Q.t.map(i=>tile(i,"tile")).join("")}</div>`,`<button class="btn main wide" data-a="check" ${Q.a.length<Q.w.length?"disabled":""}>Check</button>`);Q.drawn=1;
  const fly=(e,r)=>{if(!r)return;const n=e.getBoundingClientRect(),x=r.left-n.left,y=r.top-n.top;if(x||y)anim(e,[{transform:`translate(${x}px,${y}px)`},{transform:"none"}],{duration:260})};   // a tile travels to its new place
  $$(".line .tile").forEach(e=>fly(e,line[e.dataset.i]||tray[e.dataset.i]));$$(".tiles .tile:not(.used)").forEach(e=>fly(e,line[e.dataset.i]))}
function result(ok){const Q=R.q[R.i],p=Q.p;if(!Q.again){if(ok){R.log.push([p,got(p)]);R.right++}else{slip(p);R.log.push([p,0]);R.q.push({p,k:"recall",again:1})}}
  if(Q.k==="recall")return;auto(p.zh);const f=$(".run footer");f.className=ok?"good":"bad";f.innerHTML=`<div><h3>${ok?"Right":"Not quite"}</h3><div style="margin-top:8px">${zHTML(p)}<p class="small" style="margin-top:4px">${esc(p.en)}</p></div><button class="btn main wide" data-a="nextq">${ok?"Next":"Next, it will come back"}</button></div>`;rise();if(ok){pop($(".opt.right"));$$(".line .tile").forEach((e,i)=>anim(e,[{transform:"none"},{transform:"translateY(-9px)"},{transform:"none"}],{duration:300,delay:i*60,easing:"ease-out"}))}else shake($(".opt.wrong")||$(".line"))}

/* ───── listen, hands free ───── */
let L=null;
function listen(a){const it=source(a);if(!it.length){location.hash=backOf(a);return}R={back:backOf(a)};L={it,i:0,on:true};drawL();playL()}
function drawL(st){const p=L.it[L.i],side=(a,l,f)=>`<button class="round" style="width:60px;height:60px;${f?"transform:scaleX(-1)":""}" data-a="${a}" aria-label="${l}">${ic("next",24)}</button>`;
  frame((L.i+1)/L.it.length*100,`<h2 id="lst">${st||"Listen"}</h2><div style="--zs:38px;--ps:19px">${zHTML(p)}</div><div class="q" style="font-size:calc(21px*var(--fs))">${esc(p.en)}</div>`,
  `<div style="display:flex;align-items:center;justify-content:center;gap:22px">${side("lprev","Previous",1)}<button class="bigplay" style="width:92px;height:92px;margin:0" data-a="lplay" aria-label="${L.on?"Pause":"Play"}">${ic(L.on?"pause":"play",38,1)}</button>${side("lnext","Next")}</div><p class="small" style="text-align:center;margin-top:10px">${L.i+1} of ${L.it.length}. Hear it, repeat it in the gap, hear it again.</p>`);if(L.at!==L.i){if(L.at!=null)$$(".run main>*").slice(1).forEach(e=>slide(e,L.i>L.at?"34px":"-34px","0"));L.at=L.i}}
// A ring runs round the button while it is your turn, so you can see how long you have.
function ring(ms){const b=$(".run footer .bigplay");if(!b||!S.motion)return;b.insertAdjacentHTML("beforeend",'<svg class="gap" viewBox="0 0 108 108"><circle cx="54" cy="54" r="51"/></svg>');const g=$(".gap",b);anim(g.firstChild,[{strokeDashoffset:320},{strokeDashoffset:0}],{duration:ms,easing:"linear"});setTimeout(()=>g.remove(),ms)}
function playL(){const me=L;if(!me||!me.on)return;const p=me.it[me.i],say=t=>{const e=$("#lst");if(e)e.textContent=t},live=()=>L===me&&me.on;say("Listen");
  speak(p.zh,null,()=>{if(!live())return;say("Your turn");ring(1200+p.zh.length*230);LT=setTimeout(()=>{if(!live())return;say("Once more");speak(p.zh,null,()=>{LT=setTimeout(()=>{if(!live())return;if(me.i<me.it.length-1){me.i++;drawL();playL()}else{me.on=false;drawL("Finished")}},900)})},1200+p.zh.length*230)})}

/* ───── speak, with the tune drawn ───── */
let K=null;
function tones(p){const a=[];W(p).forEach(w=>w.syl.forEach((s,i)=>a.push({c:w.t[i],p:s.p,t:s.t,k:s.t})));
  a.forEach((s,i)=>{const n=a[i+1];if(!n)return;if(s.t===3&&n.t===3)s.k=2;if(s.c==="不"&&n.t===4)s.k=2;if(s.c==="一"&&!/[一二三四五六七八九十号月年日]/.test(n.c)&&!(a[i-1]&&/[第十百千]/.test(a[i-1].c)))s.k=n.t===4?2:4});return a}
function speakRun(a){let it=BY[a]?shuffle(BY[a].items.filter(p=>p.zh.length<=11)).sort((x,y)=>x.zh.length-y.zh.length).slice(0,8):ALL().filter(p=>p.id===a);if(!it.length)it=[BY.changi.items[0]];R={back:BY[a]?"#/m/"+a:prev};K={it,i:0,you:null,url:""};drawK()}
// Draws a line the way a pen would.
const pen=(e,o)=>{if(!e)return;const n=e.getTotalLength()+12;anim(e,[{strokeDasharray:`${n} ${n}`,strokeDashoffset:n},{strokeDasharray:`${n} ${n}`,strokeDashoffset:0}],{duration:240,easing:"ease-in-out",...o})};
const tune=()=>$$(".tone .tn").forEach((e,i)=>pen(e,{delay:120+i*(S.slow?300:210)}));
const SHAPE={1:[5,5,5],2:[3,3.6,5],3:[2.2,1.2,2.4],4:[5,3.4,1.2],5:[2.8,2.5,2.2]};
function toneSVG(a,you){const w=560,h=150,st=w/a.length,y=v=>h-14-(v-1)/4*(h-34);
  return`<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="The rise and fall of the sentence">${a.map((s,i)=>{const e=i===a.length-1&&s.k===3?[2.2,1.2,3.8]:SHAPE[s.k],x=i*st+st*.14,b=st*(s.k===5?.4:.72);return`<path class="tn" d="M${x},${y(e[0])} Q${x+b/2},${y(2*e[1]-(e[0]+e[2])/2)} ${x+b},${y(e[2])}" fill="none" stroke="var(--accent)" stroke-width="9" stroke-linecap="round" opacity=".5"/>`}).join("")}
  ${you?`<path class="yo" d="${you.map((q,i)=>q==null?"":`${i&&you[i-1]!=null?"L":"M"}${(10+i/(you.length-1)*(w-20)).toFixed(1)},${y(q).toFixed(1)}`).join("")}" fill="none" stroke="#e2571e" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`:""}</svg><div class="cap">${a.map(s=>`<div><b lang="zh-CN">${s.c}</b><i class="t${s.t}">${s.p}</i></div>`).join("")}</div>`}
function drawK(msg){const p=K.it[K.i];frame(K.i/K.it.length*100,`<h2>Say it with the same tune</h2><div class="q">${esc(p.en)}</div><div class="tone">${toneSVG(tones(p),K.you)}</div><div class="key"><span style="--c:var(--accent)">The tune</span>${K.you?`<span style="--c:#e2571e">${K.sample?"Sample voice, not yours":"You"}</span>`:""}</div><p class="small" id="kmsg">${msg||"Listen first, then follow the shape: high, rising, dipping or falling."}</p><div style="display:flex;justify-content:center;gap:22px;align-items:center"><button class="round" style="width:64px;height:64px" data-a="ksay" aria-label="Listen">${ic("say",28)}</button><button class="bigplay" style="width:104px;height:104px;margin:0" data-a="krec" aria-label="Record">${ic("mic",44)}</button><button class="round" style="width:64px;height:64px;${K.url?"":"opacity:.35"}" data-a="kmine" aria-label="Hear yourself" ${K.url?"":"disabled"}>${ic("ear",28)}</button></div>`,`<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px"><button class="btn" data-a="ksample">See a sample</button><button class="btn main" data-a="knext">${K.i<K.it.length-1?"Next":"Finish"}</button></div>`);if(K.you)pen($(".tone .yo"),{duration:1100});else tune()}
// Pitch of a recording: how high the voice is every 20 ms, on the same 1 to 5 scale as the tones. A guide, not a mark.
function pitch(d,sr){const n=Math.round(sr*.04),hop=Math.round(sr*.02),lo=Math.floor(sr/420),hi=Math.floor(sr/75),out=[];let peak=0;for(const v of d)peak=Math.max(peak,Math.abs(v));if(peak<.005)return null;
  for(let s=0;s+n+hi<d.length;s+=hop){let e=0;for(let i=0;i<n;i+=2)e+=d[s+i]*d[s+i];if(Math.sqrt(e/(n/2))<peak*.07){out.push(null);continue}
    let best=0,bl=0;const c=[];for(let l=lo;l<=hi;l++){let x=0,b=0;for(let i=0;i<n;i+=2){x+=d[s+i]*d[s+i+l];b+=d[s+i+l]*d[s+i+l]}c[l]=x/Math.sqrt(e*b+1e-9);if(c[l]>best){best=c[l];bl=l}}
    for(let l=lo+1;l<bl;l++)if(c[l]>best*.93&&c[l]>=c[l-1]&&c[l]>=c[l+1]){bl=l;break}
    out.push(best>.55?12*Math.log2(sr/bl):null)}
  while(out.length&&out[0]==null)out.shift();while(out.length&&out[out.length-1]==null)out.pop();const v=out.filter(x=>x!=null).sort((a,b)=>a-b);if(v.length<8)return null;
  const a=v[Math.floor(v.length*.06)],b=Math.max(v[Math.floor(v.length*.94)],a+5);return out.map((x,i)=>{if(x==null)return null;const m=out.slice(Math.max(0,i-2),i+3).filter(z=>z!=null).sort((p,q)=>p-q);return Math.max(.8,Math.min(5.2,1+4*(m[m.length>>1]-a)/(b-a)))})}
async function rec(b){if(!K)return;if(K.r){K.r.stop();return}hush();const me=K;let st;audioMode("play-and-record");try{st=await navigator.mediaDevices.getUserMedia({audio:true})}catch(e){audioMode("playback");const k=$("#kmsg");if(k)k.textContent="The microphone is not available here. Tap See a sample to see how it looks.";return}
  if(K!==me)return st.getTracks().forEach(t=>t.stop());const ch=[],r=me.r=new MediaRecorder(st);r.ondataavailable=e=>ch.push(e.data);b.style.background="#c8372d";b.classList.add("playing");$("#kmsg").textContent="Recording. Tap again when you finish.";
  r.onstop=async()=>{st.getTracks().forEach(t=>t.stop());audioMode("playback");if(K!==me)return;me.r=null;const bl=new Blob(ch,{type:r.mimeType});me.url=URL.createObjectURL(bl);const ac=new(window.AudioContext||window.webkitAudioContext)();
    try{const a=await ac.decodeAudioData(await bl.arrayBuffer());me.you=pitch(a.getChannelData(0),a.sampleRate);me.sample=0;if(K===me)drawK(me.you?"Your line sits over the tune. Look for where it goes the other way.":"Too quiet to draw. Try again a little closer.")}catch(e){if(K===me)drawK("That recording did not work. Try again.")}ac.close()};
  r.start();setTimeout(()=>{if(me.r===r)r.stop()},2500+me.it[me.i].zh.length*420)}
function sample(){const a=tones(K.it[K.i]),o=[];let r=11;const j2=a.length>1?1:0,bad=a[j2].k===1?[2.2,2.4,3]:[3.4,3.3,3.4];
  a.forEach((s,i)=>{const e=i===j2?bad:SHAPE[s.k].map(v=>v*.86+.35);for(let j=0;j<=10;j++){const t=j/10;r=(r*73+41)%997;o.push((1-t)*e[0]*(1-t)+2*t*(1-t)*(2*e[1]-(e[0]+e[2])/2)+t*t*e[2]+(r/997-.5)*.2)}});
  K.you=o;K.sample=1;drawK(`In this sample, ${a[j2].c} is wrong: it should ${({1:"start and stay high",2:"rise",3:"dip low",4:"fall",5:"be short and light"})[a[j2].k]}.`)}

/* ───── conversations ───── */
let T=null;
function talk(id){const t=MTX.talks.find(x=>x.id===id);if(!t){location.hash="#/talks";return}R={back:/^#\/($|prep|pack|m|talks)/.test(prev)?prev:"#/m/"+t.mod};T={t,i:0,log:[],good:0,was:lessonDone(t.mod)};askT()}
const zp=z=>zHTML({zh:z,ov:OV[z]||{},mod:T?T.t.mod:""});
function drawT(foot,cls){frame(T.i/T.t.lines.length*100,`<h2>${esc(T.t.role)}</h2>${T.log.map(l=>`<div class="bub ${l.me?"me":"them"}"><div class="rowx"><div style="flex:1">${zp(l.z)}<p>${esc(l.e)}</p></div><button class="round" data-a="sayraw" data-z="${l.z}" aria-label="Listen" style="background:var(--bg)">${ic("say",20)}</button></div></div>`).join("")}`,foot,cls);const m=$(".run main");m.scrollTop=m.scrollHeight;
  $$(".bub",m).slice(T.seen||0).forEach(e=>{const me=e.classList.contains("me");anim(e,[{transform:`translate(${me?24:-24}px,10px) scale(.92)`,opacity:0},{transform:"none",opacity:1}],{duration:320})});if(cls)rise();else if(T.log.length>(T.seen||0))$$(".run .opt").forEach((e,i)=>slide(e,"0","18px",{delay:140+i*60}));T.seen=T.log.length;if(cls==="bad")shake($(".run footer h3"))}
function askT(){const l=T.t.lines[T.i];if(!l){done.add(T.t.id);store.set("done",[...done]);const fm=finished(T.t.mod,T.was),s=/^#\/($|m)/.test(R.back)&&nextFrom(T.t.mod);if(fm)lanterns(9);
    return drawT(`<h3>${T.good} of ${T.t.lines.length} replies right first time</h3>${fm}${s?onward(`<button class="btn" data-a="again">Again</button>`,s,"",T.t.mod):`<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px"><button class="btn" data-a="again">Again</button><a class="btn main" href="${R.back}">Finish</a></div>`}`)}
  T.log.push({z:l.t[0],e:l.t[1]});T.o=shuffle(l.a);T.miss=0;choices();auto(l.t[0])}
function choices(){drawT(`<div class="opts">${T.o.map((o,i)=>`<button class="opt" data-a="reply" data-i="${i}">${zp(o[0])}<small>${esc(o[1])}</small></button>`).join("")}</div>`)}
function reply(i){const l=T.t.lines[T.i],o=T.o[i];if(o===l.a[0]){if(!T.miss)T.good++;T.log.push({z:o[0],e:o[1],me:1});auto(o[0]);T.i++;drawT(`<h3>Good reply</h3><p>${esc(o[2])}</p><button class="btn main wide" data-a="tnext">Next</button>`,"good")}
  else{T.miss=1;drawT(`<h3>Think again</h3><p>${esc(o[2])}</p><button class="btn main wide" data-a="tretry">Choose again</button>`,"bad")}}

/* ───── big numbers ───── */
const DG="零一二三四五六七八九",BL=[[1e8,"亿"],[1e4,"万"],[1,""]];
function four(n,first){let s="",z=false;[1000,100,10,1].forEach((u,i)=>{const d=Math.floor(n/u)%10;if(!d){if(s)z=true;return}if(z){s+="零";z=false}const lead=first&&!s;s+=(u===10&&d===1&&lead?"":d===2&&(u===1000||(u===100&&lead))?"两":DG[d])+["千","百","十",""][i]});return s}
function numVal(t){if(!/^[零一二两三四五六七八九十百千万亿]+$/.test(t))return"";let tot=0,sec=0,d=0;for(const c of t){const i="零一二三四五六七八九".indexOf(c==="两"?"二":c);if(i>=0){d=i;continue}const u={十:10,百:100,千:1000}[c];if(u){sec+=(d||1)*u;d=0}else{sec+=d;d=0;tot=(tot+sec)*(c==="万"?1e4:1e8);sec=0}}return(tot+sec+d).toLocaleString("en")}
function numZh(n){if(!n)return"零";let s="";BL.forEach(([u,c])=>{const b=Math.floor(n/u)%1e4;if(!b)return;if(s&&b<1000)s+="零";s+=(b===2&&c?"两":four(b,!s))+c});return s}
function numHTML(n,bare){const z=numZh(n),b=[];BL.forEach(([u,c])=>{const v=Math.floor(n/u)%1e4;if(v||b.length||u===1)b.push([v,c])});
  return`${bare?"":`<div class="num">${n.toLocaleString("en")}</div>`}<div class="blocks" aria-label="In groups of four digits">${b.map(([v,c],i)=>`<div class="${v?"":"nul"}">${i?String(v).padStart(4,"0"):v}<small>${c||"&nbsp;"}</small></div>`).join("")}</div><div style="display:flex;gap:12px;align-items:center;justify-content:center"><div style="--zs:30px;--ps:16px">${zp(z)}</div><button class="round" data-a="sayraw" data-z="${z}" aria-label="Listen">${ic("say")}</button></div>`}
let N={v:68000000,c:0};
function numbers(){R={back:/^#\/(prep|pack)/.test(prev)?prev:"#/prep"};drawN()}
function drawN(){N.c=0;frame(0,`<h1>Any big number</h1><input type="text" class="num" inputmode="numeric" id="nin" value="${N.v.toLocaleString("en")}" aria-label="Type a number"><div id="nout" style="display:grid;gap:18px">${numHTML(N.v,1)}</div><p class="small">English counts in threes. Chinese counts in fours: 万 is ten thousand, 亿 is a hundred million.</p>`,`<button class="btn main wide" data-a="nquiz">Test me</button>`)}
function quizN(){const u=shuffle([1e4,1e5,1e6,1e7,1e8,1e9])[0],v=(1+Math.floor(Math.random()*9)+(Math.random()<.5?Math.floor(Math.random()*9)/10:0))*u;N.v=Math.round(v);N.o=shuffle([N.v,N.v*10,N.v/10]);N.c++;
  frame(Math.min(100,N.c*10),`<h2>Which one is it?</h2><div class="num" style="margin:22px 0">${N.v.toLocaleString("en")}</div><div class="opts">${N.o.map((x,i)=>`<button class="opt" data-a="npick" data-i="${i}">${zp(numZh(x))}</button>`).join("")}</div>`,`<button class="btn wide" data-a="nback">Back to typing</button>`);enter()}

/* ───── settings: the same choices as before, opened from the button at the top of every page ───── */
const FS=[.9,1,1.1,1.2,1.35,1.5],fsAt=()=>FS.reduce((b,v,i)=>Math.abs(v-S.fs)<Math.abs(FS[b]-S.fs)?i:b,1),prefs=$("#prefs");
let ask="",from=null;
const voiceNote=()=>{if(S.engine==="online")return"Online voice plays even when an iPhone is on silent. Needs internet.";const v=pickVoice();return(v?`Using ${v.name.replace(/\s*\(.*$/,"")} (${v.lang}). `:voices().length?"No Mandarin voice found on this device. ":"")+"Works offline. iPhone mutes this voice when the phone is on silent."};
function prefsBody(){const sw=(k,l,s=l)=>`<button class="line2 half" role="switch" aria-label="${l}" aria-checked="${!!S[k]}" data-a="sw" data-k="${k}"><span class="long">${l}</span><span class="short">${s}</span><i class="sw"></i></button>`;
  const sg=(k,l,o)=>`<div class="line2" role="group" aria-label="${l}"><span>${l}</span><div class="seg2">${o.map(([v,t])=>`<button data-a="set" data-k="${k}" data-v="${v}" aria-pressed="${S[k]===v}">${t}</button>`).join("")}</div></div>`,f=fsAt();
  const wipe=(k,l,note,q,go)=>ask===k?`<div class="wipe on"><b>${q}</b><div class="two2"><button class="btn" data-a="wipeno">Keep it</button><button class="btn red" data-a="${k}">${go}</button></div></div>`:`<button class="wipe" data-a="ask" data-k="${k}"><b>${l}</b><span class="small">${note}</span></button>`;
  return`<h3>Display</h3>${sw("pinyin","Show pinyin")}${sw("tones","Colour pinyin by tone","Tone colours")}${sw("motion","Motion")}${sw("tips","Tool tips")}
  <div class="line2" role="group" aria-label="Text size"><span>Text size</span><div class="seg2 size"><button data-a="fs" data-k="down" data-n="-1" aria-label="Smaller text" ${f?"":"disabled"}>A−</button><span role="status">${Math.round(FS[f]*100)}%</span><button data-a="fs" data-k="up" data-n="1" aria-label="Larger text" ${f<FS.length-1?"":"disabled"}>A+</button></div></div>
  ${sg("theme","Theme",[["auto","Auto"],["light","Light"],["dark","Dark"]])}
  <h3>Audio</h3>${sg("engine","Voice",[["online","Online"],["device","This device"]])}${sw("slow","Slow voice")}${sw("autoplay","Auto-play in practice","Auto-play")}<p class="small note">${voiceNote()}</p>
  <h3>Start again</h3>${wipe("reset","Reset progress","Back to level 1. Keeps saved phrases, your own phrases and settings.","Set all progress back to zero? Saved phrases, your own phrases and settings stay.","Reset")}${wipe("erase","Erase everything","Like a brand-new user. Also removes saved phrases, your own phrases and settings.","Erase progress, saved phrases, your own phrases and settings? This cannot be undone.","Erase")}`}
/* ───── help: opens inside Settings, so it never ends a practice round ───── */
const tone=(n,z,p,t)=>`<li><b lang="zh-CN">${z}</b> <s class="t${n}" style="font-weight:700">${p}</s> ${t}</li>`;
const HELP=[
  ["Where do I start?","Tap the yellow button on Home. It reviews what is due, then opens your next step. That step is marked <b>Next</b> on every page.<br>To jump ahead, open any hill and tap <b>Follow the path from here</b>.<br><button class=\"btn\" data-a=\"start\" style=\"margin-top:12px\">Choose where to start</button>"],
  ["Everyday or Business?","The switch at the top changes which lessons, events and conversations you see. New phrases come from the side you are on.<br>Your goal, reviews, points and saved phrases are shared, so you only have one daily practice."],
  ["What does the tick do?","Tick a phrase when you know it. It comes back after 1, 3, 7, 14, 30, then 60 days, just before you would forget it.<br>Get it wrong in practice and it comes back the same day."],
  ["Pinyin and tone colours","Pinyin is the spelling under the Chinese. The colour shows how your voice moves:<ul>"+tone(1,"妈","mā","high and flat")+tone(2,"麻","má","rising, like asking “huh?”")+tone(3,"马","mǎ","dips low")+tone(4,"骂","mà","falls sharply")+tone(5,"吗","ma","short and light")+"</ul>"],
  ["Practise, Listen and Speak","<b>Practise</b> asks you to hear, build and recall phrases.<br><b>Listen</b> is hands free. It leaves a gap for you to repeat, and the ring shows how long you have.<br><b>Speak</b> draws the tune of a phrase. Record yourself and your line appears over it. It is a guide, not a mark."],
  ["Get ready","Pick what is coming up, such as a dinner or a meeting, then how long you have. Fewer minutes gives you fewer lines. More time adds conversations and reminders."],
  ["A phrase, up close","Tap any phrase to open it. Tap a word for its meaning, play it slowly, or tap <b>Show</b> to fill the screen for someone to read."],
  ["Saved and your own phrases","Tap <b>Save</b> on any phrase to keep it in Saved. You can add your own there too. Type the Chinese and the pinyin fills in."],
  ["Goal, points and levels","Your daily goal is set in <b>Me</b>. You get 10 points for each phrase you know and 2 for each review. Points move you up a level."],
  ["No sound?","Check the volume, then try the other <b>Voice</b> in Settings.<br><b>Online</b> needs internet. <b>This device</b> works without it, but an iPhone mutes it when the phone is on silent."],
  ["No internet, or a new phone","After you open the app once with internet, it opens without it. Set Voice to This device for sound.<br>To move your progress, go to <b>Me</b>, then <b>Move to another phone</b>."]];
let helping=false,hq=-1;
const helpBody=()=>`<div class="help">${HELP.map(([q,a],i)=>`<button class="hq" data-a="hq" data-k="${i}" aria-expanded="${i===hq}"><span>${q}</span>${ic("go",20)}</button>${i===hq?`<div class="ha">${a}</div>`:""}`).join("")}</div>`;
const setHead=()=>helping?`<button class="round plain" data-a="help" aria-label="Back to settings" style="margin-left:-12px">${ic("back",24)}</button><h2>Help</h2><button class="round plain" data-a="setshut" aria-label="Close">${ic("x")}</button>`:`<h2>Settings</h2><button class="pill helpb" data-a="help">${ic("help",20)} Help</button><button class="round plain" data-a="setshut" aria-label="Close">${ic("x")}</button>`;
const setTitle=()=>{$(".sethead").innerHTML=setHead();$(".set .sheet").setAttribute("aria-label",helping?"Help":"Settings")};
function drawPrefs(){const b=$("#pb");if(!b)return;const e=document.activeElement,d=e&&b.contains(e)?e.dataset:null;b.innerHTML=helping?helpBody():prefsBody();
  if(d){const x=$$("button",b).find(x=>x.dataset.a===d.a&&x.dataset.k===d.k&&x.dataset.v===d.v&&!x.disabled)||(ask?$('[data-a="wipeno"]',b):$("button",b));x.focus({preventScroll:true})}
  if(ask)$(".wipe.on",b).scrollIntoView({block:"nearest"})}
function settings(){from=document.activeElement;ask="";helping=false;hq=-1;tipHide();prefs.innerHTML=`<div class="shade set fresh" data-a="setshut"><div class="sheet" role="dialog" aria-modal="true" aria-label="Settings"><div class="sethead">${setHead()}</div><div id="pb">${prefsBody()}</div></div></div>`;$(".sethead [data-a=setshut]").focus({preventScroll:true})}
function setshut(){tipHide();hintSoon();away(prefs);prefs.innerHTML="";ask="";if(from&&from.isConnected)from.focus({preventScroll:true});from=null}
const night=matchMedia("(prefers-color-scheme:dark)");if(night.addEventListener)night.addEventListener("change",()=>apply());
if(window.speechSynthesis)speechSynthesis.onvoiceschanged=drawPrefs;
const tint=()=>{const t=$("#tc");if(t)t.content=getComputedStyle(document.body).backgroundColor};
function apply(){const r=document.documentElement,b=document.body.classList;r.dataset.theme=S.theme==="auto"?(night.matches?"dark":"light"):S.theme;S.fs=FS[fsAt()];r.style.setProperty("--fs",S.fs);b.toggle("nopy",!S.pinyin);b.toggle("notone",!S.tones);b.toggle("bigtext",S.fs>1.1);r.dataset.motion=S.motion?"on":"off";r.dataset.side=SIDE;
  $$('[data-a="py"]').forEach(x=>x.setAttribute("aria-pressed",S.pinyin));drawPrefs();tint();if(main.innerHTML)fit();watch()}

/* ───── where we are ───── */
let prev="#/",now="";
const TABS=[["#/","home","Home"],["#/prep","bag","Get ready"],["#/practise","play","Practise"],["#/saved","star","Saved"],["#/me","me","Me"]];
let side="",tab="";
function draw(){const v=`${swt()}<div class="visit">${visit()}</div>`;if(v!==side){$("#aside").innerHTML=side=v;const e=$("#aside .here"),s=$("#aside"),h=e?e.getAttribute("href"):"";if(h&&h!==hillAt&&e.offsetHeight)s.scrollTop+=e.getBoundingClientRect().top-s.getBoundingClientRect().top-160;hillAt=h}const pg=now.split("/")[1]||"",on={"":"#/",m:"#/",t:"#/",keys:"#/",prep:"#/prep",talks:"#/prep",pack:"#/prep",saved:"#/saved",me:"#/me"}[pg];
  $("#bar").innerHTML=`<div>${TABS.map(([h,i,l])=>`<a class="${i==="play"?"go":""}" href="${h}" ${h===on?'aria-current="page"':""}>${ic(i,24,i==="play")}${l}</a>`).join("")}</div><button class="gearbar" data-a="settings" aria-label="Settings">${ic("set",22)}Settings</button>`;if(tab&&tab!==on)anim($("#bar a[aria-current] svg"),[{transform:"scale(.78)"},{transform:"scale(1)"}],{duration:260});tab=on||tab}
// On a phone a long list becomes pages you turn sideways, each as tall as the space left, so there is little to scroll.
const pageAt={},markAt={};let hillAt="";
const listOf=()=>[...main.querySelectorAll(".pg")].find(g=>g.offsetHeight);
function fit(){
  const phone=innerWidth<900,bar=$("#bar").offsetHeight,page=main.querySelector(".page");if(!page)return;
  page.style.setProperty("--bar",bar+"px");
  main.querySelectorAll(".pg").forEach(g=>{if(g.querySelector(":scope>.leaf"))g.replaceChildren(...[...g.children].flatMap(p=>[...p.children]));g.classList.remove("paged");g.style.height="";g.onscroll=null});
  main.querySelectorAll(".pnav").forEach(n=>n.classList.contains("made")?n.remove():n.replaceChildren());
  const g=phone&&listOf();if(!g)return;
  const kids=[...g.children],hs=kids.map(k=>k.offsetHeight),sum=hs.reduce((a,b)=>a+b,0);let nav=page.querySelector(".pnav"),after=0;
  for(let e=g.nextElementSibling;e;e=e.nextElementSibling)after+=e.offsetHeight;
  let room=innerHeight-(g.getBoundingClientRect().top+scrollY)-bar-after;if(sum<=room+1)return;
  if(!nav)room-=52;room=Math.floor(Math.max(room,230));
  let sets=[[]];
  if(g.dataset.even){const per=Math.max(2,Math.floor(room/hs[0])),n=Math.ceil(kids.length/per);sets=Array.from({length:n},(_,i)=>kids.slice(Math.ceil(i*kids.length/n),Math.ceil((i+1)*kids.length/n)))}
  else{let h=0;kids.forEach((k,i)=>{const cur=sets[sets.length-1];if(cur.length&&h+hs[i]>room){const next=[];if(cur.length>1&&cur[cur.length-1].classList.contains("sec"))next.push(cur.pop());next.push(k);sets.push(next);h=next.reduce((a,x)=>a+x.offsetHeight,0)}else{cur.push(k);h+=hs[i]}})}
  if(!nav){nav=document.createElement("div");nav.className="pnav made";g.after(nav)}
  g.replaceChildren(...sets.map(s=>{const d=document.createElement("div");d.className="leaf";d.append(...s);return d}));
  g.classList.add("paged");g.style.height=room+"px";
  const key=[SIDE,main._k,P.f,P.mins,P.pv,P.tg,P.q].join("|"),n=sets.length;let at=-1;
  const show=()=>{const i=Math.max(0,Math.min(n-1,Math.round(g.scrollLeft/g.clientWidth)));if(i===at)return;at=pageAt[key]=i;
    nav.innerHTML=`<button class="round plain" data-a="turn" data-n="-1" aria-label="Page before" ${i?"":"disabled"}>${ic("back",22)}</button><span>${i+1} of ${n}</span><button class="round plain" data-a="turn" data-n="1" aria-label="Next page" ${i<n-1?"":"disabled"}>${ic("go",22)}</button>`};
  const mk=g.querySelector(".here"),mh=mk?mk.getAttribute("href"):"",lf=mk?sets.findIndex(s=>s.includes(mk)):0;if(!(key in pageAt)||mh&&markAt[key]!==mh)pageAt[key]=Math.max(0,lf);markAt[key]=mh;
  g.scrollLeft=pageAt[key]*g.clientWidth;show();g.onscroll=show;watch()}
// Moves the page itself: a browser skips its own smooth scrolling when the phone or computer is set to reduce motion.
let tw=0,aim=null;
function turn(n){const g=listOf();if(!g)return;const w=g.clientWidth,last=g.children.length-1,at=aim&&aim.g===g?aim.i:Math.round(g.scrollLeft/w),i=Math.max(0,Math.min(last,at+n)),from=g.scrollLeft,to=i*w,me=++tw;
  if(!S.motion||from===to){g.scrollLeft=to;return}aim={g,i};g.style.scrollSnapType="none";let t0=0;
  const end=()=>{g.style.scrollSnapType="";aim=null;g.ontouchstart=null};g.ontouchstart=()=>{if(me===tw){tw++;end()}};
  requestAnimationFrame(function step(t){if(me!==tw)return;t0=t0||t;const k=Math.min(1,(t-t0)/340);g.scrollLeft=from+(to-from)*(1-Math.pow(1-k,3));if(k<1)requestAnimationFrame(step);else end()})}
// Which way a page comes in: deeper from the right, back from the left, tabs by their order.
const depth=h=>{const s=h.split("/");return{"":0,m:1,keys:2,t:2,pack:1,talks:1,search:1,start:1}[s[1]]||0},tabAt=h=>TABS.findIndex(t=>t[0]===h);
function arrive(from,to){const a=depth(from),b=depth(to),d=a!==b?b-a:(tabAt(to)-tabAt(from)||1);slide($(".page",main),d>0?"30px":"-30px","0",{duration:260})}
const RUN={practise,talk,listen,speak:speakRun,numbers};
function route(){tipHide();hintSoon();hush();L=null;T=null;if(K&&K.r){try{K.r.stop()}catch(e){}}K=null;cur=null;const sh=$("#show");if(sh)sh.remove();const h=location.hash||"#/";
  const from=now,opened=!main._k;if(h!==now){if(!RUN[now.split("/")[1]])prev=now||"#/";now=h}
  const[,pg,a,b,c]=h.split("/");
  // Opening something from the other side brings its landscape and colours along.
  const md=pg==="talk"?(TK[a]||{}).mod:BY[a]?a:pg==="pack"||/^pack-/.test(a||"")?(MTX.packs.find(k=>k.id===a.replace(/^pack-/,""))||{}).mod:"";if(DB[md])setSide(DB[md].side);
  if(RUN[pg]){if(!main.innerHTML){main.innerHTML=P.home();draw()}RUN[pg](a,b);return}
  const wide=innerWidth>=900,key=[pg,a,pg==="t"?b:""].join(),keep=main._k===key||["saved","me","pack","search"].includes(pg)&&String(main._k).split(",")[0]===pg?(wide?main.scrollTop:scrollY):0;
  over.innerHTML="";document.body.classList.remove("busy");const fresh=main._k!==key;main.classList.toggle("in",fresh);main.classList.toggle("dawn",opened);clearTimeout(route.t);route.t=setTimeout(()=>main.classList.remove("in","dawn"),1700);main.innerHTML=(typeof P[pg]==="function"?P[pg]:P.home)(a,b,c);main._k=key;draw();fit();watch();if(fresh&&!opened&&!RUN[from.split("/")[1]])arrive(from,h);if(wide)main.scrollTop=keep;else scrollTo(0,keep);
  if(pg==="t"&&c)sheet(BY[a].groups[+b].items[+c],`#/t/${a}/${b}`);if(pg==="pack"&&b)sheet(packItems(MTX.packs.find(k=>k.id===a),P.mins||10)[+b],"#/pack/"+a);
  if(pg==="saved"&&a)sheet(a[0]==="m"?mine()[+a.slice(1)]:ALL().filter(p=>favs.has(p.id))[+a],"#/saved");if((pg==="me"||pg==="search")&&a)sheet(ALL().find(p=>p.id===a),"#/"+pg);
  if(pg==="search"&&!a)$("#q").focus()}
addEventListener("hashchange",route);

const mark=(b,on)=>{b.classList.toggle("on",on);b.setAttribute("aria-pressed",on)};
const A={
  say(b,p){speak(p.zh,b)},sayraw(b){speak(b.dataset.z,$(".round",b.parentNode))},
  card(b){const k=b.dataset.k,on=!cards.has(k);on?cards.add(k):cards.delete(k);save();b.setAttribute("aria-pressed",on);b.innerHTML=ic("star",22,on);if(on)pop(b.firstChild,{duration:360});toast(on?"Card saved.":"Card removed from Saved.")},
  know(b,p){if(known.has(p.id)){known.delete(p.id);delete SRS[p.id];save()}else got(p);mark(b,known.has(p.id));if(known.has(p.id))anim(b,[{transform:"scale(.7)"},{transform:"scale(1.12)"},{transform:"scale(1)"}],{duration:300,easing:"ease-out"})},
  py(){S.pinyin=!S.pinyin;save();apply()},f(b){P.f=b.dataset.f;route()},mins(b){P.mins=+b.dataset.n;route()},pv(b){P.pv=b.dataset.v;route()},tg(b){P.tg=+b.dataset.n;route()},add(){P.add=!P.add;route();if(P.add)$("#aEn").focus()},move(){P.move=!P.move;route()},turn(b){turn(+b.dataset.n)},
  side(b){const k=b.dataset.v,at=now.split("/")[1]||"",wideOne=!!b.closest(".aside");if(k===SIDE)return;setSide(k);main._k="";const to={m:"#/",t:"#/",keys:"#/",start:"#/",pack:"#/prep"}[at];
    const sd=$("#aside");sd.classList.add("dawn");setTimeout(()=>sd.classList.remove("dawn"),1700);if(to)location.hash=to;else route();tint();const n=$(`${wideOne?".aside":"#main"} [data-a=side][data-v=${k}]`);if(n)n.focus({preventScroll:true})},
  from(b){const id=b.dataset.k;path[DB[id].side].at=id;savePath();route();toast("Your next step is here now.")},
  route(b){const r=MTX.routes.find(r=>r.id===b.dataset.k);path[r.side]={r:r.id,at:r.order[0]};savePath();setSide(r.side);main._k="";hillAt="";const s=guide();location.hash="#/";if(!s)toast("You have finished this one.")},
  start(){setshut();location.hash="#/start"},
  goal(b){S.goal=+b.dataset.n;save();route()},
  settings,setshut,gotit(){tipHide();setTimeout(hint,350)},help(){helping=!helping;hq=-1;ask="";setTitle();drawPrefs();const s=$(".set .sheet");s.scrollTop=0;slide($("#pb"),helping?"26px":"-26px","0",{duration:220});$(".sethead button").focus({preventScroll:true})},hq(b){hq=hq===+b.dataset.k?-1:+b.dataset.k;drawPrefs();const a=$(".ha");if(a){slide(a,"0","-8px",{duration:200});a.scrollIntoView({block:"nearest"})}},sw(b){const k=b.dataset.k;S[k]=!S[k];if(k==="tips"){tipHide();if(S.tips)store.set("tipseen",[])}save();apply()},set(b){S[b.dataset.k]=b.dataset.v;save();apply();if(b.dataset.k==="engine"){toldVoice=0;speak("你好")}},fs(b){S.fs=FS[Math.max(0,Math.min(FS.length-1,fsAt()+ +b.dataset.n))];save();apply()},
  ask(b){ask=b.dataset.k;drawPrefs()},wipeno(){ask="";drawPrefs()},
  reset(){known.clear();for(const o of[SRS,days,slips])for(const k in o)delete o[k];reviews=0;counted.clear();done.clear();store.set("done",[]);read.clear();for(const k in SD)path[k]={at:SD[k].first};store.set("rday","");savePath();save();setshut();if(location.hash&&location.hash!=="#/")location.hash="#/";else route();toast("Progress is back to level 1.")},
  erase(){try{Object.keys(localStorage).filter(k=>k.startsWith(PRE)||!window.PREVIEW&&k.startsWith("mt_")).forEach(k=>localStorage.removeItem(k))}catch(e){}store.set("seeded",1);store.set("copied",1);location.hash="#/";location.reload()},shut(){away(over);over.innerHTML="";hush();if(cur){cur=null;location.hash=backTo}},
  psay(b){speak(cur.zh,b)},pslow(b){speak(cur.zh,b,null,.5)},psaid(){location.hash="#/speak/"+cur.id},show(){show(cur)},unshow(){$("#show").remove()},fav(){favs.has(cur.id)?favs.delete(cur.id):favs.add(cur.id);save();sheet(cur,backTo)},
  pknow(){if(known.has(cur.id)){known.delete(cur.id);delete SRS[cur.id];save();sheet(cur,backTo)}else{const d=got(cur);toast(`Back for review in ${d} day${d>1?"s":""}.`);A.shut()}},
  qsay(b){speak(R.q[R.i].p.zh,b)},qslow(){speak(R.q[R.i].p.zh,$(".bigplay"),null,.5)},
  pick(b){if($(".opt.right"))return;const Q=R.q[R.i],ok=Q.o[+b.dataset.i]===Q.p;$$(".run .opt").forEach((x,i)=>{if(Q.o[i]===Q.p)x.classList.add("right");else if(x===b)x.classList.add("wrong")});result(ok)},
  tile(b){const Q=R.q[R.i],i=+b.dataset.i;Q.a.push(i);build();auto(Q.w[i].t)},untile(b){if($(".run footer").className)return;const a=R.q[R.i].a;a.splice(a.indexOf(+b.dataset.i),1);build()},
  check(){const Q=R.q[R.i];result(Q.a.map(i=>Q.w[i].t).join("")===Q.w.map(w=>w.t).join(""))},
  reveal(){const p=R.q[R.i].p;$(".run main").insertAdjacentHTML("beforeend",`<div style="--zs:33px;--ps:17px">${zHTML(p)}</div>${p.note?`<p class="small">${esc(p.note)}</p>`:""}`);$$(".run main>*").slice(2).forEach(e=>slide(e,"0","16px"));auto(p.zh);$(".run footer div").innerHTML=`<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px"><button class="btn" data-a="no">Not yet</button><button class="btn main" data-a="yes">I had it</button></div>`},
  yes(){result(true);A.nextq()},no(){result(false);A.nextq()},nextq(){R.i++;drawQ()},
  lplay(){L.on=!L.on;hush();drawL(L.on?"":"Paused");if(L.on)playL()},lnext(){hush();L.i=Math.min(L.it.length-1,L.i+1);L.on=true;drawL();playL()},lprev(){hush();L.i=Math.max(0,L.i-1);L.on=true;drawL();playL()},
  ksay(b){speak(K.it[K.i].zh,b);tune()},krec(b){rec(b)},kmine(){hush();clip.playbackRate=1;clip.onended=clip.onerror=null;clip.src=K.url;clip.play()},ksample:sample,knext(){if(K.i<K.it.length-1){K.i++;K.you=null;K.url="";drawK();enter()}else location.hash=R.back},
  reply(b){reply(+b.dataset.i)},tnext:askT,tretry:choices,again(){talk(T.t.id)},
  nquiz:quizN,nback:drawN,npick(b){if($(".opt.right"))return;const ok=N.o[+b.dataset.i]===N.v;$$(".run .opt").forEach((x,i)=>{if(N.o[i]===N.v)x.classList.add("right");else if(x===b)x.classList.add("wrong")});auto(numZh(N.v));const f=$(".run footer");if(ok)pop($(".opt.right"));else shake($(".opt.wrong"));f.className=ok?"good":"bad";f.innerHTML=`<div><h3 style="margin-bottom:10px">${ok?"Right":"Count the blocks of four"}</h3>${numHTML(N.v,1)}<button class="btn main wide" data-a="nquiz">Next number</button></div>`;rise();$$(".blocks div",f).forEach((e,i)=>slide(e,"0","16px",{delay:120+i*110}))},
  try(b){P.q=b.dataset.q;$("#q").value=P.q;$("#hits").innerHTML=hits(P.q);fit()},
  export(){const t=btoa(unescape(encodeURIComponent(JSON.stringify({known:[...known],favs:[...favs],srs:SRS,days,slips,reviews,mine:store.get("mine",[]),cards:[...cards],done:[...done],path,read:[...read]}))));$("#code").value=t;(navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(()=>toast("Copied. Paste it on the other phone."),()=>{$("#code").select();toast("Press copy, then paste it on the other phone.")})},
  import(){try{const o=JSON.parse(decodeURIComponent(escape(atob($("#code").value.trim()))));if(!Array.isArray(o.known))throw 0;["known","favs","srs","days","slips","reviews","mine","cards","done","path","read"].forEach(k=>{if(k in o)store.set(k,o[k])});location.reload()}catch(e){toast("That code is not complete. Copy it again from the other phone.")}}
};
document.addEventListener("click",e=>{const wd=e.target.closest(".sheet [data-w]");if(wd)return word(+wd.dataset.w);
  const b=e.target.closest("[data-a]"),row=e.target.closest(".ph");
  if(b){if(b.classList.contains("shade")&&e.target!==b)return;const p=row&&ALL().find(x=>x.id===row.dataset.id);if(A[b.dataset.a])A[b.dataset.a](b,p);return}
  if(row&&row.dataset.href)location.hash=row.dataset.href;
  const a=e.target.closest('a[href^="#"]');if(a&&a.getAttribute("href")===(location.hash||"#/"))route()});
document.addEventListener("keydown",e=>{if(e.key==="Escape"){if(!bub.hidden)tipHide();else if(helping&&prefs.innerHTML)A.help();else if(prefs.innerHTML)setshut();else if($("#show"))A.unshow();else if($(".shade"))A.shut();else if($(".run"))location.hash=R.back}if((e.key==="Enter"||e.key===" ")&&e.target.matches&&e.target.matches("[data-w]")){e.preventDefault();word(+e.target.dataset.w)}});
document.addEventListener("input",e=>{if(e.target.id==="q"){P.q=e.target.value;$("#hits").innerHTML=hits(P.q);fit()}if(e.target.id==="nin"){const v=+e.target.value.replace(/\D/g,"").slice(0,12);N.v=v;e.target.value=v?v.toLocaleString("en"):"";$("#nout").innerHTML=numHTML(v,1)}});
document.addEventListener("submit",e=>{e.preventDefault();if(e.target.id==="add"){const en=$("#aEn").value.trim(),zh=$("#aZh").value.trim();if(!isHan(zh))return toast("Type the Chinese characters in the second box.");store.set("mine",store.get("mine",[]).concat([[en,zh]]));idx=null;P.add=false;route();toast("Added.")}});
/* ───── tool tips. Rest the mouse on a button, or press and hold it on a phone. The first visit to some pages also points one thing out, once. ───── */
const tick="Tick it when you know it. It comes back later, before you forget it.",hear="Hear it";
const TIPS=[
  ['[data-a=settings]',"Settings and help"],['a[href="#/search"]',"Search in English, Chinese, pinyin, or type a number"],
  ['[data-a=side]',"Changes the lessons you see. Your progress and goal are shared."],['.week',"Each bar is one day. It fills as you reach your daily goal."],['#bar a[href="#/practise"]',"A mixed round: phrases that are due, then a few new ones"],['.today .btn.main',"Reviews what is due, then takes you to your next step"],['.here',"Your next step"],['[data-a=from]',"Moves your next step to this lesson. Nothing you know is lost."],
  ['a[href="#/prep"]',"Only the lines you need for something coming up"],['#bar a[href="#/saved"]',"Phrases you saved, and your own"],['#bar a[href="#/me"]',"Your level, daily goal and coming reviews"],
  ['.kn',"Phrases you know here, out of all of them"],['.pie',"The ring fills as you learn this topic"],
  ['.trio a[href^="#/practise"]',"Hear, build and recall phrases from here"],['.trio a[href^="#/listen"]',"Hands free, with a gap for you to repeat"],['.trio a[href^="#/speak"]',"See the tune of a phrase and your own voice over it"],
  ['.bartop a[href^="#/practise"]',"Practise just this topic"],['[data-a=say],[data-a=sayraw],[data-a=psay],[data-a=qsay],[data-a=ksay]',hear],['[data-a=know],[data-a=pknow]',tick],
  ['[data-a=py]',"Show or hide the pinyin"],['[data-a=f][data-f=new]',"Only the phrases you have not ticked"],['[data-a=card],[data-a=fav]',"Keep it in Saved"],
  ['[data-a=pslow]',"Hear it slowly"],['[data-a=psaid]',"Say it yourself and compare the tune"],['[data-a=show]',"Fill the screen with it, for a driver or waiter to read"],
  ['[data-a=krec]',"Record yourself. Your line appears over the tune."],['[data-a=kmine]',"Hear your own recording"],['[data-a=ksample]',"An example with one tone wrong"],
  ['[data-a=mins]',"Fewer minutes gives you fewer lines"],['.lin',"Points to your next level: 10 for each phrase you know, 2 for each review"],['.bars>div',"Phrases coming back for review that day"],['[data-a=goal]',"How many phrases to do each day"],['[data-a=move]',"Copy your progress to another phone"],
  ['[data-k=pinyin]',"The spelling under the Chinese"],['[data-k=tones]',"Gives each tone its own colour in the pinyin"],['[data-k=motion]',"Moving pictures and page effects"],['[data-k=tips]',"Short explanations like this one"],['[data-k=slow]',"Every phrase plays slower"],['[data-k=autoplay]',"Practice plays the sound by itself"],
  ['[data-v=online]',"Needs internet. Plays even when an iPhone is on silent."],['[data-v=device]',"Works without internet. An iPhone on silent mutes it."],['[data-k=reset]',"Back to level 1. Saved phrases stay."],['[data-k=erase]',"Removes everything, like a brand-new user"]];
const TJ=TIPS.map(t=>t[0]).join(),tipOf=t=>t&&t.closest?t.closest(TJ):null,seenEl=s=>$$(s).find(e=>{const r=e.getBoundingClientRect();return r.width&&r.bottom>0&&r.top<innerHeight&&r.right>0&&r.left<innerWidth});
const bub=$("#tip");let tipT=0,hintT=0,hideT=0,held=false,hinting="";
const seen=()=>store.get("tipseen",[]);
function tipHide(){clearTimeout(tipT);clearTimeout(hideT);if(hinting){store.set("tipseen",[...new Set([...seen(),hinting])]);hinting=""}bub.hidden=true}
function tipShow(e,html,hint){tipHide();if(!e||!e.isConnected)return;hinting=hint||"";bub.innerHTML=html;bub.className=hint?"hint":"";bub.setAttribute("role",hint?"status":"tooltip");bub.hidden=false;
  const r=e.getBoundingClientRect(),w=bub.offsetWidth,h=bub.offsetHeight,cx=Math.max(16,Math.min(innerWidth-16,(Math.max(0,r.left)+Math.min(innerWidth,r.right))/2)),up=hint?hint==="tune"||r.bottom+h+20>innerHeight:r.top-h-14>6,x=Math.max(10,Math.min(innerWidth-w-10,cx-w/2)),y=up?r.top-h-12:r.bottom+12;
  bub.classList.toggle("up",up);bub.style.left=x+"px";bub.style.top=Math.max(6,Math.min(innerHeight-h-6,y))+"px";bub.style.setProperty("--ax",Math.max(16,Math.min(w-16,cx-x))+"px");slide(bub,"0",up?"6px":"-6px",{duration:160})}
const tipFor=e=>tipShow(e,(TIPS.find(t=>e.matches(t[0]))||[])[1]||"");
const HINTS={
  "":[["next",'.here',()=>"Your next step is marked. The yellow button takes you there. You can still open any hill you like."],["side",'.swt',()=>"Everyday or Business. Tap to change the lessons. Your goal and progress are shared."],["gear",'.gear,.gearbar',()=>matchMedia("(hover:hover)").matches?"Help is in here. To see what a button does, rest the mouse on it.":"Help is in here. To see what a button does, press and hold it."]],
  m:[["trio",'.trio',()=>"Practise quizzes you. Listen is hands free. Speak shows the tune of your voice."]],
  t:[["phrase",'.ph .g',()=>"Tap a phrase to open it: word meanings, slow sound, or fill the screen to show someone."]],
  speak:[["tune",'.tone',()=>"This is how your voice should rise and fall. Tap the microphone to see yours over it."]],
  me:[["bars",'.bars',()=>"These are phrases coming back for review, day by day."]]};
function hint(){clearTimeout(hintT);if(!S.tips||prefs.innerHTML||$(".shade")||$("#show")||!bub.hidden)return;const s=seen(),n=(HINTS[(location.hash||"#/").split("/")[1]||""]||[]).find(x=>!s.includes(x[0]));if(!n)return;const e=seenEl(n[1]);if(e)tipShow(e,`<p>${n[2]()}</p><button data-a="gotit">Got it</button>`,n[0])}
const hintSoon=()=>{clearTimeout(hintT);hintT=setTimeout(hint,1000)};
document.addEventListener("pointerover",e=>{if(e.pointerType!=="mouse"||!S.tips||hinting)return;const t=tipOf(e.target);if(t&&t===tipOf(e.relatedTarget))return;clearTimeout(tipT);if(!bub.hidden)tipHide();if(t)tipT=setTimeout(()=>tipFor(t),550)});
document.addEventListener("pointerdown",e=>{held=false;if(bub.contains(e.target))return;tipHide();const t=tipOf(e.target);if(e.pointerType==="mouse"||!S.tips||!t)return;const x=e.clientX,y=e.clientY;tipT=setTimeout(()=>{held=true;tipFor(t)},480);
  const mv=v=>{if(Math.hypot(v.clientX-x,v.clientY-y)>10)end()},end=()=>{clearTimeout(tipT);removeEventListener("pointermove",mv);removeEventListener("pointerup",end);removeEventListener("pointercancel",end);if(held){clearTimeout(hideT);hideT=setTimeout(tipHide,2800)}};
  addEventListener("pointermove",mv);addEventListener("pointerup",end);addEventListener("pointercancel",end)});
document.addEventListener("click",e=>{if(held){held=false;e.preventDefault();e.stopImmediatePropagation()}},true);   // a press-and-hold explains the button and does not press it
document.addEventListener("contextmenu",e=>{if(S.tips&&matchMedia("(hover:none)").matches&&tipOf(e.target))e.preventDefault()});
document.addEventListener("focusin",e=>{if(!S.tips||hinting||!e.target.matches(":focus-visible"))return;const t=tipOf(e.target);clearTimeout(tipT);if(t)tipT=setTimeout(()=>tipFor(t),550)});
document.addEventListener("focusout",()=>{if(!hinting&&!held)tipHide()});
addEventListener("scroll",()=>{if(!bub.hidden&&!hinting)tipHide();else if(!bub.hidden){hinting="";tipHide()}},true);
window.__mt={numZh,numVal,words,ALL,DICT,W,pitch,tones,isHan,M};
if(!store.get("path",null)){savePath();if(!known.size&&(location.hash||"#/")==="#/")history.replaceState(null,"","#/start")}
apply();route();
let rz;addEventListener("resize",()=>{clearTimeout(rz);rz=setTimeout(()=>{if(!/INPUT|TEXTAREA/.test((document.activeElement||{}).tagName||""))fit()},120)});
// Works with no internet: sw.js keeps a copy of the app. Only on the website, where make_upload.sh has set the build number.
if(window.BUILD&&"serviceWorker"in navigator)navigator.serviceWorker.register("sw.js").catch(()=>{});
})();

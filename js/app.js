{
const $=s=>document.querySelector(s),app=$('#app'),esc=s=>String(s).replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`);
const store={get(k,d){try{return JSON.parse(localStorage.getItem('lt:'+k))??d}catch{return d}},set(k,v){try{localStorage.setItem('lt:'+k,JSON.stringify(v))}catch{}},del(k){try{localStorage.removeItem('lt:'+k)}catch{}}};
const pref=store.get('pref',{ex:'ioe',g:3});let T=null,tick=0,sel=null;
const CARP='<svg viewBox="0 0 60 30" aria-hidden="true"><path d="M16 15C8 10 6 4 0 3C3 11 3 19 0 27C6 26 8 20 16 15Z" fill="#ff8a3c"/><path d="M12 15C22 1 44 2 58 15C44 28 22 29 12 15Z" fill="#f4512c"/><circle cx="48" cy="12" r="3.4" fill="#fff"/><circle cx="49" cy="12" r="1.7"/></svg>';
const save=()=>T&&!T.done&&store.set('cur',T);
const show=(html,top=true)=>{app.innerHTML=html;if(top)scrollTo(0,0)};
const stop=()=>{clearInterval(tick);self.speechSynthesis?.cancel()};
const fmt=s=>`${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`;
const day=t=>new Date(t).toLocaleDateString('vi-VN');

const doneMap=()=>store.get('done',{}),keyOf=(ex,g,rd,no)=>[ex,g,rd,no].join('/');
const tally=(D,ex,g,R)=>range(1,R.sets).filter(n=>D[keyOf(ex,g,R.id,n)]).length;
function home(){stop();T=null;const E=EXAMS[pref.ex],Rs=E.rounds(pref.g),R=roundOf(pref.ex,pref.g,pref.rd),cur=store.get('cur',null),D=doneMap(),n=count(R),ok=tally(D,pref.ex,pref.g,R);
 const isCur=no=>cur&&cur.part==='all'&&cur.no===no&&cur.ex===pref.ex&&cur.g===pref.g&&cur.rd===R.id,next=range(1,R.sets).find(x=>!D[keyOf(pref.ex,pref.g,R.id,x)])||1;
 const H=store.get('hist',[]),prac=id=>H.filter(h=>h.ex===pref.ex&&h.g===pref.g&&h.pid===id).length;
 const sets=ex=>EXAMS[ex].rounds(pref.g).reduce((a,x)=>a+x.sets,0);
 show(`${cur?`<div class="resume">Em đang làm dở ${esc(cur.no?`đề ${cur.no}, `:'')}${esc(EXAMS[cur.ex]?.name??'')} lớp ${esc(cur.g)}.<button id="cont">Làm tiếp</button><button id="drop">Bỏ bài này</button></div>`:''}
 <section class="hero"><div><div class="pick"><h1>Luyện thi vượt Vũ Môn</h1>
 <fieldset><legend>Lớp</legend><div class="opts">${[1,2,3,4,5].map(g=>`<button data-g="${g}" aria-pressed="${g===pref.g}">Lớp ${g}</button>`).join('')}</div></fieldset>
 <fieldset><legend>Kỳ thi</legend><div class="opts">${Object.entries(EXAMS).map(([k,e])=>`<button data-ex="${k}" aria-pressed="${k===pref.ex}">${e.name} <small>${sets(k)} đề</small></button>`).join('')}</div></fieldset>
 ${Rs.length>1?`<fieldset><legend>Vòng thi</legend><div class="opts">${Rs.map(x=>`<button data-rd="${x.id}" aria-pressed="${x.id===R.id}">${x.name}</button>`).join('')}</div></fieldset>`:''}
 <p><b>${n} câu, ${R.mins} phút, tối đa ${n*R.pt} điểm.</b> ${R.fmt[0].toUpperCase()+R.fmt.slice(1)}.</p>
 <div class="go"><button class="big" data-no="${next}">Làm đề ${next}</button></div></div>
 ${$('#hero').innerHTML}</div></section>
 <section class="band"><h2>${E.name} lớp ${pref.g}${Rs.length>1?`, ${R.name.toLowerCase()}`:''}: đã làm ${ok}/${R.sets} đề</h2>
 <div class="sets">${range(1,R.sets).map(x=>{const d=D[keyOf(pref.ex,pref.g,R.id,x)];return`<button data-no="${x}" class="${d?'fin':isCur(x)?'mid':''}"><b>Đề ${x}</b><span>${d?`✓ ${d.best}/${d.max}đ`:isCur(x)?'Đang làm dở':'Chưa làm'}</span></button>`}).join('')}</div>
 <p>Đề cùng số luôn giống nhau trên mọi máy, nên cả nhóm có thể làm chung. Điểm trên ô là điểm cao nhất của em.</p></section>
 <section class="band"><h2>Khối lượng học lớp ${pref.g}</h2><div class="rows">${Object.entries(EXAMS).flatMap(([k,e])=>e.rounds(pref.g).map((x,i,a)=>{const c=tally(D,k,pref.g,x);return`<div><span>${e.name}${a.length>1?`, ${x.name.toLowerCase()}`:''}</span><i><u style="width:${c/x.sets*100}%"></u></i><span>${c}/${x.sets}</span></div>`})).join('')}</div></section>
 <section class="band"><h2>Luyện từng phần ${E.name}</h2><p>Tối đa 10 câu mỗi lượt, không tính giờ, xem đáp án ngay sau từng câu.</p><div class="parts">${R.secs.map(x=>`<button data-part="${x[0]}">${x[1]}<small>${prac(x[0])?`Đã luyện ${prac(x[0])} lượt`:'Chưa luyện'}</small></button>`).join('')}</div></section>`,false);
 $('#scales').innerHTML=[0,1,2,3,4,5,6].map(i=>[-2,-1,0,1].map(j=>`<path d="M${58+i*20+(j&1?10:0)} ${j*17-2}q16 9 0 18"/>`).join('')).join('')}

function start(part,no,qs,label){const R=roundOf(pref.ex,pref.g,pref.rd),full=part==='all',go=()=>{
 T={ex:pref.ex,g:pref.g,rd:R.id,part,no:full?no:0,label:label||'',i:0,pt:R.pt,left:full?R.mins*60:0,used:0,qs:qs||buildTest(pref.ex,pref.g,R.id,part,full?String(no):String(Math.random()))};T.v=T.qs.map(()=>null);T.seen=T.qs.map(()=>false);save();run()};
 const cur=store.get('cur',null);if(full&&cur&&cur.no===no&&cur.ex===pref.ex&&cur.g===pref.g&&cur.rd===R.id){T=cur;return run()}
 cur&&!T?ask('Em còn một bài làm dở. Bắt đầu bài mới sẽ bỏ bài đó.','Bắt đầu bài mới',go):go()}
function run(){stop();sel=null;let last=Date.now();
 tick=setInterval(()=>{const d=Math.floor((Date.now()-last)/1000);if(!d)return;last+=d*1000;T.used+=d;if(T.part==='all'){T.left=Math.max(0,T.left-d);const c=$('#clock');if(c)c.textContent=fmt(T.left);if(!T.left)return finish()}if(T.used%5===0)save()},500);
 draw(true)}

function answers(q,v,lock){const dis=lock?' disabled':'';
 if(q.t==='mc')return`<div class="ans">${q.opts.map((o,i)=>`<button class="ch${lock?(i===q.a?' ok':i===v?' no':''):''}" data-c="${i}" aria-pressed="${v===i}"${dis}>${esc(o)}</button>`).join('')}</div>`;
 if(q.t==='fill')return`<div class="ans"><input id="fill" aria-label="Câu trả lời" placeholder="${q.num?'Nhập đáp số':'Nhập câu trả lời'}" ${q.num?'inputmode="numeric"':''} autocomplete="off" autocapitalize="off" spellcheck="false" value="${esc(v??'')}"${dis}></div>`;
 if(q.t==='order'){const u=v||[];return`<div class="ans"><div class="toks to" aria-label="Câu của em">${u.map((i,k)=>`<button data-back="${k}"${dis}>${esc(q.toks[i])}</button>`).join('')||'Chạm vào các từ bên dưới theo thứ tự đúng.'}</div><div class="toks">${q.toks.map((t,i)=>`<button data-tok="${i}"${lock||u.includes(i)?' disabled':''}>${esc(t)}</button>`).join('')}</div></div>`}
 if(q.t==='sort'){const m=v||[];return`<div class="sort">${q.toks.map((t,i)=>`<div class="${lock?(m[i]===q.a[i]?'ok':'no'):''}"><b>${esc(t)}</b>${q.G.map((x,j)=>`<button data-s="${i}" data-j="${j}" aria-pressed="${m[i]===j}"${dis}>${esc(x)}</button>`).join('')}</div>`).join('')}</div>`}
 const m=v||q.L.map(()=>null);return`<div class="ans two"><div class="col">${q.L.map((t,i)=>`<button class="ch${lock?(m[i]===q.a[i]?' ok':' no'):''}" data-l="${i}" aria-pressed="${sel===i}"${dis}><em>${i+1}</em>${esc(t)}</button>`).join('')}</div><div class="col">${q.R.map((t,j)=>`<button class="ch" data-r="${j}"${dis}><em>${m.indexOf(j)>=0?m.indexOf(j)+1:''}</em>${esc(t)}</button>`).join('')}</div></div>${lock?'':'<p>Chạm một ô bên trái, rồi chạm ô phù hợp bên phải.</p>'}`}

function draw(top){const q=T.qs[T.i],v=T.v[T.i],full=T.part==='all',lock=!full&&T.seen[T.i],n=T.qs.length,done=T.qs.filter((q,i)=>!blank(q,T.v[i])).length,ok=lock&&isRight(q,v);
 show(`<div class="bar"><div><span>${full?`Đề ${T.no}, câu`:'Câu'} ${T.i+1}/${n}</span>${full?`<b id="clock" aria-label="Thời gian còn lại">${fmt(T.left)}</b>`:`<span>${esc(T.label||'Luyện từng phần')}</span>`}<button id="submit">Nộp bài</button></div><div class="river"><i style="width:${done/n*100}%"></i><span style="position:absolute;left:${3+done/n*94}%;bottom:0">${CARP}</span></div></div>
 <section class="quiz"><p class="sec">${esc(q.sec)}</p>${q.pass?`<div class="pass">${esc(q.pass)}</div>`:''}<h1 class="q" tabindex="-1">${esc(q.q)}</h1>${q.q2?q.hide&&!lock?`<details class="q2"><summary>Xem bản tiếng Việt</summary>${esc(q.q2)}</details>`:`<p class="q2">${esc(q.q2)}</p>`:''}${q.pic?`<div class="pic" aria-hidden="true">${q.pic}</div>`:''}${q.fig?`<div class="fig">${q.fig}</div>`:''}
 ${q.say?`<div class="row"><button class="big" id="say">Nghe</button><button class="ghost" id="slow">Nghe chậm</button><button class="ghost" id="text">Không nghe được? Hiện lời đọc</button></div><p id="said" role="status"></p>`:''}
 ${answers(q,v,lock)}
 ${lock?`<div class="fb${ok?'':' no'}" role="status"><b>${ok?'Đúng rồi!':'Chưa đúng. Đáp án: '+esc(right(q))}</b>${esc(q.ex)}</div>`:''}
 <div class="row">${T.i?'<button class="ghost" id="prev">Câu trước</button>':''}${!full&&!lock?'<button class="big" id="check">Kiểm tra</button>':T.i<n-1?'<button class="big" id="next">Câu tiếp</button>':'<button class="big" id="submit2">Nộp bài</button>'}</div>
 <div class="map" aria-label="Danh sách câu">${T.qs.map((x,i)=>`<button data-go="${i}" class="${blank(x,T.v[i])?'':'done'}"${i===T.i?' aria-current="true"':''} aria-label="Câu ${i+1}">${i+1}</button>`).join('')}</div></section>`,top);
 if(top)$('#fill')&&matchMedia('(pointer:fine)').matches?$('#fill').focus():$('.q').focus({preventScroll:true})}

const right=q=>q.t==='mc'?q.opts[q.a]:q.t==='fill'?q.a[0]:q.t==='order'?q.a:q.t==='sort'?q.toks.map((t,i)=>`${t} - ${q.G[q.a[i]]}`).join('; '):q.L.map((l,i)=>`${l} - ${q.R[q.a[i]]}`).join('; ');
const given=(q,v)=>blank(q,v)?'chưa làm':q.t==='mc'?q.opts[v]:q.t==='fill'?v:q.t==='order'?v.map(i=>q.toks[i]).join(' '):q.t==='sort'?q.toks.map((t,i)=>`${t} - ${q.G[v[i]]??'?'}`).join('; '):q.L.map((l,i)=>`${l} - ${q.R[v[i]]??'?'}`).join('; ');
function speak(rate){const q=T.qs[T.i],S=self.speechSynthesis,msg=t=>{const e=$('#said');if(e)e.textContent=t};
 if(!S||!self.SpeechSynthesisUtterance)return msg('Trình duyệt này không có giọng đọc. Em bấm "Hiện lời đọc" nhé.');
 S.cancel();const u=new SpeechSynthesisUtterance(q.say),vs=S.getVoices();u.lang='en-US';u.voice=vs.find(x=>x.lang==='en-US')||vs.find(x=>x.lang.startsWith('en'))||null;u.rate=rate;let on=false;u.onstart=()=>{on=true;msg('')};S.speak(u);
 setTimeout(()=>{if(!on&&T&&T.qs[T.i]===q)msg('Chưa nghe thấy gì? Kiểm tra loa, hoặc bấm "Hiện lời đọc".')},2500)}
function ask(text,yes,fn){const d=document.createElement('dialog');d.innerHTML=`<p>${esc(text)}</p><div class="row"><button class="big">${esc(yes)}</button><button class="ghost">Quay lại</button></div>`;document.body.append(d);const[a,b]=d.querySelectorAll('button');a.onclick=()=>{d.close();fn()};b.onclick=()=>d.close();d.onclose=()=>d.remove();d.showModal()}
function submit(){const m=T.qs.filter((q,i)=>blank(q,T.v[i])).length;m?ask(`Em còn ${m} câu chưa làm. Nộp bài luôn không?`,'Nộp bài',finish):finish()}

function finish(){if(!T||T.done)return;stop();document.querySelector('dialog')?.close();T.done=true;store.del('cur');
 const E=EXAMS[T.ex],R=roundOf(T.ex,T.g,T.rd),pt=T.pt||10,res=T.qs.map((q,i)=>isRight(q,T.v[i])),ok=res.filter(Boolean).length,n=T.qs.length;
 const key=q=>q.t+q.q+(q.say||'')+(q.fig||'')+(q.opts||q.L||q.toks||[]).slice().sort();let W=store.get('wrong',[]);
 T.qs.forEach((q,i)=>{W=W.filter(x=>key(x)!==key(q));if(!res[i])W.unshift({...q,from:E.name})});store.set('wrong',W.slice(0,80));
 store.set('hist',[{at:Date.now(),pid:T.part,ex:T.ex,g:T.g,part:T.label||(T.part==='all'?`${T.no?`Đề ${T.no}`:'Thi thử'}${E.rounds(T.g).length>1?`, ${R.name.toLowerCase()}`:''}`:R.secs.find(s=>s[0]===T.part)?.[1]||''),ok,n,used:T.used},...store.get('hist',[])].slice(0,200));
 if(T.part==='all'&&T.no){const D=doneMap(),k=keyOf(T.ex,T.g,R.id,T.no),o=D[k];D[k]={best:Math.max(o?.best||0,ok*pt),max:n*pt,times:(o?.times||0)+1,at:Date.now()};store.set('done',D)}
 const by={},list=w=>T.qs.map((q,i)=>res[i]===w?review(q,i+1,res[i],given(q,T.v[i])):'').join('');T.qs.forEach((q,i)=>{const b=by[q.sec]??=[0,0];b[1]++;if(res[i])b[0]++});const p=ok/n;
 show(`<section class="score"><div><h1 tabindex="-1">${T.part==='all'?`${ok*pt}/${n*pt} điểm`:`Đúng ${ok}/${n} câu`}</h1><p>${p>=.9?'Xuất sắc! Cá chép đã vượt Vũ Môn.':p>=.7?'Rất tốt! Chỉ còn một chút nữa thôi.':p>=.5?'Khá rồi. Em xem lại các câu sai bên dưới nhé.':'Không sao cả. Xem lời giải rồi thử lại lần nữa nhé.'}</p><p>${T.part==='all'?`Đúng ${ok}/${n} câu. `:''}Thời gian làm: ${fmt(T.used)}.${T.no?` Đề ${T.no}, ${E.name} lớp ${T.g}.`:''}</p></div></section>
 <section class="quiz"><div class="rows">${Object.entries(by).map(([k,[a,b]])=>`<div><span>${esc(k)}</span><i><u style="width:${a/b*100}%"></u></i><span>${a}/${b}</span></div>`).join('')}</div>
 <div class="row"><button class="big" id="again">${T.no?`Làm đề ${T.no%R.sets+1}`:'Luyện tiếp'}</button>${T.no?'<button class="ghost" id="same">Làm lại đề này</button>':''}${ok<n?'<button class="ghost" id="redo">Làm lại câu sai</button>':''}<button class="ghost" id="back">Về trang đầu</button></div>
 ${ok<n?`<h2>${n-ok} câu cần xem lại</h2>`:''}${list(false)}${ok?`<details><summary>Xem ${ok} câu làm đúng</summary>${list(true)}</details>`:''}</section>`);$('.score h1').focus({preventScroll:true})}
const review=(q,i,ok,g)=>`<div class="rev">${q.pass?`<p class="q2">${esc(q.pass)}</p>`:''}<p><b>Câu ${i}.</b> ${esc(q.q)}</p>${q.q2?`<p class="q2">${esc(q.q2)}</p>`:''}${q.pic?`<p style="font-size:44px">${q.pic}</p>`:''}${q.fig?`<div class="fig">${q.fig}</div>`:''}${g==null?'':`<p class="${ok?'good':'bad'}">Em trả lời: ${esc(g)}${ok?' (đúng)':' (chưa đúng)'}</p>`}${ok?'':`<p class="good">Đáp án: ${esc(right(q))}</p>`}<p>${esc(q.ex)}</p></div>`;
function wrong(){stop();T=null;const W=store.get('wrong',[]);show(`<section class="score"><div><h1>Sổ câu sai</h1><p>${W.length?`Có ${W.length} câu cần ôn. Làm đúng câu nào, câu đó sẽ rời khỏi sổ.`:'Chưa có câu nào. Các câu em làm sai sẽ tự lưu vào đây.'}</p></div></section><section class="quiz"><div class="row" style="margin-top:0">${W.length?'<button class="big" id="fix">Ôn 10 câu</button>':''}<button class="ghost" id="back">Về trang đầu</button></div>${W.length?'<h2>Các câu gần nhất</h2>':''}${W.slice(0,20).map((q,i)=>`<div class="rev"><p><b>${esc(q.from)}, ${esc(q.sec)}.</b> ${esc(q.q)}</p></div>`).join('')}</section>`)}
function hist(){stop();T=null;const H=store.get('hist',[]);show(`<section class="score"><div><h1>Kết quả đã làm</h1><p>${H.length?`${H.length} bài gần nhất trên máy này.`:'Em chưa làm bài nào. Kết quả sẽ được lưu trên máy này.'}</p></div></section><section class="quiz"><div class="rows">${H.map(h=>`<div><span>${day(h.at)}, ${esc(EXAMS[h.ex]?.name??'')} lớp ${esc(h.g)}<br><small>${esc(h.part)}, ${fmt(h.used)}</small></span><i><u style="width:${h.ok/h.n*100}%"></u></i><span>${h.ok}/${h.n}</span></div>`).join('')}</div><div class="row"><button class="ghost" id="back">Về trang đầu</button></div></section>`)}
const redo=qs=>start('again',0,JSON.parse(JSON.stringify(qs)),'Ôn câu sai');
const go=i=>{sel=null;self.speechSynthesis?.cancel();T.i=i;save();draw(true)};
const check=()=>{if(blank(T.qs[T.i],T.v[T.i]))return;T.seen[T.i]=true;save();draw(false);$('#next,#submit2')?.focus({preventScroll:true});$('.fb')?.scrollIntoView({block:'nearest'})};
const leave=fn=>T&&!T.done?ask('Em đang làm bài. Bài sẽ được lưu để làm tiếp sau.','Rời bài',()=>{save();fn()}):fn();

document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset,id=b.id,q=T&&!T.done&&T.qs[T.i];
 if(id==='toWrong')return leave(wrong);if(id==='toHist')return leave(hist);if(id==='back')return home();
 if(d.ex){pref.ex=d.ex;store.set('pref',pref);history.replaceState(null,'','#'+d.ex);home();return $(`[data-ex=${d.ex}]`).focus({preventScroll:true})}
 if(d.g){pref.g=+d.g;store.set('pref',pref);home();return $(`[data-g="${d.g}"]`).focus({preventScroll:true})}
 if(d.rd){pref.rd=d.rd;store.set('pref',pref);home();return $(`[data-rd=${d.rd}]`).focus({preventScroll:true})}
 if(d.no)return start('all',+d.no);if(d.part)return start(d.part,0,null,roundOf(pref.ex,pref.g,pref.rd).secs.find(s=>s[0]===d.part)[1]);
 if(id==='cont'){T=store.get('cur',null);return T?run():home()}if(id==='drop'){store.del('cur');return home()}
 if(id==='fix')return redo(store.get('wrong',[]).slice(0,10));if(id==='redo')return redo(T.qs.filter((q,i)=>!isRight(q,T.v[i])));
 if(id==='again'){if(T.part==='again')return home();const R=roundOf(T.ex,T.g,T.rd);pref.ex=T.ex;pref.g=T.g;pref.rd=T.rd;return start(T.part,T.no%R.sets+1,null,T.label)}if(id==='same'){pref.ex=T.ex;pref.g=T.g;pref.rd=T.rd;return start('all',T.no)}
 if(!q)return;
 if(id==='say')return speak(.9);if(id==='slow')return speak(.55);if(id==='text'){$('#said').textContent='Lời đọc: '+q.say;return}
 if(id==='prev')return go(T.i-1);if(id==='next')return go(T.i+1);if(d.go)return go(+d.go);if(id==='check')return check();if(id==='submit'||id==='submit2')return submit();
 let f='';
 if(d.c){T.v[T.i]=+d.c;if(T.part==='all'&&T.ex==='ioe'&&T.i<T.qs.length-1){const at=T.i;save();draw(false);return setTimeout(()=>{if(T&&!T.done&&T.i===at)go(at+1)},180)}f=`[data-c="${d.c}"]`}
 else if(d.tok){(T.v[T.i]??=[]).push(+d.tok);f='[data-tok]:not(:disabled)'}
 else if(d.back){T.v[T.i].splice(+d.back,1);f='[data-tok]:not(:disabled)'}
 else if(d.s){(T.v[T.i]??=q.toks.map(()=>null))[+d.s]=+d.j;f=`[data-s="${d.s}"][data-j="${d.j}"]`}
 else if(d.l){sel=+d.l;f=`[data-l="${d.l}"]`}
 else if(d.r){if(sel==null)return;const m=T.v[T.i]??=q.L.map(()=>null),j=+d.r,o=m.indexOf(j);if(o>=0)m[o]=null;m[sel]=j;const nx=m.findIndex(x=>x==null);sel=nx<0?null:nx;f=nx<0?'#check,#next,#submit2':`[data-l="${nx}"]`}
 else return;
 save();draw(false);$(f)?.focus({preventScroll:true})});
document.addEventListener('input',e=>{if(e.target.id==='fill'&&T){T.v[T.i]=e.target.value;save();$(`[data-go="${T.i}"]`)?.classList.toggle('done',!!e.target.value.trim())}});
document.addEventListener('keydown',e=>{if(e.key!=='Enter'||e.isComposing)return;if(e.target.id==='fill'){e.preventDefault();$('#check,#next')?.click()}});
$('#home').onclick=e=>{e.preventDefault();leave(home)};
const hash=()=>{const h=location.hash.slice(1);if(EXAMS[h]){pref.ex=h;return true}};
addEventListener('hashchange',()=>{if(hash()&&!T)home()});addEventListener('pagehide',save);
self.speechSynthesis?.getVoices();hash();home();
}

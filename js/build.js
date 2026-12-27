// Ghép câu hỏi từ các ngân hàng thành một đề. Cùng mã đề + cùng lớp + cùng kỳ thi = cùng một đề.
function rng(seed){let h=2166136261;for(const c of seed){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}
  const f=()=>{h=h+0x6D2B79F5|0;let t=Math.imul(h^h>>>15,1|h);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
  const r=(a,b)=>a+Math.floor(f()*(b-a+1));
  r.pick=a=>a[r(0,a.length-1)];
  r.mix=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=r(0,i);[a[i],a[j]]=[a[j],a[i]]}return a};
  return r}
const lines=s=>s.trim().split('\n').map(l=>l.split('|')), pairs=s=>s.split(',').map(l=>l.split('|'));
const mc=(r,q,right,wrong,ex,more)=>{const opts=r.mix([right,...wrong]);return{t:'mc',q,opts,a:opts.indexOf(right),ex,...more}};
const order=(r,s,q)=>{const k=s.split(' ');let toks=r.mix(k),n=0;while(toks.join(' ')===s&&n++<9)toks=r.mix(k);return{t:'order',q,toks,a:s,ex:`Câu đúng: ${s}`}};
const match=(r,q,ps)=>{const R=r.mix(ps.map(p=>p[1]));return{t:'match',q,L:ps.map(p=>p[0]),R,a:ps.map(p=>R.indexOf(p[1])),ex:ps.map(p=>`${p[0]} = ${p[1]}`).join('; ')}};

const span=(g,back)=>range(Math.max(1,g-back),g);
const enWords=(g,back=0)=>span(g,back).flatMap(k=>Object.entries(EN[k].words).flatMap(([t,s])=>pairs(s).map(([en,vi,pic])=>({en,vi,pic,t:k+t,topic:t,k}))));
const sents=(g,r,part)=>r.mix(span(g,2).flatMap(k=>EN[k].sent.split(';')).filter((s,i)=>part==null||i%2===part));
// lấy đủ n câu không trùng nhau trong cùng một phần
const fill=(n,f)=>{const out=[],seen=new Set;for(let i=0;out.length<n&&i<n*30;i++){const q=f(i);if(!q)continue;const k=q.t+q.q+(q.say||'')+(q.L||q.toks||(q.t==='mc'?q.opts:[])).slice().sort();if(!seen.has(k)){seen.add(k);out.push(q)}}return out};
const S={ // mỗi phần: (lớp, r, số câu) -> danh sách câu hỏi
 listen(g,r,n){const w=enWords(g,2),a=r.mix(w).slice(0,Math.ceil(n/2)).map(x=>mc(r,'Nghe và chọn từ em nghe được.',x.en,r.mix(w.filter(y=>y.t===x.t&&y!==x)).slice(0,3).map(y=>y.en),`"${x.en}" nghĩa là ${x.vi}.`,{say:x.en}));
  const b=sents(g,r,r.k).slice(0,n-a.length).map(s=>{const k=s.split(' '),c=k.map((x,i)=>i).filter(i=>i>0&&k[i].replace(/\W/g,'').length>2),i=r.pick(c),word=k[i].replace(/[^\w']/g,'');k[i]=k[i].replace(word,'_____');return{t:'fill',q:`Nghe và điền từ còn thiếu: ${k.join(' ')}`,a:[word],ex:`Câu đầy đủ: ${s}`,say:s}});
  return[...a,...b]},
 vocab(g,r,n){const w=enWords(g,2),one1=w.filter(x=>x.en.length>2&&!x.en.includes(' '));let pool=[];const one=()=>(pool.length?pool:pool=r.mix(w)).pop(),kinds=['mean','rev','miss','odd','mean','rev','miss','match'];
  return fill(n,i=>{const k=kinds[i%8],x=one(),near=r.mix(w.filter(y=>y!==x&&y.t===x.t)).slice(0,3);
   if(k==='mean')return x.pic&&r(0,1)?mc(r,'Look and choose. Nhìn hình và chọn từ đúng.',x.en,near.map(y=>y.en),`"${x.en}" nghĩa là ${x.vi}.`,{pic:x.pic}):mc(r,`"${x.en}" nghĩa là gì?`,x.vi,near.map(y=>y.vi),`"${x.en}" nghĩa là ${x.vi}.`);
   if(k==='rev')return mc(r,`Từ tiếng Anh nào nghĩa là "${x.vi}"?`,x.en,near.map(y=>y.en),`"${x.en}" nghĩa là ${x.vi}.`);
   if(k==='miss'){const y=r.pick(one1),L=[...y.en],m=r.mix(L.map((_,i)=>i).slice(1)).slice(0,L.length>6?3:L.length>4?2:1);
    return{t:'fill',q:`Viết từ đầy đủ: ${L.map((c,i)=>m.includes(i)?'_':c).join(' ')}   (${y.vi})`,a:[y.en],ex:`Từ đúng là "${y.en}": ${y.vi}.`}}
   if(k==='odd'){const ts=r.mix(Object.keys(EN[x.k].words)).slice(0,2),A=r.mix(w.filter(y=>y.t===x.k+ts[0])).slice(0,3),B=r.pick(w.filter(y=>y.t===x.k+ts[1]));
    return mc(r,'Odd one out. Chọn từ khác nhóm với các từ còn lại.',B.en,A.map(y=>y.en),`"${B.en}" (${B.vi}) khác nhóm; các từ còn lại thuộc nhóm ${ts[0]}.`)}
   return match(r,'Nối từ tiếng Anh với nghĩa tiếng Việt.',r.mix(w).slice(0,4).map(y=>[y.en,y.vi]))})},
 grammar(g,r,n){const own=r.mix(span(g,2).flatMap(k=>lines(EN[k].gram))),T=GRAM.filter(t=>t[0]<=g&&t[1]>=g);
  return fill(n,i=>{if(i%2===0&&own.length){const l=own.pop();return mc(r,l[0].replace('___','_____'),l[1],l.slice(2,5),l[5])}
   const[q,a,x,ex]=r.pick(T)[2](r);return mc(r,q.replace('___','_____'),a,x,ex)})},
 enOrder:(g,r,n)=>sents(g,r,r.k==null?null:1-r.k).slice(0,n).map(s=>order(r,s,'Sắp xếp các từ thành câu đúng.')),
 read(g,r,n){return r.mix(span(g,1).flatMap(k=>EN[k].read)).flatMap(([p,...qs])=>qs.map(q=>{const l=q.split('|');return mc(r,l[0],l[1],l.slice(2),'Đọc lại đoạn văn để tìm ý trả lời.',{pass:p})})).slice(0,n)},
 vnChoice(g,r,n){const kind=k=>{ // trắc nghiệm: từ và câu, đồng nghĩa - trái nghĩa, chính tả
   if(k===1){const i=r(0,1),all=pairs(i?VN[g].ant:VN[g].syn),p=r.pick(all),w=i?'trái nghĩa':'đồng nghĩa',bad=all.filter(x=>x[0]!==p[0]&&!related(g,p,x[1]));return mc(r,`Từ nào ${w} với từ "${p[0]}"?`,p[1],r.mix([...new Set(bad.map(x=>x[1]))]).slice(0,3),`"${p[0]}" ${w} với "${p[1]}".`)}
   if(k===2){const l=r.pick(VN[g].spell.split(';')).split('|');const q=mc(r,'Từ nào viết đúng chính tả?',l[0],l.slice(1),`Viết đúng là "${l[0]}".`);return q}
   const l=r.pick(lines(VN[g].mc));return mc(r,l[0],l[1],l.slice(2,5),l[5])};
  return fill(n,i=>kind([0,1,2,0][i%4]))},
 vnFill(g,r,n){const all=provs(g);return fill(n,()=>{const l=r.pick(all),full=l[0].replace('___',l[1]),k=full.split(' '),i=r(0,2)?k.length-1:r(1,k.length-1),w=k[i].replace(/,/g,'');k[i]=k[i].replace(w,'_____');return{t:'fill',q:`Điền tiếng còn thiếu: "${k.join(' ')}"`,a:w==='rạng'?['rạng','sáng']:[w],ex:`Câu đầy đủ: "${full}". ${l[2]}`}})},
 vnOrder(g,r,n){const all=[...VN[g].sent.split(';'),...provs(g).map(l=>l[0].replace('___',l[1])).filter(s=>s.split(' ').length>3)];return[...new Set(r.mix(all))].slice(0,n).map(s=>order(r,s,'Sắp xếp các tiếng thành câu đúng.'))},
 vnMatch(g,r,n){const half=[...new Set(provs(g).map(l=>l[0].replace('___',l[1])).filter(s=>s.split(',').length===2))].map(s=>s.split(', '));
  return fill(n,i=>{const k=i%3;if(k===2)return match(r,'Nối hai vế thành câu tục ngữ đúng.',r.mix(half).slice(0,4));
   const q=match(r,k?'Nối các từ trái nghĩa với nhau.':'Nối các từ đồng nghĩa với nhau.',apart(g,r.mix(pairs(k?VN[g].ant:VN[g].syn))));if(k)q.ex=q.ex.replaceAll('=','trái nghĩa với');return q})},
 vnSort(g,r,n){const all=VN[g].sort.concat(g>1?VN[g-1].sort:[]);return fill(n,i=>{const G=all[(i+(r.o??=r(0,99)))%all.length].split('|').map(x=>{const[a,b]=x.split(':');return[a,r.mix(b.split(',')).slice(0,3)]}),it=r.mix(G.flatMap(([a,b],j)=>b.map(w=>[w,j])));
   return{t:'sort',q:`Xếp các từ vào đúng nhóm: ${G[0][0]} / ${G[1][0]}`,G:G.map(x=>x[0]),toks:it.map(x=>x[0]),a:it.map(x=>x[1]),ex:G.map(x=>`${x[0]}: ${x[1].join(', ')}`).join('. ')+'.'}})}
};
const provs=g=>{const m=new Map;span(g,1).forEach(k=>lines(VN[k].prov).forEach(l=>m.set(l[0],l)));return[...m.values()]};
// tránh phương án nhiễu cũng đúng nghĩa: hai từ có liên hệ nếu cùng xuất hiện trong một cặp ở bất kì lớp nào
let REL;const rel=w=>{REL??=Object.values(VN).flatMap(v=>[...pairs(v.syn),...pairs(v.ant)]);return new Set(REL.filter(p=>p.includes(w)).flat())};
const related=(g,p,w)=>{const a=new Set([...rel(p[0]),...rel(p[1])]);return[...rel(w)].some(x=>a.has(x))};
const apart=(g,ps)=>{const out=[];for(const p of ps)if(out.length<4&&!out.some(o=>related(g,o,p[0])||related(g,o,p[1])))out.push(p);return out};
function near(r,a){const c=new Set;for(const d of r.mix([1,-1,2,-2,10,-10,5,-3,3,4]))if(a+d>=0&&(Math.abs(d)<a||a<4)&&c.size<3)c.add(a+d);return[...c].map(String)}
function mathSec(topic,g,r,n,{en,hard=0,choice,hide}={}){const at=k=>r.mix(MATH.filter(m=>m[0]===topic&&m[1]<=k&&m[2]>=k)),mk=(m,k)=>{const[e,v,a,ex,fig]=m[3](k,r),q={q:en?e:v,q2:en?v:'',hide,fig};return choice?mc(r,q.q,String(a),near(r,a),ex,{q2:q.q2,fig}):{t:'fill',num:1,...q,a:[String(a)],ex}};
 const T=at(g),out=[],up=g<5?hard:0,add=(m,k)=>{const q=mk(m,k);if(out.some(o=>o.q===q.q&&o.fig===q.fig))return;out.push(q)};
 for(let i=0;out.length<n-up&&i<400;i++)add(T[i%T.length],g);const U=up?at(g+1):[];for(let i=0;out.length<n&&i<400;i++)add(U[i%U.length],g+1);
 return out}
const mathSecs=(n,o)=>Object.keys(TOPICS).map(k=>[k,o&&o.en?`${TOPICS[k][1]} (${TOPICS[k][0]})`:TOPICS[k][1],n,(g,r,m)=>mathSec(k,g,r,m,o)]);
const imo=[{id:'loai',name:'Vòng loại',mins:60,pt:4,sets:20,fmt:'trắc nghiệm 4 đáp án, đề song ngữ Anh - Việt',secs:mathSecs(5,{en:1,choice:1})},
 {id:'qg',name:'Vòng quốc gia',mins:90,pt:4,sets:20,fmt:'tự điền đáp số, đề tiếng Anh (bấm để xem tiếng Việt khi cần)',secs:mathSecs(5,{en:1,hard:1,hide:1})},
 {id:'qt',name:'Vòng quốc tế',mins:120,pt:5,sets:20,fmt:'tự điền đáp số, đề tiếng Anh (bấm để xem tiếng Việt khi cần)',secs:mathSecs(6,{en:1,hard:2,hide:1})}];
const ioe=(a,b,c,d,e)=>[['listen','Nghe',a,S.listen],['vocab','Từ vựng',b,S.vocab],['grammar','Ngữ pháp',c,S.grammar],['enorder','Sắp xếp câu',d,S.enOrder],['read','Đọc hiểu',e,S.read]];
const EXAMS={
 ioe:{name:'IOE',full:'Tiếng Anh IOE',rounds:g=>[{id:'thi',name:'Bài thi các cấp',mins:30,pt:10,sets:10,fmt:'10 điểm mỗi câu, sai không trừ điểm',secs:g<3?ioe(20,44,22,8,6):ioe(40,80,50,24,6)}]},
 timo:{name:'TIMO',full:'Toán quốc tế TIMO',rounds:()=>imo},
 hkimo:{name:'HKIMO',full:'Toán quốc tế HKIMO',rounds:()=>imo},
 tntv:{name:'Trạng Nguyên',full:'Trạng Nguyên Tiếng Việt',rounds:()=>[{id:'thi',name:'Bài thi các vòng',mins:30,pt:10,sets:10,fmt:'10 điểm mỗi câu',secs:[['tn','Trắc nghiệm',14,S.vnChoice],['dien','Điền từ',6,S.vnFill],['sx','Sắp xếp',4,S.vnOrder],['gc','Ghép cặp',4,S.vnMatch],['pn','Phân nhóm',2,S.vnSort]]}]},
 toan:{name:'ViOlympic Toán',full:'ViOlympic Toán tiếng Việt',rounds:()=>[{id:'thi',name:'Bài thi các vòng',mins:30,pt:10,sets:20,fmt:'tự điền đáp số',secs:mathSecs(6)}]}
};
const roundOf=(ex,g,id)=>{const R=EXAMS[ex].rounds(g);return R.find(x=>x.id===id)||R[0]};
const count=R=>R.secs.reduce((a,s)=>a+s[2],0);
function buildTest(ex,g,rd,part,code){const R=roundOf(ex,g,rd),r=rng([ex,g,rd,part,code].join('/')),full=part==='all',secs=full?R.secs:R.secs.filter(s=>s[0]===part);if(full)r.k=r(0,1);
 return secs.flatMap(([id,name,n,f])=>f(g,r,full?n:10).map(q=>({...q,sec:name})))}
const norm=s=>String(s).normalize('NFC').toLowerCase().replace(/[’‘]/g,"'").replace(/[.!?,]+$/,'').replace(/\s+/g,' ').trim();
function isRight(q,v){if(v==null)return false;
 if(q.t==='mc')return v===q.a;
 if(q.t==='fill')return q.num?norm(v)!==''&&Number(String(v).replace(/\s/g,'').replace(',','.'))===Number(q.a[0]):q.a.some(a=>norm(a)===norm(v));
 if(q.t==='order')return v.map(i=>q.toks[i]).join(' ')===q.a;
 return q.a.every((x,i)=>v[i]===x)}
const blank=(q,v)=>v==null||(q.t==='fill'&&!String(v).trim())||(q.t==='order'&&!v.length)||((q.t==='match'||q.t==='sort')&&v.every(x=>x==null));

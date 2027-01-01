/* Motore economico: nessun accesso alla pagina, lavora solo sullo stato G.
   Tutti i prodotti passano dalle stesse funzioni: domanda, costi, prove, pubblicità, conti. I numeri propri di ogni tipo stanno in KIND. */
let G = null;
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x)), rnd=(a=1,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a), pick=a=>a[Math.floor(Math.random()*a.length)];
const keys=Object.keys, P=(k,id)=>PARTS[k].o[id], sum=(l,f)=>l.reduce((a,x)=>a+f(x),0);
const kind=s=>SEG[s.seg].k, like=seg=>SEG[seg].like||seg, partsOf=s=>PKS[kind(s)].concat(kind(s)==='ski'?['tail']:[]), partId=(s,k)=>k==='tail'?s.tail_:s[k];
const perK=()=>Object.fromEntries(keys(KIND).map(k=>[k,0])), isL=k=>!!KIND[k].long, unK=m=>KIND[kind(m)].un, szName=(k,L)=>SZN[k]?SZN[k][+L]||String(L):String(L).replace('.',',')+(k==='boot'?'':' cm');

/* Raggio: formula FIS / ISO 6289, R = l² / 2000(bH + bV − 2bM).
   I punti di misura stanno all'interno delle estremità: 0,849 della lunghezza e circa 90% della sciancratura.
   Il rocker accorcia la parte sciancrata (pf). */
const LK=.849, DK=1720;
function radius(L,t,w,ta,prof){const l=LK*L*10*P('prof',prof).pf;return l*l/(DK*Math.max(4,t+ta-2*w))}
/* Misure di una lunghezza: se il giocatore fissa il raggio, punta e coda si adattano */
function dims(s,L){
  const fix=s.lens[L], R0=radius(L,s.tip,s.waist,s.tail,s.prof);
  if(!fix) return {L,tip:s.tip,waist:s.waist,tail:s.tail,R:R0};
  const l=LK*L*10*P('prof',s.prof).pf, D=l*l/(DK*fix), d=(D-(s.tip+s.tail-2*s.waist))/2;
  return {L,tip:s.tip+d,waist:s.waist,tail:s.tail+d,R:fix,fixed:1};
}
const lensOf=s=>keys(s.lens).map(Number).sort((a,b)=>a-b);
function refLen(s){const l=lensOf(s),w=SEG[s.seg].lens;return l.length?l.reduce((b,x)=>(w[x]||0)>(w[b]||0)?x:b,l[Math.floor(l.length/2)]):+keys(w)[2]}
function skiWeight(s,d){
  if(s.g) return s.g;
  const a=d.L/100*(d.tip+2*d.waist+d.tail)/4000;
  return a*(3000+P('core',s.core).g+P('lam',s.lam).g+P('damp',s.damp).g+P('build',s.build).g+P('edge',s.edge).g+P('base',s.base).g+s.flex*150);
}

const owned=id=>!!(G&&G.firms&&G.firms[id]);
/* Prestazioni: ogni prodotto ha le sue qualità da 0 a 100 */
function perf(s,opt={}){
  const k=kind(s),r=({ski:perfSki,boot:perfBoot,pole:perfPole,helm:perfHelm,gogg:perfGogg})[k](s,opt),b=opt.own&&G&&G.tech.sim?2:0;
  for(const q in r.a)r.a[q]=clamp(r.a[q]+b+(s.adj&&+s.adj[q]||0),3,99);return r;
}
/* Angoli della lamina: tra due valori noti gli effetti cambiano in modo graduale */
function angM(k,v){
  const t=ANG[k],l=keys(t).map(Number).sort((a,b)=>a-b),x=clamp(Number.isFinite(+v)?+v:l[l.length-1],l[0],l[l.length-1]),j=Math.max(1,l.findIndex(q=>q>=x)),a=l[j-1],b=l[j],f=(x-a)/(b-a),o={};
  for(const q of new Set([...keys(t[a]),...keys(t[b])]))o[q]=(t[a][q]||0)*(1-f)+(t[b][q]||0)*f;return o;
}
const addMods=(a,s)=>{const f=diyFit(s);for(const k of partsOf(s)){const o=P(k,partId(s,k)),m=o.m;for(const q in m)a[q]+=m[q]*(o.own&&m[q]>0?f:1)}};
/* Punto più largo della punta, come parte della lunghezza */
const tipPt=s=>(s.tx||{taper:15,race:7.5}[s.shape]||9.5)/100;
function perfSki(s,opt){
  const d=opt.d||dims(s,refLen(s)), w=d.waist, R=opt.R||d.R, f=s.flex, g=skiWeight(s,d);
  const a={grip:42+clamp((82-w)*.65,-26,11)+(f-5)*2.4+(opt.own&&owned('lam')?2:0), stab:36+clamp((R-14)*1.5,-6,24)+(f-5)*3.2+clamp((g-1700)/45,-9,10)+(d.L-165)*.15,
    agil:50+clamp((18-R)*2.4,-30,18)+clamp((86-w)*.35,-14,8)-(d.L-170)*.15-clamp((g-1700)/90,-6,6), float:clamp(14+(w-68)*1.35,6,72),
    ease:62-(f-5)*6-clamp((R-16)*1.1,-3,20)-clamp((g-1800)/90,-4,8), light:clamp(104-(g-1000)/13,4,99), pop:44+(f-5)*2, damp:38+clamp((g-1700)/60,-7,8), dur:54, glide:52};
  addMods(a,s);
  for(const m of [angM('side',s.side),angM('base',s.basea)])for(const q in m)a[q]+=m[q];
  /* punto più largo: arretrato galleggia, avanzato morde */
  const tx=tipPt(s)*100;if(tx>9.5){const f=Math.min(1.4,(tx-9.5)/5.5);a.float+=4*f;a.ease+=2*f;a.grip-=2*f}else{const f=Math.min(1.4,(9.5-tx)/2);a.grip+=2*f;a.agil+=f;a.float-=3*f}
  /* punto di montaggio, in mm: avanti più agile, indietro più stabile */
  if(s.mp){const f=s.mp/10;a.agil+=.6*f;a.pop+=.3*f;a.float-=.6*f;a.stab-=.7*f;a.ease-=.12*f*f}
  return {a,g,R,d};
}
/* Peso di uno scarpone nella misura 26.5 */
function bootWeight(s){if(s.g)return s.g;let g=870+(s.flex-100)*3+(s.last-99)*12;for(const k of PKS.boot)g+=P(k,s[k]).g||0;return g*(s.seg==='bkd'?.55:s.seg==='bjr'?.88:1)}
function perfBoot(s){
  const f=s.flex,l=s.last,n=s.lean-13,g=bootWeight(s);
  const a={power:42+(f-100)*.36+n*1.6,hold:52-(l-99)*2.4,prec:44+(f-100)*.14-(l-99)*2.2+n*.8,comf:52+(l-99)*3.4-(f-100)*.15-n*1.8,ease:50-(f-100)*.17+(l-99)*1.3-n,warm:46+(l-99)*.6,light:clamp(112-(g-800)/19,4,99),walk:12,damp:44+clamp((g-1500)/60,-6,12),dur:56};
  addMods(a,s);return {a,g,d:{L:refLen(s)}};
}
/* Peso di un paio di bastoncini da 120 cm, tarato sui pesi veri letti nel catalogo */
function poleWeight(s){if(s.g)return s.g;const L=refLen(s);let g=P('p_mat',s.p_mat).g*(L/120)*(s.dia/16);for(const k of ['p_adj','p_gri','p_str','p_bas','p_tip','p_gua'])g+=P(k,s[k]).g;return g}
function perfPole(s){
  const g=poleWeight(s),t=s.dia-16;
  const a={stiff:46+t*5,light:clamp(146-g/5.6,5,99),swing:clamp(66-(g-490)/9,25,78),grip:44,safe:40,aero:52-t*5,versa:36,dur:50+t*2.5};
  addMods(a,s);return {a,g,d:{L:refLen(s)}};
}
/* Peso di un casco nella taglia più venduta, tarato sui pesi veri del catalogo. L'imbottitura pesa in proporzione allo spessore */
function helmWeight(s){
  if(s.g)return s.g;const z=Math.pow(refLen(s)/57.5,2.2);let g=25+P('h_lin',s.h_lin).g*s.eps-s.vent*1.6;
  for(const k of ['h_con','h_rot','h_ven','h_ear','h_fit','h_buc','h_ext'])g+=P(k,s[k]).g;return g*z+P('h_vis',s.h_vis).g;
}
function perfHelm(s){
  const g=helmWeight(s),v=s.vent,e=s.eps-26,jr=like(s.seg)==='jr';
  const a={prot:40+e*1.7-Math.max(0,v-14)*.5,rota:24,light:clamp(158-g/(jr?3.6:4.6),4,99),vent:18+v*1.9,warm:60-v*1.1,comf:48-Math.max(0,e-5)*1.1,fit:42,visi:14,aero:52-v*.7,dur:50};
  addMods(a,s);return {a,g,d:{L:refLen(s)}};
}
/* Norme: la classe A della EN 1077 copre anche le orecchie; la FIS chiede la classe A per gigante e velocità e accetta la B in slalom.
   Le soglie su spessore e prese d'aria sono una regola del gioco */
function helmNorm(s){
  const A=asK(s,'h_ear')==='rig',V=asK(s,'h_vis')!=='no',o=[];
  if(!A)o.push('servono paraorecchie rigidi');if(V)o.push('niente visiera');if(s.eps<30)o.push('almeno 30 mm di imbottitura');if(s.vent>8)o.push('al massimo 8 prese d\'aria');
  return {cls:A?'A':'B',sl:!V,gs:!o.length,o};
}
/* Peso di una maschera: la lente conta in proporzione alla sua superficie */
function goggWeight(s){
  if(s.g)return s.g;const q=refLen(s)*s.lh/(175*88);let g=(P('g_len',s.g_len).g+P('g_mat',s.g_mat).g+P('g_fra',s.g_fra).g)*q;
  for(const k of ['g_tin','g_fog','g_swp','g_foa','g_str'])g+=P(k,s[k]).g;return g;
}
function perfGogg(s){
  const g=goggWeight(s),W=refLen(s),v=s.vlt,jr=like(s.seg)==='jr',h=s.lh-(jr?72:88);
  const a={fov:40+h*.9+(W-(jr?145:175))*.4,clar:50,cont:44,fog:44+h*.25,sun:clamp(88-v*1.15,8,90),dim:clamp(16+v*1.05,6,90),swap:16,comf:48-Math.max(0,h-12)*.8-clamp((g-150)/14,-3,8),otg:12+h*.5,dur:52};
  addMods(a,s);return {a,g,d:{L:W}};
}
const weightOf=s=>({ski:x=>skiWeight(x,dims(x,refLen(x))),boot:bootWeight,pole:poleWeight,helm:helmWeight,gogg:goggWeight})[kind(s)](s);
/* Punteggio 0-100: qualità pesate per quanto le misure sono centrate */
function score(s,p){
  const c=SEG[s.seg];let x=0,t=0;for(const q in c.w){x+=c.w[q]*p.a[q];t+=c.w[q]}
  const ga=(v,i,k)=>Math.exp(-Math.pow((v-i)/k,2)/2);let fit;
  if(c.k==='ski'){const rr=s.seg==='gs'&&p.R>24?24:p.R;fit=ga(p.d.waist,c.waist,c.wt*1.4)*ga(rr,c.rad,c.rt*1.4)}
  else if(c.k==='boot')fit=ga(s.flex,c.fx,c.ft*1.6)*ga(s.last,c.la,c.lt*1.5);
  else if(c.k==='pole')fit=ga(s.dia,c.di,c.dt*1.4);
  else if(c.k==='helm')fit=ga(s.vent,c.vn,c.vt*1.4)*ga(s.eps,c.ep,c.et*1.4)*(c.race&&!helmNorm(s).gs&&asK(s,'h_ext')!=='men'?.8:1);
  else fit=ga(s.vlt,c.vl,c.vt*1.4)*ga(s.lh,c.lh,c.lt*1.4);
  return x/t*(.55+.45*fit);
}
function near(w,l,st){let c=0,t=0;for(const L in w){t+=w[L];const d=Math.min(...l.map(x=>Math.abs(x-L)),999);c+=w[L]*(d<=st*.15?1:d<=st*.6?.85:d<=st*1.15?.5:d<=st*1.75?.2:0)}return c/t}
const flexOf=s=>keys(s.fl||{}).map(Number).sort((a,b)=>b-a);
/* Chi compra una misura: pochi clienti cercano anche misure oltre la gamma tipica o a metà tra due */
const LMK={};
function lenMk(seg){
  if(LMK[seg])return LMK[seg];
  const w=SEG[seg].lens,l=keys(w).map(Number).sort((a,b)=>a-b),n=l.length,df=KIND[SEG[seg].k].st,lo=n>1?l[1]-l[0]:df,hi=n>1?l[n-1]-l[n-2]:df,pts=[],rare=[];
  l.forEach((L,i)=>{const a=(i?L-l[i-1]:lo)/2,b=(i<n-1?l[i+1]-L:hi)/2;[-.9,-.6,-.3,0,.3,.6,.9].forEach((f,j)=>pts.push([L+f*(f<0?a:b),w[L]*[1,2,3,4,3,2,1][j]/16]))});
  for(const [L,q,g,e] of [[l[0]-lo,.4,-1,l[0]],[l[0]-2*lo,.12,-1,l[0]],[l[n-1]+hi,.4,1,l[n-1]],[l[n-1]+2*hi,.12,1,l[n-1]]])if(L>0)rare.push({L,w:q*w[e],g,st:g<0?lo:hi});
  return LMK[seg]={w,pts,rare,a:l[0],b:l[n-1]};
}
function lenShare(s){
  const k=lenMk(s.seg),l=lensOf(s),o={};let ex=0;l.forEach(x=>o[x]=0);
  const nr=(L,a)=>a.reduce((p,x)=>Math.abs(x-L)<Math.abs(p-L)?x:p,a[0]);
  for(const [L,q] of k.pts)if(l.length)o[nr(L,l)]+=q;
  for(const x of l)if(x>k.a&&x<k.b&&!(x in k.w))ex+=o[x]*.12;
  for(const z of k.rare){const a=l.filter(x=>z.g<0?x<k.a:x>k.b);if(!a.length)continue;const x=nr(z.L,a),d=Math.abs(x-z.L)/z.st,q=z.w*(d<=.2?1:d<=.6?.7:d<=1.05?.3:0);o[x]+=q;ex+=q}
  return {o,ex};
}
const lenCover=s=>near(SEG[s.seg].lens,lensOf(s),KIND[kind(s)].st)+lenShare(s).ex, flexCover=s=>kind(s)==='boot'?near(SEG[s.seg].fl,flexOf(s),10):1;
/* Volumi dello scarpone: larghezza della pianta in mm sul 26.5 */
const VOL={LV:{n:'LV, volume basso',a:90,b:98,d:'Piede stretto, massima precisione'},MV:{n:'MV, volume medio',a:99,b:101,d:'La via di mezzo, il più richiesto'},HV:{n:'HV, volume alto',a:102,b:106,d:'Piede largo e collo alto'}};
const volOf=l=>l<=98?'LV':l<=101?'MV':'HV';
const VSH={bra:[.8,.18,.02],bjr:[.65,.3,.05],bpi:[.35,.45,.2],bea:[.05,.35,.6],bam:[.25,.45,.3],bfr:[.35,.45,.2],bfs:[.3,.5,.2],bto:[.2,.5,.3],bkd:[.1,.5,.4]};
const vols=s=>keys(VOL).filter(v=>s.vol?v in s.vol:v===volOf(s.last));
/* chi non trova il proprio volume compra comunque quello vicino, ma una volta su tre */
function volWeights(s){const h=vols(s),q=VSH[s.seg],o={};h.forEach(v=>o[v]=0);keys(VOL).forEach((v,i)=>{if(h.includes(v))o[v]+=q[i];else{const n=h.filter(x=>Math.abs(keys(VOL).indexOf(x)-i)===1);n.forEach(x=>o[x]+=q[i]*.35/n.length)}});return o}
const volCover=s=>kind(s)==='boot'?sum(Object.values(volWeights(s)),x=>x):1;
const coverage=s=>lenCover(s)*(.35+.65*flexCover(s))*(kind(s)==='boot'?.55+.6*volCover(s):1);
const spread=(w,l)=>{const o={};l.forEach(x=>o[x]=0);for(const L in w){const b=l.reduce((a,x)=>Math.abs(x-L)<Math.abs(a-L)?x:a,l[0]);if(b)o[b]+=w[L]}const t=sum(l,x=>o[x])||1;l.forEach(x=>o[x]/=t);return o};
const refWeights=s=>{const {o}=lenShare(s),t=sum(Object.values(o),x=>x)||1;for(const L in o)o[L]/=t;return o}, flexWeights=s=>spread(SEG[s.seg].fl,flexOf(s));
function stack(s){const b=P('bind',s.bind);return 17+P('plate',s.plate).h+(b.h||19)}
function fis(s,ev){
  const F=FIS[ev],g=s.pub==='w'?'w':'m',o=[];
  if(F.seg!==s.seg) return {ok:false,o:['Lo sci appartiene a un\'altra categoria']};
  const ok=lensOf(s).map(L=>dims(s,L)).filter(d=>d.L>=F[g][0]&&d.L<=F[g][1]);
  if(!ok.length)o.push(`Serve una lunghezza ${F[g][1]>900?'da '+F[g][0]+' cm in su':'tra '+F[g][0]+' e '+F[g][1]+' cm'}`);
  const ri=F.r[g==='w'?1:0];
  if(ok.length&&ri&&!ok.some(d=>d.R>=ri-.05))o.push(`Raggio minimo ${ri} m: ora ${Math.max(...ok.map(d=>d.R)).toFixed(1).replace('.',',')} m`);
  if(F.wmin&&s.waist<F.wmin)o.push(`Centro minimo ${F.wmin} mm`);
  if(F.wmax&&s.waist>F.wmax)o.push(`Centro massimo ${F.wmax} mm`);
  const rk=ok.filter(d=>!ri||d.R>=ri-.05);if(F.smax&&ok.length&&!(rk.length?rk:ok).some(d=>d.tip<=F.smax+.05))o.push(`Punta massima ${F.smax} mm`);
  if(stack(s)>50)o.push(`Altezza totale ${stack(s)} mm: massimo 50`);
  if(s.bind==='flat')o.push('Serve un attacco da gara');
  return {ok:!o.length,o};
}
const fisAny=s=>keys(FIS).filter(e=>FIS[e].seg===s.seg&&fis(s,e).ok);


/* Costi industriali */
const SCALE=Object.fromEntries(keys(KIND).map(k=>[k,KIND[k].sc]));
function unitCost(s){
  const k=kind(s),K=KIND[k],jr=like(s.seg)==='jr';let mat=0;for(const p of partsOf(s))if(p!=='bind')mat+=P(p,partId(s,p)).c;
  const gx=s.gfx||{};if(k==='helm')mat+=(s.eps-26)*.2+s.vent*.1;if(k==='gogg')mat*=1+(s.lh-88)*.004;
  mat+=K.gx+(gx.fin==='tex'?K.gt:0)+Math.min(K.gm,(gx.st||[]).length*.15+(gx.x||[]).length*.4+(gx.img?1.2:0));
  if(k==='boot')mat*=1+(s.flex-100)*.0012;
  mat*=SCALE[k]*SUPP[G?G.supp:'eu'].k*(G?G.matk*(G.tech.bio?.96:1)*[.98,1,1.025][G.pt||0]*synergy():1);
  if(k==='ski'){if(owned('legno'))mat*=.92;if(owned('lam'))mat*=.96}if(k==='boot'&&owned('stampi'))mat*=.9;if(k==='pole'&&owned('tubi'))mat*=.86;if(SZN[k]&&owned('stampi'))mat*=.93;
  if(jr)mat*=K.jm;
  const bind=k==='ski'?.62*P('bind',s.bind).c*(jr&&asK(s,'bind')!=='sx45'?.9:1):0,pack=K.pk;
  return {mat,bind,pack,tot:mat+bind+pack};
}
/* 1 = un paio di sci standard */
function labor(s){const k=kind(s);if(k==='boot')return .72*P('b_con',s.b_con).lab*(1+.12*/bo/.test(asK(s,'b_clo'))+.1*['inj','race'].includes(asK(s,'b_lin')))*(s.seg==='bkd'?.6:1);if(k==='pole')return .1*P('p_mat',s.p_mat).lab*(1+.25*(s.p_adj!=='fix')+.1*(asK(s,'p_sha')!=='st'));
  if(k==='helm')return .2*P('h_con',s.h_con).lab*(1+.25*(asK(s,'h_vis')!=='no')+.08*(asK(s,'h_rot')==='sph'))*(s.seg==='hjr'?.85:1);if(k==='gogg')return .12*P('g_len',s.g_len).lab*(1+.12*/^m/.test(asK(s,'g_swp'))+.3*(asK(s,'g_tin')==='lcd')+.1*(asK(s,'g_ext')==='len'))*(s.seg==='gjr'?.8:1);
  return P('build',s.build).lab*(1+.06*(P('lam',s.lam).c>50)+.06*(P('damp',s.damp).c>15)+.08*(P('plate',s.plate).c>50))*(s.seg==='jr'?.7:1)}
const outCost=s=>unitCost(s).tot*1.12+62*labor(s);
const mouldEach=s=>({ski:s.seg==='jr'?1800:3200,boot:s.seg==='bkd'?3400:6200,pole:700,helm:s.seg==='hjr'?2800:4600,gogg:s.seg==='gjr'?2400:4000}[kind(s)])*(owned('stampi')?kind(s)==='boot'?.5:SZN[kind(s)]?.6:1:1);
const mouldCost=s=>lensOf(s).length*mouldEach(s)*(kind(s)==='boot'?1+.45*(vols(s).length-1):1)+(kind(s)==='boot'?flexOf(s).length*1500:0);
/* Misure, flex e volumi aggiunti a un prodotto già pronto o in vendita: lo stampo arriva il mese dopo */
const VMM={LV:98,MV:100,HV:103}, ADDK={len:'lens',fl:'fl',vol:'vol'};
const addCost=(m,k)=>k==='fl'?1500:k==='vol'?lensOf(m).length*mouldEach(m)*.45:mouldEach(m)*(kind(m)==='boot'?1+.45*(vols(m).length-1):1);
const hasAdd=(m,k,v)=>v in (m[ADDK[k]]||{})||(m.add||[]).some(a=>a.k===k&&String(a.v)===String(v));
const putAdd=(m,k,v)=>{(m[ADDK[k]]=m[ADDK[k]]||{})[v]=k==='len'?0:k==='fl'?1:VMM[v]};
const addName=(m,k,v)=>k==='fl'?'flex '+v:k==='vol'?'volume '+v:szName(kind(m),v);
/* quanta richiesta in più porta, rispetto a oggi */
function addGain(m,k,v){const c={...m,lens:{...m.lens},fl:{...m.fl},vol:m.vol&&{...m.vol}};for(const a of m.add||[])putAdd(c,a.k,a.v);const a=coverage(c);putAdd(c,k,v);return coverage(c)/a-1}
function startAdd(m,k,v){
  if(hasAdd(m,k,v))return false;if(m.st==='pronto'){putAdd(m,k,v);return true}
  const c=addCost(m,k);if(m.st!=='vendita'||G.cash<c)return false;
  spend('Stampi '+m.name,c,'mat',48,'st');(m.add=m.add||[]).push({k,v,t:1});return true;
}
const protoCost=s=>kind(s)==='helm'?5500+lensOf(s).length*350+(asK(s,'h_vis')!=='no'?1200:0):kind(s)==='gogg'?4800+lensOf(s).length*300:kind(s)==='boot'?8500+flexOf(s).length*600:kind(s)==='pole'?1800+lensOf(s).length*100:4500+lensOf(s).length*400+(P('lam',s.lam).c>50?1500:0);
const home=()=>REG[G.co.hq], exVat=(p,r)=>p/(1+(r?REG[r]:home()).vat), wholesale=(p,r)=>exVat(p,r)*(G.wh||.6);
/* Trasporto e dazi per paio venduto nel paese r e prodotto nel paese o */
const freight=(r,k,net,o=G.co.hq)=>{const a=REG[o].bloc===REG[r].bloc,q=KIND[k].fr;return (r===o?3:a?6:13)*q*(G?effX('fuel'):1)+(a?0:(REG[r].du+(G?dutyX(r):0))*net)};
const fxr=r=>{const c=REG[r].cur,x=c==='EUR'?1:(G.fx[c]||1);return G.hedge?1+(x-1)*.25:x};

/* Concorrenti: stesse formule del giocatore, con componenti tipici della categoria */
let CP=[], CAT0=[], CPS={}, SAVG={}, SEGA={}, APC={}, cTot={}, cKey='', bKey='';
/* Sistemi veri contro le vibrazioni, solo sui modelli in cui sono confermati: [marchio, nomi, componenti, nomi esclusi] */
const SYS=[
 ['atomic',/Revoshock( S\b| W$|$)/,{damp:'rvs'}],['atomic',/Revoshock C\b/,{damp:'rvc'}],
 ['blizzard',/^Thunderbird/,{damp:'arm'}],['blizzard',/^Firebird SRC$/,{plate:'pis'}],
 ['elan',/^Ace (SLX|GSX|SCX|SL11|SC ?(5|7|9|11))/i,{damp:'asd'},/World Cup|Team|Master/],
 ['head',/(^| )e-/,{damp:'emc'}],['fischer',/Noize/,{damp:'noi'}],
 ['salomon',/^(S\/Lab Equipe|Equipe (SL|GS) (Pro|12))/,{damp:'pcs'}],
 ['k2',/^Disruption/,{damp:'dmd'}],['k2',/Piston/,{plate:'pis',bind:'xcell16'}],
 ['nordica',/\bDC\b/,{damp:'dc'}],
 ['head',/^Worldcup Rebels e-(SL FIS|SL Pro|Race Pro)$/,{plate:'wc'}],['rossignol',/FIS SL|R22/,{plate:'wc'}],['dynastar',/R22/,{plate:'wc'}],
 ['volkl',/^Racetiger ((SL|GS) R WC FIS|GS Master)$/,{plate:'pis'}],['vandeer',/^SL (FIS|Worldcup)$/,{plate:'pis'}]
];
const sysOf=(b,n,seg)=>Object.assign({},...SYS.filter(q=>q[0]===b&&q[1].test(n)&&!(q[3]&&q[3].test(n))&&(seg!=='jr'||b==='atomic'||b==='fischer'||b==='head')).map(q=>q[2]));
/* Piastre da gara chiamate per nome dai marchi: [marchio, modelli, nome] */
const PLN=[['atomic',/^Redster S9 FIS$/,'Atomic Icon'],['head',/^Worldcup Rebels e-(SL FIS|SL Pro|Race Pro)$/,'Head Race Plate WCR 14'],['rossignol',/FIS SL|R22/,'Look R22'],['dynastar',/R22/,'Look R22'],['fischer',/M-plate/i,'Fischer M-Plate'],['fischer',/M\/b-plate/i,'Fischer M/B-Plate'],['fischer',/H-plate/i,'Fischer H-Plate'],['k2',/Piston/,'Marker Piston']];
const plN=c=>(PLN.find(q=>q[0]===c.b&&q[1].test(c.n))||[])[2]||'';
/* Ogni ammortizzatore di marca resta al suo marchio */
const OWND={};for(const q of SYS)if(q[2].damp)OWND[q[2].damp]=q[0];
function buildComp(){
  CP=COMP.map(c=>{const [b,n,seg,L,tip,waist,tail,R,price,mod,v,ls,pv,wg]=c,s={...PRE[seg],...mod,...sysOf(b,n,seg),seg,tip,waist,tail,lens:{[L]:R},pub:'u'},p=perf(s,{d:{L,tip,waist,tail,R},R});return {b,n,seg,s,p,L,tip,waist,tail,R,price,v:!!v,pv:!!pv,wg:wg||0,ls:ls||'',g:p.g}});
  const near1=(l,x)=>l.reduce((a,y)=>Math.abs(y-x)<Math.abs(a-x)?y:a,l[0]);
  for(const [b,n,seg,fl,last,price,mod,g,v,,pv] of BC){const f=fl.split('/').map(Number),s={...PRE[seg],...mod,seg,flex:near1(f,SEG[seg].fx),last,lens:SEG[seg].lens,fl:Object.fromEntries(f.map(x=>[x,1])),g:g||0},p=perf(s);CP.push({b,n,seg,s,p,price,v:!!v,pv:!!pv,g:p.g,fl:f,last})}
  for(const [b,n,seg,price,mod,g,v,,pv] of PC){const s={...PRE[seg],...mod,seg,lens:SEG[seg].lens,g:g||0},p=perf(s);CP.push({b,n,seg,s,p,price,v:!!v,pv:!!pv,g:p.g})}
  for(const [b,n,seg,price,mod,g,v,,pv] of HC.concat(GC)){const s={...PRE[seg],...mod,seg,lens:SEG[seg].lens,g:g||0},p=perf(s);CP.push({b,n,seg,s,p,price,v:!!v,pv:!!pv,g:p.g})}
  CP.forEach(c=>{c.k=SEG[c.seg].k;c.id=c.k+':'+c.b+':'+c.n;c.raw=score(c.s,c.p)});CAT0=CP;index();
}
/* Medie, indici e peso di ogni modello: da rifare quando cambia l'elenco */
function index(){
  CP.forEach((c,i)=>c.i=i);
  for(const s in SEG){const l=CPS[s]=CP.filter(c=>c.seg===s);SAVG[s]=sum(l,c=>c.raw)/l.length;SEGA[s]={};for(const [q] of ATTRS[SEG[s].k])SEGA[s][q]=sum(l,c=>c.p.a[q])/l.length;NK[s]=N0[s]/l.length}
  cKey='';bKey='';APC={};
}
buildComp();
/* Un modello con le modifiche dell'anno: x.d misure, x.m componenti */
function vary(c,x){
  const s={...c.s,...x.m},n={...c,s,v:x.d||x.m?false:c.v,wg:x.d||x.m?0:c.wg};
  if(c.k==='ski'){Object.assign(n,x.d);Object.assign(s,{tip:n.tip,waist:n.waist,tail:n.tail,lens:{[n.L]:n.R}});n.p=perf(s,{d:{L:n.L,tip:n.tip,waist:n.waist,tail:n.tail,R:n.R},R:n.R})}
  else{Object.assign(s,x.d);if(x.d&&x.d.last)n.last=x.d.last;n.p=perf(s)}
  n.g=n.p.g;n.raw=score(s,n.p);return n;
}
const CV0=()=>({ev:{},nw:[],out:{},tn:{},bw:{},log:[],y:0});
const okX=(k,x)=>x&&Object.values(x.d||{}).every(Number.isFinite)&&keys(x.m||{}).every(q=>PKS[k].includes(q)&&P(q,x.m[q])&&!P(q,x.m[q]).own);
/* Le modifiche salvate non tolgono il sistema di un marchio e non lo danno agli altri */
function ownX(b,c,x){
  if(!x)return x;
  if(c.k!=='ski'){const m={...x.m};let q=0;for(const k in OWNP){if(!(k in c.s))continue;const w=OWNP[k],o=w[c.s[k]],d=m[k];if(o&&o===b)continue;if(d?w[d]&&w[d]!==b:o){m[k]=PRE[c.seg][k];q=1}}return q?{...x,m}:x}
  const d=(x.m||{}).damp,o=OWND[c.s.damp],w=o===b?c.s.damp:OWND[d]||(o&&!d)?'vis':d;
  return w===d?x:{...x,m:{...x.m,damp:w}};
}
/* Ricostruisce il mercato dal catalogo reale e da quanto è successo nella partita */
function syncComp(){
  syncDiy();
  const V=G&&(G.cv=G.cv||CV0());if(G){G.hs=G.hs||{};G.qs=G.qs||[]}CP=CAT0;
  if(V&&V.y){const by={};for(const c of CAT0)by[c.id]=c;
    CP=CAT0.filter(c=>!V.out[c.id]).map(c=>{const x=ownX(c.b,c,V.ev[c.id]);return x&&okX(c.k,x)?Object.assign(vary(c,x),{y:x.y}):c});
    for(const x of V.nw){const c=by[x.f];if(!c||!BRAND[x.b]||V.out[c.k+':'+x.b+':'+x.n]||!okX(c.k,x))continue;CP.push(Object.assign(vary(c,ownX(x.b,c,x)),{b:x.b,n:x.n,y:x.y,nw:1,v:false,price:+x.p||c.price,id:c.k+':'+x.b+':'+x.n}))}}
  index();
  if(G&&!G.wc)wcInit();
}
const cx=c=>(G&&G.comp[c.id])||{dq:0,pk:1}, cScore=c=>c.raw+cx(c).dq, ctrl=b=>{const o=G&&G.own&&G.own[b];return o&&o.q>=.51?o:null}, cPrice=c=>{const p=c.price*cx(c).pk*(+(ctrl(c.b)||{}).pr||1);return p>150?Math.round(p/10)*10:Math.round(p)};
const effPrice=(p,s)=>p+(s.bind==='flat'?170:0);
const segAvgPrice=seg=>{const k=G?G.t:-1;if(APC.k!==k||APC.g!==G)APC={k,g:G};return APC[seg]||(APC[seg]=sum(CPS[seg],c=>effPrice(cPrice(c),c.s))/CPS[seg].length)};

/* Nuova partita */
/* Tutte le ricerche pronte, gratis: a inizio partita o quando il giocatore lo chiede. tk esclude il traguardo delle sei ricerche */
const techLeft=()=>keys(TECH).filter(k=>!G.tech[k]);
function allTech(){if(!G.tech.bio)G.rep=clamp(G.rep+8,0,100);for(const k in TECH)G.tech[k]=1;G.res=null;G.tk=1}
/* Sandbox: la cassa si riempie da sola con capitale versato, così il bilancio quadra. si è il totale versato, escluso dal valore dell'azienda */
const SBC=1e9, topUp=()=>{if(!G.sb||G.cash>=SBC/2)return;const a=SBC-G.cash;G.cash+=a;G.cap+=a;G.si=(G.si||0)+a};
/* Soldi scelti dal giocatore: quelli aggiunti a partita avviata sono capitale versato e chiudono lo scenario */
const CMIN=1e4, CMAX=1e9;
function addCash(a){a=Math.round(clamp(a,CMIN,CMAX));G.cash+=a;G.cap+=a;G.si=(G.si||0)+a;delete G.sc;if(G.cash>0){G.over=0;G.debt=0}return a}
function sandbox(){G.sb=1;allTech();delete G.sc;G.over=0;G.debt=0;topUp()}
const goalsL=()=>keys(GOALS).filter(k=>k!=='tech'||!G.tk||G.goals.tech);
function newGame(co,diff,sc,tk,sb,cash){
  if(sb){diff='marchio';sc='';tk=1}
  if(sc&&SCN[sc])diff=SCN[sc].diff;
  const D=DIFF[diff],h=co.hq;
  G={v:2,mf:{},mh:perK(),cv:CV0(),hs:{},qs:[],ev:[],el:{},eff:[],rh:{},rl:[],ef:1,ct:0,tut:1,co,diff,t:0,cash:cash&&!sc&&!sb?Math.round(clamp(cash,CMIN,CMAX)):D.cash,cap:0,re:0,loans:[],pay:[],assets:[],taxp:0,loss:0,share:1,div:0,rep:50,supp:'eu',matk:1,wh:.6,pt:1,dt:1,hedge:0,ins:{},fx:{},aware:{},dealers:{},open:{[h]:1},models:[],nid:1,mach:{},staff:{op:D.op,eng:D.eng,sales:D.sales,mkt:D.mkt},
    mk:{},tech:{},res:null,ath:[],pool:[],orders:[],recv:[],hist:[],news:[],comp:{},st:[],ed:[],snow:{n:1,s:1},offers:[],deals:[],goals:{},last:null,cup:{b:{},races:[]},rm:{},year:{rev:0,cost:0,units:0},years:[],over:0,debt:0,te:[],tr:[],sp:[],firms:{},own:{},ng:[],nx:{},nb:{},fac:[],bp:{},pend:{}};
  for(const r in REG){G.aware[r]=0;G.dealers[r]=0}for(const k in MKT)G.mk[k]=0;for(const k in MACH)G.mach[k]=diff==='marchio'?D.m[k]||(sb?1:0):0;
  if(diff!=='marchio'){const f=co.focus||'ski';if(f==='ski')for(const k in D.m)G.mach[k]=D.m[k];else for(const k in MACH)if(MACH[k].k===f)G.mach[k]=1}
  else for(const k in MACH)if(MACH[k].k===co.focus&&!G.mach[k])G.mach[k]=1;
  G.aware[h]=D.aw;G.dealers[h]=Math.min(D.dl,Math.round(REG[h].max*.5));
  {const v=HQ[h].v;if(v&&diff!=='marchio'){G.open[v]=1;G.aware[v]=D.aw*.7;G.dealers[v]=Math.min(Math.round(D.dl*.8),Math.round(REG[v].max*.25))}}
  if(diff==='marchio')for(const r of ['at','de','it','ch'])if(!G.open[r]){G.open[r]=1;G.aware[r]=D.aw*.6;G.dealers[r]=60}
  for(const k in G.mach)if(G.mach[k])G.assets.push({n:MACH[k].n,k,c:G.mach[k]*MACH[k].c*.6,left:96,tot:96,t:'mat'});
  if(tk)allTech();
  syncComp();G.cap=equity();if(sb)sandbox();
  if(sc&&SCN[sc]){G.sc={id:sc,end:SCN[sc].end,done:0};if(sc==='crisi'){setCrisis();return G}}
  say('Benvenuto nel mercato','A marzo i negozi firmano i preordini per l\'inverno. Hai due mesi per disegnare un prodotto e costruire il prototipo.','good');
  return G;
}
function say(t,d,k='info'){G.news.unshift({t:G.t,h:t,d,k});G.news.length=Math.min(G.news.length,80)}
const mIdx=()=>G.t%12, yr=()=>2027+Math.floor(G.t/12), dateS=(t=G.t)=>MESI[t%12]+' '+(2027+Math.floor(t/12));
const GF0={c1:'#d8232a',c2:'#ffffff',c3:'#111111',x:[],pat:'diag',ps:100,pr:0,po:100,pz:'tutto',fl:0,p2:'',o2:100,z2:'tutto',txt:'#ffffff',to:'',f:'bc',mode:'una',sb:1,bs:100,bx:29,by:0,sm:1,mz:85,mx:85,my:0,lk:'',lx:13,ly:0,lz:100,lr:0,lc:'',lb:'no',ln:1,img:'',cs:'#16191b',cb:'#1d2023',ct:'#17191b',cu:'',fin:'lucida',mir:'uguali',st:[]};
/* Posizioni di partenza di testi e logo su ogni prodotto */
const GFK={ski:{},boot:{pat:'sfuma',c3:'#23282c',bx:57,by:67,bs:100,mx:69,my:-9,mz:80,lx:69,ly:-30,cs:'#d9dfe3',cb:'#23282c',ct:'#23282c'},pole:{pat:'bande',bx:38,mx:72,lx:22,lz:85,cs:'#16191b',cb:'#16191b',ct:'#16191b'},
  helm:{pat:'tinta',c3:'#23282c',bx:60,by:-4,bs:100,mx:72,my:17,mz:62,lx:30,ly:-5,lz:100,cs:'#1b1f22',cb:'#1b1f22',ct:'#1b1f22',cu:'#3a4652'},gogg:{pat:'tinta',c3:'#23282c',bx:8.5,by:0,bs:100,mx:91.5,my:0,mz:85,lx:18.3,ly:0,lz:50,lk:'no',cs:'#1b1f22',cb:'#e0662a',ct:'#1b1f22'}};
/* Con la visiera il logo sale sopra la cerniera e il marchio arretra */
const HLAY={no:{bx:60,by:-4,mx:72,my:17,lx:30,ly:-5},si:{bx:66,by:-2,mx:75,my:18,lx:46,ly:-40}};
function blank(seg,name){
  const k=SEG[seg].k,B=PRE[seg],m={id:G.nid++,name,seg,pub:'u',...B,lens:Object.fromEntries(keys(SEG[seg].lens).map(L=>[L,0])),st:'bozza',stock:0,av:0,plan:0,out:0,q:0,made:0,sold:0,rev:0,nov:1,due:0,medal:0,vn:0,vs:0,tr:{},gfx:{...GF0,...GFK[k],x:[],st:[],c1:G.co.color,f:G.co.f||'bc'}};
  if(k==='ski')m.shape=B.plate==='gs'?'race':'round';
  if(k==='boot'){const f=keys(SEG[seg].fl).map(Number);m.fl=Object.fromEntries(f.map(x=>[x,1]));m.vol={[volOf(m.last)]:m.last}}
  if(k==='helm'&&m.h_vis!=='no')Object.assign(m.gfx,HLAY.si);
  if(seg==='bkd'){m.gfx.ly=-14;m.gfx.my=6;m.gfx.lz=80}
  m.price=Math.round(SEG[seg].price*.95/KIND[k].rd)*KIND[k].rd;return m;
}
const model=id=>G.models.find(m=>m.id===+id), live=()=>G.models.filter(m=>m.st==='vendita');
const myScore=s=>score(s,perf(s,{own:1}));
/* Voto pubblico da 1 a 10: esiste solo dopo le prove */
const vote=m=>m.vn>0?m.vs/m.vn:0;
const rel=m=>myScore(m)/SAVG[m.seg], estVote=m=>clamp(7+(rel(m)-1)*14,3,9.8);

/* Domanda annua per paese e prodotto. Il totale dei concorrenti si calcola una volta al mese */
function compTot(r,seg){
  const k=G.t+'|'+G.co.name;if(cKey!==k){cTot={};cKey=k;wv++}
  const id=r+seg;if(cTot[id]!==undefined)return cTot[id];
  /* la forza di un modello è uguale ovunque, tranne nel paese del marchio: si calcola una volta al mese */
  let T=cTot[seg];if(!T){const S=SEG[seg],avgP=segAvgPrice(seg),avg=SAVG[seg]*(1+.0012*Math.min(G.t,120)),h={};let t=0;for(const c of CPS[seg]){const w=compA(c,'',S,avgP,avg);t+=w;h[BRAND[c.b].r]=(h[BRAND[c.b].r]||0)+w}T=cTot[seg]={t,h,avgP,avg}}
  return cTot[id]={tot:(T.t+.5*(T.h[r]||0))*1.35,avgP:T.avgP,avg:T.avg};
}
const bwOf=b=>+((G.cv||{}).bw||{})[b]||1, tnOf=s=>+((G.cv||{}).tn||{})[s]||1;
let wv=0;
const compA=(c,r,S,avgP,avg)=>{if(c.wv!==wv){c.wv=wv;c.w=NK[c.seg]*powOf(c.b,c.k)*bwOf(c.b)*(1+(G.bp[c.b]||0))*Math.pow(cScore(c)/avg,5)*Math.pow(avgP/effPrice(cPrice(c),c.s),S.el)}return c.w*(BRAND[c.b].r===r?1.5:1)};
const segSize=(r,seg)=>KIND[SEG[seg].k].base*REG[r].s*SEG[seg].mix*tnOf(seg)*(REG[r].f[like(seg)]||1)*(REG[r].south?G.snow.s:G.snow.n);
function demand(r,only){
  const out=[],me=live().concat(only&&!live().includes(only)?[only]:[]);if(!G.open[r]||!me.length)return out;
  const dl=Math.pow(clamp(G.dealers[r]/REG[r].max,0,1),.5),aw=G.aware[r],B=sponsorBoost(r),hq=home();
  for(const seg of new Set(me.map(m=>m.seg))){
    const S=SEG[seg],K=KIND[S.k],{tot,avgP,avg}=compTot(r,seg);
    const on=(.055+(G.tech.ecom?.02:0)+(owned('negozi')?.012:0))*K.on;
    /* margine ai negozi e giorni di pagamento spostano solo il canale negozi */
    const sh=dl*Math.pow(.6/(G.wh||.6),1.3)*[.94,1,1.05][G.dt];
    const mine=me.filter(m=>m.seg===seg).map(m=>{
      const v=vote(m),tv=v?clamp(1+.085*(v-7)*Math.min(1,m.vn/60)-.1*(1-Math.min(1,m.vn/20)),.72,1.28):.9;
      const a=6*K.mul*Math.pow(aw,.7)*Math.pow(clamp(myScore(m)/avg,.3,1.35),5)*Math.pow(avgP/effPrice(m.price,m),S.el)*coverage(m)*m.nov*((m.q||72)/75)*Math.pow(G.rep/50,.7)*(1+.12*m.medal)*(m.pub==='u'?1:.72)*tv*(1+((m.tr||{})[r]||0)+raceBoost(seg,r))*(1+(B[like(seg)]||0)+B.all)*(1+ADH*((G.mh||{})[S.k]||0));
      return {m,on:a*on,shop:a*sh}});
    const mt=sum(mine,x=>x.on+x.shop),size=segSize(r,seg)*demX(r,seg);
    for(const x of mine)out.push({m:x.m,r,shop:size*x.shop/(tot+mt),on:size*x.on/(tot+mt)});
  }
  return out;
}
const yearly=m=>sum(keys(G.open),r=>sum(demand(r,m).filter(x=>x.m===m),x=>x.shop+x.on));

/* Capacità di una fabbrica: ogni prodotto ha le sue macchine, gli operai sono in comune */
function capacity(f=FAB0){
  const o={},A=G.tech.auto?1.25:1,L=live().filter(m=>plantOf(m)===f);
  for(const k in KIND){const c={};for(const x in MACH)if(MACH[x].k===k)c[x]=(f.mach[x]||0)*MACH[x].cap*A;const min=Math.min(...Object.values(c));
    const need=sum(L.filter(m=>kind(m)===k),m=>m.plan*(KIND[k].flat?1:labor(m)/KIND[k].lb));o[k]={c,min:Math.floor(min),neck:keys(c).find(x=>c[x]===min),need}}
  const op=f.op*PROD*(G.tech.auto?1.15:1),opNeed=sum(L,m=>m.plan*labor(m));
  return {k:o,op,opNeed};
}
const PROD=64;
const wage=k=>wageOf(k,FAB0), enX=()=>effX('ener')*(G.sol?.65:1);
const spYear=s=>s.c*(s.y>1?.9:1);
function fixed(){
  /* nel garage il primo progettista sei tu: niente stipendio */
  const S=sum(keys(STAFF),k=>Math.max(0,G.staff[k]-(k==='eng'&&G.diff==='garage'?1:0))*wage(k))+sum(G.fac||[],f=>f.op*wageOf('op',f)+facBoss(f)),m=sum(keys(MACH),k=>machN(k)*MACH[k].u)*enX(),a=sum(G.ath,y=>y.cost/12),mk=sum(Object.values(G.mk),x=>x),rent=(G.diff==='garage'?2500:5000)+sum(G.fac||[],facRent)+m,dl=sum(keys(G.open),r=>G.dealers[r]*9),sp=sum(G.sp,x=>spYear(x)/12);
  const rev=revOf(12)/12,ins=(G.ins.cr?rev*.004+60:0)+(G.ins.sn?rev*.012+250:0)+(G.ins.rc?rev*.004+120:0),it=interest();
  const sto=sum(G.st||[],stCost);
  return {staff:S,rent,ath:a,mk,dl,sp,ins,sto,int:it,tot:S+rent+a+mk+dl+sp+ins+sto+it};
}
/* ---- Contabilità per competenza. Attivo = passivo + patrimonio netto, verificato a ogni simulazione ---- */
let B={cost:{}};
const X=(k,a)=>{if(a)B.cost[k]=(B.cost[k]||0)+a}, payX=(k,a)=>{G.cash-=a;X(k,a)}, gain=(k,a)=>{G.cash+=a;income(k,a)}, income=(k,a)=>{B.oth[k]=(B.oth[k]||0)+a;B.rev+=a};
/* Spese decise dal giocatore tra un mese e l'altro. type: 'mat' o 'imm' = investimento ammortizzato */
function spend(k,a,type,months,tag){G.cash-=a;if(type)G.assets.push({n:k,k:tag,c:a,left:months,tot:months,t:type});else G.pend[k]=(G.pend[k]||0)+a}
const pendIn=(k,a)=>{G.pin=G.pin||{};G.pin[k]=(G.pin[k]||0)+a};
const netA=a=>a.c*a.left/a.tot, stockVal=()=>sum(G.models,m=>m.stock*(m.av||0))+sum(G.ed||[],e=>e.left*e.av), fixNet=t=>sum(G.assets.filter(a=>a.t===t),netA), partVal=()=>sum(Object.values(G.own),o=>o.paid)+sum(Object.values(G.firms),o=>o.paid);
const debtTot=()=>sum(G.loans,l=>l.p), payTot=()=>sum(G.pay,p=>p.a), payAcq=()=>sum(G.pay.filter(p=>p.q),p=>p.a), recvTot=()=>sum(G.recv,r=>r.a);
/* costi e ricavi già pagati ma non ancora nel conto economico del mese */
const pendNet=()=>sum(Object.values(G.pend||{}),x=>x)-sum(Object.values(G.pin||{}),x=>x);
const equity=()=>G.cash+recvTot()+stockVal()+fixNet('mat')+fixNet('imm')+partVal()-debtTot()-payTot()-G.taxp;
const balanceGap=()=>equity()+pendNet()-(G.cap+G.re);
const revOf=n=>sum(G.hist.slice(-n),h=>h.rev);
const NOE=['Ammortamenti','Interessi','Imposte'];
const ebitda=(n=12)=>sum(G.hist.slice(-n),h=>h.rev-sum(keys(h.cost).filter(k=>!NOE.includes(k)),k=>h.cost[k]));
const interest=()=>sum(G.loans,l=>l.p*l.r/12)+Math.max(0,-G.cash)*.095/12;
function rating(){
  const as=Math.max(1,G.cash>0?G.cash:0)+recvTot()+stockVal()+fixNet('mat')+fixNet('imm')+partVal(),eq=equity(),sv=sum(G.loans,l=>l.inst*12)+interest()*12,e=ebitda(),liq=(Math.max(0,G.cash)+recvTot())/Math.max(1,payTot()+G.taxp+sv/2+fixed().tot);
  const s=clamp(eq/as,0,1)*42+clamp(sv?e/sv:(e>0?3:1),0,3)/3*33+clamp(liq/3,0,1)*25;
  const L=[['AAA',88,.004],['AA',78,.008],['A',67,.013],['BBB',55,.021],['BB',42,.034],['B',28,.052],['CCC',14,.085],['D',-1,.13]],r=L.find(x=>s>=x[1]);return {s:Math.round(s),n:r[0],sp:r[2],eq:eq/as,cov:sv?e/sv:null,liq};
}
const BASE=.026;
const LOAN={mutuo:{n:'Mutuo a 5 anni',m:60,x:0,d:'Rata mensile costante. Per macchinari e crescita.'},stag:{n:'Prestito stagionale a 9 mesi',m:9,x:.006,bullet:1,d:'Solo interessi, capitale tutto alla fine. Copre la produzione estiva.'},bond:{n:'Minibond a 7 anni',m:84,x:.012,bullet:1,min:1e6,d:'Da 1 milione, si rimborsa alla scadenza. Serve almeno un rating BBB.'}};
const loanRate=k=>BASE+rating().sp+LOAN[k].x;
const debtMax=()=>Math.max(0,Math.round((DIFF[G.diff].cash*.5+Math.max(0,equity())*.45+Math.max(0,ebitda())*1.6)/1e4)*1e4), debtFree=()=>Math.max(0,debtMax()-debtTot());
const fido=()=>Math.round((DIFF[G.diff].cash*.12+revOf(12)*.07)/1e3)*1e3;
function borrow(k,a,name,rate){const L=LOAN[k]||{m:48},r=rate||loanRate(k),i=r/12,inst=L.bullet?a*i:a*i/(1-Math.pow(1+i,-L.m));G.loans.push({id:G.nid++,n:name||L.n,p:a,r,left:L.m,inst,b:L.bullet?1:0});if(!name)G.cash+=a}
function repay(id,a){const l=G.loans.find(x=>x.id===+id);if(!l)return;a=Math.min(a,l.p,Math.max(0,G.cash));const k=l.p?(l.p-a)/l.p:0;G.cash-=a;l.p-=a;l.inst*=k;if(l.p<1)G.loans=G.loans.filter(x=>x!==l)}
const value=()=>Math.max(0,equity()-(G.si||0))+revOf(12)*.55*(G.rep/60)+Math.max(0,ebitda())*2;
function invest(){const v=value()*.1/.9*.93;G.cash+=v;G.cap+=v;G.share*=.9;if(!G.div)G.div=.2;return v}
const buyback=()=>value()*.1*1.08;
function factoring(){const a=recvTot();G.recv=[];G.cash+=a*.968;G.pend['Sconto fatture']=(G.pend['Sconto fatture']||0)+a*.032;return a*.968}

/* ---- Magazzino per misura: la somma di m.zs è sempre m.stock ---- */
/* Divide q paia intere secondo i pesi w, senza perderne nessuna */
function alloc(q,w){const l=keys(w),t=sum(l,k=>w[k]),o={};let c=0,u=Math.random(),a=Math.floor(u);l.forEach((k,i)=>{c+=t?w[k]/t*q:q/l.length;const b=Math.floor((i===l.length-1?q:c)+u);o[k]=b-a;a=b});return o}
function zfix(m){
  const l=lensOf(m).map(String),z=m.zs||{};
  if(!m.zs||Math.abs(sum(Object.values(z),x=>x)-m.stock)>.01||keys(z).some(k=>!l.includes(k)))m.zs=alloc(m.stock,refWeights(m));
  for(const k of l)m.zs[k]=m.zs[k]||0;return m.zs;
}
/* Quello che i clienti cercano davvero quest'anno: si scosta un po' dalle previsioni */
const wantW=m=>{const w=refWeights(m),z=m.zt||{};for(const L in w)w[L]*=+z[L]||1;return w};
const newTaste=m=>{m.zt={};for(const L of lensOf(m))m.zt[L]=Math.round(clamp(1+rnd(-.2,.2),.75,1.3)*100)/100;m.zl={};m.zy={}};
/* Toglie n paia qualsiasi, in proporzione a quello che c'è */
function takeAny(m,n){const z=zfix(m),o=alloc(n,z);for(const L in o){o[L]=Math.min(o[L],z[L]);z[L]-=o[L]}let r=n-sum(Object.values(o),x=>x);for(const L in z)if(r>0){const x=Math.min(r,z[L]);z[L]-=x;o[L]+=x;r-=x}return o}
/* Vendita per misura: chi non trova la sua accetta quella vicina con probabilità sw, gli altri rinunciano */
function takeSize(m,q,sw){
  const z=zfix(m),l=lensOf(m),w=alloc(q,wantW(m)),o={};m.zl=m.zl||{};
  l.forEach(L=>{const x=Math.min(w[L]||0,z[L]);o[L]=x;z[L]-=x});
  l.forEach((L,i)=>{let miss=(w[L]||0)-o[L];if(miss<=0)return;let k=rint(miss*sw);for(const j of [i+1,i-1]){const N=l[j];if(N===undefined||k<=0)continue;const x=Math.min(k,z[N]);z[N]-=x;o[N]+=x;k-=x;miss-=x}if(miss>0)m.zl[L]=(m.zl[L]||0)+miss});
  return o;
}
/* Pesi di produzione: automatici secondo le previsioni, oppure le paia scelte dal giocatore */
const planW=m=>m.pz&&sum(lensOf(m),L=>+m.pz[L]||0)>0?Object.fromEntries(lensOf(m).map(L=>[L,+m.pz[L]||0])):null;
function putStock(m,q){
  const z=zfix(m),p=planW(m);let w=p;
  if(!w){const r=refWeights(m),t=m.stock+q;w={};for(const L in r)w[L]=Math.max(0,t*r[L]-(z[L]||0));if(!sum(Object.values(w),x=>x))w=r}
  const a=alloc(q,w);for(const L in a)z[L]=(z[L]||0)+a[L];
}
/* Passa dalla divisione automatica a quella manuale e viceversa */
function sizeMode(m,man){if(!man){delete m.pz;return}m.pz=alloc(m.plan||0,refWeights(m))}
function setPlan(m,v){m.plan=v;if(m.pz)m.pz=alloc(v,planW(m)||refWeights(m))}
/* Piano suggerito dalle vendite: quello che si è venduto più quello che è mancato */
function learnPlan(m){const w={};for(const L of lensOf(m))w[L]=(+(m.zy||{})[L]||0)+(+(m.zl||{})[L]||0);const t=sum(Object.values(w),x=>x);if(t<1)return false;for(const L in w)w[L]+=t*.01;m.pz=alloc(m.plan||0,w);return true}

function addRev(m,r,ch,q,net,by){const a=q*net,k=kind(m);B.rev+=a;B.units+=q;B.rk[k]+=a;B.uk[k]+=q;B.reg[r]=(B.reg[r]||0)+q;B.rr[r]=(B.rr[r]||0)+a;B.ch[ch]+=a;m.rev+=a;m.ry=(m.ry||0)+a;m.uy=(m.uy||0)+q;m.sold+=q;G.year.units+=q;m.sz=m.sz||{};m.zy=m.zy||{};for(const L in by)if(by[L]){m.sz[L]=(m.sz[L]||0)+by[L];m.zy[L]=(m.zy[L]||0)+by[L]}return a}
function sell(m,q,net,r,ch,later){
  q=Math.min(Math.floor(q),m.stock);if(q<=0)return 0;
  const by=ch==='nolo'?takeAny(m,q):takeSize(m,q,ch==='shop'?.6:.35);q=sum(Object.values(by),x=>x);if(q<=0)return 0;
  const f=REG[r].cur==='EUR'?1:fxr(r),a=addRev(m,r,ch,q,net*f,by),c=q*(m.av||0);
  X('Costo del venduto',c);m.cy=(m.cy||0)+c;m.stock-=q;if(!m.stock)m.av=0;
  payX('Trasporti e dazi',q*freight(r,kind(m),net,plantOf(m).hq));if(G.hedge&&f!==1)payX('Copertura cambi',a*.006);
  if(later)G.recv.push({t:G.t+later,a});else G.cash+=a;return q;
}
function dumpStock(m,L){
  const z=zfix(m),n=L===undefined?m.stock:z[L]||0,a=n*exVat(m.price)*.34;if(!n)return 0;
  G.cash+=a;pendIn('Svendite',a);G.pend['Costo del venduto']=(G.pend['Costo del venduto']||0)+n*m.av;m.sold+=n;G.year.units+=n;m.stock-=n;if(L===undefined)m.zs=null;else z[L]=0;if(!m.stock)m.av=0;zfix(m);
  G.rep=clamp(G.rep-(L===undefined?1:.3),5,100);return a;
}
const rint=x=>Math.floor(x)+(Math.random()<x%1?1:0);
const labSpeed=()=>(1+Math.max(0,G.staff.eng-1)*.15)*(owned('lab')?1.25:1);
const south=r=>!!REG[r].south, seasonIdx=r=>south(r)?(mIdx()+6)%12:mIdx();

function step(){
  if(G.over)return;
  const mi=mIdx(),PX=effX('promo');B={t:G.t,rev:0,units:0,cost:{},oth:{},reg:{},rr:{},rk:perK(),uk:perK(),ch:{shop:0,on:0,nolo:0,sto:0},made:0,load:0,lost:0};
  for(const k in G.pend)X(k,G.pend[k]);for(const k in G.pin||{})income(k,G.pin[k]);G.pend={};G.pin={};
  /* incassi e pagamenti in scadenza */
  let col=0;G.recv=G.recv.filter(r=>r.t<=G.t?(col+=r.a,false):true);if(col){const bad=col*(G.ins.cr?.0012:.009)*rnd(.3,1.7);G.cash+=col-bad;X('Perdite su crediti',bad)}
  G.pay=G.pay.filter(p=>p.t<=G.t?(G.cash-=p.a,false):true);
  if(mi===5&&G.taxp){G.cash-=G.taxp;G.taxp=0}
  for(const c in G.fx)if(!keys(REG).some(r=>REG[r].cur===c))delete G.fx[c];
  for(const r in REG){const c=REG[r].cur;if(c!=='EUR'&&!B['f'+c]){B['f'+c]=1;const x=G.fx[c]||1;G.fx[c]=clamp(x+(1-x)*.04+rnd(-.022,.022),.7,1.35)}}for(const k in B)if(/^f[A-Z]{3}$/.test(k))delete B[k];
  /* ricerca e prototipi */
  const labV=labSpeed();diyStep(labV);if(G.res){G.res.left-=labV;if(G.res.left<=0){const k=G.res.id;G.tech[k]=1;G.res=null;if(k==='bio')G.rep=clamp(G.rep+8,0,100);say('Ricerca completata: '+TECH[k].n,TECH[k].d,'good')}}
  for(const m of G.models)if(m.st==='prototipo'&&--m.due<=0){m.st='pronto';say(`Il prototipo ${m.name} è pronto`,'Fallo provare prima del lancio: i negozi si fidano dei voti.','good')}
  for(const m of G.models)if(m.rn&&--m.rn<=0)renewed(m);
  for(const m of G.models)if((m.add||[]).length){const ok=m.add.filter(a=>--a.t<=0);m.add=m.add.filter(a=>a.t>0);if(ok.length){const pw=planW(m);ok.forEach(a=>putAdd(m,a.k,a.v));if(pw){const w=refWeights(m),t=sum(Object.values(pw),x=>x);for(const a of ok)if(a.k==='len')pw[a.v]=w[a.v]*t;m.pz=alloc(m.plan||0,pw)}zfix(m);say(`${m.name}: ${ok.map(a=>addName(m,a.k,a.v)).join(', ')} in vendita`,'Gli stampi sono arrivati: da questo mese la fabbrica produce anche queste misure.','good')}}
  produce();
  if(mi===10||mi===4){const s=mi===4?'s':'n',v=G.snow[s]=rnd(.82,1.14);if(s==='n'||keys(G.open).some(south))say((s==='s'?'Emisfero sud: ':'')+(v>1.03?'grandi nevicate':v<.92?'poca neve':'inverno nella media'),v>1.03?'La domanda sale.':v<.92?'I negozi riordinano meno del solito.':'Domanda in linea con le previsioni.',v>1.03?'good':v<.92?'bad':'info');
    if(s==='n'&&v<.92&&G.ins.sn){const x=revOf(12)*.07;gain('Indennizzo assicurativo',x);say('L\'assicurazione neve paga','Ricevi '+Math.round(x).toLocaleString('it-IT')+' €.','good')}}
  if(mi===2)preorders();
  const dt=[1,2,3][G.dt];
  if(mi>=8&&mi<=10)for(const o of G.orders){const m=model(o.m);if(m)o.s+=sell(m,o.q-o.s,o.n||wholesale(o.p,o.r),o.r,'shop',dt)}
  if(mi===11&&G.orders.length){const t=sum(G.orders,o=>o.q),s=sum(G.orders,o=>o.s),f=t?s/t:1;
    if(t){G.rep=clamp(G.rep+(f-.85)*12,5,100);say(f>.97?'Preordini consegnati tutti':`Consegnato il ${Math.round(f*100)}% dei preordini`,f>.85?'I negozianti si fidano di te.':'I negozianti rimasti senza merce non dimenticano: la reputazione cala.',f>.85?'good':'bad')}G.orders=[]}
  const z0={};for(const m of live())for(const L in m.zl||{})z0[m.id+'|'+L]=m.zl[L];
  const sw=[.2,.08,0,0,0,0,0,0,0,.18,.27,.27],ow=[.18,.1,.05,.02,.01,.01,.01,.02,.06,.12,.19,.23];
  for(const r of keys(G.open)){const si=seasonIdx(r);
    for(const x of demand(r)){
      const pre=south(r)?1.02:x.m.pre===yrSeason()?.5:.7,qs=rint(x.shop*pre*sw[si]*rnd(.85,1.15)),qo=rint(x.on*ow[si]*rnd(.8,1.2));
      const s=sell(x.m,qs,wholesale(x.m.price,r)*PX,r,'shop',dt),o=sell(x.m,qo,exVat(x.m.price,r)*PX*(G.tech.fit?1.08:1)-KIND[kind(x.m)].os,r,'on',0);B.lost+=qs+qo-s-o}}
  const hole=live().map(m=>({m,l:keys(m.zl||{}).sort((a,b)=>m.zl[b]-m.zl[a])[0]})).filter(x=>x.l&&x.m.stock>30&&x.m.zl[x.l]-(z0[x.m.id+'|'+x.l]||0)>Math.max(8,B.lost*.15)).sort((a,b)=>b.m.zl[b.l]-a.m.zl[a.l])[0];
  if(hole)say(`${hole.m.name}: manca la misura ${addName(hole.m,'len',hole.l)}`,`In magazzino ci sono ${hole.m.stock.toLocaleString('it-IT')} ${unK(hole.m)}, ma non quella che cercano. Sistema le misure in Fabbrica.`,'bad');
  else if(B.lost>40)say(`Scaffali vuoti: ${B.lost.toLocaleString('it-IT')} vendite perse`,'La richiesta ha superato il magazzino. Aumenta la produzione prima dell\'autunno.','bad');
  if(B.units&&(mi>=11||mi<4)){const L=live();let w=0;for(const m of L)w+=B.units/L.length*clamp((78-m.q)*.0016+(55-perf(m).a.dur)*.0008,.002,.12)*unitCost(m).tot*1.3;payX('Garanzie',w)}
  for(const e of effs('roy'))gain('Licenze',e.x);contracts(mi);sponsors(mi);tests();holdings(mi);dealsStep(mi);stores(mi);editions(mi);
  /* spese fisse, ammortamenti, rate */
  const F=fixed();payX('Personale',F.staff);payX('Fabbrica e affitti',F.rent);payX('Pubblicità',F.mk);payX('Squadra corse',F.ath);payX('Rete negozi',F.dl);payX('Sponsorizzazioni',F.sp);payX('Assicurazioni',F.ins);payX('Negozi di proprietà',F.sto);payX('Interessi',F.int);
  payX('Magazzino',sum(G.models,m=>m.stock*KIND[kind(m)].wh));
  for(const l of G.loans){l.left--;const i=l.p*l.r/12;if(l.b){if(l.left<=0){G.cash-=l.p;l.p=0}}else{const p=Math.min(l.p,l.left<=0?l.p:l.inst-i);G.cash-=p;l.p-=p}}G.loans=G.loans.filter(l=>l.p>1);
  let dep=0;for(const a of G.assets){dep+=a.c/a.tot;a.left--}G.assets=G.assets.filter(a=>a.left>0);X('Ammortamenti',dep);
  /* merce ferma: ogni anno perde valore */
  if(mi===3)for(const m of G.models)if(m.stock&&m.nov<.8){const s=m.stock*m.av*.15;m.av*=.85;X('Svalutazione magazzino',s)}
  if(mi===3)for(const e of G.ed||[])if(e.left&&G.t-e.t>12){const s=e.left*e.av*.3;e.av*=.7;X('Svalutazione magazzino',s)}
  awareness(mi);race(mi);if(mi===8&&live().length)skiTest();rivals(mi);
  if(mi===3){for(const m of G.models){if(m.st==='vendita'&&Math.max(m.lt,m.rt||0)<G.t-3)m.nov=Math.max(.62,m.nov*.87);for(const r in m.tr||{})m.tr[r]*=.5}springRace()}
  if(mi===8)autumnRace();
  B.tot=sum(Object.values(B.cost),x=>x);G.year.rev+=B.rev;G.year.cost+=B.tot;G.re+=B.rev-B.tot;
  if(mi===3)closeYear();
  B.cash=G.cash;B.eq=equity();G.hist.push(B);if(G.hist.length>60)G.hist.shift();G.last=B;
  topUp();const lim=fido();if(G.cash<-lim){G.debt++;if(G.debt>=5){G.over=1;say('Fallimento','Cinque mesi oltre il fido: la banca chiude i conti.','bad')}else say('La banca è preoccupata',`Conto oltre il fido da ${G.debt} ${G.debt>1?'mesi':'mese'}. Al quinto si chiude.`,'bad')}else G.debt=0;
  moving();G.t++;happen();goals();
}
/* ---- Trasloco della fabbrica: si paga subito, la produzione interna si ferma e poi serve un rodaggio ---- */
const RODA=6, placeOk=(hq,pl)=>Object.hasOwn(HQ,hq)&&(!pl||(SEDI[hq]||[]).some(z=>z.id===pl));
function moveQ(hq,pl,p=FAB0){
  const a=p.hq,same=a===hq,near=REG[a].bloc===REG[hq].bloc,f=same?.6:near?1:1.7,now=siteOf(p).wage,to=siteOf({hq,pl}).wage,S=G.staff,us=p.id?0:S.eng+S.sales+S.mkt;
  const kit=Math.round((6e4+sum(keys(MACH),k=>(p.mach[k]||0)*MACH[k].c)*.25)*f/1e3)*1e3,stock=Math.round(sum(G.models.filter(m=>plantOf(m)===p),m=>m.stock*KIND[kind(m)].mv)*f/100)*100;
  /* gli operai non seguono la fabbrica: tre mensilità a chi resta e 2.500 € per formare ogni nuovo assunto; gli altri hanno un rimborso */
  const people=Math.round((p.op*(3*wageOf('op',p)+2500)*(same?.5:1)+us*(same?1500:4000))/100)*100,open=G.open[hq]?0:REG[hq].open;
  return {kit,stock,people,open,tot:kit+stock+people+open,m:same?2:near?3:4,save:(p.id?p.op*STAFF.op.w+4500:sum(keys(STAFF),k=>S[k]*STAFF[k].w))*(now-to)};
}
function startMove(hq,pl,p=FAB0){
  if(p.mv||p.up>G.t||!placeOk(hq,pl)||facSame(hq,pl))return false;const q=moveQ(hq,pl,p);if(G.cash<q.tot)return false;
  spend('Trasloco della fabbrica',q.tot-q.open);if(q.open)openHome(hq,q.open);
  p.mv={hq,pl:pl||'',left:q.m};return true;
}
function moving(){
  for(const f of plants()){
    if(f.id&&f.up===G.t+1)say(`Nuova fabbrica pronta: ${facName(f)}`,'Da adesso può produrre. Compra le macchine, assumi gli operai e assegnale un prodotto.','good');
    if(!f.mv||--f.mv.left>0)continue;const {hq,pl}=f.mv;if(f.id)Object.assign(f,{hq,pl,mv:null,rd:G.t+1+RODA});else{G.co={...G.co,hq,pl};G.mv=null;G.rd=G.t+1+RODA}G.open[hq]=1;
    say(`La fabbrica riparte: ${facName(f)}`,`La produzione può ricominciare. Per ${RODA} mesi la squadra nuova prende la mano e la qualità è un po' più bassa.`,'good')}
}
/* Ricavo netto per paio equivalente lavorato per altri marchi */
const CTR=24;
function produce(){
  const L=live(),stop=G.cash<-fido();
  if(stop){if(L.some(m=>m.plan||m.out))say('Fornitori fermi','Hai superato il fido: niente materiali, niente produzione. Chiedi un prestito o svendi il magazzino.','bad');return}
  let used=0,all=0,job=0;
  for(const f of plants()){
    const cp=capacity(f),on=facOn(f)&&!stopF(f),M=L.filter(m=>plantOf(m)===f),kk={};let op=0;for(const k in KIND){const c=cp.k[k];kk[k]=c.need>c.min?c.min/c.need:1;op+=sum(M.filter(m=>kind(m)===k),m=>m.plan*kk[k]*labor(m))}
    const ko=!on?0:op>cp.op?cp.op/op:1,load=on?Math.min(1,op/Math.max(1,cp.op)):0;used+=load*cp.op;all+=cp.op;
    if(G.ct&&on){let im=0;for(const k in KIND){const c=cp.k[k];im+=Math.max(0,c.min-c.need)*KIND[k].lb}
      const w=Math.min(Math.max(0,cp.op-op),im)*.8;if(w>=1)job+=w}
    for(const m of M){
      const mk=(q,qual,c)=>{if(q<=0)return;const n=m.stock+q;m.q=((m.q||qual)*m.stock+qual*q)/n;m.av=((m.av||0)*m.stock+c*q)/n;putStock(m,q);m.stock=n;m.made+=q;B.made+=q;if(G.pt)G.pay.push({t:G.t+G.pt+1,a:q*c});else G.cash-=q*c};
      const H=siteOf(f),base=70+H.q+qualX(f)+(H.b[kind(m)]||0)-(f.rd>G.t?3:0)+SUPP[G.supp].q+(G.tech.qc?8:0)+(owned('lab')?3:0)+clamp(G.staff.eng,0,6);
      mk(Math.floor(m.plan*kk[kind(m)]*ko+1e-6),clamp(base-(load>.95?4:0)+rnd(-3,3),30,99),unitCost(m).tot);
      mk(m.out,clamp(68+SUPP[G.supp].q*.5+rnd(-3,3),30,99),outCost(m));
    }
  }
  B.load=used/Math.max(1,all);if(job)gain('Lavoro conto terzi',job*CTR);
}
/* ---- Negozi di proprietà ---- */
const priceL=r=>HQ[r]?HQ[r].wage:.75, resOf=r=>RESORT.filter(z=>z[2]===r).sort((a,b)=>visits(b)-visits(a)).slice(0,30);
const stMax=r=>Math.max(1,Math.min(12,Math.ceil(REG[r].s*70)));
/* visite all'anno: in stazione dipendono dalle presenze stimate del comprensorio */
const stVis=s=>s.k==='sta'?Math.round(clamp(visits(RZ[s.z])*.015,2500,18000)/100)*100:STK[s.k].v;
const stRent=s=>Math.round(STK[s.k].rent*(.55+.45*priceL(s.r))*(s.k==='sta'?.6+stVis(s)/20000:1)/50)*50;
const stCost=s=>stRent(s)+STK[s.k].st*2700*priceL(s.r), stFit=s=>Math.round(STK[s.k].fit*(.6+.4*priceL(s.r))/1e3)*1e3;
const stName=s=>s.k==='sta'&&RZ[s.z]?RZ[s.z][1]:`${STK[s.k].n}, ${REG[s.r].n}`;
const stGoods=s=>G.models.filter(m=>m.stock>0&&(s.k==='out'?m.st==='ritirato'||m.nov<.8:m.st==='vendita'));
/* Quanti visitatori comprano: conta la fama, il voto e l'assortimento */
function stConv(s){
  const L=stGoods(s);if(!L.length)return 0;const n=new Set(L.map(kind)).size,v=sum(L,m=>(vote(m)||6.6))/L.length;
  return clamp((.008+.045*Math.pow(G.aware[s.r]||0,.6)*G.rep/60)*clamp(1+(v-7)*.14,.6,1.4)*[0,.62,.86,1,1.06,1.1][n]*Math.min(1,.8+.05*L.length)*(s.k==='out'?1.9:1),0,.16);
}
/* più negozi nello stesso paese si dividono i clienti */
const stSat=s=>1/(1+Math.max(0,(G.st||[]).filter(x=>x.r===s.r&&x.k===s.k).length-1)*.5/Math.max(1,REG[s.r].s*22));
const stYear=s=>stVis(s)*stConv(s)*stSat(s);
function openStore(k,r,z){
  G.st=G.st||[];const s={id:G.nid,k,r,z:k==='sta'?z:'',t:G.t,u:0,rev:0,mg:0,u1:0,p1:0};
  if(!G.open[r]||G.st.filter(x=>x.r===r).length>=stMax(r)||(k==='sta'&&(!RZ[z]||RZ[z][2]!==r||G.st.some(x=>x.z===z))))return null;
  const c=stFit(s);if(G.cash<c)return null;G.nid++;spend('Allestimento negozi',c,'mat',72,'st'+s.id);G.st.push(s);G.dealers[r]*=.97;return s;
}
const stClose=s=>stRent(s)*3;
function closeStore(id){const s=(G.st||[]).find(x=>x.id===+id);if(!s)return;spend('Negozi di proprietà',stClose(s));const l=G.assets.filter(a=>a.k==='st'+s.id),v=sum(l,netA);if(v)G.pend.Minusvalenze=(G.pend.Minusvalenze||0)+v;G.assets=G.assets.filter(a=>!l.includes(a));G.st=G.st.filter(x=>x!==s)}
const SEAS={cit:[.15,.09,.04,.02,.02,.02,.02,.03,.07,.13,.18,.23],sta:[.24,.24,.15,.05,.005,.005,.01,.01,.01,.01,.05,.22],out:[.15,.11,.08,.06,.04,.04,.05,.06,.08,.1,.11,.12]};
function stores(mi){
  for(const s of G.st||[]){
    const L=stGoods(s),q=rint(stYear(s)*SEAS[s.k][seasonIdx(s.r)]*(REG[s.r].south?G.snow.s:G.snow.n)*rnd(.85,1.15)),w={};s.u1=0;s.p1=0;
    /* i clienti si dividono tra i prodotti in base a richiesta e voto */
    for(const m of L)w[m.id]=Math.sqrt(segSize(s.r,m.seg))*Math.pow(clamp(myScore(m)/SAVG[m.seg],.4,1.4),4)*(s.k==='out'?Math.sqrt(m.stock):Math.pow(segAvgPrice(m.seg)/effPrice(m.price,m),1.2));
    if(q&&L.length){const a=alloc(q,w);for(const m of L){const net=exVat(m.price,s.r)*(s.k==='out'?.62:1),c0=m.av,n=sell(m,a[m.id],net,s.r,'sto',0);B.lost+=a[m.id]-n;s.u1+=n;s.p1+=n*(net-c0);s.rev+=n*net}}
    s.u+=s.u1;s.p1-=stCost(s);s.mg+=s.p1;s.hs=(s.hs||[]).concat(Math.round(s.p1)).slice(-12);
    G.aware[s.r]=clamp(G.aware[s.r]+stVis(s)/12*2.2e-7/Math.max(.02,REG[s.r].s)*(1-G.aware[s.r]),.004,.95);if(s.k==='out')G.rep=clamp(G.rep-.03,5,100);
  }
}
/* ---- Edizioni limitate: serie numerate vendute direttamente ai collezionisti ---- */
const edCost=(m,n)=>({fix:KIND[kind(m)].ed,one:Math.round(outCost(m)*1.18)});
const edSign=a=>a?1.2+Math.min(.5,(a.pts||0)/1800)+(a.best===1?.3:a.best<=3?.15:0):1;
const edAth=e=>e.a?G.ath.find(a=>a.n===e.a):null;
/* Collezionisti interessati in un anno. n = paia della serie, p = prezzo */
function edWant(m,n,p,a,me){
  const A=sum(keys(G.open),r=>G.aware[r]*segSize(r,m.seg)),v=vote(m)||6.4,near12=(G.ed||[]).filter(e=>e!==me&&G.t-e.t<12&&e.k===kind(m)).length;
  return 2.2*Math.sqrt(A)*Math.pow(G.rep/55,.8)*clamp(1+(v-7.2)*.28,.35,1.8)*edSign(a)*Math.pow(clamp(p/m.price,.8,4),-2.5)*Math.pow(200/n,.22)*Math.pow(.6,near12)*1.45;
}
function startEd(m,n,p,a,c){
  const k=edCost(m,n),t=k.fix+k.one*n;if(m.st!=='vendita'||G.cash<t)return null;
  spend('Edizioni limitate',k.fix);G.cash-=k.one*n;
  const e={id:G.nid++,m:m.id,k:kind(m),nm:m.name,n,left:n,av:k.one,p,a:a?a.n:'',c,t:G.t+2,rev:0};(G.ed=G.ed||[]).push(e);return e;
}
function editions(mi){
  for(const e of G.ed||[]){
    if(e.left<=0||G.t<e.t)continue;const m=model(e.m);if(!m)continue;
    if(G.t===e.t)say(`${e.nm}: serie numerata di ${e.n} in vendita`,e.a?`Firmata da ${e.a}. I collezionisti guardano a risultati e voti.`:'I collezionisti guardano a fama, voti e prezzo.','good');
    const age=G.t-e.t,q=Math.min(e.left,rint(edWant(m,e.n,e.p,edAth(e),e)*[.14,.09,.06,.04,.03,.03,.03,.05,.09,.13,.15,.16][mi]*(age<2?1.5:age>12?.45:1)*rnd(.75,1.25)));if(!q)continue;
    const w={};for(const r of keys(G.open))w[r]=G.aware[r]*segSize(r,m.seg);const by=alloc(q,w);
    for(const r in by){const x=by[r];if(!x)continue;const net=exVat(e.p,r)*(REG[r].cur==='EUR'?1:fxr(r)),a=x*net;G.cash+=a;B.rev+=a;B.units+=x;B.rk[e.k]+=a;B.uk[e.k]+=x;B.reg[r]=(B.reg[r]||0)+x;B.rr[r]=(B.rr[r]||0)+a;B.ch.on+=a;G.year.units+=x;e.rev+=a;X('Costo del venduto',x*e.av);payX('Trasporti e dazi',x*(freight(r,e.k,net,plantOf(m).hq)+4));if(e.a)payX('Edizioni limitate',a*.06)}
    e.left-=q;
    if(e.left<=0){const f=age<=4;G.rep=clamp(G.rep+(f?2:1),5,100);for(const r of keys(G.open))G.aware[r]=clamp(G.aware[r]+(f?.006:.003)*(1-G.aware[r]),.004,.95);say(`${e.nm}: edizione limitata esaurita`,f?`Serie di ${e.n} finita in ${age+1} ${age?'mesi':'mese'}: se ne parla ovunque.`:`Vendute tutte: erano ${e.n}.`,'good')}
    else if(age===12)say(`${e.nm}: ne restano ${e.left} numerate`,'I collezionisti si sono stancati. La prossima volta fanne meno o abbassa il prezzo.','bad');
  }
  G.ed=(G.ed||[]).filter(e=>e.left>0||G.t-e.t<36);
}
function dumpEd(id){const e=(G.ed||[]).find(x=>x.id===+id);if(!e||!e.left)return 0;const a=e.left*exVat(e.p)*.3;G.cash+=a;pendIn('Svendite',a);G.pend['Costo del venduto']=(G.pend['Costo del venduto']||0)+e.left*e.av;e.dn=e.left;e.left=0;G.rep=clamp(G.rep-3,5,100);return a}
/* Collezione dell'anno: stesso nome e stessa storia, esito incerto. Più progettisti, risultati migliori */
const renewCost=m=>Math.round((protoCost(m)*1.1+mouldCost(m)*.3)/100)*100;
const canRenew=m=>m.st==='vendita'&&!m.rn&&G.t-Math.max(m.lt||0,m.rt||0)>=9;
function startRenew(m){if(!canRenew(m)||G.cash<renewCost(m))return;spend('Rinnovo delle collezioni',renewCost(m));m.rn=2}
function renewed(m){
  m.rn=0;const o=m.adj||{},n={},S=SEG[m.seg].w,luck=rnd(-1,1)*2.6+Math.min(2.2,G.staff.eng*.35);
  for(const q in S)n[q]=Math.round(clamp((+o[q]||0)*.55+luck+rnd(-3.2,3.2),-9,9)*10)/10;
  const b0=myScore(m);m.adj=n;const b1=myScore(m),l=keys(S).sort((a,b)=>(n[b]-(o[b]||0))-(n[a]-(o[a]||0))),nm=q=>ATTRS[kind(m)].find(x=>x[0]===q)[1].toLowerCase();
  m.nov=1;m.rt=G.t;m.ry0=yr();m.vn=(m.vn||0)*.6;m.vs=(m.vs||0)*.6;m.medal=0;
  say(`${m.name}: ecco la versione ${yr()}`,`${b1>=b0?'Cresce soprattutto in':'Perde qualcosa, soprattutto in'} ${nm(b1>=b0?l[0]:l[l.length-1])}. Fallo provare: i voti vecchi contano meno.`,b1>=b0?'good':'bad');
}
/* Quote di mercato per marchio: tutti i paesi indicati, una o più categorie */
function shares(rs,segs){
  const o={me:0,oth:0},S=new Set(segs);let size=0;
  for(const r of rs){const mine={};for(const x of demand(r))if(S.has(x.m.seg))mine[x.m.seg]=(mine[x.m.seg]||0)+x.shop+x.on;
    for(const s of segs){const n=segSize(r,s),t=compTot(r,s),me=Math.min(n,mine[s]||0),left=n-me;size+=n;o.me+=me;o.oth+=left*(1-1/1.35);for(const c of CPS[s])o[c.b]=(o[c.b]||0)+left*compA(c,r,SEG[s],t.avgP,t.avg)/t.tot}}
  return {o,size};
}
const segsOf=k=>keys(SEG).filter(s=>SEG[s].k===k);
function closeYear(){
  const p=G.year.rev-G.year.cost,use=p>0?Math.min(G.loss,p):0,tax=p>0?(p-use)*home().tax:0;G.loss=p>0?G.loss-use:G.loss-p;
  if(tax){B.cost.Imposte=(B.cost.Imposte||0)+tax;B.tot+=tax;G.taxp+=tax;G.re-=tax}
  const n=p-tax;let dv=0;if(n>0&&G.div&&G.cash>n*G.div){dv=n*G.div;G.cash-=dv;G.re-=dv}
  G.years.push({y:yr(),rev:G.year.rev,p:n,u:G.year.units,tax,dv,eq:equity()});
  say(`Bilancio ${yr()-1}/${String(yr()).slice(2)}: ${n>0?'utile':'perdita'} di ${Math.abs(Math.round(n)).toLocaleString('it-IT')} €`,`${G.year.units.toLocaleString('it-IT')} prodotti venduti.${tax?' Imposte da pagare a giugno: '+Math.round(tax).toLocaleString('it-IT')+' €.':''}${dv?' Dividendi: '+Math.round(dv).toLocaleString('it-IT')+' €.':''}`,n>0?'good':'bad');
  for(const m of G.models){m.rl=m.ry||0;m.cl=m.cy||0;m.ul=m.uy||0;m.ry=m.cy=m.uy=0}
  G.year={rev:0,cost:0,units:0};
}
/* Proiezione di cassa: copia la partita e la fa avanzare di un anno senza imprevisti */
function forecast(n=12){
  const keepG=G,keepB=B,R=Math.random,o=[];try{FCT=1;Math.random=()=>.5;G=JSON.parse(JSON.stringify(keepG));cKey='';for(let i=0;i<n&&!G.over;i++){step();o.push({t:G.t-1,cash:G.cash,rev:B.rev,p:B.rev-B.tot})}}finally{FCT=0;Math.random=R;G=keepG;B=keepB;cKey='';bKey='';APC={};syncDiy()}
  return o;
}
/* stagione commerciale: da marzo a febbraio */
const yrSeason=()=>Math.floor((G.t-2)/12);
function preorders(){
  G.orders=[];const by=perK();
  for(const r of keys(G.open))if(!south(r))for(const x of demand(r)){x.m.pre=yrSeason();const q=Math.round(x.shop/demX(r,x.m.seg,1)*.55*rnd(.9,1.15)*(G.fair===yr()?1.25:1));if(q>0){G.orders.push({m:x.m.id,r,q,s:0,p:x.m.price,n:wholesale(x.m.price,r)});by[kind(x.m)]+=q}}
  /* con il limite attivo si accetta solo ciò che le linee possono consegnare entro novembre */
  if(G.lim!==0){const cp=plants().map(f=>[f,capacity(f)]);for(const k in KIND)if(by[k]){const L=live().filter(m=>kind(m)===k),lb=sum(L,m=>labor(m))/L.length,can=sum(cp.filter(([f])=>L.some(m=>plantOf(m)===f)),([,c])=>Math.min(c.k[k].min,c.op/lb))*7*.9+sum(L,m=>m.stock+m.out*7);
    if(by[k]>can){const f=can/by[k];for(const o of G.orders)if(kind(model(o.m))===k)o.q=Math.floor(o.q*f);say(KIND[k].n+': preordini limitati alla capacità',`Hai accettato il ${Math.round(f*100)}% delle richieste. Più macchine, operai o un terzista alzano il limite.`)}}}
  G.orders=G.orders.filter(o=>o.q>0);const n=sum(G.orders,o=>o.q),v=sum(G.orders,o=>o.q*o.n);
  if(n)say(`Preordini: ${n.toLocaleString('it-IT')} prodotti`,`Valgono ${Math.round(v).toLocaleString('it-IT')} €. Vanno consegnati tra settembre e novembre.`,'good');
  else say('Nessun preordine','Non hai prodotti in vendita o la fabbrica è senza capacità. Potrai comunque servire i riordini da ottobre.','bad');
}
/* Campagne dedicate a un solo prodotto: meno notorietà al marchio, più vendite di quel prodotto */
const ADH=.36;
function awareness(mi){
  const FC=perK();
  const op=keys(G.open),tot=sum(op,r=>REG[r].s),L=live(),eff=(1+G.staff.mkt*.08)*(owned('graf')?1.2:1);let sp=0;
  for(const k in MKT){const c=MKT[k],f=(G.mf||{})[k],Q=f?L.filter(m=>kind(m)===f):L,fit=Q.length?Q.filter(m=>c.s.includes(like(m.seg))).length/Q.length:.2,b=G.mk[k]||0,x=b*c.e*(.35+.65*fit)*(k==='demo'?(mi>10||mi<4?1.5:.2):1)*(k==='tv'?clamp(b/4e4,.25,1.5):1);sp+=x*(f?.8:1);if(f&&Q.length)FC[f]+=x}
  G.mh=G.mh||perK();for(const f in FC)G.mh[f]=clamp(G.mh[f]*.8+.2*(1-Math.exp(-FC[f]*eff/(tot*2e5*KIND[f].ad))),0,1);
  if(G.mk.demo&&(mi===11||mi<4))G.rep=clamp(G.rep+Math.min(.8,G.mk.demo/2e4)*(L.some(m=>rel(m)>1)?1:-.5),5,100);
  for(const r of op){
    const x=sp*eff*REG[r].s/tot,vis=(B.reg[r]||0)/(3.2e6*REG[r].s/12);
    const g=.013*Math.pow(x/(REG[r].s*1e5),.7)+vis*.5;
    G.aware[r]=clamp(G.aware[r]+g*(1-G.aware[r])-G.aware[r]*.009,.004,.95);
    if(L.length){const room=1-G.dealers[r]/REG[r].max;G.dealers[r]=Math.max(0,G.dealers[r]+G.staff.sales*2.6/op.length*Math.min(1,REG[r].max/90)*room*(.45+G.rep/90)*(.6+Math.min(1,G.aware[r]*4))*(n=>.8+.4*Math.min(2,n-1)+.1*Math.max(0,n-3))(new Set(L.map(kind)).size))}
  }
  const q=L.filter(m=>m.stock||m.sold);if(q.length&&B.units){const a=sum(q,m=>m.q||70)/q.length;G.rep=clamp(G.rep+(a-70)*.03,5,100)}
}
/* ---- Prove: chi testa dà un voto a ogni qualità ---- */
const snowNow=(r,z)=>{const s=seasonIdx(r);return s>=10||s<=3||(z&&RZ[z]&&RZ[z][7]>=3000)};
function testCost(k,m,n,r,z){const T=TEST[k],pre=m.st==='vendita'&&m.stock>=n?0:unitCost(m).tot*2.2*n,off=kind(m)==='ski'&&k!=='resort'&&k!=='school'&&!snowNow(r)?1.5:1;
  return {fee:(T.fix+T.un*n*KIND[kind(m)].tu)*off*(owned('nolo')?.5:1)*(z&&G.sp.some(s=>s.z===z)?.6:1),pre}}
function startTest(k,mid,n,r,z){
  const m=model(mid),c=testCost(k,m,n,r,z);spend('Prove e campioni',c.fee+c.pre);
  if(!c.pre){const v=n*m.av;takeAny(m,n);m.stock-=n;if(!m.stock)m.av=0;G.pend['Prove e campioni']+=v}
  G.te.push({id:G.nid++,k,m:m.id,n,r,z:z||'',t:G.t+1});
}
const COMM={hi:{grip:'Sul ghiaccio non molla mai',stab:'In velocità sembra sui binari',agil:'Cambia spigolo in un attimo',float:'In fresca galleggia benissimo',ease:'Facile fin dalla prima discesa',light:'Leggerissimo',pop:'Restituisce energia a ogni curva',damp:'Vibrazioni sparite',dur:'Dopo un mese è come nuovo',glide:'Corre più degli altri',power:'Ogni movimento arriva subito allo sci',hold:'Il tallone resta fermo',prec:'Preciso al millimetro',comf:'Comodo tutto il giorno',warm:'Piedi caldi anche a −15',walk:'Si cammina come in scarpe',stiff:'Non flette di un millimetro',swing:'Bilanciamento perfetto',pole_grip:'Impugnatura ottima',safe:'Ci si sente protetti',aero:'Sparisce nel vento',versa:'Va bene ovunque',
  prot:'Dà una sicurezza enorme',rota:'La calotta scorre come promesso',vent:'Testa sempre asciutta',helm_warm:'Caldo senza sudare',helm_comf:'Dopo un\'ora non lo senti più',fit:'Si regola in un attimo, anche con i guanti',visi:'Con la visiera si vede benissimo',fov:'Sembra di non averla addosso',clar:'Immagine nitidissima',cont:'Si legge ogni gobba',fog:'Non si appanna mai',sun:'Perfetta in pieno sole',dim:'Con la nebbia si vede ancora il rilievo',swap:'Lente cambiata in seggiovia',gogg_comf:'Morbida sul viso tutto il giorno',otg:'Gli occhiali ci stanno comodi'},
 lo:{grip:'Sul duro scappa',stab:'Si agita in velocità',agil:'Lento nei cambi',float:'Affonda in neve fresca',ease:'Stanca presto chi non è esperto',light:'Pesante',pop:'Poco vivace',damp:'Trasmette ogni vibrazione',dur:'Si rovina in fretta',glide:'Soletta lenta',power:'Cede quando si spinge',hold:'Il tallone si alza',prec:'Poco preciso',comf:'Fa male dopo un\'ora',warm:'Piedi freddi',walk:'Camminare è una pena',stiff:'Flette troppo',swing:'Sbilanciato',pole_grip:'Impugnatura scomoda',safe:'Protegge poco',aero:'Prende aria',versa:'Va bene solo in pista',
  prot:'Sembra sottile',rota:'Nessuna difesa negli urti di lato',vent:'Si suda',helm_warm:'Freddo alle orecchie',helm_comf:'Preme sulla fronte',fit:'Balla in testa',visi:'La visiera disturba',fov:'Si vede il bordo della montatura',clar:'Immagine un po\' distorta',cont:'Il rilievo sparisce',fog:'Si appanna in coda',sun:'Troppo chiara al sole',dim:'Troppo scura con le nuvole',swap:'Cambiare lente è un\'impresa',gogg_comf:'Preme sul naso',otg:'Gli occhiali non ci stanno'}};
function tests(){
  G.te=G.te.filter(t=>{if(t.t>G.t+1)return true;const m=model(t.m);if(!m)return false;
    const T=TEST[t.k],n=Math.max(3,Math.round(t.n*T.ppl*rnd(.8,1.2))),p=perf(m,{own:1}),av=SEGA[m.seg],w=SEG[m.seg].w,vo={},ns=6/Math.sqrt(n+4)*.35;
    for(const q in w)vo[q]=clamp(7+(p.a[q]-av[q])*.085+rnd(-ns,ns),2.5,10);
    const cost=clamp(7+(1-effPrice(m.price,m)/segAvgPrice(m.seg))*7+(rel(m)-1)*8+rnd(-.2,.2),2,10),gx=m.gfx,look=clamp(6.3+Math.min(1.4,((gx.x||[]).length*.25+(gx.st||[]).length*.06+(gx.img?.4:0)+(gx.pat!=='tinta'?.4:0)))+rnd(-.6,.9),4,10),qual=clamp(7+((m.q||siteOf(plantOf(m)).q+72)-73)*.09+rnd(-.2,.2),3,10);
    const tot=clamp(estVote(m)*.72+qual*.12+cost*.1+look*.06+rnd(-ns,ns),2.5,9.9);
    const l=keys(w).sort((a,b)=>vo[b]-vo[a]),c=(s,q)=>COMM[s][kind(m)+'_'+q]||COMM[s][q],tx=[c('hi',l[0])];if(vo[l[1]]>7.3)tx.push(c('hi',l[1]));if(vo[l[l.length-1]]<7)tx.push(c('lo',l[l.length-1]));
    const buy=clamp(1/(1+Math.exp(-(tot-7.1)*1.7)),.02,.97);
    if(T.w){const k=n*T.w*(t.z&&G.sp.some(s=>s.z===t.z)?1.5:1);m.vn=(m.vn||0)*.9+k;m.vs=(m.vs||0)*.9+k*tot;m.vy=yr();m.tr=m.tr||{};m.tr[t.r]=clamp((m.tr[t.r]||0)+(tot-6.6)*.05*Math.min(1,k/60),-.25,.4);
      const zz=Math.min(1,.05/REG[t.r].s*.2);if(t.k==='press'){for(const r of keys(G.open))G.aware[r]=clamp(G.aware[r]+(tot-6)*.004,.004,.95);G.rep=clamp(G.rep+(tot-6.8)*.9,5,100)}
      else G.aware[t.r]=clamp(G.aware[t.r]+n/2.5e5*(.5+zz)/Math.max(.02,REG[t.r].s)*.25,.004,.95);
      if(t.k==='shop')G.dealers[t.r]=clamp(G.dealers[t.r]+t.n*buy*.45,0,REG[t.r].max);if(t.k==='school')G.rep=clamp(G.rep+(tot-6.8)*.5,5,100)}
    gain('Vendita usato da prova',t.n*(T.w?exVat(m.price)*.28:0));
    G.tr.unshift({id:t.id,k:t.k,m:m.id,nm:m.name,seg:m.seg,n,p:t.n,r:t.r,z:t.z,t:G.t,vo,cost,look,qual,tot,buy,tx});G.tr.length=Math.min(60,G.tr.length);
    say(`Prova finita: ${m.name} prende ${tot.toFixed(1).replace('.',',')}`,`${T.n}${t.z?', '+plName(t.k,t.z):''}, ${n} tester. ${Math.round(buy*100)}% lo comprerebbe.`,tot>=7?'good':'bad');return false});
}
/* ---- Comprensori e scuole reali ---- */
const RZ={},SC={},TV={};for(const r of RESORT){RZ[r[0]]=r;TV[r[2]]=(TV[r[2]]||0)+visits(r)}for(const s of SCHOOL)SC[s[0]]=s;
/* presenze: stima da km e impianti, non un dato ufficiale */
function visits(r){return Math.round((1500*Math.pow(r[4],1.03)+3600*r[5])/100)*100}
const teachers=s=>Math.round(clamp(5+RZ[s[2]][4]*.35,6,140));
const plName=(k,z)=>k==='school'?schName(SC[z]):RZ[z]?RZ[z][1]:'', schName=s=>s?s[1]+(s[1].toLowerCase().includes(RZ[s[2]][1].toLowerCase().slice(0,6))?'':', '+RZ[s[2]][1]):'';
const spCost=(k,id,l)=>k==='s'?Math.round((1800+teachers(SC[id])*170)/100)*100:Math.round((900+visits(RZ[id])*.026)*SPL[l].k/100)*100;
const spReg=s=>s.k==='s'?RZ[SC[s.z][2]][2]:RZ[s.z][2];
function sponsorBoost(r){const b={all:0};for(const s of G.sp){if(spReg(s)!==r)continue;if(s.k==='r'&&s.l===2)b.all+=.25*Math.min(1,visits(RZ[s.z])/TV[r]*3);if(s.k==='s')for(const q of ['ea','jr','pi'])b[q]=(b[q]||0)+.012+teachers(SC[s.z])*.0004}b.all=Math.min(.3,b.all);for(const q of ['ea','jr','pi'])if(b[q])b[q]=Math.min(.35,b[q]);return b}
function signSponsor(k,z,l,y){G.sp.push({k,z,l:+l||0,y:+y,c:spCost(k,z,+l||0),t:G.t,end:G.t+12*y})}
function sponsors(mi){
  G.sp=G.sp.filter(s=>{if(s.end>G.t)return true;if(s.auto){s.end+=12*s.y;return true}say('Sponsorizzazione scaduta',plName(s.k==='s'?'school':'r',s.z));return false});
  for(const s of G.sp){const r=spReg(s);if(!G.open[r])continue;const si=seasonIdx(r);
    if(si>=11||si<=3){if(s.k==='r'){const f=visits(RZ[s.z])/TV[r];G.aware[r]=clamp(G.aware[r]+.05*Math.pow(f,.85)*[1,1.7,3][s.l]*(1-G.aware[r]),.004,.95)}else{G.aware[r]=clamp(G.aware[r]+teachers(SC[s.z])*6e-6/Math.max(.02,REG[r].s)*(1-G.aware[r]),.004,.95);G.rep=clamp(G.rep+.04,5,90)}}
    if(s.k==='r'&&s.l>=1&&si===9){let n=0;for(const k in KIND){if(k==='gogg')continue;const m=live().filter(m=>kind(m)===k&&['ea','pi','am','jr'].includes(like(m.seg))&&m.stock).sort((a,b)=>b.stock-a.stock)[0];if(m)n+=sell(m,Math.min(Math.round(visits(RZ[s.z])/4000)+4,Math.floor(m.stock*.5)),exVat(m.price,r)*.5,r,'nolo',2)}if(n)say(`${RZ[s.z][1]} rinnova il noleggio`,`${n} dei tuoi prodotti per la stagione.`,'good')}}
}
/* ---- Acquisizioni ---- */
let bEst=null;
function brandEst(){
  const k=Math.floor(G.t/12)+JSON.stringify(G.bp)+keys(G.own).map(b=>b+G.own[b].pr+G.own[b].dv)+CP.length;if(bKey===k)return bEst;bKey=k;bEst={};
  for(const r in REG)for(const c of CP){const S=SEG[c.seg],t=compTot(r,c.seg),u=KIND[c.k].base*REG[r].s*S.mix*tnOf(c.seg)*(REG[r].f[like(c.seg)]||1)*compA(c,r,S,t.avgP,t.avg)/t.tot,e=bEst[c.b]=bEst[c.b]||{u:0,rev:0,k:{}};e.u+=u;e.rev+=u*cPrice(c)/(1+REG[r].vat)*.55;e.k[c.k]=1}
  return bEst;
}
const brandPrice=b=>brandEst()[b].rev*(b==='stockli'||b==='leki'?1.15:.95)+3e5, brandProfit=b=>{const o=G.own[b]||{},c=ctrl(b);return brandEst()[b].rev*(.075+(o.mg||0)-drag(o)+(c?((+c.pr||1)-1)*.45-((c.dv===undefined?1:+c.dv)-1)*.018:0))};
const devOf=b=>{const o=ctrl(b);return o?(o.mg||0)+((o.dv===undefined?1:+o.dv)-1)*.05:0}
const synergy=()=>1-Math.min(.08,.02*keys(G.own||{}).filter(b=>G.own[b].q>=.51).length);
function buyBrand(b,q,c=brandPrice(b)*(q-(G.own[b]?G.own[b].q:0))*(q>=.51?1.2:1.05)){const o=G.own[b];G.cash-=c;if(o){o.q=q;o.paid+=c}else G.own[b]={q,paid:c,t:G.t,mg:0};if(q>=.51)for(const r of keys(G.open))G.dealers[r]=clamp(G.dealers[r]+REG[r].max*.04*powOf(b,keys(brandEst()[b].k)[0]),0,REG[r].max)}
function sellBrand(b,p=quickEur('s',b)){const o=G.own[b];G.cash+=p;if(p>=o.paid)pendIn('Plusvalenze',p-o.paid);else G.pend.Minusvalenze=(G.pend.Minusvalenze||0)+o.paid-p;delete G.own[b];offSale('s:'+b);return p}
function boostBrand(b){const c=brandEst()[b].rev*.05;G.cash-=c;G.pend['Investimenti nei marchi']=(G.pend['Investimenti nei marchi']||0)+c;G.bp[b]=(G.bp[b]||0)+.05;G.own[b].mg=Math.min(.05,G.own[b].mg+.006);cKey='';bKey='';APC={}}
function buyFirm(k,c=FIRM[k].c){G.cash-=c;G.firms[k]={paid:c,t:G.t};if(k==='negozi')G.dealers[G.co.hq]=Math.min(REG[G.co.hq].max,G.dealers[G.co.hq]+40)}
function sellFirm(k,p=quickEur('z',k)){const o=G.firms[k];G.cash+=p;if(p>=o.paid)pendIn('Plusvalenze',p-o.paid);else G.pend.Minusvalenze=(G.pend.Minusvalenze||0)+o.paid-p;delete G.firms[k];offSale('z:'+k)}
function holdings(mi){
  const se=[1.5,1,.5,.3,.3,.3,.4,.6,1.4,1.8,2,1.9][mi]/12;
  for(const b in G.own)gain('Utili dai marchi acquisiti',brandProfit(b)*G.own[b].q*se*rnd(.8,1.2)*G.snow.n);
  for(const k in G.firms)gain('Utili dalle aziende di servizi',FIRM[k].p*(1-drag(G.firms[k])*13)/12*rnd(.7,1.3));
}
/* Noleggi e forniture */
function contracts(mi){
  G.offers=G.offers.filter(o=>o.exp>G.t);
  if(mi>=3&&mi<=9&&Math.random()<(owned('nolo')?.7:.45)&&G.offers.length<4&&live().length){
    const L=live(),seg=pick(['ea','jr','pi','bea','bkd','ppi','pjr','hpi','hjr',...L.map(m=>m.seg),...L.map(m=>m.seg)]),k=SEG[seg].k,r=pick(keys(G.open)),n=Math.round(rnd(60,240)*(1+G.rep/60)*(1+G.dealers[r]/150)/10)*10*KIND[k].oq;
    G.offers.push({id:G.nid++,seg,r,n,p:Math.round(segAvgPrice(seg)/(1+REG[r].vat)*rnd(.46,.56)),dur:Math.round(rnd(44,60)),exp:G.t+2,due:Math.floor(G.t/12)*12+10,who:pick(['Consorzio noleggi','Scuola sci','Catena di noleggio','Resort','Sci club'])});
    say('Nuova richiesta di fornitura',`${n} ${KIND[k].un} di ${KIND[k].n.toLowerCase()} ${SEG[seg].n.toLowerCase()} per ${REG[r].n}. La trovi in Mercati.`);
  }
  if(mi>=3&&mi<=9&&live().length&&sum(keys(G.open),r=>G.dealers[r])<120&&G.offers.length<4&&Math.random()<(live().some(m=>SEG[m.seg].race)?.85:.5)){
    const m=pick(live().filter(m=>SEG[m.seg].race).concat(live())),k=kind(m),rc=SEG[m.seg].race?3.2:1,r=pick(keys(G.open)),n=Math.round(rnd(25,70)*KIND[k].cq*rc/5)*5;
    G.offers.push({id:G.nid++,seg:m.seg,r,n,p:Math.round(segAvgPrice(m.seg)/(1+REG[r].vat)*rnd(.6,.7)*(rc>1?1.08:1)),dur:20,exp:G.t+2,due:Math.floor(G.t/12)*12+10,who:pick(['Sci club agonistico','Comitato regionale','Squadra universitaria','Negozio specializzato','Gruppo maestri'])});
    say('Commessa su misura',`${n} ${KIND[k].un} di ${KIND[k].n.toLowerCase()} ${SEG[m.seg].n.toLowerCase()}, a un prezzo più alto del solito. La trovi in Mercati.`,'good');
  }
  G.deals=G.deals.filter(d=>{const m=model(d.m);
    if(m&&m.stock>=d.n){sell(m,d.n,d.p,d.r,'nolo',1);G.rep=clamp(G.rep+1.5,5,100);G.aware[d.r]=clamp(G.aware[d.r]+.004,0,.95);say(`Fornitura consegnata: ${d.n} ${KIND[SEG[d.seg].k].un}`,`${d.who}, ${REG[d.r].n}.`,'good');return false}
    if(G.t>=d.due){payX('Penali',d.n*d.p*.15);G.rep=clamp(G.rep-5,5,100);say('Fornitura mancata',`${d.who} applica una penale del 15%.`,'bad');return false}
    return true});
}
function acceptOffer(id,mid){const o=G.offers.find(x=>x.id===+id),m=model(mid);if(!o||!m)return;G.deals.push({...o,m:m.id});G.offers=G.offers.filter(x=>x!==o)}
function skiTest(){
  const res={};for(const seg of new Set(live().map(m=>m.seg))){
    const l=[...CP.filter(c=>c.seg===seg).map(c=>({n:BRAND[c.b].n+' '+c.n,s:cScore(c)+rnd(-3,3)})),...live().filter(m=>m.seg===seg).map(m=>({m,n:G.co.name+' '+m.name,s:myScore(m)*(m.q||72)/75+rnd(-3,3)}))].sort((a,b)=>b.s-a.s);
    l.forEach((x,i)=>{if(x.m){x.m.medal=i===0?3:i<3?2:i<5?1:0;x.m.rank=i+1;if(i<3){G.rep=clamp(G.rep+4-i,5,100);say(`Test dell'anno: ${x.m.name} ${i+1}° in ${SEG[seg].n}`,'La medaglia sul cartellino spinge le vendite per tutta la stagione.','good')}}});
    res[seg]=l.slice(0,6).map(x=>({n:x.n,s:clamp(7+(x.s/SAVG[seg]-1)*14,3,9.9),me:!!x.m}));
  }
  G.test={y:yr(),r:res};
}
/* I marchi reali si muovono da soli: evoluzione simulata */
const vt=(x,seg)=>clamp(7+(x/SAVG[seg]-1)*14,3,9.8);
const MUT={ski:['core','lam','damp','base','grind','edge','prof'],boot:['b_lin','b_mat','b_clo','b_sol','b_can'],pole:['p_mat','p_gri','p_str','p_bas','p_sha'],helm:['h_lin','h_rot','h_ven','h_fit','h_buc','h_ext'],gogg:['g_len','g_mat','g_mir','g_fog','g_swp','g_foa','g_str']};
/* Una proposta di aggiornamento: piccole misure e al massimo due componenti, presi da modelli della stessa categoria */
function draft(c){
  const x={},S=SEG[c.seg],peer=()=>pick(CPS[c.seg]).s,r1=v=>Math.round(v*10)/10;
  if(c.k==='ski'&&!S.race&&Math.random()<.75){const w=r1(c.waist+Math.round(rnd(-2.4,2.4))),t=Math.round(c.tip+rnd(-3,3)),q=Math.round(c.tail+rnd(-3,3)),D=(t+q)/2-w,D0=(c.tip+c.tail)/2-c.waist;if(D>4)x.d={L:c.L,waist:w,tip:Math.max(t,w+4),tail:Math.max(q,w+4),R:r1(clamp(c.R*D0/D,7,45))}}
  if(c.k==='boot'&&Math.random()<.4)x.d={last:r1(clamp(c.last+pick([-1,-.5,.5,1]),92,106))};
  if(c.k==='helm'&&Math.random()<.4)x.d=Math.random()<.5?{vent:clamp(c.s.vent+pick([-2,2,3]),0,34)}:{eps:clamp(c.s.eps+pick([-2,-1,1,2]),18,40)};
  if(c.k==='gogg'&&Math.random()<.4)x.d=Math.random()<.5?{lh:clamp(c.s.lh+pick([-3,-2,2,3]),60,115)}:{vlt:clamp(c.s.vlt+pick([-4,-2,2,4]),4,85)};
  const n=x.d?pick([0,1,1]):pick([1,1,2]);for(let i=0;i<n;i++){const k=pick(MUT[c.k]);if(k==='damp'&&OWND[c.s.damp])continue;let v=peer()[k];if(v===c.s[k]&&!['b_clo','b_sol','p_sha','p_mat','prof'].includes(k))v=pick(stockIds(k));if(OWND[v])v='vis';const O=OWNP[k];if(O&&(O[c.s[k]]||O[v]&&O[v]!==c.b))continue;if(v&&v!==c.s[k])(x.m=x.m||{})[k]=v}
  return x;
}
const join=(a,b)=>{const o={};if(a.d||b.d)o.d={...a.d,...b.d};if(a.m||b.m)o.m={...a.m,...b.m};return o};
const NAMES=['Evo','Neo','Nova','Prime','Flow','Zenit','Onda','Quota','Vento','Orma','Alba','Fuga'];
const evOf=c=>c.nw?G.cv.nw.find(q=>q.n===c.n&&q.b===c.b&&q.f.startsWith(c.k)):G.cv.ev[c.id]||{};
/* Rinnova un modello di un marchio, in meglio o in peggio */
function renewC(c,good,y){
  const l=[0,1,2,3].map(()=>draft(c)).filter(x=>x.d||x.m).map(x=>[x,vary(c,x).raw/c.raw]).filter(q=>good?q[1]>=1&&q[1]<1.07:q[1]<=1.01&&q[1]>.93);
  const e=evOf(c);if(!l.length||!e)return false;const j=join(e,pick(l)[0]);if(j.d)e.d=j.d;if(j.m)e.m=j.m;e.y=y;if(!c.nw)G.cv.ev[c.id]=e;return true;
}
/* Modello nuovo per il marchio b, partendo da un modello c della stessa categoria */
function newC(b,c,y,names){
  const fam=(CP.find(q=>q.b===b&&q.seg===c.seg)||CP.find(q=>q.b===b&&q.k===c.k)||c).n.split(' ')[0],end=c.k==='ski'?' '+Math.round(c.waist):c.k==='boot'?' '+Math.max(...c.fl):'';let n='';
  for(let i=0;i<9&&!n;i++){n=(/^\d/.test(fam)?'':fam+' ')+pick(NAMES)+end;if(names.has(c.k+b+n))n=''}if(!n)return;
  const src=evOf(c),f=c.nw?src&&src.f:c.id;if(!f||!CAT0.some(q=>q.id===f))return;names.add(c.k+b+n);
  G.cv.nw.push({b,n,f,y,p:Math.round(c.price*rnd(.92,1.14)),...join(src,draft(c))});return n;
}
/* Storia: anno iniziale, poi voto ×10 e prezzo per ogni stagione */
function record(c,v,y){const h=G.hs[c.id]=G.hs[c.id]||[y];h.push(Math.round(v*10),cPrice(c));if(h.length>31){h.splice(1,2);h[0]++}}
/* Decisioni sui marchi controllati */
const BC1=Object.fromEntries(keys(KIND).map(k=>[k,KIND[k].b1])),BC2=Object.fromEntries(keys(KIND).map(k=>[k,KIND[k].b2]));
function brandPay(c){G.cash-=c;G.pend['Investimenti nei marchi']=(G.pend['Investimenti nei marchi']||0)+c}
function brandDo(b,a,c){
  if(!ctrl(b)||!c)return '';const V=G.cv,y=yr(),v0=vt(cScore(c),c.seg);let out='';V.y=V.y||y;
  if(a==='out'){if(CP.filter(q=>q.b===b).length<2)return '';V.out[c.id]=y;delete G.hs[c.id];G.own[b].mg=Math.min(.05,(G.own[b].mg||0)+.0008);out=c.n+' esce dal catalogo'}
  if(a==='ren'){if(G.cash<BC1[c.k])return '';brandPay(BC1[c.k]);let ok=false;const good=Math.random()<.68;for(let i=0;i<4&&!ok;i++)ok=renewC(c,good,y);syncComp();const n=CP.find(q=>q.id===c.id),d=vt(cScore(n),n.seg)-v0;out=`${c.n}: voto ${d>=0?'+':'−'}${Math.abs(d).toFixed(1).replace('.',',')}`}
  if(a==='new'){if(G.cash<BC2[c.k])return '';const n=newC(b,c,y,new Set(CP.map(q=>q.k+q.b+q.n)));if(!n)return '';brandPay(BC2[c.k]);out=n+' entra in catalogo'}
  syncComp();return out;
}
/* Agosto: escono le collezioni. Ogni modello può migliorare, peggiorare o restare com'era */
function collections(){
  const V=G.cv,y=yr(),L={up:0,down:0,nw:0,out:0},old={},by={};for(const c of CAT0)by[c.id]=c;const first=!V.y||!keys(G.hs).length;V.y=y;V.log=[];
  const st=c=>G.comp[c.id]=G.comp[c.id]||{dq:0,pk:1};
  for(const c of CP){old[c.id]=vt(cScore(c),c.seg);if(first)record(c,old[c.id],y-1);const x=st(c);x.dq=clamp(x.dq*.6+rnd(-1.8,1.8),-4,4);x.pk=clamp(1+(x.pk-1)*.9+rnd(-.035,.055),.78,1.5)}
  for(const m of G.models)if(m.vn){m.vn*=.65;m.vs*=.65;if(m.vn<2)m.vn=m.vs=0}
  /* rinnovi: metà per il meglio, metà no */
  for(const c of CP)if(Math.random()<clamp(.3+devOf(c.b)*4,.04,.8))renewC(c,Math.random()<clamp(.52+devOf(c.b)*4,.1,.92),y);
  /* ritiri e novità: il numero di modelli resta simile */
  const names=new Set(CP.map(c=>c.k+c.b+c.n)),add=(b,c)=>{const n=newC(b,c,y,names);if(n)L.nw++;return n};
  for(const s in SEG){const l=CPS[s].slice(),out=l.length>8?l.filter(()=>Math.random()<.06):[];for(const c of out){V.out[c.id]=y;delete G.hs[c.id];L.out++}
    const n=out.length+(Math.random()<.5?1:0);for(let i=0;i<n;i++){const c=pick(l),abroad=[...new Set(CP.filter(q=>q.k===c.k).map(q=>q.b))].filter(b=>!l.some(q=>q.b===b)),ent=abroad.length&&Math.random()<.12,b=ent?pick(abroad):c.b,nm=add(b,c);if(nm&&ent)say(`${BRAND[b].n} entra in ${SEG[s].n.toLowerCase()}`,`Presenta ${nm}, modello inventato dal gioco.`)}}
  /* mode e fortuna dei marchi, sempre con un ritorno verso la media */
  const t0={};for(const s in SEG){t0[s]=tnOf(s);V.tn[s]=clamp(1+(t0[s]-1)*.65+rnd(-.11,.11),.72,1.35)}
  for(const b of new Set(CP.map(c=>c.b)))V.bw[b]=clamp(1+(bwOf(b)-1)*.7+rnd(-.12,.12),.65,1.45);
  /* risposta ai tuoi successi */
  for(const s of new Set(live().map(m=>m.seg))){const me=sum(keys(G.open),r=>sum(demand(r).filter(x=>x.m.seg===s),x=>x.shop+x.on)),tot=sum(keys(G.open),r=>segSize(r,s));if(tot&&me/tot>.05){const c=CPS[s].filter(c=>!V.out[c.id]&&!ctrl(c.b)).sort((a,b)=>powOf(b.b,b.k)*bwOf(b.b)-powOf(a.b,a.k)*bwOf(a.b))[0];if(c){for(const q of CPS[s])if(q.b===c.b){st(q).pk*=.93;st(q).dq=Math.min(6,st(q).dq+1.2)}say(`${BRAND[c.b].n} reagisce ai tuoi successi`,`In ${SEG[s].n.toLowerCase()} hai il ${Math.round(me/tot*100)}% del mercato: abbassa i prezzi e migliora la gamma.`,'bad')}}}
  syncComp();
  for(const c of CP){const o=old[c.id],v=vt(cScore(c),c.seg);record(c,v,y);if(o===undefined)continue;st(c).o=Math.round((v-o)*100)/100;if(c.y===y)L[v>=o?'up':'down']++}
  const ch=keys(SEG).sort((a,b)=>tnOf(b)/t0[b]-tnOf(a)/t0[a]),hi=ch[0],lo=ch[ch.length-1],pr=s=>Math.abs(Math.round((tnOf(s)/t0[s]-1)*100));
  for(const m of live())(m.hs=m.hs||[]).push([y,Math.round(vt(myScore(m),m.seg)*10),m.price]);
  const q={y};for(const k in KIND){const {o,size}=shares(keys(REG),segsOf(k));q[k]={};for(const b in o)if(o[b]/size>5e-4)q[k][b]=Math.round(o[b]/size*1e4)/1e4}(G.qs=G.qs||[]).push(q);if(G.qs.length>12)G.qs.shift();
  V.log=[L.up,L.down,L.nw,L.out];
  say(`Collezioni ${y}/${String(y+1).slice(2)}`,`${L.up} modelli rinnovati in meglio, ${L.down} in peggio, ${L.nw} nuovi e ${L.out} ritirati. Li trovi in Concorrenti.`);
  const kn=s=>`${SEG[s].n} (${KIND[SEG[s].k].n.toLowerCase()})`;
  say('Cambiano i gusti',`${kn(hi)}: richiesta +${pr(hi)}%. ${kn(lo)}: −${pr(lo)}%.`);
}
/* I marchi reali si muovono da soli: evoluzione simulata */
function rivals(mi){
  const st=c=>G.comp[c.id]=G.comp[c.id]||{dq:0,pk:1};
  if(mi===7){collections();live().forEach(newTaste)}
  if((mi===0||mi===10)&&Math.random()<.6){const c=pick(CP),q=pick([.88,.92,1.07]);st(c).pk=clamp(st(c).pk*q,.7,1.6);cKey='';bKey='';APC={};say(`${BRAND[c.b].n} ${q<1?'abbassa':'alza'} il prezzo di ${c.n}`,`Ora costa circa ${cPrice(c)} € (evento simulato).`)}
}
const sellIn=k=>live().some(m=>kind(m)===k&&m.sold>0);
const GOALS={proto:['Primo prototipo',()=>G.models.some(m=>m.st==='pronto'||m.st==='vendita')],vote8:['Voto 8 nelle prove',()=>G.models.some(m=>vote(m)>=8)],k1:['1.000 prodotti venduti',()=>sum(G.models,m=>m.sold)>=1000],set:['Vendi sci, scarponi e bastoncini',()=>sellIn('ski')&&sellIn('boot')&&sellIn('pole')],all5:['Vendi tutti e cinque i prodotti',()=>keys(KIND).every(sellIn)],prof:['Chiudi un anno in utile',()=>G.years.some(y=>y.p>0)],five:['Vendi in cinque paesi',()=>keys(G.open).length>=5],twenty:['Vendi in venti paesi',()=>keys(G.open).length>=20],spon:['Sponsorizza cinque località',()=>G.sp.length>=5],test:['Vinci il test dell\'anno',()=>G.models.some(m=>m.rank===1)],hom:['Omologa uno sci FIS',()=>G.models.some(m=>m.hom&&m.hom.length)],win:['Vinci una gara di Coppa',()=>G.ath.some(a=>a.best===1)],m10:['Fattura 10 milioni in un anno',()=>G.years.some(y=>y.rev>=1e7)],buy:['Acquisisci un marchio reale',()=>keys(G.own).some(b=>G.own[b].q>=.51)],aaa:['Rating A o migliore dopo due anni',()=>G.years.length>1&&rating().s>=67],tech:['Completa sei ricerche',()=>keys(G.tech).length>=6],top:['Vendi 32.000 prodotti in un anno',()=>G.years.some(y=>y.u>=32000)],lim:['Esaurisci un\'edizione limitata',()=>(G.ed||[]).some(e=>!e.left&&!e.dn)],shop:['Apri un negozio tuo',()=>(G.st||[]).length>0],cup:['Vinci la Coppa dei costruttori',()=>(G.cw||[]).some(x=>x.f&&x.me===1)]};
/* ---- Scenari: un obiettivo e una scadenza ---- */
const scT=()=>G.sc&&SCN[G.sc.id];
/* Condizioni: [testo, valore attuale, traguardo, formato, verso]. verso -1 = deve scendere sotto */
const SCQ={
  crisi:()=>[['Debiti con la banca sotto 1,5 milioni',debtTot(),1.5e6,'e',-1],['Un bilancio chiuso in utile',Math.max(0,...G.years.map(y=>y.p)),1,'u',1],['Cassa non in rosso',G.cash,0,'e',1],['Reputazione almeno 40',G.rep,40,'n',1]],
  coppa:()=>[['Primo nella Coppa dei costruttori',(G.cw||[]).some(x=>x.f&&x.me===1)?1:0,1,'c',1]],
  milione:()=>[['Un bilancio con almeno 1 milione di ricavi',Math.max(G.year.rev,...G.years.map(y=>y.rev),0),1e6,'e',1],['Nessun socio: possiedi il 100%',G.share*100,99.9,'p',1]],
  mondo:()=>[['Paesi aperti',keys(G.open).length,20,'n',1],['Paesi con almeno 50 prodotti venduti negli ultimi 12 mesi',(()=>{const o={};for(const h of G.hist.slice(-12))for(const r in h.reg||{})o[r]=(o[r]||0)+h.reg[r];return keys(o).filter(r=>o[r]>=50).length})(),15,'n',1]],
  voti:()=>[...['ski','boot','pole'].map(k=>[`${KIND[k].n}: un prodotto con voto 8,5 dalle prove`,Math.max(0,...live().filter(m=>kind(m)===k).map(vote)),8.5,'v',1]),['10.000 prodotti venduti in tutto',sum(G.models,m=>m.sold),1e4,'n',1]]
};
const scOk=q=>q[4]<0?q[1]<=q[2]:q[1]>=q[2], scList=()=>scT()?SCQ[G.sc.id]():[];
function scCheck(){
  const S=scT();if(!S||G.sc.done)return;
  if(scList().every(scOk)){G.sc.done=1;G.sc.at=G.t;say('Scenario vinto: '+S.n,'Hai raggiunto l\'obiettivo in tempo. Puoi continuare a giocare.','good')}
  else if(G.over||G.t>=G.sc.end){G.sc.done=2;G.sc.at=G.t;say('Scenario perso: '+S.n,G.over?'La fabbrica ha chiuso prima della scadenza.':'Il tempo è scaduto. Puoi continuare la partita senza obiettivo.','bad')}
}
/* Azienda in crisi: debiti, gamma vecchia e magazzino pieno delle misure sbagliate */
function setCrisis(){
  G.cash=1.1e6;G.rep=36;G.tut=0;borrow('mutuo',2.9e6,'Debiti della vecchia gestione',.062);
  [['pi','Classica 74',.7,900],['bpi','Vetta 100',.72,700],['ppi','Passo',.75,2500]].forEach(([s,n,nov,q])=>{const m=blank(s,n);Object.assign(m,{st:'vendita',lt:-30,nov,q:70,vn:14,vs:14*6.3,vy:2026,stock:q,made:q,plan:0});m.av=unitCost(m).tot;
    const l=lensOf(m),w={};l.forEach((L,i)=>w[L]=i===0||i===l.length-1?5:i===1||i===l.length-2?2:.4);m.zs=alloc(q,w);G.models.push(m)});
  G.cap=equity();G.news=[];say('Una fabbrica da salvare','Debiti alti, prodotti vecchi e un magazzino pieno di misure che nessuno cerca. La banca aspetta un piano.','bad');
}
function goals(){scCheck();for(const k of goalsL())if(!G.goals[k]&&GOALS[k][1]()){G.goals[k]=G.t||1;say('Traguardo: '+GOALS[k][0],'Un passo avanti per il marchio.','good')}}

/* Salvataggi della prima versione: solo sci, nove macro-mercati, conti per cassa */
/* Aggiunte recenti: chi ha già una linea riceve anche i reparti nuovi, così la fabbrica non si ferma */
const NWM={lin:'ass',rif:'ass',gra:'pol',gri:'pol'};
function upG(g){for(const k in NWM)if(g.mach[k]===undefined)g.mach[k]=g.mach[NWM[k]]||0;for(const k in MACH){g.mach[k]=g.mach[k]||0;for(const f of g.fac||[])f.mach[k]=f.mach[k]||0}if(g.tk||g.sb)for(const k in TECH)if(TECH[k].k==='helm'||TECH[k].k==='gogg')g.tech[k]=1;const f={},h={};for(const k in MKT)if(g.mf&&Object.hasOwn(KIND,g.mf[k]))f[k]=g.mf[k];for(const k in KIND)h[k]=clamp(+(g.mh||{})[k]||0,0,1);g.mf=f;g.mh=h;return g}
function migrate(g){
  if(g.v===2)return upG(g);g.cv=CV0();
  const o=g,R={na:['us','ca'],sc:['se','no','fi'],ee:['cz','pl','sk','si']},ex=f=>{const n={};for(const r in f)for(const x of R[r]||[r])n[x]=f[r];return n};
  G=o;o.co.hq=HQOLD[o.co.hq]||'it';o.open=ex(o.open);const aw=ex(o.aware),dl=ex(o.dealers);o.aware={};o.dealers={};for(const r in REG){o.aware[r]=aw[r]||0;o.dealers[r]=Math.min(REG[r].max,dl[r]||0)}
  Object.assign(o,{re:0,loans:[],pay:[],assets:[],taxp:0,loss:0,share:1,div:0,wh:.6,pt:1,dt:1,hedge:0,ins:{},fx:{},snow:{n:o.snow||1,s:1},te:[],tr:[],sp:[],firms:{},own:{},bp:{},pend:{},comp:{},test:null});
  for(const k in MACH)o.mach[k]=o.mach[k]||o.mach[NWM[k]]||0;for(const k in MKT)o.mk[k]=o.mk[k]||0;
  for(const m of o.models){m.gfx={...GF0,...m.gfx};for(const t of m.gfx.st){if(t.k==='s')t.y*=1.75;else t.p=t.p.map((v,i)=>i%2?v*1.75:v)}m.vn=m.vs=0;m.tr={};m.av=unitCost(m).tot}
  o.orders=o.orders.flatMap(x=>{const l=R[x.r]||[x.r];return l.map(r=>({...x,r,q:Math.round(x.q/l.length),s:Math.round(x.s/l.length)}))});
  for(const x of [...o.offers,...o.deals])if(R[x.r])x.r=R[x.r][0];
  o.hist=o.hist.map(h=>({...h,oth:{},reg:{},rr:{},rk:{ski:h.rev,boot:0,pole:0},uk:{ski:h.units,boot:0,pole:0},ch:{shop:h.rev,on:0,nolo:0}}));
  for(const k in MACH)if(o.mach[k])o.assets.push({n:MACH[k].n,k,c:o.mach[k]*MACH[k].c*.6,left:96,tot:96,t:'mat'});
  if(o.loan>0)borrow('mutuo',o.loan,'Prestito precedente',.055);delete o.loan;o.v=2;o.cap=equity();return upG(o);
}

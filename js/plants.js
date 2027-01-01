/* Fabbriche: la prima è quella della sede (G.co, G.mach, G.staff.op), le altre stanno in G.fac.
   Ogni modello ha la sua fabbrica in m.fb: salari, qualità, macchine, dazi e trasporti sono quelli di lì */
const FMAX=8, FUP=3;
const FAB0={id:0,up:0,get hq(){return G.co.hq},get pl(){return G.co.pl||''},get mach(){return G.mach},get op(){return G.staff.op},set op(v){G.staff.op=v},get rd(){return G.rd||0},get mv(){return G.mv},set mv(v){G.mv=v}};
const plants=()=>[FAB0,...(G.fac||[])], plantBy=id=>(G.fac||[]).find(f=>f.id===+id)||FAB0, plantOf=m=>plantBy(m.fb||0);
/* Lavora: né in allestimento né in trasloco */
const facOn=f=>!f.mv&&!(f.up>G.t), facName=f=>`${siteOf(f).n}, ${REG[f.hq].n}`;
const machN=k=>sum(plants(),f=>f.mach[k]||0), opTot=()=>sum(plants(),f=>f.op);
const wageOf=(k,f)=>STAFF[k].w*siteOf(f).wage*(k==='op'&&G.wr||1);
/* Affitto e responsabile di una fabbrica in più: dipendono dal costo della vita del posto */
const facLv=hq=>.35+.65*HQ[hq].wage, facRent=f=>Math.round(5000*facLv(f.hq)/50)*50, facBoss=f=>Math.round(4500*siteOf(f).wage/50)*50;
const facFit=hq=>Math.round(14e4*facLv(hq)/1e3)*1e3;
const facCost=f=>f.op*wageOf('op',f)+sum(keys(MACH),k=>(f.mach[k]||0)*MACH[k].u)*enX()+(f.id?facRent(f)+facBoss(f):G.diff==='garage'?2500:5000);
function openQ(hq,pl){const f={id:1,hq,pl:pl||'',op:0,mach:{}},fit=facFit(hq),open=G.open[hq]?0:REG[hq].open;return {fit,open,tot:fit+open,mon:facRent(f)+facBoss(f)}}
const facSame=(hq,pl)=>plants().some(f=>f.hq===hq&&(f.pl||'')===(pl||''));
/* Il mercato del paese dove si produce si apre insieme alla fabbrica */
function openHome(hq,c){if(c)spend('Apertura mercati',c);G.open[hq]=1;G.aware[hq]=Math.max(G.aware[hq],.012);G.dealers[hq]=Math.max(G.dealers[hq],Math.min(8,REG[hq].max*.12))}
function openFac(hq,pl){
  if(!placeOk(hq,pl)||facSame(hq,pl)||plants().length>=FMAX)return null;const q=openQ(hq,pl);if(G.cash<q.tot)return null;
  const f={id:G.nid++,hq,pl:pl||'',mach:Object.fromEntries(keys(MACH).map(k=>[k,0])),op:0,rd:G.t+FUP+RODA,up:G.t+FUP,mv:null};
  spend('Allestimento fabbrica',q.fit,'mat',96,'f'+f.id);if(q.open)openHome(hq,q.open);(G.fac=G.fac||[]).push(f);return f;
}
/* Macchine: il valore contabile è comune a tutte le fabbriche */
const machBack=k=>{const n=machN(k);return n?sum(G.assets.filter(a=>a.k===k),netA)/n*.7:0};
function sellMach(f,k){const n=machN(k);if(!f.mach[k])return 0;const b=machBack(k);for(const a of G.assets)if(a.k===k)a.c*=(n-1)/n;G.assets=G.assets.filter(a=>a.c>0);f.mach[k]--;G.cash+=b;G.pend.Minusvalenze=(G.pend.Minusvalenze||0)+b/.7-b;return b}
const shipMach=(k,a,b)=>Math.round(MACH[k].c*(REG[a.hq].bloc===REG[b.hq].bloc?.08:.14)/100)*100;
function moveMach(k,a,b){const c=shipMach(k,a,b);if(a===b||!a.mach[k]||G.cash<c)return false;spend('Spostamento macchinari',c);a.mach[k]--;b.mach[k]=(b.mach[k]||0)+1;return true}
/* Chiudere: tre mensilità a tutti, tre mesi d'affitto, macchine vendute all'usato */
const closeQ=f=>({pay:Math.round((f.op*wageOf('op',f)+facBoss(f)+facRent(f))*3/100)*100,back:sum(keys(MACH),k=>(f.mach[k]||0)*machBack(k)),ms:G.models.filter(m=>plantOf(m)===f)});
function closeFac(id){
  const f=(G.fac||[]).find(x=>x.id===+id);if(!f)return false;const q=closeQ(f);for(const k in MACH)while(f.mach[k]>0)sellMach(f,k);
  spend('Chiusura fabbrica',q.pay);const l=G.assets.filter(a=>a.k==='f'+f.id),v=sum(l,netA);if(v)G.pend.Minusvalenze=(G.pend.Minusvalenze||0)+v;G.assets=G.assets.filter(a=>!l.includes(a));
  for(const m of q.ms)delete m.fb;G.fac=G.fac.filter(x=>x!==f);return true;
}
/* Un prodotto nuovo va dove ci sono già le macchine per farlo, con più posto libero */
function bestPlant(m){const k=kind(m),l=plants().map(f=>{const c=capacity(f).k[k];return {f,v:c.min?c.min-c.need:-1/0}}).sort((a,b)=>b.v-a.v)[0];return l&&l.v>-1/0?l.f:FAB0}
const setPlant=(m,id)=>{const f=plantBy(id);if(f.id)m.fb=f.id;else delete m.fb};
const okFac=l=>l===undefined||(Array.isArray(l)&&l.length<FMAX&&new Set(l.map(f=>f&&f.id)).size===l.length&&l.every(f=>f&&typeof f==='object'&&Number.isInteger(f.id)&&f.id>0&&placeOk(f.hq,f.pl)&&f.mach&&typeof f.mach==='object'&&keys(f.mach).every(k=>Number.isInteger(f.mach[k])&&f.mach[k]>=0)&&Number.isInteger(f.op)&&f.op>=0&&['rd','up'].every(k=>Number.isFinite(f[k]))&&(!f.mv||(placeOk(f.mv.hq,f.mv.pl)&&f.mv.left>0&&f.mv.left<=6))));

/* Trattative per comprare e vendere aziende. Tutto è simulato: caratteri, richieste e gruppi rivali sono inventati.
   Le cifre interne (res, ask, b, mx) sono multipli del valore di base, così seguono il valore dell'azienda nel tempo.
   Tipi: b compra un marchio, f compra un fornitore, s vende un marchio, z vende un fornitore. */
const ATT={
  aff:{n:'Affarista',d:'Guarda solo i soldi: vuole tutto subito e le promesse non lo toccano.',m:[.98,1.1],p:5,rate:.94,team:1,name:1,cold:5},
  pru:{n:'Prudente',d:'Vuole certezze: detesta le rate e apprezza un po\' le garanzie.',m:[1.02,1.15],p:4,rate:.88,team:1.05,name:1.03,cold:6},
  leg:{n:'Legato all\'azienda',d:'Chiede molto, ma sconta a chi rispetta squadra e clienti.',m:[1.12,1.3],p:4,rate:.95,team:1.12,name:1.06,cold:9}};
const RIV=['Fondo Cresta','Gruppo Nordlys','Kogen Partners','Tre Vette Capital','Compagnia del Passo'];
/* Sorprese che solo una perizia scopre prima: x sconto se le trovi, m utile perso per due anni se non le trovi, c costo subito */
const HID={mag:{n:'Magazzino vecchio da svalutare',x:.9,m:.022,c:0},deb:{n:'Debiti nascosti con i fornitori',x:.92,m:0,c:.07},mac:{n:'Macchinari da rifare',x:.93,m:.016,c:0}};
const DMSG={
  si:'Accettano. Resta da firmare.',quasi:'Ci siamo quasi: abbassano la richiesta.',meta:'Interessante, ma non basta. Scendono di poco.',no:'Rifiutano: per loro è troppo poco.',giu:'Offerta non migliore delle precedenti: si irritano.',
  fin:'Ultima parola: prendere o lasciare.',bsi:'Accetta il tuo prezzo.',bsu:'Alza l\'offerta, ma non arriva al tuo prezzo.',bno:'Il tuo prezzo è troppo alto: si muove appena.',bfin:'Questa è la sua ultima offerta.'};
const NGMAX=3, dKey=d=>d.k+':'+d.id, dealsL=()=>G.ng=G.ng||[], dealOf=k=>dealsL().find(d=>dKey(d)===k);
const isBuy=d=>d.k==='b'||d.k==='f', dName=d=>d.k==='b'||d.k==='s'?BRAND[d.id].n:FIRM[d.id].n, coldT=k=>((G.nx||{})[k]||0)>G.t?G.nx[k]:0;
const ownQ=b=>G.own[b]?G.own[b].q:0, prem=q=>q>=.51?1.15:1.04, r3=x=>{const p=Math.pow(10,Math.max(0,Math.floor(Math.log10(Math.max(1,x)))-2));return Math.round(x/p)*p};
/* Valore di base: il prezzo ragionevole dell'intera operazione. Chi compra il controllo paga di più */
const dBase=(d,q=d.q)=>d.k==='b'?brandPrice(d.id)*(q-ownQ(d.id))*prem(q):d.k==='f'?FIRM[d.id].c*.95:(d.k==='s'?brandPrice(d.id)*ownQ(d.id)*(ownQ(d.id)>=.51?1.05:1):FIRM[d.id].c)*(G.t-(d.k==='s'?G.own:G.firms)[d.id].t<12?.85:1);
/* Venduta per altra via: il tavolo con i compratori si chiude */
const offSale=k=>{G.ng=dealsL().filter(d=>dKey(d)!==k)};
const season=()=>G.snow.n<.92?.96:G.snow.n>1.03?1.03:1;
const cool=(d,n)=>{(G.nx=G.nx||{})[d.k+':'+d.id]=G.t+n}, dEnd=d=>{G.ng=dealsL().filter(x=>x!==d)};
/* Chi è legato all'azienda cede il controllo solo a chi stima, o a chi è già socio da un anno */
const noCtrl=d=>d.k==='b'&&d.q>=.51&&d.att==='leg'&&G.rep<52&&!(G.own[d.id]&&G.t-G.own[d.id].t>=12);

function startDeal(k,id,q=.51){
  const key=k+':'+id;if(dealsL().length>=NGMAX||dealOf(key)||coldT(key))return null;
  if(k==='b'?!BRAND[id]||!brandEst()[id]||ownQ(id)>=1:k==='f'?!FIRM[id]||G.firms[id]:k==='s'?!G.own[id]:k==='z'?!G.firms[id]:true)return null;
  if(k==='s'||k==='z'){const d={k,id,q:1,t0:G.t,end:G.t+6,by:[],log:[],ok:null};G.ng.push(d);newBuyer(d);return d}
  const att=pick(keys(ATT)),A=ATT[att],res=rnd(...A.m)*clamp(1-(G.rep-50)*.0012,.94,1.06)*season()*(k==='b'&&ownQ(id)?.97:1),p=A.p+(k==='b'&&ownQ(id)?1:0);
  if(k==='b'&&q<=ownQ(id))q=ownQ(id)<.51?.51:1;
  const d={k,id,q:k==='f'?1:q,att,res,ask:res*rnd(1.15,1.36),p,pm:p,t0:G.t,end:G.t+5,n:0,bo:0,log:[],dd:0,ex:0,dep:0,fin:0,riv:null,rn:0,hid:Math.random()<.35?pick(keys(HID)):'',ok:null};
  G.ng.push(d);return d;
}
/* Al massimo due offerte al mese per persona: il tempo conta. x è la trattativa, o il compratore quando vendi */
const PERM=2, tired=x=>x.lt===G.t&&x.lc>=PERM, talk=x=>{if(x.lt!==G.t){x.lt=G.t;x.lc=0}x.lc++};
/* Le promesse contano solo se le puoi mantenere: servono il controllo e, per i prezzi, un marchio */
const canProm=(d,k)=>k==='team'?d.k==='f'||d.q>=.51:d.k==='b'&&d.q>=.51;
const askEur=d=>r3(d.ask*dBase(d));
/* Quanto vale per il venditore un'offerta con quelle condizioni */
const effOf=(d,o)=>o.a/dBase(d)*(o.pay?ATT[d.att].rate:1)*(o.team&&canProm(d,'team')?ATT[d.att].team:1)*(o.name&&canProm(d,'name')?ATT[d.att].name:1);
/* Un'offerta: o = {a: euro, pay: 1 se metà tra un anno, team, name: promesse}. Risponde con un codice di DMSG, oppure 'via' se se ne vanno */
function dealOffer(d,o){
  if(d.ok||!(o.a>0))return '';if(noCtrl(d))return 'ctl';
  /* pagare subito la richiesta mostrata chiude sempre, anche se l'arrotondamento la porta un filo sotto quella interna */
  const full=!o.pay&&o.a>=askEur(d);if(tired(d)&&!full)return 'att';
  const e=effOf(d,o),thr=Math.max(d.res,d.riv?d.riv.b*1.01:0),r=e/thr,want=Math.max(thr,d.res*(1+.12*d.p/d.pm));let c,cost=1; /* want: finché ha pazienza vuole più del suo minimo */d.n++;talk(d);
  if(full||e>=want||d.fin&&r>=1||e>=d.ask-1e-9){c='si';d.ok={a:o.a,pay:o.pay?1:0,team:o.team&&canProm(d,'team')?1:0,name:o.name&&canProm(d,'name')?1:0,t:G.t+2}}
  else if(d.fin)c='via';
  else{
    const low=e<=d.bo*1.004,s=low?0:r>=.93?.5:r>=.82?.25:0;c=low?'giu':r>=.93?'quasi':r>=.82?'meta':'no';if(low||r<.82)cost=2;
    d.ask=Math.max(thr*1.015,e*1.01,d.ask-(d.ask-e)*s);d.p-=cost;
    if(d.p<=0){if(r>=.88){d.fin=1;d.p=0;c='fin';d.ask=thr*1.02}else c='via'}
  }
  d.bo=Math.max(d.bo,e);d.log.push({a:o.a,k:askEur(d),c:c==='via'?'no':c});if(d.log.length>8)d.log.shift();
  if(c==='via'){cool(d,ATT[d.att].cold);dEnd(d)}
  return c;
}
const dealTake=d=>dealOffer(d,{a:askEur(d),pay:0,team:0,name:0});
/* Perizia: scopre carattere, prezzo minimo e sorprese. Quelle trovate le paga il venditore, con uno sconto */
const ddCost=d=>r3(Math.max(6e3,dBase(d)*.006)), exCost=d=>r3(dBase(d)*.03);
function dealDd(d){const c=ddCost(d);if(d.dd||G.cash<c)return false;spend('Perizie e caparre',c);d.dd=1;if(d.hid){const x=HID[d.hid].x;d.res*=x;d.ask*=x;if(d.riv){d.riv.b*=x;d.riv.mx*=x}}return true}
/* Esclusiva: tre mesi senza rivali. La caparra si scala dal prezzo, ma è persa se l'affare salta */
function dealEx(d){const c=exCost(d);if(d.ex||d.riv||G.cash<c)return false;spend('Perizie e caparre',c);d.ex=G.t+3;d.end=Math.max(d.end,G.t+4);d.dep=c;return true}
const signCash=d=>Math.max(0,(d.ok.pay?d.ok.a/2:d.ok.a)-d.dep);
function dealSign(d){
  if(!d.ok||G.cash<signCash(d))return false;const o=d.ok,paid=Math.max(0,o.a-d.dep),now=signCash(d),base=dBase(d),until=G.t+24;
  if(d.k==='b')buyBrand(d.id,d.q,paid);else buyFirm(d.id,paid);
  if(paid>now){G.cash+=paid-now;G.pay.push({t:G.t+12,a:paid-now,q:1})}
  const w=(d.k==='b'?G.own:G.firms)[d.id];if(o.team||o.name)w.pm={t:until,team:o.team,name:o.name};
  if(d.hid&&!d.dd){const h=HID[d.hid];if(h.c)spend('Sorprese nelle acquisizioni',r3(base*h.c));if(h.m)w.fx={t:until,m:h.m};say(`Sorpresa in ${dName(d)}`,`${h.n}. ${h.c?`Paghi ${Math.round(r3(base*h.c)).toLocaleString('it-IT')} €.`:'Per due anni rende meno.'} Una perizia l'avrebbe scoperto.`,'bad')}
  say(`Affare fatto: ${dName(d)}`,`${d.k==='b'?Math.round(d.q*100)+'% del marchio':'L\'azienda'} per ${Math.round(o.a).toLocaleString('it-IT')} €${o.pay?', metà tra un anno':''}.`,'good');dEnd(d);return true;
}
/* Lasciare il tavolo: dopo un accordo già preso costa un po' di reputazione */
function dealQuit(d){if(isBuy(d)){if(d.ok)G.rep=clamp(G.rep-2,5,100);cool(d,d.ok?6:3)}else cool(d,1);dEnd(d)}

/* ---- Vendere: più compratori possono rilanciare fra loro ---- */
function newBuyer(d){const f=RIV.map((_,i)=>i).filter(i=>!d.by.some(b=>b.n===i));if(!f.length||d.by.length>=3)return;const mx=rnd(.86,1.2)*season();d.by.push({n:pick(f),mx,b:mx*rnd(.72,.88),p:3,fin:0})}
const bidEur=(d,b)=>r3(b.b*dBase(d));
function saleAsk(d,b,a){
  const x=a/dBase(d),r=x/b.mx;let c;if(!(a>0)||tired(b))return '';talk(b);
  if(x<=b.b||r<=1){b.b=Math.max(b.b,x);b.fin=1;c='bsi'}
  else if(b.fin){d.by=d.by.filter(q=>q!==b);c='bvia'}
  else{const s=r<=1.15?.55:r<=1.35?.25:.08;b.b+=(b.mx-b.b)*s;b.p-=r>1.35?2:1;c=r<=1.15?'bsu':'bno';if(b.p<=0){b.fin=1;c='bfin'}}
  d.log.push({a,k:c==='bvia'?0:bidEur(d,b),c:c==='bvia'?'bno':c,n:b.n});if(d.log.length>8)d.log.shift();return c;
}
function saleOk(d,b){const p=bidEur(d,b);if(d.k==='s')sellBrand(d.id,p);else sellFirm(d.id,p);say(`Venduta: ${dName(d)}`,`${RIV[b.n]} paga ${Math.round(p).toLocaleString('it-IT')} €.`,'good');dEnd(d);return p}
/* Vendita immediata, senza trattare: si perde il 15% */
const quickEur=(k,id)=>Math.round((k==='s'?brandPrice(id)*ownQ(id):FIRM[id].c)*.85);

/* ---- Ogni mese ---- */
function dealsStep(mi){
  for(const d of dealsL().slice()){
    if(!isBuy(d)){
      if((d.k==='s'?!G.own[d.id]:!G.firms[d.id])){dEnd(d);continue}
      if(G.t>=d.end){say(`Vendita sospesa: ${dName(d)}`,'I compratori si sono stancati di aspettare.','info');dealQuit(d);continue}
      if(Math.random()<.6){const n=d.by.length;newBuyer(d);if(d.by.length>n)say(`Nuovo compratore per ${dName(d)}`,`${RIV[d.by[n].n]} offre ${Math.round(bidEur(d,d.by[n])).toLocaleString('it-IT')} €.`,'good')}
      const top=Math.max(...d.by.map(b=>b.b),0);for(const b of d.by)if(!b.fin&&b.b<top)b.b=Math.min(b.mx,Math.max(b.b,top*rnd(1.005,1.03)));continue}
    if(d.ok){if(G.t>=d.ok.t){G.rep=clamp(G.rep-2,5,100);cool(d,6);dEnd(d);say(`Accordo saltato: ${dName(d)}`,'Non hai firmato in tempo e la voce gira.','bad')}continue}
    if(G.t>=d.end){cool(d,3);dEnd(d);say(`Trattativa chiusa: ${dName(d)}`,'Il tempo è scaduto senza un accordo.','info');continue}
    const r=d.riv;
    if(!r){if(d.ex<=G.t&&!d.rn&&(d.k==='f'||d.q>=.51)&&Math.random()<.25){d.riv={n:Math.floor(Math.random()*RIV.length),b:d.res*rnd(.86,1),mx:d.res*rnd(.97,1.25),m:0};say(`Un rivale per ${dName(d)}`,`${RIV[d.riv.n]} offre ${Math.round(r3(d.riv.b*dBase(d))).toLocaleString('it-IT')} €.`,'bad')}}
    else{r.m++;r.b=Math.min(r.mx,r.b*rnd(1.03,1.08));d.ask=Math.max(d.ask,r.b*1.03);
      if(r.b>=r.mx&&Math.random()<.45){say(`${RIV[r.n]} si ritira`,`Per ${dName(d)} resti solo tu.`,'good');d.riv=null;d.rn=1}
      else if(r.m>=2&&r.b>=d.res*.98){(G.nb=G.nb||{})[d.k+':'+d.id]={n:r.n,t:G.t};cool(d,12);dEnd(d);say(`${RIV[r.n]} compra ${dName(d)}`,`Per ${Math.round(r3(r.b*dBase(d))).toLocaleString('it-IT')} €. Per un anno non se ne riparla.`,'bad')}}
  }
  for(const k in G.nx||{})if(G.nx[k]<=G.t)delete G.nx[k];
  /* anche gli altri comprano: una volta all'anno un marchio cambia mano */
  if(mi===5&&Math.random()<.7){const l=keys(brandEst()).filter(b=>!G.own[b]&&!dealOf('b:'+b)&&!((G.nb||{})['b:'+b]&&G.t-G.nb['b:'+b].t<36));if(l.length){const b=pick(l),n=Math.floor(Math.random()*RIV.length);(G.nb=G.nb||{})['b:'+b]={n,t:G.t};(G.nx=G.nx||{})['b:'+b]=G.t+12;G.bp[b]=(G.bp[b]||0)+rnd(-.03,.05);cKey='';bKey='';APC={};say(`${RIV[n]} compra ${BRAND[b].n}`,'Operazione simulata. Per un anno il marchio non è in vendita.','info')}}
}
/* Utile perso per promesse o sorprese, come quota dei ricavi (marchi) o dell'utile (fornitori) */
const drag=o=>(o.pm&&o.pm.t>G.t&&o.pm.team?.0075:0)+(o.fx&&o.fx.t>G.t?o.fx.m:0), bound=(o,k)=>!!(o&&o.pm&&o.pm.t>G.t&&o.pm[k]);
/* Controllo delle trattative salvate */
const okDeals=g=>{const N=(o,l)=>l.every(k=>typeof o[k]==='number'&&isFinite(o[k])),O=o=>o&&typeof o==='object'&&!Array.isArray(o),has=(o,k)=>Object.hasOwn(o,k),riv=n=>Number.isInteger(n)&&n>=0&&n<RIV.length,key=k=>/^[bfsz]:[a-z0-9]+$/i.test(k)&&(has(BRAND,k.slice(2))||has(FIRM,k.slice(2))),
  w=o=>O(o)&&(!o.pm||(O(o.pm)&&N(o.pm,['t','team','name'])))&&(!o.fx||(O(o.fx)&&N(o.fx,['t','m'])));
  return (!g.nx||(O(g.nx)&&keys(g.nx).every(k=>key(k)&&N(g.nx,[k]))))&&(!g.nb||(O(g.nb)&&keys(g.nb).every(k=>key(k)&&O(g.nb[k])&&riv(g.nb[k].n)&&N(g.nb[k],['t']))))&&Object.values(g.own||{}).every(w)&&Object.values(g.firms||{}).every(w)
  &&(!g.ng||(Array.isArray(g.ng)&&g.ng.length<=NGMAX&&g.ng.every(d=>O(d)&&'bfsz'.includes(d.k)&&d.k.length===1&&has(d.k==='b'||d.k==='s'?BRAND:FIRM,d.id)&&N(d,['q','t0','end'])&&Array.isArray(d.log)&&d.log.every(l=>O(l)&&N(l,['a','k'])&&has(DMSG,l.c)&&(l.n===undefined||riv(l.n)))
    &&(d.k==='s'||d.k==='z'?has(d.k==='s'?g.own:g.firms,d.id)&&Array.isArray(d.by)&&d.by.length<=3&&d.by.every(b=>O(b)&&riv(b.n)&&N(b,['mx','b','p','fin'])):has(ATT,d.att)&&[.2,.51,1].includes(d.q)&&N(d,['res','ask','p','pm','n','bo','dd','ex','dep','fin','rn'])&&(!d.hid||has(HID,d.hid))&&(!d.riv||(O(d.riv)&&riv(d.riv.n)&&N(d.riv,['b','mx','m'])))&&(!d.ok||(O(d.ok)&&N(d.ok,['a','pay','team','name','t'])))))))};

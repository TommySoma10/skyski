/* Imprevisti, decisioni e mosse dei concorrenti. Tutto avviene a fine mese, dopo i conti.
   G.eff = effetti che durano [{k,end,...}], G.ev = decisioni in attesa, G.el = ultimo mese di ogni imprevisto,
   G.rh = quanto un marchio ti tiene d'occhio, G.rl = le sue mosse, G.ef = quanti imprevisti (0 pochi, 1 normali, 2 tanti) */
const itN=x=>Math.round(x).toLocaleString('it-IT',{useGrouping:'always'}), itE=x=>itN(x)+' €', r100=x=>Math.round(x/100)*100, r500=x=>Math.round(x/500)*500;
const effs=(k,f=()=>true)=>((G&&G.eff)||[]).filter(e=>e.k===k&&e.end>G.t&&f(e));
const effOn=(k,m,o={})=>{(G.eff=G.eff||[]).push({k,end:G.t+m,...o})};
const effX=(k,f)=>effs(k,f).reduce((a,e)=>a*e.x,1);
/* Dazio in più nel paese r, spinta o freno alla domanda, qualità in fabbrica */
const dutyX=r=>sum(effs('duty',e=>e.r===r),e=>e.x), qualX=f=>sum(effs('qual',e=>e.f===undefined||e.f===f.id),e=>e.x);
const demX=(r,seg,sh)=>effX('dem',e=>(!sh||e.sh)&&(!e.r||e.r===r)&&(!e.s||e.s===seg)&&(!e.bl||REG[r].bloc===e.bl));
const stopF=f=>effs('stop',e=>e.f<0||e.f===f.id).reduce((a,e)=>Math.max(a,e.end-G.t),0);
const mkt=()=>{cKey='';bKey='';APC={}}, stC=c=>G.comp[c.id]=G.comp[c.id]||{dq:0,pk:1};
const cap1=t=>t.replace(/^./,c=>c.toUpperCase()), luck=p=>Math.random()<p, addRep=x=>{G.rep=clamp(G.rep+x,5,100)}, addAw=(r,x)=>{G.aware[r]=clamp((G.aware[r]||0)+x*(1-(G.aware[r]||0)),.004,.95)};
/* Vende in blocco una parte del magazzino a prezzo k, sul prezzo senza IVA */
function sellOff(fr,k){let a=0,u=0;for(const m of live()){const n=Math.floor(m.stock*fr);if(!n)continue;takeAny(m,n);const x=n*exVat(m.price)*k;a+=x;u+=n;G.pend['Costo del venduto']=(G.pend['Costo del venduto']||0)+n*m.av;m.sold+=n;G.year.units+=n;m.stock-=n;if(!m.stock)m.av=0;zfix(m)}if(a){G.cash+=a;pendIn('Svendite',a)}return {a,u}}
const athBy=i=>G.ath.find(a=>a.i===i), openBy=()=>keys(G.open).sort((a,b)=>G.aware[b]*REG[b].s-G.aware[a]*REG[a].s);
const matMon=()=>sum(live(),m=>(m.plan||0)*unitCost(m).tot);
const rivalB=(seg,race)=>{const l=[...new Set((seg?CPS[seg]:CP).map(c=>c.b))].filter(b=>!ctrl(b)&&(!race||BRAND[b].race));return l.length?wpick(l,b=>powOf(b,seg?SEG[seg].k:'ski')*bwOf(b)*(1+1.5*((G.rh||{})[b]||0))+.01):null};
/* La tua quota in ogni categoria, nei paesi dove vendi, e il modello che va meglio */
function myShares(){
  const q={},b={},o={};for(const r of keys(G.open))for(const x of demand(r)){const s=x.m.seg,n=x.shop+x.on;q[s]=(q[s]||0)+n;b[x.m.id]=(b[x.m.id]||0)+n}
  for(const s in q){const t=sum(keys(G.open),r=>segSize(r,s));if(t)o[s]={q:q[s]/t,m:live().filter(m=>m.seg===s).sort((x,y)=>(b[y.id]||0)-(b[x.id]||0))[0]}}return o;
}

/* Durante la previsione di cassa niente imprevisti */
let FCT=0;
/* Decisioni. w = quanto è probabile adesso (0 = non può capitare), mk = dati, ok = ancora valida, t e d = testi,
   o = scelte [titolo, spiegazione, costo, effetto → esito], def = che cosa succede se non decidi */
const EVT={
sciop:{w:()=>plants().some(f=>facOn(f)&&f.op>=6)?1.2:0,mk:()=>({f:plants().filter(facOn).sort((a,b)=>b.op-a.op)[0].id}),ok:e=>e.f===plantBy(e.f).id&&plantBy(e.f).op>0,def:2,
 t:e=>`Aria di sciopero a ${siteOf(plantBy(e.f)).n}`,d:()=>'Gli operai chiedono paghe più alte.',
 o:e=>{const f=plantBy(e.f),up=sum(plants(),p=>p.op*wageOf('op',p))*.04,b=r100(f.op*700);return [
  ['Alza le paghe del 4%',`Per tutti gli operai e per sempre: ${itE(up)} in più al mese. Reputazione +1.`,0,()=>{G.wr=Math.min(1.5,(G.wr||1)*1.04);addRep(1);return 'Accordo firmato: si torna al lavoro.'}],
  ['Dai un premio una volta sola','Chiude la questione per quest\'anno.',b,()=>{spend('Personale',b);return 'Il premio basta, per ora.'}],
  ['Non cedere','Una volta su due la fabbrica si ferma due mesi.',0,()=>{if(luck(.5)){effOn('stop',2,{f:f.id});addRep(-2);return 'Sciopero: la fabbrica resta ferma due mesi.'}return 'La protesta rientra senza scioperi.'}]]}},
dazi:{w:()=>dutyL().length?1.1:0,mk:()=>({r:dutyL()[Math.floor(Math.random()*Math.min(3,dutyL().length))],x:Math.round(rnd(7,15))/100}),ok:e=>!!G.open[e.r],def:0,
 t:e=>`${REG[e.r].n}: nuovi dazi del ${Math.round(e.x*100)}%`,d:e=>'Colpiscono chi produce fuori dalla sua area doganale, per 18 mesi. Una fabbrica lì li eviterebbe.',
 o:e=>{const c=r500(2e4+revOf(12)*.004);return [
  ['Pagali tu',`Su ogni vendita lì guadagni il ${Math.round(e.x*100)}% in meno.`,0,()=>{effOn('duty',18,{r:e.r,x:e.x});return 'I prezzi non cambiano, il margine sì.'}],
  ['Alza i prezzi in quel paese',`Il margine resta, ma lì vendi circa il ${Math.round(e.x*220)}% in meno.`,0,()=>{effOn('dem',18,{r:e.r,x:1-2.2*e.x});return 'I clienti pagano il dazio e qualcuno rinuncia.'}],
  ['Fai ricorso con gli altri marchi','Quattro volte su dieci il dazio salta. Se va male lo paghi tu.',c,()=>{spend('Spese legali',c);if(luck(.4))return 'Ricorso accolto: niente dazio per nessuno.';effOn('duty',18,{r:e.r,x:e.x});return 'Ricorso respinto: il dazio resta.'}]]}},
neve:{w:()=>[11,0,1].includes(mIdx())&&G.snow.n<1.03&&sum(live(),m=>m.stock)>60?4:0,mk:()=>{G.snow.n*=.86;return {}},def:2,
 t:()=>'Le piste sono verdi',d:()=>'Un inverno quasi senza neve: i negozi riordinano meno.',
 o:()=>[
  ['Sconta del 15% per due mesi','Vendi circa il 45% in più, ma incassi meno su ogni vendita.',0,()=>{effOn('promo',2,{x:.85});effOn('dem',2,{x:1.45,sh:1});return 'Saldi partiti in tutti i paesi.'}],
  ['Vendi un quinto del magazzino in blocco','Incassi subito, a meno di metà prezzo. Reputazione −1.',0,()=>{const q=sellOff(.2,.36);addRep(-1);return `${itN(q.u)} pezzi agli outlet per ${itE(q.a)}.`}],
  ['Aspetta la neve','Una volta su tre arriva davvero.',0,()=>{if(luck(.34)){G.snow.n=clamp(G.snow.n/.86*1.02,.6,1.2);return 'Nevica: i negozi tornano a ordinare.'}return 'La neve non arriva e il magazzino resta pieno.'}]]},
atleta:{w:()=>G.ath.some(a=>!a.exp)?1.2:0,mk:(q={})=>{const a=wpick(G.ath.filter(a=>!a.exp),a=>a.sk-40),b=q.b||rivalB('',1);return b?{a:a.i,b,c:Math.round(a.cost*rnd(1.25,1.45)/1000)*1000}:null},ok:e=>!!athBy(e.a),def:2,
 t:e=>`${BRAND[e.b].n} vuole ${athBy(e.a).n}`,d:e=>`Offre ${itE(e.c)} all'anno. Con te ne prende ${itE(athBy(e.a).cost)}.`,
 o:e=>{const a=athBy(e.a),p=r500(a.cost*.6);return [
  ['Pareggia l\'offerta',`${itE(e.c-a.cost)} in più all'anno, contratto più lungo di un anno.`,0,()=>{a.cost=e.c;a.end+=1;a.f=clamp((a.f||0)+2,-5,5);return `${a.n} resta e firma fino al ${a.end}.`}],
  ['Lascia partire',`Incassi ${itE(p)} per liberare il contratto.`,0,()=>{G.cash+=p;pendIn('Cessione contratti',p);G.ath=G.ath.filter(x=>x!==a);a.b=e.b;delete a.exp;delete a.end;G.wc.a.push(a);return `${a.n} correrà con ${BRAND[e.b].n}.`}],
  ['Tienilo al contratto di oggi','Resta, ma deluso: livello −2 e peggiore stato di forma.',0,()=>{a.sk=Math.max(42,a.sk-2);a.f=-5;return `${a.n} resta, senza entusiasmo.`}]]}},
copia:{w:()=>live().some(m=>vote(m)>=7.2)?.9:0,mk:(q={})=>{const m=q.m?model(q.m):live().filter(m=>vote(m)>=7.2).sort((a,b)=>vote(b)-vote(a))[0];if(!m)return null;const b=q.b||rivalB(m.seg),c=CPS[m.seg].filter(c=>c.b===b).sort((x,y)=>Math.abs(cPrice(x)-m.price)-Math.abs(cPrice(y)-m.price))[0];if(!c)return null;const x=stC(c);x.dq=Math.min(7,x.dq+2);x.pk=clamp(x.pk*.95,.7,1.6);mkt();return {m:m.id,b,c:c.id,n:c.n}},ok:e=>!!model(e.m),def:3,
 t:e=>`${BRAND[e.b].n} copia ${model(e.m).name}`,d:e=>`Il nuovo ${e.n} gli somiglia molto e costa un po' meno.`,
 o:e=>{const m=model(e.m),c=r500(clamp(3e4+(m.rl||0)*.02,3e4,3e5)),y=r100(clamp(((m.rl||0)+(m.ry||0))*.004,400,3e4)),p=r500(clamp(12e3+(m.rl||0)*.008,12e3,12e4));return [
  ['Fai causa',`Poco più di metà delle volte vinci ${itE(c*2.2)} e la copia peggiora.`,c,()=>{spend('Spese legali',c);if(luck(.55)){const x=Object.hasOwn(G.comp,e.c)&&G.comp[e.c];if(x)x.dq-=2.5;mkt();G.cash+=c*2.2;pendIn('Risarcimenti',c*2.2);addRep(1);return `Causa vinta: ${BRAND[e.b].n} paga ${itE(c*2.2)}.`}return 'Causa persa: per il giudice il disegno è diverso.'}],
  ['Vendi la licenza',`Ricevi ${itE(y)} al mese per un anno. La copia resta.`,0,()=>{effOn('roy',12,{x:y});return 'Contratto di licenza firmato.'}],
  ['Punta sull\'originale','Pubblicità mirata: per otto mesi vendi il 12% in più in questa categoria.',p,()=>{spend('Pubblicità',p);effOn('dem',8,{s:m.seg,x:1.12});return 'La campagna parte: l\'originale sei tu.'}],
  ['Lascia correre','La copia ti toglie qualche cliente.',0,()=>'La copia resta nei negozi.']]}},
fornit:{w:()=>sum(live(),m=>m.plan||0)>40&&plants().some(facOn)?1:0,mk:()=>({}),def:1,
 t:()=>'Il fornitore non consegna',d:()=>'Resine, plastiche e alluminio arrivano in ritardo.',
 o:()=>{const c=r100(Math.max(2500,matMon()*.22));return [
  ['Compra altrove, subito','Paghi di più e non ti fermi.',c,()=>{spend('Materiali urgenti',c);return 'Materiali trovati: la produzione continua.'}],
  ['Aspetta','Tutte le fabbriche ferme per un mese.',0,()=>{effOn('stop',1,{f:-1});return 'Un mese senza produrre.'}],
  ['Usa materiali di ripiego','Qualità −6 per due mesi.',0,()=>{effOn('qual',2,{x:-6});return 'Si produce lo stesso, ma si nota.'}]]}},
film:{w:()=>live().length?.9:0,mk:()=>({}),def:2,
 t:()=>'Una troupe gira un film di sci',d:()=>'Cercano un marchio da far vedere sulle piste.',
 o:()=>{const c=r500(15e3+revOf(12)*.003),L=openBy().slice(0,4);return [
  ['Finanzia le riprese','Sei volte su dieci è un successo: notorietà +4 punti nei tuoi mercati principali.',c,()=>{spend('Pubblicità',c);if(luck(.6)){L.forEach(r=>addAw(r,.045));addRep(2);return 'Il film gira ovunque e i tuoi prodotti si vedono.'}L.forEach(r=>addAw(r,.006));return 'Il film passa inosservato.'}],
  ['Presta solo i prodotti','Notorietà +1 punto.',2500,()=>{spend('Prove e campioni',2500);L.forEach(r=>addAw(r,.012));return 'Qualche inquadratura con il tuo logo.'}],
  ['No, grazie','Non cambia nulla.',0,()=>'Scelgono un altro marchio.']]}},
guasto:{w:()=>gstL().length?1.1:0,mk:()=>{const [f,k]=pick(gstL());return {f:f.id,m:k}},ok:e=>e.f===plantBy(e.f).id&&plantBy(e.f).mach[e.m]>0,def:1,
 t:e=>`Si rompe un macchinario a ${siteOf(plantBy(e.f)).n}`,d:e=>`${MACH[e.m].n}: senza, la linea si ferma.`,
 o:e=>{const C=MACH[e.m].c,a=r100(C*.2),b=r100(C*.07),n=r100(C*.8);return [
  ['Riparazione completa','Torna come prima.',a,()=>{spend('Manutenzione',a);return 'Il macchinario riparte.'}],
  ['Riparazione economica','Quasi metà delle volte cede di nuovo e la fabbrica si ferma un mese.',b,()=>{spend('Manutenzione',b);if(luck(.45)){effOn('stop',1,{f:e.f});return 'Si rompe di nuovo: un mese di fermo.'}return 'Tiene, per ora.'}],
  ['Comprane uno nuovo','Qualità +2 in questa fabbrica per un anno.',n,()=>{const l=G.assets.filter(x=>x.k===e.m),t=machN(e.m),v=sum(l,netA)/t;for(const x of l)x.c*=(t-1)/t;G.assets=G.assets.filter(x=>x.c>0);if(v)G.pend.Minusvalenze=(G.pend.Minusvalenze||0)+v;spend(MACH[e.m].n,n,'mat',96,e.m);effOn('qual',12,{x:2,f:e.f});return 'Macchinario nuovo in funzione.'}]]}},
catena:{w:()=>live().some(m=>m.plan>0)&&mIdx()>=2&&mIdx()<=7?1:0,mk:()=>{const m=pick(live().filter(m=>m.plan>0)),r=pick(openBy().slice(0,5)),n=Math.round(clamp(m.plan*rnd(1.2,3),40,4000)/10)*10;return {m:m.id,r,n,p:Math.round(exVat(m.price,r)*rnd(.44,.5))}},ok:e=>model(e.m)&&model(e.m).st==='vendita',def:2,
 t:e=>`Una catena di discount vuole ${itN(e.n)} ${unK(model(e.m))}`,d:e=>`${model(e.m).name}, da vendere ${inR(e.r)}, a ${itE(e.p)} al ${KIND[kind(model(e.m))].u1}. Consegna entro novembre.`,
 o:e=>{const go=(p,w)=>{G.deals.push({id:G.nid++,seg:model(e.m).seg,r:e.r,n:e.n,p,dur:0,exp:G.t+2,due:Math.floor(G.t/12)*12+10,who:w,m:e.m})};return [
  ['Accetta con il tuo marchio','I negozianti di fiducia si offendono: reputazione −3 e 5% di negozi in meno in quel paese.',0,()=>{go(e.p,'Catena di discount');addRep(-3);G.dealers[e.r]*=.95;return 'Ordine firmato: parte quando il magazzino basta.'}],
  ['Accetta, ma senza marchio',`Ti pagano ${itE(e.p*.86)} al ${KIND[kind(model(e.m))].u1}. Nessuno saprà che li fai tu.`,0,()=>{go(Math.round(e.p*.86),'Catena di discount, senza marchio');return 'Ordine firmato, etichetta anonima.'}],
  ['Rifiuta','Reputazione +1 tra i negozianti.',0,()=>{addRep(1);return 'I negozianti apprezzano.'}]]}},
cert:{w:()=>keys(G.open).some(r=>REG[r].bloc==='eu')&&G.t>10?.7:0,mk:()=>({}),def:1,
 t:()=>'Nuove regole europee sui materiali',d:()=>'Colle, vernici e plastiche vanno certificate.',
 o:()=>{const c=r500(18e3+live().length*3500);return [
  ['Certifica tutta la gamma','Reputazione +3.',c,()=>{spend('Certificazioni',c);addRep(3);return 'Gamma certificata: lo scrivi sul cartellino.'}],
  ['Rimanda di un anno','Per 12 mesi vendi il 9% in meno in Europa.',0,()=>{effOn('dem',12,{bl:'eu',x:.91});return 'Alcuni negozi europei prendono altro.'}]]}},
fondo:{w:()=>!G.sb&&G.share>.5&&value()>4e5&&!(G.sc&&G.sc.id==='milione'&&!G.sc.done)?.6:0,mk:()=>({v:r500(value()*.1/.9*1.2)}),def:1,
 t:()=>'Un fondo vuole entrare in azienda',d:e=>`Offre ${itE(e.v)} per il 10%, più del valore di oggi.`,
 o:e=>[
  ['Accetta',`Ti resta il ${Math.round(G.share*90)}%. I soci chiedono almeno il 20% degli utili ogni anno.`,0,()=>{G.cash+=e.v;G.cap+=e.v;G.share*=.9;if(!G.div)G.div=.2;return 'Il fondo entra nel capitale.'}],
  ['Rifiuta','L\'azienda resta com\'è.',0,()=>'Il fondo ringrazia e se ne va.']]},
capo:{w:()=>G.staff.eng>=2?.9:0,mk:(q={})=>{const b=q.b||rivalB('');return b?{b}:null},ok:()=>G.staff.eng>0,def:1,
 t:e=>`${BRAND[e.b].n} vuole il tuo miglior progettista`,d:()=>'Ti chiede una ragione per restare.',
 o:()=>{const c=r500(G.staff.eng*1500+9e3);return [
  ['Dagli un premio','Resta di sicuro.',c,()=>{spend('Personale',c);return 'Resta, e contento.'}],
  ['Lascialo andare','Un progettista in meno.',0,()=>{G.staff.eng=Math.max(0,G.staff.eng-1);return 'Saluta tutti e cambia azienda.'}],
  ['Affidagli un progetto tutto suo','Sei volte su dieci resta.',4000,()=>{spend('Prove e campioni',4000);if(luck(.6))return 'La sfida lo convince.';G.staff.eng=Math.max(0,G.staff.eng-1);return 'Non basta: se ne va lo stesso.'}]]}},
arrivo:{w:()=>live().length&&G.staff.eng<9?.7:0,mk:()=>{const m=pick(live()),b=rivalB(m.seg);return b?{b,m:m.id}:null},ok:e=>!!model(e.m),def:1,
 t:e=>`Un progettista lascia ${BRAND[e.b].n}`,d:e=>`Vuole venire da te e ha un'idea per ${model(e.m).name}.`,
 o:e=>{const c=17e3;return [
  ['Assumilo','Un progettista in più, e quel modello migliora un poco.',c,()=>{spend('Personale',c);G.staff.eng++;const m=model(e.m),k=keys(SEG[m.seg].w).sort((a,b)=>SEG[m.seg].w[b]-SEG[m.seg].w[a]).slice(0,3);m.adj={...(m.adj||{})};for(const q of k)m.adj[q]=clamp(Math.round(((+m.adj[q]||0)+2)*10)/10,-9,9);return `${m.name} migliora: fallo riprovare.`}],
  ['Non ti serve','Non cambia nulla.',0,()=>'Firma con un altro marchio.']]}},
richiamo:{w:()=>live().some(m=>m.sold>500&&m.q<72)?1.8:0,mk:()=>({m:live().filter(m=>m.sold>500&&m.q<72).sort((a,b)=>a.q-b.q)[0].id}),ok:e=>!!model(e.m),def:1,
 t:e=>`Difetto su ${model(e.m).name}`,d:()=>'Alcuni clienti segnalano una rottura.',
 o:e=>{const m=model(e.m),I=G.ins.rc?.2:1,c=r500(clamp(m.rev*.03,3e3,4e5)*I),b=r500(c*.3);return [
  ['Richiama tutto',`Reputazione −1${G.ins.rc?'. L\'assicurazione paga gran parte':''}.`,c,()=>{spend('Richiamo prodotto',c);addRep(-1);return 'I clienti apprezzano la correttezza.'}],
  ['Ripara solo a chi si lamenta','Una volta su due la cosa si viene a sapere: reputazione −7.',b,()=>{spend('Richiamo prodotto',b);if(luck(.5)){addRep(-7);return 'I giornali ne parlano: hai taciuto un difetto.'}return 'Problema chiuso senza rumore.'}],
  ['Nega il problema','Tre volte su quattro finisce male: reputazione −10 e meno vendite per sei mesi.',0,()=>{if(luck(.75)){addRep(-10);effOn('dem',6,{s:m.seg,x:.82});return 'Scoppia lo scandalo.'}return 'Nessuno ne parla più.'}]]}},
naz:{w:()=>G.rep>=45&&live().length?.8:0,mk:()=>({r:pick(openBy().slice(0,6))}),ok:e=>!!G.open[e.r],def:2,
 t:e=>`${REG[e.r].n}: la nazionale cerca un fornitore`,d:()=>'I tuoi prodotti addosso agli atleti, in allenamento e in televisione.',
 o:e=>{const c=r500(25e3+REG[e.r].s*2.5e5);return [
  ['Fornitore ufficiale','Notorietà +6 punti lì, reputazione +3.',c,()=>{spend('Sponsorizzazioni',c);addAw(e.r,.065);addRep(3);return 'Il tuo logo è sulle tute.'}],
  ['Solo per gli allenamenti','Notorietà +2 punti lì.',r500(c*.3),()=>{spend('Sponsorizzazioni',r500(c*.3));addAw(e.r,.02);return 'Una fornitura discreta.'}],
  ['Rinuncia','Non cambia nulla.',0,()=>'Scelgono un altro marchio.']]}},
energia:{w:()=>!G.sol&&enBase()>900?.9:0,mk:()=>({}),def:1,
 t:()=>'La corrente costa molto di più',d:()=>'Il rincaro dura otto mesi.',
 o:()=>{const u=enBase(),c=r500(Math.max(22e3,u*26));return [
  ['Metti i pannelli solari',`Le spese delle macchine scendono del 35% per sempre: ${itE(u*.35)} al mese in meno.`,c,()=>{spend('Pannelli solari',c,'mat',120,'sol');G.sol=1;addRep(1);return 'Pannelli montati: la fabbrica si paga la corrente da sola.'}],
  ['Paga le bollette',`${itE(u*.7)} in più al mese.`,0,()=>{effOn('ener',8,{x:1.7});return 'Otto mesi di bollette salate.'}]]}},
social:{w:()=>live().length?.8:0,mk:()=>({}),def:1,
 t:()=>'Polemica sui social',d:()=>'Un tuo post è stato preso male.',
 o:()=>[
  ['Chiedi scusa e fai una donazione','Reputazione −1.',6000,()=>{spend('Pubblicità',6000);addRep(-1);return 'La polemica si spegne.'}],
  ['Ignora tutti','Metà delle volte reputazione −5.',0,()=>{if(luck(.5)){addRep(-5);return 'Il silenzio peggiora le cose.'}return 'Dopo una settimana nessuno ci pensa più.'}],
  ['Rispondi con ironia','O diventa virale, o costa caro: reputazione −8.',0,()=>{if(luck(.5)){openBy().slice(0,5).forEach(r=>addAw(r,.025));addRep(2);return 'La risposta fa ridere tutti: notorietà in salita.'}addRep(-8);return 'La battuta non piace a nessuno.'}]]},
comune:{w:()=>plants().some(f=>facOn(f)&&f.op>=2)?.7:0,mk:()=>{const f=pick(plants().filter(f=>facOn(f)&&f.op>=2)),n=Math.round(clamp(f.op*.2,2,12));return {f:f.id,n,a:r500(n*9e3*facLv(f.hq))}},ok:e=>e.f===plantBy(e.f).id,def:1,
 t:e=>`Incentivi per chi assume a ${siteOf(plantBy(e.f)).n}`,d:e=>`Il comune paga ${itE(e.a)} a chi prende ${e.n} operai.`,
 o:e=>{const f=plantBy(e.f);return [
  [`Assumi ${e.n} operai`,`Incassi ${itE(e.a)} e paghi ${itE(e.n*wageOf('op',f))} in più al mese.`,0,()=>{f.op+=e.n;G.cash+=e.a;pendIn('Contributi pubblici',e.a);return 'Contributo incassato e operai al lavoro.'}],
  ['Rinuncia','Non cambia nulla.',0,()=>'L\'incentivo va a un\'altra azienda.']]}},
rivista:{w:()=>live().length?.8:0,mk:()=>({m:pick(live()).id}),ok:e=>!!model(e.m),def:2,
 t:()=>'Una rivista propone un articolo a pagamento',d:e=>`Parlerebbe benissimo di ${model(e.m).name}.`,
 o:e=>{const m=model(e.m),q=testCost('press',m,4,G.co.hq),c=Math.round(q.fee+q.pre);return [
  ['Paga l\'articolo','Notorietà +2 punti. Una volta su quattro si scopre: reputazione −6.',11e3,()=>{spend('Pubblicità',11e3);openBy().slice(0,6).forEach(r=>addAw(r,.02));if(luck(.25)){addRep(-6);return 'I lettori scoprono che era pubblicità.'}return 'L\'articolo esce e funziona.'}],
  ['Chiedi una prova vera','Un voto onesto, nel bene e nel male.',c,()=>{startTest('press',m.id,4,G.co.hq,'');return 'La prova parte: il voto arriva il mese prossimo.'}],
  ['No, grazie','Non cambia nulla.',0,()=>'La rivista scrive di altri.']]}},
tappa:{w:()=>G.sp.length?.7:0,mk:(q={})=>{const b=q.b||rivalB(''),s=pick(G.sp);return b&&s?{b,sk:s.k,z:s.z}:null},ok:e=>!!spOf(e),def:1,
 t:e=>`${BRAND[e.b].n} vuole il tuo posto a ${plName(e.sk==='s'?'school':'r',e.z)}`,d:()=>'Ha offerto di più per la sponsorizzazione.',
 o:e=>{const s=spOf(e);return [
  ['Pareggia l\'offerta',`${itE(s.c*.3)} in più all'anno.`,0,()=>{s.c=Math.round(s.c*1.3);return 'Il contratto resta tuo.'}],
  ['Lascia il posto','Perdi la sponsorizzazione, non paghi più nulla.',0,()=>{G.sp=G.sp.filter(x=>x!==s);return `${BRAND[e.b].n} prende il tuo posto.`}]]}},
negozi:{w:()=>openBy().some(r=>G.dealers[r]>25)?.5:0,mk:(q={})=>{const b=q.b||rivalB(q.s||''),r=openBy().filter(r=>G.dealers[r]>25)[0];return b&&r?{b,r}:null},ok:e=>!!G.open[e.r],def:2,
 t:e=>`${BRAND[e.b].n} corteggia i tuoi negozi`,d:e=>`${cap1(inR(e.r))} offre condizioni migliori a chi vende i tuoi prodotti.`,
 o:e=>{const n=G.dealers[e.r],c=r100(Math.max(2500,n*75));return [
  ['Dai un bonus ai negozianti','Restano tutti.',c,()=>{spend('Rete negozi',c);return 'I negozi restano con te.'}],
  ['Lascia più margine ai negozi','Due punti in più in tutti i paesi, da adesso.',0,()=>{G.wh=Math.max(.5,Math.round((G.wh-.02)*100)/100);return `Ora i negozi tengono il ${Math.round((1-G.wh)*100)}%.`}],
  ['Non fare nulla',`Perdi circa ${Math.max(1,Math.round(n*.13))} negozi in quel paese.`,0,()=>{G.dealers[e.r]*=.87;return 'Qualche vetrina cambia marchio.'}]]}}
};
/* Paesi dove i tuoi prodotti possono subire un dazio, dal mercato più importante */
const dutyL=()=>{const L=live(),bl=new Set(L.map(m=>REG[plantOf(m).hq].bloc));return L.length?openBy().filter(r=>[...bl].some(b=>b!==REG[r].bloc)&&!dutyX(r)):[]};
const gstL=()=>plants().filter(f=>facOn(f)).flatMap(f=>keys(MACH).filter(k=>f.mach[k]>0&&live().some(m=>plantOf(m)===f&&m.plan>0&&kind(m)===MACH[k].k)).map(k=>[f,k]));
const enBase=()=>sum(keys(MACH),k=>machN(k)*MACH[k].u), spOf=e=>G.sp.find(s=>s.k===e.sk&&s.z===e.z);

/* Notizie senza scelta: l'effetto è immediato o dura qualche mese */
const NOEV=[
 ()=>{const k=rnd(1.05,1.14);G.matk=clamp(G.matk*k,.85,1.35);say('Materie prime più care',`Titanal, plastiche e alluminio costano il ${Math.round((k-1)*100)}% in più.`,'bad')},
 ()=>{G.matk=clamp(G.matk*.93,.85,1.35);say('Scendono i prezzi delle materie prime','I materiali costano il 7% in meno.','good')},
 ()=>{G.matk+=(1-G.matk)*.6;say('Mercato dei materiali più tranquillo','I prezzi tornano verso la media.')},
 ()=>{if(!live().length)return 0;const r=pick(keys(G.open));addAw(r,.02);say('Un video diventa virale',`I tuoi prodotti girano sui social ${inR(r)}: notorietà +2 punti.`,'good')},
 ()=>{if(G.staff.op<6)return 0;const a=G.staff.op*450;spend('Personale',a);say('Straordinari in fabbrica','Una consegna urgente ha richiesto turni extra: '+itE(a)+'.','bad')},
 ()=>{G.cash+=25e3;pendIn('Contributi pubblici',25e3);say('Contributo per l\'artigianato di montagna','Ricevi 25.000 € a fondo perduto.','good')},
 ()=>{if(effs('fuel').length)return 0;effOn('fuel',6,{x:1.35});say('Carburante alle stelle','Per sei mesi spedire costa il 35% in più.','bad')},
 ()=>{const l=openBy().filter(r=>!south(r)).slice(0,8);if(![9,10,11].includes(mIdx())||!l.length||!live().length)return 0;const r=pick(l);effOn('dem',2,{r,x:1.3,sh:1});say(`Neve in anticipo ${inR(r)}`,'Per due mesi lì si vende il 30% in più.','good')},
 ()=>{const l=openBy().filter(r=>!south(r)).slice(0,8);if(![0,1,2].includes(mIdx())||!l.length||!live().length)return 0;const r=pick(l);effOn('dem',1,{r,x:.65,sh:1});say(`Bufere ${inR(r)}: impianti chiusi`,'Per un mese lì si vende un terzo in meno.','bad')},
 ()=>{const l=[...new Set(keys(G.open).map(r=>REG[r].cur))].filter(c=>c!=='EUR');if(!l.length)return 0;const c=pick(l),up=luck(.5);G.fx[c]=clamp((G.fx[c]||1)*(up?1.08:.92),.7,1.35);say(`${up?'Si rafforza':'Crolla'} la valuta ${c}`,`I ricavi in quei paesi valgono l'8% in ${up?'più':'meno'}.${G.hedge?' La copertura ne assorbe gran parte.':''}`,up?'good':'bad')},
 ()=>{const m=live().filter(m=>m.stock>60)[0];if(!m)return 0;const n=Math.min(40,Math.ceil(m.stock*.02)),v=n*m.av;takeAny(m,n);m.stock-=n;zfix(m);G.pend['Svalutazione magazzino']=(G.pend['Svalutazione magazzino']||0)+v;say('Furto in magazzino',`Spariscono ${n} ${unK(m)} di ${m.name}.`,'bad')},
 ()=>{const m=live().filter(m=>(m.gfx.x||[]).length||(m.gfx.st||[]).length||m.gfx.pat!=='tinta')[0];if(!m)return 0;addRep(2);m.nov=Math.min(1,m.nov+.06);say(`${m.name} premiato per la grafica`,'Una fiera di design lo mette in vetrina: reputazione +2.','good')}
];
const EVP=[.12,.26,.42], NEP=[.1,.2,.32];
function evNew(k,q){
  if((G.ev||[]).length>=3||(G.ev||[]).some(e=>e.k===k))return false;const E=EVT[k],o=E.mk(q);if(!o)return false;
  const e={...o,k,id:G.nid++,end:G.t+2};G.ev.push(e);G.el[k]=G.t;G.el._=G.t;say('Da decidere: '+E.t(e),E.d(e)+' Scegli in Sede.','bad');return true;
}
/* Applica la scelta i, o quella prevista se il tempo è scaduto */
function evDo(id,i,auto){
  const e=(G.ev||[]).find(x=>x.id===+id);if(!e)return '';const E=EVT[e.k];G.ev=G.ev.filter(x=>x!==e);if(E.ok&&!E.ok(e))return '';
  const c=E.o(e)[i];if(!c)return '';if(!auto&&c[2]&&G.cash<c[2]){G.ev.push(e);return ''}const t=E.t(e),r=c[3]();mkt();say(t,(auto?'Non hai deciso in tempo. ':c[0]+'. ')+r);return r;
}
const evOk=e=>!EVT[e.k].ok||EVT[e.k].ok(e);
/* Mosse dei concorrenti: più quota hai in una categoria, più spesso qualcuno risponde */
function rivalLog(b,s,x){G.rh[b]=Math.min(4,(G.rh[b]||0)+1);G.rl.unshift({t:G.t,b,s,x});G.rl.length=Math.min(14,G.rl.length)}
function counterM(b,seg,m){
  const V=G.cv,y=yr(),l=CPS[seg].slice().sort((a,c)=>cScore(c)-cScore(a)),base=l.find(c=>c.b===b)||l[Math.floor(l.length*.15)];V.y=V.y||y;
  const n=newC(b,base,y,new Set(CP.map(c=>c.k+c.b+c.n)));if(!n)return null;V.nw[V.nw.length-1].p=Math.round(clamp(m.price*rnd(.88,.97),base.price*.7,base.price*1.3));syncComp();
  const c=CP.find(q=>q.b===b&&q.n===n);if(c)stC(c).dq=rnd(1.2,2.8);mkt();return c;
}
function react(seg,S){
  const b=rivalB(seg);if(!b||!S.m)return false;const N=BRAND[b].n,k=SEG[seg].n.toLowerCase(),p=Math.round(S.q*100),w={new:3,pre:2.4,spot:1.6,ath:BRAND[b].race&&G.ath.some(a=>!a.exp)?1.8:0,sta:G.sp.length?1:0,neg:openBy().some(r=>G.dealers[r]>25)?1.3:0,cop:vote(S.m)>=7?1.1:0,capo:G.staff.eng>=3?.6:0};
  const a=wpick(keys(w).filter(q=>w[q]),q=>w[q]);
  if(a==='new'){const c=counterM(b,seg,S.m);if(!c)return false;rivalLog(b,seg,`Lancia ${c.n} contro ${S.m.name}`);say(`${N} lancia ${c.n} contro il tuo ${S.m.name}`,`In ${k} hai il ${p}% del mercato. Modello inventato dal gioco, circa ${cPrice(c)} €.`,'bad');return true}
  if(a==='pre'){for(const c of CPS[seg])if(c.b===b)stC(c).pk=clamp(stC(c).pk*.92,.7,1.6);mkt();rivalLog(b,seg,'Abbassa i prezzi dell\'8%');say(`${N} taglia i prezzi in ${k}`,`Vuole riprendersi i clienti: hai il ${p}% del mercato.`,'bad');return true}
  if(a==='spot'){G.cv.bw[b]=clamp(bwOf(b)+.08,.65,1.45);mkt();rivalLog(b,seg,'Grande campagna pubblicitaria');say(`${N} moltiplica la pubblicità`,`Ti vede crescere in ${k}: la sua gamma vende di più in ogni paese.`,'bad');return true}
  const K={ath:'atleta',sta:'tappa',neg:'negozi',cop:'copia',capo:'capo'}[a],T={ath:'Offre un contratto a un tuo atleta',sta:'Punta a una tua sponsorizzazione',neg:'Corteggia i tuoi negozi',cop:`Copia ${S.m.name}`,capo:'Cerca un tuo progettista'}[a];
  if(!evNew(K,{b,s:seg,m:S.m.id}))return false;rivalLog(b,seg,T);return true;
}
/* Fine mese: effetti scaduti, decisioni in ritardo, mosse dei rivali, un imprevisto */
function happen(){
  G.ev=G.ev||[];G.el=G.el||{};G.rh=G.rh||{};G.rl=G.rl||[];if(G.ef===undefined)G.ef=1;
  G.eff=(G.eff||[]).filter(e=>e.end>G.t);if(G.over||FCT){G.ev=[];return}
  for(const e of G.ev.slice()){if(!evOk(e))G.ev=G.ev.filter(x=>x!==e);else if(e.end<=G.t)evDo(e.id,EVT[e.k].def,1)}
  const mi=mIdx(),L=live();if(mi===8)for(const b in G.rh){G.rh[b]=Math.round(G.rh[b]*70)/100;if(G.rh[b]<.2)delete G.rh[b]}
  let did=false;
  if([0,2,5,8,10].includes(mi)&&L.length&&G.t>8){const S=myShares(),l=keys(S).filter(s=>S[s].q>.03).sort((a,b)=>S[b].q-S[a].q);for(const s of l.slice(0,3))if(!did&&Math.random()<clamp((S[s].q-.02)*4,0,.75))did=react(s,S[s])}
  if(!did&&G.t>=5&&G.t-(G.el._===undefined?-9:G.el._)>=2&&Math.random()<EVP[G.ef]){
    const l=keys(EVT).filter(k=>G.t-(G.el[k]===undefined?-99:G.el[k])>=(G.ef>1?12:20)).map(k=>[k,EVT[k].w()]).filter(x=>x[1]>0);if(l.length)evNew(wpick(l,x=>x[1])[0])}
  else if(Math.random()<NEP[G.ef]){for(let i=0;i<4;i++)if(pick(NOEV)()!==0)break}
}
/* Le parti nuove di un salvataggio devono essere ben formate */
const okEv=g=>{const N=Number.isFinite,O=o=>o&&typeof o==='object'&&!Array.isArray(o),flat=e=>Object.values(e).every(v=>typeof v==='string'||N(v));
  return (!g.eff||(Array.isArray(g.eff)&&g.eff.every(e=>O(e)&&flat(e)&&typeof e.k==='string'&&N(e.end)&&(e.x===undefined||N(e.x))&&(e.r===undefined||!!REG[e.r])&&(e.s===undefined||!!SEG[e.s]))))
  &&(!g.ev||(Array.isArray(g.ev)&&g.ev.length<=6&&g.ev.every(e=>O(e)&&flat(e)&&Object.hasOwn(EVT,e.k)&&N(e.id)&&N(e.end)&&(e.b===undefined||Object.hasOwn(BRAND,e.b))&&(e.r===undefined||Object.hasOwn(REG,e.r))&&(e.k!=='guasto'||Object.hasOwn(MACH,e.m))&&['c','x','n','p','a','v'].every(q=>e[q]===undefined||N(e[q])||(e.k==='copia'&&typeof e[q]==='string')))))
  &&(!g.el||(O(g.el)&&Object.values(g.el).every(N)))&&(!g.rh||(O(g.rh)&&keys(g.rh).every(b=>Object.hasOwn(BRAND,b)&&N(g.rh[b]))))
  &&(!g.rl||(Array.isArray(g.rl)&&g.rl.every(x=>O(x)&&Object.hasOwn(BRAND,x.b)&&Object.hasOwn(SEG,x.s)&&N(x.t)&&typeof x.x==='string')))&&(g.wr===undefined||(N(g.wr)&&g.wr>=.5&&g.wr<=2))&&(g.ef===undefined||[0,1,2].includes(g.ef))&&(!g.sol||g.sol===1)};
/* Effetti in corso, in una riga: [testo, mesi rimasti, buono o cattivo] */
const effTx=()=>((G&&G.eff)||[]).filter(e=>e.end>G.t).map(e=>{const p=x=>Math.round(Math.abs(x-1)*100)+'%',W=e.r?' '+inR(e.r):e.bl?' in Europa':'',S=e.s?`, ${SEG[e.s].n.toLowerCase()}`:'',T={
 stop:()=>[(e.f<0?'Tutte le fabbriche ferme':siteOf(plantBy(e.f)).n+': fabbrica ferma'),0],duty:()=>[`Dazio in più del ${Math.round(e.x*100)}%${W}`,0],dem:()=>[`Vendite ${e.x>1?'+':'−'}${p(e.x)}${W}${S}`,e.x>1],promo:()=>[`Sconto del ${p(e.x)} su tutto`,1],
 roy:()=>[`Licenza: ${itE(e.x)} al mese`,1],qual:()=>[`Qualità ${e.x>0?'+':'−'}${Math.abs(e.x)}${e.f===undefined?'':' a '+siteOf(plantBy(e.f)).n}`,e.x>0],ener:()=>[`Corrente più cara del ${p(e.x)}`,0],fuel:()=>[`Trasporti più cari del ${p(e.x)}`,0]}[e.k];return T?[T()[0],e.end-G.t,T()[1]]:null}).filter(Boolean);

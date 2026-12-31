/* Interfaccia: ogni vista è una funzione che restituisce HTML; i click passano da ACT */
{
const $=s=>document.querySelector(s), KEY='builtski-1', nf=(x,d=0)=>(+x||0).toLocaleString('it-IT',{useGrouping:'always',maximumFractionDigits:d,minimumFractionDigits:d}), eu=x=>nf(Math.round(x))+'\u00a0€', keu=x=>Math.abs(x)>=1e6?nf(x/1e6,2)+'\u00a0M€':eu(x), pc=(x,d=0)=>nf(x*100,d)+'%', v1=x=>nf(x,1);
let U={dg:'l',tab:'sede',mid:0,step:'idea',kd:'ski',seg:'pi',cmp:-1,gx:'look',tool:'p',tc:'#111111',tw:14,ts:'stella',mir:0,view:0,mz:'ap',tk:'shop',tm:0,tr:'',tz:'',tn:15,sk:'r',sr:'',sq:'',pg:1,sl:0,sy:1,ft:'sin',zp:0,cme:0,sr2:'',sz2:'',la:2e5,lt:'mutuo',ak:''};
let NEW={name:'Nevaio',color:'#d8232a',logo:'m',f:'bc',hq:'it',diff:'atelier',focus:'ski',sc:''};
const lum=h=>{const c=[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255).map(v=>v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4));return .2126*c[0]+.7152*c[1]+.0722*c[2]};
const mixW=(h,k)=>'#'+[1,3,5].map(i=>Math.round(parseInt(h.slice(i,i+2),16)*(1-k)+255*k).toString(16).padStart(2,'0')).join('');
function paint(c){const r=document.documentElement.style;r.setProperty('--b',c);r.setProperty('--b2',mixW(c,.45));r.setProperty('--bt',lum(c)>.36?'#14181b':'#fff')}
const save=()=>{try{G?localStorage.setItem(KEY,JSON.stringify(G)):localStorage.removeItem(KEY)}catch(e){}};
const bt=(a,t,v='',c='',dis='')=>`<button class="bt ${c}" data-a="${a}" data-v="${esc(v)}" ${dis?'disabled title="'+esc(dis)+'"':''}>${t}</button>`;
const why=(d)=>d?`<small class="mut">${esc(d)}</small>`:'';
const chip=(a,v,t,on)=>`<button class="chip" data-a="${a}" data-v="${esc(v)}" aria-pressed="${!!on}">${t}</button>`;
const chips=(a,o,cur)=>`<div class="chips">${o.map(([v,n])=>chip(a,v,n,String(cur)===String(v))).join('')}</div>`;
const bar=(n,v,t,mx,main,w=110)=>`<div class="bar" style="grid-template-columns:minmax(0,1fr) ${w}px"><span>${n}</span><b>${t}</b><div class="tr"><i style="width:${clamp(v/mx*100,0,100)}%;${main?'':'background:var(--mut)'}"></i></div></div>`;
const bars=(a,seg,ref)=>ATTRS[SEG[seg].k].map(([q,n])=>`<div class="bar"><span>${n}${SEG[seg].w[q]>=20?' <small class="mut">decisivo</small>':''}</span><b>${Math.round(a[q])}</b><div class="tr"><i style="width:${a[q]}%"></i><u style="left:${(ref||SEGA[seg])[q]}%"></u></div></div>`).join('');
const v10=(x,seg)=>clamp(7+(x/SAVG[seg]-1)*14,3,9.8);
const ST={bozza:'Bozza',prototipo:'Prototipo in costruzione',pronto:'Prototipo pronto',vendita:'In vendita',ritirato:'Fuori catalogo'};
const segList=k=>keys(SEG).filter(s=>SEG[s].k===k), kindChips=(a,cur)=>chips(a,keys(KIND).map(k=>[k,KIND[k].n]),cur);
function snack(t){const d=document.createElement('div');d.textContent=t;$('#snack').append(d);while($('#snack').children.length>4)$('#snack').firstChild.remove();setTimeout(()=>d.remove(),5500)}
function ask(t,d,y,f){const g=$('#dlg');g.innerHTML=`<div class="stackv"><h3>${esc(t)}</h3><p>${esc(d)}</p><div class="row"><button class="bt p" id="ay">${esc(y)}</button><button class="bt" id="an">Annulla</button></div></div>`;$('#ay').onclick=()=>{g.close();f()};$('#an').onclick=()=>g.close();g.showModal()}
const tbl=(h,rows,c='stack')=>`<div class="scroll"><table class="${c}"><thead><tr>${h.map(x=>x[0]==='#'?`<th class="n">${x.slice(1)}</th>`:`<th>${x}</th>`).join('')}</tr></thead><tbody>${rows.join('')}</tbody></table></div>`;
const opt=(v,t,c)=>`<option value="${esc(v)}" ${String(v)===String(c)?'selected':''}>${esc(t)}</option>`;
const poor=c=>G.cash<c?'Cassa insufficiente':'';
const CONT={Alpi:['it','at','fr','ch','de','si'],Europa:keys(REG).filter(r=>REG[r].bloc==='eu'||['gb','rs','ba','me','mk','ua'].includes(r)),Americhe:['us','ca','cl','ar'],'Asia e Medio Oriente':['jp','kr','cn','ge','am','az','kz','kg','uz','ir','lb','in','tr'],'Oceania e Africa':['au','nz','ma']};

/* Avvio */
const heroM=(seg,name,o)=>({...PRE[seg],seg,name,shape:'round',lens:{[{pi:174,bpi:26.5,ppi:120}[seg]]:0},fl:{120:1},gfx:{...GF0,...GFK[SEG[seg].k],c1:'#ffffff',c2:NEW.color,c3:'#14181b',txt:'#14181b',pat:'vette',f:NEW.f,...o}});
/* Scelta di simbolo e carattere: la stessa per azienda e prodotti. a è l'azione, k la proprietà */
const logoUI=(cur,a,k,n,f,first='',last='')=>`${first}${LOGOG.map(([t,d],i)=>`<div class="stackv" style="gap:6px"><small class="mut">${t}</small><div class="row" style="gap:8px">${keys(d).map(q=>`<button class="opt lg" data-a="${a}" ${k?`data-k="${k}"`:''} data-v="${q}" aria-label="${d[q]}" title="${d[q]}" aria-pressed="${cur===q}"><svg viewBox="-52 -52 104 104">${logo(q,'currentColor',n,f)}</svg></button>`).join('')}${i===LOGOG.length-1?last:''}</div></div>`).join('')}`;
const fontUI=(cur,a,k,n)=>FONTG.map(([t,l])=>`<div class="stackv" style="gap:6px"><small class="mut">${t}</small><div class="chips">${l.map(f=>`<button class="chip fnt" data-a="${a}" ${k?`data-k="${k}"`:''} data-v="${f}" aria-pressed="${cur===f}"><span style="${esc(fontCss(f))};font-size:${clamp(190/((n||'BuiltSki').slice(0,12).length*FONTS[f][2]),11,21).toFixed(1)}px">${esc((n||'BuiltSki').slice(0,12).toUpperCase())}</span><small>${FONTS[f][0]}</small></button>`).join('')}</div></div>`).join('');
const hero=()=>{const o={co:NEW.name||'BuiltSki',logo:NEW.logo};return `<svg class="hero" viewBox="-10 0 1980 640" aria-hidden="true"><g transform="translate(0 110)">${skiG(heroM('pi','Prima neve'),o)}</g><g transform="translate(20 330)">${skiG(heroM('pi','Prima neve',{c1:NEW.color,c2:'#ffffff',txt:'#ffffff',pat:'chev'}),o)}</g><g transform="translate(30 520)">${poleG(heroM('ppi','Ritmo',{c1:NEW.color,c2:'#ffffff',txt:'#ffffff',pat:'bande'}),o)}</g><g transform="translate(1500 330)">${bootG(heroM('bpi','Presa',{pat:'diag',c1:'#ffffff'}),o)}</g></svg>`};
const hqSel=(id,cur)=>{const seen=[];return `<select id="${id}">${keys(CONT).map(c=>`<optgroup label="${c}">${CONT[c].filter(k=>!seen.includes(k)).sort((a,b)=>c==='Alpi'?0:REG[a].n.localeCompare(REG[b].n,'it')).map(k=>{seen.push(k);return opt(k,REG[k].n,cur)}).join('')}</optgroup>`).join('')}</select>`};
const sgn=x=>(x<0?'−':'+')+Math.abs(x), plSel=(id,hq,cur)=>`<select id="${id}">${[{id:'',...HQ[hq]},...(SEDI[hq]||[])].map(z=>opt(z.id,`${z.n}, salari ×${nf(z.wage,2)}, qualità ${sgn(z.q)}`,cur||'')).join('')}</select>`;
function vStart(){
  const h=siteOf(NEW),R=REG[NEW.hq],H0=HQ[NEW.hq];
  return `<div class="start"><div class="w"><h1 style="font-size:clamp(34px,5vw,52px)">BuiltSki</h1><p style="margin-top:10px">Progetta sci, scarponi e bastoncini e sfida i marchi veri in ${keys(REG).length} paesi.</p>
  <div id="hero">${hero()}</div>
  <div class="form"><div class="g2 eq"><div class="stackv"><div><label for="n-name">Nome dell'azienda</label><input type="text" id="n-name" maxlength="18" value="${esc(NEW.name)}"></div>
  <div class="row"><label for="n-col">Colore del marchio</label><input type="color" id="n-col" value="${NEW.color}">${['#d8232a','#0a4fd0','#00805a','#ffcf0a','#14181b','#e2559b'].map(c=>`<button class="sw" style="background:${c}" data-a="ncol" data-v="${c}" aria-label="Colore ${c}" aria-pressed="${c===NEW.color}"></button>`).join('')}</div></div>
  <div class="stackv"><div><label for="n-hq">Paese della fabbrica</label>${hqSel('n-hq',NEW.hq)}</div>
  <div><label for="n-pl">Zona</label>${plSel('n-pl',NEW.hq,NEW.pl)}</div></div></div>
  <div class="g2 eq"><div class="stackv" style="align-content:start"><b>Logo</b>${logoUI(NEW.logo,'nlogo','',NEW.name,NEW.f)}</div>
  <div class="stackv" style="align-content:start"><b>Carattere del nome</b>${fontUI(NEW.f,'nfont','',NEW.name)}</div></div>
  <div class="pan"><div class="row" style="gap:8px"><svg class="fl" viewBox="0 0 ${FLAG[NEW.hq][1]} 60" style="height:18px" aria-hidden="true">${FLAG[NEW.hq][2]()}</svg><b>${h.n}, ${R.n}</b></div><p>${h.d}</p><small class="mut">Salari ×${nf(h.wage,2)}, qualità ${h.q<0?'−':'+'}${Math.abs(h.q)}${keys(h.b).map(k=>`, ${KIND[k].n.toLowerCase()} +${h.b[k]}`).join('')}. Imposte sugli utili ${pc(R.tax)}, IVA ${pc(R.vat,R.vat*100%1?1:0)}. Mercato interno: ${pc(R.s,1)} del totale.${H0.v&&NEW.diff!=='marchio'?` Hai già qualche negozio anche in un altro paese: ${REG[H0.v].n}.`:''}</small></div>
  <div class="stackv"><b>Primo prodotto</b><div class="opts">${[['ski','Sci','Il prodotto simbolo: margini buoni, macchinari per anime e presse.'],['boot','Scarponi','Pochi concorrenti forti, stampi costosi per ogni numero.'],['pole','Bastoncini','Fabbrica economica, ma si guadagna solo con i grandi volumi.']].map(([k,n,d])=>`<button class="opt" data-a="nfocus" data-v="${k}" aria-pressed="${k===NEW.focus}"><b>${n}</b><small>${d}</small></button>`).join('')}</div><small class="mut">Decide i macchinari iniziali. Gli altri si aggiungono dopo.</small></div>
  <div class="stackv"><b>Come giochi</b><div class="opts"><button class="opt" data-a="nsc" data-v="" aria-pressed="${!NEW.sc}"><b>Partita libera</b><small>Nessuna scadenza: decidi tu dove arrivare.</small></button>${keys(SCN).map(k=>`<button class="opt" data-a="nsc" data-v="${k}" aria-pressed="${NEW.sc===k}"><b>${SCN[k].n}</b><small>${SCN[k].d}</small><i>Entro ${dateS(SCN[k].end-1).toLowerCase()}, parti da ${DIFF[SCN[k].diff].n.toLowerCase()}</i></button>`).join('')}</div></div>
  ${NEW.sc?'':`<div class="stackv"><b>Da dove parti</b><div class="opts">${keys(DIFF).map(k=>`<button class="opt" data-a="ndiff" data-v="${k}" aria-pressed="${k===NEW.diff}"><b>${DIFF[k].n}</b><small>${DIFF[k].d}</small></button>`).join('')}</div></div>`}
  <div class="row">${bt('begin','Apri la fabbrica','','p')}${bt('import','Carica un salvataggio')}</div></div></div></div>`;
}

/* Testata */
const TABS={sede:'Sede',atelier:'Atelier',coll:'Collezione',prove:'Prove',fab:'Fabbrica',merc:'Mercati',spon:'Sponsor',gare:'Gare',ric:'Ricerca',conc:'Concorrenti',acq:'Acquisizioni',fin:'Finanza'};
const head=()=>`<header><div class="w"><div class="top"><div class="co big"><svg viewBox="-52 -44 104 88">${logo(G.co.logo,'currentColor',G.co.name,G.co.f)}</svg><span style="${esc(fontCss(G.co.f))}">${esc(G.co.name)}</span></div>
 <div class="kp"><b>${dateS()}</b><small>${FASI[mIdx()]}</small></div><div class="kp"><b>${keu(G.cash)}</b><small>in cassa</small></div>${bt('next','Avanti un mese','1','y',G.over?'Partita finita':'')}${bt('next','3 mesi','3','',G.over?'Partita finita':'').replace('class="bt "','class="bt" style="border-color:currentColor"')}</div>
 <nav aria-label="Reparti">${keys(TABS).map(k=>`<button data-a="tab" data-v="${k}" ${U.tab===k?'aria-current="page"':''}>${TABS[k]}</button>`).join('')}</nav></div></header>`;

/* Prima stagione guidata: ogni passo si chiude da solo quando l'azione è fatta */
const TUT=[
 ['Disegna il primo prodotto','Scegli misure, materiali e grafica, poi ordina il prototipo entro febbraio: a marzo arrivano i preordini.','atelier','Apri l\'atelier',()=>G.models.some(m=>m.st!=='bozza')],
 ['Aspetta il prototipo','Servono uno o due mesi. Intanto guarda i Concorrenti.','','',()=>G.models.some(m=>m.st==='pronto'||m.st==='vendita')],
 ['Fallo provare','Dallo a un negozio o alle riviste: senza voti i negozi ordinano meno.','prove','Vai alle prove',()=>G.te.length||G.tr.length||G.models.some(m=>m.sold)],
 ['Leggi i voti','Arrivano il mese dopo. Se sono bassi, crea una nuova versione.','','',()=>G.tr.length||G.models.some(m=>m.sold)],
 ['Lancialo sul mercato','Paga gli stampi in Collezione.','coll','Vai alla collezione',()=>live().length],
 ['Imposta la produzione','Produci da aprile a ottobre: si vende da autunno.','fab:pro','Vai in fabbrica',()=>live().some(m=>m.plan||m.out||m.made)],
 ['Fatti conoscere','Basta un piccolo budget, qualche mese prima dell\'inverno.','merc:pub','Vai ai mercati',()=>Object.values(G.mk).some(x=>x)],
 ['Vendi le prime 50 paia','Avanza e controlla magazzino e cassa. Il primo anno è quasi sempre in perdita.','','',()=>sum(G.models,m=>m.sold)>=50]];
function tutBand(){
  if(!G.tut||G.over)return '';const i=TUT.findIndex(t=>!t[4]());if(i<0){G.tut=0;snack('Prima stagione completata: ora decidi tu');return ''}
  const [t,d,k,b]=TUT[i];return `<div class="w" style="padding-top:10px;padding-bottom:0"><aside class="pan row" style="justify-content:space-between;gap:8px 18px" aria-label="Prima stagione guidata"><div style="flex:1 1 320px"><small class="mut">Prima stagione, passo ${i+1} di ${TUT.length}</small><h3>${t}</h3><p>${d}</p></div><div class="row">${k?U.tab===k?'':bt('tab',b,k,'p'):bt('next','Avanti un mese','1','p')}${bt('tutoff','Chiudi la guida')}</div></aside></div>`;
}

/* Sede */
function advice(){
  const a=[],mi=mIdx(),l=live(),c=capacity(),ord=sum(G.orders,o=>o.q-o.s),st=sum(l,m=>m.stock);
  /* Fino a settembre si spende per produrre e si incassa poco: avvisa prima che la cassa finisca */
  for(const d of dealsL()){if(d.ok)a.push([`Accordo pronto per ${dName(d)}: firma entro ${dateS(d.ok.t-1).toLowerCase()}`,'acq']);else if(d.riv)a.push([`${RIV[d.riv.n]} vuole ${dName(d)}: rispondi`,'acq']);else if(d.by&&d.by.length)a.push([`Hai offerte per ${dName(d)}`,'acq'])}
  if(G.mv)a.push([`Trasloco in corso: fabbrica ferma ancora per ${G.mv.left} ${G.mv.left>1?'mesi':'mese'}`,'fab:pro']);
  if(G.cash<0)a.push(['Conto in rosso: valuta un finanziamento','fin:ba']);
  else if(mi>=2&&mi<9&&l.some(m=>m.plan||m.out)){const F=fixed(),mn=9-mi,out=mn*(F.tot+sum(l,m=>(m.plan||0)*unitCost(m).tot+(m.out||0)*outCost(m)));if(out>G.cash+sum(G.recv.filter(r=>r.t<=G.t+mn),r=>r.a)+fido())a.push(['Con questo piano la cassa finisce prima dell\'autunno: riduci o chiedi il prestito stagionale','fin:ba'])}
  const pr=G.models.find(m=>m.st==='pronto');if(pr)a.push(pr.vn||G.te.some(t=>t.m===pr.id)?['Un prototipo è pronto: lancialo sul mercato','coll']:['Un prototipo è pronto: fallo provare e raccogli i voti','prove']);
  if(!G.models.some(m=>['prototipo','pronto','vendita'].includes(m.st)))a.push(['Finisci il primo progetto e ordina il prototipo','atelier']);
  if(!G.mv&&l.length&&mi>=2&&mi<9&&!l.some(m=>m.plan||m.out))a.push(['La fabbrica è ferma: imposta la produzione per l\'autunno','fab:pro']);
  if(ord>st&&mi<11&&mi>2)a.push([`Mancano ${nf(ord-st)} paia per coprire i preordini`,'fab:pro']);
  for(const k in KIND)if(c.k[k].need>c.k[k].min){a.push([`${KIND[k].n}: il piano supera i macchinari`,'fab:mac']);break}
  if(c.opNeed>c.op)a.push(['Servono più operai per il piano di produzione','fab:sq']);
  if(l.length&&!Object.values(G.mk).some(x=>x))a.push(['Nessuno ti conosce: finanzia la pubblicità','merc:pub']);
  if(l.some(m=>!m.vn&&!G.te.some(t=>t.m===m.id)))a.push(['Hai prodotti mai provati: i negozi comprano di meno senza voti','prove']);
  const old=l.find(m=>m.vn&&m.vy&&m.vy<yr()-1);if(old)a.push([`I voti di ${old.name} sono del ${+old.vy}: fallo riprovare`,'prove']);
  const rn=l.find(m=>canRenew(m)&&m.nov<.88);if(rn)a.push([`${rn.name} sta invecchiando: prepara la collezione nuova`,'coll']);
  if(l.length&&!G.ct&&c.op>c.opNeed*1.5)a.push(['Hai operai liberi: accetta lavoro conto terzi','fab:pro']);
  if(l.length&&l.every(m=>SEG[m.seg].race)&&keys(G.open).length<2&&G.t>12)a.push(['Gli articoli da gara vendono poco in un paese solo: apri altri mercati','merc:pae']);
  const zl=l.map(m=>{const L=keys(m.zl||{}).sort((x,y)=>m.zl[y]-m.zl[x])[0];return L&&m.stock>30&&m.zl[L]>Math.max(15,m.stock*.05)?[m,L]:0}).find(Boolean);if(zl)a.push([`${zl[0].name}: manca la misura ${addName(zl[0],'len',zl[1])}, cambia le quantità`,'fab:pro']);
  {const e=G.ath.find(a=>a.exp),n=G.ath.find(a=>!hurt(a)&&!canRace(a).length);if(e)a.push([`${e.n} ha il contratto scaduto: rinnova entro settembre`,'gare']);if(n)a.push([`${n.n} non ha uno sci omologato per ${FIS[n.ev].n.toLowerCase()}`,'gare'])}
  if(G.offers.length)a.push([G.offers.length>1?`${G.offers.length} richieste di fornitura aperte`:'Una richiesta di fornitura aperta','merc']);
  if(!G.res&&keys(G.tech).length<keys(TECH).length)a.push(['Il laboratorio è libero: avvia una ricerca','ric']);
  if(l.length&&!G.sp.length)a.push(['Scegli una stazione o una scuola da sponsorizzare','spon']);
  return a.slice(0,6);
}
const cols2=(h,f,w=110)=>{const mx=Math.max(1,...h.map(x=>Math.abs(f(x))));return `<div style="display:flex;align-items:flex-end;gap:3px;height:${w}px" role="img" aria-label="Andamento mensile, massimo ${keu(mx)}">${h.map(x=>`<div title="${dateS(x.t)}: ${eu(f(x))}" style="flex:1;height:${Math.max(3,Math.abs(f(x))/mx*100)}%;background:${f(x)<0?'var(--bad)':'var(--b)'};border-radius:2px 2px 0 0"></div>`).join('')}</div><small class="mut">Da ${dateS(h[0].t)} a ${dateS(h[h.length-1].t)}, massimo ${keu(mx)}</small>`};
const SCF={e:eu,n:x=>nf(x),p:x=>Math.round(x)+'%',v:x=>x?v1(x):'nessun voto',u:x=>x>=1?eu(x):'non ancora',c:x=>x?'fatto':'non ancora'};
function scBox(){
  const S=scT();if(!S)return '';const d=G.sc.done,left=G.sc.end-G.t;
  return `<section class="pan stackv"><div class="row" style="justify-content:space-between"><div><small class="mut">Scenario</small><h2>${S.n}</h2></div><b class="${d===1?'good':d===2?'bad':''}">${d===1?'Vinto, '+dateS(G.sc.at-1).toLowerCase():d===2?'Perso':`${left>1?`Mancano ${left} mesi`:'Ultimo mese'}, scadenza ${dateS(G.sc.end-1).toLowerCase()}`}</b></div>
  ${d===1?'<p>Obiettivo raggiunto. La partita continua finché vuoi.</p>':d===2?'<p>Tempo finito. Continua senza obiettivo o ricomincia.</p>':scList().map(q=>bar(`${q[0]}${scOk(q)?' <span class="good">raggiunto</span>':''}`,q[4]<0?(q[1]<=q[2]?1:Math.max(0,q[2]/q[1])):q[2]?clamp(q[1]/q[2],0,1):q[1]>=0?1:0,SCF[q[3]](q[1]),1,1,130)).join('')}</section>`;
}
function vSede(){
  const show=[...live(),...G.models.filter(m=>m.st!=='vendita'&&m.st!=='ritirato')],h=G.hist.slice(-24);
  return `<main class="w stackv" style="gap:16px"><div class="hq">${scene(show)}<div class="kpis"><div><span class="big">${keu(value())}</span>Valore dell'azienda</div><div><span class="big">${nf(G.year.units)}</span>Paia vendute nell'esercizio</div><div><span class="big">${Math.round(G.rep)}/100</span>Reputazione</div><div><span class="big">${keys(G.open).length}</span>${keys(G.open).length>1?'Paesi serviti':'Paese servito'}</div><div><span class="big">${rating().n}</span>Rating della banca</div></div></div>${scBox()}
  ${G.over?`<div class="pan stackv"><h2>La fabbrica ha chiuso</h2><p>Debiti oltre il fido per troppo tempo.</p><div>${bt('reset','Nuova partita','','p')}</div></div>`:''}
  <div class="g2"><section class="stackv"><h2>Notizie</h2><ul class="news">${G.news.slice(0,6).map(n=>`<li><b class="${n.k==='info'?'':n.k}">${esc(n.h)}</b><span>${esc(n.d)}</span> <small class="mut">${dateS(n.t)}</small></li>`).join('')}</ul></section>
  <section class="stackv"><h2>Da fare</h2>${advice().map(([t,k])=>`<button class="opt" data-a="tab" data-v="${k}"><b>${esc(t)}</b><small>Vai a ${TABS[k.split(":")[0]]}</small></button>`).join('')||'<p>Tutto sotto controllo. Vai avanti di un mese.</p>'}
  ${h.length>1?`<h3>Cassa, ultimi ${h.length} mesi</h3>${cols2(h,x=>x.cash)}`:''}
  <details><summary>Traguardi: ${keys(G.goals).filter(k=>GOALS[k]).length} su ${keys(GOALS).length}</summary><div class="chips" style="padding-top:6px">${keys(GOALS).map(k=>`<span class="chip" style="cursor:default;min-height:0" aria-pressed="${!!G.goals[k]}">${GOALS[k][0]}</span>`).join('')}</div></details>
  <div class="row">${bt('export','Salva o copia la partita')}${bt('reset','Nuova partita')}</div></section></div>
  <section class="stackv"><h2>Il tuo marchio</h2><div class="row" style="gap:10px"><svg viewBox="-52 -52 104 104" width="72" height="72" aria-hidden="true" style="flex:none;color:var(--b)">${logo(G.co.logo,'currentColor',G.co.name,G.co.f)}</svg><span style="font-size:26px;line-height:1.2;overflow-wrap:anywhere;${esc(fontCss(G.co.f))}">${esc(G.co.name)}</span></div><div>${bt('brand',U.br?'Chiudi':'Cambia simbolo e carattere')}</div>
  ${U.br?`<p class="sm mut">Il simbolo cambia su tutti i prodotti, il carattere su quelli nuovi e sulle bozze.</p><h3>Simbolo</h3>${logoUI(G.co.logo,'colog','',G.co.name,G.co.f)}<h3>Carattere</h3>${fontUI(G.co.f||'bc','cofont','',G.co.name)}`:''}</section></main>`;
}

/* Atelier */
const STEPS={ski:[['idea','Idea'],['geo','Geometria'],['len','Lunghezze e raggi'],['cos','Costruzione'],['sol','Soletta e lamine'],['att','Piastra e attacco'],['gfx','Grafica'],['cost','Costi e prototipo']],
 boot:[['idea','Idea'],['geo','Calzata'],['flex','Flex'],['len','Numeri'],['cos','Scafo e suola'],['chi','Chiusura'],['lin','Scarpetta'],['gfx','Grafica'],['cost','Costi e prototipo']],
 pole:[['idea','Idea'],['geo','Asta'],['len','Lunghezze'],['imp','Impugnatura'],['rot','Rotella e punta'],['gfx','Grafica'],['cost','Costi e prototipo']]};
const cur=()=>{const m=model(U.mid)||G.models.find(m=>m.st==='bozza')||G.models[0];if(m){U.mid=m.id;if(!STEPS[kind(m)].some(s=>s[0]===U.step))U.step='idea'}return m};
const locked=m=>m.st!=='bozza', canDraw=m=>!locked(m)||m.regfx;
function vAtelier(){
  const m=cur();
  if(!m||U.view==='new')return `<main class="w stackv"><h1>Che cosa vuoi costruire?</h1>${kindChips('kd',U.kd)}<div class="opts">${segList(U.kd).map(k=>`<button class="opt" data-a="new" data-v="${k}"><b>${SEG[k].n}</b><small>${SEG[k].d}</small><i>Prezzo medio ${eu(segAvgPrice(k))}, ${nf(SEG[k].mix*100)}% del mercato</i></button>`).join('')}</div></main>`;
  const l=STEPS[kind(m)],n=l.findIndex(s=>s[0]===U.step),idea=U.step==='idea',figs=`<div class="figs ${U.step}" id="figs">${figsV(m)}</div>`;
  return `<main class="w stackv"><div class="row" style="justify-content:space-between"><h1 id="mname">${esc(m.name)}</h1><div class="row"><select id="pick" aria-label="Scegli un prodotto" style="flex:1 1 150px;width:auto;max-width:230px">${G.models.map(x=>opt(x.id,`${x.name} (${KIND[kind(x)].n.toLowerCase()}, ${ST[x.st].toLowerCase()})`,m.id)).join('')}</select>${bt('newform','Nuovo prodotto')}</div></div><p id="descr">${descr(m)}</p>
  <div class="steps">${l.map(([k,t])=>chip('step',k,t,U.step===k)).join('')}</div>${locked(m)?`<div class="pan row"><span>${ST[m.st]}: progetto bloccato${m.regfx?', grafica modificabile fino a fine mese':''}.</span>${bt('clone','Crea una nuova versione',m.id)}</div>`:''}
  <div class="at ${kind(m)} ${dragOn(m)?'wide':''}"><div class="side ${dragOn(m)?'mv':''}" id="side">${sideV(m)}</div><section class="stackv" id="ctl">${idea?'':figs}${stepView(m)}${idea?figs:''}<div class="row stepnav">${n?bt('step','Indietro: '+l[n-1][1],l[n-1][0]):''}${l[n+1]?bt('step','Avanti: '+l[n+1][1],l[n+1][0],'p'):''}</div></section><aside><div class="stats pan stackv" id="stats">${stats(m)}</div></aside></div></main>`;
}
/* Il prodotto sempre in vista, in verticale di fianco ai comandi. In Scritte e logo e in Disegno si tocca direttamente */
const dragOn=m=>U.step==='gfx'&&['scr','flg','draw'].includes(U.gx)&&canDraw(m);
function sides(m){
  const k=kind(m),inv=m.gfx.mir==='inv';
  if(k==='boot')return [{vb:'20 -330 460 650',g:`<g class="rot">${bootG(m)}</g>`},...(inv?[{vb:'20 -330 460 650',g:`<g class="rot">${bootG(m,{inv})}</g>`}]:[])];
  const S=space(m),L=Math.max(boxL(m),S.L+30),h=S.H*2+14,t=poleTop(m),vb=k==='ski'?`${-h/2} -10 ${h} ${L+20}`:`-165 -60 ${165+t} ${L+80}`,f=k==='ski'?skiG:poleG;
  return [{vb,g:`<g class="rot" transform="rotate(90)">${f(m)}</g>`},{vb,g:`<g class="rot" transform="rotate(90)">${f(m,{inv})}</g>`}];
}
const sideV=m=>sides(m).map((c,i)=>`<svg class="${dragOn(m)?'draw':''}" data-half="s${i}" viewBox="${c.vb}" role="img" aria-label="${esc(m.name)}${i?', il secondo del paio':''}">${c.g}</svg>`).join('');
/* In ogni passo solo il disegno tecnico che serve lì; nell'idea ci sono tutti */
const FIG={ski:{idea:[0,1,2],geo:['s',0],cos:[1],sol:[2],att:[0]},boot:{idea:[0,1],geo:[0],flex:[1]},pole:{idea:[0,1],geo:[0],rot:[1]}};
const figsV=m=>{const k=kind(m),l=FIG[k][U.step];if(!l)return '';const V=VIEWS[k](m);return l.map(i=>i==='s'?['Sagoma',shapeSvg(m)]:V[i]).map(([t,s])=>`<figure><figcaption>${t}</figcaption>${s}</figure>`).join('')};
function descr(m){
  const k=kind(m),p=perf(m,{own:1});
  if(k==='ski'){const d=p.d;return `<b>${d.L} cm</b>, ${v1(d.tip)} / ${v1(d.waist)} / ${v1(d.tail)} mm, raggio <b>${v1(d.R)} m</b>, circa ${nf(Math.round(p.g/10)*10)} g per sci senza attacco. Nel disegno le larghezze sono ingrandite.`}
  if(k==='boot')return `<b>Flex ${flexOf(m).join(', ')}</b>, pianta <b>${vols(m).map(v=>v+' '+m.vol[v]+' mm').join(', ')}</b>, inclinazione ${m.lean}°, suola da ${bsl(refLen(m))} mm nel numero ${v1(refLen(m))}, circa ${nf(Math.round(p.g/10)*10)} g l'uno.`;
  return `<b>${lensOf(m).join(', ')} cm</b>, asta da <b>${v1(m.dia)} mm</b>, circa ${nf(Math.round(p.g/5)*5)} g al paio. Diametro ingrandito nel disegno.`;
}
const voteBox=m=>{const v=vote(m),e=estVote(m);return v?`<span class="big" style="font-size:32px">${v1(v)}</span> <b>su 10</b><br><span class="mut">Voto dopo le prove, ${nf(Math.round(m.vn))} giudizi pesati</span>`:`<span class="big" style="font-size:28px">${v1(clamp(e-.6,1,10))}–${v1(clamp(e+.6,1,10))}</span> <b>su 10</b><br><span class="mut">Stima dei progettisti. Il voto vero arriva dalle prove.</span>`};
const laborC=m=>wage('op')/PROD*labor(m);
function stats(m){
  const p=perf(m,{own:1}),c=unitCost(m).tot+laborC(m),ws=wholesale(m.price);
  return `<div>${voteBox(m)}</div>${bars(p.a,m.seg)}<small class="mut">La tacca indica la media dei concorrenti in ${SEG[m.seg].n.toLowerCase()}.</small>
  <div class="sm">Costo ${eu(c)} al paio, ai negozi ${eu(ws)}<br><b class="${ws>c?'good':'bad'}">Margine ${eu(ws-c)} al paio</b></div>`;
}
const rng=(id,l,v,a,b,s,f,at='r')=>`<div><label for="r-${id}">${l}<span class="v" id="o-${id}">${f(v)}</span></label><input type="range" id="r-${id}" data-${at}="${id}" min="${a}" max="${b}" step="${s}" value="${v}"></div>`;
const mm=v=>v1(v).replace(',0','')+' mm',FM={tip:mm,waist:mm,tail:mm,last:mm,dia:mm,lean:v=>v+'°',side:v=>v1(v)+'°',basea:v=>nf(v,2)+'°',tx:v=>v1(v)+'%',mp:v=>v?`${Math.abs(v)} mm ${v>0?'avanti':'indietro'}`:'centrale',flex:v=>m0()&&kind(m0())==='boot'?v:v+' su 10',price:eu};
const m0=()=>G&&model(U.mid);
const optG=(k,m)=>`<div class="stackv" style="gap:6px"><h3>${PARTS[k].n}</h3><div class="opts">${[...keys(PARTS[k].o).filter(i=>P(k,i).own).reverse(),...stockIds(k)].filter(i=>!P(k,i).jr||m.seg==='jr').map(i=>{const o=P(k,i),f=k==='tail'?'tail_':k,no=o.t&&!G.tech[o.t],c=o.c*(k==='bind'?.62:SCALE[kind(m)]),ex=[o.din?'DIN '+o.din:'',o.h?o.h+' mm di altezza':'',o.g?(o.g>0&&k[0]!=='b'?'':o.g>0?'+':'−')+nf(Math.abs(o.g))+' g':'',o.c?'+'+nf(c,c<10?1:0)+' €':''].filter(Boolean).join(', ');return `<button class="opt" data-a="part" data-k="${f}" data-v="${i}" aria-pressed="${m[f]===i}" ${no?'disabled':''}><b>${o.n}</b><small>${o.d}</small><i>${no?'Serve la ricerca: '+TECH[o.t].n:(o.own?'Tuo':'')+(o.own&&ex?', ':'')+ex}</i></button>`}).join('')}${diyQ().filter(x=>x.k===k).map(x=>`<div class="opt" style="opacity:.7"><b>${x.n}</b><small>In sviluppo, ${diyWait(x)}</small></div>`).join('')}<button class="opt new" data-a="dnew" data-v="${k}"><b>+ Progetta il tuo</b><small>${DNEW[k]}</small></button></div></div>`;
const monT=n=>n+(n>1?' mesi':' mese'), diyWait=x=>monT(Math.max(1,Math.ceil(x.left/labSpeed())));
const seg3=(t,k,o,m)=>`<div class="stackv" style="gap:6px"><h3>${t}</h3><div class="chips">${o.map(([v,n])=>`<button class="chip" data-a="part" data-k="${k}" data-v="${v}" aria-pressed="${String(m[k])===String(v)}">${n}</button>`).join('')}</div></div>`;
function lenTable(m){
  const w=refWeights(m);return tbl(['Lunghezza','Punta / centro / coda','Raggio','Regola il raggio','Vendite previste',''],lensOf(m).map(L=>{const d=dims(m,L),r0=radius(L,m.tip,m.waist,m.tail,m.prof);return `<tr><td><b>${L} cm</b></td><td id="ld-${L}">${v1(d.tip)} / ${v1(d.waist)} / ${v1(d.tail)}</td><td id="lr-${L}"><b>${v1(d.R)} m</b></td><td><input type="range" data-len="${L}" aria-label="Raggio per ${L} cm" min="${Math.max(5,Math.floor(r0*.6))}" max="${Math.min(60,Math.ceil(r0*1.55))}" step="0.1" value="${d.R}">${d.fixed?`<button class="bt" data-a="rauto" data-v="${L}">Torna alla sciancratura base</button>`:''}</td><td>${pc(w[L])}</td><td><button class="bt" data-a="len" data-v="${L}" ${lensOf(m).length<2?'disabled':''}>Togli</button></td></tr>`}));
}
const stepView=m=>locked(m)&&!(U.step==='gfx'&&m.regfx)&&U.step!=='cost'?`<fieldset disabled style="border:0;padding:0;margin:0" class="stackv">${stepBody(m)}</fieldset>`:stepBody(m);
const LR={ski:[80,225,1],boot:[15.5,33.5,1],pole:[60,160,5]};
const allSizes=m=>{const [a,b]=LR[kind(m)];return [...new Set([...keys(SEG[m.seg].lens).map(Number),...lensOf(m),...lenMk(m.seg).rare.map(z=>z.L),...({sl:[157],gs:[170,183]}[m.seg]||[])])].filter(L=>L>=a&&L<=b).sort((a,b)=>a-b)};
function sizes(m){
  const S=SEG[m.seg],k=kind(m),all=allSizes(m),w=refWeights(m),cv=lenCover(m),u=k==='boot'?'':' cm';
  return `<h3>${k==='boot'?'Numeri':'Lunghezze'} in commercio</h3><p>Ogni misura costa ${eu(mouldEach(m))} di ${k==='pole'?'attrezzatura':'stampo'}. Copri il <b>${pc(Math.min(1,cv))}</b> della richiesta${cv>1.001?`, più <b>${v1((cv-1)*100)}%</b> da misure rare`:''}.</p><div class="chips">${all.map(L=>chip('len',L,(k==='boot'?v1(L):L)+u,L in m.lens)).join('')}</div>${k==='boot'?'':`<div class="row"><label for="l-new">Altra misura in cm</label><input type="number" id="l-new" min="${LR[k][0]}" max="${LR[k][1]}" style="width:110px">${bt('ladd','Aggiungi')}</div>`}
  ${k==='ski'?lenTable(m)+'<small class="mut">Raggio secondo la formula FIS. Se lo cambi, punta e coda si adattano.</small>':`<div class="stackv" style="gap:8px">${lensOf(m).map(L=>bar((k==='boot'?`${v1(L)}, suola ${bsl(L)} mm`:L+' cm'),w[L],pc(w[L]),.4,1,60)).join('')}</div><small class="mut">Quota di vendite prevista per ogni misura.</small>`}
  ${k==='boot'?'':`<h3>Tutte in scala</h3>${sizesSvg(m)}`}`;
}
const volUI=m=>`<h3>Volumi in commercio</h3><div class="chips">${keys(VOL).map(v=>chip('vol',v,VOL[v].n,v in m.vol)).join('')}</div>${keys(VOL).filter(v=>v in m.vol).map(v=>`<div class="pan stackv" style="gap:6px"><label for="vl-${v}">Pianta ${v}<span class="v" id="vo-${v}">${m.vol[v]} mm</span></label><input type="range" id="vl-${v}" data-vol="${v}" min="${VOL[v].a}" max="${VOL[v].b}" step="1" value="${m.vol[v]}"><div class="row" style="justify-content:space-between"><small class="mut">${VOL[v].d}. Circa ${pc(volWeights(m)[v])} dei clienti.</small>${volOf(m.last)===v?'<b class="sm">Versione principale</b>':bt('mvol','Rendi principale',v)}</div></div>`).join('')}<small class="mut">Copri il ${pc(volCover(m))} dei piedi. Il voto è della versione principale.</small>`;
function stepBody(m){
  const S=SEG[m.seg],k=kind(m);switch(U.step){
  case 'idea':return `<div><label for="m-name">Nome del modello</label><input type="text" id="m-name" maxlength="22" value="${esc(m.name)}"></div><div class="stackv" style="gap:6px"><h3>Categoria</h3><div class="opts">${segList(k).map(q=>`<button class="opt" data-a="mseg" data-v="${q}" aria-pressed="${m.seg===q}"><b>${SEG[q].n}</b><small>${SEG[q].d}</small></button>`).join('')}</div><small class="mut">Cambiando categoria restano grafica e nome.</small></div>
   ${seg3('A chi è rivolto','pub',[['u','Unisex'],['m','Uomo'],['w','Donna']],m)}`;
  case 'geo':return k==='ski'?`<p>Più sciancratura, raggio più corto. Tratteggio: la base della categoria.</p>${rng('tip','Larghezza in punta',m.tip,80,155,1,FM.tip)}${rng('waist','Larghezza al centro',m.waist,60,125,1,FM.waist)}${rng('tail','Larghezza in coda',m.tail,70,145,1,FM.tail)}${rng('flex','Rigidità',m.flex,1,10,1,FM.flex)}
   ${seg3('Forma della punta','shape',[['round','Arrotondata'],['race','Race'],['taper','Affusolata freeride']],m.tx?{}:m)}${rng('tx','Punto più largo, dalla punta',+(tipPt(m)*100).toFixed(1),6,18,.5,FM.tx)}<small class="mut">Avanti: più presa. Indietro: più galleggiamento.</small>${optG('tail',m)}${optG('prof',m)}`
   :k==='boot'?`<p>Pianta sul 26.5: stretta è precisa, larga è comoda. Ogni volume in più costa il 45% di stampi.</p>${volUI(m)}${rng('lean','Inclinazione in avanti',m.lean,9,19,1,FM.lean)}<small class="mut">In ${S.n.toLowerCase()} la pianta tipica è ${v1(S.la)} mm. Più inclinazione, più spinta e più fatica.</small>${optG('b_can',m)}`
   :`<p>Più diametro: più rigido e robusto, ma più pesante.</p>${rng('dia','Diametro dell\'asta',m.dia,10,18,.5,FM.dia)}<small class="mut">Diametro tipico della categoria: ${v1(S.di)} mm.</small>${optG('p_mat',m)}${optG('p_sha',m)}`;
  case 'flex':return `<p>Più flex, più spinta per piegarlo. Ogni versione costa 1.500 €.</p>${rng('flex','Versione principale',m.flex,30,150,5,FM.flex)}<h3>Genera altre versioni</h3><div class="chips">${[...new Set([...keys(S.fl).map(Number),...flexOf(m),...(m.seg==='bkd'?[30,70]:[60,80,100,120,140])])].sort((a,b)=>b-a).map(f=>chip('fl',f,f,f in m.fl)).join('')}</div><div class="stackv" style="gap:8px">${flexOf(m).map(f=>bar('Flex '+f+(f===m.flex?', principale':''),flexWeights(m)[f],pc(flexWeights(m)[f]),.6,f===m.flex,60)).join('')}</div><small class="mut">Copri il ${pc(flexCover(m))} dei flex richiesti. Il voto è della versione principale.</small>`;
  case 'len':return sizes(m)+(k==='pole'?optG('p_adj',m):'');
  case 'cos':return (k==='ski'?['build','core','lam','damp']:['b_con','b_mat','b_sol','b_wlk']).map(q=>optG(q,m)).join('');
  case 'chi':return optG('b_clo',m)+optG('b_str',m);
  case 'lin':return optG('b_lin',m);
  case 'imp':return optG('p_gri',m)+optG('p_str',m)+optG('p_gua',m);
  case 'rot':return optG('p_bas',m)+optG('p_tip',m);
  case 'sol':return ['base','grind','edge'].map(q=>optG(q,m)).join('')+rng('side','Angolo laterale della lamina',m.side,86,90,.1,FM.side)+rng('basea','Angolo sulla soletta',m.basea,.5,1.3,.05,FM.basea)+'<small class="mut">Angolo più chiuso: più presa, filo meno duraturo.</small>';
  case 'att':return `<p>Altezza sotto lo scarpone: <b>${stack(m)} mm</b> (limite FIS 50).</p>`+optG('plate',m)+optG('bind',m)+rng('mp','Punto di montaggio',m.mp||0,-30,60,5,FM.mp)+'<small class="mut">Avanti: più agile. Indietro: più stabile e galleggia meglio.</small>';
  case 'gfx':return gfxView(m);
  case 'cost':return costView(m);}
}
/* Editor grafico, identico per ogni prodotto */
const TC=['#111111','#ffffff','#d8232a','#ffcf0a','#0a4fd0','#00a05a','#e2559b','#ff7a1a','#7a3fd1','#19c2d1'];
/* Posti di partenza delle scritte: con l'ammortizzatore a vista vanno dietro l'attacco, e cambiano con il verso.
   Se le hai già spostate a mano restano dove sono */
const hasMod=m=>asK(m,'damp')==='act'||asK(m,'damp') in MODS;
const GLAY={std:{bx:29,by:0,bs:100,mx:85,my:0,mz:85},tr:{bx:24,by:0,bs:100,mx:85,my:0,mz:85},m00:{bx:84,by:-25,bs:62,mx:84,my:28,mz:50},m10:{bx:74,by:0,bs:100,mx:88,my:0,mz:70},m01:{bx:80,by:0,bs:70,mx:94,my:0,mz:85},m11:{bx:77,by:0,bs:100,mx:88,my:0,mz:85}};
const autoG=g=>keys(GLAY).some(q=>keys(GLAY[q]).every(k=>g[k]===GLAY[q][k]));
function placeG(m){const g=m.gfx;if(kind(m)==='ski')Object.assign(g,GLAY[hasMod(m)?'m'+(rotG(g,'b')?1:0)+(rotG(g,'m')?1:0):rotG(g,'b')?'tr':'std'])}
const PCOL={ski:[['cs','Fianchetti'],['cb','Soletta'],['ct','Attacco']],boot:[['cu','Gambetto'],['cs','Ganci e rotelle'],['cb','Suola'],['ct','Scarpetta e strap']],pole:[['cs','Impugnatura'],['cb','Rotella'],['ct','Lacciolo']]};
const col=(k,n,v,ex='')=>`<span class="row" style="gap:7px"><input type="color" id="g-${k}" data-g="${k}" value="${v}"><label for="g-${k}">${n}</label>${ex}</span>`;
const gr=(id,l,g,a,b,s,f)=>rng('g_'+id,l,g[id],a,b,s,f||(v=>v+'%'),'gn'), gsel=(id,l,o,g)=>`<div><label for="s-${id}">${l}</label><select id="s-${id}" data-gs="${id}">${o.map(([v,n])=>opt(v,n,g[id])).join('')}</select></div>`;
const gchk=(id,l,g)=>`<label class="row" style="flex-wrap:nowrap"><input type="checkbox" data-gc="${id}" ${g[id]?'checked':''} style="width:22px;height:22px;flex:none"> ${l}</label>`;
/* Annulla e ripeti valgono per ogni modifica della grafica: si confronta il disegno prima e dopo */
let GH={};
const ghOf=m=>GH[m.id]=GH[m.id]||{u:[],r:[],c:JSON.stringify(m.gfx)};
function trackG(m){const h=ghOf(m),j=JSON.stringify(m.gfx);if(j===h.c)return;h.u.push(h.c);if(h.u.length>30)h.u.shift();h.r=[];h.c=j}
function backG(m,a,b){const h=ghOf(m);if(!h[a].length)return;h[b].push(h.c);h.c=h[a].pop();m.gfx=JSON.parse(h.c)}
/* Look completi: colori, motivo, carattere, verso delle scritte e finitura */
const LOOKS=[
 {n:'Cima',c:['#ffffff','#d8232a','#14181b'],txt:'#14181b',pat:'vette',f:'bc'},
 {n:'Notte fonda',c:['#0b1d3a','#19c2d1','#ff4d2e'],txt:'#ffffff',pat:'topo',f:'ri',fin:'opaca',cs:'#0b1d3a'},
 {n:'Gara',c:['#d8232a','#ffffff','#111111'],txt:'#ffffff',pat:'chev',f:'rs',ps:120},
 {n:'Corda',c:['#f4efe4','#0b6e4f','#ffb400'],txt:'#0b6e4f',pat:'bande',f:'pf',fin:'opaca',cs:'#c9a36a'},
 {n:'Neon',c:['#111111','#c7ff3d','#6d757c'],txt:'#c7ff3d',pat:'lampo',f:'ex',cs:'#c7ff3d'},
 {n:'Minimo',c:['#e9edee','#14181b','#d8232a'],txt:'#14181b',pat:'tinta',f:'mo',fin:'opaca',bs:70,mz:60},
 {n:'Tutto nero',c:['#15181a','#2b3035','#3d444a'],txt:'#eef1f3',pat:'rete',po:60,f:'or',fin:'opaca',cs:'#0d0f10'},
 {n:'Tramonto',c:['#2b1a4f','#ff7a1a','#e2559b','#ffd9a0'],txt:'#ffffff',pat:'sfuma',f:'lo',p2:'vette',o2:35},
 {n:'Bosco',c:['#1f3b2d','#7ea36b','#e6d9b0'],txt:'#e6d9b0',pat:'camo',f:'sa',fin:'opaca',cs:'#3b2a1b'},
 {n:'Legno vivo',c:['#14181b','#c99a63','#ffffff'],txt:'#ffffff',pat:'legno',f:'rk',fin:'tex',cs:'#8a5f34'},
 {n:'Polvere',c:['#c9d6dc','#ffffff','#0e3b57'],txt:'#0e3b57',pat:'neve',f:'bb',cs:'#0e3b57'},
 {n:'Vetrata',c:['#111111','#19c2d1','#ff5fa2','#ffcf0a'],txt:'#ffffff',pat:'mosaico',f:'an'},
 {n:'Anni Ottanta',c:['#ffffff','#ff5fa2','#19c2d1','#ffcf0a'],txt:'#23204f',pat:'diag',f:'ru',p2:'punti',o2:35,z2:'es',cs:'#ff5fa2'},
 {n:'Fuoco',c:['#111111','#ff4d2e','#ffb400','#ffe14a'],txt:'#ffffff',pat:'fiamme',f:'bu'},
 {n:'Pixel',c:['#23204f','#7a3fd1','#19c2d1'],txt:'#ffffff',pat:'pixel',f:'tk'},
 {n:'Racer blu',c:['#0a4fd0','#ffffff','#0b1d3a'],txt:'#ffffff',pat:'raggi',f:'sy',ps:110}];
const lookG=(m,l,own)=>{const g=m.gfx,o={...g,pat:l.pat,p2:l.p2||'',ps:l.ps||100,pr:0,po:l.po||100,pz:'tutto',o2:l.o2||100,z2:l.z2||'tutto',fl:0,f:l.f,fin:l.fin||'lucida'};
  if(!own)Object.assign(o,{c1:l.c[0],c2:l.c[1],c3:l.c[2],x:l.c.slice(3),txt:l.txt,to:'',lc:'',cu:'',cs:kind(m)==='boot'?(lum(l.c[0])>.5?'#14181b':'#d9dfe3'):l.cs||'#16191b'});
  if(l.bs)Object.assign(o,{bs:l.bs,mz:l.mz});return o};
/* Copia il look di un altro prodotto. Tra tipi diversi passano colori, motivo, caratteri e logo, non le posizioni */
const GCOP=['c1','c2','c3','txt','to','pat','p2','ps','pr','po','pz','o2','z2','fl','f','mode','lk','lc','lb','img','fin','mir','sb','sm'];
function copyG(from,to){const a=JSON.parse(JSON.stringify(from.gfx));if(kind(from)===kind(to))return a;const g={...to.gfx,x:a.x,cu:''};for(const k of GCOP)if(a[k]!==undefined)g[k]=a[k];for(const q of FSL)if(hasF(a,q)){flagNew(g,q,a[q+'k'],kind(to));g[q+'s']=a[q+'s'];g[q+'b']=a[q+'b']}else g[q+'k']='';return g}
/* Colori: varianti dello stesso gruppo */
const hsl=h=>{const [r,g,b]=[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255),M=Math.max(r,g,b),m=Math.min(r,g,b),l=(M+m)/2,d=M-m;return [d?((M===r?(g-b)/d+6:M===g?(b-r)/d+2:(r-g)/d+4)*60)%360:0,d?d/(1-Math.abs(2*l-1)):0,l]};
const hexL=(h,s,l)=>{const a=s*Math.min(l,1-l),f=n=>{const k=(n+h/30)%12;return Math.round((l-a*Math.max(-1,Math.min(k-3,9-k,1)))*255).toString(16).padStart(2,'0')};return '#'+f(0)+f(8)+f(4)};
const TWK={chi:['Più chiari',([h,s,l])=>[h,s,Math.min(.96,l+.07)]],scu:['Più scuri',([h,s,l])=>[h,s,Math.max(.05,l-.07)]],viv:['Più vivaci',([h,s,l])=>[h,s?Math.min(1,s+.12):0,l]],spe:['Più spenti',([h,s,l])=>[h,Math.max(0,s-.12),l]],tin:['Cambia tinta',([h,s,l])=>[(h+30)%360,s,l]]};
function tweakG(g,k){
  if(k==='giro'){const l=[g.c1,g.c2,g.c3,...g.x];l.push(l.shift());[g.c1,g.c2,g.c3]=l;g.x=l.slice(3)}
  else{const f=c=>hexL(...TWK[k][1](hsl(c)));for(const q of ['c1','c2','c3'])g[q]=f(g[q]);g.x=g.x.map(f)}
  if(Math.abs(lum(g.c1)-lum(g.txt))<.18)g.txt=lum(g.c1)>.4?'#111111':'#ffffff';
}
const GTAB=[['look','Look'],['col','Colori'],['pat','Motivo'],['scr','Scritte e logo'],['flg','Bandiere'],['draw','Disegno']];
const mini=(m,g)=>{const x={...m,gfx:g},k=kind(m),S=space(x);if(k==='boot')return `<svg class="mb" viewBox="20 -330 460 650" aria-hidden="true">${bootG(x)}</svg>`;const h=k==='ski'?S.H*2+14:200;return `<svg viewBox="-20 ${k==='ski'?-h/2:-62} ${S.L+40} ${h}" aria-hidden="true">${prodG(x)}</svg>`};
function gfxView(m){
  const g=m.gfx,k=kind(m),PX=k==='boot'?'In orizzontale':"Distanza dall'alto",PY=k==='boot'?'In verticale':'Di lato',two=c=>`<div class="g2 eq" style="gap:6px 22px">${c}</div>`,Z=keys(ZONE).map(z=>[z,ZONE[z]]);if(!GTAB.some(t=>t[0]===U.gx))U.gx='look';
  const gx=U.gx,h=ghOf(m),pick3=(a,q,o,on)=>`<div class="chips">${o.map(([v,n])=>`<button class="chip" data-a="${a}" data-k="${q}" data-v="${v}" aria-pressed="${on(v)}">${n}</button>`).join('')}</div>`;
  const nav=`<div class="gbar"><div class="steps">${GTAB.map(([v,n])=>chip('gx',v,n,gx===v)).join('')}</div><div class="row" id="gund">${undoB(m)}</div></div>`;
  if(gx==='look'){
    const ot=G.models.filter(x=>x.id!==m.id).sort((a,b)=>(kind(b)===k)-(kind(a)===k)).slice(0,U.gm2?60:6),dr=G.models.filter(x=>x.id!==m.id&&canDraw(x));
    return nav+`<div class="row" style="justify-content:space-between"><h3>Look pronti</h3>${chips('lkc',[['','Colori del look'],['1','Tieni i miei colori']],U.lkc||'')}</div>
    <div class="looks ${k}">${LOOKS.map((l,i)=>`<button class="opt" data-a="look" data-v="${i}">${mini(m,lookG(m,l,U.lkc))}<b class="sm">${l.n}</b></button>`).join('')}</div>
    <div class="row">${bt('lrand','Sorprendimi')}${dr.length?bt('lall',`Usa questo look su tutte le bozze (${dr.length})`):''}</div>
    ${ot.length?`<h3>Copia da un tuo prodotto</h3><div class="looks">${ot.map(x=>`<button class="opt" data-a="lcopy" data-v="${x.id}">${mini(x,x.gfx)}<b class="sm">${esc(x.name)}</b></button>`).join('')}</div>${!U.gm2&&G.models.length>7?bt('gm2','Mostra tutti'):''}`:''}`}
  if(gx==='pat'){
    const L=U.pl?1:0,cur=L?g.p2:g.pat,kz=L?'z2':'pz',ko=L?'o2':'po';
    return nav+`<div class="chips">${chip('pl','0','Primo motivo',!L)}${chip('pl','1','Secondo, sopra il primo',L)}</div>
    <div class="pats">${[...(L?[['','Nessuno']]:[]),...keys(PATS).filter(q=>!L||q!=='tinta').map(q=>[q,PATS[q]])].map(([q,n])=>`<button class="opt" data-a="pat" data-v="${q}" aria-pressed="${cur===q}"><svg viewBox="0 -90 300 180"><rect y="-90" width="300" height="180" fill="${g.c1}"/>${q?pattern(q,300,90,cols(g),'t'+q):''}</svg><small>${n}</small></button>`).join('')}</div>
    ${two(`<div class="stackv" style="gap:4px"><b class="sm">Dove</b>${pick3('gset',kz,Z,v=>g[kz]===v)}</div>`+gr(ko,'Intensità',g,10,100,5)+gr('ps','Grandezza',g,60,260,5)+gr('pr','Rotazione',g,-90,90,5,v=>v+'°'))}${gchk('fl','Capovolgi',g)}`}
  if(gx==='scr'){
    if(!['b','m','l'].includes(U.dg))U.dg='l';const e=U.dg,on=e==='l'?g.lk!=='no':!!g[e==='b'?'sb':'sm'],N={b:'Marchio',m:'Modello',l:'Simbolo'},vis=q=>q==='l'?g.lk!=='no':g[q==='b'?'sb':'sm'];
    const head=`<div class="row" style="justify-content:space-between"><div class="chips">${['b','m','l'].map(q=>chip('dg',q,N[q]+(vis(q)?'':' (nascosto)'),e===q)).join('')}</div><label class="row" style="flex-wrap:nowrap"><input type="checkbox" data-gv="${e}" ${on?'checked':''} style="width:22px;height:22px;flex:none"> Mostra</label></div><small class="mut">Tocca un elemento sul prodotto e trascinalo. Il pallino ne cambia la grandezza.</small>`;
    if(!on)return nav+head;
    const pos=`<details ${U.dp?'open':''} data-dt="dp"><summary>Posizione precisa</summary>${two(e==='l'?gr('lx',PX,g,0,100,1)+gr('ly',PY,g,-90,90,1)+gr('lr','Rotazione',g,-180,180,5,v=>v+'°'):gr(e+'x',PX,g,0,100,1)+gr(e+'y',PY,g,-90,90,1))}</details>`;
    if(e==='l')return nav+head+two(gr('lz','Grandezza',g,40,300,5)+gr('ln','Ripetizioni',g,1,7,1,v=>v))+`<div class="row" style="gap:8px 18px">${col('lc','Colore',g.lc||g.txt)}${k==='boot'?'':pick3('gnum','lr',[[-90,'Dritto in piedi'],[0,'Per il lungo']],v=>+g.lr===+v)}</div><div class="stackv" style="gap:4px"><b class="sm">Sfondo</b>${pick3('gset','lb',[['no','Nessuno'],['cer','Cerchio'],['scu','Scudo'],['qua','Riquadro']],v=>g.lb===v)}</div>
    <div class="stackv" style="gap:4px"><b class="sm">Quale simbolo</b><div class="chips">${chip2('gset','lk','','Quello del marchio',g.lk==='')}${g.img?`<button class="opt lg" data-a="gset" data-k="lk" data-v="img" aria-label="La tua immagine" aria-pressed="${g.lk==='img'}"><img src="${esc(g.img)}" alt="" style="width:100%;height:100%;object-fit:contain"></button>`:''}<input type="file" id="g-file" class="vh" accept="image/svg+xml,image/png,image/jpeg,image/webp"><label for="g-file" class="bt" style="display:flex;align-items:center">Carica il tuo logo</label></div></div>
    <details ${U.ds1?'open':''} data-dt="ds1"><summary>Scegli dalla raccolta</summary><div class="stackv">${logoUI(g.lk,'gset','lk',G.co.name,g.f)}</div></details>${pos}`;
    return nav+head+two(gr(e==='b'?'bs':'mz','Grandezza',g,40,240,5)+`<div class="stackv" style="gap:4px"><b class="sm">Verso</b><div class="chips">${(k==='boot'?[[0,'Orizzontale'],[-90,'Verticale']]:[[0,'Verticale'],[-90,'Orizzontale']]).map(([v,n])=>chip2('gor',e,v,n,rotG(g,e)===v)).join('')}${e==='b'?chip2('gset','mode',g.mode==='rip'?'una':'rip','Ripetuto',g.mode==='rip'):''}</div></div>`)+`<div class="row">${col('txt','Colore',g.txt)}${col('to','Contorno',g.to||g.c1)}</div>
    <details ${(U.df===undefined?innerWidth>759:U.df)?'open':''} data-dt="df"><summary>Carattere: ${(FONTS[g.f]||FONTS.bc)[0]}</summary><div class="stackv">${fontUI(g.f,'gset','f',G.co.name)}</div></details>${pos}`}
  if(gx==='flg'){
    if(!FSL.includes(U.dg))U.dg='h';const q=U.dg,on=hasF(g,q),free=FSL.find(x=>!hasF(g,x)),set=FSL.filter(x=>hasF(g,x)),fl=(c,h=16)=>`<svg class="fl" viewBox="0 0 ${FLAG[c][1]} 60" style="height:${h}px" aria-hidden="true">${FLAG[c][2]()}</svg>`,hm=G.co.hq,
      grid=`<div class="flags">${[hm,...keys(FLAG).filter(c=>c!==hm)].map(c=>`<button class="opt" data-a="flag" data-v="${c}" aria-label="${esc(FLAG[c][0])}" title="${esc(FLAG[c][0])}" aria-pressed="${on&&g[q+'k']===c}">${fl(c,20)}</button>`).join('')}</div>`;
    return nav+`${set.length?`<div class="chips">${set.map(x=>chip('dg',x,fl(g[x+'k'])+' '+esc(FLAG[g[x+'k']][0]),x===q)).join('')}${free?chip('dg',free,'+ Bandiera',!on):''}</div>`:''}<small class="mut">${on?'Trascinala sul prodotto. Il pallino ne cambia la grandezza.':'Scegli una nazione: la bandiera compare sul prodotto. Puoi metterne fino a tre.'}</small>${on?
      two(gr(q+'z','Grandezza',g,40,400,5)+`<div class="stackv" style="gap:4px"><b class="sm">Forma</b>${pick3('gset',q+'s',keys(FLAGS).filter(s=>k!=='boot'||s!=='fas').map(s=>[s,FLAGS[s]]),v=>(k==='boot'&&g[q+'s']==='fas'?'ret':g[q+'s'])===v)}</div><div class="stackv" style="gap:4px"><b class="sm">Bordo</b>${pick3('gset',q+'b',[['','Nessuno'],['#ffffff','Bianco'],['#111111','Nero']],v=>(g[q+'b']||'')===v)}</div>${k==='boot'?'':`<div class="stackv" style="gap:4px"><b class="sm">Verso</b>${pick3('gnum',q+'r',[[-90,'Dritta'],[0,'Per il lungo']],v=>+g[q+'r']===+v)}</div>`}`)
      +`<div class="row">${bt('flcol','Vesti il prodotto con questi colori')}${bt('fldel','Togli la bandiera')}</div><details ${U.dfl?'open':''} data-dt="dfl"><summary>Cambia nazione</summary>${grid}</details><details ${U.dp?'open':''} data-dt="dp"><summary>Posizione precisa</summary>${two(gr(q+'x',PX,g,0,100,1)+(g[q+'s']==='fas'&&k!=='boot'?'':gr(q+'y',PY,g,-90,90,1)+gr(q+'r','Rotazione',g,-180,180,5,v=>v+'°')))}</details>`:grid}`}
  if(gx==='draw')return nav+`<div class="chips">${chip('tool','p','Pennello',U.tool==='p')}${chip('tool','s','Timbro',U.tool==='s')}${chip('tool','e','Gomma',U.tool==='e')}${k==='boot'?'':chip('mir','','Simmetrico',U.mir)}${bt('clear','Cancella tutto','','',g.st.length?'':'Nessun segno')}</div>
   ${U.tool==='s'?`<div class="row">${keys(STAMP).map(q=>`<button class="opt lg" data-a="stamp" data-v="${q}" aria-label="${q}" aria-pressed="${U.ts===q}"><svg viewBox="-52 -52 104 104"><path d="${STAMP[q]}" fill="currentColor" fill-rule="evenodd"/></svg></button>`).join('')}</div>`:''}
   ${U.tool==='e'?'':`<div class="row">${[...new Set([g.c1,g.c2,g.c3,...g.x,...TC])].slice(0,12).map(c=>`<button class="sw" style="background:${c}" data-a="tcol" data-v="${c}" aria-label="Colore ${c}" aria-pressed="${U.tc===c}"></button>`).join('')}<input type="color" id="t-col" value="${U.tc}" aria-label="Altro colore"></div>`}
   <div><label for="t-w">Dimensione<span class="v" id="o-tw">${U.tw}</span></label><input type="range" id="t-w" min="2" max="90" value="${U.tw}"></div>
   <div id="cv" class="${k}">${canv(m)}</div><small class="mut">${k==='boot'?'':'Sopra la metà anteriore, sotto la posteriore. '}Puoi disegnare anche sul prodotto. ${g.st.length} segni su 160.</small>`;
  return nav+`<div class="pals">${PALS.map((p,i)=>`<button class="opt" data-a="pal" data-v="${i}" aria-label="Palette ${i+1}" aria-pressed="${p[0]===g.c1&&p[1]===g.c2&&p[2]===g.c3}">${p.map(c=>`<span style="background:${c}"></span>`).join('')}</button>`).join('')}</div>
   <div class="chips">${keys(TWK).map(t=>chip('twk',t,TWK[t][0])).join('')}${chip('twk','giro','Scambia i ruoli')}</div>
   <h3>Grafica</h3><div class="cols">${col('c1','Fondo',g.c1)}${col('c2','Secondo',g.c2)}${col('c3','Terzo',g.c3)}${g.x.map((c,i)=>col('x'+i,(i+4)+'°',c,`<button class="bt x" data-a="delc" data-v="${i}" aria-label="Togli il ${i+4}° colore">×</button>`)).join('')}${bt('addc','+ Colore','','',g.x.length>=5?'Massimo otto colori':'')}</div>
   <h3>Componenti</h3><div class="cols">${PCOL[k].map(([q,n])=>col(q,n,g[q]||g.c1)).join('')}${k==='ski'&&cmOf(m)?col('cm','Ammortizzatore',g.cm||cmOf(m)):''}</div>
   ${two(`<div class="stackv" style="gap:4px"><b class="sm">Superficie</b>${pick3('gset','fin',[['lucida','Lucida'],['opaca','Opaca'],['tex','Materica']],v=>g.fin===v)}</div><div class="stackv" style="gap:4px"><b class="sm">${k==='boot'?'Destro e sinistro':'Il secondo del paio'}</b>${pick3('gset','mir',[['uguali','Uguale'],['inv','Colori invertiti']],v=>g.mir===v)}</div>`)}`;
}
const chip2=(a,k,v,t,on)=>`<button class="chip" data-a="${a}" data-k="${k}" data-v="${v}" aria-pressed="${!!on}">${t}</button>`;
const undoB=m=>{const h=ghOf(m);return bt('gundo','Annulla','','',h.u.length?'':'Niente da annullare')+bt('gredo','Ripeti','','',h.r.length?'':'Niente da ripetere')};
const PALS=[['#0b1d3a','#ff4d2e','#f7f3e8','#ffc52e'],['#f7f3e8','#0b6e4f','#14181b','#ffb400'],['#111111','#c7ff3d','#ffffff','#6d757c'],['#ff5fa2','#19c2d1','#ffffff','#23204f'],['#ffffff','#d8232a','#0a4fd0','#111111'],['#2b1a4f','#ff7a1a','#ffd9a0','#e2559b'],['#c9d6dc','#0e3b57','#ffffff','#ff5a36'],['#ffcf0a','#111111','#ffffff','#d8232a'],['#1f3b2d','#e6d9b0','#7ea36b','#c9753d'],['#eef1f3','#14181b','#9aa4ab','#d8232a'],['#0a4fd0','#ffffff','#0b1d3a','#19c2d1'],['#3b0f1c','#e8b7a5','#ffffff','#c2314b'],['#d9f2ee','#00805a','#ff7a1a','#0b1d3a'],['#23204f','#7a3fd1','#19c2d1','#ffffff'],['#f3d9c5','#8a3b2a','#2e4a43','#ffffff'],['#15181a','#d8232a','#eef1f3','#6d757c']];
const canv=m=>canvases(m).map((c,i)=>`<svg class="draw" data-half="${i}" style="margin-bottom:8px" viewBox="${c.vb}">${c.g}</svg>`).join('');
const TIP={grip:'prova Titanal, lamina race o angolo più chiuso',stab:'serve più rigidità, metallo o un raggio più lungo',agil:'accorcia il raggio o stringi il centro',float:'allarga il centro o aumenta il rocker',ease:'riduci rigidità e metallo',light:'scegli paulonia, carbonio o un attacco più leggero',pop:'frassino, bambù o carbonio danno più ritorno',damp:'aggiungi gomma o inserti viscoelastici',dur:'lamine più robuste o fianchetto dritto',glide:'passa a una soletta sinterizzata migliore'};
const TIPB={power:'alza il flex, scegli la bi-iniezione o uno strap più largo',hold:'stringi la pianta, passa a BOA o a una scarpetta race',prec:'canting doppio, suola race o quattro ganci race',comf:'allarga la pianta o usa una scarpetta termoformabile',ease:'BOA, meno ganci o entrata posteriore',warm:'scarpetta in EVA, ultraleggera o riscaldata',light:'Grilamid e scarpetta ultraleggera',walk:'aggiungi il meccanismo di camminata e una suola GripWalk o touring',damp:'cabrio, poliuretano o elastico Booster',dur:'evita poliolefina e scafi touring'};
const TIPP={stiff:'più diametro, alluminio 7075 o carbonio',light:'carbonio o meno diametro',swing:'cono race, impugnatura sottile o carbonio',grip:'impugnatura in sughero o bi-componente',safe:'lacciolo a sgancio o paramani',aero:'asta curva e cono race',versa:'asta regolabile e rotelle intercambiabili',dur:'alluminio 7075, titanal o punta in carburo'};
function feedback(m){
  const p=perf(m,{own:1}),A=SEGA[m.seg],c=SEG[m.seg],N=Object.fromEntries(ATTRS[c.k]),T={ski:TIP,boot:TIPB,pole:TIPP}[c.k],l=keys(c.w).map(q=>({q,d:(p.a[q]-A[q])*c.w[q]})).sort((a,b)=>b.d-a.d),o=[],good=l.filter(x=>x.d>0).slice(0,2),bad=l.filter(x=>x.d<0).slice(-2).reverse();
  if(good.length)o.push('Convince: '+good.map(x=>N[x.q].toLowerCase()).join(' e ')+'.');for(const x of bad)o.push(`${N[x.q]} sotto la media: ${T[x.q]}.`);
  if(c.k==='ski'){if(Math.abs(m.waist-c.waist)>c.wt)o.push(`Centro da ${m.waist} mm insolito: la categoria sta intorno a ${c.waist} mm.`);if(p.R<c.rad-c.rt||(p.R>c.rad+c.rt&&m.seg!=='gs'))o.push(`Raggio di ${v1(p.R)} m lontano dai ${v1(c.rad)} m tipici.`)}
  if(c.k==='boot'){if(Math.abs(m.flex-c.fx)>c.ft)o.push(`Flex ${m.flex} insolito: la categoria sta intorno a ${c.fx}.`);if(Math.abs(m.last-c.la)>c.lt)o.push(`Pianta da ${m.last} mm insolita: di solito è ${v1(c.la)} mm.`)}
  if(c.k==='pole'&&Math.abs(m.dia-c.di)>c.dt*.7)o.push(`Diametro da ${v1(m.dia)} mm insolito: di solito è ${v1(c.di)} mm.`);
  return o;
}
const PRG=m=>kind(m)==='pole'?[8,300,1]:kind(m)==='boot'?(m.seg==='bkd'?[50,320,5]:[120,1600,10]):m.seg==='jr'?[90,600,10]:[200,2400,10];
function costView(m){
  const c=unitCost(m),lb=laborC(m),t=c.tot+lb,ws=wholesale(m.price),mx=exVat(m.price),fb=kind(m)==='ski'&&SEG[m.seg].race?keys(FIS).filter(e=>FIS[e].seg===m.seg).map(e=>({e,...fis(m,e)})):[];
  const R=[['Materiali',c.mat],c.bind?['Attacco',c.bind]:0,['Imballo',c.pack],['Manodopera',lb],['Tuo margine',Math.max(0,ws-t)],['Margine del negozio',mx-ws],['IVA '+pc(home().vat),m.price-mx]].filter(Boolean),pr=G.tech.sim?1:2;
  return `${rng('price','Prezzo al pubblico',m.price,...PRG(m),eu)}<p id="pinfo" class="sm">Media dei concorrenti ${eu(segAvgPrice(m.seg))}${kind(m)==='ski'?', attacco incluso':''}.${m.bind==='flat'?' Il tuo sci è senza attacco: il cliente aggiunge circa 170 €.':''}</p>
  <div class="stackv" style="gap:8px"><h3>Dove finiscono ${eu(m.price)}</h3>${R.map(([n,v])=>bar(n,v,eu(v),m.price,n==='Tuo margine',80)).join('')}</div>
  <div class="stackv" style="gap:6px"><h3>Parere dei progettisti</h3>${feedback(m).map(x=>`<p>${x}</p>`).join('')}</div>
  ${fb.length?`<div class="stackv" style="gap:6px"><h3>Regole FIS 2026/27</h3>${fb.map(x=>`<p><b class="${x.ok?'good':'bad'}">${FIS[x.e].n}: ${x.ok?'conforme':'non conforme'}</b> ${x.o.join('. ')}</p>`).join('')}</div>`:''}
  ${m.st==='bozza'?`<div class="pan stackv"><p>Prototipo: <b>${eu(protoCost(m))}</b>, ${pr>1?'due mesi':'un mese'}. Poi serviranno ${eu(mouldCost(m))} di stampi per il lancio. Poi il progetto è bloccato.</p><div class="row">${bt('proto','Ordina il prototipo',m.id,'p',poor(protoCost(m)))}${bt('del','Elimina la bozza',m.id)}</div></div>`:''}`;
}
function live2(m){redraw(m);for(const [q,f] of [['#figs',figsV],['#descr',descr],['#stats',stats]]){const e=$(q);if(e)e.innerHTML=f(m)}}

/* Collezione */
const szN=(m,L)=>v1(+L).replace(',0','')+(kind(m)==='boot'?'':' cm');
function szTable(m){
  const w=refWeights(m),z=zfix(m),t=sum(Object.values(m.sz||{}),x=>x),wait=(m.add||[]).map(a=>addName(m,a.k,a.v));
  return `<details><summary>Magazzino e vendite per misura</summary>${tbl(['Misura','#In magazzino','#Vendute in totale','#Quota venduta','#Quota prevista'],lensOf(m).map(L=>{const q=+((m.sz||{})[L]||0);return `<tr><td data-l="Misura"><b>${szN(m,L)}</b></td><td class="n" data-l="In magazzino">${nf(z[L])}</td><td class="n" data-l="Vendute in totale">${nf(q)}</td><td class="n" data-l="Quota venduta">${t?pc(q/t):'n.d.'}</td><td class="n" data-l="Quota prevista">${pc(w[L])}</td></tr>`}))}<div>${bt('zgo','Scegli quante farne',m.id)}</div></details>${wait.length?`<p class="sm">In arrivo il mese prossimo: ${esc(wait.join(', '))}.</p>`:''}`;
}
/* Produzione per misura */
const zCur=()=>live().find(m=>m.id===+U.zp)||live()[0];
function zBox(){
  const m=zCur();if(!m)return '';const z=zfix(m),w=refWeights(m),man=!!m.pz,l=lensOf(m),au=man?null:Object.fromEntries(l.map(L=>[L,Math.round((m.plan||0)*w[L])]));
  return `${live().length>1?chips('zp',live().map(x=>[x.id,esc(x.name)]),m.id):`<h3>${esc(m.name)}</h3>`}
  <div class="chips">${chip('zmode',0,'Automatica',!man)}${chip('zmode',1,'Scelgo io le quantità',man)}</div>
  <p class="sm mut">${man?'Paia al mese per misura: il totale è il piano di produzione.':'La fabbrica segue le previsioni, ma i gusti cambiano ogni agosto.'}</p>
  ${tbl(['Misura','#In magazzino','#Vendute, stagione','#Mancate, stagione','#Quota prevista','Paia al mese',''],l.map(L=>{const q=+(m.zl||{})[L]||0;return `<tr><td data-l="Misura"><b>${szN(m,L)}</b></td><td class="n" data-l="Magazzino">${nf(z[L])}</td><td class="n" data-l="Vendute">${nf(+(m.zy||{})[L]||0)}</td><td class="n ${q>0?'bad':''}" data-l="Mancate">${nf(q)}</td><td class="n" data-l="Previste">${pc(w[L])}</td><td data-l="Al mese">${man?`<input type="number" data-pz="${L}" min="0" max="50000" value="${Math.round(+m.pz[L]||0)}" style="max-width:120px" aria-label="Paia al mese, misura ${szN(m,L)}">`:nf(au[L])}</td><td>${z[L]?bt('zdump','Svendi',L):''}</td></tr>`}))}
  <p>Totale <b id="ztot">${nf(m.plan)}</b> paia al mese. Magazzino ${nf(m.stock)}.</p>
  <div class="row">${bt('zlearn','Segui le vendite',m.id,'',sum(Object.values(m.zy||{}),x=>x)+sum(Object.values(m.zl||{}),x=>x)<20?'Servono almeno 20 paia vendute in questa stagione':m.plan?'':'Prima imposta un piano di produzione')}${why('Divide il piano in base a vendite e richieste mancate della stagione.')}</div>`;
}
function addDlg(m){
  const d=$('#dlg'),k=kind(m),free=m.st==='pronto',S=SEG[m.seg],y=m.st==='vendita'?yearly(m):0;
  const op=(q,v)=>{const g=addGain(m,q,v),c=addCost(m,q),x=y*g;return `<button class="opt" data-add="${q}" data-v="${v}" ${!free&&G.cash<c?'disabled':''}><b>${addName(m,q,v)}</b><small>${g<.001?'Quasi nessuna richiesta in più':`Richiesta +${v1(g*100)}%${y?`, circa ${nf(x,x<10?1:0)} paia l'anno`:''}`}</small><i>${free?'stampo al lancio: ':''}${eu(c)}</i></button>`};
  const sec=(t,q,a)=>{a=a.filter(v=>!hasAdd(m,q,v));return a.length?`<div class="stackv" style="gap:6px"><h4 style="margin:0">${t}</h4><div class="opts">${a.map(v=>op(q,v)).join('')}</div></div>`:''};
  d.innerHTML=`<div class="stackv"><h3>Aggiungi misure a ${esc(m.name)}</h3><p>${free?'Gli stampi in più si pagano al lancio.':'Paghi ora, in vendita dal mese prossimo.'}</p>${sec(k==='boot'?'Numeri':'Lunghezze','len',allSizes(m))}${k==='boot'?'':`<div class="row"><label for="a-new">Altra misura in cm</label><input type="number" id="a-new" min="${LR[k][0]}" max="${LR[k][1]}" style="width:110px"><button class="bt" id="a-ok">Valuta</button></div><div id="a-out" class="opts"></div>`}${k==='boot'?sec('Flex','fl',[...new Set([...keys(S.fl).map(Number),...(m.seg==='bkd'?[30,70]:[60,80,100,120,140])])].sort((a,b)=>b-a))+(m.vol?sec('Volumi','vol',keys(VOL)):''):''}<div class="row"><button class="bt p" id="dn">Chiudi</button></div></div>`;
  $('#dn').onclick=()=>d.close();
  if($('#a-ok'))$('#a-ok').onclick=()=>{const [a,b,s]=LR[k],v=Math.round(+$('#a-new').value/s)*s;$('#a-out').innerHTML=!(v>=a&&v<=b)?`<p class="bad">Scegli una misura tra ${a} e ${b} cm.</p>`:hasAdd(m,'len',v)?'<p>Questa misura c\'è già.</p>':op('len',v);bind()};
  const bind=()=>d.querySelectorAll('[data-add]').forEach(b=>b.onclick=()=>{const q=b.dataset.add,v=q==='vol'?b.dataset.v:+b.dataset.v,n=addName(m,q,v);if(startAdd(m,q,v)){snack(`${n}: ${free?'aggiunta al progetto':'stampo ordinato, in vendita dal mese prossimo. Se serve, alza il piano in Fabbrica'}`);const y=d.scrollTop;render();addDlg(m);d.scrollTop=y}});
  bind();if(!d.open)d.showModal();
}
const edThumb=(m,c)=>thumb({...m,gfx:{...m.gfx,c1:c,txt:lum(c)>.4?'#111111':'#ffffff'}});
function edBox(){
  const l=(G.ed||[]).filter(e=>model(e.m));if(!l.length)return '';
  return `<section class="stackv" style="margin-bottom:34px"><h2>Edizioni limitate</h2>${tbl(['Serie','Firma','#Rimaste','#Prezzo','#Incassi','Stato',''],l.slice().reverse().map(e=>`<tr><td data-l="Serie"><b>${esc(e.nm)}</b></td><td data-l="Firma">${e.a?esc(e.a):'nessuna'}</td><td class="n" data-l="Rimaste">${nf(e.left)} di ${nf(e.n)}</td><td class="n" data-l="Prezzo">${eu(e.p)}</td><td class="n" data-l="Incassi">${eu(e.rev)}</td><td data-l="Stato">${G.t<e.t?'In lavorazione, uscita '+dateS(e.t).toLowerCase():e.left?'In vendita':e.dn?'Svendute '+nf(e.dn)+' paia':'<span class="good">Esaurita</span>'}</td><td>${e.left&&G.t>=e.t?bt('eddump','Svendi',e.id):''}</td></tr>`))}</section>`;
}
function edDlg(m){
  const d=$('#dlg'),R=G.ath.filter(a=>canRace(a).length),p0=Math.round(m.price*1.4/5)*5;let p=p0,n=clamp(Math.floor(edWant(m,100,p,null)*.75/10)*10,20,500),a='',c=m.gfx.c2!==m.gfx.c1?m.gfx.c2:'#14181b';
  const who=()=>G.ath.find(x=>x.n===a)||null,est=()=>{const k=edCost(m,n),t=k.fix+k.one*n,w=edWant(m,n,p,who()),q=Math.min(n,w),g=q*(exVat(p)*(who()?.94:1)-4)-t;return `<p>Costo <b>${eu(t)}</b>: ${eu(k.fix)} fissi più ${eu(k.one)} a paio in un laboratorio esterno.</p><p>Collezionisti interessati nel primo anno: circa <b>${nf(w)}</b>. ${w>=n*1.15?'Dovrebbe andare esaurita.':w>=n*.8?'Può esaurirsi, ma non è sicuro.':'Ne resteranno invendute: fanne meno o abbassa il prezzo.'}</p><p>Guadagno stimato: <b class="${g<0?'bad':'good'}">${eu(g)}</b>.</p>${G.cash<t?'<p class="bad">Cassa insufficiente</p>':''}`};
  d.innerHTML=`<div class="stackv"><h3>Edizione limitata di ${esc(m.name)}</h3><div id="e-th" style="max-width:${kind(m)==='boot'?'150px':'100%'}">${edThumb(m,c)}</div><div class="row"><label for="e-c">Colore di fondo</label><input type="color" id="e-c" value="${c}"></div><div><label for="e-n">Paia numerate</label><input type="number" id="e-n" min="20" max="3000" value="${n}"></div><div><label for="e-p">Prezzo al pubblico<span class="v" id="e-po">${eu(p)}</span></label><input type="range" id="e-p" min="${m.price}" max="${m.price*3}" step="5" value="${p}"></div><div><label for="e-a">Firma</label><select id="e-a">${opt('','Nessuna firma','')}${R.map(x=>opt(x.n,`${x.n}${x.best?`, miglior posto ${x.best}°`:''}`,'')).join('')}</select><small class="mut">${R.length?'La firma costa il 6% degli incassi.':'Per la firma serve un atleta: si ingaggia in Gare.'}</small></div><div id="e-o" class="stackv" style="gap:6px"></div><div class="row"><button class="bt p" id="e-ok">Avvia la serie</button><button class="bt" id="dn">Annulla</button></div></div>`;
  const up=()=>{$('#e-o').innerHTML=est();const k=edCost(m,n);$('#e-ok').disabled=G.cash<k.fix+k.one*n};up();
  $('#e-n').oninput=e=>{n=clamp(Math.round(+e.target.value||20),20,3000);up()};$('#e-p').oninput=e=>{p=+e.target.value;$('#e-po').textContent=eu(p);up()};$('#e-a').onchange=e=>{a=e.target.value;up()};$('#e-c').oninput=e=>{c=e.target.value;$('#e-th').innerHTML=edThumb(m,c)};
  $('#dn').onclick=()=>d.close();$('#e-ok').onclick=()=>{const e=startEd(m,n,p,who(),c);if(!e)return;d.close();snack(`${n} paia numerate in lavorazione: escono tra due mesi`);render()};
  if(!d.open)d.showModal();
}
function vColl(){
  if(!G.models.length)return `<main class="w stackv"><h1>Collezione</h1><p>Ancora nessun prodotto.</p><div>${bt('tab','Apri l\'atelier','atelier','p')}</div></main>`;
  return `<main class="w"><h1 style="margin-bottom:6px">Collezione</h1><p style="margin-bottom:12px">Rinnovare un prodotto lo rende fresco, ma può riuscire meglio o peggio.</p>${edBox()}${G.models.slice().reverse().map(m=>{const l=m.st==='vendita',mc=mouldCost(m),k=kind(m),v=vote(m),race=SEG[m.seg].race,e=estVote(m),[pa,pb,ps]=PRG(m),rf=owned('graf')?0:8000;return `<article class="card ${k}">${thumb(m)}<div class="stackv"><div class="row" style="justify-content:space-between"><div><h3>${esc(m.name)}</h3><span class="mut">${KIND[k].n}, ${SEG[m.seg].n.toLowerCase()}, ${ST[m.st].toLowerCase()}${m.st==='prototipo'?`, pronto tra ${m.due} ${m.due>1?'mesi':'mese'}`:''}${m.hom?', omologato '+m.hom.join(' e '):''}${m.rank?`, ${m.rank}° al test dell'anno`:''}${m.ry0?', versione '+(+m.ry0):''}</span></div><div class="row"><span class="big" style="font-size:24px">${v?v1(v):v1(clamp(e-.6,1,10))+'–'+v1(clamp(e+.6,1,10))}</span><span class="sm mut">${v?'voto dalle prove'+(m.vy?' del '+(+m.vy):''):m.vy?'stima, voti scaduti':'stima, mai provato'}</span></div></div>
  ${m.st==='pronto'?`<div class="stackv" style="gap:4px">${feedback(m).map(x=>`<p>${x}</p>`).join('')}</div>`:''}
  ${l?`<div class="kpis"><div><b>${nf(m.stock)}</b><br><small>in magazzino</small></div><div><b>${nf(m.sold)}</b><br><small>venduti in totale</small></div><div><b>${nf(yearly(m))}</b><br><small>richiesta annua stimata</small></div><div><b>${m.made?Math.round(m.q)+'/100':'n.d.'}</b><br><small>qualità costruttiva</small></div><div><b>${pc(m.nov)}</b><br><small>freschezza</small></div></div><div style="max-width:460px"><label for="pr-${m.id}">Prezzo al pubblico<span class="v" id="po-${m.id}">${eu(m.price)}</span></label><input type="range" id="pr-${m.id}" data-pr="${m.id}" min="${pa}" max="${pb}" step="${ps}" value="${m.price}"></div>`:''}
  ${l?szTable(m):''}
  ${l&&(m.hs||[]).length>1?`<details><summary>Andamento negli anni</summary>${hist2([{n:m.name,me:1,h:m.hs}])}</details>`:''}
  <div class="row">${m.st==='pronto'?bt('launch',`Lancia sul mercato, stampi ${eu(mc)}`,m.id,'p',poor(mc)):''}${m.st==='bozza'?bt('edit','Continua il progetto',m.id,'p')+bt('vero','Confronta con i veri',m.id):bt('edit','Vedi il progetto',m.id)}${['pronto','vendita'].includes(m.st)?bt('totest','Fallo provare',m.id):''}${l?bt('renew',`Collezione ${mIdx()>9?yr()+1:yr()}, ${eu(renewCost(m))}`,m.id,'',m.rn?'Pronta tra '+m.rn+(m.rn>1?' mesi':' mese'):!canRenew(m)?'Si rinnova una volta all\'anno':poor(renewCost(m))):''}</div>
  ${m.st==='bozza'?'':`<details><summary>Altre azioni</summary><div class="row" style="padding-top:6px">${['pronto','vendita'].includes(m.st)?bt('adds','Aggiungi misure',m.id):''}${m.st!=='ritirato'?bt('vero','Confronta con i veri',m.id):''}${l?bt('edit2','Edizione limitata',m.id):''}${bt('clone','Nuova versione',m.id)}${l?bt('regfx','Nuova grafica, '+eu(rf),m.id,'',m.regfx?'Già in corso':poor(rf)):''}${l&&k==='ski'&&race&&!m.hom?bt('homol','Omologa FIS, 6.000 €',m.id,'',fisAny(m).length?poor(6000):'Non rispetta le regole FIS: controlla Costi e prototipo'):''}${m.stock?bt('dump',`Svendi il magazzino, ${eu(m.stock*exVat(m.price)*.34)}`,m.id):''}${l?bt('retire','Togli dal catalogo',m.id):''}</div></details>`}</div></article>`}).join('')}</main>`;
}

/* Storia di voto e prezzo: due grafici separati, la stessa scala di anni */
function hist2(S){
  S=S.map(x=>({...x,h:(x.h||[]).map(q=>q.map(Number)).filter(q=>q.every(Number.isFinite))})).filter(x=>x.h.length);if(!S.length)return '';
  const ys=[...new Set(S.flatMap(x=>x.h.map(q=>q[0])))].sort((a,b)=>a-b);if(ys.length<2)return '<p class="mut">Il grafico parte dalla seconda estate di dati.</p>';
  const W=360,H=170,L=46,R=14,T=14,Bt=26,X=y=>L+(y-ys[0])/(ys[ys.length-1]-ys[0])*(W-L-R);
  const one=(t,i,f,d)=>{const v=S.flatMap(x=>x.h.map(q=>q[i]/d));let a=Math.min(...v),b=Math.max(...v);const pad=Math.max((b-a)*.18,b*.03);a-=pad;b+=pad;const Y=v=>T+(b-v)/(b-a)*(H-T-Bt),st=Math.ceil(ys.length/6);
    const read=y=>`${y}: `+S.map(x=>{const q=x.h.find(q=>q[0]===y);return q?x.n+' '+f(q[i]/d):''}).filter(Boolean).join(', ');
    return `<figure style="margin:0"><figcaption><b>${t}</b></figcaption><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(t+', '+ys.map(read).join('; '))}" style="width:100%;display:block">${[a+pad,b-pad].map(v=>`<line x1="${L}" x2="${W-R}" y1="${Y(v)}" y2="${Y(v)}" stroke="var(--line)"/><text x="${L-6}" y="${Y(v)+4}" text-anchor="end" font-size="12" fill="var(--mut)">${f(v)}</text>`).join('')}${ys.map((y,j)=>j%st?'':`<text x="${X(y)}" y="${H-7}" text-anchor="middle" font-size="12" fill="var(--mut)">${y}</text>`).join('')}
    ${S.map(x=>`<polyline points="${x.h.map(q=>X(q[0]).toFixed(1)+','+Y(q[i]/d).toFixed(1)).join(' ')}" fill="none" stroke="${x.me?'var(--b)':'var(--ink)'}" stroke-width="2" ${x.me?'':'stroke-dasharray="6 4"'}/>${x.h.map(q=>`<circle cx="${X(q[0])}" cy="${Y(q[i]/d)}" r="4" fill="${x.me?'var(--b)':'var(--ink)'}" stroke="var(--bg)" stroke-width="2"/>`).join('')}`).join('')}
    ${ys.map((y,j)=>{const w=(W-L-R)/(ys.length-1);return `<rect x="${X(y)-w/2}" y="0" width="${w}" height="${H}" fill="transparent" data-read="${esc(read(y))}"><title>${esc(read(y))}</title></rect>`}).join('')}</svg><output class="sm mut" style="display:block;min-height:3em">${esc(read(ys[ys.length-1]))}</output></figure>`};
  return `${S.length>1?`<div class="row sm">${S.map(x=>`<span class="row" style="gap:7px"><svg width="26" height="8" aria-hidden="true"><line x1="0" x2="26" y1="4" y2="4" stroke="${x.me?'var(--b)':'var(--ink)'}" stroke-width="2" ${x.me?'':'stroke-dasharray="6 4"'}/></svg>${esc(x.n)}</span>`).join('')}</div>`:''}<div class="g2 eq" style="gap:8px 24px">${one('Voto',1,v1,10)}${one('Prezzo in euro',2,x=>nf(Math.round(x)),1)}</div>`;
}
const compH=c=>{const h=(G.hs||{})[c.id];if(!h)return [];const o=[];for(let i=1;i<h.length;i+=2)o.push([+h[0]+(i-1)/2,h[i],h[i+1]]);return o};

/* Prove */
const inCountry=r=>RESORT.filter(z=>z[2]===r), schoolsOf=r=>SCHOOL.filter(s=>RZ[s[2]][2]===r);
function vProve(){
  const l=G.models.filter(m=>m.st==='pronto'||m.st==='vendita');if(l.length&&!l.some(m=>m.id===+U.tm))U.tm=l[0].id;const m=model(U.tm),T=TEST[U.tk],op=keys(G.open);if(!G.open[U.tr])U.tr=G.co.hq;
  const pl=U.tk==='resort'?inCountry(U.tr):U.tk==='school'?schoolsOf(U.tr):null;if(pl&&!pl.some(z=>z[0]===U.tz))U.tz=pl[0]?pl[0][0]:'';if(!pl)U.tz='';
  const n=clamp(Math.round(+U.tn||T.min),T.min,200),zz=U.tk==='school'&&U.tz?SC[U.tz][2]:U.tz,c=m&&testCost(U.tk,m,n,U.tr,U.tz),cold=pl&&U.tz&&!snowNow(U.tr,zz),no=!m?'Serve un prototipo pronto':pl&&!U.tz?'Nessuna località disponibile in questo paese':cold?'Qui ora non c\'è neve: scegli un ghiacciaio sopra i 3.000 m, l\'altro emisfero o aspetta novembre':G.te.some(t=>t.m===m.id&&t.k===U.tk&&t.z===U.tz&&t.r===U.tr)?'Prova già in corso':poor(c.fee+c.pre);
  return `<main class="w stackv" style="gap:18px"><div class="stackv"><h1>Prove</h1><p>Dopo un mese ricevi voti da 1 a 10, che pesano su preordini, negozi e notorietà.</p></div>
  ${l.length?`<section class="stackv"><h2>Organizza una prova</h2><div class="opts">${keys(TEST).map(k=>`<button class="opt" data-a="uset" data-k="tk" data-v="${k}" aria-pressed="${U.tk===k}"><b>${TEST[k].n}</b><small>${TEST[k].d}</small><i>Da ${TEST[k].min} paia, circa ${nf(TEST[k].ppl*TEST[k].min)} giudizi</i></button>`).join('')}</div>
  <div class="g2 eq" style="gap:8px 22px"><div><label for="q-tm">Prodotto</label><select id="q-tm" data-u="tm">${l.map(x=>opt(x.id,`${x.name}, ${SEG[x.seg].n.toLowerCase()}`,U.tm)).join('')}</select></div>${U.tk==='tech'?'':`<div><label for="q-tr">Paese</label><select id="q-tr" data-u="tr">${op.map(r=>opt(r,REG[r].n,U.tr)).join('')}</select></div>`}
  ${pl&&pl.length?`<div><label for="q-tz">${U.tk==='school'?'Scuola di sci':'Comprensorio'}</label><select id="q-tz" data-u="tz">${(U.tk==='school'?pl.map(s=>[s[0],schName(s)]):pl.slice(0,400).map(z=>[z[0],`${z[1]}, ${nf(z[4])} km, quota ${nf(z[7])} m`])).map(([v,t])=>opt(v,t,U.tz)).join('')}</select></div>`:''}<div><label for="q-tn">Paia da consegnare</label><input type="number" id="q-tn" data-u="tn" min="${T.min}" max="200" value="${n}"></div></div>
  <div class="row">${bt('test',`Avvia la prova, ${m?eu(c.fee+c.pre):''}`,'','p',no)}${why(no)}${!no&&c.pre?'<small class="mut">Comprende la costruzione dei campioni fuori produzione.</small>':''}</div></section>`:`<p>Ordina un prototipo dall'atelier: appena è pronto puoi farlo provare.</p>`}
  ${G.te.length?`<section class="stackv"><h2>In corso</h2>${G.te.map(t=>`<p><b>${esc(model(t.m)?.name||'')}</b>: ${TEST[t.k].n.toLowerCase()}${t.z?', '+esc(plName(t.k,t.z)):''}, ${t.n} paia. Voti alla fine del prossimo mese.</p>`).join('')}</section>`:''}
  ${G.tr.length?`<section class="stackv"><h2>Voti ricevuti</h2><div class="opts" style="grid-template-columns:repeat(auto-fill,minmax(min(100%,340px),1fr))">${G.tr.slice(0,24).map(t=>`<article class="pan stackv" style="gap:10px"><div class="row" style="justify-content:space-between;flex-wrap:nowrap"><div><h3>${esc(t.nm)}</h3><small class="mut">${TEST[t.k].n}${t.z?', '+esc(plName(t.k,t.z)):''}. ${dateS(t.t)}, ${t.n} tester.</small></div><span class="big ${t.tot>=7?'good':'bad'}" style="font-size:26px">${v1(t.tot)}</span></div>${Object.entries(t.vo).sort((a,b)=>b[1]-a[1]).map(([q,v])=>bar(Object.fromEntries(ATTRS[SEG[t.seg].k])[q],v,v1(v),10,1,40)).join('')}${bar('Qualità costruttiva',t.qual,v1(t.qual),10,0,40)}${bar('Prezzo',t.cost,v1(t.cost),10,0,40)}${bar('Grafica',t.look,v1(t.look),10,0,40)}<p>${t.tx.map(esc).join('. ')}.</p><b>${pc(t.buy)} lo comprerebbe</b></article>`).join('')}</div><small class="mut">Giudizi simulati. Località e scuole sono reali, ma non c'entrano con il gioco.</small></section>`:''}</main>`;
}

/* Fabbrica */
const MN={cnc:'Fresatura anime',press:'Presse',fin:'Soletta e lamine',pri:'Stampa',inj:'Iniezione',lin:'Scarpette',rif:'Rifinitura',ass:'Montaggio',tub:'Tubi',gra:'Verniciatura',gri:'Impugnature',pol:'Montaggio'};
function capBox(){const c=capacity(),line=(n,need,cap,lim)=>`<div class="bar" style="grid-template-columns:minmax(0,1fr) 150px"><span>${n}${lim?' (limite attuale)':''}</span><b>${nf(need)} di ${nf(cap)}</b><div class="tr"><i style="width:${Math.min(100,need/Math.max(1,cap)*100)}%;${need>cap?'background:var(--bad)':''}"></i></div></div>`;
  return `<div class="stackv" style="gap:8px">${line('Operai, in paia di sci equivalenti',c.opNeed,c.op)}${keys(KIND).filter(k=>c.k[k].min||c.k[k].need).map(k=>`<b>${KIND[k].n}</b>${keys(c.k[k].c).map(x=>line(MN[x],c.k[k].need,c.k[k].c[x],x===c.k[k].neck)).join('')}`).join('')}</div>`}
const machCost=k=>MACH[k].c, machBack=k=>{const t=sum(G.assets.filter(a=>a.k===k),netA);return G.mach[k]?t/G.mach[k]*.7:0};
/* Trasloco: confronto fra la sede di oggi e quella nuova, costi e mesi di fermo */
const spec=z=>keys(z.b).map(k=>KIND[k].n.toLowerCase()+' +'+z.b[k]).join(', ')||'nessuna';
const movNote=()=>G.mv?`<p class="bad"><b>Trasloco in corso verso ${siteOf(G.mv).n}, ${REG[G.mv.hq].n}.</b> La fabbrica è ferma ancora per ${G.mv.left} ${G.mv.left>1?'mesi':'mese'}; i terzisti lavorano.</p>`:G.rd>G.t?`<p class="mut">Rodaggio dopo il trasloco: qualità −3 ancora per ${G.rd-G.t} ${G.rd-G.t>1?'mesi':'mese'}.</p>`:'';
function movBox(){
  if(G.mv)return '';const hq=placeOk(U.mq,'')?U.mq:G.co.hq,pl=placeOk(hq,U.mp)?U.mp||'':'',a=siteOf(G.co),b=siteOf({hq,pl}),same=hq===G.co.hq&&pl===(G.co.pl||''),q=moveQ(hq,pl),A=home(),R=REG[hq],dz=hq===G.co.hq||A.bloc===R.bloc?'come ora':A.bloc==='eu'?'si esce dalla dogana europea':R.bloc==='eu'?'si entra nella dogana europea':'cambia area doganale';
  return `<details ${U.dmv?'open':''} data-dt="dmv" id="mvb"><summary>Trasferisci la fabbrica</summary><div class="stackv"><div class="g2 eq" style="gap:8px 22px"><div><label for="v-hq">Paese</label>${hqSel('v-hq',hq)}</div><div><label for="v-pl">Zona</label>${plSel('v-pl',hq,pl)}</div></div>
  ${same?'<p class="mut">La fabbrica è già qui: scegli un altro posto.</p>':`<p>${b.d}</p>${tbl(['','Oggi','Dopo'],[['Salari','×'+nf(a.wage,2),'×'+nf(b.wage,2)],['Qualità',sgn(a.q),sgn(b.q)],['Specialità',spec(a),spec(b)],['Imposte sugli utili',pc(A.tax),pc(R.tax)],['Dazi e trasporti','',dz]].map(r=>`<tr><td><b>${r[0]}</b></td><td>${r[1]}</td><td>${r[2]}</td></tr>`),'')}
  <p>Costa <b>${eu(q.tot)}</b>: ${eu(q.kit)} per i macchinari, ${eu(q.people)} per il personale${q.stock?`, ${eu(q.stock)} per il magazzino`:''}${q.open?`, ${eu(q.open)} per aprire il mercato`:''}. La fabbrica resta ferma ${q.m} mesi, poi ${RODA} mesi di rodaggio con qualità −3. ${Math.abs(q.save)<50?'Le paghe restano uguali.':q.save>0?`Sulle paghe risparmi ${eu(q.save)} al mese: ti ripaghi in circa ${nf(Math.ceil(q.tot/q.save))} mesi, senza contare la produzione persa.`:`Le paghe salgono di ${eu(-q.save)} al mese.`}</p>
  <div class="row">${bt('move','Trasferisci, '+eu(q.tot),'','p',poor(q.tot))}</div><small class="mut">Conviene in inverno, quando la fabbrica lavora meno. I terzisti continuano a produrre.</small>`}</div></details>`;
}
function vFab(){
  const l=live(),ord=id=>sum(G.orders.filter(o=>o.m===id),o=>o.q-o.s);
  return `<main class="w stackv" style="gap:14px"><h1>Fabbrica</h1>${chips('fb',[['pro','Produzione'],['mac','Macchinari'],['sq','Squadra e sede']],U.fb||'pro')}${movNote()}${U.fb==='mac'||U.fb==='sq'?'':`<div class="g2"><section class="stackv"><h2>Piano di produzione</h2>${l.length?`${tbl(['Prodotto','#Magazzino','#Da consegnare','#Richiesta annua','Paia al mese in fabbrica','Paia al mese da terzista'],l.map(m=>`<tr><td><b>${esc(m.name)}</b><br><small class="mut">${KIND[kind(m)].n}, ${eu(unitCost(m).tot)} di materiali, ${eu(outCost(m))} dal terzista</small></td><td class="n">${nf(m.stock)}</td><td class="n">${nf(ord(m.id))}</td><td class="n">${nf(yearly(m))}</td><td><input type="number" id="pl-${m.id}" data-plan="${m.id}" min="0" max="50000" value="${m.plan}" aria-label="Paia al mese di ${esc(m.name)}"></td><td><input type="number" id="ot-${m.id}" data-out="${m.id}" min="0" max="50000" value="${m.out}" aria-label="Paia al mese da terzista di ${esc(m.name)}"></td></tr>`))}<small class="mut">Il piano si ripete ogni mese. Il terzista costa di più, con qualità media.</small>`:'<p>Lancia un prodotto dalla Collezione per poterlo produrre.</p>'}</section>
  <section class="stackv"><h2>Capacità mensile</h2><div id="cap">${capBox()}</div><label class="row" style="flex-wrap:nowrap"><input type="checkbox" id="lim" ${G.lim===0?'':'checked'} style="width:22px;height:22px;flex:none"> Accetta solo i preordini che la fabbrica può consegnare</label><label class="row" style="flex-wrap:nowrap;align-items:flex-start"><input type="checkbox" id="ct" ${G.ct?'checked':''} style="width:22px;height:22px;flex:none"><span>Lavoro conto terzi<br><small class="mut" style="font-weight:400">Operai e macchine liberi rendono circa ${CTR} € a paio.${G.last&&G.last.oth&&G.last.oth['Lavoro conto terzi']?' Il mese scorso '+eu(G.last.oth['Lavoro conto terzi'])+'.':''}</small></span></label></section></div>
  ${l.length?`<section class="stackv"><h2>Produzione per misura</h2><div id="zbox" class="stackv">${zBox()}</div></section>`:''}`}
  ${U.fb==='mac'?`<section class="stackv">${keys(KIND).map(k=>`<h3>${KIND[k].n}</h3><div class="opts mac">${keys(MACH).filter(x=>MACH[x].k===k).map(x=>`<div class="opt"><b>${G.mach[x]} × ${MACH[x].n}</b><small>${MACH[x].d} ${nf(MACH[x].cap)} paia al mese ciascuna.</small><div class="row">${bt('mach','Compra, '+eu(machCost(x)),x,'p',poor(machCost(x)))}${G.mach[x]?bt('msell','Vendi',x):''}</div></div>`).join('')}</div>`).join('')}<small class="mut">Servono tutte le macchine del gruppo, oppure il terzista.</small></section>`:''}
  ${U.fb==='sq'?`<section class="stackv"><h2>Sede</h2><p>${siteOf(G.co).n}, ${home().n}: salari ×${nf(siteOf(G.co).wage,2)}, qualità ${sgn(siteOf(G.co).q)}.</p>${movBox()}<h2>Squadra</h2><div class="opts">${keys(STAFF).map(k=>`<div class="opt"><b>${G.staff[k]} ${STAFF[k].n.toLowerCase()}</b><small>${STAFF[k].d}. ${eu(wage(k))} al mese.</small><div class="row"><button class="bt" data-a="staff" data-k="${k}" data-v="-1" aria-label="Riduci ${STAFF[k].n}" ${G.staff[k]<1?'disabled':''}>−1</button><button class="bt" data-a="staff" data-k="${k}" data-v="1" aria-label="Assumi ${STAFF[k].n}">+1</button><button class="bt" data-a="staff" data-k="${k}" data-v="5" aria-label="Assumi 5 ${STAFF[k].n}">+5</button></div></div>`).join('')}</div><small class="mut">Assumere: 1.500 € a persona. Ridurre: due mensilità.${G.diff==='garage'?' Il primo progettista sei tu e non prendi stipendio.':''}</small></section>
  <section class="stackv"><h2>Fornitori</h2><div class="opts">${keys(SUPP).map(k=>`<button class="opt" data-a="supp" data-v="${k}" aria-pressed="${G.supp===k}"><b>${SUPP[k].n}</b><small>${SUPP[k].d}</small></button>`).join('')}</div></section>`:''}</main>`;
}

/* Negozi di proprietà */
function stBox(){
  const l=G.st||[],rs=keys(G.open).sort((a,b)=>REG[b].s-REG[a].s),r=G.open[U.sr2]?U.sr2:G.open[G.co.hq]?G.co.hq:rs[0],Z=resOf(r).filter(z=>!l.some(s=>s.z===z[0]));U.sr2=r;if(!Z.some(z=>z[0]===U.sz2))U.sz2=Z.length?Z[0][0]:'';
  const full=l.filter(s=>s.r===r).length>=stMax(r),est=k=>{const s={k,r,z:k==='sta'?U.sz2:''},old=G.st;G.st=[...l,s];const y=stYear(s),g=stGoods(s),mg=g.length?sum(g,m=>exVat(m.price,r)*(k==='out'?.62:1)-(m.av||unitCost(m).tot))/g.length:0;G.st=old;return {s,y,c:stCost(s),f:stFit(s),be:mg>0?stCost(s)*12/mg:0,g:g.length}};
  return `<section class="stackv"><h2>Negozi di proprietà</h2><p>Vendi a prezzo pieno, ma paghi affitto e commessi tutto l'anno.</p>
  ${l.length?tbl(['Negozio','#Visite all\'anno','#Paia, mese scorso','#Spese al mese','#Utile, mese scorso','#Utile dall\'apertura',''],l.map(s=>`<tr><td data-l="Negozio"><b>${esc(stName(s))}</b><br><small class="mut">${STK[s.k].n}, ${REG[s.r].n}</small></td><td class="n" data-l="Visite l'anno">${nf(stVis(s))}</td><td class="n" data-l="Paia">${nf(s.u1)}</td><td class="n" data-l="Spese">${eu(stCost(s))}</td><td class="n ${s.p1<0?'bad':'good'}" data-l="Utile mese">${eu(s.p1)}</td><td class="n ${s.mg<0?'bad':'good'}" data-l="Utile totale">${eu(s.mg)}</td><td>${bt('stclose','Chiudi',s.id)}</td></tr>`)):''}
  <h3>Aprine uno</h3><div class="g2 eq" style="gap:8px 22px"><div><label for="q-st">Paese</label><select id="q-st" data-u="sr2">${rs.map(x=>opt(x,REG[x].n,r)).join('')}</select></div>${Z.length?`<div><label for="q-sz">Comprensorio per la boutique</label><select id="q-sz" data-u="sz2">${Z.map(z=>opt(z[0],z[1],U.sz2)).join('')}</select></div>`:''}</div>
  <div class="opts" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,270px),1fr))">${keys(STK).filter(k=>k!=='sta'||Z.length).map(k=>{const e=est(k);return `<div class="opt"><b>${STK[k].n}</b><small>${STK[k].d}</small><small>${nf(stVis(e.s))} visite all'anno, ${eu(e.c)} di spese al mese.</small><small>${e.g?`Venderebbe circa <b>${nf(e.y)}</b> paia all'anno. ${e.be?`Per andare in pari ne servono ${nf(e.be)}.`:''}`:k==='out'?'Non hai prodotti vecchi da vendere.':'Non hai ancora prodotti da vendere.'}</small><div class="row">${bt('stopen','Apri, '+eu(e.f),k,'p',full?`Massimo ${stMax(r)} negozi in questo paese`:poor(e.f))}</div></div>`}).join('')}</div>
  <small class="mut">Perdi il 3% dei negozianti del paese. Visite e costi sono stime.</small></section>`;
}
/* Mercati */
function vMerc(){
  const mt=U.mt||'pae';
  const l=live(),rs=U.mz==='ap'?keys(G.open):U.mz==='tu'?keys(REG):CONT[U.mz]||keys(REG);
  return `<main class="w stackv" style="gap:14px"><h1>Mercati</h1>${chips('mt',[['pae','Paesi'],['pub','Pubblicità'],['neg','Condizioni e negozi']],mt)}
  ${G.offers.length||G.deals.length?`<section class="stackv"><h2>Forniture</h2><div class="opts" style="grid-template-columns:repeat(auto-fill,minmax(min(100%,300px),1fr))">${G.offers.map(o=>{const c=l.filter(m=>m.seg===o.seg&&perf(m).a.dur>=o.dur);return `<div class="opt"><b>${o.who}, ${REG[o.r].n}</b><small>${o.n} paia di ${KIND[SEG[o.seg].k].n.toLowerCase()} ${SEG[o.seg].n.toLowerCase()} a ${eu(o.p)}, durata minima ${o.dur}. Consegna entro ${dateS(o.due)}.</small><div class="row">${c.map(m=>`<button class="bt p" data-a="offer" data-k="${o.id}" data-v="${m.id}">Accetta con ${esc(m.name)}</button>`).join('')||'<small class="bad">Nessun prodotto adatto in catalogo</small>'}</div></div>`}).join('')}${G.deals.map(d=>`<div class="opt"><b>Accettata: ${d.n} paia di ${esc(model(d.m)?.name||'')}</b><small>${d.who}, ${REG[d.r].n}. Parte da sola quando il magazzino basta, entro ${dateS(d.due)}.</small></div>`).join('')}</div></section>`:''}
  ${mt!=='pae'?'':`<section class="stackv"><h2>${keys(REG).length} paesi</h2>${chips('mz',[['ap','Aperti'],...keys(CONT).map(k=>[k,k]),['tu','Tutti']],U.mz)}${tbl(['Paese','#Sci all\'anno','#Notorietà','#Negozi','#Tua richiesta annua','Condizioni','Preferenze',''],rs.slice().sort((a,b)=>REG[b].s-REG[a].s).map(r=>{const R=REG[r],o=G.open[r],du=home().bloc===R.bloc?0:R.du;return `<tr class="${o?'me':''}"><td><b>${R.n}</b>${R.south?'<br><small>Stagione da maggio a settembre</small>':''}</td><td class="n">${nf(Math.round(KIND.ski.base*R.s/1e3)*1e3)}</td><td class="n">${o?pc(G.aware[r],1):''}</td><td class="n">${o?nf(G.dealers[r])+' di '+nf(R.max):''}</td><td class="n">${o?nf(sum(demand(r),x=>x.shop+x.on)):''}</td><td><small>IVA ${pc(R.vat,R.vat*100%1?1:0)}, ${du?'dazio '+pc(du):'nessun dazio'}${R.cur!=='EUR'?`, cambio ${nf((fxr(r)-1)*100,1)}%`:''}</small></td><td><small>${keys(R.f).filter(s=>R.f[s]>1.1).map(s=>SEG[s].n).join(', ')}</small></td><td>${o?'<small>Aperto</small>':bt('open','Apri, '+eu(R.open),r,'',poor(R.open))}</td></tr>`}))}<small class="mut">Mercato mondiale: circa 3,2 milioni di paia di sci (FESI). Quote per paese, aliquote e dazi sono stime.</small></section>`}
  ${mt!=='pub'?'':`<section class="stackv"><h2>Pubblicità al mese</h2><p>Ogni canale può parlare di tutto il marchio o di un solo prodotto: meno notorietà, più vendite di quel prodotto.</p><div class="opts" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,270px),1fr))">${keys(MKT).map(k=>`<div class="pan"><label for="mk-${k}">${MKT[k].n}<span class="v" id="mo-${k}">${eu(G.mk[k])}</span></label><input type="range" id="mk-${k}" data-mk="${k}" min="0" max="${k==='tv'?200000:100000}" step="500" value="${G.mk[k]}"><small class="mut">${MKT[k].d}</small><select data-mf="${k}" aria-label="Di che cosa parla: ${MKT[k].n}">${opt('','Tutto il marchio',(G.mf||{})[k]||'')}${keys(KIND).map(q=>opt(q,'Solo '+KIND[q].n.toLowerCase(),(G.mf||{})[k]||'')).join('')}</select></div>`).join('')}</div>${keys(KIND).some(q=>(G.mh||{})[q]>.004)?`<p class="sm">Spinta alle vendite: ${keys(KIND).filter(q=>G.mh[q]>.004).map(q=>`${KIND[q].n.toLowerCase()} <b>+${nf(ADH*100*G.mh[q],1)}%</b>`).join(', ')}.</p>`:''}
  <div class="row">${bt('fair','Stand alle fiere di settore, 22.000 €','','',G.fair===yr()?'Già prenotato per quest\'anno':mIdx()>2?'Si prenota tra gennaio e marzo':poor(22e3))}<span class="mut sm">${G.fair===yr()?'Prenotato: ':''}preordini di marzo +25%.</span></div></section>`}
  ${mt!=='neg'?'':`<section class="stackv"><h2>Condizioni ai negozi</h2><div class="g2 eq" style="gap:8px 22px"><div><label for="r-wh">Margine lasciato ai negozi<span class="v" id="o-wh">${pc(1-G.wh)}</span></label><input type="range" id="r-wh" data-wh="1" min="34" max="50" step="1" value="${Math.round((1-G.wh)*100)}"><small class="mut">Più margine, più ordini, ma incassi meno su ogni paio.</small></div><div class="stackv" style="gap:6px"><b>Pagamento dei negozi</b>${chips('dt',[[0,'30 giorni'],[1,'60 giorni'],[2,'90 giorni']],G.dt)}<small class="mut">Aspettare di più piace ai negozi e pesa sulla tua cassa.</small></div></div><label class="row" style="flex-wrap:nowrap"><input type="checkbox" id="hedge" ${G.hedge?'checked':''} style="width:22px;height:22px;flex:none"> Copri il rischio di cambio, 0,6% dei ricavi in valuta</label></section>
  ${stBox()}`}
  ${mt==='pae'&&G.orders.length?`<section class="stackv"><h2>Preordini dei negozi</h2>${tbl(['Prodotto','Paese','#Ordinati','#Consegnati'],G.orders.map(o=>`<tr><td>${esc(model(o.m)?.name||'')}</td><td>${REG[o.r].n}</td><td class="n">${nf(o.q)}</td><td class="n">${nf(o.s)}</td></tr>`))}</section>`:''}</main>`;
}

/* Sponsor */
const spFind=()=>{const q=U.sq.trim().toLowerCase();return U.sk==='r'?RESORT.filter(z=>(!U.sr||z[2]===U.sr)&&(!q||(z[1]+' '+z[3]).toLowerCase().includes(q))):SCHOOL.filter(s=>(!U.sr||RZ[s[2]][2]===U.sr)&&(!q||schName(s).toLowerCase().includes(q)))};
function spList(){
  const l=spFind(),n=(innerWidth<600?8:12)*U.pg;
  return `<p class="sm mut">${nf(l.length)} ${U.sk==='r'?'comprensori':'scuole'}</p>${tbl(U.sk==='r'?['Comprensorio','#Piste','#Impianti','#Quota','#Presenze stimate','#Costo annuo','']:['Scuola','Comprensorio','#Maestri stimati','#Costo annuo',''],l.slice(0,n).map(z=>{const R=U.sk==='r'?z:RZ[z[2]],c=spCost(U.sk,z[0],U.sl)*(U.sy>1?.9:1),has=G.sp.some(s=>s.k===U.sk&&s.z===z[0]),no=has?'Contratto attivo':!G.open[R[2]]?'Prima apri il mercato: '+REG[R[2]].n:poor(c/12),act=has?'<small class="good">Contratto attivo</small>':bt('spon','Sponsorizza',z[0],'p',no)+(no&&!has?'<br>'+why(no):'');
    return U.sk==='r'?`<tr class="${has?'me':''}"><td><b>${esc(z[1])}</b><br><small class="mut">${esc([z[3],REG[z[2]].n].filter(Boolean).join(', '))}</small></td><td class="n">${nf(z[4],z[4]<20?1:0)} km</td><td class="n">${nf(z[5])}</td><td class="n">${z[6]||z[7]?nf(z[6])+'–'+nf(z[7])+' m':'n.d.'}</td><td class="n">${nf(visits(z))}</td><td class="n">${eu(c)}</td><td>${act}</td></tr>`:`<tr class="${has?'me':''}"><td><b>${esc(schName(z))}</b></td><td>${esc(R[1])}, ${REG[R[2]].n}</td><td class="n">${teachers(z)}</td><td class="n">${eu(c)}</td><td>${act}</td></tr>`}))}${l.length>n?`<div>${bt('more','Mostra altri','')}</div>`:''}`;
}
function vSpon(){
  const cs=[...new Set(RESORT.map(z=>z[2]))].sort((a,b)=>REG[a].n.localeCompare(REG[b].n));
  return `<main class="w stackv" style="gap:18px"><div class="stackv"><h1>Sponsor</h1><p>${nf(RESORT.length)} comprensori e ${SCHOOL.length} scuole reali. Paghi ogni mese, rende in stagione.</p></div>
  ${G.sp.length?`<section class="stackv"><h2>I tuoi contratti</h2>${tbl(['Località','Tipo','#Al mese','Scadenza','Rinnovo',''],G.sp.map((s,i)=>`<tr><td><b>${esc(plName(s.k==='s'?'school':'r',s.z))}</b><br><small class="mut">${REG[spReg(s)].n}</small></td><td>${s.k==='s'?'Scuola di sci':SPL[s.l].n}</td><td class="n">${eu(spYear(s)/12)}</td><td>${dateS(s.end)}</td><td><label class="row" style="flex-wrap:nowrap"><input type="checkbox" data-auto="${i}" ${s.auto?'checked':''} style="width:22px;height:22px;flex:none"> Automatico</label></td><td>${bt('spend','Interrompi',i)}</td></tr>`))}</section>`:''}
  <section class="stackv"><h2>Nuovo accordo</h2>${chips('sk',[['r','Comprensori'],['s','Scuole di sci']],U.sk)}${U.sk==='r'?`<div class="opts">${SPL.map((s,i)=>`<button class="opt" data-a="uset" data-k="sl" data-v="${i}" aria-pressed="${+U.sl===i}"><b>${s.n}</b><small>${s.d}</small></button>`).join('')}</div>`:'<p>I maestri consigliano i tuoi prodotti agli allievi.</p>'}${chips('sy',[[1,'1 anno'],[3,'3 anni, −10%']],U.sy)}
  <div class="g2 eq" style="gap:8px 22px"><div><label for="q-sr">Paese</label><select id="q-sr" data-u="sr">${opt('','Tutti i paesi',U.sr)}${cs.map(r=>opt(r,REG[r].n+(G.open[r]?'':' (da aprire)'),U.sr)).join('')}</select></div><div><label for="q-sq">Cerca per nome o regione</label><input type="text" id="q-sq" value="${esc(U.sq)}"></div></div>
  <canvas id="map" role="img" aria-label="Mappa dei comprensori trovati" style="width:100%;height:clamp(200px,26vw,300px);background:var(--pan);border-radius:10px"></canvas><small class="mut">Ogni punto è un comprensorio. Tocca un punto per cercarlo.</small>
  <div id="spl" class="stackv">${spList()}</div>
  <small class="mut">Dati dei comprensori: © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap contributors</a>, <a href="https://openskimap.org" target="_blank" rel="noopener">OpenSkiMap.org</a>, licenza ODbL. Presenze e costi sono stime, nessun accordo reale.</small></section></main>`;
}
let MP=null;
function drawMap(){
  const c=$('#map');if(!c)return;const w=c.clientWidth,h=c.clientHeight,d=devicePixelRatio||1;c.width=w*d;c.height=h*d;const x=c.getContext('2d');x.scale(d,d);
  const l=(U.sk==='r'?spFind():[...new Set(spFind().map(s=>s[2]))].map(z=>RZ[z])).filter(z=>isFinite(z[8])&&isFinite(z[9]));if(!l.length){MP=null;return}
  let a=1/0,b=-1/0,e=1/0,f=-1/0;for(const z of l){a=Math.min(a,z[9]);b=Math.max(b,z[9]);e=Math.min(e,z[8]);f=Math.max(f,z[8])}const k=Math.cos((e+f)/2*Math.PI/180)||1,s=Math.min((w-36)/Math.max(.4,(b-a)*k),(h-36)/Math.max(.4,f-e)),X=z=>w/2+(z[9]-(a+b)/2)*k*s,Y=z=>h/2-(z[8]-(e+f)/2)*s,st=getComputedStyle(document.documentElement),mine=new Set(G.sp.map(q=>q.k==='r'?q.z:SC[q.z][2]));
  const probe=(v)=>{const i=document.createElement('i');i.style.color=v;document.body.append(i);const r=getComputedStyle(i).color;i.remove();return r},ink=probe('var(--ink)'),br=st.getPropertyValue('--b');
  for(const z of l){x.globalAlpha=.5;x.fillStyle=ink;x.beginPath();x.arc(X(z),Y(z),clamp(Math.sqrt(z[4])*.5,1.3,9),0,7);x.fill()}x.globalAlpha=1;for(const z of l)if(mine.has(z[0])){x.fillStyle=br;x.strokeStyle=ink;x.lineWidth=2;x.beginPath();x.arc(X(z),Y(z),9,0,7);x.fill();x.stroke()}
  MP=l.map(z=>[X(z),Y(z),z]);
}

/* Gare */
const GN={m:'uomini',w:'donne'}, brandN=b=>b==='me'?`<b>${esc(G.co.name)}</b>`:BRAND[b].n, monN=i=>MESI[(i+24)%12].toLowerCase();
const evs=a=>aEv(a).sort((p,q)=>aSk(a,q)-aSk(a,p)).map(e=>e===a.ev?`<b>${FIS[e].n}</b>`:`${FIS[e].n} ${aSk(a,e)}`).join(', ');
const lvl=a=>`<b>${a.sk}</b>${a.dk?` <small class="${a.dk>0?'good':'bad'}">${a.dk>0?'+':'−'}${Math.abs(a.dk)}</small>`:''}`;
const who=a=>`<b>${esc(a.n)}</b><br><small class="mut">${REG[a.c].n}, ${a.y} anni</small>`;
function gSquad(){
  const cost=sum(G.ath,a=>a.cost),st=a=>{const no=aEv(a).filter(e=>!raceSki(a,e)),s=raceSki(a);
    if(hurt(a))return `<span class="bad">Infortunio, torna a ${monN(a.inj%12)}</span>`;
    if(no.length===aEv(a).length)return '<span class="bad">Nessuno sci omologato</span>';
    return `${s?esc(s.name):''}${no.length?`<br><small class="mut">manca lo sci da ${no.map(e=>FIS[e].n.toLowerCase()).join(' e ')}</small>`:''}`};
  const mo=keys(G.open).map(c=>[c,(G.rm||{})[c]||0]).filter(x=>x[1]>.01).sort((a,b)=>b[1]-a[1]).slice(0,6);
  const mine=G.ath.slice().sort((a,b)=>b.sk-a.sk).map(a=>`<tr><td>${who(a)}</td><td>${evs(a)}</td><td class="n">${lvl(a)}</td><td>${st(a)}</td><td class="n">${nf(a.pts)}<br><small class="mut">${a.w?`${a.w} ${a.w>1?'vittorie':'vittoria'}`:a.best?`meglio ${a.best}°`:'mai in gara'}</small></td><td class="n">${eu(a.cost)}<br><small class="${a.exp?'bad':'mut'}">${a.exp?'scaduto':'fino al '+(+a.end)}</small></td><td><div class="row">${a.exp?bt('arenew',`Rinnova, ${eu(aAsk(a))}`,a.i,'p',aOk(a)?'':`Vuole un marchio con reputazione ${aNeed(a)}`):''}${bt('fire','Lascia',a.i)}</div></td></tr>`);
  const P=poolA().map(a=>`<tr><td>${who(a)}</td><td>${evs(a)}, ${GN[a.g]}</td><td class="n">${lvl(a)}</td><td>${hurt(a)?`<span class="bad">infortunio, torna a ${monN(a.inj%12)}</span>`:a.y<24&&a.pot>=84?'<span class="good">promessa</span>':a.y>31?'veterano':''}</td><td class="n">${nf(a.pts)}</td><td class="n">${eu(aAsk(a))}</td><td>${bt('hire','Ingaggia',a.i,'p',aOk(a)?'':`Vuole un marchio con reputazione ${aNeed(a)}`)}${aOk(a)?'':`<br><small class="mut">reputazione ${aNeed(a)}</small>`}</td></tr>`);
  return `<section class="stackv"><h2>La tua squadra</h2>${mine.length?tbl(['Atleta','Discipline','#Livello','Sci','#Punti','#All\'anno',''],mine)+`<small class="mut">${eu(cost)} all'anno. Premi: 3% per una vittoria, 1,5% e 1% per gli altri podi.</small>`:'<p>Nessun atleta. Servono uno sci omologato FIS e un atleta della disciplina.</p>'}</section>
  ${mo.length?`<section class="stackv"><h2>Vendite spinte dalle gare</h2><div class="kpis">${mo.map(([c,v])=>`<div><b>+${nf(v*100)}%</b><br>${REG[c].n}</div>`).join('')}</div><small class="mut">Articoli da gara. Pista e junior ne prendono il 70%, gli altri meno. L'effetto svanisce in pochi mesi.</small></section>`:''}
  <section class="stackv"><h2>Atleti disponibili</h2>${tbl(['Atleta','Discipline','#Livello','','#Punti','#All\'anno',''],P)}<small class="mut">${mIdx()>=3&&mIdx()<=8?'Fino a settembre trovi anche i campioni a fine contratto.':'A stagione iniziata restano i meno contesi: i campioni si liberano ad aprile.'} Contratti di circa due stagioni. Atleti inventati.</small></section>`;
}
function gCal(){
  const mi=mIdx(),y=mi<9?yr():yr()+1,run=[...new Set(G.cup.races.map(x=>CAL[x.q].mo))],next=RMO.find(m=>!run.includes(m)),mo=RMO.includes(+U.gm)&&U.gm!==undefined&&U.gm!==''?+U.gm:run.length&&(mi>2&&mi<9)?2:run.length?run[run.length-1]:next;
  const rows=CAL.map((s,q)=>[s,q]).filter(([s])=>s.mo===mo).sort((a,b)=>a[0].d-b[0].d).flatMap(([s,q])=>{const d=G.cup.races.filter(x=>x.q===q),L=d.length?d:s.e.map(ev=>({ev}));
    return L.map((x,i)=>`<tr class="${x.me&&x.me.some(z=>z[1]>0&&z[1]<4)?'me':''}"><td>${i?'':`<b>${s.v}</b><br><small class="mut">${REG[s.c].n}, ${GN[s.g]}</small>`}</td><td>${FIS[x.ev].n}</td><td>${x.x?'<span class="mut">annullata per il meteo</span>':x.p?x.p.map((z,k)=>`${k+1}. ${esc(z[0])} <small class="mut">${brandN(z[1])}</small>`).join('<br>'):'<span class="mut">da correre</span>'}</td><td>${(x.me||[]).map(z=>`${esc(z[0])} <b>${z[1]?z[1]+'°':'fuori'}</b>`).join('<br>')}</td></tr>`)});
  const B=G.cup.big&&G.cup.big.y===y?G.cup.big:null,E=BIG(y);
  return `<section class="stackv"><h2>Stagione ${y-1}/${String(y).slice(2)}</h2>${chips('gmo',RMO.map(m=>[m,MESI[m]]),mo)}
  ${mo===1&&E?`<div class="pan stackv"><h3>${E.n}</h3>${B?`<div class="g2 eq">${['m','w'].map(g=>`<div>${B.l.filter(x=>x.g===g).map(x=>`<p><b>${FIS[x.ev].n}, ${GN[g]}:</b> ${x.p.map((z,k)=>`${k+1}. ${esc(z[0])} <small class="mut">${brandN(z[1])}</small>`).join(', ')}</p>`).join('')}</div>`).join('')}</div>`:'<p>Medaglie in tutte e quattro le discipline: contano doppio per la fama, ma non danno punti.</p>'}</div>`:''}
  ${tbl(['Località','Gara','Podio','I tuoi'],rows)}<small class="mut">Località e gare del calendario FIS 2026/27, ripetute ogni stagione. Risultati simulati.</small></section>`;
}
function gRank(){
  const ev=EVK.includes(U.ge)?U.ge:'',cu=Object.entries(G.cup.b).sort((a,b)=>b[1]-a[1]),mx=cu.length?cu[0][1]:1;
  const L=g=>{const s=standing(g,ev).map((x,i)=>({...x,i})),l=s.filter(x=>x.i<10||x.a.b==='me');return `<div class="stackv"><h3>${g==='m'?'Uomini':'Donne'}</h3>${l.length?tbl(['#','Atleta','Sci','#Punti'],l.map(x=>`<tr class="${x.a.b==='me'?'me':''}"><td>${x.i+1}°</td><td><b>${esc(x.a.n)}</b> <small class="mut">${REG[x.a.c].n}</small></td><td>${brandN(x.a.b)}</td><td class="n">${nf(x.p)}</td></tr>`),''):'<p>La stagione parte a ottobre.</p>'}</div>`};
  return `<section class="stackv"><h2>Coppa del Mondo</h2>${chips('gev',[['','Generale'],...EVK.map(e=>[e,FIS[e].n])],ev)}<div class="g2 eq">${L('m')}${L('w')}</div></section>
  <section class="stackv"><h2>Coppa dei costruttori</h2><div class="g2 eq" style="gap:2px 24px">${cu.map(([k,v],i)=>bar(`${i+1}. ${brandN(k)}`,v,nf(v),mx,k==='me',60)).join('')||'<p>Ancora nessun punto.</p>'}</div><small class="mut">Somma dei punti di tutti gli atleti di un marchio, come nel gioco: non è una classifica reale.</small></section>`;
}
function gGold(){
  const w=G.cw||[],h=G.ath.filter(a=>(a.h||[]).length||a.md||a.tt);
  return `<section class="stackv"><h2>Albo d'oro</h2>${w.length?tbl(['Stagione','Costruttori','Coppa uomini','Coppa donne','Tu'],w.map(x=>`<tr class="${x.me===1?'me':''}"><td>${x.y-1}/${String(x.y).slice(2)}</td><td>${brandN(x.b)}</td>${['m','w'].map(g=>`<td>${x[g]?`${esc(x[g][0])} <small class="mut">${brandN(x[g][1])}</small>`:''}</td>`).join('')}<td>${x.me?x.me+'°':'senza punti'}</td></tr>`)):'<p>La prima stagione si chiude a marzo.</p>'}</section>
  ${h.length?`<section class="stackv"><h2>I tuoi atleti negli anni</h2>${tbl(['Atleta','Punti per stagione','#Vittorie','#Podi','Titoli'],h.map(a=>`<tr><td>${who(a)}</td><td>${(a.h||[]).map(x=>`${x[0]}: <b>${nf(x[1])}</b>`).join(', ')}</td><td class="n">${a.w}</td><td class="n">${a.pod}</td><td>${[a.tt&&`${a.tt} ${a.tt>1?'coppe':'coppa'}`,a.md&&`${sum(a.md,x=>x)} medaglie`].filter(Boolean).join(', ')}</td></tr>`))}</section>`:''}`;
}
function vGare(){
  const T={sq:['Squadra',gSquad],cal:['Calendario',gCal],cla:['Classifiche',gRank],oro:['Albo d\'oro',gGold]},t=T[U.gr]?U.gr:'sq',cu=Object.entries(G.cup.b).sort((a,b)=>b[1]-a[1]),me=cu.findIndex(x=>x[0]==='me')+1,run=new Set(G.cup.races.map(x=>CAL[x.q].mo)),mi=mIdx(),nx=mi>2&&mi<9?9:mi,s=CAL.filter(x=>x.mo===nx);
  return `<main class="w stackv" style="gap:16px"><div class="stackv"><h1>Reparto corse</h1><div class="kpis"><div><span class="big">${MESI[nx]}</span>${[...new Set(s.map(x=>x.v))].slice(0,3).join(', ')}</div><div><span class="big">${me?me+'°':'–'}</span>Coppa dei costruttori</div><div><span class="big">${G.ath.length}</span>Atleti sotto contratto</div><div><span class="big">${G.ath.filter(a=>hurt(a)).length}</span>Infortunati</div></div>${chips('gtab',keys(T).map(k=>[k,T[k][0]]),t)}</div>${T[t][1]()}</main>`;
}

/* Ricerca */
const vRic=()=>{const sp=labSpeed(),nv=`<main class="w stackv"><h1>Ricerca e sviluppo</h1>${chips('rt',[['tec','Tecnologie'],['mio','I tuoi componenti'+(diyL().length?` (${diyL().length})`:'')]],U.rt||'tec')}`;if(U.rt==='mio')return nv+(U.ds?dsView():dsList())+'</main>';return nv+`<p>${G.res?`In corso: <b>${TECH[G.res.id].n}</b>, circa ${Math.max(1,Math.ceil(G.res.left/sp))} mesi alla fine.`:'Il laboratorio è libero.'} Più progettisti, tempi più brevi.</p>${[...keys(KIND),''].map(q=>`<h2>${q?KIND[q].n:'Per tutti i prodotti'}</h2><div class="opts" style="grid-template-columns:repeat(auto-fill,minmax(min(100%,270px),1fr))">${keys(TECH).filter(k=>(TECH[k].k||'')===q).map(k=>{const t=TECH[k],d=G.tech[k],on=G.res&&G.res.id===k;return `<div class="opt" ${d?'style="border-color:var(--good)"':''}><b>${t.n}</b><small>${t.d}</small><i>${d?'<span class="good">Completata</span>':on?'In corso':`${eu(t.c)}, ${t.m} mesi`}</i>${d||on?'':`<div>${bt('res','Avvia',k,'p',G.res?'Una ricerca alla volta':t.req&&!G.tech[t.req]?'Prima serve: '+TECH[t.req].n:poor(t.c))}</div>`}</div>`}).join('')}</div>`).join('')}</main>`};

/* ---- Componenti progettati da te ---- */
const DNEW={build:'Altezza, spessore e materiale del fianchetto',core:'Due legni in percentuale, spessore e fibre',lam:'Titanal sopra e sotto, carbonio e tagli',damp:'Famiglia, lunghezza, durezza e posizione',base:'Peso molecolare, grafite e additivi',grind:'Disegno, profondità e passo',edge:'Larghezza, durezza e tagli',plate:'Montaggio, altezza, fori e pistone',bind:'Tipo, DIN, altezza e corsa elastica',prof:'Rocker in percentuale e ponte in mm',tail:'Altezza e rigidità',b_con:'Struttura, spessori e finestre',b_mat:'Miscela, durezza e carbonio',b_clo:'Ganci o BOA, leve e regolazione',b_lin:'Imbottitura, spessore e riscaldamento',b_sol:'Norma, altezza, gomma e inserti',b_wlk:'Escursione, blocco e comando',b_str:'Larghezza, elasticità e materiale',b_can:'Lati, gradi e blocco',p_mat:'Due materiali e spessore della parete',p_sha:'Curvatura, pieghe e sezione',p_adj:'Bloccaggio, sezioni ed escursione',p_gri:'Materiale, diametro e lunghezza',p_str:'Larghezza, imbottitura e sgancio',p_bas:'Forma, diametro e intercambiabilità',p_tip:'Materiale, lunghezza e attacco',p_gua:'Copertura e materiale'};
/* Viste utili per ogni tipo: p è il prodotto, i numeri sono le viste tecniche */
const DVIEW={build:[1],core:[1],lam:[1],damp:['p',0,1],base:[1,2],grind:[2],edge:[1,2],plate:['p',0],bind:['p',0],prof:[0],tail:['p',0],b_con:['p',0],b_str:['p',1],p_mat:[0],p_sha:['p',0],p_bas:['p',1]};
/* cambiando famiglia o tipo si riparte da misure sensate */
const DBASE={damp:{fa:Object.fromEntries(keys(DFAM).map(f=>[f,DFAM[f][1]]))},bind:{ti:{alp:'spx12',rot:'pivot',pin:'atk',ibr:'shift'}}};
/* Il modello su cui si prova: uno dei tuoi oppure un progetto tipo */
const dsMods=()=>G.models.filter(m=>kind(m)===kindOfPart(U.ds.k)&&m.st!=='ritirato');
function dsModel(){const l=dsMods(),m=l.find(m=>m.id===U.ds.m)||l[0];if(m)return m;const b=blank({ski:'am',boot:'bam',pole:'ppi'}[kindOfPart(U.ds.k)],'Prova');G.nid--;return b}
const dsPart=()=>{const o=U.ds.of&&diyL().find(x=>x.id===U.ds.of),a=o?Object.fromEntries(keys(o.adj).map(q=>[q,o.adj[q]*.5])):{};return diyMake(U.ds.k,U.ds.pr,{n:diyName(U.ds.n)||'Il tuo pezzo',adj:a})};
function dsDraw(){
  const k=U.ds.k,m=dsModel(),kd=kind(m);return withPart(k,dsPart(),m,x=>(DVIEW[k]||['p']).map(v=>{
    if(v!=='p')return `<figure><figcaption>${VIEWS[kd](x)[v][0]}</figcaption>${VIEWS[kd](x)[v][1]}</figure>`;
    if(kd==='boot')return `<figure class="bt1"><svg viewBox="20 -330 460 650" role="img" aria-label="Scarpone di prova">${bootG(x)}</svg></figure>`;
    const S=space(x),L=S.L;if(kd==='ski'){const h=S.H*2+16;return `<figure><svg viewBox="-10 ${-h/2} ${L+20} ${h}" role="img" aria-label="Sci di prova">${skiG(x)}</svg></figure>`}
    const t=poleTop(x),vb=['p_gri','p_str','p_gua'].includes(k)?`-70 ${-Math.max(t,90)} 560 ${Math.max(t,90)+165}`:['p_bas','p_tip'].includes(k)?`${L-420} -130 480 260`:`-60 ${-t} ${L+110} ${t+165}`;return `<figure class="pl1"><svg viewBox="${vb}" role="img" aria-label="Bastoncino di prova">${poleG(x)}</svg></figure>`}).join(''));
}
function dsCalc(){
  const {k,of}=U.ds,o=dsPart(),s=P(k,o.as),m=dsModel(),kd=kind(m),A=ATTRS[kd],sg=v=>(v>0?'+':v<0?'−':'')+nf(Math.abs(v),1),c=x=>(x.c||0)*(k==='bind'?.62:SCALE[kd]),g1=k==='bind'||k==='plate',gw=x=>kd==='ski'?skiWeight(x,dims(x,refLen(x))):kd==='boot'?bootWeight(x):poleWeight(x),wO=g1?o.g1:withPart(k,o,m,gw),wS=g1?s.g1||0:withPart(k,s,m,gw),b=of&&diyL().find(x=>x.id===of);
  const e0=estVote(m),r=withPart(k,o,m,x=>({v:estVote(x),c:unitCost(x).tot+laborC(x)})),c0=unitCost(m).tot+laborC(m),no=diyNo(k,U.ds.pr,b),mo=Math.max(1,Math.ceil(diyMon(k,b)/labSpeed())),own=diyP(m,k),L=A.filter(([q])=>o.m[q]||s.m[q]);
  return `<div><span class="big" style="font-size:28px">${v1(r.v)}</span> <b>su 10</b> <span class="${r.v-e0>.04?'good':r.v-e0<-.04?'bad':'mut'}">${Math.abs(r.v-e0)<.05?'come ora':sg(r.v-e0)}</span><br><span class="mut sm">Stima su ${esc(m.name)}, oggi con ${P(k,partId(m,k)).n}. Costo al paio ${eu(r.c)} (${r.c-c0>=0?'+':'−'}${nf(Math.abs(r.c-c0),Math.abs(r.c-c0)<10?1:0)} €).</span></div>
  <table class="cmpd"><thead><tr><th>Effetti</th><th class="n">Tuo</th><th class="n">${s.n}</th></tr></thead><tbody>${L.map(([q,n])=>{const a=o.m[q]||0,z=s.m[q]||0;return `<tr><td>${n}</td><td class="n"><b class="${a-z>.3?'good':a-z<-.3?'bad':''}">${sg(a)||0}</b></td><td class="n">${sg(z)||0}</td></tr>`}).join('')}<tr><td>${g1?'Peso':{ski:'Peso di uno sci',boot:'Peso di uno scarpone',pole:'Peso del paio'}[kd]}</td><td class="n"><b>${nf(wO)} g</b></td><td class="n">${nf(wS)} g</td></tr><tr><td>Costo al paio</td><td class="n"><b>${nf(c(o),1)} €</b></td><td class="n">${nf(c(s),1)} €</td></tr></tbody></table>
  <p class="sm">Sviluppo: <b>${eu(diyCost(k,b))}</b>, ${monT(mo)}. ${b?'La nuova versione può riuscire meglio o peggio della precedente.':'Il risultato può scostarsi un po\' dal progetto, in meglio o in peggio.'}</p>
  <div class="row">${bt('dgo',b?'Sviluppa la nuova versione':'Avvia lo sviluppo','','p',no)}${bt('dback',U.ds.back?'Torna all\'Atelier':'Annulla')}</div>${why(no)}`;
}
function dsView(){
  const D=U.ds,T=DIY[D.k],b=D.of&&diyL().find(x=>x.id===D.of),l=dsMods(),own=diyL().filter(x=>x.k===D.k);D.pr=normP(D.k,D.pr);
  const ctl=T.p.filter(q=>visP(D.k,q,D.pr)).map(q=>{if(q.o){const o=keys(q.o);return o.length>4?`<div><label for="d-${q.k}">${q.l}</label><select id="d-${q.k}" data-ds="${q.k}">${o.map(v=>opt(v,q.o[v],D.pr[q.k])).join('')}</select></div>`:`<div class="stackv" style="gap:4px"><b class="sm">${q.l}</b><div class="chips">${o.map(v=>`<button class="chip" data-a="dset" data-k="${q.k}" data-v="${v}" aria-pressed="${D.pr[q.k]===v}">${q.o[v]}</button>`).join('')}</div></div>`}const [a,z]=limP(q,D.pr);return rng('d_'+q.k,q.l,D.pr[q.k],a,z,q.s,v=>parV(q,v),'dp')}).join('');
  return `<div class="row" style="justify-content:space-between"><h2>${b?'Nuova versione di '+b.n:'Nuovo: '+PARTS[D.k].n.toLowerCase()}</h2></div>
  <div class="ds"><section class="stackv">${b?'':`<div class="g2 eq" style="gap:8px 16px"><div><label for="d-name">Nome</label><input type="text" id="d-name" maxlength="24" value="${esc(D.n||'')}" placeholder="${esc(PARTS[D.k].n)}"></div><div><label for="d-from">Parti da</label><select id="d-from"><option value="">Scegli una base</option>${own.map(x=>opt(x.id,x.n+' (tuo)','')).join('')}${keys(T.D).map(i=>opt(i,P(D.k,i).n,'')).join('')}</select></div></div>`}${ctl}</section>
  <section class="stackv">${l.length>1?`<div><label for="d-mod">Prova su</label><select id="d-mod">${l.map(m=>opt(m.id,m.name,dsModel().id)).join('')}</select></div>`:''}<div class="figs dsf" id="dsf">${dsDraw()}</div></section><aside class="pan stackv" id="dsc">${dsCalc()}</aside></div>`;
}
function dsList(){
  const k=KIND[U.dk]?U.dk:G.models.length?kind(cur()||G.models[0]):'ski',q=diyQ(),l=diyL().slice().reverse();
  return `<p>Progetta un pezzo tuo: scegli le misure, guarda il disegno, paga lo sviluppo. Poi lo trovi nell'Atelier, e i concorrenti non possono usarlo.</p>
  ${q.length?`<section class="stackv"><h2>In sviluppo</h2><div class="opts">${q.map(x=>`<div class="opt"><b>${x.n}${x.v>1?', versione '+x.v:''}</b><small>${PARTS[x.k].n}</small><i>Pronto tra ${diyWait(x)}</i></div>`).join('')}</div></section>`:''}
  ${l.length?`<section class="stackv"><h2>I tuoi componenti</h2><div class="opts" style="grid-template-columns:repeat(auto-fill,minmax(min(100%,270px),1fr))">${l.map(x=>{const o=P(x.k,x.id),u=diyUsed(x.id);return `<div class="opt"><b>${x.n}${x.v>1?', versione '+x.v:''}</b><small>${PARTS[x.k].n}. ${o.d}</small><i>${keys(o.m).sort((a,b)=>Math.abs(o.m[b])-Math.abs(o.m[a])).slice(0,4).map(q=>`${ATTRS[kindOfPart(x.k)].find(a=>a[0]===q)[1].toLowerCase()} ${o.m[q]>0?'+':'−'}${nf(Math.abs(o.m[q]),1)}`).join(', ')}</i><div class="row" style="margin-top:4px">${bt('dver','Nuova versione',x.id)}${bt('ddel','Elimina',x.id,'',u.length?'Usato da '+u[0].name:'')}</div></div>`}).join('')}</div></section>`:''}
  <section class="stackv"><h2>Che cosa progetti?</h2>${kindChips('dk',k)}<div class="opts">${diyKinds(k).map(t=>`<button class="opt" data-a="dnew" data-v="${t}"><b>${PARTS[t].n}</b><small>${DNEW[t]}</small><i>${eu(diyCost(t))}, ${monT(Math.max(1,Math.ceil(diyMon(t)/labSpeed())))}</i></button>`).join('')}</div></section>`;
}
const dsLive=()=>{$('#dsf').innerHTML=dsDraw();$('#dsc').innerHTML=dsCalc()};

/* Quote di mercato */
function vQuote(){
  const k=SEG[U.seg].k,sg=SEG[U.qg]&&SEG[U.qg].k===k?U.qg:'',cc=REG[U.qr]?U.qr:'',rs=U.qr==='ap'?keys(G.open):cc?[cc]:keys(REG),{o,size}=shares(rs,sg?[sg]:segsOf(k)),me=o.me/size,l=keys(o).filter(b=>b!=='oth'&&(b!=='me'||o.me>0)).sort((a,b)=>o[b]-o[a]),i=l.indexOf('me'),n=15*(U.qn||1),show=l.slice(0,n),q=G.qs[G.qs.length-1],pv=q&&!sg&&!cc&&U.qr!=='ap'?q[k]:null;
  if(i>=n)show.push('me');const mx=o[l[0]]||1,dl=b=>{if(!pv)return '';const d=(o[b]/size-(+pv[b]||0))*100;return Math.abs(d)<.05?'':` <small class="${d>0?'good':'bad'}">${d>0?'+':'−'}${nf(Math.abs(d),1)}</small>`};
  return `${kindChips('ck',k)}<div class="g2 eq" style="gap:8px 22px"><div><label for="q-qr">Dove</label><select id="q-qr" data-u="qr">${opt('','Tutto il mondo',U.qr)}${opt('ap','I tuoi paesi',U.qr)}${keys(REG).slice().sort((a,b)=>REG[a].n.localeCompare(REG[b].n)).map(r=>opt(r,REG[r].n,U.qr)).join('')}</select></div><div><label for="q-qg">Categoria</label><select id="q-qg" data-u="qg">${opt('','Tutte',sg)}${segsOf(k).map(s=>opt(s,SEG[s].n,sg)).join('')}</select></div></div>
  <p>${i>=0?`<b>${esc(G.co.name)} è ${i+1}° su ${l.length} marchi</b> con il ${pc(me,me<.1?1:0)}, circa ${nf(o.me)} paia all'anno.`:'Qui non vendi ancora nulla.'} Mercato totale: circa ${nf(Math.round(size/100)*100)} paia all'anno.</p>
  <div class="stackv" style="gap:10px;max-width:760px">${show.map(b=>{const m=b==='me',own=!m&&ctrl(b);return bar(`${l.indexOf(b)+1}. ${m?'<b>'+esc(G.co.name)+'</b>':BRAND[b].n}${own?' <small class="mut">controllato da te</small>':''}`,o[b],pc(o[b]/size,1)+dl(b),mx,m||own,110)}).join('')}</div>${l.length>n?`<div>${bt('qmore','Mostra altri marchi')}</div>`:''}
  <small class="mut">Altri marchi non presenti nel gioco: ${pc(o.oth/size)}. ${pv?`Il numero piccolo è la variazione in punti da agosto ${+q.y}. `:''}Quote simulate.</small>`;
}
/* Il modello vero più vicino al tuo per misure e prezzo */
function nearC(m,seg){
  const k=kind(m),d=k==='ski'?dims(m,refLen(m)):null,f=c=>Math.abs(cPrice(c)/m.price-1)*2+(k==='ski'?Math.abs(c.waist-m.waist)/4+Math.abs(c.R-d.R)/4:k==='boot'?Math.abs(c.last-m.last)/2+Math.min(...c.fl.map(x=>Math.abs(x-m.flex)))/12:c.s.p_mat===m.p_mat?0:1)-(c.v?.3:0)-(c.pv?.2:0);
  return CPS[seg].reduce((a,c)=>f(c)<f(a)?c:a,CPS[seg][0]);
}
/* Fianco a fianco: solo dati di misura, peso e prezzo */
function side(m,c){
  const k=kind(m),rows=[],D=(a,b,u,dg=0)=>{const x=a-b;return Math.abs(x)<Math.pow(10,-dg)/2?'uguale':(x>0?'+':'−')+nf(Math.abs(x),dg)+u},add=(n,a,b,df='')=>rows.push(`<tr><td data-l="Dato"><b>${n}</b></td><td class="n" data-l="Tuo">${a}</td><td class="n" data-l="Vero">${b}</td><td class="n" data-l="Differenza">${df}</td></tr>`),ca=c.wg?'':'circa ';let art='';
  if(k==='ski'){
    const L=lensOf(m).reduce((a,x)=>Math.abs(x-c.L)<Math.abs(a-c.L)?x:a),d=dims(m,L),g=skiWeight(m,d),cg=c.wg||c.g,r=c.ls?c.ls.split('/'):[c.L];
    add('Lunghezze in vendita',lensOf(m).map(x=>nf(x)).join(', '),r.map(esc).join(', '));add('Lunghezza a confronto',L+' cm',c.L+' cm',D(L,c.L,' cm'));
    for(const [n,q] of [['Punta','tip'],['Centro','waist'],['Coda','tail']])add(n,mm(d[q]),mm(c[q]),D(d[q],c[q],' mm',1));
    add('Raggio',v1(d.R)+' m',v1(c.R)+' m',D(d.R,c.R,' m',1));add('Peso di uno sci','circa '+nf(Math.round(g/10)*10)+' g',ca+nf(Math.round(cg/10)*10)+' g',D(Math.round(g/10)*10,Math.round(cg/10)*10,' g'));
    const K=3,H=Math.max(d.tip,d.tail,c.tip,c.tail)*K,W=Math.max(L,c.L)*10;
    art=`<figure style="margin:0;max-width:900px"><svg viewBox="-10 ${-H/2-12} ${W+20} ${H+24}" role="img" aria-label="Sagome sovrapposte dei due sci, larghezze ingrandite"><path d="${outline(d,m,K)}" fill="color-mix(in srgb,var(--b) 30%,var(--bg))" stroke="var(--b)" stroke-width="7"/><path d="${outline({L:c.L,tip:c.tip,waist:c.waist,tail:c.tail},{...m,shape:c.s.shape||'round',tail_:c.s.tail_},K)}" fill="none" stroke="var(--ink)" stroke-width="7" stroke-dasharray="26 18"/></svg><figcaption class="sm mut">A colori il tuo, tratteggiato il modello vero. Lunghezze in scala, larghezze ingrandite tre volte.</figcaption></figure>`;
  }else if(k==='boot'){
    const g=bootWeight(m),cg=c.wg||c.g,fl=m.flex,cf=c.fl.reduce((a,x)=>Math.abs(x-fl)<Math.abs(a-fl)?x:a);
    add('Flex in vendita',flexOf(m).join(', '),c.fl.join(', '));add('Flex a confronto',fl,cf,D(fl,cf,''));add('Pianta',mm(m.last),mm(c.last),D(m.last,c.last,' mm',1));add('Volume',volOf(m.last),volOf(c.last));add('Chiusura',P('b_clo',m.b_clo).n,P('b_clo',c.s.b_clo).n);
    add('Peso di uno scarpone','circa '+nf(Math.round(g/10)*10)+' g',ca+nf(Math.round(cg/10)*10)+' g',D(Math.round(g/10)*10,Math.round(cg/10)*10,' g'));
  }else{
    const g=poleWeight(m),cg=c.wg||c.g;add('Lunghezze in vendita',lensOf(m).join(', '),'non indicate');add('Asta',P('p_mat',m.p_mat).n,P('p_mat',c.s.p_mat).n);add('Forma',P('p_sha',m.p_sha).n,P('p_sha',c.s.p_sha).n);add('Regolazione',P('p_adj',m.p_adj).n,P('p_adj',c.s.p_adj).n);
    add('Peso del paio','circa '+nf(Math.round(g/10)*10)+' g',ca+nf(Math.round(cg/10)*10)+' g',D(Math.round(g/10)*10,Math.round(cg/10)*10,' g'));
  }
  if(k==='ski'){const y=sysOf(c.b,c.n,c.seg).damp,q=plN(c);if(y)add('Smorzamento',P('damp',m.damp).n,P('damp',y).n);if(q)add('Piastra',P('plate',m.plate).n,q)}
  const p=cPrice(c),a=v10(score(m,perf(m,{own:1})),m.seg),b=v10(cScore(c),m.seg);add('Prezzo al pubblico',eu(m.price),(c.pv?'':'circa ')+eu(p),D(m.price,p,' €'));add('Voto stimato dal gioco',v1(a),v1(b),D(a,b,'',1));
  return `${art}${tbl(['Dato','#'+esc(m.name),'#'+BRAND[c.b].n+' '+esc(c.n),'#Differenza'],rows)}<small class="mut">${c.v?'Misure vere trovate online (✓).':'Misure a memoria: possono contenere errori.'} ${c.pv?'Prezzo di partenza dal listino.':'Prezzo stimato.'}${c.y?' Cambiato in partita: dati simulati.':''}</small>`;
}
/* Concorrenti */
function vConc(){
  const sub=chips('cv',[['mod','Modelli'],['quo','Quote di mercato']],U.cv||'mod');if(U.cv==='quo')return `<main class="w stackv" style="gap:14px"><h1>Concorrenti</h1>${sub}${vQuote()}</main>`;
  const seg=U.seg,k=SEG[seg].k,q=(U.cq||'').toLowerCase(),mine=G.models.filter(m=>m.seg===seg&&m.st!=='ritirato').map(m=>{const p=perf(m,{own:1});return {me:m,s:m,sc:score(m,p),p,L:p.d.L,tip:p.d.tip,waist:p.d.waist,tail:p.d.tail,R:p.R,price:m.price,g:p.g,fl:m.fl&&flexOf(m),vl:kind(m)==='boot'?vols(m).map(v=>v+' '+m.vol[v]).join(', '):''}}),all=[...CPS[seg].map(c=>({...c,sc:cScore(c),price:cPrice(c),vl:c.last?volOf(c.last)+' '+v1(c.last):''})),...mine].sort((a,b)=>b.sc-a.sc),l=all.filter(x=>x.me||!q||(BRAND[x.b].n+' '+x.n).toLowerCase().includes(q));
  const my=mine.find(x=>x.me.id===+U.cme)||mine[0],c=CPS[seg].find(x=>x.i===+U.cmp)||(my?nearC(my.me,seg):CPS[seg][0]),nm=x=>x.me?esc(G.co.name+' '+x.me.name):`${BRAND[x.b].n} <b>${esc(x.n)}</b>${x.v?' ✓':''}${x.y?`<br><small class="mut">${x.nw?'Nuovo, inventato dal gioco,':'Rinnovato nel'} ${+x.y}</small>`:''}`,dv=x=>{const o=x.me?0:+(G.comp[x.id]||{}).o||0;return Math.abs(o)<.05?'':`<br><small class="${o>0?'good':'bad'}">${o>0?'+':'−'}${v1(Math.abs(o))}</small>`},H={ski:['Sci','#Lunghezza','Punta / centro / coda','#Raggio'],boot:['Scarpone','Flex','Volume e pianta','Chiusura'],pole:['Bastoncino','Asta','Forma','Regolazione']}[k],N1=innerWidth<600?8:12,n=N1*(U.cp||1);
  const td=x=>k==='ski'?`<td class="n">${x.L} cm${x.ls&&x.ls.includes('/')?`<br><small class="mut">da ${x.ls.split('/')[0]} a ${x.ls.split('/').pop()}</small>`:''}</td><td>${v1(x.tip)} / ${v1(x.waist)} / ${v1(x.tail)}</td><td class="n">${v1(x.R)} m</td>`:k==='boot'?`<td>${x.fl.join(', ')}</td><td>${x.vl} mm</td><td>${P('b_clo',x.s.b_clo).n}</td>`:`<td>${P('p_mat',x.s.p_mat).n}</td><td>${P('p_sha',x.s.p_sha).n}</td><td>${P('p_adj',x.s.p_adj).n}</td>`;
  return `<main class="w stackv" style="gap:16px"><div class="stackv"><h1>Concorrenti</h1>${sub}<p>${nf(CP.filter(c=>c.k==='ski').length)} sci, ${nf(CP.filter(c=>c.k==='boot').length)} scarponi e ${nf(CP.filter(c=>c.k==='pole').length)} bastoncini di ${new Set(CP.map(c=>c.b)).size} marchi. ${nf(CP.filter(c=>c.v).length)} con misure verificate (✓), ${nf(CP.filter(c=>c.pv).length)} con prezzo di listino.</p>${G.cv.y?`<div class="kpis">${[['rinnovati in meglio',0],['rinnovati in peggio',1],['nuovi',2],['ritirati',3]].map(([n,i])=>`<div><b>${nf(G.cv.log[i])}</b><br><small>${n}, ${+G.cv.y}</small></div>`).join('')}<div><b>${tnOf(seg)>=1?'+':'−'}${nf(Math.abs(tnOf(seg)-1)*100)}%</b><br><small>richiesta di ${SEG[seg].n.toLowerCase()} rispetto al 2027</small></div></div>`:'<p class="mut">Ogni agosto i marchi rinnovano le gamme e cambiano i gusti.</p>'}${kindChips('ck',k)}<div class="chips segs">${segList(k).map(s=>chip('seg',s,SEG[s].n,s===seg)).join('')}</div><div style="max-width:340px"><label for="q-cq">Cerca un marchio o un modello</label><input type="text" id="q-cq" value="${esc(U.cq||'')}"></div></div>
  <div id="ctab" class="stackv">${tbl([...H,'#Peso','#Prezzo','#Voto',''],l.slice(0,n).map(x=>`<tr class="${x.me?'me':''}"><td>${nm(x)}</td>${td(x)}<td class="n">${nf(x.wg||Math.round(x.g/10)*10)} g</td><td class="n">${x.me||x.pv?'':'circa '}${eu(x.price)}</td><td class="n"><b>${v1(v10(x.sc,seg))}</b>${dv(x)}</td><td>${x.me?'':bt('cmp','Confronta',x.i)}</td></tr>`))}${l.length>n?`<div>${bt('cmore','Mostra altri '+Math.min(N1,l.length-n))}</div>`:''}</div>
  <details class="sm mut"><summary>Da dove vengono i dati</summary><p>✓ misure trovate online. Per Blizzard, Cober, Dalbello, Dynafit, Dynastar, Fischer, Hagan, K2, Lange, Leki, Line, Nordica, Ogasaka, Rossignol, Ski Trab, Stöckli, Swix, Tecnica, Van Deer e Völkl vengono soprattutto dai siti ufficiali; per gli altri marchi dalle schede dei negozi Snowcountry, Glisshop, SkiEssentials, Snow-How, Skicenter, Bergfreunde, Bergzeit, Sport Schuster e Barrabes, lette a dicembre 2026. I modelli senza ✓ sono inseriti a memoria: nomi e misure possono contenere errori. I prezzi partono dal listino di produttori e negozi, a volte con l'attacco compreso; quelli con "circa" sono stimati. Durante la partita i marchi li cambiano. Pesi non dichiarati e voti sono stime del gioco, non giudizi reali. Dalla prima estate di gioco rinnovi, novità e ritiri sono simulati: non anticipano i piani dei marchi. Il numero piccolo sotto il voto è la variazione dall'anno prima.</p></details>
  ${!U.cs?`<div id="cmp">${bt('cs',my?'Confronta '+esc(my.me.name)+' con un modello vero':'Guarda un modello vero','1')}</div>`:`<section class="stackv" id="cmp" style="scroll-margin-top:90px"><h2>${my?esc(my.me.name)+' contro ':''}${BRAND[c.b].n} ${esc(c.n)}</h2><div class="g2 eq" style="gap:8px 22px">${mine.length>1?`<div><label for="q-me">Il tuo prodotto</label><select id="q-me" data-u="cme">${mine.map(x=>opt(x.me.id,x.me.name,my.me.id)).join('')}</select></div>`:''}<div><label for="q-cm">Modello vero</label><select id="q-cm" data-u="cmp">${CPS[seg].slice().sort((a,b)=>(BRAND[a.b].n+a.n).localeCompare(BRAND[b.b].n+b.n)).map(x=>opt(x.i,BRAND[x.b].n+' '+x.n,c.i)).join('')}</select></div></div>${my?side(my.me,c):'<p class="mut">Disegna un prodotto di questa categoria per vederlo fianco a fianco.</p>'}<h3>Prestazioni</h3><p>${my?'Barra: il tuo prodotto. Tacca: il concorrente.':'Barra: questo modello. Tacca: la media della categoria.'}</p><div class="g2 eq" style="gap:8px 26px">${my?bars(my.p.a,seg,c.p.a):bars(c.p.a,seg)}</div>${compH(c).length?`<h3>Anno per anno</h3>${hist2([{n:BRAND[c.b].n+' '+c.n,h:compH(c)},...(my&&my.me.hs&&my.me.hs.length?[{n:my.me.name,me:1,h:my.me.hs}]:[])])}`:''}<div>${bt('cs','Chiudi il confronto','0')}</div></section>`}
  ${G.test&&G.test.r[seg]?`<section class="stackv"><h2>Test dell'anno ${G.test.y}</h2>${G.test.r[seg].map((x,i)=>bar(`${x.me?'<b>':''}${i+1}. ${esc(x.n)}${x.me?'</b>':''}`,x.s,v1(x.s),10,x.me,50)).join('')}<small class="mut">Classifica simulata.</small></section>`:''}</main>`;
}

/* Gestione di un marchio controllato */
function brandPanel(b,e){
  const o=G.own[b],l=CP.filter(c=>c.b===b).map(c=>[c,vt(cScore(c),c.seg)]).sort((x,y)=>y[1]-x[1]),n=12*(U.bn||1),dv=o.dv===undefined?1:+o.dv,ks=keys(e.k),sg=SEG[U.bs]&&ks.includes(SEG[U.bs].k)?U.bs:l[0][0].seg,kc=SEG[sg].k;
  return `<section class="pan stackv" id="bman"><h2>${BRAND[b].n}</h2><p>${l.length} modelli, ricavi stimati ${keu(e.rev)}, utile atteso ${keu(brandProfit(b))} all'anno. La tua parte è il ${pc(o.q)}.</p>
  <div class="g2 eq" style="gap:8px 22px"><div class="stackv" style="gap:6px"><b>Prezzi</b>${bound(o,'name')?`<p class="mut">Prezzi fermi fino a ${dateS(o.pm.t).toLowerCase()}: l'hai promesso.</p>`:chips('bpr',[[.9,'Più bassi, −10%'],[1,'Come ora'],[1.1,'Più alti, +10%']],+o.pr||1)}<small class="mut">Prezzi alti rendono di più a paio ma fanno perdere vendite.</small></div><div class="stackv" style="gap:6px"><b>Sviluppo dei prodotti</b>${chips('bdv',[[0,'Risparmia'],[1,'Normale'],[2,'Spingi']],dv)}<small class="mut">Più sviluppo: più rinnovi ad agosto, meno utile.</small></div></div>
  <h3>Gamma</h3>${tbl(['Modello','Categoria','#Voto','#Prezzo',''],l.slice(0,n).map(([c,v])=>`<tr><td><b>${esc(c.n)}</b>${c.y?`<br><small class="mut">${c.nw?'Nuovo':'Rinnovato'} ${+c.y}</small>`:''}</td><td>${KIND[c.k].n}, ${SEG[c.seg].n.toLowerCase()}</td><td class="n"><b>${v1(v)}</b></td><td class="n">${eu(cPrice(c))}</td><td><div class="row">${bt('bren','Rinnova, '+eu(BC1[c.k]),c.i,'',poor(BC1[c.k]))}${bt('bout','Ritira',c.i,'',l.length<2?'È l\'ultimo modello':bound(o,'team')?'Hai promesso di tenere tutti i modelli':'')}</div></td></tr>`))}${l.length>n?`<div>${bt('bmore','Mostra altri modelli')}</div>`:''}
  <h3>Modello nuovo</h3><div class="row"><select id="q-bs" data-u="bs" aria-label="Categoria del modello nuovo" style="width:auto;max-width:100%">${ks.map(k=>`<optgroup label="${KIND[k].n}">${segsOf(k).map(s=>opt(s,SEG[s].n,sg)).join('')}</optgroup>`).join('')}</select>${bt('bnew','Sviluppalo, '+eu(BC2[kc]),b,'p',poor(BC2[kc]))}</div><small class="mut">Tutto simulato: nomi e modelli nuovi sono inventati.</small></section>`;
}
/* Acquisizioni */
/* Prima i marchi che possiedi e quelli che puoi permetterti; tutti gli altri a richiesta */
const bshow=l=>{if(U.aa||l.length<=12)return l;const p=l.filter(b=>G.own[b]||brandPrice(b)*.23<=G.cash).slice(0,12),s=new Set([...l.filter(b=>G.own[b]),...p]);for(const b of l){if(s.size>=12)break;s.add(b)}return l.filter(b=>s.has(b))};
/* Il tavolo della trattativa: a sinistra la tua proposta, sotto le mosse e le ultime risposte */
const cur3=()=>{const l=dealsL();return dealOf(U.nd)||l[0]};
const dots=(p,m)=>`<span class="dots" role="img" aria-label="Pazienza ${Math.max(0,p)} su ${m}">${'●'.repeat(Math.max(0,p))}<i>${'●'.repeat(Math.max(0,m-p))}</i></span>`;
const mths=n=>n>1?`${n} mesi`:n===1?'un mese':'questo mese';
const offOf=d=>{const o=U.no&&U.no.key===dKey(d)?U.no:(U.no={key:dKey(d),a:r3(askEur(d)*.7),pay:0,team:0,name:0});return o};
const offTx=(d,a)=>`${eu(a)}, ${nf(a/(d.k==='b'?brandPrice(d.id)*(d.q-ownQ(d.id)):FIRM[d.id].c)*100)}% del valore stimato`;
const logV=d=>d.log.length?`<ul class="neg">${d.log.slice().reverse().map(l=>`<li><span>${isBuy(d)?'Tu offri':'Chiedi a '+RIV[l.n]} <b>${eu(l.a)}</b></span><span>${DMSG[l.c]}${l.k&&l.c!=='si'?` ${isBuy(d)?'Chiedono':'Offre'} <b>${eu(l.k)}</b>.`:''}</span></li>`).join('')}</ul>`:'';
function negV(){
  const L=dealsL(),d=cur3();if(!d)return '';const key=dKey(d),nm=dName(d);
  const tabs=L.length>1?`<div class="chips">${L.map(x=>chip('nd',dKey(x),`${isBuy(x)?'Compri':'Vendi'} ${dName(x)}${x.ok?', da firmare':''}`,x===d)).join('')}</div>`:'';
  if(!isBuy(d))return `<section class="pan stackv" id="neg">${tabs}<h2>Vendi ${nm}</h2><p>Valore stimato della tua parte: <b>${eu(r3(dBase(d)))}</b>. I compratori rilanciano fra loro ogni mese; si chiude entro ${mths(d.end-G.t)}.</p>
    ${G.t-(d.k==='s'?G.own:G.firms)[d.id].t<12?'<p class="mut">L\'hai comprata da meno di un anno: vale il 15% in meno.</p>':''}
    ${d.by.length?`<div class="opts">${d.by.map((b,i)=>`<div class="opt"><b>${RIV[b.n]}</b><span class="big">${keu(bidEur(d,b))}</span><small>${b.fin?'Ultima offerta.':'Pazienza '+dots(b.p,3)}</small><div class="row">${bt('sok','Accetta',i,'p')}${b.fin?'':bt('sask','Chiedi '+keu(offS(d)),i,'',tired(b)?'Ti risponde il mese prossimo':'')}</div></div>`).join('')}</div>
    <div><label for="r-nsale">Il prezzo che chiedi<span class="v" id="o-nsale">${eu(offS(d))}</span></label><input type="range" id="r-nsale" data-nsale="1" min="70" max="160" step="1" value="${Math.round(offS(d)/dBase(d)*100)}"></div>`:'<p>Nessun compratore per ora: ne arriva spesso uno il mese dopo.</p>'}
    ${logV(d)}<div class="row">${bt('nquit','Ritira dalla vendita')}</div></section>`;
  const o=offOf(d),A=ATT[d.att],ask0=askEur(d),val=d.k==='b'?brandPrice(d.id)*(d.q-ownQ(d.id)):FIRM[d.id].c,rv=d.riv,own=ownQ(d.id);
  const hd=`${tabs}<h2>${d.k==='b'?`Trattativa per ${nm}`:'Trattativa per '+nm}</h2>`;
  if(d.ok){const c=signCash(d),k=d.ok;return `<section class="pan stackv" id="neg">${hd}<p class="good"><b>Accordo trovato: ${eu(k.a)}${d.k==='b'?' per il '+pc(d.q):''}.</b></p><p>${k.pay?`Paghi ${eu(c)} ora e ${eu((k.a-d.dep)-c)} tra un anno.`:`Paghi ${eu(c)} ora.`}${d.dep?` La caparra di ${eu(d.dep)} è già scalata.`:''}${k.team?` Per due anni tieni tutta la squadra${d.k==='b'?' e i modelli':''}.`:''}${k.name?' Per due anni non tocchi i prezzi.':''}${d.dd?'':' Non hai fatto la perizia: possono esserci sorprese.'}</p>
    <p class="mut">Firma entro ${dateS(d.ok.t-1).toLowerCase()}, o l'accordo salta.</p>${logV(d)}<div class="row">${bt('nsign','Firma e paga '+eu(c),'','p',poor(c))}${bt('nquit','Rinuncia')}</div></section>`}
  const ctl=noCtrl(d),qs=[.2,.51,1].filter(q=>q>own);
  return `<section class="pan stackv" id="neg">${hd}
  <div class="kpis"><div><span class="big">${keu(ask0)}</span>${d.fin?'Ultima richiesta':'La loro richiesta'}</div><div><span class="big">${keu(val)}</span>Valore stimato${d.k==='b'?' del '+pc(d.q-own):''}</div><div><span class="big">${dots(d.p,d.pm)}</span>Pazienza</div><div><span class="big">${mths(d.end-G.t)}</span>Tempo rimasto</div></div>
  ${rv?`<p class="bad"><b>${RIV[rv.n]} offre ${eu(r3(rv.b*dBase(d)))}.</b> Devi superarlo: tra pochi mesi può comprare lui.</p>`:d.ex>G.t?`<p class="good">Esclusiva per ${mths(d.ex-G.t)}: nessun rivale può inserirsi.</p>`:''}
  ${d.dd?`<p><b>${A.n}.</b> ${A.d} Il suo minimo è fra ${eu(r3(d.res*.97*dBase(d)))} e ${eu(r3(d.res*1.05*dBase(d)))} in contanti. ${d.hid?`Trovato: ${HID[d.hid].n.toLowerCase()}. Lo paga il venditore e la richiesta è già scesa.`:'Conti in ordine, nessuna sorpresa.'}</p>`:'<p class="mut">Non sai che tipo è il venditore, né se nasconde problemi. Una perizia lo scopre.</p>'}
  ${ctl?`<p class="bad">Per ora non cede il controllo a te: serve una reputazione di 52 (hai ${nf(G.rep)}) o essere soci da un anno. ${qs.includes(.2)?'Puoi trattare il 20%.':''}</p>`:''}
  ${d.k==='b'&&qs.length>1&&!d.n?`<div class="stackv" style="gap:4px"><b class="sm">Quota</b><div class="chips">${qs.map(q=>`<button class="chip" data-a="nq" data-v="${q}" aria-pressed="${q===d.q}">${pc(q)}${q===.51?', controllo':q===1?', tutto':', socio'}</button>`).join('')}</div></div>`:''}
  <div><label for="r-noff">La tua offerta<span class="v" id="o-noff">${offTx(d,o.a)}</span></label><input type="range" id="r-noff" data-noff="1" min="40" max="110" step=".5" value="${(o.a/ask0*100).toFixed(1)}"></div>
  <div class="g2 eq" style="gap:8px 22px"><div class="stackv" style="gap:4px"><b class="sm">Pagamento</b><div class="chips">${chip('npay','0','Tutto subito',!o.pay)}${chip('npay','1','Metà ora, metà tra un anno',!!o.pay)}</div></div>
  ${canProm(d,'team')?`<div class="stackv" style="gap:4px"><b class="sm">Promesse per due anni</b><div class="chips">${chip('nprom','team',d.k==='b'?'Tieni squadra e modelli':'Tieni la squadra',!!o.team)}${canProm(d,'name')?chip('nprom','name','Prezzi fermi',!!o.name):''}</div></div>`:''}</div>
  <small class="mut">Al massimo due offerte al mese. All'inizio tengono duro, poi cedono. Chi vende apprezza poco le rate.${canProm(d,'team')?` Le promesse lo convincono, ma tenere la squadra costa un decimo degli utili${d.k==='b'?' e blocca i ritiri di modelli':''}.`:''}</small>
  <div class="row">${bt('noff',tired(d)?'Aspetta il mese prossimo':'Fai l\'offerta','','p',ctl?'Non cede il controllo':tired(d)?'Hai già fatto due offerte questo mese':'')}${bt('ntake','Accetta '+keu(ask0),'','',ctl?'Non cede il controllo':'')}${d.dd?'':bt('ndd','Perizia, '+eu(ddCost(d)),'','',poor(ddCost(d)))}${d.ex||rv||d.k==='b'&&d.q<.51?'':bt('nex','Esclusiva, caparra '+keu(exCost(d)),'','',poor(exCost(d)))}${bt('nquit','Lascia il tavolo')}</div>
  ${logV(d)}</section>`;
}
const offS=d=>{if(!U.ns||U.ns.key!==dKey(d))U.ns={key:dKey(d),x:1.1};return r3(U.ns.x*dBase(d))};
/* Pulsante per aprire o riprendere una trattativa */
const negB=(k,id,t='Tratta')=>{const key=k+':'+id,c=coldT(key),n=(G.nb||{})[key];return dealOf(key)?bt('nd','Riprendi',key,'p'):c?`<small class="mut">${n&&n.t+12===c?'Comprato da '+RIV[n.n]+'. ':''}Se ne riparla a ${dateS(c).toLowerCase()}</small>`:bt('neg',t,key,'',dealsL().length>=NGMAX?`Hai già ${NGMAX} trattative aperte`:'')};
function vAcq(){
  const E=brandEst(),bs=keys(E).sort((a,b)=>brandPrice(b)-brandPrice(a));
  return `<main class="w stackv" style="gap:18px"><div class="stackv"><h1>Acquisizioni</h1><p>Dal 20% incassi una quota degli utili. Dal 51% controlli il marchio: più negozi e materiali a −2% (massimo −8%). Il prezzo si tratta.</p></div>
  ${negV()}
  ${keys(G.own).length||keys(G.firms).length?`<section class="stackv"><h2>Il tuo gruppo</h2><div class="opts" style="grid-template-columns:repeat(auto-fill,minmax(min(100%,280px),1fr))">${keys(G.own).map(b=>{const o=G.own[b],v=brandPrice(b)*o.q;return `<div class="opt"><b>${BRAND[b].n}, ${pc(o.q)}</b><small>Pagato ${keu(o.paid)}, oggi vale ${keu(v)}. Utile atteso ${keu(brandProfit(b)*o.q)} all'anno.${bound(o,'team')||bound(o,'name')?` Promesse fino a ${dateS(o.pm.t).toLowerCase()}.`:''}</small><div class="row">${o.q>=.51?bt('bman',U.bm===b?'Chiudi gestione':'Gestisci',b,'p')+bt('boost','Investi '+keu(E[b].rev*.05),b,'',poor(E[b].rev*.05)):''}${o.q<1?negB('b',b,'Compra altre quote'):''}${negB('s',b,'Cerca compratori')}${bt('bsell','Vendi subito',b)}</div></div>`}).join('')}${keys(G.firms).map(k=>`<div class="opt"><b>${FIRM[k].n}</b><small>${FIRM[k].t}. ${FIRM[k].d} Utile atteso ${eu(FIRM[k].p*(1-drag(G.firms[k])*13))} all'anno.</small><div class="row">${negB('z',k,'Cerca compratori')}${bt('fsell','Vendi subito',k)}</div></div>`).join('')}</div></section>`:''}
  ${ctrl(U.bm)&&E[U.bm]?brandPanel(U.bm,E[U.bm]):''}
  ${chips('aq',[['mar','Marchi reali'],['for','Fornitori e servizi']],U.aq||'mar')}
  ${U.aq!=='for'?'':`<section class="stackv"><div class="opts" style="grid-template-columns:repeat(auto-fill,minmax(min(100%,270px),1fr))">${keys(FIRM).filter(k=>!G.firms[k]).map(k=>`<div class="opt"><b>${FIRM[k].n}</b><small>${FIRM[k].t}. ${FIRM[k].d}</small><i>Valore stimato ${keu(FIRM[k].c)}, utile medio ${eu(FIRM[k].p)} all'anno</i><div>${negB('f',k)}</div></div>`).join('')}</div><small class="mut">Aziende inventate.</small></section>`}
  ${U.aq==='for'?'':`<section class="stackv"><div style="max-width:340px"><label for="q-ak">Mostra</label><select id="q-ak" data-u="ak">${opt('','Tutti i prodotti',U.ak)}${keys(KIND).map(k=>opt(k,'Chi fa '+KIND[k].n.toLowerCase(),U.ak)).join('')}</select></div>${tbl(['Marchio','Prodotti','#Ricavi stimati','#Valore stimato','#La tua quota',''],bshow(bs.filter(b=>!U.ak||E[b].k[U.ak])).map(b=>{const o=G.own[b];return `<tr class="${o?'me':''}"><td><b>${BRAND[b].n}</b><br><small class="mut">${BRAND[b].c}${(G.nb||{})['b:'+b]?', ora di '+RIV[G.nb['b:'+b].n]:BRAND[b].g?', '+BRAND[b].g:''}</small></td><td>${keys(E[b].k).map(k=>KIND[k].n).join(', ')}</td><td class="n">${keu(E[b].rev)}</td><td class="n">${keu(brandPrice(b))}</td><td class="n">${o?pc(o.q):'0%'}</td><td>${o&&o.q>=1?'<small>Tutto tuo</small>':negB('b',b)}</td></tr>`}))}${bs.length>12&&!U.aa?`<div>${bt('aall',`Mostra tutti i ${bs.length} marchi`)}</div>`:''}<small class="mut">Valori, venditori e trattative sono simulati, non bilanci o intenzioni reali. I marchi non hanno rapporti con il gioco.</small></section>`}</main>`;
}

/* Finanza */
const SOL={Personale:1,'Fabbrica e affitti':1};
function pl(h){const c={},o={};let rev=0;const rk={ski:0,boot:0,pole:0};for(const x of h){for(const k in x.cost)c[k]=(c[k]||0)+x.cost[k];for(const k in x.oth||{})o[k]=(o[k]||0)+x.oth[k];for(const k in rk)rk[k]+=(x.rk||{})[k]||0;rev+=x.rev}
  const cv=c['Costo del venduto']||0,op=keys(c).filter(k=>k!=='Costo del venduto'&&!NOE.includes(k)).sort((a,b)=>c[b]-c[a]),ot=sum(op,k=>c[k]),am=c.Ammortamenti||0,it=c.Interessi||0,tx=c.Imposte||0,eb=rev-cv-ot;return {c,o,rk,rev,cv,op,ot,am,it,tx,eb,net:eb-am-it-tx}}
const FT=[['sin','Sintesi'],['ce','Conto economico'],['sp','Stato patrimoniale'],['ca','Cassa prevista'],['pr','Prodotti e paesi'],['ba','Banca e capitale'],['as','Assicurazioni']];
function vFin(){
  const h=G.hist,h12=h.slice(-12),T=pl(h12),R=rating();let b='';
  const line=(n,v,w,t)=>`<tr ${t?'class="me"':''}><td>${t?'<b>'+n+'</b>':n}</td>${v.map(x=>`<td class="n">${eu(x)}</td>`).join('')}<td class="n">${w?pc(v[v.length-1]/w,1):''}</td></tr>`;
  if(U.ft==='ce'){const A=pl(h.slice(-1)),Q=[A,T],ks=[...new Set([...T.op,...A.op])],os=[...new Set([...keys(T.o),...keys(A.o)])],g=f=>Q.map(f);
    b=h.length?`${tbl(['Voce','#Ultimo mese',`#Ultimi ${h12.length} mesi`,'#Sui ricavi'],[...keys(KIND).map(k=>line('Ricavi '+KIND[k].n.toLowerCase(),g(x=>x.rk[k]),T.rev)),...os.map(k=>line(k,g(x=>x.o[k]||0),T.rev)),line('Ricavi totali',g(x=>x.rev),T.rev,1),line('Costo del venduto',g(x=>-x.cv),T.rev),line('Margine lordo',g(x=>x.rev-x.cv),T.rev,1),...ks.map(k=>line(k,g(x=>-(x.c[k]||0)),T.rev)),line('EBITDA',g(x=>x.eb),T.rev,1),line('Ammortamenti',g(x=>-x.am),T.rev),line('EBIT',g(x=>x.eb-x.am),T.rev,1),line('Interessi',g(x=>-x.it),T.rev),line('Imposte',g(x=>-x.tx),T.rev),line('Utile netto',g(x=>x.net),T.rev,1)],'')}<small class="mut">Per competenza: macchine, stampi e ricerca si ammortizzano.</small>`:'<p>I conti arrivano dopo il primo mese.</p>'}
  else if(U.ft==='sp'){const a=[['Cassa',Math.max(0,G.cash)],['Crediti verso i negozi',recvTot()],['Magazzino al costo',stockVal()],['Macchinari e stampi',fixNet('mat')],['Ricerca capitalizzata',fixNet('imm')],['Partecipazioni e aziende',partVal()]],p=[['Scoperto di conto',Math.max(0,-G.cash)],['Debiti verso fornitori',payTot()-payAcq()],['Rate delle acquisizioni',payAcq()],['Finanziamenti',debtTot()],['Imposte da versare',G.taxp],['Capitale versato',G.cap],['Utili e perdite accumulati',G.re-pendNet()]],s=l=>sum(l,x=>x[1]),t=(n,l)=>`<section class="stackv"><h2>${n}</h2>${tbl(['Voce','#Importo'],[...l.map(([k,v])=>`<tr><td>${k}</td><td class="n">${eu(v)}</td></tr>`),`<tr class="me"><td>Totale</td><td class="n">${eu(s(l))}</td></tr>`],'')}</section>`;
    b=`<div class="g2 eq">${t('Attivo',a)}${t('Passivo e patrimonio',p)}</div><p><b class="${Math.abs(s(a)-s(p))<2?'good':'bad'}">${Math.abs(s(a)-s(p))<2?'Il bilancio quadra':'Differenza '+eu(s(a)-s(p))}</b>. Patrimonio netto ${eu(equity())}.</p>`}
  else if(U.ft==='ca'){const f=forecast(12),lo=f.reduce((a,x)=>x.cash<a.cash?x:a,f[0]||{cash:G.cash,t:G.t}),q=[0,1,2].map(i=>[dateS(G.t+i),sum(G.recv.filter(r=>i?r.t===G.t+i:r.t<=G.t),r=>r.a),sum(G.pay.filter(r=>i?r.t===G.t+i:r.t<=G.t),r=>r.a),sum(G.loans,l=>l.b?(l.left<=i+1?l.p:l.p*l.r/12):l.inst)]);
    b=`<div class="g2"><section class="stackv"><h2>Prossimi 12 mesi</h2>${f.length?cols2(f,x=>x.cash,170):''}<p>Punto più basso: <b class="${lo.cash<0?'bad':''}">${eu(lo.cash)}</b> a ${dateS(lo.t)}.${lo.cash<0?` Il fido arriva a ${eu(fido())}: valuta un prestito stagionale.`:''}</p><small class="mut">Con piano e budget attuali, senza imprevisti.</small></section><section class="stackv"><h2>Scadenze vicine</h2>${tbl(['Mese','#Da incassare','#Fornitori','#Rate'],q.map(x=>`<tr><td>${x[0]}</td>${x.slice(1).map(v=>`<td class="n">${eu(v)}</td>`).join('')}</tr>`),'')}</section></div>${tbl(['Mese','#Ricavi','#Risultato','#Cassa a fine mese'],f.map(x=>`<tr><td>${dateS(x.t)}</td><td class="n">${eu(x.rev)}</td><td class="n ${x.p<0?'bad':''}">${eu(x.p)}</td><td class="n ${x.cash<0?'bad':''}">${eu(x.cash)}</td></tr>`),'')}`}
  else if(U.ft==='pr'){const rr={},ch={shop:0,on:0,sto:0,nolo:0};for(const x of h12){for(const r in x.rr||{})rr[r]=(rr[r]||0)+x.rr[r];for(const c in ch)ch[c]+=(x.ch||{})[c]||0}const rs=keys(rr).sort((a,b2)=>rr[b2]-rr[a]),ms=G.models.filter(m=>m.sold);
    b=ms.length?`<section class="stackv"><h2>Margine per prodotto, esercizio in corso</h2>${tbl(['Prodotto','#Paia','#Ricavi','#Costo industriale','#Margine','#Incidenza'],ms.map(m=>`<tr><td><b>${esc(m.name)}</b><br><small class="mut">${KIND[kind(m)].n}</small></td><td class="n">${nf(m.uy||0)}</td><td class="n">${eu(m.ry||0)}</td><td class="n">${eu(m.cy||0)}</td><td class="n">${eu((m.ry||0)-(m.cy||0))}</td><td class="n">${m.ry?pc(1-(m.cy||0)/m.ry):''}</td></tr>`))}<small class="mut">Il costo industriale è quello d'acquisto: gli operai stanno nel personale.</small></section><div class="g2 eq"><section class="stackv"><h2>Ricavi per paese</h2>${rs.slice(0,15).map(r=>bar(REG[r].n,rr[r],eu(rr[r]),rr[rs[0]],1)).join('')}</section><section class="stackv"><h2>Ricavi per canale</h2>${[['shop','Negozi'],['on','Vendita diretta'],['sto','Negozi di proprietà'],['nolo','Noleggi e forniture']].map(([k,n])=>bar(n,ch[k],eu(ch[k]),Math.max(1,...Object.values(ch)),1)).join('')}</section></div>`:'<p>Le analisi arrivano dopo le prime vendite.</p>'}
  else if(U.ft==='ba'){const mx=debtFree(),L=LOAN[U.lt],r=loanRate(U.lt),a=clamp(+U.la,1e4,Math.max(1e4,mx)),i=r/12,rata=L.bullet?a*i:a*i/(1-Math.pow(1+i,-L.m)),no=mx<1e4?'La banca non concede altro credito':L.min&&a<L.min?'Importo minimo 1 milione':U.lt==='bond'&&R.s<55?'Serve almeno un rating BBB':'';
    b=`<div class="g2 eq"><section class="stackv"><h2>Finanziamenti</h2><p>Rating <b>${R.n}</b>, ancora ${eu(mx)} disponibili. Fido di conto ${eu(fido())}, scoperto al 9,5%.</p><div class="opts">${keys(LOAN).map(k=>`<button class="opt" data-a="uset" data-k="lt" data-v="${k}" aria-pressed="${U.lt===k}"><b>${LOAN[k].n}</b><small>${LOAN[k].d}</small><i>Tasso ${pc(loanRate(k),1)}</i></button>`).join('')}</div><div><label for="q-la">Importo<span class="v">${eu(a)}</span></label><input type="range" id="q-la" data-la="1" min="10000" max="${Math.max(2e4,mx)}" step="10000" value="${a}"></div><p>${L.bullet?'Interessi':'Rata'} ${eu(rata)} al mese${L.bullet?`, poi ${eu(a)} alla scadenza`:` per ${L.m} mesi`}.</p><div class="row">${bt('loan','Chiedi '+keu(a),a,'p',no)}${why(no)}</div>
    ${G.loans.length?tbl(['Prestito','#Residuo','#Tasso','#Mesi',''],G.loans.map(l=>`<tr><td>${esc(l.n)}</td><td class="n">${eu(l.p)}</td><td class="n">${pc(l.r,1)}</td><td class="n">${l.left}</td><td>${bt('repay',G.cash>=l.p?'Estingui':'Riduci con la cassa',l.id,'',G.cash<=0?'Cassa insufficiente':'')}</td></tr>`)):''}
    <h3>Anticipo fatture</h3><p>Incassa subito ${eu(recvTot()*.968)} dei ${eu(recvTot())} che i negozi ti devono: costa il 3,2%.</p><div>${bt('fact','Anticipa le fatture','','',recvTot()<1?'Nessuna fattura aperta':'')}</div><h3>Pagamento dei fornitori</h3>${chips('pt',[[0,'Subito, −2%'],[1,'60 giorni'],[2,'90 giorni, +2,5%']],G.pt)}</section>
    <section class="stackv"><h2>Capitale</h2><p>Possiedi il <b>${pc(G.share)}</b> dell'azienda, che vale ${keu(value())}.</p><div class="row">${bt('inv','Cedi il 10%','','p',G.share<.35?'Non puoi scendere sotto il 35%':value()<1e5?'L\'azienda vale troppo poco':'')}${bt('bback','Ricompra il 10%, '+keu(buyback()),'','',G.share>=.999?'Possiedi già tutto':poor(buyback()))}</div><p>I soci chiedono di distribuire parte degli utili ogni aprile.</p><div><b>Dividendi sugli utili</b>${chips('div',[[0,'Nessuno'],[.2,'20%'],[.4,'40%'],[.6,'60%']],G.div)}</div>${why(G.share<1?'Con soci in azienda il minimo è il 20%.':'')}
    ${G.years.length?`<h2>Bilanci chiusi</h2>${tbl(['Anno','#Paia','#Ricavi','#Imposte','#Utile'],G.years.map(y=>`<tr><td>${y.y-1}/${String(y.y).slice(2)}</td><td class="n">${nf(y.u)}</td><td class="n">${keu(y.rev)}</td><td class="n">${keu(y.tax||0)}</td><td class="n ${y.p>0?'good':'bad'}">${keu(y.p)}</td></tr>`),'')}<small class="mut">L'esercizio chiude ad aprile, le imposte si pagano a giugno.</small>`:''}</section></div>`}
  else if(U.ft==='as')b=`<div class="opts" style="grid-template-columns:repeat(auto-fill,minmax(min(100%,280px),1fr))">${[['cr','Crediti','I negozi che non pagano ti costano quasi zero.','0,4% dei ricavi'],['sn','Inverno senza neve','Se nevica poco ricevi il 7% dei ricavi annui.','1,2% dei ricavi'],['rc','Responsabilità prodotto','Copre l\'80% dei richiami.','0,4% dei ricavi']].map(([k,n,d,c])=>`<button class="opt" data-a="ins" data-v="${k}" aria-pressed="${!!G.ins[k]}"><b>${n}</b><small>${d}</small><i>Costa circa ${c}, ${G.ins[k]?'attiva':'non attiva'}</i></button>`).join('')}</div>`;
  else{const F=fixed(),vr=T.rev?1-(T.cv+(T.c['Trasporti e dazi']||0)+(T.c.Garanzie||0))/T.rev:.45,be=F.tot*12/Math.max(.05,vr);
    b=`<div class="kpis"><div><span class="big">${keu(G.cash)}</span>Cassa</div><div><span class="big">${keu(T.rev)}</span>Ricavi, ultimi ${h12.length||12} mesi</div><div><span class="big ${T.eb<0?'bad':''}">${keu(T.eb)}</span>EBITDA</div><div><span class="big ${T.net<0?'bad':''}">${keu(T.net)}</span>Utile netto</div><div><span class="big">${keu(debtTot())}</span>Debiti con la banca</div><div><span class="big">${R.n}</span>Rating</div></div>
    <div class="g2 eq"><section class="stackv"><h2>Punto di pareggio</h2><p>Spese fisse ${eu(F.tot)} al mese. Per il pareggio servono <b>${keu(be)}</b> di ricavi l'anno.</p>${bar('Ricavi degli ultimi 12 mesi',T.rev,pc(T.rev/be),be,1,70)}<h3>Dove vanno le spese fisse</h3>${[['Personale',F.staff],['Fabbrica e affitti',F.rent],['Pubblicità',F.mk],['Sponsorizzazioni',F.sp],['Negozi di proprietà',F.sto],['Squadra corse',F.ath],['Rete negozi',F.dl],['Assicurazioni',F.ins],['Interessi',F.int]].filter(x=>x[1]>=1).sort((a,b2)=>b2[1]-a[1]).map(([n,v])=>bar(n,v,eu(v),F.tot,0)).join('')}</section>
    <section class="stackv"><h2>Solidità</h2>${bar('Patrimonio sul totale',R.eq,pc(R.eq),1,1,70)}${bar('Copertura delle rate',R.cov===null?3:R.cov,R.cov===null?'Nessuna rata':v1(R.cov)+' volte',3,1,110)}${bar('Liquidità sui debiti a breve',R.liq,v1(R.liq)+' volte',3,1,90)}<p class="sm mut">Questi tre indici fanno il rating: più è alto, meno costano i prestiti.</p>${h.length>1?`<h3>Ricavi mensili</h3>${cols2(h.slice(-24),x=>x.rev)}`:''}</section></div>`}
  return `<main class="w stackv" style="gap:16px"><h1>Finanza</h1>${chips('ft',FT,U.ft)}${b}</main>`;
}

const V={sede:vSede,atelier:vAtelier,coll:vColl,prove:vProve,fab:vFab,merc:vMerc,spon:vSpon,gare:vGare,ric:vRic,conc:vConc,acq:vAcq,fin:vFin};
function render(){
  if(G&&U.tab==='atelier'){const m=model(U.mid);if(m)trackG(m)}
  const n=$('nav')?.scrollLeft,s=$('.steps')?.scrollLeft;paint(G?G.co.color:NEW.color);
  $('#app').innerHTML=G?head()+tutBand()+V[U.tab]():vStart();
  if(n&&$('nav'))$('nav').scrollLeft=n;if(s&&$('.steps'))$('.steps').scrollLeft=s;const gb=$('.gbar .steps [aria-pressed=true],.segs [aria-pressed=true]');if(gb)gb.parentNode.scrollLeft=gb.offsetLeft-60;if(U.tab==='spon')drawMap();selBox();save();
}
const buy=(k,c,...x)=>G.cash>=c&&(spend(k,c,...x),true), top0=()=>scrollTo(0,0);
const go=(m,step)=>{U.mid=m.id;U.tab='atelier';U.view=0;if(step)U.step=step;render();top0()};
const uset=(k,v)=>{U[k]=v;render()};
const toNeg=()=>$('#neg')?.scrollIntoView({block:'start'});
/* Risposta del venditore: se se ne va, il tavolo si chiude */
const negEnd=(d,c)=>{if(!c)return;if(c==='via')snack(`${dName(d)}: se ne vanno. Hai tirato troppo la corda.`);if(c==='via')U.no=null;render()};
const ACT={
  ncol(v){NEW.color=v;render()},nlogo(v){NEW.logo=v;render()},nfont(v){NEW.f=v;render()},brand(){U.br=!U.br;render()},colog(v){G.co.logo=v;render()},cofont(v){const o=G.co.f||'bc';G.co.f=v;for(const m of G.models)if(!locked(m)&&m.gfx.f===o)m.gfx.f=v;render()},nfocus(v){NEW.focus=v;render()},ndiff(v){NEW.diff=v;render()},nsc(v){NEW.sc=SCN[v]?v:'';render()},
  begin(){const n=NEW.name.trim()||'Nevaio';newGame({name:n,color:NEW.color,logo:NEW.logo,f:NEW.f,hq:NEW.hq,pl:NEW.pl||'',focus:NEW.focus},NEW.diff,NEW.sc);const f=NEW.focus,m=blank({ski:'pi',boot:'bpi',pole:'ppi'}[f],{ski:'Prima neve',boot:'Prima presa',pole:'Primo ritmo'}[f]);if(f==='ski')Object.assign(m.gfx,{pat:'vette',c1:'#ffffff',c2:NEW.color,c3:'#14181b',txt:'#14181b'});G.models.push(m);Object.assign(U,{zp:0,cme:0,sr2:'',sz2:'',bm:'',cv:'mod',qr:'',qg:'',mid:m.id,tab:'sede',view:0,step:'idea',kd:f,seg:m.seg,cmp:-1,tr:'',tz:'',sr:NEW.hq,sq:'',mz:'ap',ft:'sin'});render();top0()},
  tab(v){const q=v.split(':');v=q[0];if(q[1])U[{fab:'fb',merc:'mt',acq:'aq',fin:'ft'}[v]]=q[1];$('#snack').textContent='';U.ds=null;U.tab=v;U.view=0;render();top0()},
  next(v){let n=+v;const seen=new Set(G.news);for(const m of G.models)m.regfx=0;
    U.cmp=-1;while(n-->0&&!G.over){step();if(G.news.some(x=>!seen.has(x)&&x.k==='bad'))break}
    G.news.filter(x=>!seen.has(x)).slice(0,4).reverse().forEach(x=>snack(x.h));if(G.over)U.tab='sede';render()},
  kd(v){uset('kd',v)},new(v){const m=blank(v,KIND[SEG[v].k].one.replace(/^./,c=>c.toUpperCase())+' '+(G.models.filter(m=>kind(m)===SEG[v].k).length+1));G.models.push(m);go(m,'idea')},
  newform(){U.view='new';render()},step(v){U.step=v;render();const a=$('.at'),h=$('header'),o=getComputedStyle(h).position==='sticky'?h.offsetHeight:0,y=a?a.getBoundingClientRect().top-o-12:0;if(y<0)scrollBy(0,y)},
  part(v,k){const m=cur();if(locked(m))return;const au=k==='damp'&&autoG(m.gfx);if(k==='shape')delete m.tx;m[k]=isNaN(v)||v===''?v:+v;if(au)placeG(m);render()},
  mseg(v){const m=cur();if(locked(m)||m.seg===v)return;const b=blank(v,m.name);G.nid--;Object.assign(m,b,{id:m.id,gfx:m.gfx,pub:m.pub});render()},
  len(v){const m=cur();if(locked(m))return;if(v in m.lens){if(lensOf(m).length>1)delete m.lens[v]}else m.lens[v]=0;render()},
  fl(v){const m=cur();if(locked(m))return;if(v in m.fl){if(flexOf(m).length>1){delete m.fl[v];if(+v===m.flex)m.flex=flexOf(m)[0]}}else m.fl[v]=1;render()},
  vol(v){const m=cur();if(locked(m))return;if(v in m.vol){if(vols(m).length>1){delete m.vol[v];if(volOf(m.last)===v)m.last=m.vol[vols(m)[0]]}}else m.vol[v]={LV:98,MV:100,HV:103}[v];render()},
  mvol(v){const m=cur();if(!locked(m)){m.last=m.vol[v];render()}},
  ladd(){const m=cur(),[a,b,s]=LR[kind(m)],v=Math.round(+$('#l-new').value/s)*s;if(v>=a&&v<=b){m.lens[v]=0;render()}else snack(`Scegli una misura tra ${a} e ${b} cm`)},
  rauto(v){cur().lens[v]=0;render()},
  gx(v){uset('gx',v)},pat(v){cur().gfx[U.pl?'p2':'pat']=v;render()},pl(v){uset('pl',+v)},lkc(v){uset('lkc',v)},gm2(){uset('gm2',1)},
  look(v){const m=cur();m.gfx=lookG(m,LOOKS[v],U.lkc);render()},lcopy(v){const m=cur(),x=model(v);m.gfx=copyG(x,m);snack('Look copiato da '+x.name);render()},
  lrand(){const m=cur(),l=pick(LOOKS),p=pick(PALS),q=pick(keys(PATS));m.gfx=lookG(m,{...l,pat:q,p2:Math.random()<.3?pick(['vette','bande','punti','righe']):'',o2:45,z2:pick(keys(ZONE)),f:pick(keys(FONTS)),c:p,txt:lum(p[0])>.4?'#111111':'#ffffff'});render()},
  lall(){const m=cur(),l=G.models.filter(x=>x.id!==m.id&&canDraw(x));ask('Usare questo look su tutte le bozze?',`Cambia la grafica di ${l.map(x=>x.name).join(', ')}. Puoi annullare da ogni prodotto.`,'Usa il look',()=>{for(const x of l){ghOf(x);x.gfx=copyG(m,x);trackG(x)}snack('Look applicato');render()})},
  twk(v){tweakG(cur().gfx,v);render()},gundo(){backG(cur(),'u','r');render()},gredo(){backG(cur(),'r','u');render()},
  gor(v,k){const m=cur(),g=m.gfx,au=autoG(g);g.br=rotG(g,'b');g.mr=rotG(g,'m');if(g.mode==='ver')g.mode='una';g[k+'r']=+v;if(k==='b')g.lr=+v;if(au)placeG(m);render()},gnum(v,k){cur().gfx[k]=+v;render()},gset(v,k){const g=cur().gfx;if(k==='mode'){g.br=rotG(g,'b');g.mr=rotG(g,'m')}g[k]=v;if(k==='lk'&&v!=='no'&&U.dg!=='l')U.dg='l';render()},pal(v){const p=PALS[v],g=cur().gfx;Object.assign(g,{c1:p[0],c2:p[1],c3:p[2],x:p.slice(3),txt:lum(p[0])>.4?'#111111':'#ffffff',to:'',lc:''});render()},
  addc(){const x=cur().gfx.x;if(x.length<5)x.push(TC.find(c=>!x.includes(c)&&c!==cur().gfx.c1&&c!==cur().gfx.c2&&c!==cur().gfx.c3)||'#7a3fd1');render()},delc(v){cur().gfx.x.splice(+v,1);render()},
  dg(v){uset('dg',v)},flag(v){const g=cur().gfx,q=FSL.includes(U.dg)?U.dg:'h';if(!Object.hasOwn(FLAG,v))return;if(hasF(g,q))g[q+'k']=v;else flagNew(g,q,v,kind(cur()));U.dg=q;render()},fldel(){const g=cur().gfx;g[U.dg+'k']='';U.dg=FSL.find(q=>hasF(g,q))||'h';render()},
  flcol(){const g=cur().gfx,c=FLAGC(g[U.dg+'k']);Object.assign(g,{c1:c[0],c2:c[1]||'#ffffff',c3:c[2]||(c.includes('#ffffff')?'#111111':'#ffffff'),x:[],to:'',lc:'',cu:''});g.txt=lum(g.c1)>.4?'#111111':'#ffffff';render()},
  tool(v){uset('tool',v)},mir(){uset('mir',!U.mir)},stamp(v){uset('ts',v)},tcol(v){uset('tc',v)},
  clear(){ask('Cancellare il disegno?','Tutti i segni fatti a mano spariscono, il motivo di fondo resta.','Cancella',()=>{cur().gfx.st=[];render()})},
  proto(v){const m=model(v);if(m.st==='bozza'&&buy('Prototipi',protoCost(m))){m.st='prototipo';m.due=G.tech.sim?1:2;snack('Prototipo in costruzione');U.tab='coll';render();top0()}},
  del(v){ask('Eliminare la bozza?','Il progetto non si potrà recuperare.','Elimina',()=>{G.models=G.models.filter(m=>m.id!==+v);U.mid=0;render()})},
  edit(v){go(model(v))},totest(v){U.tm=+v;ACT.tab('prove')},
  clone(v){const m=JSON.parse(JSON.stringify(model(v))),r=m.name.match(/^(.*?) (\d+)$/);Object.assign(m,{id:G.nid++,name:((r?r[1]:m.name)+' '+(r?+r[2]+1:2)).slice(0,22),st:'bozza',stock:0,av:0,plan:0,out:0,q:0,made:0,sold:0,rev:0,ry:0,cy:0,uy:0,nov:1,medal:0,rank:0,hom:null,regfx:0,pre:null,vn:0,vs:0,vy:0,tr:{},rn:0,rt:0,ry0:0,hs:[],sz:{},add:[],zs:null,zl:{},zy:{},zt:{},pz:undefined});G.models.push(m);go(m,'idea')},
  adds(v){addDlg(model(v))},
  launch(v){const m=model(v);if(m.st==='pronto'&&buy('Stampi '+m.name,mouldCost(m),'mat',48,'st')){m.st='vendita';m.lt=G.t;m.nov=1;say('Lancio: '+m.name,'Ora è in catalogo. Imposta la produzione in Fabbrica.','good');goals();snack(m.name+' è in vendita');render()}},
  regfx(v){const m=model(v);if(buy('Prototipi',owned('graf')?0:8000)){m.nov=Math.min(1,m.nov+.06);m.regfx=1;U.gx='look';go(m,'gfx')}},
  homol(v){const m=model(v),f=fisAny(m);if(f.length&&buy('Omologazioni',6000)){m.hom=f;goals();snack('Omologato per '+f.map(e=>FIS[e].n).join(' e '));render()}},
  dump(v){const m=model(v);ask('Svendere il magazzino?',`Incassi ${eu(m.stock*exVat(m.price)*.34)} per ${nf(m.stock)} paia. La reputazione cala di un punto.`,'Svendi',()=>{dumpStock(m);render()})},
  zp(v){uset('zp',+v)},zgo(v){U.zp=+v;ACT.tab('fab:pro');$('#zbox').scrollIntoView({block:'center'})},zmode(v){sizeMode(zCur(),+v);render()},
  zlearn(v){if(learnPlan(model(v)))snack('Piano diviso in base alle vendite della stagione');render()},
  zdump(L){const m=zCur(),n=zfix(m)[L]||0;ask(`Svendere la misura ${szN(m,L)}?`,`Incassi ${eu(n*exVat(m.price)*.34)} per ${nf(n)} paia di ${m.name}.`,'Svendi',()=>{dumpStock(m,L);render()})},
  edit2(v){edDlg(model(v))},eddump(v){const e=G.ed.find(x=>x.id===+v);ask('Svendere la serie numerata?',`Incassi ${eu(e.left*exVat(e.p)*.3)} per ${nf(e.left)} paia. La reputazione cala di tre punti: chi ha pagato il prezzo pieno se ne accorge.`,'Svendi',()=>{dumpEd(v);render()})},
  stopen(k){const s=openStore(k,U.sr2,U.sz2);if(s){goals();snack('Negozio aperto: '+stName(s))}render()},stclose(v){const s=G.st.find(x=>x.id===+v);ask('Chiudere il negozio?',`Paghi ${eu(stClose(s))} al proprietario dei muri e perdi l'allestimento.`,'Chiudi il negozio',()=>{closeStore(v);render()})},
  vero(v){const m=model(v);Object.assign(U,{cv:'mod',seg:m.seg,cp:1,cq:'',cme:m.id,cmp:-1,cs:1});ACT.tab('conc');$('#cmp').scrollIntoView({block:'start'})},
  retire(v){const m=model(v);ask('Togliere il prodotto dal catalogo?','Non sarà più prodotto né venduto. Il magazzino resta e si può svendere.','Togli',()=>{m.st='ritirato';m.plan=m.out=0;G.orders=G.orders.filter(o=>o.m!==m.id);render()})},
  test(){const T=TEST[U.tk],m=model(U.tm),n=clamp(Math.round(+U.tn||T.min),T.min,200);startTest(U.tk,m.id,n,U.tk==='tech'?G.co.hq:U.tr,U.tz);snack('Prova avviata: voti tra un mese');render()},
  mach(v){if(buy(MACH[v].n,MACH[v].c,'mat',96,v)){G.mach[v]++;render()}},
  msell(v){const b=machBack(v);ask('Vendere il macchinario?',`Recuperi ${eu(b)}.`,'Vendi',()=>{const n=G.mach[v];if(n){const u=b/.7;for(const a of G.assets)if(a.k===v)a.c*=(n-1)/n;G.assets=G.assets.filter(a=>a.c>0);G.mach[v]--;G.cash+=b;G.pend.Minusvalenze=(G.pend.Minusvalenze||0)+u-b}render()})},
  staff(v,k){v=+v;if(v>0){if(!buy('Personale',1500*v))return snack('Cassa insufficiente')}else if(G.staff[k]>0)spend('Personale',2*wage(k));G.staff[k]=Math.max(0,G.staff[k]+v);render()},
  move(){const hq=U.mq,pl=U.mp||'';if(!placeOk(hq,pl))return;const q=moveQ(hq,pl);ask(`Trasferire la fabbrica a ${siteOf({hq,pl}).n}?`,`Paghi ${eu(q.tot)} subito e la fabbrica resta ferma ${q.m} mesi. Non si può annullare.`,'Trasferisci',()=>{if(startMove(hq,pl)){U.mq=U.mp='';U.dmv=0;goals()}else snack('Cassa insufficiente');render()})},
  supp(v){G.supp=v;render()},mz(v){uset('mz',v)},open(v){if(buy('Apertura mercati',REG[v].open)){G.open[v]=1;G.aware[v]=Math.max(G.aware[v],.012);G.dealers[v]=Math.max(G.dealers[v],Math.min(8,REG[v].max*.12));goals();render()}},
  dt(v){G.dt=+v;render()},pt(v){G.pt=+v;render()},div(v){G.div=G.share<1?Math.max(.2,+v):+v;render()},
  fair(){if(buy('Pubblicità',22e3)){G.fair=yr();render()}},offer(v,k){acceptOffer(k,v);render()},
  uset(v,k){uset(k,v)},sk(v){U.pg=1;uset('sk',v)},sy(v){uset('sy',+v)},more(){U.pg++;$('#spl').innerHTML=spList()},
  spon(v){signSponsor(U.sk,v,U.sk==='r'?U.sl:0,U.sy);goals();snack('Contratto firmato: '+plName(U.sk==='s'?'school':'r',v));render()},
  spend(v){const s=G.sp[+v],c=spYear(s)/4;ask('Interrompere il contratto?',`Paghi una penale di ${eu(c)}.`,'Interrompi',()=>{spend('Sponsorizzazioni',c);G.sp.splice(+v,1);render()})},
  gtab(v){uset('gr',v)},gmo(v){uset('gm',v)},gev(v){uset('ge',v)},
  hire(v){const a=hireA(v);if(a){snack(`${a.n} firma fino al ${+a.end}${canRace(a).length?'':'. Ora serve uno sci omologato per '+FIS[a.ev].n.toLowerCase()}`);render()}},
  arenew(v){const a=renewA(v);if(a){snack(`${a.n} resta fino al ${+a.end}`);render()}},
  fire(v){const a=G.ath.find(a=>a.i===+v);if(!a)return;ask('Interrompere il contratto?',`Paghi una penale di ${eu(a.cost/4)} e ${esc(a.n)} andrà da un altro marchio.`,'Interrompi',()=>{fireA(v);render()})},
  fb(v){uset('fb',v)},mt(v){uset('mt',v)},aq(v){uset('aq',v)},rt(v){U.rt=v;U.ds=null;render()},dk(v){uset('dk',v)},
  dnew(v){const at=U.tab==='atelier',m=at?cur():null;U.ds={k:v,pr:{...(m&&parK(m,v)||Object.values(DIY[v].D)[0])},n:'',m:m?m.id:U.mid,back:at?1:0};U.tab='ric';U.rt='mio';render();top0()},
  dver(v){const x=diyL().find(x=>x.id===v);U.ds={k:x.k,pr:{...x.pr},n:x.n,of:x.id,m:U.mid};render();top0()},
  dset(v,k){const D=U.ds,b=(DBASE[D.k]||{})[k];D.pr=normP(D.k,b?{...DIY[D.k].D[b[v]],...(D.k==='bind'?{di:D.pr.di,ma:D.pr.ma}:{po:D.pr.po})}:{...D.pr,[k]:v});render()},
  dback(){const b=U.ds.back;U.ds=null;if(b)U.tab='atelier';render();top0()},
  dgo(){const D=U.ds,x=diyStart(D.k,D.pr,D.n,D.of);if(!x)return;snack(`${x.n} in sviluppo: pronto tra ${diyWait(x)}`);ACT.dback()},
  ddel(v){const x=diyL().find(x=>x.id===v);ask('Eliminare '+x.n+'?','Il progetto si perde e lo sviluppo non viene rimborsato.','Elimina',()=>{diyDel(v);render()})},
  res(v){if(!G.res&&buy(TECH[v].n,TECH[v].c,'imm',60)){G.res={id:v,left:TECH[v].m};render()}},
  ck(v){U.cmp=-1;U.cp=1;uset('seg',{ski:'pi',boot:'bpi',pole:'ppi'}[v])},seg(v){U.cmp=-1;U.cp=1;uset('seg',v)},aall(){uset('aa',1)},cmore(){uset('cp',(U.cp||1)+1)},cs(v){U.cs=+v;render()},cmp(v){U.cmp=+v;U.cs=1;render();$('#cmp').scrollIntoView({block:'center'})},
  tutoff(){G.tut=0;render()},renew(v){const m=model(v);startRenew(m);if(m.rn)snack('Collezione nuova in lavorazione: pronta tra due mesi');render()},
  cv(v){uset('cv',v)},qmore(){uset('qn',(U.qn||1)+1)},
  bman(v){U.bm=U.bm===v?'':v;U.bn=1;render();const e=$('#bman');if(e)e.scrollIntoView({block:'start'})},bmore(){uset('bn',(U.bn||1)+1)},bpr(v){if(bound(G.own[U.bm],'name'))return;G.own[U.bm].pr=+v;syncComp();render()},bdv(v){G.own[U.bm].dv=+v;syncComp();render()},
  bren(v){const t=brandDo(U.bm,'ren',CP[+v]);if(t)snack(t);render()},bout(v){const c=CP[+v];if(bound(G.own[U.bm],'team'))return;ask('Ritirare '+c.n+'?','Esce dal catalogo e non torna. Meno modelli da gestire alzano un po\' il margine.','Ritira',()=>{snack(brandDo(U.bm,'out',c));render()})},
  bnew(b){const s=SEG[U.bs]&&brandEst()[b].k[SEG[U.bs].k]?U.bs:CP.filter(c=>c.b===b).sort((x,y)=>vt(cScore(y),y.seg)-vt(cScore(x),x.seg))[0].seg,l=CPS[s].filter(c=>c.b===b),t=brandDo(b,'new',l[0]||pick(CPS[s]));if(t)snack(t);render()},
  nd(v){U.nd=v;U.tab='acq';render();toNeg()},neg(v){const [k,id]=v.split(':'),d=startDeal(k,id);if(!d)return;U.nd=v;U.no=U.ns=null;render();toNeg()},
  nq(v){const d=cur3();if(d&&!d.n&&+v>ownQ(d.id)){d.q=+v;U.no=null;render()}},npay(v){offOf(cur3()).pay=+v;render()},nprom(v){const o=offOf(cur3());o[v]=o[v]?0:1;render()},
  noff(){const d=cur3(),o=offOf(d);negEnd(d,dealOffer(d,o))},ntake(){const d=cur3();negEnd(d,dealTake(d))},
  ndd(){const d=cur3();if(dealDd(d))U.no=null;render()},nex(){const d=cur3(),c=exCost(d);ask('Bloccare la trattativa?',`Versi ${eu(c)} di caparra: per tre mesi nessun rivale. Si scala dal prezzo, ma la perdi se l'affare salta.`,'Versa',()=>{dealEx(d);render()})},
  nsign(){const d=cur3(),c=signCash(d);ask(`Firmare per ${dName(d)}?`,`Paghi ${eu(c)} ora. È un'acquisizione simulata.`,'Firma',()=>{if(dealSign(d)){U.no=null;goals();syncComp()}else snack('Cassa insufficiente');render()})},
  nquit(){const d=cur3();ask('Lasciare il tavolo?',isBuy(d)?(d.ok?'Avevi un accordo: perdi un po\' di reputazione. ':'')+'Per qualche mese non se ne riparla.'+(d.dep?' Perdi la caparra.':''):'I compratori se ne vanno.','Lascia',()=>{dealQuit(d);render()})},
  sok(v){const d=cur3(),b=d.by[+v];ask(`Vendere ${dName(d)}?`,`${RIV[b.n]} paga ${eu(bidEur(d,b))}.`,'Vendi',()=>{saleOk(d,b);U.bm='';syncComp();render()})},sask(v){const d=cur3(),b=d.by[+v],c=saleAsk(d,b,offS(d));if(c==='bvia')snack(RIV[b.n]+' se ne va');render()},
  bsell(v){ask(`Vendere ${BRAND[v].n}?`,`Incassi ${eu(quickEur('s',v))}, il 15% in meno del valore. Cercando compratori puoi avere di più.`,'Vendi',()=>{sellBrand(v);render()})},boost(v){boostBrand(v);render()},
  fsell(v){ask(`Vendere ${FIRM[v].n}?`,`Incassi ${eu(quickEur('z',v))}. Cercando compratori puoi avere di più.`,'Vendi',()=>{sellFirm(v);render()})},
  ft(v){uset('ft',v)},loan(v){v=+v;if(v<=debtFree()+1){borrow(U.lt,v);render()}},repay(v){const l=G.loans.find(x=>x.id===+v);if(l)repay(v,l.p);render()},fact(){factoring();render()},
  inv(){ask('Cedere il 10% dell\'azienda?',`Un socio versa circa ${eu(value()*.1/.9*.93)}. Vorrà almeno il 20% degli utili come dividendo.`,'Cedi',()=>{invest();render()})},
  bback(){const c=buyback();if(G.cash>=c){G.cash-=c;G.cap-=c;G.share=Math.min(1,G.share/.9);render()}},ins(v){G.ins[v]=G.ins[v]?0:1;render()},
  reset(){ask('Iniziare una nuova partita?','La partita attuale verrà cancellata da questo browser.','Nuova partita',()=>{G=null;U.ds=null;GH={};save();render();top0()})},
  export(){const d=$('#dlg');d.innerHTML=`<div class="stackv"><h3>Salvataggio</h3><p>Si salva da sola qui. Copia il codice per spostarla su un altro dispositivo.</p><textarea id="sv" rows="5" readonly aria-label="Codice di salvataggio"></textarea><div class="row"><button class="bt p" id="cp">Copia</button><button class="bt" id="im">Carica un altro codice</button><button class="bt" id="dn">Chiudi</button></div></div>`;$('#sv').value=JSON.stringify(G);$('#cp').onclick=async()=>{try{await navigator.clipboard.writeText($('#sv').value);$('#cp').textContent='Copiato'}catch(e){$('#sv').select()}};$('#dn').onclick=()=>d.close();$('#im').onclick=()=>ACT.import();if(!d.open)d.showModal()},
  import(){const d=$('#dlg');d.innerHTML=`<div class="stackv"><h3>Carica un salvataggio</h3><label for="sv">Incolla il codice</label><textarea id="sv" rows="5"></textarea><p id="er" class="bad"></p><div class="row"><button class="bt p" id="ld">Carica</button><button class="bt" id="dn">Annulla</button></div></div>`;$('#ld').onclick=()=>{try{const g=JSON.parse($('#sv').value);if(!okSave(g))throw 0;load(g);d.close()}catch(e){$('#er').textContent='Codice non valido: controlla di averlo copiato per intero.'}};$('#dn').onclick=()=>d.close();if(!d.open)d.showModal()}
};
/* I salvataggi finiscono in HTML e SVG: accetta solo dati ben formati */
const hex=c=>/^#[0-9a-f]{6}$/i.test(c), num=x=>Number.isFinite(x);
function clean(o,key){if(typeof o==='string')return ['name','nm','h','d'].includes(key)||(key==='img'?/^(data:image\/png;base64,[A-Za-z0-9+/=]*)?$/.test(o):!/[<>"]/.test(o));if(o&&typeof o==='object')return keys(o).every(k=>!/[<>"]/.test(k)&&clean(o[k],k));return true}
const okGfx=g=>g&&['c1','c2','c3','txt'].every(k=>hex(g[k]))&&['cs','cb','ct','cu','cm','to','lc'].every(k=>!g[k]||hex(g[k]))&&(g.x||[]).every(hex)&&['ps','pr','po','o2','bs','bx','by','mz','mx','my','lx','ly','lz','lr','ln','br','mr'].every(k=>g[k]===undefined||num(g[k]))&&FSL.every(q=>!g[q+'k']||(Object.hasOwn(FLAG,g[q+'k'])&&['x','y','z','r'].every(p=>num(g[q+p]))&&Object.hasOwn(FLAGS,g[q+'s'])&&(!g[q+'b']||hex(g[q+'b']))))&&Array.isArray(g.st)&&g.st.every(t=>hex(t.c)&&(t.k==='s'?num(t.x)&&num(t.y)&&num(t.z):Array.isArray(t.p)&&t.p.every(num)&&num(t.w)));
/* Campi aggiunti dopo la versione 2: possono mancare nelle partite vecchie, ma se ci sono devono essere numeri */
const nums=a=>Array.isArray(a)&&a.every(num), obj=o=>o&&typeof o==='object'&&!Array.isArray(o);
const okNew=g=>(!g.hs||(obj(g.hs)&&Object.values(g.hs).every(nums)))&&(!g.qs||(Array.isArray(g.qs)&&g.qs.every(q=>obj(q)&&num(q.y)&&keys(KIND).every(k=>obj(q[k])&&nums(Object.values(q[k]))))))&&(!g.own||(obj(g.own)&&keys(g.own).every(b=>BRAND[b]&&num(g.own[b].q)&&['pr','dv','mg'].every(k=>g.own[b][k]===undefined||num(g.own[b][k])))))&&g.models.every(m=>(!m.adj||(obj(m.adj)&&nums(Object.values(m.adj))))&&(!m.hs||(Array.isArray(m.hs)&&m.hs.every(nums)))&&(!m.sz||(obj(m.sz)&&nums(Object.values(m.sz))))&&(!m.add||(Array.isArray(m.add)&&m.add.every(a=>obj(a)&&num(a.t)&&(a.k==='vol'?!!VOL[a.v]&&!!m.vol:a.k==='fl'?num(a.v)&&a.v>=30&&a.v<=150&&!!m.fl:a.k==='len'&&num(a.v)&&a.v>=15&&a.v<=225))))&&['vy','rn','rt','ry0'].every(k=>m[k]===undefined||num(m[k])));
const zOk=o=>o===undefined||o===null||(obj(o)&&Object.values(o).every(x=>num(x)&&x>=0)&&keys(o).every(k=>num(+k)));
const okPlus=g=>g.models.every(m=>['zs','pz','zt','zl','zy'].every(k=>zOk(m[k])))
  &&(!g.st||(Array.isArray(g.st)&&g.st.every(s=>obj(s)&&STK[s.k]&&REG[s.r]&&(s.k==='sta'?!!RZ[s.z]:s.z==='')&&['id','t','u','rev','mg','u1','p1'].every(k=>num(s[k])))))
  &&(!g.ed||(Array.isArray(g.ed)&&g.ed.every(e=>obj(e)&&KIND[e.k]&&g.models.some(m=>m.id===e.m)&&hex(e.c)&&typeof e.a==='string'&&typeof e.nm==='string'&&['id','n','left','av','p','t','rev'].every(k=>num(e[k]))&&(e.dn===undefined||num(e.dn)))))
  &&(!g.cw||(Array.isArray(g.cw)&&g.cw.every(x=>obj(x)&&num(x.y)&&num(x.me)&&(x.b==='me'||!!BRAND[x.b]))))&&(!g.sc||(SCN[g.sc.id]&&num(g.sc.end)&&num(g.sc.done)&&(g.sc.at===undefined||num(g.sc.at))))
  &&(!g.mv||(obj(g.mv)&&placeOk(g.mv.hq,g.mv.pl)&&num(g.mv.left)&&g.mv.left>0&&g.mv.left<=6))&&(!g.rd||num(g.rd))&&okDeals(g);
const okSave=g=>!!(g&&(g.v===1||g.v===2)&&g.co&&hex(g.co.color)&&(Object.hasOwn(HQ,g.co.hq)||Object.hasOwn(HQOLD,g.co.hq))&&(!g.co.pl||(SEDI[g.co.hq]||[]).some(z=>z.id===g.co.pl))&&DIFF[g.diff]&&num(g.cash)&&num(g.t)&&okDiy(g)&&Array.isArray(g.models)&&g.models.every(m=>SEG[m.seg]&&num(m.id)&&num(m.price)&&okGfx(m.gfx)&&keys(m.lens).length&&keys(m.lens).every(L=>+L>0)&&PKS[SEG[m.seg].k].every(k=>okPart(g,k,m[k]))&&(m.tail_===undefined||okPart(g,'tail',m.tail_))&&(m.tx===undefined||(num(m.tx)&&m.tx>=5&&m.tx<=20))&&(m.mp===undefined||(num(m.mp)&&Math.abs(m.mp)<=80))&&(SEG[m.seg].k!=='boot'||(m.fl&&m.vol&&num(m.last)&&num(m.flex)&&num(m.lean)))&&(SEG[m.seg].k!=='pole'||num(m.dia)))&&Array.isArray(g.news)&&(!g.cv||(Array.isArray(g.cv.nw)&&Array.isArray(g.cv.log)&&g.cv.log.every(num)&&['ev','out','tn','bw'].every(k=>g.cv[k]&&typeof g.cv[k]==='object')))&&okNew(g)&&okPlus(g)&&clean(g));
function load(g){G=migrate(g);syncComp();U.ds=null;GH={};U.mid=0;U.tab='sede';if(!U.sr)U.sr=G.co.hq;render()}

document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b&&!b.disabled&&ACT[b.dataset.a])return ACT[b.dataset.a](b.dataset.v,b.dataset.k);
  if(e.target.id==='map'&&MP){const r=e.target.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top,n=MP.reduce((a,p)=>{const d=Math.hypot(p[0]-x,p[1]-y);return d<a[0]?[d,p[2]]:a},[26,null]);if(n[1]){U.sq=n[1][1];U.pg=1;if(U.sk==='s'){const s=SCHOOL.find(s=>s[2]===n[1][0]);U.sq=s?s[1]:''}$('#q-sq').value=U.sq;$('#spl').innerHTML=spList()}}});
document.addEventListener('input',e=>{const t=e.target,d=t.dataset;
  if(t.id==='n-name'){NEW.name=t.value;$('#hero').innerHTML=hero();return}
  if(!G)return;if(d.noff){const x=cur3(),o=offOf(x);o.a=r3(askEur(x)*+t.value/100);$('#o-noff').textContent=offTx(x,o.a);return}
  if(d.nsale){const x=cur3();offS(x);U.ns.x=+t.value/100;$('#o-nsale').textContent=eu(offS(x));document.querySelectorAll('[data-a=sask]').forEach(e=>e.textContent='Chiedi '+keu(offS(x)));return}
  const m=G.models.length&&U.tab==='atelier'?cur():null;
  if(t.id==='q-sq'){U.sq=t.value;U.pg=1;$('#spl').innerHTML=spList();drawMap()}
  else if(t.id==='q-cq'){U.cq=t.value;U.cp=1;const x=document.createElement('div');x.innerHTML=vConc();$('#ctab').innerHTML=x.querySelector('#ctab').innerHTML}
  else if(t.id==='m-name'){m.name=t.value||'Senza nome';$('#mname').textContent=m.name;live2(m)}
  else if(d.r){const k=d.r,v=+t.value;if(k==='flex'&&m.fl){if(v!==m.flex)delete m.fl[m.flex];m.fl[v]=1}m[k]=v;if(k==='waist'){for(const q of ['tip','tail'])if(m[q]<m.waist+4){m[q]=m.waist+4;const r=$('#r-'+q);if(r){r.value=m[q];$('#o-'+q).textContent=FM[q](m[q])}}}else if((k==='tip'||k==='tail')&&m[k]<m.waist+4){m[k]=m.waist+4;t.value=m[k]}$('#o-'+k).textContent=FM[k](m[k]);live2(m)}
  else if(d.dp&&U.ds){const k=d.dp.slice(2),q=DIY[U.ds.k].p.find(q=>q.k===k);U.ds.pr[k]=+t.value;U.ds.pr=normP(U.ds.k,U.ds.pr);$('#o-d_'+k).textContent=parV(q,U.ds.pr[k]);dsLive()}
  else if(t.id==='d-name'){U.ds.n=t.value}
  else if(d.vol){const old=m.vol[d.vol];m.vol[d.vol]=+t.value;if(volOf(m.last)===d.vol)m.last=+t.value;$('#vo-'+d.vol).textContent=t.value+' mm';live2(m)}
  else if(d.len){m.lens[d.len]=+t.value;const x=dims(m,+d.len);$('#lr-'+d.len).innerHTML='<b>'+v1(x.R)+' m</b>';$('#ld-'+d.len).textContent=`${v1(x.tip)} / ${v1(x.waist)} / ${v1(x.tail)}`;live2(m)}
  else if(d.g){if(/^x\d$/.test(d.g))m.gfx.x[+d.g[1]]=t.value;else m.gfx[d.g]=t.value;live2(m)}
  else if(d.gn){const k=d.gn.slice(2);m.gfx[k]=+t.value;$('#o-g_'+k).textContent=t.value+(['pr','lr'].includes(k)?'°':k==='ln'?'':'%');live2(m)}
  else if(t.id==='t-w'){U.tw=+t.value;$('#o-tw').textContent=U.tw}else if(t.id==='t-col')U.tc=t.value;
  else if(d.pr){const x=model(d.pr);x.price=+t.value;$('#po-'+d.pr).textContent=eu(x.price)}
  else if(d.mk){G.mk[d.mk]=+t.value;$('#mo-'+d.mk).textContent=eu(t.value)}
  else if(d.wh){G.wh=1-t.value/100;$('#o-wh').textContent=t.value+'%'}
  else if(d.plan||d.out){const x=model(d.plan||d.out),v=clamp(Math.round(+t.value||0),0,50000);if(d.plan){setPlan(x,v);if($('#zbox'))$('#zbox').innerHTML=zBox()}else x.out=v;$('#cap').innerHTML=capBox()}
  else if(d.pz){const x=zCur();if(!x||!x.pz)return;x.pz[d.pz]=0;const rest=sum(lensOf(x),L=>+x.pz[L]||0);x.pz[d.pz]=clamp(Math.round(+t.value||0),0,50000-rest);x.plan=rest+x.pz[d.pz];$('#ztot').textContent=nf(x.plan);const e=$('#pl-'+x.id);if(e)e.value=x.plan;$('#cap').innerHTML=capBox()}
  if(!m)save()});
document.addEventListener('toggle',e=>{const k=e.target.dataset?.dt;if(k)U[k]=e.target.open?1:0},true);
document.addEventListener('change',e=>{const t=e.target,d=t.dataset;if(t.id==='n-hq'){NEW.hq=t.value;NEW.pl='';render()}else if(t.id==='n-pl'){NEW.pl=t.value;render()}else if(t.id==='v-hq'){U.mq=t.value;U.mp='';U.dmv=1;render()}else if(t.id==='v-pl'){U.mq=$('#v-hq').value;U.mp=t.value;U.dmv=1;render()}else if(t.id==='n-col'){NEW.color=t.value;render()}else if(t.id==='pick'){U.mid=+t.value;render()}
  else if(d.ds&&U.ds)ACT.dset(t.value,d.ds);else if(d.dp&&U.ds)render();else if(t.id==='d-mod'){U.ds.m=+t.value;render()}
  else if(t.id==='d-from'){const x=diyL().find(x=>x.id===t.value);if(t.value){U.ds.pr={...(x?x.pr:DIY[U.ds.k].D[t.value])};render()}}
  else if(t.id==='lim'){G.lim=t.checked?1:0;save()}else if(t.id==='ct'){G.ct=t.checked?1:0;save()}else if(t.id==='hedge'){G.hedge=t.checked?1:0;render()}else if(d.auto){G.sp[+d.auto].auto=t.checked?1:0;save()}
  else if(d.mf){if(Object.hasOwn(KIND,t.value))G.mf[d.mf]=t.value;else delete G.mf[d.mf];save()}
  else if(d.gv){const g=cur().gfx,o=t.checked;if(d.gv==='l')g.lk=o?'':'no';else g[d.gv==='b'?'sb':'sm']=o?1:0;render()}
  else if(d.gn&&U.tab==='atelier'){trackG(cur());if($('#gund'))$('#gund').innerHTML=undoB(cur());save()}
  else if(d.gc){cur().gfx[d.gc]=t.checked?1:0;render()}else if(d.gs){cur().gfx[d.gs]=t.value;render()}
  else if(t.id==='g-file'&&t.files[0])upload(t.files[0]);
  else if(d.u){if(d.u==='sr')U.pg=1;uset(d.u,t.value)}else if(d.la){uset('la',+t.value)}
  else if(d.len||d.g||d.pr||d.wh||d.vol||d.r==='price'||d.r==='flex'||t.id==='t-col')render();else if(G)save()});
/* Il logo caricato viene ridotto e trasformato in PNG: nessun file esterno resta collegato */
function upload(f){
  if(f.size>8e6)return snack('File troppo grande: massimo 8 MB');const u=URL.createObjectURL(f),i=new Image();i.onerror=()=>{URL.revokeObjectURL(u);snack('Immagine non leggibile: prova con un PNG o un SVG')};
  i.onload=()=>{const w=i.naturalWidth||300,h=i.naturalHeight||300,k=280/Math.max(w,h),c=document.createElement('canvas');c.width=c.height=280;c.getContext('2d').drawImage(i,(280-w*k)/2,(280-h*k)/2,w*k,h*k);URL.revokeObjectURL(u);const s=c.toDataURL('image/png');if(s.length>2.4e5)return snack('Immagine troppo complessa: prova con un logo più semplice');const g=cur().gfx;g.img=s;g.lk='img';U.dg='l';U.gx='scr';snack('Logo caricato: trascinalo dove vuoi');render()};i.src=u}
/* Disegno a mano libera e trascinamento di logo e testi */
let D=null;
const pos=(svg,e)=>{const p=new DOMPoint(e.clientX,e.clientY).matrixTransform((svg.querySelector('.rot')||svg).getScreenCTM().inverse()),S=space(cur());return [Math.round(p.x/S.L*1e4)/10,Math.round(p.y*10)/10,S]};
function place(m,x,y,S){const g=m.gfx,a=Math.round(clamp(x/10,0,100)*10)/10,b=Math.round(clamp(y/S.H*100,-95,95)),k=U.dg;g[k+'x']=a;g[k+'y']=b;redraw(m);for(const [q,v] of [[k+'x',a],[k+'y',b]]){const r=$('#r-g_'+q);if(r){r.value=v;$('#o-g_'+q).textContent=v+'%'}}}
document.addEventListener('pointerdown',e=>{const s=e.target.closest('.draw');if(!s||!G)return;const m=cur();if(!canDraw(m))return;e.preventDefault();const [x,y,S]=pos(s,e),st=m.gfx.st,g=Date.now();s.setPointerCapture?.(e.pointerId);
  if(U.gx!=='draw'){
    const g0=m.gfx,z=e.target.closest('.hsz');if(z){const k=SZK(U.dg),cx=g0[U.dg+'x']/100*S.L,fa=g0[U.dg+'s']==='fas'&&S.k!=='boot'&&FSL.includes(U.dg),cy=fa?0:g0[U.dg+'y']/100*S.H,ds=(x,y)=>fa?Math.abs(x*S.L/1000-cx):Math.hypot(x*S.L/1000-cx,y-cy);D={sz:k,s,ds,v:g0[k],d:Math.max(4,ds(x,y))};return}
    const q=e.target.closest('[data-el]')?.dataset.el||nearEl(g0,x,y,S);if(!q)return;const ch=U.dg!==q;U.dg=q;if(['scr','flg'].includes(U.gx))U.gx=FSL.includes(q)?'flg':'scr';D={mv:1,s,ch,dx:g0[q+'x']*10-x,dy:g0[q+'y']/100*S.H-y};selBox();return}
  if(U.tool==='e'){D={e:1,s};erase(m,x,y,S);return}
  if(st.length>=160)return snack('Limite di 160 segni raggiunto');const mir=U.mir&&S.k!=='boot';
  if(U.tool==='s'){const a={k:'s',s:U.ts,c:U.tc,z:Math.max(8,U.tw),x,y,g,r:S.up};st.push(a);if(mir&&y)st.push({...a,y:-y});render();return}
  const a={k:'p',c:U.tc,w:U.tw,p:[x,y,x+.1,y],g};st.push(a);D={s,a};if(mir){D.b={...a,p:[x,-y,x+.1,-y]};st.push(D.b)}redraw(m)});
document.addEventListener('pointermove',e=>{if(!D)return;const m=cur(),s=document.querySelector(`.draw[data-half="${D.s.dataset.half}"]`);if(!s)return;const [x,y,S]=pos(s,e);if(D.mv)return place(m,x+D.dx,y+D.dy,S);if(D.sz){const k=D.sz,v=clamp(Math.round(D.v*D.ds(x,y)/D.d/5)*5,40,FSL.includes(k[0])?400:k==='lz'?300:240);if(v!==m.gfx[k]){m.gfx[k]=v;redraw(m);const r=$('#r-g_'+k);if(r){r.value=v;$('#o-g_'+k).textContent=v+'%'}}return}if(D.e)return erase(m,x,y,S);const p=D.a.p,n=p.length;if(Math.hypot((x-p[n-2])*S.L/1000,y-p[n-1])<(S.k==='pole'?3:5)||n>700)return;p.push(x,y);if(D.b)D.b.p.push(x,-y);redraw(m)});
for(const v of ['pointerup','pointercancel'])document.addEventListener(v,()=>{if(D){D=null;render()}});
function erase(m,x,y,S){const q=S.L/1000,n=m.gfx.st.length;m.gfx.st=m.gfx.st.filter(t=>{if(t.k==='s')return Math.hypot((t.x-x)*q,t.y-y)>t.z;for(let i=0;i<t.p.length;i+=2)if(Math.hypot((t.p[i]-x)*q,t.p[i+1]-y)<t.w/2+7)return false;return true});if(m.gfx.st.length!==n)redraw(m)}
/* Proprietà che regola la grandezza di ogni elemento */
const SZK=q=>({b:'bs',m:'mz',l:'lz'})[q]||q+'z';
/* L'elemento più vicino al dito, entro un sesto della lunghezza */
function nearEl(g,x,y,S){let b=null,d=S.L/6;for(const q of ['b','m','l',...FSL]){if(FSL.includes(q)?!hasF(g,q):q==='l'?g.lk==='no':!g[q==='b'?'sb':'sm'])continue;const v=Math.hypot(q==='b'&&g.mode==='rip'?0:(x/1000-g[q+'x']/100)*S.L,y-g[q+'y']/100*S.H);if(v<d){d=v;b=q}}return b}
/* Ingombro dell'elemento nelle coordinate del disegno; per le bandiere conta il contorno, non la parte tagliata */
function boxIn(rt,e){const t=e.querySelector('.bb');if(!t)return e.getBBox();const b=t.getBBox(),M=rt.getCTM().inverse().multiply(t.getCTM()),l=[[0,0],[1,0],[0,1],[1,1]].map(([i,j])=>new DOMPoint(b.x+i*b.width,b.y+j*b.height).matrixTransform(M)),x=l.map(p=>p.x),y=l.map(p=>p.y),x0=Math.min(...x),y0=Math.min(...y);return {x:x0,y:y0,width:Math.max(...x)-x0,height:Math.max(...y)-y0}}
/* Riquadro attorno all'elemento scelto, con il pallino per la grandezza */
function selBox(){
  document.querySelectorAll('.hbx').forEach(e=>e.remove());if(!G||U.tab!=='atelier'||U.step!=='gfx'||!['scr','flg'].includes(U.gx)||FSL.includes(U.dg)!==(U.gx==='flg'))return;const s=$('#side .draw[data-half=s0]'),e=s&&s.querySelector(`[data-el="${U.dg}"]`);if(!e)return;const b=boxIn(s.querySelector('.rot'),e);if(!b.width)return;
  /* Riquadro e pallino restano dentro il disegno; il pallino misura sempre 8 pixel, con un'area di tocco più larga */
  const m=cur(),k=kind(m),rt=s.querySelector('.rot'),M=rt.getScreenCTM(),px=1/(Math.hypot(M.a,M.b)||1),v=s.viewBox.baseVal,[X0,Y0,X1,Y1]=k==='boot'?[v.x,v.y,v.x+v.width,v.y+v.height]:[v.y,-v.x-v.width,v.y+v.height,-v.x],p=4*px,r=8*px,g=m.gfx;
  const x0=Math.max(X0+px,b.x-p),y0=Math.max(Y0+px,b.y-p),x1=Math.min(X1-px,b.x+b.width+p),y1=Math.min(Y1-px,b.y+b.height+p),cx=Math.min(x1,X1-r-px),cy=Math.min(y1,Y1-r-px),S=space(m),h=Math.max(r,Math.min(18*px,.6*Math.hypot(cx-g[U.dg+'x']/100*S.L,cy-g[U.dg+'y']/100*S.H)));
  const re=(a)=>`<rect x="${x0}" y="${y0}" width="${Math.max(1,x1-x0)}" height="${Math.max(1,y1-y0)}" rx="${3*px}" ${a} vector-effect="non-scaling-stroke"/>`,w=document.createElementNS('http://www.w3.org/2000/svg','g');w.setAttribute('class','hbx');w.setAttribute('data-el',U.dg);
  w.innerHTML=re('fill="#fff" fill-opacity=".01" stroke="#14181b" stroke-width="3"')+re('fill="none" stroke="#ffe14a" stroke-width="1.6" stroke-dasharray="5 3"')+(g.mode==='rip'&&U.dg==='b'?'':`<circle cx="${cx}" cy="${cy}" r="${r}" fill="#ffe14a" stroke="#14181b" stroke-width="${1.5*px}"/><circle class="hsz" cx="${cx}" cy="${cy}" r="${h}" fill="#fff" fill-opacity=".01"/>`);
  rt.append(w);
}
/* Aggiorna solo il contenuto degli SVG: l'elemento con il puntatore catturato resta al suo posto */
function redraw(m){const put=(q,l,p)=>l.forEach((c,i)=>{const s=document.querySelector(`${q} [data-half="${p}${i}"]`);if(s){s.setAttribute('viewBox',c.vb);s.innerHTML=c.g}});put('#side',sides(m),'s');if($('#cv'))put('#cv',canvases(m),'');selBox()}
addEventListener('resize',()=>{if(G&&U.tab==='spon')drawMap()});
for(const v of ['pointerover','pointerdown'])document.addEventListener(v,e=>{const q=e.target.dataset?.read;if(q)e.target.closest('figure').querySelector('output').textContent=q});

function start(d){
  let g=d&&d.G;if(!g)try{g=JSON.parse(localStorage.getItem(KEY))}catch(e){}
  if(d&&d.U)U={...U,...d.U};if(d&&d.NEW)NEW={...NEW,...d.NEW};if(!Object.hasOwn(HQ,NEW.hq))NEW.hq='it';if(!(SEDI[NEW.hq]||[]).some(z=>z.id===NEW.pl))NEW.pl='';
  if(g&&okSave(g)){const t=U.tab,i=U.mid;load(g);if(V[t]&&t!=='sede'){U.tab=t;U.mid=i;render()}}else render()}
window.claude?.hot?.snapshot?.(()=>({G,U,NEW}));
if(window.claude?.hot?.ready)window.claude.hot.ready(start);else start(window.claude?.hot?.data??{});
}

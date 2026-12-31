/* Coppa del Mondo: calendario vero 2026/27 (ripetuto ogni stagione), atleti inventati, marchi reali */
/* mese (0 = gennaio), giorno 2026/27, località, paese, genere, gare. Fonte: calendario FIS 2026/27 com'era previsto */
const CAL=[
 [9,25,'Sölden','at','m','GS'],[9,24,'Sölden','at','w','GS'],
 [10,15,'Levi','fi','m','SL'],[10,14,'Levi','fi','w','SL'],[10,22,'Gurgl','at','m','SL'],[10,21,'Gurgl','at','w','SL'],[10,28,'Copper Mountain','us','m','SG GS'],[10,28,'Killington','us','w','GS SL'],
 [11,3,'Beaver Creek','us','m','DH DH SG GS'],[11,5,'Mont Tremblant','ca','w','GS GS'],[11,11,'Beaver Creek','us','w','DH DH SG'],[11,12,'Val d\'Isère','fr','m','GS SL'],[11,18,'Val Gardena','it','m','SG DH'],[11,18,'St. Moritz','ch','w','SG SG GS'],[11,20,'Alta Badia','it','m','GS SL'],[11,22,'Courchevel','fr','w','SL'],[11,23,'Madonna di Campiglio','it','m','SL'],[11,28,'Bormio','it','m','DH SG'],[11,28,'Gosau','at','w','GS SL'],
 [0,2,'Kranjska Gora','si','m','GS SL'],[0,4,'Flachau','at','w','GS SL'],[0,9,'Adelboden','ch','m','GS SL'],[0,9,'Val di Fassa','it','w','DH SG'],[0,15,'Wengen','ch','m','SG DH SL'],[0,15,'Cortina d\'Ampezzo','it','w','DH DH SG'],[0,19,'Plan de Corones','it','w','GS'],[0,22,'Kitzbühel','at','m','SG DH SL'],[0,23,'Jasná','sk','w','GS SL'],[0,26,'Schladming','at','m','GS SL'],[0,29,'Kranjska Gora','si','w','GS SL'],[0,30,'Chamonix','fr','m','SL'],
 [1,20,'Garmisch-Partenkirchen','de','m','DH SG'],[1,20,'Lenzerheide','ch','w','SG SG'],[1,27,'Saalbach','at','m','DH SG'],[1,27,'Garmisch-Partenkirchen','de','w','DH DH'],
 [2,6,'Kvitfjell','no','m','DH SG'],[2,6,'Soldeu','ad','w','GS SL'],[2,12,'Kvitfjell','no','w','DH SG'],[2,13,'Åre','se','m','GS SL'],[2,20,'Finali di Sun Valley','us','m','DH SG GS SL',1],[2,20,'Finali di Sun Valley','us','w','DH SG GS SL',1]
].map(([mo,d,v,c,g,e,fin])=>({mo,d,v,c,g,e:e.split(' '),fin}));
const RMO=[9,10,11,0,1,2];
/* Mondiali negli anni dispari, Giochi ogni quattro. Le sedi non ancora assegnate restano senza nome */
const BIG=y=>y%4===2?{k:'g',n:y===2030?'Giochi olimpici, Alpi francesi':y===2034?'Giochi olimpici, Utah':'Giochi olimpici',c:{2030:'fr',2034:'us'}[y]}:y%2?{k:'m',n:'Mondiali'+({2027:' di Crans-Montana',2029:' di Narvik',2031:' di Val Gardena'}[y]||''),c:{2027:'ch',2029:'no',2031:'it'}[y]}:null;
/* Quanto un paese segue le gare: stima di gioco */
const FOL={at:1,ch:.9,it:.8,si:.8,no:.7,fr:.7,de:.6,se:.6,ad:.5,hr:.5,ca:.4,us:.35,fi:.5,cz:.4,sk:.4,jp:.25,pl:.3,es:.25};
/* Nomi inventati, per nazione */
const ANM={
 at:[22,'Matthis Jonas Florian Lukas Valentin Raphael Simon Kilian','Lena Magdalena Theresa Elisa Hannah Viktoria Nora Marlene','Brunegg Achwald Steinlech Hochfirn Obergratz Tauernig Wildkar Rossbrand Almreiter Sonnkogl Zirmer Eisgrub Lahngang Kargruber'],
 ch:[19,'Nils Gian Urs Flurin Loris Damian Silvan Beat','Mirja Ladina Seraina Alina Corinne Joana Livia Selina','Furggler Gratwyler Pontresch Sassalb Rothflueh Bergmatten Chrachen Tschierva Murtel Surlej Gletschi Vallorbin'],
 it:[17,'Tommaso Nico Davide Andrea Pietro Matteo Riccardo Samuele','Giada Sofia Chiara Ilaria Marta Beatrice Alice Greta','Valgardena Zangrandi Pontresi Belmonti Cimadoro Ghiacciaro Nevegal Roccapiana Larisetti Malgarini Passerin Stelvini'],
 fr:[14,'Yanis Loïc Mathéo Bastien Rémi Antonin Hugo Corentin','Camille Manon Clémence Inès Margot Élodie Anaïs Justine','Morvillard Perrachon Roussey Aiguillard Combenoire Névache Belcombe Chardonnat Vallonet Montgirod Lachenal-Roy Grandcol'],
 no:[10,'Henrik Sondre Eirik Magnus Aksel Jonas Sander Vetle','Ingrid Thea Maren Synne Kajsa Ragnhild Hedda Amalie','Solvang Halvard Fonnskar Snøheim Breidal Isfoss Tindvik Kvitberg Storhaug Fjellro'],
 us:[10,'Ben Tyler Cole Ryan Mason Luke Hunter Wyatt','Amy Paige Kelsey Morgan Brooke Hailey Sierra Quinn','Hartwick Colbrook Ridgeway Snowden Aspenhill Whitlock Stonebrook Larkmoor Pinecrest Fallbrook'],
 de:[8,'Moritz Felix Anton Korbinian Leon Benedikt','Franziska Pauline Antonia Leonie Emma Carlotta','Wallgauer Karwendl Isartaler Firnbach Zugspitz Allgaier Kreuzeck Lechrain'],
 se:[7,'Elias Viktor Mattias Oskar Albin Emil','Ebba Moa Tilda Linnea Elsa Klara','Kronlid Kolstrand Fjällberg Norrskog Snöberg Vintermark Dalfors Isaksvik'],
 ca:[7,'Liam Ethan Owen Jacob Noah Étienne','Claire Megan Sophie Avery Laurence Taylor','Whitehorn Lakeshore Beaupin Fernleigh Tremblanc Birchall Snowcrest Kananask'],
 si:[5,'Jure Žan Miha Luka Anže Rok','Tina Neža Ana Maruša Ema Ilka','Podgorec Kranjak Triglavec Snežnik Planinc Ledinek Zelenec Vršičnik'],
 hr:[2,'Ivan Marko Filip','Petra Lea Dora','Velebitić Sljemenec Risnjak Učkarić'],cz:[2,'Jan Ondřej Kryštof','Tereza Klára Adéla','Sněžkov Horský-Brand Krkonoš Ledvinka'],
 fi:[2,'Eetu Joonas Lauri','Aino Venla Iida','Tunturila Lumikero Jäämaa Pohjanrinne'],sk:[2,'Matej Adam Samuel','Nina Zuzana Ema','Tatranec Chopkov Snežienka Roháčik'],
 jp:[2,'Ryo Kaito Sota','Aiko Yuna Hina','Morisada Yukimine Hakuzawa Kitamori'],pl:[1,'Kacper Mikołaj Jakub','Zofia Maja Hania','Giewoncki Rysowicz Halnicki Turnia'],nz:[1,'Finn Jack Hamish','Ruby Isla Mia','Remarkson Southpeak Wanakell Coronet']
};
const EVK=['SL','GS','SG','DH'], RB=()=>keys(BRAND).filter(b=>BRAND[b].race);
/* Costo annuo in base al livello */
const aCost=sk=>Math.round((8000+Math.pow(Math.max(0,sk-45),2.35)*22)/1000)*1000;
const aAsk=a=>Math.round(aCost(a.sk)*(1+Math.min(.5,(a.pts||0)/2600)+(a.pod?.05:0))/1000)*1000;
/* I più forti firmano solo con marchi conosciuti */
const aNeed=a=>Math.max(0,Math.round((a.sk-66)*2.6)), aOk=a=>G.rep>=aNeed(a);
const aEv=a=>EVK.filter(e=>e===a.ev||a.x[e]!==undefined), aSk=(a,e)=>e===a.ev?a.sk:a.x[e]===undefined?0:a.sk+a.x[e];
const seasonEnd=()=>mIdx()<3?yr():yr()+1, inSeason=mi=>mi>=9||mi<=2, hurt=(a,t=G.t)=>(a.inj||0)>t;
const wpick=(o,f)=>{const s=sum(o,f);let x=Math.random()*s;for(const v of o){x-=f(v);if(x<=0)return v}return o[o.length-1]};
const zOf=b=>BRAND[b].race+(G.wc.z[b]||0), brandFor=()=>wpick(RB(),b=>Math.pow(Math.max(4,zOf(b)-40),1.35));
function newName(c,g,used){
  const [,m,w,s]=ANM[c],F=(g==='m'?m:w).split(' '),L=s.split(' '),n=F.length*L.length,k=Math.floor(Math.random()*n);
  for(let i=0;i<n;i++){const j=(k+i*7+Math.floor(i/n*7))%n,x=F[j%F.length]+' '+L[Math.floor(j/F.length)];if(!used.has(x))return x}
  return F[0]+' '+L[0]+' jr.';
}
function newAth(g,used,young){
  const c=wpick(keys(ANM),k=>ANM[k][0]),n=newName(c,g,used),u=Math.random(),ev=wpick(EVK,e=>({SL:28,GS:27,SG:21,DH:24}[e]));used.add(n);
  const y=young?17+Math.floor(rnd(1,4)):Math.floor(rnd(20,35)),sk=Math.round(young?rnd(50,68):56+39*Math.pow(u,1.45)),x={},o=(e,p,a,b)=>{if(Math.random()<p)x[e]=-Math.round(rnd(a,b))};
  if(ev==='SL')o('GS',.5,3,12);if(ev==='GS'){o('SL',.45,3,12);o('SG',.45,3,12)}if(ev==='SG'){o('DH',.85,1,8);o('GS',.4,3,12)}if(ev==='DH')o('SG',.9,1,8);
  if(Math.random()<.07)for(const e of EVK)if(e!==ev&&x[e]===undefined)x[e]=-Math.round(rnd(5,13));
  return {i:++G.wc.n,n,g,c,y,ev,x,sk,pot:Math.min(98,Math.round(sk+(y<24?rnd(4,34):y<28?rnd(0,6):0))),f:0,b:brandFor(),pts:0,d:{},w:0,pod:0};
}
const usedN=()=>new Set([...G.wc.a,...G.ath].map(a=>a.n));
/* Nuova partita o salvataggio precedente: crea il circuito e simula la parte di stagione già corsa */
function wcInit(){
  const old=G.cup&&G.cup.b&&G.cup.b.me||0,mi=mIdx();G.wc={n:0,a:[],z:{}};G.rm=G.rm||{};G.ath=G.ath||[];
  const u=new Set(G.ath.map(a=>a.n));for(const g of ['m','w'])for(let i=0;i<84;i++)G.wc.a.push(newAth(g,u));
  for(const a of G.ath){const b=newAth(a.g,u);Object.assign(b,{n:a.n,ev:a.ev,sk:a.sk,cost:a.cost,b:'me',best:a.best,pts:(a.pts||0)*3,d:{[a.ev]:(a.pts||0)*3},y:Math.floor(rnd(22,29)),end:seasonEnd()+1});delete b.x[b.ev];b.pot=Math.max(b.sk,b.pot);for(const k in a)delete a[k];Object.assign(a,b)}
  G.cup={b:{},races:[]};
  if(inSeason(mi))for(const m of RMO){if(m===mi)break;runMonth(m,0)}
  if(old)G.cup.b.me=old*3;refreshPool();
}
const raceSki=(a,ev=a.ev)=>live().filter(m=>m.hom&&m.hom.includes(ev)&&(m.pub==='u'||(m.pub==='w')===(a.g==='w'))).sort((x,y)=>myScore(y)-myScore(x))[0];
const canRace=a=>aEv(a).filter(e=>raceSki(a,e));
/* Scarponi e bastoncini da gara tuoi aiutano l'atleta */
const gearBonus=ev=>['bra',ev==='SL'?'psl':'pgs'].reduce((x,s)=>x+Math.max(0,...live().filter(m=>m.seg===s).map(m=>(rel(m)-.9)*12)),0);
const DNF={SL:.17,GS:.1,SG:.08,DH:.05};
/* Quanto vale lo sci in gara: oltre la media dei modelli veri ogni miglioramento rende meno */
const skiPts=m=>{const r=myScore(m)/SAVG[m.seg];return 24+(r>1?Math.min(6,(r-1)*20):(r-1)*30)};
/* Una gara: livello, forma, materiali, tifo di casa e un po' di fortuna */
function runRace(ev,g,c,on,cc){
  const f=[];for(const a of G.wc.a)if(a.g===g&&aSk(a,ev)&&!hurt(a))f.push({a,s:aSk(a,ev)*.62+15.5+zOf(a.b)*.16+a.f+(a.c===c?1.5:0)+rnd(-9,9)});
  if(on)for(const a of G.ath)if(a.g===g&&aSk(a,ev)&&!hurt(a)){const k=a.i+ev,m=cc[k]===undefined?(cc[k]=raceSki(a,ev)||0):cc[k];if(m){if(cc['g'+ev]===undefined)cc['g'+ev]=gearBonus(ev);f.push({a,me:1,s:aSk(a,ev)*.62+skiPts(m)+Math.min(3,cc['g'+ev]*.5)+a.f+(a.c===c?1.5:0)+rnd(-9,9)})}}
  for(const x of f)if(Math.random()<DNF[ev])x.out=1;
  return f.sort((p,q)=>(p.out||0)-(q.out||0)||q.s-p.s);
}
const pName=x=>[x.a.n,x.me?'me':x.a.b];
/* Notorietà, reputazione e slancio delle vendite: più forti nel paese della gara, in quello dell'atleta e dove lo sci si segue */
function glory(a,pts,c){
  for(const r of keys(G.open)){const w=.25+(FOL[r]||.12)*.6+(r===c?.9:0)+(r===a.c?.9:0);G.aware[r]=clamp(G.aware[r]+pts*.00003*w*(1-G.aware[r]),0,.95);const q=G.rm[r]||0;G.rm[r]=q+pts*.0003*w*(1-q/.25)}
  G.rep=clamp(G.rep+pts*.0021,5,100);
}
const RSEG={sl:1,gs:1,sp:1,pi:.7,jr:.7,am:.3,ea:.25}, raceBoost=(seg,r)=>((G.rm||{})[r]||0)*(RSEG[like(seg)]||.1);
function runMonth(mi,on){
  const cc={},C=G.cup,res=[];
  for(const a of [...G.wc.a,...(on?G.ath:[])])a.f=clamp(a.f*.6+rnd(-2.6,2.6),-5,5);
  for(const [q,s] of CAL.entries()){if(s.mo!==mi)continue;for(const ev of s.e){
    if(Math.random()<(ev==='SG'||ev==='DH'?.08:.025)){C.races.push({q,ev,x:1});continue}
    const f=runRace(ev,s.g,s.c,on,cc),R={q,ev,p:f.slice(0,3).map(pName)};
    f.forEach((x,i)=>{if(x.out){if(x.me)(R.me=R.me||[]).push([x.a.n,0]);return}
      const pts=(s.fin&&i>=15?0:WC[i])||0,a=x.a,k=x.me?'me':a.b;C.b[k]=(C.b[k]||0)+pts;a.pts+=pts;if(pts)a.d[ev]=(a.d[ev]||0)+pts;if(i===0)a.w++;if(i<3)a.pod++;
      if(x.me){a.best=Math.min(a.best||99,i+1);(R.me=R.me||[]).push([a.n,i+1]);glory(a,pts,s.c);if(i<3)payX('Squadra corse',a.cost*[.03,.015,.01][i]);res.push({i,a,ev,v:s.v})}});
    C.races.push(R)}}
  return res;
}
function race(mi){
  for(const r in G.rm)G.rm[r]*=.84;
  if(mi===9){G.cup={b:{},races:[]};for(const a of [...G.wc.a,...G.ath]){a.lp=a.pts;a.pts=0;a.d={}}if(live().some(m=>m.hom&&m.hom.length)||G.ath.length)say('Parte la Coppa del Mondo','Prime gare a Sölden. Calendario e classifiche sono in Gare.')}
  if(!inSeason(mi))return;
  const res=runMonth(mi,1).sort((a,b)=>a.i-b.i),b=res[0],ev=x=>FIS[x.ev].n.toLowerCase();
  if(b&&b.i<10){const o=res.slice(1).filter(x=>x.i<3);say(b.i===0?`Vittoria a ${b.v.replace('Finali di ','')}! ${b.a.n} primo posto in ${ev(b)}`:`${b.a.n} ${b.i+1}° in ${ev(b)} a ${b.v.replace('Finali di ','')}`,o.length?`Altri podi del mese: ${o.slice(0,4).map(x=>`${x.a.n} ${x.i+1}° (${ev(x)}, ${x.v})`).join(', ')}.`:'Il marchio finisce in televisione, soprattutto nel paese della gara.','good')}
  if(mi===1)bigEvent();
  injuries(mi);
  if(mi===2)endCup();
}
/* Mondiali e Giochi: niente punti, ma visibilità doppia per le medaglie */
function bigEvent(){
  const E=BIG(yr());if(!E)return;const cc={},won=[],l=[];
  for(const g of ['m','w'])for(const ev of ['DH','SG','GS','SL']){const f=runRace(ev,g,E.c,1,cc).filter(x=>!x.out);l.push({ev,g,p:f.slice(0,3).map(pName)});f.slice(0,3).forEach((x,i)=>{if(!x.me)return;const a=x.a;a.md=a.md||[0,0,0];a.md[i]++;glory(a,[260,150,110][i],E.c);won.push(`${a.n}, ${['oro','argento','bronzo'][i]} in ${FIS[ev].n.toLowerCase()}`)})}
  G.cup.big={y:yr(),n:E.n,l};
  if(won.length)say(`${E.n}: ${won.length>1?won.length+' medaglie':'medaglia'} con i tuoi sci`,won.join('; ')+'.','good');else say(E.n,'Medagliere e podi sono in Gare.');
}
function injuries(mi){
  const mine=new Set(G.ath);let top=null;
  for(const a of [...G.wc.a,...G.ath]){
    if(hurt(a))continue;if(mine.has(a)&&!canRace(a).length)continue;
    if(Math.random()>={SL:.011,GS:.013,SG:.018,DH:.021}[a.ev]*(a.y>31?1.25:1))continue;
    const big=Math.random()<.3,n=big?Math.round(rnd(6,10)):Math.random()<.6?1:2;a.inj=G.t+1+n;if(big){a.sk=Math.max(45,a.sk-Math.round(rnd(0,4)));a.f=0}
    if(mine.has(a))say(`${a.n} si infortuna`,big?`Fuori circa ${n} mesi. Al rientro potrebbe non essere più lo stesso.`:`Fuori ${n>1?n+' mesi':'un mese'}.`,'bad');
    else if(big&&a.pts>450&&(!top||a.pts>top.pts))top=a;
  }
  if(top)say(`Stagione finita per ${top.n}`,`Era tra i migliori in ${FIS[top.ev].n.toLowerCase()} con ${BRAND[top.b].n}.`);
}
const standing=(g,ev)=>[...G.wc.a,...G.ath].filter(a=>a.g===g).map(a=>({a,p:ev?a.d[ev]||0:a.pts})).filter(x=>x.p).sort((x,y)=>y.p-x.p);
const bn=b=>b==='me'?G.co.name:BRAND[b].n;
function endCup(){
  const l=Object.entries(G.cup.b).sort((a,b)=>b[1]-a[1]);if(!l.length)return;
  const me=l.findIndex(x=>x[0]==='me')+1,full=G.t>11,o={y:yr(),b:l[0][0],me,f:full?1:0};
  for(const g of ['m','w']){const s=standing(g)[0];if(s)o[g]=[s.a.n,s.a.b]}
  (G.cw=G.cw||[]).unshift(o);G.cw.length=Math.min(12,G.cw.length);
  const w=[];for(const g of ['m','w'])for(const ev of ['',...EVK]){const s=standing(g,ev)[0];if(s&&s.a.b==='me'){w.push(`${s.a.n}, ${ev?'coppa di '+FIS[ev].n.toLowerCase():'Coppa del Mondo generale'}`);s.a.tt=(s.a.tt||0)+1;G.rep=clamp(G.rep+(ev?2:5),5,100)}}
  if(w.length)say(`${w.length>1?w.length+' coppe':'Una coppa'} in bacheca`,w.join('; ')+'.','good');
  say(me===1?'Hai vinto la Coppa dei costruttori!':`Coppa dei costruttori a ${BRAND[l[0][0]].n}`,(me===1?'Il tuo marchio è il primo al mondo nelle gare.':me?`Tu chiudi ${me}°.`:'Non hai fatto punti.')+(o.m&&o.w?` Coppe generali a ${o.m[0]} (${bn(o.m[1])}) e ${o.w[0]} (${bn(o.w[1])}).`:''),me===1?'good':'info');if(me===1)G.rep=clamp(G.rep+8,5,100);
}
/* Primavera: gli atleti crescono o calano, smettono, cambiano squadra; anche i reparti corse dei marchi hanno anni buoni e cattivi */
function springRace(){
  const u=usedN(),out=[],mv=[];
  for(const b of RB())G.wc.z[b]=Math.round(clamp((G.wc.z[b]||0)*.75+rnd(-4,4),-10,10)*10)/10;
  const grow=a=>{const s0=a.sk,sp=a.ev==='SG'||a.ev==='DH'?2:0;a.y++;let d=a.y<24?rnd(0,6):a.y<28+sp?rnd(-2,3.4):a.y<32+sp?rnd(-3.2,2.2):rnd(-5.5,.8);if(d>0)d=Math.min(d,Math.max(a.y<28+sp?.4:1.2,(a.pot-a.sk)*.6));a.sk=Math.round(clamp(a.sk+d,42,98));for(const e in a.x)a.x[e]=Math.round(clamp(a.x[e]+rnd(-2,2.3),-16,1));a.dk=a.sk-s0};
  const quit=a=>a.y>=38||(a.y>=31&&Math.random()<.07+.05*(a.y-31)+(a.sk<66?.15:0))||(a.y>=25&&a.sk<56&&Math.random()<.4);
  G.wc.a=G.wc.a.filter(a=>{grow(a);if(quit(a)){if(a.w>4)out.push(a);return false}if(Math.random()<.11){const b=brandFor();if(b!==a.b){if(a.sk>=86)mv.push([a,a.b,b]);a.b=b}}return true});
  for(const g of ['m','w'])for(let n=G.wc.a.filter(a=>a.g===g).length;n<84;n++)G.wc.a.push(newAth(g,u,1));
  G.ath=G.ath.filter(a=>{grow(a);(a.h=a.h||[]).push([yr(),a.pts,a.sk]);if(a.h.length>8)a.h.shift();
    if(quit(a)){say(`${a.n} si ritira`,`Lascia le gare a ${a.y} anni${a.w?`, con ${a.w} ${a.w>1?'vittorie':'vittoria'}`:''}.`);return false}
    if(a.end<=yr()){a.exp=1;say(`Contratto in scadenza: ${a.n}`,`Chiede ${aAsk(a).toLocaleString('it-IT')} € all'anno. Rinnova in Gare entro settembre, o andrà da un altro marchio.`,'bad')}return true});
  if(mv.length||out.length){const [m]=mv.sort((x,y)=>y[0].sk-x[0].sk);say('Mercato degli atleti',[m&&`${m[0].n} passa da ${BRAND[m[1]].n} a ${BRAND[m[2]].n}`,out.length&&`si ritira ${out.sort((x,y)=>y.w-x.w)[0].n}`].filter(Boolean).join('; ')+'.')}
  refreshPool();
}
/* Fine settembre: chi non ha rinnovato firma altrove */
function autumnRace(){
  G.ath=G.ath.filter(a=>{if(!a.exp)return true;a.b=brandFor();delete a.exp;delete a.end;G.wc.a.push(a);say(`${a.n} passa a ${BRAND[a.b].n}`,'Il contratto è scaduto senza rinnovo.','bad');return false});
  refreshPool();
}
/* Chi è libero: ad aprile anche i campioni a fine contratto, da ottobre solo chi è rimasto senza sci */
function refreshPool(){
  const mk=mIdx()>=3&&mIdx()<8;G.pool=[];
  for(const g of ['m','w']){const l=G.wc.a.filter(a=>a.g===g).sort((x,y)=>y.sk-x.sk),t=(lo,hi,n,f=()=>true)=>{const c=l.slice(lo,hi).filter(a=>f(a)&&!G.pool.includes(a.i));for(let k=0;k<n&&c.length;k++)G.pool.push(c.splice(Math.floor(Math.random()*c.length),1)[0].i)};
    if(mk){t(0,10,2);t(8,28,3)}else t(12,30,1);t(26,60,2);t(20,84,2,a=>a.y<24&&a.pot>=80)}
}
const poolA=()=>G.pool.map(i=>G.wc.a.find(a=>a.i===i)).filter(Boolean).sort((a,b)=>b.sk-a.sk);
function hireA(id){const a=G.wc.a.find(a=>a.i===+id);if(!a||!aOk(a)||!G.pool.includes(a.i))return null;G.wc.a=G.wc.a.filter(x=>x!==a);G.pool=G.pool.filter(x=>x!==a.i);a.cost=aAsk(a);a.b='me';a.end=seasonEnd()+1;G.ath.push(a);return a}
function renewA(id){const a=G.ath.find(a=>a.i===+id);if(!a||!a.exp||!aOk(a))return null;a.cost=aAsk(a);a.end=yr()+2;delete a.exp;return a}
function fireA(id){const a=G.ath.find(a=>a.i===+id);if(!a)return;spend('Squadra corse',a.cost/4);G.ath=G.ath.filter(x=>x!==a);a.b=brandFor();delete a.exp;delete a.end;G.wc.a.push(a)}

/* Componenti progettati dal giocatore: ogni tipo ha pochi parametri fisici e una formula.
   I preset (D) riproducono i componenti di serie: la formula è corretta in quei punti e sfuma negli altri.
   Un tetto morbido per qualità e sul totale impedisce ai pezzi su misura di dominare. */
const asK=(s,k)=>{const id=k==='tail'?s.tail_:s[k],o=PARTS[k].o[id];return o&&o.as||id};
const diyP=(s,k)=>{const o=PARTS[k].o[k==='tail'?s.tail_:s[k]];return o&&o.own?o.pr:null};
/* parametri fisici di qualsiasi componente, anche di serie: servono ai disegni */
const parK=(s,k)=>{const id=k==='tail'?s.tail_:s[k],o=PARTS[k].o[id];return o.own?o.pr:DIY[k]&&DIY[k].D[id]||null};
const stockIds=k=>Object.keys(PARTS[k].o).filter(i=>!PARTS[k].o[i].own);
/* Parametri: S = scelta, R = cursore. x.r = limiti che dipendono dagli altri, x.i = quando si vede */
const S_=(k,l,o,w=1)=>({k,l,o,w}), R_=(k,l,a,b,s,u='',x={})=>({k,l,a,b,s,u,...x});
const mixM=(l)=>{const o={};for(const [m,f] of l)for(const q in m)o[q]=(o[q]||0)+m[q]*f;return o}, mulM=(m,f)=>mixM([[m,f]]);
const WOOD={pu:['Schiuma PU',7,1700,{ease:8,light:4,stab:-12,pop:-14,damp:-6,dur:-12},'#e9dfa8'],pop:['Pioppo',18,2600,{ease:3,pop:3},'#ecd6a8'],fag:['Faggio',33,3600,{stab:10,pop:5.5,dur:7.5,ease:-4},'#c98f5c'],ash:['Frassino',30,3700,{stab:9,pop:7,damp:4,dur:5,ease:-5},'#cfa56b'],bam:['Bambù',29,2900,{pop:10,dur:8,damp:2},'#d9c26a'],pau:['Paulonia',26,1500,{light:4,stab:-5,damp:-5,dur:-3},'#f0e2c4'],bal:['Balsa',38,850,{light:8,stab:-9,damp:1,dur:-9,pop:-3},'#f6ecd2']};
const TUBE={a5:['Alluminio 5083',5,370,1,{dur:2,stiff:-5},1.35,'#b9c3cc'],a7:['Alluminio 7075',11,350,1,{stiff:9,dur:9},1.15,'#8f9ba5'],fg:['Fibra di vetro',10,360,1.1,{dur:6,swing:4,stiff:-7},1.9,'#d8e6de'],cf:['Carbonio',31,315,1.2,{stiff:15,swing:11,dur:-9},1.5,'#23272b'],ti:['Titanal',26,335,1.1,{stiff:12,dur:13},.95,'#c9b9a2']};
const PLAS={po:['Poliolefina',15,560,{power:-7,prec:-4,dur:-4}],pu:['Poliuretano',28,690,{damp:4,dur:3}],pr:['Poliuretano rigido',54,750,{power:18,prec:14,damp:2,comf:-4,dur:-1}],gr:['Grilamid',44,330,{light:4,power:1,damp:-5}]};
const names=t=>Object.fromEntries(Object.keys(t).map(k=>[k,t[k][0]]));
const DFAM={gomma:['Gomma','rub'],visco:['Gel viscoelastico','vis'],schiuma:['Schiuma','noi'],sughero:['Sughero','pcs'],mod:['Moduli su elastomero','rvc'],arm:['Armatura','arm'],rinf:['Rinforzi su elastomero','asd'],poli:['Polimero e carbonio','dmd'],doppia:['Doppia anima','dc'],piezo:['Piastrine piezo','emc'],masse:['Masse sospese','act']};
/* valori di riferimento della famiglia: lunghezza cm, spessore mm, durezza Shore A, numero, posizione */
const DREF={gomma:[110,1,60,1,'ent'],visco:[60,2,40,1,'ent'],schiuma:[100,2,45,1,'ent'],sughero:[90,1.5,65,1,'ent'],mod:[26,2,55,3,'ant'],arm:[66,1.5,65,1,'ent'],rinf:[80,1.5,55,1,'ent'],poli:[110,1,60,1,'ent'],doppia:[120,1.5,55,1,'ent'],piezo:[20,1,60,2,'ent'],masse:[8,3,45,1,'ant']};
const DIY={
 build:{c:22e3,m:2,p:[R_('fi','Altezza del fianchetto',0,100,5,'%'),R_('an','Inclinazione del fianchetto',0,15,1,'°'),R_('sp','Spessore del fianchetto',4,10,.5,'mm'),S_('ma','Materiale',{abs:'ABS',fen:'Fenolico',uh:'Polietilene UHMW'})],
  D:{cap:{fi:0,an:12,sp:6,ma:'abs'},semi:{fi:50,an:6,sp:7,ma:'abs'},sand:{fi:100,an:0,sp:7,ma:'abs'}},as:p=>p.fi<25?'cap':p.fi<75?'semi':'sand',
  f(p){const f=p.fi/100,s=p.sp-7,M={abs:[0,0,{}],fen:[4,30,{grip:1.5,dur:2,damp:-1.5}],uh:[5,-20,{damp:3,dur:1,grip:-2}]}[p.ma];return {c:10+16*f+M[0]+s*.9,g:-250+500*f+s*40+M[1],lab:.85+.27*f,m:mixM([[{grip:-8+16*f-p.an*.2,stab:-5+10*f+s*.7,dur:-3+7*f+s*.9,ease:6-9*f+p.an*.12-s*.4,light:4-5*f-s*.6},1],[M[2],Math.max(.15,f)]])}}},
 core:{c:28e3,m:3,p:[S_('a','Primo legno',names(WOOD),2),S_('b','Secondo legno',names(WOOD),.5),R_('mx','Quota del primo',0,100,5,'%'),R_('sp','Spessore al centro',8,14,.5,'mm'),S_('fi','Fibre',{no:'Nessuna',lin:'Lino',car:'Carbonio',bas:'Basalto'})],
  D:{pu:{a:'pu',b:'pop',mx:100,sp:11,fi:'no'},pop:{a:'pop',b:'fag',mx:100,sp:11,fi:'no'},mix:{a:'pop',b:'fag',mx:60,sp:11,fi:'no'},ash:{a:'ash',b:'pop',mx:100,sp:11,fi:'no'},bam:{a:'bam',b:'pop',mx:100,sp:11,fi:'no'},pau:{a:'pau',b:'pop',mx:100,sp:11,fi:'no'},hyb:{a:'pau',b:'bal',mx:60,sp:11,fi:'lin'}},
  as(p){const w=p.mx>=50?p.a:p.b,o=p.mx>=50?p.b:p.a,q=Math.min(p.mx,100-p.mx);if(p.a==='bal'&&p.mx>10||p.b==='bal'&&p.mx<90)return 'hyb';if(q>=20&&(w==='fag'||o==='fag'))return 'mix';return w==='fag'?'mix':w==='bal'?'hyb':w},
  t:p=>(p.a==='bal'&&p.mx>0)||(p.b==='bal'&&p.mx<100)?'ultra':'',
  f(p){const A=WOOD[p.a],B=WOOD[p.b],x=p.mx/100,s=p.sp-11,F={no:[0,0,{}],lin:[8,40,{damp:5,stab:2,pop:-1}],car:[14,30,{pop:4,stab:2,damp:-4,ease:-1.5}],bas:[8,80,{damp:3,stab:1.5,ease:-1,light:-1}]}[p.fi];return {c:(A[1]*x+B[1]*(1-x))*(p.sp/11)+F[0],g:(A[2]*x+B[2]*(1-x))*(p.sp/11)+F[1],m:mixM([[A[3],x],[B[3],1-x],[F[2],1],[{stab:1.4,grip:.6,pop:.6,ease:-2,light:-.7,agil:-.5},s]])}}},
 lam:{c:34e3,m:3,p:[R_('to','Titanal sopra l\'anima',0,.8,.1,'mm'),R_('bo','Titanal sotto l\'anima',0,.8,.1,'mm'),R_('cu','Metallo tolto dal disegno',0,60,5,'%',{i:p=>p.to+p.bo>0}),R_('ca','Strati di carbonio',0,3,1),S_('gl','Fibra di vetro',{bi:'Biassiale',tri:'Triassiale'})],
  D:{gl:{to:0,bo:0,cu:0,ca:0,gl:'bi'},g3:{to:0,bo:0,cu:0,ca:0,gl:'tri'},t1:{to:.4,bo:0,cu:0,ca:0,gl:'bi'},t2:{to:.4,bo:.4,cu:0,ca:0,gl:'bi'},ts:{to:.4,bo:.4,cu:35,ca:0,gl:'bi'},cf:{to:0,bo:0,cu:0,ca:2,gl:'bi'},tc:{to:.4,bo:.3,cu:25,ca:1,gl:'bi'}},
  as(p){const M=p.to+p.bo;return M>0?p.ca?'tc':p.cu>=15?'ts':p.to&&p.bo?'t2':'t1':p.ca?'cf':p.gl==='tri'?'g3':'gl'},t:p=>p.to+p.bo>0?p.ca?'carb':p.cu>0?'shape':'':'',
  f(p){const M=(p.to+p.bo)/.4,k=p.cu/100,E=M*(1-k*.6),C=p.ca,T=p.gl==='tri';return {c:13+24*M+(M?k*20:0)+27*C+(T?7:0),g:600+1080*M*(1-k)-190*C+(T?200:0),m:{grip:9.2*E-1.1*E*E+2.6*C-.3*C*C+(T?3:0),stab:8.7*E-.6*E*E+1.2*C,damp:8*E-E*E-4.4*C,ease:4-3*E-1.6*E*E-2.4*C-(T?4:0)+k*5*Math.min(1,M),pop:.6*E+6.3*C-.3*C*C+(T?5:0),light:2*C,agil:Math.min(1,M)*k*11-Math.max(0,E-2)*1.5,dur:(T?2:0)+E*.9-k*2}}}},
 damp:{c:48e3,m:4,p:[S_('fa','Famiglia',Object.fromEntries(Object.keys(DFAM).map(k=>[k,DFAM[k][0]])),4),S_('ma','Materiale dei rinforzi',{car:'Carbonio',acc:'Acciaio',tit:'Titanal',all:'Alluminio'},1.2),R_('le','Lunghezza totale',6,120,1,'cm',{r:p=>({mod:[16,56],arm:[66,110],piezo:[10,60],masse:[6,27]}[p.fa]||[20,120])}),R_('sp','Spessore',.5,4,.1,'mm'),R_('du','Durezza',30,90,5,'Shore A'),R_('n','Numero di elementi',1,6,1,'',{i:p=>['mod','piezo','masse'].includes(p.fa),r:p=>p.fa==='masse'?[1,3]:[1,6]}),S_('po','Posizione',{ant:'Davanti',post:'Dietro',ent:'Entrambe'},.8)],
  vis:{ma:p=>['mod','arm','rinf'].includes(p.fa)},
  D:{...Object.fromEntries(Object.keys(DFAM).map(k=>[DFAM[k][1],{fa:k,ma:'car',le:DREF[k][0],sp:DREF[k][1],du:DREF[k][2],n:DREF[k][3],po:DREF[k][4]}])),rvs:{fa:'mod',ma:'acc',le:32,sp:2,du:55,n:4,po:'ant'}},
  as:p=>p.fa==='mod'&&p.ma!=='car'?'rvs':DFAM[p.fa][1],t:p=>p.fa==='mod'&&p.ma==='acc'?'revo':p.fa==='piezo'?'piezo':p.fa==='masse'?'active':'',
  f(p){const r=DREF[p.fa],b=PARTS.damp.o[DFAM[p.fa][1]],q=Math.pow(p.le/r[0],.45)*Math.pow(p.sp/r[1],.4)*Math.pow(p.n/r[3],.25),v=(p.le/r[0])*(p.sp/r[1])*(.6+.4*p.n/r[3]),h=(r[2]-p.du)/30,M={car:[1,1,{}],acc:[1.3,1.6,{damp:4,stab:3,grip:1.5,pop:-1.5}],tit:[1.35,1.35,{damp:2,stab:2,grip:1.5,pop:-1}],all:[.85,1.15,{damp:-1.5,stab:1,pop:-1,dur:-1}]}[DIY.damp.vis.ma(p)?p.ma:'car'],same=p.po===r[4],P={ant:{grip:1,agil:1,stab:-1.2,damp:-1},post:{stab:1.4,agil:-1,grip:-1,damp:-.8},ent:{}},big=Math.max(0,v-1);
   return {c:b.c*(.45+.55*Math.pow(v,.75))*M[0]*(same?1:p.po==='ent'?1.18:.94),g:b.g*(.3+.7*v)*M[1],s:DFAM[p.fa][0],m:mixM([[b.m,q],[M[2],1],[same?{}:P[p.po],1],[same?{}:P[r[4]],-1],[{damp:2.2,stab:-1.8,pop:-1.6,grip:-1.2,ease:.6},h],[{agil:-1.5,pop:-1.8,light:-1},big]])}}},
 base:{c:26e3,m:3,p:[S_('pr','Lavorazione',{est:'Estrusa',sin:'Sinterizzata'},2),R_('mw','Peso molecolare',1000,10000,500,''),R_('gr','Grafite',0,15,1,'%'),S_('ad','Additivo',{no:'Nessuno',cera:'Cera in pasta',nano:'Nano-grafite'},1.4),R_('sp','Spessore',1,1.8,.1,'mm')],
  D:{ext:{pr:'est',mw:1000,gr:0,ad:'no',sp:1.3},s2:{pr:'sin',mw:2000,gr:0,ad:'no',sp:1.3},s4:{pr:'sin',mw:4000,gr:0,ad:'no',sp:1.3},s7:{pr:'sin',mw:7500,gr:8,ad:'no',sp:1.3},nano:{pr:'sin',mw:8000,gr:10,ad:'nano',sp:1.3}},
  as:p=>p.pr==='est'?'ext':p.ad==='nano'?'nano':p.mw>=5500?'s7':p.mw>=3000?'s4':'s2',t:p=>p.ad==='nano'?'glide':'',
  f(p){const l=Math.log2(p.mw/2000),e=p.pr==='est',s=(p.sp-1.3)*10,G=p.gr-Math.max(0,p.gr-9)*1.7;return {c:(e?9+l:17+9*l+2.6*l*l)+p.gr*.7+{no:0,cera:9,nano:20}[p.ad]+s*1.1,g:s*32+p.gr*4,m:{glide:(e?-13+l*1.5:2+9.6*l-1.1*Math.max(0,l-1.9)*8)+G*.25+{no:0,cera:4,nano:6}[p.ad]-s*.5,dur:(e?3:l*1.4)-p.gr*.12-{no:0,cera:3,nano:-2}[p.ad]+s*1.5,light:-s*.4,ease:-Math.max(0,l-1)*.3}}}},
 grind:{c:9e3,m:1,p:[S_('st','Disegno',{lin:'Lineare',cro:'Incrociato',ond:'A onde'},1.5),R_('de','Profondità',2,20,1,'µm'),R_('pa','Passo',.3,2.5,.1,'mm'),R_('va','Variazione tra punta e coda',0,100,10,'%')],
  D:{lin:{st:'lin',de:5,pa:.6,va:0},cro:{st:'cro',de:8,pa:1,va:0},thr:{st:'cro',de:8,pa:.8,va:80}},as:p=>p.va>=40?'thr':p.st==='lin'?'lin':'cro',
  f(p){const d=Math.log2(p.de/7),a=Math.log2(p.pa/.8),v=p.va/100;return {c:2+(p.st==='lin'?0:2)+v*11+Math.max(0,d)*1.2,m:{glide:2.6+(p.st==='ond'?.8:0)+v*6.4-d*d*1.8-a*a*1.2,agil:(p.st==='lin'?0:2)+(p.st==='ond'?-1:0)+a*1-v*2.2,ease:-v*1.2+d*.6,dur:d*.8}}}},
 edge:{c:18e3,m:2,p:[R_('la','Larghezza',1.5,3,.1,'mm'),R_('hr','Durezza',44,60,1,'HRC'),R_('se','Tagli trasversali',0,100,10,'%'),S_('ac','Acciaio',{c60:'C60',inox:'Inossidabile',ble:'Legato al boro'})],
  D:{std:{la:2,hr:48,se:0,ac:'c60'},thin:{la:1.7,hr:48,se:0,ac:'c60'},thick:{la:2.5,hr:48,se:0,ac:'c60'},race:{la:1.8,hr:56,se:0,ac:'c60'},seg:{la:2,hr:50,se:100,ac:'c60'}},as:p=>p.se>=40?'seg':p.hr>=53?'race':p.la>=2.3?'thick':p.la<=1.8?'thin':'std',
  f(p){const w=p.la-2,h=p.hr-48,s=p.se/100,A={c60:[0,{}],inox:[7,{dur:2,grip:-2}],ble:[11,{dur:3,ease:-1.5,grip:.5}]}[p.ac];return {c:12+Math.max(0,w)*13+Math.abs(Math.min(0,w))*8+Math.abs(h)*1.9+s*25+A[0],g:w*(w<0?1500:720)-s*110,m:mixM([[A[1],1],[{dur:w*31-h*.35-Math.max(0,h-6)*.8-s*6,grip:-Math.abs(w)*4.5+h*1.25+s*3,light:-w*8,glide:-Math.max(0,w)*4+h*.3,ease:-h*.22,damp:s*8,agil:s*4,stab:-s*1.5},1]])}}},
 plate:{c:55e3,m:4,p:[S_('mo','Montaggio',{bin:'A binario',flo:'Flottante',fis:'Avvitata'},3),R_('h','Altezza',3,18,1,'mm'),R_('le','Lunghezza',34,64,2,'cm'),S_('ma','Materiale',{pla:'Tecnopolimero',all:'Alluminio',tit:'Titanal',car:'Carbonio'}),R_('fo','Fori di alleggerimento',0,40,5,'%'),S_('pi','Pistone idraulico',{no:'No',si:'Sì'},2)],
  D:{rail:{mo:'bin',h:5,le:48,ma:'pla',fo:0,pi:'no'},flex:{mo:'flo',h:9,le:52,ma:'all',fo:0,pi:'no'},gs:{mo:'fis',h:10,le:56,ma:'all',fo:0,pi:'no'},wc:{mo:'fis',h:14,le:56,ma:'all',fo:25,pi:'no'},pis:{mo:'fis',h:14,le:56,ma:'all',fo:25,pi:'si'}},
  as:p=>p.pi==='si'?'pis':p.mo==='bin'?'rail':p.mo==='flo'?'flex':p.h>=12?'wc':'gs',t:p=>p.pi==='si'?'piston':p.h>11?'wcplate':'',
  f(p){const h=p.h-10,l=(p.le-56)/10,o=p.fo/100,M={pla:[.55,.6,{grip:-2,stab:-1.5,ease:1.5}],all:[1,1,{}],tit:[1.35,1.15,{grip:1,stab:1,ease:-1}],car:[1.6,.6,{grip:1,damp:-3,light:1,ease:-.5}]}[p.ma],T={bin:[-12,{grip:-3,stab:-3,ease:5,agil:0}],flo:[-20,{grip:-4,damp:5,agil:-1,stab:-6,ease:5}],fis:[0,{}]}[p.mo],pi=p.pi==='si';
   return {h:p.h,c:Math.max(12,(64+h*10+l*6+o*30)*M[0]+T[0])+(pi?36:0),g1:Math.max(90,(480+h*50+l*70)*M[1]*(1-o*.6)+(p.mo==='bin'?-40:0)+(pi?70:0)),m:mixM([[M[2],1],[T[1],1],[{grip:10+h*1.05-o*2,stab:6+h*.7+l*1.8-o*2,agil:4+h*.45-l*1.6+o*2,ease:-5-h*.9-l*.7+o,damp:l*.8+o*4+(pi?6:0),light:-l*.5+o*2-Math.max(0,h)*.15},1],[pi?{stab:3,grip:-1,agil:-1}:{},1]])}}},
 bind:{c:90e3,m:6,p:[S_('ti','Tipo',{alp:'Alpino',rot:'Talloniera rotante',pin:'A pin',ibr:'Ibrido'},4),R_('di','DIN massimo',4,18,.5),R_('h','Altezza sullo sci',15,40,1,'mm',{r:p=>({pin:[28,40],ibr:[22,32]}[p.ti]||[15,26])}),R_('co','Corsa elastica',8,35,1,'mm'),S_('ma','Materiale',{pla:'Tecnopolimero',all:'Alluminio',mag:'Magnesio',acc:'Acciaio'},.8)],
  D:{sx45:{ti:'alp',di:4.5,h:17,co:10,ma:'pla'},sx10:{ti:'alp',di:10,h:17,co:14,ma:'pla'},spx12:{ti:'alp',di:12,h:19,co:28,ma:'all'},xcell12:{ti:'alp',di:12,h:19,co:20,ma:'all'},xcell16:{ti:'alp',di:16,h:19,co:20,ma:'all'},ff16:{ti:'alp',di:16,h:19,co:30,ma:'all'},griff:{ti:'alp',di:13,h:22,co:18,ma:'mag'},strive:{ti:'alp',di:14,h:20,co:13,ma:'mag'},attack:{ti:'alp',di:14,h:18,co:16,ma:'mag'},pivot:{ti:'rot',di:15,h:20,co:28,ma:'acc'},shift:{ti:'ibr',di:13,h:25,co:12,ma:'mag'},atk:{ti:'pin',di:13,h:34,co:8,ma:'all'},dyna:{ti:'pin',di:10,h:34,co:8,ma:'pla'}},
  f(p){const d=p.di-12,h=p.h-({pin:34,ibr:25}[p.ti]||19),c=p.co-({pin:8,ibr:12,rot:28}[p.ti]||20),T={alp:[95,1080,{grip:2,stab:2}],rot:[170,1190,{dur:5,pop:4,stab:3}],pin:[195,380,{light:13,stab:-4}],ibr:[225,890,{light:4,stab:2}]}[p.ti],M={pla:[.8,.88,{stab:-1,dur:-1,ease:1}],all:[1,1,{}],mag:[1.15,.93,{light:.6,grip:-.5}],acc:[1.12,1.12,{dur:3,light:-1.5}]}[p.ma],g=(T[1]+d*(p.ti==='pin'?14:45)+c*7)*M[1];
   return {h:p.h,din:`${String(p.di<=5?.75:Math.round(p.di*.32*2)/2).replace('.',',')}-${String(p.di).replace('.',',')}`,jr:p.di<=5?1:0,c:Math.max(24,T[0]*M[0]*(1+d*.07+c*.007+(h<0?-h*.03:0))),g1:g,m:mixM([[T[2],1],[M[2],1],[{stab:d*.75+c*.05-h*.4,grip:d*.8-c*.02,ease:-d*.7+Math.min(0,d)*.1,dur:d*.4-c*.03,damp:c*.22,pop:-c*.05,agil:-h*.45,light:-(g-T[1])/70},1]])}}},
 prof:{c:14e3,m:2,p:[R_('pu','Rocker in punta',0,40,1,'%'),R_('co','Rocker in coda',0,35,1,'%'),R_('ca','Ponte',0,8,.5,'mm')],
  D:{cam:{pu:6,co:3,ca:5},tip:{pu:13,co:3,ca:4.5},rcr:{pu:20,co:13,ca:3.5},full:{pu:30,co:24,ca:1}},
  f(p){const a=p.pu-6,b=p.co-3,c=p.ca-5;return {c:a*.12+b*.12+Math.abs(c)*.4,pf:1-a*.0036-b*.0062,m:{grip:6+c*1.7-a*.22-b*.3,pop:4+c*1.1-a*.08-b*.05,float:-6+a*.62+b*.46-Math.max(0,c)*.6,ease:a*.3+b*.02-Math.max(0,c)*1.4-c*.2,agil:a*.2+b*.03-Math.max(0,c)*.5,stab:-Math.max(0,a-12)*.2-Math.max(0,b-8)*.14}}}},
 tail:{c:8e3,m:1,p:[R_('al','Altezza della coda',0,55,1,'mm'),R_('ri','Rigidità della coda',1,10,1)],
  D:{flat:{al:8,ri:6},semi:{al:22,ri:5},twin:{al:48,ri:5}},as:p=>p.al<15?'flat':p.al<35?'semi':'twin',
  f(p){const a=(p.al-8)/40,r=p.ri-6;return {c:a*4+Math.max(0,r)*.7,g:0,m:{stab:3-6*a+r*.8,grip:2-5*a+r*.5,pop:4*a+r*.3,agil:3*a-r*.4,ease:6*a*(1-a)*1.9-r*.9}}}},
 b_con:{c:60e3,m:5,p:[S_('ti','Struttura',{over:'Overlap',cab:'Cabrio',rear:'Entrata posteriore',tour:'Da scialpinismo'},4),R_('sp','Spessore delle pareti',2.5,8,.1,'mm'),R_('fe','Finestre di alleggerimento',0,30,5,'%'),R_('ne','Nervatura posteriore',0,10,1)],
  D:{over:{ti:'over',sp:5,fe:0,ne:3},cab:{ti:'cab',sp:5,fe:0,ne:3},rear:{ti:'rear',sp:5,fe:0,ne:3},tour:{ti:'tour',sp:3.2,fe:10,ne:3}},as:p=>p.ti,
  f(p){const b=PARTS.b_con.o[p.ti],t=p.ti==='tour',s=p.sp-(t?3.2:5),o=(p.fe-(t?10:0))/10,n=p.ne-3;return {c:b.c+s*2.4+o*1.6+n*.7,g:b.g+s*115-o*45+n*14,lab:b.lab+o*.015,m:mixM([[b.m,1],[{power:2.6,prec:1.3,comf:-1.6,walk:-1.6,ease:-1.2,dur:1.6,light:-.4,hold:.3},s],[{power:-1.4,dur:-1.8,walk:.8,warm:-1,damp:-.4},o],[{power:.7,damp:-.6,walk:-.5,comf:-.35},n]])}}},
 b_mat:{c:45e3,m:4,p:[S_('a','Materiale dello scafo',names(PLAS),2),S_('b','Materiale del gambetto',names(PLAS),.8),R_('mx','Quota del primo',0,100,5,'%'),R_('du','Durezza',-10,10,1,'%'),R_('ca','Carbonio',0,30,5,'%')],
  D:{po:{a:'po',b:'po',mx:100,du:0,ca:0},pu:{a:'pu',b:'pu',mx:100,du:0,ca:0},bi:{a:'pu',b:'pr',mx:50,du:0,ca:0},gr:{a:'gr',b:'gr',mx:100,du:0,ca:0},gc:{a:'gr',b:'gr',mx:100,du:0,ca:20}},
  as:p=>p.ca>=5?'gc':(p.mx>=50?p.a:p.b)==='po'?'po':(p.mx>=50?p.a:p.b)==='gr'?'gr':p.a==='pr'||p.b==='pr'&&p.mx<90?'bi':'pu',t:p=>p.ca>0?'gcarb':'',
  f(p){const A=PLAS[p.a],B=PLAS[p.b],x=p.mx/100,c=p.ca/20,d=p.du/5;return {c:A[1]*x+B[1]*(1-x)+c*34+Math.abs(d)*1.2,g:A[2]*x+B[2]*(1-x)-c*100,m:mixM([[A[3],x],[B[3],1-x],[{light:2,power:8,damp:-2,comf:-3,dur:-1.5},c],[{power:2,prec:1.2,comf:-1.6,damp:-1.2,ease:-1},d]])}}},
 b_clo:{c:38e3,m:3,p:[S_('sc','Sullo scafo',{1:'1 gancio',2:'2 ganci',B:'BOA'},1.4),S_('ga','Sul gambetto',{0:'Niente',1:'1 gancio',2:'2 ganci',B:'BOA'},1.4),S_('le','Leve',{std:'Normali',race:'Corte da gara'}),S_('ma','Materiale',{pla:'Tecnopolimero',all:'Alluminio',mag:'Magnesio',tit:'Titanio'},.6),R_('mi','Regolazione fine',1,10,1)],
  D:{k1:{sc:'1',ga:'0',le:'std',ma:'pla',mi:2},k2:{sc:'1',ga:'1',le:'std',ma:'pla',mi:3},k3:{sc:'2',ga:'1',le:'std',ma:'all',mi:4},k4:{sc:'2',ga:'2',le:'std',ma:'all',mi:5},kr:{sc:'2',ga:'2',le:'race',ma:'all',mi:8},boa:{sc:'B',ga:'2',le:'std',ma:'all',mi:5},boc:{sc:'2',ga:'B',le:'std',ma:'all',mi:5},bo2:{sc:'B',ga:'B',le:'std',ma:'all',mi:5}},
  as(p){return p.sc==='B'?p.ga==='B'?'bo2':'boa':p.ga==='B'?'boc':p.le==='race'?'kr':'k'+Math.max(1,Math.min(4,+p.sc+ +p.ga))},t:p=>p.sc==='B'&&p.ga==='B'?'dboa':'',
  f(p){const S={1:[4,45,{hold:-6,prec:-6,power:-3,ease:6}],2:[9,90,{hold:0,prec:0,power:0,ease:0}],B:[24,80,{hold:4,comf:8,ease:5}]}[p.sc],A={0:[0,0,{hold:-8,prec:-6,power:-8,ease:10}],1:[4,45,{hold:-4,prec:-3,power:-3,ease:4}],2:[9,90,{hold:0}],B:[24,80,{power:3,hold:3,comf:4,ease:4}]}[p.ga],M={pla:[-2,.8,{dur:-2,ease:1}],all:[0,1,{}],mag:[6,.8,{light:.8,dur:-.5}],tit:[14,.75,{light:1,dur:2}]}[p.ma],r=p.le==='race',i=p.mi-5;
   return {v:[p.sc==='B'?'B':+p.sc,p.ga==='B'?'B':+p.ga],rc:r?1:0,c:Math.max(4,S[0]+A[0]+1+M[0]+(r?5:0)+i*1),g:(S[1]+A[1])*M[1]+i*4+(r?8:0),m:mixM([[S[2],1],[A[2],1],[M[2],1],[{hold:4,prec:4,power:3},1],[r?{hold:2,prec:1,power:2.5,ease:-3.5,comf:-3}:{},1],[{prec:.9,hold:.7,ease:-.9,dur:-.3},i]])}}},
 b_lin:{c:28e3,m:3,p:[S_('ma','Imbottitura',{std:'Schiuma normale',eva:'EVA termoformabile',lite:'Schiuma ultraleggera',sug:'Sughero',inj:'Schiuma iniettata'},2.5),R_('sp','Spessore',5,14,.5,'mm'),S_('la','Allacciatura',{no:'No',si:'Con lacci'}),S_('ri','Riscaldamento',{no:'No',si:'Integrato'},2)],
  D:{std:{ma:'std',sp:10,la:'no',ri:'no'},eva:{ma:'eva',sp:10,la:'no',ri:'no'},lite:{ma:'lite',sp:9,la:'no',ri:'no'},race:{ma:'sug',sp:6,la:'si',ri:'no'},inj:{ma:'inj',sp:8,la:'no',ri:'no'},hot:{ma:'std',sp:11,la:'no',ri:'si'}},
  as:p=>p.ri==='si'?'hot':{std:'std',eva:'eva',lite:'lite',sug:'race',inj:'inj'}[p.ma],t:p=>p.ri==='si'?'heat':p.ma==='inj'?'foam':'',
  f(p){const B={std:[11,330,{comf:2,warm:2},10],eva:[23,290,{comf:9,warm:5,hold:4,light:1},10],lite:[34,190,{light:4,comf:5,warm:9,walk:4,dur:-3},9],sug:[33,350,{hold:8,prec:8,power:4,comf:-4,ease:-3},6],inj:[62,390,{hold:14,comf:12,prec:8,warm:3},8]}[p.ma],s=p.sp-B[3],l=p.la==='si',r=p.ri==='si';return {c:B[0]+s*1+(l?6:0)+(r?56:0),g:B[1]+s*24+(l?12:0)+(r?95:0),m:mixM([[B[2],1],[{warm:1.9,comf:1.1,hold:-1.4,prec:-1.5,power:-.7,light:-.4},s],[l?{hold:3,prec:1,ease:-4,comf:-1}:{},1],[r?{warm:26,comf:3.5,dur:-1,light:-1}:{},1]])}}},
 b_sol:{c:2e4,m:2,p:[S_('no','Norma',{alp:'Alpina ISO 5355',gw:'GripWalk ISO 23223',to:'Touring ISO 9523',wc:'Race fresabile'},3),R_('sp','Altezza',14,26,1,'mm'),R_('go','Gomma',0,100,10,'%'),S_('pi','Inserti pin',{no:'No',si:'Sì'},1.6)],
  D:{alp:{no:'alp',sp:19,go:0,pi:'no'},gw:{no:'gw',sp:19,go:60,pi:'no'},pin:{no:'gw',sp:19,go:60,pi:'si'},vib:{no:'to',sp:19,go:100,pi:'si'},wc:{no:'wc',sp:21,go:0,pi:'no'}},
  as:p=>p.no==='gw'?p.pi==='si'?'pin':'gw':{alp:'alp',to:'vib',wc:'wc'}[p.no],
  f(p){const B={alp:[6,130,{power:3,prec:3},19,0],gw:[11,150,{walk:6,ease:3,comf:1},19,60],to:[14,140,{walk:11,light:1,power:-2},19,100],wc:[16,180,{power:7,prec:6,walk:-5},21,0]}[p.no],s=p.sp-B[3],g=(p.go-B[4])/50;return {c:B[0]+s*.5+Math.abs(g)*2+(p.pi==='si'?8:0),g:B[1]+s*9+g*14+(p.pi==='si'?20:0),m:mixM([[B[2],1],[{power:.6,prec:.2,walk:-.7,damp:.3,light:-.2},s],[{walk:2.4,damp:1.4,power:-1.6,prec:-1.6,comf:.5,dur:-1},g],[p.pi==='si'?{walk:5,ease:-3,comf:-1}:{},1]])}}},
 b_wlk:{c:3e4,m:3,p:[R_('an','Escursione',20,80,5,'°'),R_('bl','Tenuta del blocco',1,10,1),S_('le','Comando',{post:'Leva posteriore',int:'Leva interna',cav:'Cavo unico'})],
  D:{w40:{an:40,bl:5,le:'post'},w55:{an:55,bl:5,le:'post'},w70:{an:70,bl:5,le:'post'}},as:p=>p.an<48?'w40':p.an<63?'w55':'w70',
  f(p){const a=p.an-40,b=p.bl-5,L={post:[0,0,{}],int:[5,8,{dur:1.5,ease:-1.5}],cav:[9,-14,{ease:3,dur:-2,light:.4}]}[p.le];return {c:14+a*.58+Math.max(0,b)*2+Math.min(0,b)*.8+L[0],g:70-a*.8+b*9+L[1],m:mixM([[L[2],1],[{walk:22+a*.8-b*1.4,power:-2-Math.max(0,a)*.12+b*.7,dur:-Math.max(0,a-15)*.2+b*.4,prec:b*.2},1]])}}},
 b_str:{c:6e3,m:1,p:[R_('la','Larghezza',25,60,1,'mm'),R_('el','Elasticità',0,100,10,'%'),S_('ma','Materiale',{nyl:'Nylon',ara:'Aramide',neo:'Neoprene'})],
  D:{v35:{la:35,el:0,ma:'nyl'},v45:{la:45,el:0,ma:'nyl'},v50:{la:50,el:0,ma:'nyl'},boo:{la:40,el:80,ma:'nyl'}},as:p=>p.el>=40?'boo':p.la<40?'v35':p.la<48?'v45':'v50',
  f(p){const w=(p.la-35)/5,e=p.el/80,M={nyl:[0,0,{}],ara:[4,-4,{power:.8,comf:-1}],neo:[3,6,{comf:1.4,power:-1}]}[p.ma];return {c:2+w*1.3+e*11.5+M[0],g:25+w*8+e*27+M[1],m:mixM([[M[2],1],[{power:w*1.25+e*1.8-Math.max(0,w-3)*.6,prec:Math.max(0,w-1)*.9-e*1,hold:w*.4,damp:e*9,comf:-Math.max(0,w-2)*.9,ease:-w*.3},1]])}}},
 b_can:{c:9e3,m:1,p:[S_('la','Lati regolabili',{1:'Uno',2:'Due'},2),R_('gr','Correzione massima',.5,5,.5,'°'),S_('bl','Blocco',{vit:'A vite',ecc:'Eccentrico'})],
  D:{s:{la:'1',gr:2,bl:'vit'},d:{la:'2',gr:2.5,bl:'vit'}},as:p=>p.la==='2'?'d':'s',
  f(p){const t=p.la==='2',g=p.gr-(t?2.5:2),e=p.bl==='ecc';return {c:(t?8:4)+g*1.2+(e?2:0),g:(t?25:15)+g*4,m:{comf:(t?3:2)+g*.6,prec:(t?5:2)+g*.5-Math.max(0,g-1)*.9+(e?.6:0),power:-Math.max(0,g)*.8,dur:-Math.max(0,g)*.5-(e?1:0)}}}},
 p_mat:{c:18e3,m:2,p:[S_('a','Parte alta',names(TUBE),2),S_('b','Parte bassa',names(TUBE),2),R_('mx','Quota della parte alta',0,100,5,'%'),R_('sp','Spessore della parete',.7,2.4,.05,'mm')],
  D:{a5:{a:'a5',b:'a5',mx:100,sp:1.35},a7:{a:'a7',b:'a7',mx:100,sp:1.15},fg:{a:'fg',b:'fg',mx:100,sp:1.9},hy:{a:'cf',b:'a7',mx:50,sp:1.3},cf:{a:'cf',b:'cf',mx:100,sp:1.5},ti:{a:'ti',b:'ti',mx:100,sp:.95}},
  as(p){const x=p.a===p.b?p.a:p.mx>=80?p.a:p.mx<=20?p.b:'';return x||([p.a,p.b].includes('cf')?'hy':p.mx>=50?p.a:p.b)},
  f(p){const A=TUBE[p.a],B=TUBE[p.b],x=p.mx/100,w=i=>A[i]*x+B[i]*(1-x),n=w(5),r=p.sp/n-1;return {c:w(1)*(1+r*.7)+(p.a!==p.b?2:0),g:w(2)*(1+r*.62),lab:w(3),nm:n,m:mixM([[A[4],x],[B[4],1-x],[r>0?{stiff:13,dur:15,swing:-22,light:-8}:{stiff:26,dur:34,swing:-9,light:-3},r]])}}},
 p_sha:{c:9e3,m:1,p:[R_('cu','Curvatura',0,75,1,'mm'),R_('in','Inizio della curva',18,45,1,'%'),S_('pi','Pieghe',{1:'Una',2:'Due'}),S_('se','Sezione',{to:'Tonda',go:'A goccia'})],
  D:{st:{cu:0,in:30,pi:'1',se:'to'},gs:{cu:34,in:30,pi:'1',se:'to'},dh:{cu:62,in:22,pi:'2',se:'to'}},as:p=>p.cu<8?'st':p.pi==='2'?'dh':'gs',
  f(p){const c=p.cu/34,g=p.se==='go',o=p.cu>7;return {c:(o?3+c*3.3:0)+(p.pi==='2'?1:0)+(g?5:0),m:{aero:22*c-3.2*c*c+(p.pi==='2'?1.5:0)+(g?4:0)-(o?Math.abs(p.in-26)*.18:0),swing:3-7*c+(g?-1.5:0),versa:-9.4*c+.4*c*c,stiff:g?-1.5:0,dur:g?-2:0}}}},
 p_adj:{c:16e3,m:2,p:[S_('me','Bloccaggio',{lev:'A leva',vit:'A vite',pie:'Pieghevole'},2),R_('sz','Sezioni',2,4,1),R_('es','Escursione',5,50,5,'cm')],
  D:{t2:{me:'lev',sz:2,es:30},t3:{me:'lev',sz:3,es:45},fo:{me:'pie',sz:3,es:15}},as:p=>p.me==='pie'?'fo':p.sz>2?'t3':'t2',t:p=>p.me==='pie'?'fold':'',
  f(p){const s=p.sz-2,e=(p.es-30)/15,f=p.me==='pie',v=p.me==='vit';return {c:12+s*2.5+e*1.5+(f?8:0)+(v?-3:0),g:75+s*16+e*9+(f?-22:0)+(v?-14:0),m:{versa:24+e*3.4+s*2.6+(f?11:0),stiff:-6-s*2.8-e*1.2+(f?-1:0)+(v?-1:0),swing:-3-s*1.2-e*.8+(f?3:0),dur:(f?-5:0)+(v?-3:0)-s*1+(s?1:0),grip:0}}}},
 p_gri:{c:7e3,m:1,p:[S_('ma','Materiale',{gom:'Gomma',duo:'Bi-componente',sug:'Sughero',sch:'Schiuma'},2),R_('di','Diametro',25,37,.5,'mm'),R_('le','Lunghezza',11,34,1,'cm')],
  D:{rub:{ma:'gom',di:31,le:14},duo:{ma:'duo',di:31,le:14},cork:{ma:'sug',di:31,le:14},race:{ma:'duo',di:27,le:13},long:{ma:'sch',di:31,le:28}},as:p=>p.le>=21?'long':p.di<=28?'race':{gom:'rub',duo:'duo',sug:'cork',sch:'duo'}[p.ma],
  f(p){const B={gom:[3,70,{grip:3,dur:3}],duo:[6,62,{grip:11}],sug:[10,52,{grip:15,dur:-3}],sch:[5,40,{grip:7,light:1,dur:-2}]}[p.ma],d=p.di-31,l=(p.le-14)/14;return {c:B[0]*(1+l*.5)+Math.max(0,-d)*.4,g:B[1]*(1+l*.5)*(1+d*.045),m:mixM([[B[2],1],[{grip:-Math.pow(d/3,2)*1.1+l*1.5,swing:-d*1.1-l*2.5,versa:l*12,dur:d*.2},1]])}}},
 p_str:{c:8e3,m:1,p:[R_('la','Larghezza',12,45,1,'mm'),R_('im','Imbottitura',0,10,1,'mm'),S_('sg','Sgancio',{no:'Nessuno',str:'A strappo',cli:'A clip'},3)],
  D:{web:{la:18,im:0,sg:'no'},pad:{la:30,im:6,sg:'no'},rel:{la:22,im:1,sg:'str'},trg:{la:26,im:3,sg:'cli'}},as:p=>p.sg==='cli'?'trg':p.sg==='str'?'rel':p.im>=3||p.la>=26?'pad':'web',t:p=>p.sg==='cli'?'trig':'',
  f(p){const w=(p.la-18)/12,i=p.im/6,S={no:[0,0,{}],str:[4.6,4,{safe:13}],cli:[13,8,{safe:22,grip:3}]}[p.sg];return {c:2+w*1.2+i*1.8+S[0],g:18+w*5+i*5+S[1],m:mixM([[S[2],1],[{safe:3+w*.8,grip:w*3+i*3.4-Math.max(0,w-1.2)*4-Math.max(0,i-1)*3,light:-w*.4-i*.4},1]])}}},
 p_bas:{c:4e3,m:1,p:[S_('fo','Forma',{con:'Cono',ste:'A stella',pie:'Piena'},2.5),R_('di','Diametro',28,120,2,'mm',{r:p=>p.fo==='con'?[28,50]:[40,120]}),S_('in','Intercambiabile',{no:'No',si:'Sì'},1.6)],
  D:{con:{fo:'con',di:30,in:'no'},s55:{fo:'ste',di:54,in:'no'},s85:{fo:'ste',di:84,in:'no'},s100:{fo:'ste',di:100,in:'no'},swp:{fo:'ste',di:72,in:'si'}},as:p=>p.fo==='con'?'con':p.in==='si'?'swp':p.di<68?'s55':p.di<93?'s85':'s100',
  f(p){const d=p.di-54,c=p.fo==='con',i=p.in==='si',f=p.fo==='pie';return {r:p.di/2,c:2+Math.max(0,d)*.065+(i?4:0),g:Math.max(5,14+d*.3+(f?4:0)+(i?2:0)),m:c?{aero:11-(p.di-30)*.3,swing:5-(p.di-30)*.12,versa:-12+(p.di-30)*.3}:{versa:d*.29+(i?10:0)+(f?1.5:0)-Math.max(0,d-46)*.2,aero:-Math.max(0,d)*.2-Math.min(0,d)*.15-(f?1.5:0),swing:-Math.max(0,d-30)*.12-(f?.6:0),dur:i?-1:0}}}},
 p_tip:{c:3e3,m:1,p:[S_('ma','Materiale',{acc:'Acciaio',car:'Carburo di tungsteno',cer:'Ceramica'},2),R_('le','Lunghezza',8,24,1,'mm'),S_('fl','Attacco alla punta',{rig:'Rigido',fle:'Flessibile'},1.6)],
  D:{st:{ma:'acc',le:14,fl:'rig'},cb:{ma:'car',le:14,fl:'rig'},fx:{ma:'car',le:14,fl:'fle'}},as:p=>p.fl==='fle'?'fx':p.ma==='acc'?'st':'cb',
  f(p){const B={acc:[1,10,{}],car:[4,11,{dur:8,grip:1}],cer:[6,8,{dur:5,grip:2,swing:.6}]}[p.ma],l=(p.le-14)/5,f=p.fl==='fle';return {c:B[0]+l*.4+(f?2:0),g:B[1]+l*1.6+(f?1:0),m:mixM([[B[2],1],[{grip:.8,dur:-1.2,swing:-.4},l],[f?{swing:2,safe:3,grip:-1,stiff:-.5}:{},1]])}}},
 p_gua:{c:6e3,m:1,p:[R_('co','Copertura della mano',20,100,5,'%'),S_('ma','Materiale',{pla:'Tecnopolimero',all:'Alluminio',car:'Carbonio'})],
  D:{hand:{co:70,ma:'pla'}},as:()=>'hand',
  f(p){const c=p.co/70,M={pla:[1,1,{}],all:[1.35,1.25,{dur:2,safe:1.5,light:-1}],car:[2,.72,{light:1,dur:-1.5,safe:.5}]}[p.ma];return {c:11*(.4+.6*c)*M[0],g:75*(.25+.75*c)*M[1],m:mixM([[M[2],1],[{safe:24*Math.pow(c,.75),aero:-6*c,light:-3*c,swing:-Math.max(0,c-1)*4},1]])}}}
};
DIY.base.p[1].f=v=>v.toLocaleString('it-IT',{useGrouping:'always'})+' mila g/mol';
const DKIND={build:'ski',core:'ski',lam:'ski',damp:'ski',base:'ski',grind:'ski',edge:'ski',plate:'ski',bind:'ski',prof:'ski',tail:'ski'}, diyKinds=k=>k==='ski'?PKS.ski.concat('tail'):PKS[k], kindOfPart=k=>DKIND[k]||({b:'boot',p:'pole',h:'helm',g:'gogg'})[k[0]];
const D01=(x,a,b)=>Math.max(a,Math.min(b,x));
const visP=(k,q,p)=>(!q.i||q.i(p))&&!(DIY[k].vis&&DIY[k].vis[q.k]&&!DIY[k].vis[q.k](p));
const limP=(q,p)=>q.r?q.r(p):[q.a,q.b];
/* Porta i parametri nei limiti; quelli nascosti prendono un valore neutro */
function normP(k,pr){
  const T=DIY[k],first=Object.values(T.D)[0],o={};
  for(const q of T.p){let v=pr&&pr[q.k];if(q.o){v=String(v);o[q.k]=Object.hasOwn(q.o,v)?v:first[q.k]}else{const [a,b]=limP(q,o);v=Number.isFinite(+v)?+v:first[q.k];o[q.k]=Math.round(D01(Math.round(v/q.s)*q.s,a,b)*1000)/1000}}
  for(const q of T.p)if(!visP(k,q,o))o[q.k]=first[q.k]!==undefined&&!q.r?first[q.k]:q.o?Object.keys(q.o)[0]:Math.max(limP(q,o)[0],Math.min(limP(q,o)[1],q.k==='n'?1:first[q.k]));
  return o;
}
const distP=(k,a,b)=>DIY[k].p.reduce((t,q)=>t+(q.o?(a[q.k]===b[q.k]?0:q.w):Math.pow((a[q.k]-b[q.k])/(q.b-q.a)*1.6,2)),0);
const DFIX=['c','g','g1','lab','pf'],DC={};
const prof01=(m,B)=>Object.keys(m).reduce((t,q)=>t+(m[q]>0?m[q]/Math.max(2,B[q]||0):0),0);
/* Limiti e correzioni calcolati una volta sui componenti di serie */
function diyCal(k){
  if(DC[k])return DC[k];const T=DIY[k],B={},l=stockIds(k).map(i=>PARTS[k].o[i]),net=o=>Object.values(o.m).reduce((a,x)=>a+x,0),rg=f=>{const v=l.map(o=>o[f]).filter(x=>x!==undefined);return v.length?[Math.min(...v),Math.max(...v)]:null};
  for(const o of l)for(const q in o.m)B[q]=Math.max(B[q]||0,o.m[q]);
  const pts=Object.keys(T.D).map(i=>{const p=normP(k,T.D[i]),r=T.f(p),s=PARTS[k].o[i],d={m:{}};for(const f of DFIX)if(r[f]!==undefined)d[f]=(s[f]||0)-r[f];for(const q of new Set([...Object.keys(r.m),...Object.keys(s.m)]))d.m[q]=(s.m[q]||0)-(r.m[q]||0);return {i,p,d}});
  return DC[k]={B,N:Math.max(...l.map(net)),U:Math.max(...l.map(o=>prof01(o.m,B))),pts,g:rg('g'),g1:rg('g1'),c:rg('c')};
}
/* Il componente completo, con lo stesso formato di quelli di serie */
function diyMake(k,pr,x={}){
  const T=DIY[k],C=diyCal(k),p=normP(k,pr),r=T.f(p),m={...r.m},ws=C.pts.map(q=>1/(distP(k,p,q.p)+1e-6)),W=ws.reduce((a,b)=>a+b,0),fix=(get,v)=>v+C.pts.reduce((a,q,i)=>a+get(q.d)*ws[i],0)/W,o={};
  for(const f of DFIX)if(r[f]!==undefined)o[f]=fix(d=>d[f]||0,r[f]);
  for(const q of new Set([...Object.keys(m),...C.pts.flatMap(z=>Object.keys(z.d.m))]))m[q]=fix(d=>d.m[q]||0,m[q]||0);
  const soft=(v,b,s)=>v>b?b+s*(1-Math.exp(-(v-b)/s)):v;
  for(const q in m)m[q]=soft(m[q],C.B[q]||0,(C.B[q]||0)*.05+.4);
  const net=Object.values(m).reduce((a,v)=>a+v,0),pos=Object.values(m).reduce((a,v)=>a+Math.max(0,v),0),cap=soft(net,C.N,Math.max(0,C.N)*.05+.4);
  if(net>cap&&pos>0){const z=1-(net-cap)/pos;for(const q in m)if(m[q]>0)m[q]*=z}
  /* chi eccelle in tutto insieme viene ridotto: conta la somma delle qualità in rapporto al migliore di serie */
  const u=prof01(m,C.B),uc=soft(u,C.U*.92,C.U*.06);if(u>uc&&u>0)for(const q in m)if(m[q]>0)m[q]*=uc/u;
  for(const f of ['g','g1'])if(o[f]!==undefined&&C[f]){const [a,b]=C[f],z=T.gd||1,s=(b-a)*.06+(T.gd?.2:k[1]==='_'&&/[hg]/.test(k[0])?Math.min(8,a*.4):8);o[f]=Math.max(0,Math.round((o[f]<a?a-s*(1-Math.exp((o[f]-a)/(s||1))):o[f])*z)/z)}
  o.c=Math.round(Math.max((C.c?C.c[0]:0)*.9,o.c*1.08)*10)/10;if(o.pf!==undefined)o.pf=Math.round(D01(o.pf,.72,1)*1000)/1000;if(o.lab!==undefined)o.lab=Math.round(o.lab*1000)/1000;
  for(const q in x.adj||{})m[q]=(m[q]||0)+x.adj[q];
  for(const q in m){m[q]=Math.round(m[q]*10)/10;if(!m[q])delete m[q]}
  const as=T.as?T.as(p):C.pts.reduce((a,q)=>distP(k,p,q.p)<distP(k,p,a.p)?q:a).i;
  for(const f of ['h','din','jr','v','rc','r','nm','s'])if(r[f]!==undefined&&r[f]!==0)o[f]=r[f];
  const t=T.t?T.t(p):'';if(t)o.t=t;
  return {...o,n:x.n||'Su misura',m,as,own:1,pr:p,d:diyTxt(k,p)};
}
/* Troppi pezzi nuovi insieme sono difficili da accordare: dal terzo in poi rendono un po' meno */
const diyFit=s=>1-.009*Math.max(0,partsOf(s).filter(k=>P(k,partId(s,k)).own).length-2);
const parV=(q,v)=>q.o?q.o[v]:q.f?q.f(v):String(v).replace('.',',')+(q.u?(q.u==='%'||q.u==='°'?'':' ')+q.u:'');
const lowF=s=>s.replace(/^.(?=[a-zà-ù ])/,c=>c.toLowerCase());
function diyTxt(k,p){return DIY[k].p.filter(q=>visP(k,q,p)).map(q=>q.o?(['Sì','No','Nessuna','Nessuno','Niente','Una','Uno','Due','Tonda','Normali'].includes(q.o[p[q.k]])?lowF(q.l)+': '+lowF(q.o[p[q.k]]):lowF(q.o[p[q.k]])):lowF(q.l)+' '+parV(q,p[q.k])).join(', ').replace(/^./,c=>c.toUpperCase())+'.'}
/* I nomi finiscono in HTML senza altre protezioni: solo caratteri innocui */
const diyName=s=>String(s||'').replace(/[<>&"'`\\]/g,'').replace(/\s+/g,' ').trim().slice(0,24);
/* ---- Partita ---- */
const DMAX=3, diyL=()=>G&&G.diy?G.diy.l:[], diyQ=()=>G&&G.diy?G.diy.q:[];
/* Mette nei componenti solo i pezzi della partita aperta */
function syncDiy(){
  for(const k in PARTS)for(const i in PARTS[k].o)if(PARTS[k].o[i].own)delete PARTS[k].o[i];
  for(const x of diyL())PARTS[x.k].o[x.id]=diyMake(x.k,x.pr,x);
}
const diyCost=(k,of)=>Math.round(DIY[k].c*(of?.5:1)), diyMon=(k,of)=>of?Math.ceil(DIY[k].m/2):DIY[k].m;
const diyUsed=id=>G.models.filter(m=>diyKinds(SEG[m.seg].k).some(k=>(k==='tail'?m.tail_:m[k])===id));
function diyNo(k,pr,of){const t=DIY[k].t&&DIY[k].t(normP(k,pr));return t&&!G.tech[t]?'Serve la ricerca: '+TECH[t].n:diyQ().length>=DMAX?'Al massimo tre progetti insieme':G.cash<diyCost(k,of)?'Cassa insufficiente':''}
function diyStart(k,pr,n,of){
  const b=of&&diyL().find(x=>x.id===of&&x.k===k);if(!DIY[k]||diyNo(k,pr,b))return null;
  const D=G.diy=G.diy||{n:1,l:[],q:[]},x={id:'u'+D.n++,k,n:diyName(n)||PARTS[k].n+' '+(diyL().filter(z=>z.k===k).length+1),pr:normP(k,pr),v:b?b.v+1:1,left:diyMon(k,b),adj:{}};
  if(b)x.adj={...b.adj};spend('Sviluppo '+x.n,diyCost(k,b),'imm',60);D.q.push(x);return x;
}
/* Il laboratorio consegna: il risultato si scosta un po' dal progetto, in meglio o in peggio */
function diyStep(sp){
  const D=G.diy;if(!D||!D.q.length)return;let done=0;
  for(const x of D.q)x.left-=sp;
  for(const x of D.q.filter(x=>x.left<=0)){
    const e=diyMake(x.k,x.pr),o=x.adj||{},ver=x.v>1,luck=rnd(-1,1)*.9+Math.min(.3,G.staff.eng*.05)+(ver?.15:0),a={};let d=0;
    for(const q in e.m){const w=Math.min(1,.3+Math.abs(e.m[q])/8);a[q]=Math.round(clamp((ver?(+o[q]||0)*.5:0)+(luck+rnd(-.7,.7))*w,-1.6,1.6)*10)/10;d+=a[q]-(ver?+o[q]||0:0)}
    D.l.push({id:x.id,k:x.k,n:x.n,pr:x.pr,v:x.v,adj:a,y:yr()});done=1;
    say('Componente pronto: '+x.n,ver?d>.3?'La nuova versione migliora la precedente.':d<-.3?'La nuova versione non è riuscita: la precedente andava meglio.':'La nuova versione vale quanto la precedente.':d>.6?'È riuscito meglio del previsto.':d<-.6?'È riuscito un po\' sotto le attese.':'È riuscito come da progetto.',d<-.6?'info':'good');
  }
  if(done){D.q=D.q.filter(x=>x.left>0);syncDiy()}
}
function diyDel(id){if(!diyL().some(x=>x.id===id)||diyUsed(id).length)return false;G.diy.l=G.diy.l.filter(x=>x.id!==id);syncDiy();return true}
/* Calcola con un pezzo non ancora sviluppato, senza lasciarlo nei componenti */
function withPart(k,part,m,f){const o=PARTS[k].o;o._p=part;try{return f({...m,[k==='tail'?'tail_':k]:'_p'})}finally{delete o._p}}
/* Controllo dei salvataggi */
function okDiy(g){
  if(g.diy===undefined||g.diy===null)return true;const D=g.diy,A=Array.isArray,num=Number.isFinite;if(typeof D!=='object'||!num(D.n)||!A(D.l)||!A(D.q)||D.l.length>300||D.q.length>9)return false;const ids=new Set();
  return D.l.concat(D.q).every(x=>x&&typeof x==='object'&&/^u\d+$/.test(x.id)&&!ids.has(x.id)&&ids.add(x.id)&&+x.id.slice(1)<D.n&&typeof x.k==='string'&&Object.hasOwn(DIY,x.k)&&typeof x.n==='string'&&x.n.length>0&&x.n===diyName(x.n)&&num(x.v)&&x.pr&&typeof x.pr==='object'&&Object.keys(x.pr).every(a=>{const q=DIY[x.k].p.find(q=>q.k===a),v=x.pr[a];return q&&(q.o?typeof v==='string'&&Object.hasOwn(q.o,v):num(v)&&v>=q.a-1e-9&&v<=q.b+1e-9)})&&x.adj&&typeof x.adj==='object'&&Object.keys(x.adj).every(q=>/^[a-z]+$/.test(q)&&ATTRS[kindOfPart(x.k)].some(z=>z[0]===q)&&num(x.adj[q])&&Math.abs(x.adj[q])<=2))&&D.l.every(x=>num(x.y))&&D.q.every(x=>num(x.left));
}
const okPart=(g,k,id)=>typeof id==='string'&&(Object.hasOwn(PARTS[k].o,id)&&!PARTS[k].o[id].own||!!(g.diy&&g.diy.l.some(x=>x.id===id&&x.k===k)));
/* ---- Caschi e maschere ---- */
{
const NS={no:'No',si:'Sì'}, CON={pc:[10,1.2,{light:3,comf:1}],abs:[8,1.05,{dur:3}],car:[60,1.5,{prot:6,light:3,aero:3,dur:6}],ara:[44,1.4,{prot:4,dur:4,light:2}]};
Object.assign(DIY,{
 h_con:{c:3e4,m:3,p:[S_('a','Guscio esterno',{pc:'Policarbonato',abs:'ABS',car:'Carbonio',ara:'Fibra aramidica'},3),R_('sp','Spessore del guscio',.4,3,.1,'mm'),R_('ri','Parte coperta dalla scocca rigida',0,100,5,'%'),R_('rc','Nervature interne',0,8,1)],
  D:{inm:{a:'pc',sp:.6,ri:0,rc:2},abs:{a:'abs',sp:2.2,ri:100,rc:2},hyb:{a:'abs',sp:1.8,ri:50,rc:2},cfr:{a:'car',sp:1.2,ri:100,rc:2}},as:p=>p.a==='car'||p.a==='ara'?'cfr':p.ri>=75?'abs':p.ri>=25?'hyb':'inm',t:p=>p.a==='car'||p.a==='ara'?'hcarb':'',
  f(p){const A=CON[p.a],r=p.ri/100,s=p.sp*(.35+.65*r),n=p.rc-2;return {c:A[0]+s*1.4+n*.6+r*(1-r)*28,g:70+A[1]*105*s+n*6,lab:1+.1*r+(A[0]>30?.35:0)+n*.012,m:mixM([[A[2],1],[{dur:s*5.5-4,prot:s*1.5+n*.7,light:-s*1.4-n*.3,warm:r*2.5,vent:-r*2.5-n*.3,comf:1-r},1]])}}},
 h_lin:{c:32e3,m:4,gd:10,p:[S_('ma','Materiale',{eps:'EPS',epp:'EPP',tub:'Tubi saldati',cel:'Celle pieghevoli'},3),R_('de','Densità',40,110,5,'g/l'),S_('zo','Disegno',{no:'Uniforme',dua:'Due densità',inc:'Con incavi'},1.4),R_('qu','Quota della struttura',10,100,5,'%',{i:p=>p.ma==='tub'||p.ma==='cel'})],
  D:{eps:{ma:'eps',de:70,zo:'no',qu:50},epp:{ma:'epp',de:75,zo:'no',qu:50},dua:{ma:'eps',de:75,zo:'dua',qu:50},zon:{ma:'eps',de:70,zo:'inc',qu:50},tub:{ma:'tub',de:65,zo:'no',qu:50},cel:{ma:'cel',de:70,zo:'no',qu:60}},as:p=>p.ma==='eps'?{no:'eps',dua:'dua',inc:'zon'}[p.zo]:p.ma,
  f(p){const d=(p.de-70)/10,q=p.qu/50,Z={no:[0,0,{}],dua:[4,.2,{prot:5}],inc:[8,-.1,{prot:4,rota:5,light:1}]}[p.zo],M={eps:[5,5.6,{}],epp:[8,6.4,{dur:12,prot:-2}],tub:[5+19*q,5.6-.2*q,{prot:7*q,vent:5*q,warm:-3*q,light:1.5*q}],cel:[5+13*q,5.7+.2*q,{prot:5*q,rota:7*q,vent:3*q,comf:-q}]}[p.ma];
   return {c:M[0]+Z[0]+d*.7,g:M[1]+Z[1]+d*.55,m:mixM([[M[2],1],[Z[2],p.ma==='eps'?1:.5],[{prot:d*1.4-Math.max(0,d-2)*1.6,comf:-d*.5,light:-d*.5,dur:d*.6},1]])}}},
 h_rot:{c:42e3,m:4,p:[S_('ti','Sistema',{cal:'Calotta scorrevole',cus:'Cuscinetti mobili',ret:'Rete a nodi',sfe:'Due gusci sferici'},3),R_('co','Corsa',4,20,1,'mm'),R_('pu','Punti di fissaggio',3,10,1)],
  D:{mip:{ti:'cal',co:11,pu:4},mia:{ti:'cus',co:11,pu:6},ami:{ti:'cus',co:7,pu:8},nod:{ti:'ret',co:10,pu:6},sph:{ti:'sfe',co:15,pu:4}},as:p=>({cal:'mip',ret:'nod',sfe:'sph'})[p.ti]||(p.co>=9?'mia':'ami'),t:p=>p.ti==='sfe'?'hsph':'',
  f(p){const B={cal:[11,28,{comf:-1},11],cus:[12,15,{comf:2.5},9],ret:[19,24,{rota:4,vent:3,comf:1},10],sfe:[27,45,{rota:5,comf:3,prot:2},15]}[p.ti],d=p.co-B[3],n=p.pu-5;return {c:B[0]+Math.max(0,d)*.6+n*.5,g:B[1]+d*.9+n,m:mixM([[B[2],1],[{rota:24+d*1.1-Math.max(0,d-3)*1.8-Math.max(0,-n)*1.2,fit:-Math.max(0,d)*.7-(n<0?-n*.8:0),dur:n*.4-Math.max(0,d)*.3,light:-Math.max(0,d)*.2},1]])}}},
 h_ven:{c:12e3,m:2,p:[S_('co','Comando',{no:'Nessuno',tap:'Tappi',cur:'Un cursore',due:'Due cursori',ter:'Automatico, a cera termica'},2),R_('se','Sezione dei canali',4,16,1,'mm'),R_('ca','Canali interni',0,8,1)],
  D:{fix:{co:'no',se:8,ca:3},pas:{co:'tap',se:8,ca:3},reg:{co:'cur',se:8,ca:4},due:{co:'due',se:9,ca:5}},as:p=>({no:'fix',tap:'pas',cur:'reg'})[p.co]||'due',
  f(p){const B={no:[0,0,{warm:-3,light:1}],tap:[2,8,{vent:2,warm:2}],cur:[4.5,14,{vent:5,warm:7}],due:[7,20,{vent:7,warm:9,dur:-1}],ter:[13,26,{vent:6,warm:12,dur:-3}]}[p.co],s=p.se-8,n=p.ca-3;return {c:B[0]+n*.4+Math.max(0,s)*.2,g:B[1]-s*1.2+n*1.5,m:mixM([[B[2],1],[{vent:s*.8+n*1.6,prot:-Math.max(0,s)*.7-n*.5,warm:-s*.4-n*.3,aero:-Math.max(0,s)*.4},1]])}}},
 h_vis:{c:4e4,m:4,p:[S_('le','Lente',{si:'Singola',do:'Doppia'},2),S_('ti','Tinta',{s1:'Chiara, S1',s2:'Media, S2',s3:'Scura, S3',fo:'Fotocromatica'},2),S_('at','Attacco',{cer:'A cerniera',mag:'Magnetico'},2),R_('al','Altezza della lente',75,125,1,'mm')],
  D:{sin:{le:'si',ti:'s2',at:'cer',al:95},dop:{le:'do',ti:'s2',at:'cer',al:98},fot:{le:'do',ti:'fo',at:'cer',al:98},mag:{le:'do',ti:'s2',at:'mag',al:98}},as:p=>p.at==='mag'?'mag':p.ti==='fo'?'fot':p.le==='do'?'dop':'sin',t:p=>p.at==='mag'||p.ti==='fo'?'hvis':'',
  f(p){const a=p.al-98,d=p.le==='do',m=p.at==='mag',T={s1:[0,-3],s2:[0,0],s3:[1,-2],fo:[21,12]}[p.ti];return {c:(d?31:22)+T[0]+(m?16:0)+a*.15,g:(d?195:165)*(1+a*.006)+(m?-10:0),m:{visi:(d?52:42)+T[1]+(m?8:0)+a*.35-Math.max(0,a-12)*.5,warm:3+(d?1:0),aero:-2-Math.max(0,a)*.12+(m?1:0),dur:m?-2:0,comf:d?.5:0}}}},
 h_ear:{c:1e4,m:1,p:[S_('ti','Tipo',{mo:'Morbidi',ri:'Rigidi'},3),R_('im','Imbottitura',2,20,1,'mm'),R_('co','Copertura',30,100,5,'%'),S_('au','Tasca per le cuffie',NS,1.3)],
  D:{sof:{ti:'mo',im:10,co:80,au:'no'},aud:{ti:'mo',im:11,co:80,au:'si'},bas:{ti:'mo',im:8,co:55,au:'no'},lig:{ti:'mo',im:3,co:60,au:'no'},rig:{ti:'ri',im:9,co:100,au:'no'}},as:p=>p.ti==='ri'?'rig':p.au==='si'?'aud':p.im<=5?'lig':p.co<65?'bas':'sof',
  f(p){const r=p.ti==='ri',i=p.im-10,c=(p.co-80)/20,a=p.au==='si';return {c:(r?8:5)+i*.25+c*.8+(a?3:0),g:(r?95:46)+i*3.2+c*9+(a?6:0),m:{warm:6+i*1.5+c*2,comf:(r?-9:4)+i*.5-Math.max(0,i-4)*.8+(a?1:0),vent:(r?-5:0)-i*.5-c*1.2,light:-i*.35-c*.5,prot:(r?11:0)+c*(r?2:.3),aero:(r?6.5:0)+c*.5}}}},
 h_fit:{c:16e3,m:2,p:[S_('ti','Sistema',{cu:'Cuscinetti',ro:'Rotella sulla nuca',ca:'Cavo tutto intorno'},3),R_('es','Escursione',15,75,5,'mm',{i:p=>p.ti!=='cu'}),R_('ve','Regolazione in altezza',0,30,2,'mm'),R_('sc','Scatti per giro',10,50,5,'',{i:p=>p.ti!=='cu'})],
  D:{pad:{ti:'cu',es:40,ve:0,sc:20},rot:{ti:'ro',es:40,ve:0,sc:20},r3d:{ti:'ro',es:40,ve:20,sc:20},boa:{ti:'ca',es:50,ve:10,sc:30}},as:p=>p.ti==='cu'?'pad':p.ti==='ca'?'boa':p.ve>=10?'r3d':'rot',
  f(p){const B={cu:[2,14,{fit:-5,aero:1}],ro:[5,32,{fit:12,comf:3}],ca:[13,32,{fit:19,comf:6}]}[p.ti],e=(p.es-40)/10,v=p.ve/10,s=(p.sc-20)/10;return {c:B[0]+e*.5+v*1.5+s*.6,g:B[1]+e*1.6+v*2+s*.4,m:mixM([[B[2],1],[{fit:e*1.2-Math.max(0,e-2)*1.6+v*3-Math.max(0,v-2)*2+s*1.5,comf:v*1.1,dur:-Math.max(0,s)*.7-Math.max(0,e)*.3},1]])}}},
 h_buc:{c:7e3,m:1,p:[S_('ti','Chiusura',{sc:'A scatto',cr:'A cremagliera',ma:'Magnetica',an:'Doppio anello'},3),R_('la','Larghezza del cinturino',14,26,1,'mm'),R_('im','Imbottitura sotto il mento',0,10,1,'mm'),S_('mt','Materiale',{pl:'Tecnopolimero',al:'Alluminio'})],
  D:{cli:{ti:'sc',la:18,im:3,mt:'pl'},mic:{ti:'cr',la:20,im:3,mt:'pl'},mgn:{ti:'ma',la:18,im:3,mt:'pl'},dan:{ti:'an',la:22,im:3,mt:'al'}},as:p=>({sc:'cli',cr:'mic',ma:'mgn',an:'dan'})[p.ti],
  f(p){const B={sc:[1,14,{}],cr:[3,19,{fit:4,dur:2}],ma:[5,18,{comf:4,fit:3}],an:[1.5,17,{fit:5,comf:-4,prot:1}]}[p.ti],w=p.la-18,i=p.im-3,a=p.mt==='al';return {c:B[0]+w*.08+i*.2+(a?1:0),g:B[1]+w*.7+i*.8+(a?4:0),m:mixM([[B[2],1],[{prot:w*.25,comf:i*.5-Math.max(0,i-3)*.8-Math.max(0,w-3)*.3,dur:w*.2+(a?1.5:0),light:-i*.1},1]])}}},
 h_ext:{c:9e3,m:1,p:[S_('re','Riflettore RECCO',NS,1.5),S_('lu','Agganci per lampada',NS,1.5),S_('me','Mentoniera',{no:'Nessuna',al:'In alluminio',ca:'In carbonio'},3),R_('di','Distanza dal mento',20,70,5,'mm',{i:p=>p.me!=='no'})],
  D:{rec:{re:'si',lu:'no',me:'no',di:40},lam:{re:'no',lu:'si',me:'no',di:40},men:{re:'no',lu:'no',me:'al',di:40}},as:p=>p.me!=='no'?'men':p.re==='si'?'rec':p.lu==='si'?'lam':'no',
  f(p){const r=p.re==='si',l=p.lu==='si',M=p.me!=='no',c=p.me==='ca',d=(p.di-40)/10;return {c:(r?7:0)+(l?3:0)+(M?c?34:18:0)+(M?Math.max(0,d)*.8:0),g:(r?6:0)+(l?8:0)+(M?(c?60:92)+d*5:0),m:{prot:(r?2:0)+(M?11+d*.8-Math.max(0,d-1)*1.6:0),vent:l?1:0,dur:(l?1:0)-(c?1:0),aero:M?-6-d*1.1:0,comf:M?-5+d*.7:0}}}},
 g_len:{c:36e3,m:3,p:[R_('bo','Curvatura orizzontale',4,8,.5,'',{f:v=>'base '+String(v).replace('.',',')}),R_('bv','Curvatura verticale',0,8,.5,'',{f:v=>'base '+String(v).replace('.',',')}),R_('es','Estensione ai lati',0,20,1,'mm')],
  D:{cil:{bo:6,bv:0,es:6},sfe:{bo:6,bv:6,es:8},tor:{bo:6.5,bv:4,es:10}},as:p=>p.bv<1.5?'cil':Math.abs(p.bo-p.bv)<1.1?'sfe':'tor',
  f(p){const v=p.bv,e=p.es-6,o=p.bo-6,d=Math.abs(p.bo-v-2);return {c:6+v*1.1+e*.25+(d<1.5&&v>1?1.5:0),g:24+v*.9+e*.4,lab:1+v*.026,m:{fov:v*1.7+e*.55+o*.8,clar:-1+(v>1?9-d*.9:0)-Math.abs(o)*.7-Math.max(0,e-6)*.4,fog:v*.6,comf:-v*.15-Math.max(0,o)*.8,dur:2-v*.3-Math.max(0,e)*.15}}}},
 g_mat:{c:34e3,m:3,p:[S_('a','Lente esterna',{pc:'Policarbonato tagliato',pi:'Policarbonato iniettato',ny:'Nylon ottico',nx:'NXT'},2.5),S_('b','Lente interna',{no:'Nessuna',cp:'Propionato di cellulosa',pc:'Policarbonato'},2.5),R_('ar','Camera d\'aria',2,9,.5,'mm',{i:p=>p.b!=='no'}),R_('sp','Spessore della lente esterna',.8,2.2,.1,'mm')],
  D:{sin:{a:'pc',b:'no',ar:5,sp:1.2},dop:{a:'pc',b:'cp',ar:5,sp:1.2},inj:{a:'pi',b:'cp',ar:5,sp:1.5},nxt:{a:'nx',b:'cp',ar:5,sp:1.4}},as:p=>p.b==='no'?'sin':p.a==='pc'?'dop':p.a==='nx'?'nxt':'inj',
  f(p){const A={pc:[2,1.2,{}],pi:[6.5,1.2,{clar:6,dur:1}],ny:[8,1.02,{clar:7,dur:2}],nx:[13,1.1,{clar:8,dur:6}]}[p.a],B={no:[0,0,{fog:-14,clar:2}],cp:[3,15,{fog:6}],pc:[2,16,{fog:3,dur:1.5}]}[p.b],a=p.b==='no'?0:p.ar-5,s=(p.sp-1.2)*10;return {c:A[0]+B[0]+s*.3+Math.max(0,a)*.3,g:18*A[1]/1.2*p.sp/1.2+B[1]+a*.4,m:mixM([[A[2],1],[B[2],1],[{fog:a*1.3-Math.max(0,a-1.5)*2.2,clar:-Math.max(0,a)*.7-Math.max(0,s-4)*.5,dur:s*.7,comf:-Math.max(0,s)*.15},1]])}}},
 g_tin:{c:58e3,m:4,p:[S_('te','Tecnologia',{ti:'Tinta semplice',co:'Filtro dei colori',po:'Polarizzata',fo:'Fotocromatica',lc:'Cristalli liquidi'},4),R_('fi','Colori filtrati',0,100,5,'%'),R_('va','Quanto cambia la luce',10,60,5,'%',{i:p=>p.te==='fo'||p.te==='lc'}),S_('ba','Tinta di base',{gr:'Grigia',ro:'Rosa',am:'Ambra',ve:'Verde'})],
  D:{std:{te:'ti',fi:0,va:30,ba:'gr'},hc:{te:'co',fi:60,va:30,ba:'ro'},pol:{te:'po',fi:20,va:30,ba:'gr'},pho:{te:'fo',fi:20,va:30,ba:'am'},lcd:{te:'lc',fi:25,va:35,ba:'gr'}},as:p=>({ti:p.fi>=35?'hc':'std',co:'hc',po:'pol',fo:'pho',lc:'lcd'})[p.te],t:p=>p.te==='fo'?'gpho':p.te==='lc'?'glcd':'',
  f(p){const B={ti:[1,0,{}],co:[2,0,{cont:3,clar:2}],po:[8,2,{sun:13,cont:4,clar:2,dim:-5}],fo:[16,1,{swap:8}],lc:[69,26,{swap:18,dur:-8,cont:6}]}[p.te],x=p.fi/10,v=p.te==='fo'||p.te==='lc'?p.va/10:0,C={gr:{sun:2},ro:{cont:2,dim:2,sun:-2},am:{cont:2.5,clar:-1},ve:{clar:1.5}}[p.ba];return {c:B[0]+x*1+v*.9,g:B[1],m:mixM([[B[2],1],[C,1],[{cont:x*3.1-Math.max(0,x-6)*3.4-3,clar:-Math.max(0,x-7)*1.6,sun:v*5-Math.max(0,v-4)*2,dim:v*5.2-Math.max(0,v-4)*2,swap:v*1.2,dur:-Math.max(0,v-3)*.8},1]])}}},
 g_mir:{c:12e3,m:1,p:[R_('st','Strati',0,14,1),R_('ri','Luce riflessa',0,80,5,'%',{i:p=>p.st>0}),S_('co','Colore',{ar:'Argento',bl:'Blu',or:'Oro',ro:'Rosso',ve:'Verde'},.3)],
  D:{no:{st:0,ri:0,co:'ar'},fla:{st:3,ri:20,co:'ar'},mul:{st:9,ri:50,co:'bl'}},as:p=>p.st<1?'no':p.st<6?'fla':'mul',
  f(p){const s=p.st,r=s?p.ri/10:0;return {c:s*.6+r*.15,m:{sun:-4+r*2.6+Math.min(s,2)*.5-Math.max(0,r-6)*1.5,dim:4-r*1.6,dur:-Math.max(0,s-4)*.3-Math.max(0,r-5)*.8+(s>1?.5:0),cont:s>8?.6:0}}}},
 g_fog:{c:18e3,m:2,p:[S_('tr','Trattamento',{su:'Superficiale',pe:'Assorbente'},2),R_('ap','Apertura delle prese',10,100,5,'%'),S_('ve','Ventola a batteria',NS,3)],
  D:{bas:{tr:'su',ap:45,ve:'no'},pre:{tr:'pe',ap:45,ve:'no'},cam:{tr:'su',ap:90,ve:'no'},fan:{tr:'pe',ap:50,ve:'si'}},as:p=>p.ve==='si'?'fan':p.ap>=70?'cam':p.tr==='pe'?'pre':'bas',
  f(p){const a=(p.ap-45)/15,t=p.tr==='pe',v=p.ve==='si';return {c:1+(t?3:0)+Math.max(0,a)*.6+(v?28:0),g:Math.max(0,a)*.7+(v?42:0),m:{fog:(t?10:0)+a*2.8-Math.max(0,a-2)*1.2+(v?12:0),dur:(t?3:0)-(v?7:0),comf:-Math.max(0,a)*.5-(v?3:0),dim:-Math.max(0,a-2)*.3}}}},
 g_swp:{c:28e3,m:3,p:[S_('ti','Aggancio',{fi:'Fisso',nc:'A incastro',ma:'Magnetico'},3),R_('ca','Calamite',4,20,2,'',{i:p=>p.ti==='ma'}),S_('fe','Blocco',{no:'Nessuno',le:'Due leve',fm:'Due fermi'},2)],
  vis:{fe:p=>p.ti!=='fi'},D:{fis:{ti:'fi',ca:12,fe:'no'},inc:{ti:'nc',ca:12,fe:'no'},lev:{ti:'nc',ca:12,fe:'le'},mag:{ti:'ma',ca:12,fe:'no'},mfe:{ti:'ma',ca:12,fe:'fm'}},as:p=>p.ti==='fi'?'fis':p.ti==='ma'?p.fe==='no'?'mag':'mfe':p.fe==='no'?'inc':'lev',t:p=>p.ti==='ma'?'gmag':'',
  f(p){const n=p.ti==='ma'?(p.ca-12)/4:0,B={fi:[0,0,{swap:-6,dur:4}],nc:[2,2,{swap:6}],ma:[13,18,{swap:30,dur:-2}]}[p.ti],F={no:[0,0,{}],le:[6,10,{swap:p.ti==='ma'?2:15,dur:2}],fm:[5,4,{swap:p.ti==='ma'?4:7,dur:4}]}[p.fe];return {c:B[0]+F[0]+n*2.2,g:B[1]+F[1]+n*4,m:mixM([[B[2],1],[F[2],1],[{dur:n*2.2,swap:-Math.abs(n)*1.4,comf:-Math.max(0,n)*.5},1]])}}},
 g_fra:{c:26e3,m:3,p:[R_('bo','Bordo attorno alla lente',0,12,1,'mm'),R_('pr','Sporgenza dal viso',16,34,1,'mm'),S_('ma','Materiale',{tp:'TPU',bi:'TPU di origine vegetale',ny:'Nylon elastico'}),R_('fl','Flessibilità',1,10,1)],
  D:{pie:{bo:8,pr:26,ma:'tp',fl:5},sem:{bo:4,pr:26,ma:'tp',fl:5},sen:{bo:0,pr:26,ma:'tp',fl:5},gar:{bo:4,pr:19,ma:'tp',fl:5}},as:p=>p.pr<=21?'gar':p.bo<2?'sen':p.bo<6?'sem':'pie',
  f(p){const b=p.bo-4,s=p.pr-26,f=p.fl-5,M={tp:[0,0,{}],bi:[2,0,{dur:-1,comf:.5}],ny:[3,-4,{dur:2,comf:-1,light:0}]}[p.ma];return {c:7-b*.5+M[0]+Math.abs(s)*.25,g:34+b*.9+s*.6+M[1],m:mixM([[M[2],1],[{fov:5-b*1.2-s*.25,dur:1+b*1.3-Math.max(0,f)*.5,otg:s*.8,fog:s*.4,comf:s*.4+f*.8-Math.max(0,f-2)*.9,cont:-s*.2},1]])}}},
 g_foa:{c:9e3,m:1,p:[R_('st','Strati',1,4,1),R_('sp','Spessore',8,26,1,'mm'),S_('fo','Forma',{pi:'Piana',sa:'Sagomata'},1.6),S_('oc','Incavi per gli occhiali',NS,3)],
  D:{s2:{st:2,sp:14,fo:'pi',oc:'no'},s3:{st:3,sp:17,fo:'pi',oc:'no'},sag:{st:3,sp:17,fo:'sa',oc:'no'},otg:{st:3,sp:20,fo:'pi',oc:'si'}},as:p=>p.oc==='si'?'otg':p.fo==='sa'?'sag':p.st>2?'s3':'s2',
  f(p){const n=p.st-2,s=p.sp-14,o=p.oc==='si',a=p.fo==='sa';return {c:2+n*2.2+s*.2+(o?1:0)+(a?3:0),g:8+n*2+s*.5+(o?-.5:0),m:{comf:n*7-Math.max(0,n-1)*5+s*1.1-Math.max(0,s-6)*2+(a?5:0)-(o?6:0),fog:n*1.2+(a?1:0)-Math.max(0,s-5)*.6,otg:(o?41:0)+s*.5,dur:-n*.3+(a?2:0),fov:-Math.max(0,s-3)*.6}}}},
 g_str:{c:5e3,m:1,p:[R_('la','Larghezza',30,56,1,'mm'),S_('si','Righe di silicone',NS,1.5),S_('fi','Fibbia',{re:'Solo regolazione',sg:'A sgancio'},1.6),R_('el','Elasticità',40,120,10,'%')],
  D:{f38:{la:38,si:'no',fi:'re',el:80},f45:{la:45,si:'si',fi:'re',el:80},f50:{la:50,si:'si',fi:'re',el:80},fib:{la:45,si:'si',fi:'sg',el:80}},as:p=>p.fi==='sg'?'fib':p.la<42?'f38':p.la<48?'f45':'f50',
  f(p){const w=(p.la-38)/6,s=p.si==='si',f=p.fi==='sg',e=(p.el-80)/20;return {c:2+w*.9+(s?1.2:0)+(f?3:0),g:20+w*5+(s?3:0)+(f?6:0),m:{comf:-1+w*1.2-Math.max(0,w-2)*1.4+(s?3.5:0)+(f?1:0)+e*.8-Math.max(0,e-.8)*1.6,dur:w*.6+(s?1:0)-Math.max(0,e)*.9-(f?1:0),otg:f?5:0}}}},
 g_ext:{c:6e3,m:1,p:[R_('n','Lenti in più',0,3,1),S_('cu','Custodia',{no:'Nessuna',sa:'Sacchetto in microfibra',ri:'Rigida'},2),S_('co','Copri lente da casco',NS)],
  D:{sac:{n:0,cu:'sa',co:'no'},cus:{n:0,cu:'ri',co:'no'},len:{n:1,cu:'ri',co:'no'}},as:p=>p.n>0?'len':p.cu==='ri'?'cus':p.cu==='sa'?'sac':'no',
  f(p){const n=p.n;return {c:n*13+{no:0,sa:1,ri:5}[p.cu]+(p.co==='si'?2:0),m:{swap:n*14-Math.max(0,n-1)*9,dim:n*10-Math.max(0,n-1)*7,sun:Math.max(0,n-1)*2,dur:{no:0,sa:2,ri:7}[p.cu]-n*1.5+(p.co==='si'?2:0)}}}}
});
}

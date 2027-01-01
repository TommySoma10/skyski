/* Caschi e maschere: categorie, componenti, basi di partenza e modelli reali dei concorrenti.
   Seguono lo stesso formato di gear.js: le misure dei caschi sono in centimetri di testa (centro della taglia), quelle delle maschere in millimetri di larghezza. */
Object.assign(KIND,{
 helm:{n:'Caschi',one:'casco',base:4.2e6,on:1,mul:1.5,sz:'',lab:'Taglie',un:'pezzi',u1:'pezzo',sc:.5,gx:3,gt:2,gm:3,pk:2.6,jm:.72,lb:.2,fr:.42,wh:.45,mv:1.2,ed:5000,ad:.7,tu:.3,b1:35e3,b2:8e4,st:3,oq:1.5,cq:4,os:8,rd:5,s0:'hpi',s1:['hpi','Primo guscio'],gen:'m'},
 gogg:{n:'Maschere',one:'maschera',base:5e6,on:1.3,mul:1.5,sz:'',lab:'Misure',un:'pezzi',u1:'pezzo',sc:.5,gx:1.4,gt:1,gm:1.5,pk:1.8,jm:.7,lb:.12,fr:.15,wh:.12,mv:.35,ed:4000,ad:.65,tu:.3,b1:3e4,b2:7e4,st:10,oq:1.5,cq:4,os:5,rd:5,s0:'gpi',s1:['gpi','Primo sguardo'],gen:'f'}
});
Object.assign(ATTRS,{
 helm:[['prot','Protezione'],['rota','Urti obliqui'],['light','Leggerezza'],['vent','Ventilazione'],['warm','Calore'],['comf','Comfort'],['fit','Regolazione'],['visi','Visiera'],['aero','Aerodinamica'],['dur','Durata']],
 gogg:[['fov','Campo visivo'],['clar','Nitidezza'],['cont','Contrasto'],['fog','Antiappannamento'],['sun','In pieno sole'],['dim','Con poca luce'],['swap','Cambio lente'],['comf','Comfort'],['otg','Con gli occhiali'],['dur','Durata']]
});
/* Nome delle taglie: per i caschi il numero è il centro della fascia, larga 3 cm; per le maschere è la larghezza della montatura */
const SZN={helm:{45.5:'3XS',48.5:'XXS',51.5:'XS',54.5:'S',57.5:'M',60.5:'L',63.5:'XL',66.5:'XXL'},gogg:{125:'4XS',135:'3XS',145:'XXS',155:'XS',165:'S',175:'M',185:'L',195:'XL',205:'XXL'}};
{
const HA={51.5:.1,54.5:.23,57.5:.34,60.5:.24,63.5:.09},HJ={48.5:.22,51.5:.42,54.5:.36},GA={165:.24,175:.41,185:.27,195:.08},GJ={135:.2,145:.44,155:.36};
/* vn = prese d'aria tipiche, ep = millimetri di imbottitura; vl = luce che passa in %, lh = altezza della lente in mm */
Object.assign(SEG,{
 hpi:{k:'helm',like:'pi',n:'Pista',mix:.36,price:150,el:1.9,vn:14,vt:8,ep:26,et:5,w:{comf:22,prot:18,vent:14,fit:14,warm:12,light:12,rota:8},lens:HA,d:'Leggero, comodo e arieggiato. In Italia il casco è obbligatorio per tutti dal 2025.'},
 hvi:{k:'helm',like:'am',n:'Con visiera',mix:.21,price:240,el:1.7,vn:12,vt:7,ep:26,et:5,w:{visi:34,comf:18,prot:14,warm:12,fit:12,vent:10},lens:HA,d:'Niente maschera: la lente è già sul casco.'},
 hfr:{k:'helm',like:'fr',n:'Freeride',mix:.12,price:220,el:1.5,vn:18,vt:8,ep:29,et:5,w:{prot:24,rota:20,light:16,vent:16,fit:14,comf:10},lens:HA,d:'Protezione estesa e tanta aria fuori pista.'},
 hfs:{k:'helm',like:'fs',n:'Freestyle',mix:.06,price:115,el:1.7,vn:10,vt:7,ep:27,et:5,w:{dur:28,prot:20,comf:18,rota:14,warm:8,light:12},lens:HA,d:'Tondo e robusto, per cadere tante volte.'},
 hra:{k:'helm',like:'gs',n:'Gara',mix:.04,price:290,el:1.1,vn:3,vt:4,ep:33,et:4,w:{prot:36,aero:24,rota:14,fit:12,light:14},lens:HA,race:1,d:'Guscio rigido e orecchie coperte, per le gare FIS.'},
 hto:{k:'helm',like:'to',n:'Scialpinismo',mix:.05,price:170,el:1.4,vn:20,vt:8,ep:22,et:4,w:{light:36,vent:28,fit:14,comf:10,prot:12},lens:HA,d:'Leggerissimo, respira in salita.'},
 hjr:{k:'helm',like:'jr',n:'Bambino',mix:.16,price:75,el:2.4,vn:9,vt:7,ep:25,et:5,w:{prot:28,comf:22,fit:16,warm:16,dur:18},lens:HJ,d:'Piccolo, caldo, facile da regolare anche con i guanti.'},
 gpi:{k:'gogg',like:'pi',n:'Pista',mix:.33,price:130,el:2,vl:22,vt:14,lh:88,lt:12,w:{clar:18,fog:20,comf:18,fov:16,cont:14,sun:8,dim:6},lens:GA,d:'La maschera per tutti i giorni.'},
 gpr:{k:'gogg',like:'am',n:'Premium con cambio lente',mix:.2,price:265,el:1.4,vl:22,vt:14,lh:95,lt:12,w:{swap:26,fov:20,clar:16,cont:16,fog:14,comf:8},lens:GA,d:'Una lente per il sole, una per le nuvole.'},
 gfr:{k:'gogg',like:'fr',n:'Freeride',mix:.14,price:195,el:1.6,vl:27,vt:14,lh:96,lt:12,w:{fov:24,cont:20,dim:16,fog:20,comf:10,dur:10},lens:GA,d:'Campo visivo enorme e contrasto in fresca.'},
 gfs:{k:'gogg',like:'fs',n:'Freestyle',mix:.08,price:110,el:1.7,vl:25,vt:15,lh:86,lt:12,w:{dur:24,fov:20,comf:20,cont:14,fog:14,clar:8},lens:GA,d:'Stile pulito e schiuma che resiste.'},
 got:{k:'gogg',like:'ea',n:'Sopra gli occhiali',mix:.1,price:115,el:2,vl:25,vt:15,lh:94,lt:12,w:{otg:36,fog:22,comf:20,fov:12,clar:10},lens:GA,d:'Con il posto per le stanghette.'},
 gra:{k:'gogg',like:'gs',n:'Gara',mix:.04,price:170,el:1.1,vl:28,vt:12,lh:85,lt:9,w:{clar:28,cont:24,fov:20,fog:14,dim:14},lens:GA,race:1,d:'Entra nel casco da gara, legge ogni gobba.'},
 gjr:{k:'gogg',like:'jr',n:'Bambino',mix:.11,price:45,el:2.5,vl:22,vt:16,lh:72,lt:10,w:{comf:28,dur:26,fog:20,sun:14,fov:12},lens:GJ,d:'Piccole, morbide e a prova di zaino.'}
});
}
Object.assign(PARTS,{
 h_con:{n:'Costruzione della calotta',o:{
  inm:{n:'In-mold in policarbonato',c:12,g:150,lab:1,m:{light:3,comf:2,dur:-4},d:'Guscio sottile fuso con l\'imbottitura: leggero.'},
  abs:{n:'Scocca rigida in ABS',c:9,g:285,lab:.95,m:{dur:14,prot:3,warm:3,vent:-3},d:'Due pezzi incollati: resiste alle botte.'},
  hyb:{n:'Ibrida, ABS sopra e in-mold sotto',c:17,g:215,lab:1.1,m:{dur:7,prot:4,light:1,comf:1},d:'Forte dove serve, leggera sui lati.'},
  cfr:{n:'Carbonio',c:62,g:165,lab:1.45,t:'hcarb',m:{dur:9,prot:8,light:4,aero:3},d:'Fibra laminata a mano, rigida e leggera.'}}},
 h_lin:{n:'Imbottitura contro gli urti',o:{
  eps:{n:'EPS a densità unica',c:5,g:5.6,m:{},d:'Schiuma che si schiaccia una volta sola: dopo l\'urto si cambia casco.'},
  epp:{n:'EPP multi-impatto',c:8,g:6.6,m:{dur:12,prot:-2,comf:1},d:'Torna in forma dopo i colpi: ideale nel park.'},
  dua:{n:'EPS a doppia densità',c:9,g:6,m:{prot:6},d:'Morbida dentro, dura fuori.'},
  zon:{n:'EPS a zone, con incavi deformabili',c:13,g:5.5,m:{prot:6,rota:5,light:1},d:'Come Salomon EPS 4D: gli incavi cedono anche di lato.'},
  tub:{n:'Struttura a tubi saldati',c:24,g:5.3,m:{prot:9,vent:5,light:2,warm:-3},d:'Come Smith Koroyd: l\'aria passa attraverso i tubi.'},
  cel:{n:'Struttura a celle pieghevoli',c:21,g:5.9,m:{prot:7,rota:9,vent:4,comf:-1},d:'Come Anon WaveCel: si piega, si schiaccia e scorre.'}}},
 h_rot:{n:'Protezione dagli urti obliqui',o:{
  no:{n:'Nessuna',c:0,g:0,m:{light:1},d:'Solo assorbimento verticale.'},
  mip:{n:'Strato scorrevole MIPS',c:11,g:28,m:{rota:26,comf:-1},d:'Calotta sottile che scorre di pochi millimetri.'},
  mia:{n:'MIPS nelle imbottiture',c:15,g:18,m:{rota:26,comf:2,vent:1},d:'Lo scorrimento è nei cuscinetti: niente plastica in testa.'},
  ami:{n:'Cuscinetti mobili sull\'imbottitura',c:9,g:12,m:{rota:22,comf:3},d:'Come Atomic AMID: i cuscinetti si spostano con l\'urto.'},
  nod:{n:'Rete elastomerica a nodi',c:19,g:24,m:{rota:30,vent:3,comf:1},d:'Come Sweet Protection 2Vi: rete sottile che lascia passare l\'aria.'},
  sph:{n:'Doppia calotta sferica',c:27,g:45,t:'hsph',m:{rota:33,comf:3,prot:2},d:'Come Giro Spherical: due gusci che ruotano come un giunto.'}}},
 h_ven:{n:'Comando dell\'aria',o:{
  fix:{n:'Prese sempre aperte',c:0,g:0,m:{warm:-3,light:1},d:'Nessun meccanismo.'},
  pas:{n:'Tappi da togliere a mano',c:2,g:8,m:{vent:2,warm:2},d:'Si tolgono in primavera.'},
  reg:{n:'Cursore unico',c:5,g:16,m:{vent:7,warm:7},d:'Apre e chiude in un gesto, anche con i guanti.'},
  due:{n:'Doppio cursore, davanti e dietro',c:8,g:24,m:{vent:11,warm:9,dur:-1},d:'Aria sulla fronte e sulla nuca, regolate a parte.'}}},
 h_vis:{n:'Visiera',o:{
  no:{n:'Senza visiera',c:0,g:0,m:{aero:3},d:'Per chi usa la maschera.'},
  sin:{n:'Lente singola S2',c:22,g:165,m:{visi:42,aero:-2,warm:3},d:'Si alza e si abbassa.'},
  dop:{n:'Doppia lente, anche sopra gli occhiali',c:31,g:195,m:{visi:52,warm:4,aero:-2},d:'Camera d\'aria contro l\'appannamento.'},
  fot:{n:'Doppia lente fotocromatica',c:52,g:200,t:'hvis',m:{visi:64,warm:4,aero:-2},d:'Si scurisce da sola da S1 a S3.'},
  mag:{n:'Magnetica con seconda lente',c:47,g:185,t:'hvis',m:{visi:60,warm:3,aero:-1,dur:-2},d:'Si stacca con le calamite e si cambia in un attimo.'}}},
 h_ear:{n:'Paraorecchie',o:{
  sof:{n:'Morbidi, si tolgono',c:5,g:46,m:{comf:4,warm:6},d:'In primavera si sfilano.'},
  aud:{n:'Morbidi con tasca per le cuffie',c:8,g:55,m:{comf:5,warm:6},d:'Chiusura a zip per gli altoparlanti.'},
  bas:{n:'Bassi da park',c:4,g:34,m:{comf:3,warm:2,light:1},d:'Orecchie più libere, si sente meglio.'},
  lig:{n:'Sottili da salita',c:3,g:16,m:{light:3,vent:4,warm:-7},d:'Quasi una fascia, si infila in tasca.'},
  rig:{n:'Rigidi, dentro la scocca',c:9,g:112,m:{prot:12,aero:7,warm:5,comf:-9,vent:-6},d:'Richiesti nelle gare di gigante e velocità.'}}},
 h_fit:{n:'Regolazione della taglia',o:{
  pad:{n:'Cuscinetti di più spessori',c:2,g:14,m:{fit:-5,aero:1},d:'Si sceglie lo spessore giusto una volta.'},
  rot:{n:'Rotella sulla nuca',c:5,g:32,m:{fit:12,comf:3},d:'Stringe la fascia posteriore.'},
  r3d:{n:'Rotella con altezza regolabile',c:8,g:36,m:{fit:18,comf:5},d:'La fascia sale e scende con la nuca.'},
  boa:{n:'BOA tutto intorno',c:15,g:34,m:{fit:24,comf:8},d:'Un cavo avvolge la testa a 360 gradi.'}}},
 h_buc:{n:'Fibbia',o:{
  cli:{n:'A scatto',c:1,g:14,m:{},d:'Semplice ed economica.'},
  mic:{n:'Micrometrica',c:3,g:20,m:{fit:4,dur:2},d:'Si stringe a scatti, come sulle moto.'},
  mgn:{n:'Magnetica',c:5,g:18,m:{comf:4,fit:3},d:'Si chiude da sola con una mano, tipo Fidlock.'},
  dan:{n:'Doppio anello',c:2,g:22,m:{fit:5,comf:-4,prot:2},d:'Non si apre mai per sbaglio.'}}},
 h_ext:{n:'Dotazioni',o:{
  no:{n:'Nessuna',c:0,g:0,m:{},d:'Solo il casco.'},
  rec:{n:'Riflettore RECCO',c:7,g:6,m:{prot:2},d:'I soccorsi ti trovano più in fretta.'},
  lam:{n:'Agganci per lampada frontale',c:3,g:8,m:{vent:1,dur:1},d:'Per partire prima dell\'alba.'},
  men:{n:'Mentoniera da slalom',c:18,g:92,m:{prot:11,aero:-6,comf:-5},d:'Arco davanti al mento contro i pali.'}}},
 g_len:{n:'Forma della lente',o:{
  cil:{n:'Cilindrica',c:6,g:24,lab:1,m:{clar:-1,dur:2},d:'Piatta in verticale, curva di lato: compatta e pulita.'},
  sfe:{n:'Sferica',c:11,g:30,lab:1.12,m:{fov:10,clar:6,fog:4,comf:-1},d:'Curva come l\'occhio: più campo e meno distorsione.'},
  tor:{n:'Torica',c:14,g:28,lab:1.18,m:{fov:12,clar:8,fog:3},d:'Due curvature diverse: ampia ma non sporgente.'}}},
 g_mat:{n:'Struttura della lente',o:{
  sin:{n:'Singola',c:2,g:18,m:{fog:-14,clar:2},d:'Leggera, ma si appanna.'},
  dop:{n:'Doppia incollata',c:5,g:34,m:{fog:6},d:'La camera d\'aria isola dal freddo.'},
  inj:{n:'Doppia, esterno iniettato',c:10,g:40,m:{fog:7,clar:7,dur:3},d:'Nasce già curva: nessuna tensione, nessuna distorsione.'},
  nxt:{n:'Doppia in NXT',c:17,g:32,m:{fog:7,clar:9,dur:8},d:'Non si spacca e pesa poco.'}}},
 g_tin:{n:'Tecnologia della lente',o:{
  std:{n:'Tinta normale',c:1,g:0,m:{cont:-4},d:'Riduce solo la luce.'},
  hc:{n:'Alto contrasto',c:9,g:0,m:{cont:22,clar:3},d:'Filtra i colori che confondono: le gobbe si vedono.'},
  pol:{n:'Polarizzata',c:12,g:2,m:{sun:14,cont:10,clar:2,dim:-5},d:'Toglie i riflessi, ma nasconde il ghiaccio.'},
  pho:{n:'Fotocromatica',c:19,g:1,t:'gpho',m:{sun:15,dim:16,cont:9,swap:12},d:'Si adatta da sola alla luce, in circa mezzo minuto.'},
  lcd:{n:'Elettronica a cristalli liquidi',c:74,g:26,t:'glcd',m:{sun:20,dim:21,cont:12,swap:22,dur:-8},d:'Cambia tinta in un istante, con cella solare.'}}},
 g_mir:{n:'Specchiatura',o:{
  no:{n:'Nessuna',c:0,g:0,m:{dim:4,sun:-4},d:'Più luce agli occhi.'},
  fla:{n:'Leggera',c:3,g:0,m:{sun:4},d:'Un velo di colore.'},
  mul:{n:'Multistrato',c:6,g:0,m:{sun:9,dim:-4,dur:-2},d:'Riflette il sole forte. I graffi si vedono.'}}},
 g_fog:{n:'Contro l\'appannamento',o:{
  bas:{n:'Trattamento base',c:1,g:0,m:{},d:'Dura una stagione se non lo tocchi.'},
  pre:{n:'Assorbente a lunga durata',c:4,g:0,m:{fog:10,dur:3},d:'Penetra nella lente e assorbe l\'umidità.'},
  cam:{n:'Prese d\'aria maggiorate',c:3,g:2,m:{fog:8,comf:-1},d:'Più aria sopra e sotto la lente.'},
  fan:{n:'Ventola a batteria',c:32,g:42,m:{fog:22,comf:-3,dur:-4},d:'Soffia via il vapore in salita.'}}},
 g_swp:{n:'Cambio della lente',o:{
  fis:{n:'Fissa',c:0,g:0,m:{swap:-6,dur:4},d:'Una lente, per sempre.'},
  inc:{n:'A incastro nella montatura',c:2,g:2,m:{swap:6},d:'Si cambia al rifugio, con pazienza.'},
  lev:{n:'Con due leve laterali',c:8,g:12,m:{swap:22,dur:1},d:'Leve sotto la fascia: veloce e sicuro.'},
  mag:{n:'Magnetica',c:13,g:18,t:'gmag',m:{swap:30,dur:-2},d:'Dodici calamite e la lente va a posto da sola.'},
  mfe:{n:'Magnetica con fermi',c:18,g:22,t:'gmag',m:{swap:34,dur:2},d:'Le calamite centrano, due fermi bloccano anche in caduta.'}}},
 g_fra:{n:'Montatura',o:{
  pie:{n:'Bordo pieno',c:5,g:38,m:{dur:6,comf:1},d:'Protegge la lente.'},
  sem:{n:'Bordo ridotto',c:7,g:34,m:{fov:5,dur:1},d:'Coperta solo sotto e di lato.'},
  sen:{n:'Senza bordo',c:9,g:32,m:{fov:10,dur:-5},d:'Tutta lente, nessuna cornice.'},
  gar:{n:'Da gara, bassa e aderente',c:9,g:30,m:{fov:6,cont:2,comf:-4,otg:-6},d:'Entra nel casco rigido senza toccare.'}}},
 g_foa:{n:'Schiuma sul viso',o:{
  s2:{n:'Due strati',c:2,g:8,m:{},d:'Schiuma e pile.'},
  s3:{n:'Tre strati e pile',c:5,g:12,m:{comf:11,fog:2},d:'Densità diverse, si adatta al viso.'},
  sag:{n:'Tre strati sagomati',c:8,g:13,m:{comf:16,fog:3,dur:2},d:'Modellata su naso e zigomi.'},
  otg:{n:'Con incavi per le stanghette',c:6,g:14,m:{otg:44,comf:5},d:'Gli occhiali da vista ci stanno sotto.'}}},
 g_str:{n:'Fascia',o:{
  f38:{n:'Elastico da 38 mm',c:2,g:20,m:{comf:-1},d:'Leggero e semplice.'},
  f45:{n:'Elastico da 45 mm con silicone',c:4,g:28,m:{comf:4,dur:2},d:'Non scivola sul casco.'},
  f50:{n:'Elastico da 50 mm con silicone',c:5,g:33,m:{comf:5,dur:3},d:'Più superficie anche per la grafica.'},
  fib:{n:'45 mm con fibbia a sgancio',c:7,g:34,m:{comf:5,otg:5,dur:1},d:'Si toglie senza sfilare il casco.'}}},
 g_ext:{n:'Nella scatola',o:{
  no:{n:'Solo la maschera',c:0,g:0,m:{},d:'Imballo essenziale.'},
  sac:{n:'Sacchetto in microfibra',c:1,g:0,m:{dur:2},d:'Pulisce e protegge.'},
  cus:{n:'Custodia rigida',c:5,g:0,m:{dur:7},d:'Niente graffi nello zaino.'},
  len:{n:'Seconda lente e custodia',c:18,g:0,m:{swap:14,dim:10,dur:5},d:'Una lente chiara per nebbia e notturna.'}}}
});
Object.assign(PKS,{helm:['h_con','h_lin','h_rot','h_ven','h_vis','h_ear','h_fit','h_buc','h_ext'],gogg:['g_len','g_mat','g_tin','g_mir','g_fog','g_swp','g_fra','g_foa','g_str','g_ext']});
{
const h_=(con,lin,rot,ven,vis,ear,fit,buc,ext,vent,eps)=>({h_con:con,h_lin:lin,h_rot:rot,h_ven:ven,h_vis:vis,h_ear:ear,h_fit:fit,h_buc:buc,h_ext:ext,vent,eps});
const g_=(len,mat,tin,mir,fog,swp,fra,foa,str,ext,vlt,lh)=>({g_len:len,g_mat:mat,g_tin:tin,g_mir:mir,g_fog:fog,g_swp:swp,g_fra:fra,g_foa:foa,g_str:str,g_ext:ext,vlt,lh});
Object.assign(PRE,{
 hpi:h_('inm','eps','mip','reg','no','sof','rot','cli','no',14,26),hvi:h_('inm','eps','no','reg','sin','sof','rot','mic','no',12,26),hfr:h_('hyb','dua','mip','reg','no','sof','r3d','mgn','no',18,29),hfs:h_('abs','epp','mip','pas','no','bas','pad','cli','no',10,27),
 hra:h_('abs','dua','mip','fix','no','rig','pad','mic','no',3,33),hto:h_('inm','eps','no','fix','no','lig','rot','cli','lam',20,22),hjr:h_('inm','eps','no','pas','no','sof','rot','cli','no',9,25),
 gpi:g_('cil','dop','hc','fla','bas','inc','pie','s3','f45','no',22,88),gpr:g_('tor','inj','hc','mul','pre','mag','sem','s3','f45','len',22,95),gfr:g_('cil','dop','hc','fla','pre','inc','sem','s3','f45','sac',27,96),gfs:g_('cil','dop','hc','fla','bas','inc','pie','s3','f50','no',25,86),
 got:g_('cil','dop','std','fla','cam','inc','pie','otg','fib','no',25,94),gra:g_('sfe','inj','hc','fla','pre','inc','gar','s3','f45','sac',28,85),gjr:g_('cil','dop','std','no','bas','fis','pie','s2','f38','no',22,72)
});
}
/* Limiti delle misure che si regolano a mano */
const HGL={vent:[0,34,1],eps:[18,40,1],vlt:[4,85,1],lh:[60,115,1]};
/* Categorie di filtro secondo la norma ISO 18527-1: quanta luce passa */
const FCAT=v=>v>80?'S0':v>43?'S1':v>18?'S2':v>8?'S3':'S4', FTXT={S0:'notturna e nebbia',S1:'cielo coperto',S2:'tempo variabile',S3:'pieno sole',S4:'ghiacciaio'};
Object.assign(MACH,{
 hsh:{k:'helm',n:'Stampaggio delle calotte',cap:1500,c:62e3,u:330,d:'Termoforma il policarbonato e inietta l\'ABS.'},
 hep:{k:'helm',n:'Presse per l\'EPS',cap:1350,c:55e3,u:360,d:'Espande le perle a vapore dentro lo stampo.'},
 hpr:{k:'helm',n:'Verniciatura e grafica caschi',cap:1700,c:34e3,u:220,d:'Vernice, decalcomanie e trasparente.'},
 has:{k:'helm',n:'Montaggio e prove d\'urto',cap:1600,c:38e3,u:190,d:'Imbottiture, fibbie e un campione per lotto fatto cadere.'},
 gfm:{k:'gogg',n:'Iniezione delle montature',cap:2300,c:48e3,u:290,d:'Stampa montature e fibbie in TPU.'},
 gle:{k:'gogg',n:'Taglio e curvatura lenti',cap:1900,c:66e3,u:330,d:'Curva, incolla e taglia le lenti in camera pulita.'},
 gco:{k:'gogg',n:'Trattamenti sottovuoto',cap:2100,c:78e3,u:380,d:'Specchiature e antiappannante.'},
 gas:{k:'gogg',n:'Montaggio e stampa fasce',cap:2200,c:26e3,u:170,d:'Schiume, fasce e scatole.'}
});
Object.assign(TECH,{
 hcarb:{n:'Calotte in carbonio',c:9e4,m:5,k:'helm',d:'Sblocca la scocca in fibra di carbonio.'},
 hsph:{n:'Doppia calotta sferica',c:85e3,m:5,k:'helm',d:'Sblocca i due gusci che ruotano uno nell\'altro.'},
 hvis:{n:'Visiere fotocromatiche e magnetiche',c:7e4,m:4,k:'helm',d:'Sblocca le visiere che cambiano tinta o lente.'},
 gpho:{n:'Lenti fotocromatiche',c:75e3,m:4,k:'gogg',d:'Sblocca la lente che si scurisce da sola.'},
 gmag:{n:'Cambio lente magnetico',c:6e4,m:4,k:'gogg',d:'Sblocca le lenti che si agganciano con le calamite.'},
 glcd:{n:'Lente a cristalli liquidi',c:125e3,m:6,k:'gogg',d:'Sblocca la tinta elettronica istantanea.'}
});

/* Marchi che fanno caschi e maschere. y = 0: anno non trovato */
Object.assign(BRAND,{
 smith:{n:'Smith',c:'Stati Uniti',y:1965,h:'Portland',race:0,r:'us'},giro:{n:'Giro',c:'Stati Uniti',y:1985,h:'California',race:0,r:'us'},oakley:{n:'Oakley',c:'Stati Uniti',y:1975,h:'California',race:0,r:'us'},anon:{n:'Anon',c:'Stati Uniti',y:2001,h:'Burlington',race:0,r:'us'},
 dragon:{n:'Dragon',c:'Stati Uniti',y:1993,h:'Carlsbad',race:0,r:'us'},spy:{n:'Spy',c:'Stati Uniti',y:1994,h:'Carlsbad',race:0,r:'us'},pret:{n:'Pret',c:'Stati Uniti',y:0,h:'Park City',race:0,r:'us'},glade:{n:'Glade',c:'Stati Uniti',y:2014,h:'Breckenridge',race:0,r:'us'},zeal:{n:'Zeal',c:'Stati Uniti',y:1997,h:'Boulder',race:0,r:'us'},
 poc:{n:'POC',c:'Svezia',y:2005,h:'Stoccolma',race:0,r:'se'},sweet:{n:'Sweet Protection',c:'Norvegia',y:2000,h:'Trysil',race:0,r:'no'},uvex:{n:'uvex',c:'Germania',y:1926,h:'Fürth',race:0,r:'de'},alpina:{n:'Alpina',c:'Germania',y:1980,h:'Baviera',race:0,r:'de'},marker:{n:'Marker',c:'Germania',y:1952,h:'Baviera',race:0,r:'de'},
 julbo:{n:'Julbo',c:'Francia',y:1888,h:'Giura',race:0,r:'fr'},bolle:{n:'Bollé',c:'Francia',y:1888,h:'Oyonnax',race:0,r:'fr'},dainese:{n:'Dainese',c:'Italia',y:1972,h:'Vicenza',race:0,r:'it'},kask:{n:'Kask',c:'Italia',y:2004,h:'Bergamo',race:0,r:'it'},briko:{n:'Briko',c:'Italia',y:1985,h:'Torino',race:0,r:'it'},outof:{n:'Out Of',c:'Italia',y:2017,h:'Italia',race:0,r:'it'}
});
POW.helm={smith:1,salomon:.9,uvex:.9,giro:.8,poc:.8,atomic:.7,head:.6,scott:.55,sweet:.5,oakley:.5,alpina:.5,rossignol:.5,bolle:.45,anon:.35,k2:.35,dainese:.3,briko:.3,julbo:.3,marker:.25,kask:.2,wedze:.9,pret:.15,ferrino:.15};
POW.gogg={oakley:1.2,smith:1,uvex:.8,salomon:.7,anon:.5,poc:.5,julbo:.5,bolle:.5,scott:.5,atomic:.45,giro:.4,head:.4,dragon:.35,rossignol:.3,spy:.2,sweet:.2,outof:.15,marker:.15,glade:.1,zeal:.08,wedze:.9};
/* Sistemi legati a un marchio: nessun altro concorrente li usa. Il giocatore può svilupparne di simili */
const OWNP={h_lin:{zon:'salomon',tub:'smith',cel:'anon'},h_rot:{ami:'atomic',nod:'sweet',sph:'giro'}};
/* Nome che ogni marchio dà alle sue lenti ad alto contrasto e fotocromatiche */
const LTEC={oakley:'Prizm',smith:'ChromaPop',giro:'Vivid',anon:'Perceive',poc:'Clarity',salomon:'Sigma',sweet:'RIG',julbo:'Reactiv',head:'5K',outof:'IRID',dragon:'Lumalens',bolle:'Volt',atomic:'HD',scott:'Amplifier'};
/* marchio / categoria: nome, prezzo (* = listino in euro trovato online, gli altri sono stimati), peso in g trovato online, componenti.
   v = prese d'aria, e = millimetri di imbottitura: valori tipici, i marchi li pubblicano di rado */
const HEL=`smith/hpi:Vantage 2 MIPS,280,500,con.hyb lin.tub ven.due fit.boa v21;Level MIPS,240,,con.hyb lin.tub fit.boa v20;Method MIPS,150,400,ven.pas v16;Method Pro MIPS,175,400,lin.tub v16;Descend MIPS,150*,,con.hyb ven.pas v16
smith/hfr:Nexus MIPS,345,,lin.tub ven.due fit.boa v22
smith/hto:Summit MIPS,245,400,lin.tub rot.mip v23
smith/hfs:Rodeo MIPS,100,550,lin.eps
smith/hjr:Glide Jr MIPS,105,340,rot.mip;Scout Jr MIPS,105,450,rot.mip con.abs;Rodeo Jr MIPS,100,450,rot.mip con.abs;Descend Jr MIPS,150,400,rot.mip con.hyb v14
salomon/hvi:Driver Pro Sigma,270*,,lin.zon vis.dop
salomon/hfs:Husk,110*,,rot.no;Husk Pro,160*,,lin.zon rot.no;Brigade Index,140*,,lin.zon rot.no
salomon/hpi:Pioneer 3,120*,,lin.zon rot.no
salomon/hra:S/Race,250*,,rot.no con.hyb ear.sof v8;S/Race FIS Injected,180*,700,rot.no;S/Lab Equipe FIS MIPS,330,650,
salomon/hto:MTN Lab,275,365,
salomon/hjr:Orka Visor,135,,vis.sin
atomic/hpi:Savor AMID,145,490,rot.ami;Savor GT AMID,160*,,rot.ami ven.due v16
atomic/hfr:Four AMID Pro,210,,rot.ami;Revent GT AMID,245,,rot.ami ven.due
atomic/hto:Backland,300,350,
atomic/hvi:Revent GT AMID Visor HD,420*,,con.hyb rot.ami vis.dop ven.due;Savor GT AMID Visor Photo,370,,rot.ami vis.fot;Savor AMID Visor HD,280*,,rot.ami vis.sin
atomic/hra:Redster,265,,rot.ami
atomic/hjr:Four AMID Jr,125,400,rot.ami
giro/hpi:Neo MIPS II,150,,;Jackson MIPS,210,,
giro/hfr:Range MIPS,315,,fit.boa;Grid Spherical MIPS,315,,rot.sph;Tor Spherical,285,,rot.sph lin.eps
giro/hvi:Orbit Spherical,570,,rot.sph vis.mag con.hyb ven.due fit.r3d
giro/hfs:Ledge,100,,rot.no;Emerge Spherical,150,,rot.sph con.hyb
giro/hjr:Crue MIPS,105,,rot.mip;Spur MIPS,105,358,rot.mip
poc/hpi:Fornix MIPS,220,500,rot.mia v16;Meninx RS MIPS,265,,con.hyb rot.mia
poc/hfr:Obex MIPS,240,500,rot.mia;Obex BC MIPS,285,530,rot.mia ext.rec;Calyx,265,,con.hyb rot.mia;Calyx Carbon,430,,con.cfr rot.mia
poc/hra:Skull Dura X MIPS,315,,;Skull Dura Comp MIPS,500*,,;Super Skull MIPS,855,,con.cfr;Artic SL MIPS,305,,ear.sof ext.men
poc/hjr:POCito Obex MIPS,150,,rot.mip v14
sweet/hpi:Looper MIPS,190,455,v18;Adapter MIPS,220,,v18;Igniter 2Vi MIPS,249*,640,con.abs rot.nod
sweet/hfr:Switcher 2Vi MIPS,285,560,rot.nod ven.due v24;Trooper 2Vi MIPS,319*,700,con.abs rot.nod;Grimnir 2Vi MIPS,475,630,con.cfr rot.nod
sweet/hto:Ascender MIPS,255,430,rot.mip
sweet/hra:Volata Carbon 2Vi MIPS Race,600*,700,con.cfr rot.nod
uvex/hpi:wanted,100*,590,con.abs rot.no;legend pro,165,400,rot.no;ultra pro,150,350,rot.no
uvex/hvi:wanted visor,190*,,con.abs;instinct visor,200*,640,vis.sin
uvex/hra:invictus MIPS,260*,665,;invictus carbon,1600*,495,con.cfr rot.no;race+,184*,480,rot.no
uvex/hjr:rocket jr visor,150*,580,vis.sin con.hyb
alpina/hvi:Arber Visor Q-Lite,180*,688,con.hyb;Oro QV MIPS,389*,,rot.mip vis.fot;Alto Q-Lite,160*,,
alpina/hjr:Zupo 2 Visor Q-Lite,95,513,vis.sin;Pizi,62*,,
head/hra:Downforce MIPS RD,400*,,
head/hpi:Compact Evo MIPS,140*,,con.hyb;Faero,120*,,rot.no
head/hvi:Radar 5K MIPS,330,,rot.mip vis.dop
oakley/hfs:MOD1 Pro MIPS,145,,lin.eps
oakley/hpi:MOD3 MIPS,175,,fit.boa
oakley/hfr:MOD5 MIPS,255,,fit.boa buc.mgn
oakley/hra:ARC5 Pro MIPS,350,,
anon/hpi:Logan WaveCel,250,424,lin.cel rot.no buc.mgn
anon/hfs:Oslo WaveCel,235,450,lin.cel rot.no con.inm buc.mgn
anon/hfr:Merak WaveCel,275,480,lin.cel rot.no con.inm fit.boa buc.mgn
scott/hfr:Symbol 2 Plus D,220*,561,;Symbol 2 Plus,190,595,
scott/hpi:Chase 2 Plus,170,510,;Flow Pro MIPS,220,506,lin.dua
scott/hto:Couloir Mountain,190,,;Couloir Tour,170,,;Couloir 2,160,350,
julbo/hto:The Peak LT,160*,360,;The Peak Evo MIPS,200*,,rot.mip;The Peak,170,410,
julbo/hpi:Hal,180,430,rot.no
bolle/hpi:Ryft MIPS,270*,,con.hyb ven.due
bolle/hvi:V-Atmos,240*,,
bolle/hra:Medalist Carbon Pro MIPS,385*,,con.cfr
rossignol/hra:Hero 9 FIS Impacts,230,580,rot.no;Hero Giant FIS Impacts,190*,580,rot.no
rossignol/hvi:Allspeed Visor Impacts Photochromic,260*,,vis.fot;Fit Visor Impacts,195*,,
rossignol/hpi:Templar Impacts,130*,,rot.no
marker/hfr:Phoenix 2 MIPS,285,615,;Phoenix 2 M-Werks MIPS,330,,con.cfr;Phoenix 2,240,600,rot.no
marker/hpi:Companion,150,440,rot.no
k2/hpi:Phase MIPS,160,505,
dainese/hpi:Nucleo,169*,,con.hyb rot.no;Nucleo MIPS,199*,,con.hyb
briko/hfs:Faito EPP,119*,,rot.no
briko/hpi:Aran,99*,,rot.no;Sawyer X,149*,,rot.no
briko/hra:Vulcano 2.0 FIS 6.8,219*,680,rot.no
wedze/hpi:PST 900 MIPS,120*,510,;H500,35*,410,rot.no ven.pas fit.pad v10;H100,25*,,rot.no con.abs ven.fix v8
wedze/hjr:H-KID 500,35,,
pret/hfr:Cynic X2 MIPS,150,448,con.inm;Fury X,210,,
pret/hpi:Lyric X2 MIPS,150,448,;Epic X MIPS,115,,;Cynic,150,,
kask/hvi:Khimera,300*,550,vis.dop
ferrino/hto:Speed Comp,120,351,con.hyb`;
/* Maschere: la terza colonna è 1 quando la forma della lente è stata trovata online */
const GOG=`oakley/gpi:Flight Tracker L,185,1,len.tor h98;Target Line L,120,,;O-Frame 2.0 Pro L,65,,swp.inc;Line Miner L,165,,h92
oakley/gfr:Flight Deck L,225,,len.tor fra.sen h100
oakley/gra:Flight Path L,235,,len.tor fra.sem
oakley/gpr:Flight Deck Pro L,355,,fra.sen h100;Line Miner Pro L,300,,len.cil;Flex Scape,385,,h104
smith/gpr:4D MAG,335,1,len.sfe swp.mfe h98;4D MAG XL,335,,len.sfe swp.mfe h104;I/O MAG,280,1,len.sfe swp.mfe;I/O MAG XL,280,1,len.sfe swp.mfe h102;Squad MAG,250,1,len.cil swp.mfe
smith/gfr:Preview,205,1,len.sfe
smith/gfs:Squad,130,1,len.cil;Blazer,100,,
smith/gpi:Rally,100,1,len.cil
smith/gjr:Grom,75,,tin.hc;Daredevil OTG,57,,foa.otg;Gambler,38,,
anon/gpr:M4 Toric,305,1,len.tor;M4S Cylindrical,305,1,len.cil;M5,305,1,len.tor;M5S,285,1,len.tor h90;M6,280,1,len.cil;M3,260,,len.cil
anon/gfr:Sync,190,,
anon/gfs:Helix 2.0,105,,;Relapse,125,,
anon/gjr:Relapse Jr,115,,tin.hc;Tracker 2.0,57,,
giro/gpr:Contour,285,1,len.tor;Axis,215,1,len.cil ext.len swp.lev
giro/gfr:Article II,190,,;Revolt Pro,255,1,len.cil
giro/gfs:Method,165,1,len.cil
giro/gpi:Roam,75,1,len.cil;Balance,180,1,len.tor
giro/gra:Comp,180,1,len.tor
giro/gjr:Buster,57,,
poc/gfr:Vitrea,220,1,len.tor h98;Nexal,255,,len.tor
poc/gra:Zonula,220,1,len.tor
poc/gpi:Fovea,190,,len.sfe;Opsin,170,1,len.cil
julbo/gfr:Lightyear,260*,1,len.sfe tin.pho h100;Launcher,270*,1,len.cil tin.pho;Razor Edge,260*,1,len.cil tin.pho
julbo/gpi:Cyrius,210*,,tin.pho
julbo/got:Quickshift OTG,240*,,tin.pho;Titan OTG,210*,1,len.sfe tin.pho
julbo/gjr:Atome,65*,,
salomon/gpr:Radium Pro Sigma,210,,
salomon/gpi:Radium Pro S Sigma,160*,,;S/View,52*,,tin.std
atomic/gpr:Four Q HD,235,1,len.cil;Revent Q HD,235,1,len.tor
atomic/gpi:Four Pro HD,145,,;Revent HD,105,,;Four HD,115,,
uvex/gra:downhill 2100 CV,130*,1,len.sfe
uvex/gpr:epic ATTRACT,229*,,;lace ATTRACT FM,160*,1,len.cil;evidnt ATTRACT,180*,,
uvex/got:g.gl 3000 TOP,170*,,swp.mag tin.pol
outof/gpr:Electra 2,490*,,tin.lcd swp.fis ext.cus
outof/gpi:Katana,140*,,;Shift,110*,,
outof/gfr:Void,150,1,len.cil
dragon/gpr:X2,220,,swp.lev;X2S,230,,swp.lev h90;NFX2,220,,swp.lev len.cil
dragon/got:NFX MAG OTG,265,,swp.mag tin.hc ext.len;RVX MAG OTG,265,,swp.mag tin.hc ext.len;R1 OTG,180,,tin.hc;DX3 OTG,70,,;D1 OTG,105,,tin.hc
dragon/gfr:PXV,180,,fra.sen h104;PXV2,220,,fra.sen h104
dragon/gjr:Lil D,52,,
sweet/gfr:Boondock RIG Reflect,170,1,len.cil;Boondock II RIG Reflect,190,1,len.cil;Clockwork MAX RIG Reflect,205,1,len.tor h103
head/gpr:Magnify 5K,190*,,
head/gpi:Horizon 2.0 5K,150*,,
head/gra:Contex Pro 5K Race,170,,
bolle/gra:Torus,160,,len.tor
bolle/gpi:Nevada,160,,;Nevada Neo,310*,,
bolle/gfs:Mammoth Heritage,95,,
wedze/gpi:G 900 S HD,50,1,len.sfe;G 900 C HD,45,1,len.cil;G 500 I,30,,tin.std
wedze/gpr:G 900 I,60,,mir.fla len.cil
spy/gpr:Marauder,265,,;Marauder SE,230,,
spy/gfr:Megalith,200,,
spy/gfs:Raider,105,,;Marshall 2.0,145,,
spy/gjr:Crusher Elite Jr,47,,
glade/gpi:Adapt 2,140,1,len.cil tin.pho
zeal/gfr:Cloudfall Automatic+,230,1,len.sfe tin.pho
scott/gpr:React AMP Pro,255,1,len.cil;React,240,,len.cil;LCG Evo,190,,len.cil swp.lev;LCG Evo Light Sensitive,210,,len.cil swp.lev tin.pho
scott/gpi:Factor Pro,75,,;Shield,95,,;Vapor,150,,
scott/got:Sphere OTG AMP Pro,135,,tin.hc;Unlimited II OTG,85,,;Unlimited II OTG Light Sensitive,105,,tin.pho
scott/gjr:Jr Witty Chrome,57,,mir.fla
marker/gpr:Squadron Magnet+,205,,
marker/gpi:16:10+,170,,
rossignol/gpi:Izar,145,,;Otava,190,,;Essential,125,,
rossignol/gpr:Magne'Lens,180,,`;
/* [marchio, modello, categoria, prezzo, componenti, peso, dato verificato, , prezzo di listino] come per i bastoncini */
const HC=[], GC=[];
{
  const rd=(t,out,pre)=>t.split('\n').forEach(l=>{const i=l.indexOf(':'),[b,s]=l.slice(0,i).split('/');l.slice(i+1).split(';').forEach(x=>{const [n,p,g,m='']=x.split(','),mod={};for(const q of m.split(' ').filter(Boolean)){const j=q.indexOf('.');if(j>0)mod[pre+q.slice(0,j)]=q.slice(j+1);else mod[{v:'vent',e:'eps',t:'vlt',h:'lh'}[q[0]]]=+q.slice(1)}
    out.push([b,n,s,parseFloat(p),mod,pre==='h_'?+g||0:0,g?1:0,'',p.endsWith('*')?1:0])})});
  rd(HEL,HC,'h_');rd(GOG,GC,'g_');
}
/* Quanti modelli contano per categoria: tiene la concorrenza alla forza giusta anche se l'elenco cresce */
Object.assign(N0,{hpi:20,hvi:12,hfr:12,hfs:9,hra:12,hto:10,hjr:10,gpi:16,gpr:16,gfr:12,gfs:9,got:9,gra:7,gjr:9});

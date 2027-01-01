/* Paesi, sedi, macchinari, marketing, ricerca, prove, sponsor e aziende acquistabili */
/* s = peso sul mercato mondiale in millesimi (stima di gioco); vat e tax = aliquote indicative;
   bloc = area doganale; du = dazio verso chi è fuori area; f = preferenze; south = stagione invertita */
/* Preposizione davanti al nome del paese */
const inR=r=>({us:'negli ',gb:'nel ',nl:'nei '}[r]||'in ')+REG[r].n;
const REG = Object.fromEntries([
 ['it','Italia',78,.22,.28,'EUR','eu',.03,{to:1.5,pi:1.3}],['at','Austria',95,.2,.23,'EUR','eu',.03,{pi:1.3,sl:1.3,to:1.2}],['fr','Francia',130,.2,.25,'EUR','eu',.03,{am:1.2,ea:1.2}],
 ['ch','Svizzera',72,.081,.15,'CHF','eu',.01,{pi:1.2,fr:1.3,to:1.4}],['de','Germania',95,.19,.3,'EUR','eu',.03,{pi:1.4,to:1.2}],['es','Spagna',18,.21,.25,'EUR','eu',.03,{ea:1.3,pi:1.1}],
 ['ad','Andorra',6,.045,.1,'EUR','eu',.03,{ea:1.3,pi:1.2}],['si','Slovenia',7,.22,.22,'EUR','eu',.03,{to:1.5,pi:1.2}],['se','Svezia',32,.25,.206,'SEK','eu',.03,{fr:1.3,fs:1.4,gs:1.2}],
 ['no','Norvegia',26,.25,.22,'NOK','eu',.02,{fr:1.4,to:1.8,fs:1.3}],['fi','Finlandia',15,.255,.2,'EUR','eu',.03,{fs:1.5,sl:1.3}],['dk','Danimarca',6,.25,.22,'DKK','eu',.03,{ea:1.4}],
 ['is','Islanda',.7,.24,.2,'ISK','eu',.02,{to:1.6,fr:1.3}],['nl','Paesi Bassi',10,.21,.258,'EUR','eu',.03,{ea:1.5}],['be','Belgio',7,.21,.25,'EUR','eu',.03,{ea:1.4}],['gb','Regno Unito',22,.2,.25,'GBP','uk',.03,{ea:1.3,am:1.3}],
 ['cz','Cechia',17,.21,.21,'CZK','eu',.03,{ea:1.4,jr:1.3,pi:1.2}],['pl','Polonia',19,.23,.19,'PLN','eu',.03,{ea:1.4,jr:1.3}],['sk','Slovacchia',8,.23,.24,'EUR','eu',.03,{to:1.5,ea:1.3}],
 ['hu','Ungheria',3,.27,.09,'HUF','eu',.03,{ea:1.5}],['ro','Romania',6,.21,.16,'RON','eu',.03,{ea:1.4,jr:1.2}],['bg','Bulgaria',4,.2,.1,'EUR','eu',.03,{ea:1.3}],['hr','Croazia',2,.25,.18,'EUR','eu',.03,{ea:1.3,sl:1.3}],
 ['rs','Serbia',2.5,.2,.15,'RSD','ex',.08,{ea:1.3}],['ba','Bosnia ed Erzegovina',1.5,.17,.1,'BAM','ex',.08,{ea:1.4}],['me','Montenegro',.5,.21,.12,'EUR','ex',.06,{ea:1.3}],['mk','Macedonia del Nord',.6,.18,.1,'MKD','ex',.08,{ea:1.3}],
 ['gr','Grecia',2,.24,.22,'EUR','eu',.03,{ea:1.4}],['ee','Estonia',1,.24,.22,'EUR','eu',.03,{ea:1.4,jr:1.3}],['lv','Lettonia',.8,.21,.2,'EUR','eu',.03,{ea:1.4,jr:1.3}],['lt','Lituania',.8,.21,.16,'EUR','eu',.03,{ea:1.4,jr:1.3}],
 ['ua','Ucraina',3,.2,.18,'UAH','ex',.05,{ea:1.4}],['tr','Turchia',5,.2,.25,'TRY','ex',.06,{ea:1.4}],['ge','Georgia',1.5,.18,.15,'GEL','ex',.04,{fr:1.8,to:1.4}],['am','Armenia',.4,.2,.18,'AMD','ex',.06,{ea:1.4}],['az','Azerbaigian',.5,.18,.2,'AZN','ex',.1,{ea:1.5}],
 ['kz','Kazakistan',2,.16,.2,'KZT','ex',.08,{ea:1.3}],['kg','Kirghizistan',.5,.12,.1,'KGS','ex',.08,{fr:1.6,to:1.5}],['uz','Uzbekistan',.6,.12,.15,'UZS','ex',.12,{ea:1.4}],['ir','Iran',2.5,.1,.25,'IRR','ex',.25,{fr:1.4,to:1.4}],
 ['lb','Libano',.8,.11,.17,'USD','ex',.08,{ea:1.3}],['ma','Marocco',.2,.2,.2,'MAD','ex',.1,{ea:1.5}],['in','India',.6,.18,.25,'INR','ex',.2,{fr:1.7}],
 ['us','Stati Uniti',165,.07,.25,'USD','us',.15,{am:1.6,fr:1.6,fs:1.6,pi:.45,sl:.7}],['ca','Canada',45,.12,.26,'CAD','ca',.04,{am:1.5,fr:1.5,fs:1.4,sl:1.1,pi:.7}],
 ['jp','Giappone',62,.1,.31,'JPY','jp',.02,{fr:1.6,pi:1.2,gs:1.3}],['kr','Corea del Sud',12,.1,.24,'KRW','kr',.02,{fs:1.4,pi:1.3}],['cn','Cina',40,.13,.25,'CNY','cn',.08,{ea:1.7,fs:1.2}],
 ['au','Australia',7,.1,.3,'AUD','au',.05,{am:1.4,fr:1.2},1],['nz','Nuova Zelanda',4,.15,.28,'NZD','au',.05,{am:1.3,fr:1.5},1],['cl','Cile',3.5,.19,.27,'CLP','cl',.06,{am:1.3,fr:1.3},1],['ar','Argentina',4,.21,.35,'ARS','ar',.18,{ea:1.3,am:1.2},1]
].map(([k,n,s,vat,tax,cur,bloc,du,f,south])=>[k,{n,s:s/1049,vat,tax,cur,bloc,du,f,south,max:Math.max(6,Math.round(s*7.5)),open:Math.round((9e3+s*430)/1e3)*1e3}]));

const HQ = {
 it:{n:'Dolomiti',wage:1,q:3,d:'Artigiani del legno e distretto dello scarpone di Montebelluna.',b:{boot:4}},
 at:{n:'Salisburghese',wage:1.18,q:6,d:'Il distretto storico dello sci: qualità alta, salari alti.',b:{ski:2}},
 ch:{n:'Canton Lucerna',wage:1.6,q:9,d:'Il meglio della precisione, a caro prezzo.',b:{}},
 fr:{n:'Savoia',wage:1.1,q:4,d:'Uno dei mercati di casa più grandi.',b:{ski:1}},
 de:{n:'Baviera',wage:1.22,q:6,d:'Ingegneria solida: bastoncini, caschi e maschere di tradizione.',b:{pole:4,helm:3,gogg:3}},
 si:{n:'Alta Carniola',wage:.78,q:2,d:'Manodopera esperta e conveniente.',b:{ski:1}},
 es:{n:'Pirenei aragonesi',wage:.8,q:0,d:'Costi contenuti, mercato in crescita.',b:{}},
 cz:{n:'Monti dei Giganti',wage:.66,q:0,d:'Buona industria meccanica, salari bassi.',b:{pole:2}},
 sk:{n:'Alti Tatra',wage:.6,q:-1,d:'Costi bassi vicino alle Alpi.',b:{}},
 pl:{n:'Podhale',wage:.62,q:-1,d:'Costi bassi, tanti piccoli comprensori.',b:{}},
 ro:{n:'Transilvania',wage:.48,q:-3,d:'Grande produzione conto terzi, poco costosa.',b:{boot:2}},
 bg:{n:'Monti Rila',wage:.45,q:-3,d:'I salari più bassi d\'Europa.',b:{ski:1}},
 se:{n:'Jämtland',wage:1.2,q:4,d:'Freeride e freestyle nel DNA, tanta attenzione alla sicurezza.',b:{helm:2}},
 no:{n:'Lillehammer',wage:1.5,q:6,d:'Cultura dello scialpinismo, costi alti.',b:{pole:2,helm:2}},
 fi:{n:'Lapponia',wage:1.2,q:4,d:'Neve per sei mesi: prove facili.',b:{}},
 gb:{n:'Highlands scozzesi',wage:1.1,q:1,d:'Fuori dal mercato unico, con dazi in uscita.',b:{}},
 us:{n:'Utah',wage:1.5,q:4,d:'Il mercato più grande sotto casa.',b:{}},
 ca:{n:'Columbia Britannica',wage:1.2,q:3,d:'Neve profonda e un grande vicino.',b:{}},
 jp:{n:'Nagano',wage:1.05,q:8,d:'Precisione giapponese, lontano dall\'Europa.',b:{ski:1}},
 kr:{n:'Gangwon',wage:.95,q:3,d:'Industria moderna e materiali compositi.',b:{pole:2}},
 cn:{n:'Hebei',wage:.42,q:-4,d:'Costi minimi, fama da costruire.',b:{pole:3}},
 nz:{n:'Queenstown',wage:1.05,q:2,d:'Stagione invertita, tutto lontano.',b:{}}
};
/* Altre nazioni in cui si può aprire la fabbrica. v = primo mercato estero già aperto, perché in casa si scia poco.
   Come per le altre sedi, salari e qualità sono stime di gioco. */
const HQ2={
 ad:['Encamp','fr',.95,2,'Tasse basse e piste ovunque, ma tutto arriva da fuori.'],
 dk:['Jutland','no',1.45,4,'Buona industria, nessuna montagna.'],
 is:['Akureyri','no',1.4,3,'Energia pulita e tanta neve, trasporti lunghi.'],
 nl:['Limburgo','de',1.35,4,'Logistica perfetta e tanti sciatori in viaggio.'],
 be:['Ardenne','fr',1.35,3,'In mezzo ai grandi mercati, salari alti.'],
 hu:['Nagykálló','at',.52,-1,'Qui si fanno già scarponi in grande serie.',{boot:3}],
 hr:['Gorski Kotar','at',.62,-1,'Boschi, legno e Alpi a poche ore.',{ski:1}],
 rs:['Kopaonik','at',.46,-3,'Costi bassi, fuori dalla dogana europea.'],
 ba:['Sarajevo','at',.4,-3,'La città olimpica del 1984, salari minimi.'],
 me:['Durmitor','it',.45,-4,'Un mercato di casa minuscolo.'],
 mk:['Monti Šar','bg',.38,-4,'Costi minimi, tutto da costruire.'],
 gr:['Macedonia occidentale','it',.65,-2,'Più neve di quanto si pensi.'],
 ee:['Otepää','fi',.68,0,'Terra di fondisti, vicina alla Scandinavia.',{pole:1}],
 lv:['Vidzeme','se',.58,0,'Legno di betulla di qualità.',{ski:1}],
 lt:['Aukštaitija','pl',.6,-1,'Industria del legno in crescita.',{ski:1}],
 ua:['Transcarpazia','pl',.42,-1,'A Mukačevo lavora una delle fabbriche di sci più grandi d\'Europa.',{ski:4}],
 tr:['Erzurum','de',.42,-3,'Altopiano freddo, costi bassi.'],
 ge:['Svaneti','at',.39,-5,'Paradiso del freeride, industria da creare.'],
 am:['Tsaghkadzor','ge',.39,-5,'Piccola e lontana, costa poco.'],
 az:['Quba','tr',.38,-5,'Un mercato giovane sul Caucaso.'],
 kz:['Almaty','cn',.42,-4,'Grandi montagne sopra una grande città.'],
 kg:['Karakol','kz',.34,-6,'Salari minimi, qualità da costruire.'],
 uz:['Monti Chimgan','kz',.36,-6,'Costi minimi, quasi nessuna tradizione.'],
 ir:['Monti Elburz','tr',.37,-5,'Tanta neve secca, dazi molto alti.'],
 lb:['Monte Libano','fr',.4,-4,'Mare e neve a un\'ora di distanza.'],
 ma:['Medio Atlante','fr',.4,-5,'Neve d\'Africa, a poche ore dalla Spagna.'],
 in:['Himachal Pradesh','jp',.36,-5,'Manodopera abbondante sotto l\'Himalaya.'],
 au:['Alpi australiane','nz',1.3,3,'Stagione invertita, salari alti.'],
 cl:['Ande di Santiago','us',.55,-2,'Le Ande sopra la capitale, stagione invertita.'],
 ar:['Bariloche','us',.5,-2,'La Patagonia dello sci, dazi alti.']
};
for(const k in HQ2){const [n,v,wage,q,d,b={}]=HQ2[k];HQ[k]={n,v,wage,q,d,b}}
/* Altre zone della stessa nazione: la prima di ogni paese è quella in HQ */
const SEDI={
 it:[['mont','Montebelluna',1.08,3,'La capitale dello scarpone: fornitori e stampisti in casa.',{boot:6}],['bass','Bassano del Grappa',1,2,'Metalmeccanica, bastoncini di tradizione e caschi.',{pole:5,helm:2}],['valt','Valtellina',.98,3,'Artigiani dello sci e dello scialpinismo.',{ski:2}],['aost','Valle d\'Aosta',1.06,4,'Prove in alta quota quasi tutto l\'anno.'],['cado','Cadore',1.04,4,'Il distretto dell\'occhiale: montature e lenti da un secolo e mezzo.',{gogg:6}],['emil','Appennino emiliano',.94,1,'Meccanica di precisione della pianura.',{pole:2}],['abru','Abruzzo',.84,0,'Costi più bassi, più lontano dalle Alpi.']],
 at:[['innv','Innviertel',1.2,5,'La zona di Ried: grande industria dello sci.',{ski:4}],['mond','Mondsee',1.16,5,'La casa dei bastoncini austriaci.',{pole:5}],['vora','Vorarlberg',1.32,8,'Industria raffinata al confine svizzero.',{ski:2}],['tiro','Tirolo',1.24,7,'Tradizione e piste fuori dalla porta.'],['stir','Stiria',1.08,4,'Acciaio, meccanica e salari più bassi.',{boot:1}]],
 ch:[['vall','Vallese',1.5,8,'Alta quota e ghiacciai per provare.'],['grig','Grigioni',1.55,9,'Clienti esigenti e artigiani fini.'],['tici','Ticino',1.3,6,'Si produce in Svizzera, con mani italiane.',{boot:1}]],
 fr:[['iser','Isère',1.08,4,'La culla dello sci industriale francese.',{ski:3}],['hsav','Alta Savoia',1.16,6,'Meccanici e sciatori ai piedi del Monte Bianco.',{ski:2}],['giur','Giura',1.02,4,'Morez e Oyonnax: occhiali e plastica stampata.',{gogg:6,helm:2}],['alpm','Alpi del Sud',1,2,'Sole, neve e costi più bassi.'],['vosg','Vosgi',.98,2,'Tessile e plastica vicino alla Germania.',{boot:1}],['pire','Pirenei francesi',.94,1,'A un passo dalla Spagna.']],
 de:[['stra','Straubing',1.2,6,'Sul Danubio, con esperti di sci da corsa.',{ski:4}],['svev','Svevia',1.28,7,'Meccanici e grandi marchi del bastoncino.',{pole:6}],['fner','Foresta Nera',1.2,6,'Orologiai e legno pregiato.',{ski:1}],['sass','Sassonia',.95,3,'Industria solida a costi più bassi.']],
 si:[['ziri','Žiri',.78,2,'Il paese dei calzolai e degli scarponi.',{boot:4}],['poho','Pohorje',.74,1,'Legno e officine vicino a Maribor.',{ski:1}]],
 es:[['arte','Artés, Catalogna',.86,1,'Qui si fanno sci in grandi volumi.',{ski:3}],['sner','Sierra Nevada',.74,-1,'Il sud dello sci europeo, costi bassi.']],
 cz:[['nmes','Nové Město na Moravě',.66,0,'Una lunga storia di sci.',{ski:3}],['jese','Jeseníky',.6,-1,'I salari più bassi del paese.']],
 sk:[['btat','Bassi Tatra',.58,-1,'La stazione più grande del paese accanto.'],['pova','Považie',.62,0,'Valle di fabbriche meccaniche.',{pole:2}]],
 pl:[['biel','Bielsko-Biała',.64,0,'Città industriale ai piedi dei Beschidi.',{ski:2}],['bsla','Bassa Slesia',.66,0,'Grandi fabbriche vicino a Germania e Cechia.',{boot:1}]],
 ro:[['buco','Bucovina',.42,-4,'Boschi e salari molto bassi.',{ski:1}],['bana','Banato',.52,-2,'La zona più industriale, vicina all\'Ungheria.',{boot:2}]],
 bg:[['chep','Čepelare, Rodopi',.48,-2,'Una fabbrica di sci tra le più produttive d\'Europa.',{ski:4}],['bans','Bansko',.46,-3,'Prove facili, turismo in crescita.']],
 se:[['dala','Dalarna',1.14,3,'Legno, artigianato e sci di fondo.',{ski:1}],['vnor','Västernorrland',1.12,3,'Industria del nord, materiali compositi.',{pole:1}]],
 no:[['tele','Telemark',1.45,6,'Dove è nato lo sci moderno.',{ski:2}],['trom','Tromsø',1.55,6,'Neve e fiordi oltre il Circolo polare.']],
 fi:[['laht','Lahti',1.16,4,'Città di trampolini e di fabbriche.',{ski:1,pole:1}],['ostr','Ostrobotnia',1.08,3,'Officine e compositi per barche.',{pole:2}]],
 gb:[['midl','Midlands',1.14,3,'Il cuore della meccanica inglese.',{pole:1}],['gall','Galles',.98,0,'Costi più bassi, tanta pioggia.']],
 us:[['denv','Denver, Colorado',1.55,5,'Diverse fabbriche di sci e snowboard in città.',{ski:3}],['reno','Reno, Nevada',1.38,3,'Sci artigianali vicino al lago Tahoe.',{ski:2}],['port','Portland, Oregon',1.45,4,'Freeride fatto a mano, caschi e maschere.',{ski:2,helm:2,gogg:2}],['verm','Vermont',1.36,4,'La tradizione della costa est.'],['idah','Idaho',1.2,2,'Spazio, neve e salari più bassi.',{gogg:2,helm:1}]],
 ca:[['queb','Québec',1.1,3,'Inverni duri e aziende dello sport.',{boot:2}],['albe','Alberta',1.24,3,'Le Rocciose dietro l\'officina.']],
 jp:[['hokk','Hokkaido',.98,7,'La neve più leggera del mondo.'],['niig','Niigata',1.02,8,'Maestri del metallo da secoli.',{pole:4}],['fuku','Fukui',.98,8,'A Sabae nasce quasi ogni montatura giapponese.',{gogg:5}],['yama','Yamagata',.92,6,'Qualità giapponese, costi più bassi.']],
 kr:[['gyeo','Gyeonggi',1.05,4,'La grande industria attorno a Seul.',{boot:2}],['daeg','Daegu',.88,2,'Tessile e fibre di carbonio.',{pole:3}]],
 cn:[['guan','Guangdong',.46,-3,'La fabbrica del mondo: stampi, tubi e caschi.',{pole:4,boot:2,helm:4}],['zhej','Zhejiang',.48,-2,'Tanti fornitori di articoli sportivi e occhiali.',{pole:3,gogg:4}],['jili','Jilin',.38,-5,'Il nord-est freddo, salari minimi.',{ski:1}]],
 nz:[['cant','Canterbury',1,1,'Pianura, porto e Alpi del Sud.'],['wana','Wānaka',1.08,3,'Prove d\'agosto per tutto il mondo.']],
 au:[['nsgs','Nuovo Galles del Sud',1.35,4,'La zona più industriale del paese.']],
 ua:[['ivan','Ivano-Frankivsk',.39,-3,'Ai piedi dei Carpazi, molto economica.',{ski:1}]],
 tr:[['burs','Bursa',.46,-2,'Città delle fabbriche sotto l\'Uludağ.',{boot:2}]],
 ar:[['mend','Mendoza',.48,-3,'Vino, Ande e costi contenuti.']],cl:[['arau','Araucanía',.5,-3,'Vulcani, boschi e legno.',{ski:1}]],
 kz:[['oske','Altai kazako',.38,-5,'Miniere, titanio e neve abbondante.',{ski:1}]],in:[['kash','Kashmir',.35,-6,'Artigiani del legno a Gulmarg.',{ski:1}]],
 ge:[['imer','Imerezia',.37,-6,'Industria leggera, vicina al Mar Nero.']],gr:[['parn','Parnaso',.7,-2,'Vicina ad Atene e al suo porto.']],hr:[['zago','Zagorje',.6,0,'Officine tra Zagabria e la Slovenia.',{boot:1}]]
};
for(const k in SEDI)SEDI[k]=SEDI[k].map(([id,n,wage,q,d,b={}])=>({id,n,wage,q,d,b}));
/* Il posto della fabbrica: co.pl è la zona, vuota per quella principale */
const siteOf=c=>(SEDI[c.hq]||[]).find(z=>z.id===c.pl)||HQ[c.hq];
const HQOLD={dolo:'it',sali:'at',savo:'fr',luce:'ch',carn:'si'};
const DIFF = {
 garage:{n:'Garage',cash:450e3,m:{cnc:1,press:1,fin:1,pri:1},op:4,eng:1,sales:1,mkt:0,aw:.02,dl:10,d:'Una pressa sola e quattro operai.'},
 atelier:{n:'Atelier',cash:1600e3,m:{cnc:1,press:2,fin:1,pri:1},op:7,eng:2,sales:2,mkt:0,aw:.045,dl:35,d:'Due presse e una piccola squadra.'},
 marchio:{n:'Marchio affermato',cash:6000e3,m:{cnc:3,press:6,fin:3,pri:2,inj:1,lin:1,rif:1,ass:1,tub:1,gra:1,gri:1,pol:1},op:26,eng:4,sales:5,mkt:2,aw:.12,dl:120,d:'Linee per sci, scarponi, bastoncini e per il tuo primo prodotto. Spese alte.'}
};
const MACH = {
 cnc:{k:'ski',n:'Fresa CNC per anime',cap:420,c:95e3,u:500,d:'Sagoma le anime in legno.'},
 press:{k:'ski',n:'Pressa a caldo',cap:260,c:62e3,u:300,d:'Incolla gli strati: spesso è il collo di bottiglia.'},
 fin:{k:'ski',n:'Linea soletta e lamine',cap:380,c:130e3,u:600,d:'Rettifica, impronta e angoli.'},
 pri:{k:'ski',n:'Stampa topsheet',cap:480,c:48e3,u:250,d:'Sublimazione della grafica.'},
 inj:{k:'boot',n:'Pressa a iniezione',cap:380,c:120e3,u:600,d:'Stampa scafi e gambetti.'},
 lin:{k:'boot',n:'Reparto scarpette',cap:440,c:45e3,u:220,d:'Taglia, cuce e schiuma le scarpette.'},
 rif:{k:'boot',n:'Rifinitura e stampa scafi',cap:480,c:25e3,u:130,d:'Sbava, fresa le suole e stampa la grafica.'},
 ass:{k:'boot',n:'Montaggio scarponi',cap:460,c:45e3,u:200,d:'Ganci, rotelle, scarpette e suole.'},
 tub:{k:'pole',n:'Linea tubi e tempra',cap:2200,c:34e3,u:270,d:'Taglia, piega e tempra le aste.'},
 gra:{k:'pole',n:'Verniciatura e stampa aste',cap:2300,c:18e3,u:140,d:'Colore, motivi e logo sull\'asta.'},
 gri:{k:'pole',n:'Stampaggio impugnature e rotelle',cap:2600,c:14e3,u:110,d:'Inietta gomma e plastica.'},
 pol:{k:'pole',n:'Montaggio bastoncini',cap:2400,c:17e3,u:130,d:'Impugnature, lacci, rotelle e punte.'}
};
const STAFF = {op:{n:'Operai',w:2700,d:'64 paia di sci al mese ciascuno'},eng:{n:'Progettisti',w:4300,d:'Accelerano prototipi e ricerca'},sales:{n:'Commerciali',w:3700,d:'Aprono nuovi negozi'},mkt:{n:'Marketing',w:3500,d:'Rendono più efficaci le campagne'}};
const SUPP = {eco:{n:'Economico, extra UE',k:.87,q:-8,d:'Costa il 13% in meno, qualità incostante.'},eu:{n:'Europeo certificato',k:1,q:0,d:'L\'equilibrio tra prezzo e affidabilità.'},top:{n:'Premium alpino',k:1.16,q:7,d:'Le migliori materie prime, +16% di costo.'}};
const MKT = {
 soc:{n:'Social e video',d:'Freeride, freestyle, all-mountain e scialpinismo',e:1,s:['fr','fs','am','to']},
 mag:{n:'Riviste e siti di settore',d:'Pista, gare e scialpinismo',e:.95,s:['sl','gs','pi','to']},
 demo:{n:'Eventi sulla neve',d:'Funziona solo d\'inverno, alza la reputazione',e:1.25,s:['pi','am','fr','sl','gs']},
 res:{n:'Pubblicità nelle stazioni',d:'Principianti, famiglie e pista',e:.95,s:['ea','jr','pi']},
 shop:{n:'Vetrine e materiali nei negozi',d:'Utile per ogni prodotto, soprattutto scarponi',e:.9,s:['pi','ea','am','jr','sl','gs']},
 tv:{n:'Televisione e grandi eventi',d:'Rende solo con budget alti e molti mercati',e:.85,s:['pi','ea','am','sl','gs','jr','fr']}
};
const TECH = {
 shape:{n:'Titanal sagomato',c:70e3,m:4,k:'ski',d:'Sblocca il Titanal tagliato a disegno.'},
 revo:{n:'Moduli ammortizzanti in acciaio',c:75e3,m:4,k:'ski',d:'Sblocca i moduli tipo Revoshock S.'},
 piezo:{n:'Elettronica nello sci',c:95e3,m:5,k:'ski',d:'Sblocca il circuito piezoelettrico tipo EMC.'},
 piston:{n:'Piastra idraulica',c:110e3,m:5,k:'ski',req:'wcplate',d:'Sblocca la piastra con pistone tipo Marker.'},
 active:{n:'Smorzamento attivo',c:130e3,m:7,k:'ski',d:'Sblocca il sistema attivo a masse.'},
 ultra:{n:'Anime ultraleggere',c:85e3,m:5,k:'ski',d:'Sblocca paulonia, balsa e lino.'},
 carb:{n:'Laminazione ibrida',c:120e3,m:6,k:'ski',req:'shape',d:'Sblocca Titanal e carbonio insieme.'},
 wcplate:{n:'Interfaccia Coppa del Mondo',c:90e3,m:5,k:'ski',d:'Sblocca la piastra da 14 mm.'},
 glide:{n:'Laboratorio solette',c:100e3,m:6,k:'ski',d:'Sblocca la soletta nano-grafite.'},
 dboa:{n:'Doppia rotella',c:95e3,m:5,k:'boot',d:'Sblocca la chiusura con due BOA, scafo e gambetto.'},
 foam:{n:'Scarpette iniettate su misura',c:80e3,m:5,k:'boot',d:'Sblocca la scarpetta schiumata sul piede.'},
 heat:{n:'Riscaldamento integrato',c:65e3,m:4,k:'boot',d:'Sblocca la scarpetta riscaldata.'},
 gcarb:{n:'Scafi in Grilamid e carbonio',c:125e3,m:6,k:'boot',d:'Sblocca lo scafo più leggero e rigido.'},
 trig:{n:'Lacciolo a sgancio rapido',c:45e3,m:3,k:'pole',d:'Sblocca impugnatura e lacciolo a clip con sgancio in caduta.'},
 fold:{n:'Aste pieghevoli',c:50e3,m:3,k:'pole',d:'Sblocca i bastoncini in tre pezzi.'},
 qc:{n:'Controllo qualità digitale',c:60e3,m:4,d:'Qualità di produzione +8 su ogni prodotto.'},
 auto:{n:'Automazione',c:180e3,m:7,d:'Capacità di tutte le linee +25%, operai +15%.'},
 bio:{n:'Materiali bio e solare in fabbrica',c:110e3,m:6,d:'Reputazione +8, costi materiali −4%.'},
 ecom:{n:'Negozio online evoluto',c:55e3,m:3,d:'Vendite dirette +60%.'},
 fit:{n:'Configuratore su misura',c:75e3,m:4,req:'ecom',d:'Vendite dirette a un prezzo più alto dell\'8%.'},
 sim:{n:'Simulazione numerica',c:95e3,m:5,d:'Prototipi in un mese e tutte le prestazioni +2.'}
};
const TEST = {
 shop:{n:'Negozi',d:'Prodotti in conto prova ai negozianti: apre porte e alza i preordini nel paese.',ppl:9,fix:1500,un:32,min:10,w:1},
 resort:{n:'Centro prove in un comprensorio',d:'Gli sciatori provano sulla neve di una stazione reale.',ppl:16,fix:2600,un:40,min:15,w:1.3},
 school:{n:'Maestri di sci',d:'Una scuola reale usa il prodotto per un mese. Giudizi esperti.',ppl:4,fix:1200,un:30,min:6,w:1.8},
 press:{n:'Riviste e siti',d:'Pochi pezzi, molta risonanza: un buon voto fa crescere la notorietà.',ppl:2.5,fix:6500,un:45,min:4,w:2.2},
 tech:{n:'Collaudatori interni',d:'Voto tecnico riservato: utile prima del lancio, non cambia le vendite.',ppl:1.5,fix:1800,un:20,min:4,w:0}
};
const SPL=[{n:'Cartelli e impianti',k:1,d:'Logo su seggiovie e piste.'},{n:'Partner tecnico',k:2.4,d:'Anche il noleggio usa i tuoi prodotti: ordine ogni autunno.'},{n:'Sponsor principale',k:5.5,d:'Una pista col tuo nome e vendite più alte nel paese.'}];
/* Aziende di servizi: nomi inventati */
const FIRM = {
 legno:{n:'Segheria Valfredda',t:'Anime in legno',c:650e3,p:62e3,d:'Materiali degli sci −8%.'},
 lam:{n:'Officine Lamex',t:'Lamine e Titanal',c:900e3,p:84e3,d:'Tenuta su ghiaccio +2, materiali degli sci −4%.'},
 stampi:{n:'Stampi Brenta',t:'Stampi e iniezione',c:1400e3,p:125e3,d:'Scarponi: materiali −10%, stampi a metà prezzo. Caschi e maschere: materiali −7%, stampi −40%.'},
 tubi:{n:'Tubificio Alpe',t:'Tubi in alluminio e carbonio',c:520e3,p:50e3,d:'Materiali dei bastoncini −14%.'},
 graf:{n:'Studio Fuoripista',t:'Grafica e agenzia',c:480e3,p:44e3,d:'Campagne +20%, nuove grafiche gratuite.'},
 negozi:{n:'Catena Pista Uno',t:'40 negozi sportivi',c:3200e3,p:270e3,d:'+40 negozi nel paese di casa e più vendite dirette.'},
 nolo:{n:'NoloNeve',t:'Rete di noleggi',c:1700e3,p:150e3,d:'Più richieste di fornitura e prove a metà prezzo.'},
 lab:{n:'Laboratorio Quota 3000',t:'Prove e materiali',c:1100e3,p:70e3,d:'Ricerca più veloce del 25%, qualità +3.'}
};

/* Negozi di proprietà: v = visite all'anno, st = addetti (stime di gioco) */
const STK={cit:{n:'Negozio in città',v:19000,rent:4800,st:3,fit:95e3,d:'Aperto tutto l\'anno, vende soprattutto in autunno.'},sta:{n:'Boutique in stazione',v:0,rent:3000,st:2,fit:60e3,d:'In un comprensorio reale: lavora da dicembre a marzo.'},out:{n:'Outlet',v:20000,rent:3200,st:2,fit:40e3,d:'Vende a −38% solo prodotti vecchi o fuori catalogo. Pesa un poco sulla reputazione.'}};
/* Scenari: end = mese entro cui riuscire, contando da gennaio 2027 */
const SCN={
 crisi:{n:'L\'azienda in crisi',diff:'marchio',end:40,d:'Erediti 2,9 milioni di debiti, una gamma vecchia e un magazzino sbagliato. Riporta i conti a posto.'},
 coppa:{n:'La Coppa in cinque anni',diff:'marchio',end:63,d:'Atleti, sci omologati e punti: vinci la Coppa dei costruttori contro i grandi marchi.'},
 milione:{n:'Dal garage al milione',diff:'garage',end:52,d:'Parti con una pressa sola e arriva a un milione di ricavi in un anno, senza cedere quote.'},
 mondo:{n:'Venti paesi',diff:'atelier',end:40,d:'Apri venti paesi e vendi davvero in almeno quindici.'},
 voti:{n:'Tripla eccellenza',diff:'atelier',end:40,d:'Sci, scarponi e bastoncini in vendita, tutti con voto 8,5 o più nelle prove, e 10.000 prodotti venduti.'}
};

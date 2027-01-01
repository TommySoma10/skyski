/* Proposte di nomi per l'azienda e per i modelli, in italiano e in inglese.
   Si scartano da sole le parole già usate dai marchi e dai modelli veri del gioco, e quelle che usi già */
const NTH={ucc:'Uccelli',nev:'Neve e vento',mon:'Montagna',ani:'Animali',vel:'Velocità'};
const NCO={it:'Crinale Galaverna Brinata Serac Cengia Cimanera Spigolo Bufera Strapiombo Valbruna Larice Altavia Boreale Zenit Morena Solstizio Tramontana Pietranera Ventofermo Altacima Biancospino Ghiaione Nevalta Roccaviva Valchiara Lungavetta Cirmolo Controvento Primaneve Albafredda Sottozero Cresta_Alta Passo_del_Vento Officina_Larice Bottega_Crinale Fratelli_Serac Quota_Tremila Casa_Cirmolo Neve_Antica Fabbrica_Brinata',
 en:'Ridgeline Hoarfrost Snowline Whiteout Coldsmith Frostwood Stonepine Alpenglow Larchwood Icefield Northlight Nightfrost Windhold Highcairn Snowhaven Frostline Pinehollow Coldwater Stormglass Longwinter Skyledge Graypeak Winterbourne Icewright Cairn_&_Co. Hollow_Pine Quiet_Peak Larch_&_Stone Frost_Works Tenth_Winter Blue_Hour Cold_Harbor Second_Ridge Slow_Glacier'};
const NMO={
 ucc:{ski:{it:'Sparviero Falco Girifalco Gheppio Fringuello Nibbio Gipeto Rondone Pernice Scricciolo Astore Lodolaio Smeriglio Poiana Biancone Albanella Upupa Gufo Civetta Allocco Averla Cormorano Airone Cicogna Gabbiano Rondine Balestruccio Codirosso Ghiandaia Taccola',en:'Sparrowhawk Gyrfalcon Kestrel Finch Kite Lammergeier Ptarmigan Wren Goshawk Merlin Osprey Harrier Buzzard Heron Albatross Petrel Skua Tern Plover Curlew Lapwing Nightjar Shrike Magpie Jackdaw Starling Snowfinch Dipper Wheatear Bullfinch'},
  boot:{it:'Artiglio Rostro Astore Becco Sperone Zampa Presa Rapace Picchiata Falcata Planata Posatoio Aquilotto',en:'Talon Goshawk Claw Beak Spur Clutch Roost Pounce Perch Stoop Fledgling Aerie'},
  pole:{it:'Piuma Remigante Ala Penna Timoniera Calamo Volo Rondinella Pennacchio Frullo Planata',en:'Feather Pinion Quill Plume Wingbeat Tailfeather Flutter Hover Glide Updraft'},
  helm:{it:'Ciuffo Cresta Nido Guscio Upupa Capinera Cincia Cardellino Lucherino Regolo',en:'Tuft Hoopoe Nest Eggshell Crossbill Goldcrest Waxwing Chickadee Cardinal'},
  gogg:{it:'Occhio_di_Falco Civetta Gufo_Reale Barbagianni Assiolo Sguardo Vedetta Avvistata',en:'Hawkeye Night_Owl Lookout Far_Sight Barn_Owl Skywatch Keen_Eye Overlook'}},
 nev:{it:'Bufera Nevischio Tormenta Galaverna Brina Libeccio Maestrale Scirocco Grecale Turbine Disgelo Valanga Pulviscolo Fiocco Sastrugi Vetrato Aliseo Zefiro Gelicidio Bora Tramontana Notte_Polare Prima_Neve',en:'Whiteout Hoarfrost Graupel Rime Squall Flurry Northwind Sastruga Drift Thaw Snowdrift Hailstone Permafrost Coldfront Updraft Verglas Snowblind First_Snow Polar_Night Cold_Snap'},
 mon:{it:'Crinale Serac Cengia Spigolo Canalone Morena Ghiaione Pinnacolo Forcella Torrione Colatoio Pianoro Bivacco Contrafforte Dirupo Gendarme Diedro Placca Sella_Alta Cima_Nera',en:'Arete Bergschrund Moraine Spire Buttress Gully Escarpment Saddle Outcrop Cairn Headwall Pinnacle Icefall Scree Bivouac Tarn Ledge Overhang Crevasse Highland'},
 ani:{it:'Stambecco Camoscio Ermellino Lince Marmotta Volpe Lupo Lepre_Bianca Cervo Capriolo Martora Vipera Salamandra Muflone Faina Tasso Orso_Bruno Lontra Puma Ghepardo',en:'Ibex Chamois Ermine Lynx Marmot Snowfox Wolverine Snowhare Stag Marten Cougar Caribou Badger Otter Snowleopard Bison Coyote Viper Stoat Mustang'},
 vel:{it:'Saetta Scatto Dardo Lampo Baleno Freccia Fulmine Guizzo Slancio Picchiata Volata Traiettoria Frusta Cometa Meteora Razzo Raffica Vortice',en:'Slingshot Redline Afterburn Slipstream Fastlane Apex Overdrive Comet Bolt Dart Whiplash Fullgas Downforce Tailwind Headlong Quickstep Flashpoint Catapult'}};
/* Un elenco: nomi divisi da spazi, con il trattino basso dove il nome ha più parole */
const nWords=s=>[...new Set(s.split(' ').map(w=>w.replace(/_/g,' ')))];
const nKey=s=>String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase(), nPart=s=>nKey(s).split(/[^a-z0-9]+/);
/* Parole di marchi e modelli veri: si calcolano una volta */
let nTaken=null;
const takenW=()=>nTaken||(nTaken=new Set([...Object.values(BRAND),...CP].flatMap(x=>[nKey(x.n),...nPart(x.n)]).filter(w=>w.length>2)));
const nmFree=(n,used)=>{const k=nKey(n);return !takenW().has(k)&&!nPart(n).some(w=>w.length>4&&takenW().has(w))&&!used.has(k)};
/* q proposte a caso: k='co' per l'azienda, altrimenti il tipo di prodotto */
function nameIdeas(k,lang,th,q,used=[]){
  const src=k==='co'?NCO:th==='ucc'?NMO.ucc[k]||NMO.ucc.ski:NMO[th]||NMO.nev,u=new Set(used.map(nKey)),l=nWords(src[lang]||src.it).filter(n=>nmFree(n,u));
  for(let i=l.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[l[i],l[j]]=[l[j],l[i]]}
  return l.slice(0,q);
}

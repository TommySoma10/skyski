# BuiltSki

Simulatore gestionale, nel browser, di un'azienda che costruisce sci, scarponi, bastoncini, caschi e maschere. Si gioca a turni mensili contro i marchi veri.

Su iPhone: apri il sito in Safari, tocca Condividi e poi «Aggiungi alla schermata Home». Il gioco si apre a tutto schermo con la sua icona.

Apri `index.html`: non serve installare nulla. Le partite si salvano da sole nel browser: se ne possono tenere fino a 20, duplicarle e spostarle con un file.

## Che cosa si può fare

- Progettare sci (punta, centro, coda, lunghezze, raggi, anima, ammortizzatori, lamine, soletta, piastra anche con pistone, attacco), scarponi (flex, volumi LV, MV e HV, ganci o BOA, scarpetta, suola), bastoncini (asta, impugnatura, rotella, punta), caschi (calotta, imbottitura, prese d'aria, protezione dagli urti obliqui, visiera, paraorecchie, taglie) e maschere (forma e altezza della lente, luce che passa, tecnologia, cambio lente, montatura, fascia, misure).
- Progettare i propri componenti, 46 tipi: ammortizzatori, attacchi, piastre, anime, lamine, solette, scafi, scarpette, aste, impugnature, rotelle, calotte, visiere, lenti, montature e altri. Si sviluppano in alcuni mesi, si migliorano con nuove versioni e restano solo tuoi.
- Disegnare la grafica partendo da 28 look pronti o copiando quella di un altro prodotto: 50 motivi, fino a otto colori, scritte, logo e fino a tre bandiere nazionali da trascinare e ridimensionare sul prodotto, segni a mano, con Annulla e Ripeti. Il prodotto resta in vista, in verticale, di fianco ai comandi e segue le misure inserite.
- Fissare i colori del gruppo, da due a otto: ogni prodotto nuovo nasce con quelli, i look pronti si possono vestire con gli stessi colori e li si ritrova in ogni scelta di colore.
- Salvare fino a 30 grafiche con un nome e usarle su altri sci o su altri prodotti.
- Passare dal tema chiaro a quello scuro con un tasto, o lasciarlo seguire il dispositivo.
- Controllare le norme: per gli sci i limiti FIS, per i caschi la classe EN 1077 e l'idoneità a slalom, gigante e velocità (regole semplificate).
- Scegliere il marchio tra 52 simboli, le proprie iniziali o un'immagine caricata, e tra 31 caratteri, e cambiare nome all'azienda, anche a partita iniziata. Il gioco propone nomi per azienda e modelli, in italiano e in inglese.
- Scaricare la foto di ogni prodotto o di tutta la collezione in PNG.
- Far provare i prodotti a negozi, stazioni, scuole, riviste e tecnici, e ricevere voti da 1 a 10.
- Vendere in 52 paesi, con la fabbrica in una qualsiasi delle 52 nazioni e 127 zone tra cui scegliere (salari, qualità e specialità diverse), trasferibile anche a partita iniziata, e fino a otto fabbriche insieme, ognuna con i suoi operai, macchine e prodotti, con IVA, dazi e cambi. Ogni canale pubblicitario può parlare di tutto il marchio o di un solo tipo di prodotto.
- Sponsorizzare comprensori e scuole di sci reali, fare ricerca (o partire con tutte le tecnologie pronte) e acquisire aziende.
- Gestire conto economico, stato patrimoniale, cassa prevista, prestiti, soci e assicurazioni.
- Seguire un mercato che cambia: ogni anno i marchi rinnovano le gamme, in meglio o in peggio, lanciano e ritirano modelli, e cambiano i gusti.
- Confrontare voto e prezzo dei rivali anno per anno e leggere le quote di mercato per paese e categoria.
- Aggiungere misure, flex e volumi anche a un prodotto già in vendita, e vedere le vendite di ogni misura.
- Decidere quanti pezzi fare di ogni misura: una può finire mentre un'altra resta in magazzino.
- Mettere fianco a fianco misure, peso e prezzo del proprio prodotto e di un modello vero.
- Correre la Coppa del Mondo sulle località del calendario FIS 2026/27, con Mondiali e Giochi. Gli atleti crescono, si infortunano, si ritirano e cambiano marchio; vittorie e podi spingono le vendite, soprattutto nel paese della gara.
- Lanciare edizioni limitate numerate, anche firmate da un atleta, e aprire negozi propri in città, in stazione o outlet.
- Giocare liberi o con uno di cinque scenari a scadenza, dall'azienda in crisi alla Coppa dei costruttori.
- Rinnovare ogni anno i propri modelli tenendo nome e storia, con esito incerto.
- Giocare in sandbox: soldi illimitati, ricerche pronte e nessun fallimento, dall'inizio o a partita avviata.
- Scegliere con quanti soldi iniziare e aggiungerne quando vuoi.
- Trattare le acquisizioni: offerte, controfferte, rate, promesse, perizia, esclusiva e gruppi rivali. Quando vendi, più compratori rilanciano.
- Gestire i marchi acquisiti: prezzi, sviluppo, modelli da rinnovare, ritirare o creare.
- Decidere davanti a 21 imprevisti: scioperi, dazi, inverni senza neve, copie dei propri modelli, atleti contesi, macchinari rotti e altri, con la frequenza che si preferisce.
- Affrontare concorrenti che reagiscono: più quota si ha in una categoria, più lanciano modelli contro i tuoi, tagliano i prezzi e corteggiano atleti, progettisti e negozi.
- Imparare con una prima stagione guidata, che si può chiudere quando si vuole.

## File

| File | Contenuto |
|---|---|
| `index.html` | Pagina e stili |
| `manifest.webmanifest`, `img/` | Nome, icona e apertura a tutto schermo sul telefono |
| `js/data.js`, `js/gear.js` | Categorie, componenti, marchi e primi modelli |
| `js/world.js` | Paesi, nazioni di partenza, macchinari, prove, sponsor |
| `js/resorts.js` | 3.404 comprensori e 300 scuole di sci |
| `js/catalog.js` | Modelli inseriti a memoria |
| `js/official.js` | Modelli con misure lette sui siti ufficiali |
| `js/shops.js` | Misure e prezzi di listino letti nei negozi e su altri siti ufficiali |
| `js/helm.js` | Caschi e maschere: categorie, componenti, macchinari, marchi e modelli. Catalogo totale: 1.111 sci, 488 scarponi, 610 bastoncini, 127 caschi e 120 maschere |
| `js/race.js` | Calendario, atleti e gare di Coppa |
| `js/diy.js` | Componenti progettati dal giocatore |
| `js/plants.js` | Fabbriche: apertura, trasloco, macchine, chiusura |
| `js/events.js` | Imprevisti, decisioni e mosse dei concorrenti |
| `js/names.js`, `js/saves.js`, `js/photo.js` | Proposte di nomi, partite salvate, foto dei prodotti |
| `js/engine.js` | Motore economico e mercato |
| `js/art.js`, `js/pats.js`, `js/head.js` | Disegno dei prodotti; in `pats.js` altri 25 motivi, in `head.js` caschi e maschere |
| `js/marks.js` | Simboli e caratteri del marchio |
| `js/flags.js` | 56 bandiere nazionali in vettoriale, forme e posizione sui prodotti |
| `js/ui.js` | Schermate |

## Da sapere sui dati

- 2.124 modelli su 2.456, segnati con ✓, hanno dati trovati online a dicembre 2026. Per sci, scarponi e bastoncini vengono dai siti ufficiali di Blizzard, Blossom, Cober, Dalbello, Dynafit, Dynastar, Fischer, Hagan, K2, Lange, Leki, Line, Nordica, Ogasaka, One Way, Pierre Gignoux, Rossignol, Ski Trab, Stöckli, Swix, Tecnica, Van Deer e Völkl, e dalle schede dei negozi Snowcountry, Glisshop, SkiEssentials, Snow-How, Skicenter, Bergfreunde, Bergzeit, Sport Schuster e Barrabes. Sci e scarponi anche da Skipass, Skitourguru, Powder7, Speck Sports e Bootfitters. I bastoncini anche da Alpiniste, XSPO, Speck Sports, Sportano, Ski Bartlett, Christy Sports e Snowinn; per alcuni il dato trovato è solo il prezzo, il peso o il materiale.
- Per i caschi ✓ vuol dire che è vero il peso (60 su 127), per le maschere la forma della lente (40 su 120), letti nei risultati di ricerca. Spessore dell'imbottitura, prese d'aria, altezza della lente e luce che passa sono valori tipici della categoria, non dati del produttore.
- Le categorie S0-S4 delle lenti e le regole FIS sui caschi sono riassunte a memoria o da fonti secondarie: nel gioco servono a orientarsi, non sostituiscono le norme.
- 1.339 modelli partono da un prezzo di listino reale, a volte con l'attacco compreso. Gli altri prezzi, segnati con "circa", sono stimati.
- Per gli scarponi Fischer, per i Lange e per alcuni altri senza misura dichiarata, la pianta in millimetri è ricavata dal volume (LV, MV, HV) o dalla stessa famiglia di modelli.
- Gli atleti sono inventati e i risultati simulati. Il calendario è quello previsto per il 2026/27, ripetuto ogni stagione.
- I modelli senza ✓ sono inseriti a memoria: nomi e misure possono contenere errori. Sono soprattutto bastoncini, caschi, maschere, qualche scarpone di marchi piccoli e gli sci da gara FIS di cui i marchi non pubblicano le larghezze.
- Voti, vendite, valori dei marchi, presenze nelle stazioni e costi sono simulati.
- Il peso delle aste dei bastoncini è tarato sui pesi veri trovati nelle schede.
- I modelli che escono durante la partita sono inventati dal gioco.
- Le piastre da gara chiamate per nome (Atomic Icon, Head WCR 14, Look R22, Fischer M-Plate) sono quelle indicate da marchi e negozi; gli altri attacchi e piastre dei concorrenti sono quelli tipici della categoria.
- Marchi e località appartengono ai rispettivi proprietari. Il progetto non è affiliato a nessuno di loro.

## Crediti

Dati dei comprensori e delle scuole in `js/resorts.js`: © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright), elaborati da [OpenSkiMap.org](https://openskimap.org), con licenza [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/).

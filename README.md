# BuiltSki

Simulatore gestionale, nel browser, di un'azienda che costruisce sci, scarponi e bastoncini. Si gioca a turni mensili contro i marchi veri.

Apri `index.html`: non serve installare nulla. Le partite si salvano da sole nel browser: se ne possono tenere fino a 20, duplicarle e spostarle con un file.

## Che cosa si può fare

- Progettare sci (punta, centro, coda, lunghezze, raggi, anima, ammortizzatori, lamine, soletta, piastra anche con pistone, attacco), scarponi (flex, volumi LV, MV e HV, ganci o BOA, scarpetta, suola) e bastoncini (asta, impugnatura, rotella, punta).
- Progettare i propri componenti, 27 tipi: ammortizzatori, attacchi, piastre, anime, lamine, solette, scafi, scarpette, aste, impugnature, rotelle e altri. Si sviluppano in alcuni mesi, si migliorano con nuove versioni e restano solo tuoi.
- Disegnare la grafica partendo da 16 look pronti o copiando quella di un altro prodotto: motivi, fino a otto colori, scritte, logo e fino a tre bandiere nazionali da trascinare e ridimensionare sul prodotto, segni a mano, con Annulla e Ripeti. Il prodotto resta in vista, in verticale, di fianco ai comandi e segue le misure inserite.
- Scegliere il marchio tra 52 simboli, le proprie iniziali o un'immagine caricata, e tra 31 caratteri, e cambiare nome all'azienda, anche a partita iniziata. Il gioco propone nomi per azienda e modelli, in italiano e in inglese.
- Scaricare la foto di ogni prodotto o di tutta la collezione in PNG.
- Far provare i prodotti a negozi, stazioni, scuole, riviste e tecnici, e ricevere voti da 1 a 10.
- Vendere in 52 paesi, con la fabbrica in una qualsiasi delle 52 nazioni e 124 zone tra cui scegliere (salari, qualità e specialità diverse), trasferibile anche a partita iniziata, e fino a otto fabbriche insieme, ognuna con i suoi operai, macchine e prodotti, con IVA, dazi e cambi. Ogni canale pubblicitario può parlare di tutto il marchio o solo di sci, scarponi o bastoncini.
- Sponsorizzare comprensori e scuole di sci reali, fare ricerca (o partire con tutte le tecnologie pronte) e acquisire aziende.
- Gestire conto economico, stato patrimoniale, cassa prevista, prestiti, soci e assicurazioni.
- Seguire un mercato che cambia: ogni anno i marchi rinnovano le gamme, in meglio o in peggio, lanciano e ritirano modelli, e cambiano i gusti.
- Confrontare voto e prezzo dei rivali anno per anno e leggere le quote di mercato per paese e categoria.
- Aggiungere misure, flex e volumi anche a un prodotto già in vendita, e vedere le paia vendute per ogni misura.
- Decidere quante paia fare di ogni misura: una può finire mentre un'altra resta in magazzino.
- Mettere fianco a fianco misure, peso e prezzo del proprio prodotto e di un modello vero.
- Correre la Coppa del Mondo sulle località del calendario FIS 2026/27, con Mondiali e Giochi. Gli atleti crescono, si infortunano, si ritirano e cambiano marchio; vittorie e podi spingono le vendite, soprattutto nel paese della gara.
- Lanciare edizioni limitate numerate, anche firmate da un atleta, e aprire negozi propri in città, in stazione o outlet.
- Giocare liberi o con uno di cinque scenari a scadenza, dall'azienda in crisi alla Coppa dei costruttori.
- Rinnovare ogni anno i propri modelli tenendo nome e storia, con esito incerto.
- Giocare in sandbox: soldi illimitati, ricerche pronte e nessun fallimento, dall'inizio o a partita avviata.
- Scegliere con quanti soldi iniziare e aggiungerne quando vuoi.
- Trattare le acquisizioni: offerte, controfferte, rate, promesse, perizia, esclusiva e gruppi rivali. Quando vendi, più compratori rilanciano.
- Gestire i marchi acquisiti: prezzi, sviluppo, modelli da rinnovare, ritirare o creare.
- Decidere davanti a venti imprevisti: scioperi, dazi, inverni senza neve, copie dei propri modelli, atleti contesi, macchinari rotti e altri, con la frequenza che si preferisce.
- Affrontare concorrenti che reagiscono: più quota si ha in una categoria, più lanciano modelli contro i tuoi, tagliano i prezzi e corteggiano atleti, progettisti e negozi.
- Imparare con una prima stagione guidata, che si può chiudere quando si vuole.

## File

| File | Contenuto |
|---|---|
| `index.html` | Pagina e stili |
| `js/data.js`, `js/gear.js` | Categorie, componenti, marchi e primi modelli |
| `js/world.js` | Paesi, nazioni di partenza, macchinari, prove, sponsor |
| `js/resorts.js` | 3.404 comprensori e 300 scuole di sci |
| `js/catalog.js` | Modelli inseriti a memoria |
| `js/official.js` | Modelli con misure lette sui siti ufficiali |
| `js/shops.js` | Misure e prezzi di listino letti nei negozi e su altri siti ufficiali. Catalogo totale: 1.111 sci, 488 scarponi e 610 bastoncini |
| `js/race.js` | Calendario, atleti e gare di Coppa |
| `js/diy.js` | Componenti progettati dal giocatore |
| `js/plants.js` | Fabbriche: apertura, trasloco, macchine, chiusura |
| `js/events.js` | Imprevisti, decisioni e mosse dei concorrenti |
| `js/names.js`, `js/saves.js`, `js/photo.js` | Proposte di nomi, partite salvate, foto dei prodotti |
| `js/engine.js` | Motore economico e mercato |
| `js/art.js` | Disegno dei prodotti |
| `js/marks.js` | Simboli e caratteri del marchio |
| `js/flags.js` | 56 bandiere nazionali in vettoriale, forme e posizione sui prodotti |
| `js/ui.js` | Schermate |

## Da sapere sui dati

- 2.024 modelli su 2.209, segnati con ✓, hanno misure trovate online a dicembre 2026. Vengono dai siti ufficiali di Blizzard, Blossom, Cober, Dalbello, Dynafit, Dynastar, Fischer, Hagan, K2, Lange, Leki, Line, Nordica, Ogasaka, One Way, Pierre Gignoux, Rossignol, Ski Trab, Stöckli, Swix, Tecnica, Van Deer e Völkl, e dalle schede dei negozi Snowcountry, Glisshop, SkiEssentials, Snow-How, Skicenter, Bergfreunde, Bergzeit, Sport Schuster e Barrabes. Sci e scarponi anche da Skipass, Skitourguru, Powder7, Speck Sports e Bootfitters. I bastoncini anche da Alpiniste, XSPO, Speck Sports, Sportano, Ski Bartlett, Christy Sports e Snowinn; per alcuni il dato trovato è solo il prezzo, il peso o il materiale.
- 1.270 modelli partono da un prezzo di listino reale, a volte con l'attacco compreso. Gli altri prezzi, segnati con "circa", sono stimati.
- Per gli scarponi Fischer, per i Lange e per alcuni altri senza misura dichiarata, la pianta in millimetri è ricavata dal volume (LV, MV, HV) o dalla stessa famiglia di modelli.
- Gli atleti sono inventati e i risultati simulati. Il calendario è quello previsto per il 2026/27, ripetuto ogni stagione.
- I modelli senza ✓ sono inseriti a memoria: nomi e misure possono contenere errori. Sono soprattutto bastoncini, qualche scarpone di marchi piccoli e gli sci da gara FIS di cui i marchi non pubblicano le larghezze.
- Voti, vendite, valori dei marchi, presenze nelle stazioni e costi sono simulati.
- Il peso delle aste dei bastoncini è tarato sui pesi veri trovati nelle schede.
- I modelli che escono durante la partita sono inventati dal gioco.
- Le piastre da gara chiamate per nome (Atomic Icon, Head WCR 14, Look R22, Fischer M-Plate) sono quelle indicate da marchi e negozi; gli altri attacchi e piastre dei concorrenti sono quelli tipici della categoria.
- Marchi e località appartengono ai rispettivi proprietari. Il progetto non è affiliato a nessuno di loro.

## Crediti

Dati dei comprensori e delle scuole in `js/resorts.js`: © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright), elaborati da [OpenSkiMap.org](https://openskimap.org), con licenza [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/).

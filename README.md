# BuiltSki

Simulatore gestionale, nel browser, di un'azienda che costruisce sci, scarponi e bastoncini. Si gioca a turni mensili contro i marchi veri.

Apri `index.html`: non serve installare nulla. La partita si salva da sola nel browser.

## Che cosa si può fare

- Progettare sci (punta, centro, coda, lunghezze, raggi, anima, lamine, soletta, piastra, attacco), scarponi (flex, volumi LV, MV e HV, ganci o BOA, scarpetta, suola) e bastoncini (asta, impugnatura, rotella, punta).
- Disegnare la grafica: motivi, fino a otto colori, scritte, logo da trascinare o solo simbolo vettoriale, segni a mano. Il disegno segue le misure inserite.
- Far provare i prodotti a negozi, stazioni, scuole, riviste e tecnici, e ricevere voti da 1 a 10.
- Vendere in 52 paesi, partendo da 22 nazioni, con IVA, dazi e cambi.
- Sponsorizzare comprensori e scuole di sci reali, ingaggiare atleti, fare ricerca e acquisire aziende.
- Gestire conto economico, stato patrimoniale, cassa prevista, prestiti, soci e assicurazioni.
- Seguire un mercato che cambia: ogni anno i marchi rinnovano le gamme, in meglio o in peggio, lanciano e ritirano modelli, e cambiano i gusti.

## File

| File | Contenuto |
|---|---|
| `index.html` | Pagina e stili |
| `js/data.js`, `js/gear.js` | Categorie, componenti, marchi e primi modelli |
| `js/world.js` | Paesi, nazioni di partenza, macchinari, prove, sponsor |
| `js/resorts.js` | 3.404 comprensori e 300 scuole di sci |
| `js/catalog.js` | Resto del catalogo: 1.025 sci, 522 scarponi e 546 bastoncini in totale |
| `js/engine.js` | Motore economico e mercato |
| `js/art.js` | Disegno dei prodotti |
| `js/ui.js` | Schermate |

## Da sapere sui dati

- Solo 75 modelli, segnati con ✓, hanno dati trovati online. Gli altri sono inseriti a memoria: nomi, misure e prezzi sono indicativi e possono contenere errori.
- Voti, vendite, valori dei marchi, presenze nelle stazioni e costi sono simulati.
- I modelli che escono durante la partita sono inventati dal gioco.
- Marchi e località appartengono ai rispettivi proprietari. Il progetto non è affiliato a nessuno di loro.

## Crediti

Dati dei comprensori e delle scuole in `js/resorts.js`: © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright), elaborati da [OpenSkiMap.org](https://openskimap.org), con licenza [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/).

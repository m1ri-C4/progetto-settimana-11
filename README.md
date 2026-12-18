# 🎧 Spotify Clone | React & Redux

Web app musicale ispirata a Spotify, sviluppata durante l'undicesima settimana del percorso Full Stack AI Developer di EPICODE.

Il progetto nasce dal refactoring di una precedente Build Week realizzata in JavaScript Vanilla, con l'obiettivo di riproporre le funzionalità già sviluppate utilizzando React, Redux Toolkit e una struttura basata su componenti riutilizzabili.

## 🛠️ Tecnologie utilizzate

- React
- Redux Toolkit & Redux Thunk
- React Router
- React Bootstrap
- React Icons
- JavaScript ES6+
- CSS3
- Vite
- iTunes Search API

## 🏠 Home

La Home presenta diverse gallerie musicali suddivise per categoria: Pop, Rock e Hits.

Le richieste alle API vengono eseguite in parallelo attraverso `Promise.all()`, mentre ogni galleria utilizza lo stesso componente, al quale vengono passati il titolo e i relativi brani.

La pagina viene inoltre personalizzata in base alle interazioni dell'utente, mostrando i brani preferiti e quelli riprodotti di recente.

## 🔍 Ricerca

La barra di ricerca permette di cercare contemporaneamente brani, album e artisti.

È stato implementato un debounce di 400 ms per evitare di effettuare una richiesta API a ogni carattere digitato.

```javascript
useEffect(() => {
    if (!query.trim()) return;

    const timer = setTimeout(() => {
        navigate(`/search?q=${query.trim()}`);
    }, 400);

    return () => clearTimeout(timer);
}, [query, navigate]);
```

I risultati vengono suddivisi in tre sezioni, con la possibilità di riprodurre direttamente un brano oppure accedere alla pagina di un album o di un artista.

## 💿 Album e artisti

Attraverso React Router è possibile navigare dinamicamente tra le pagine dedicate agli album e agli artisti, recuperando il relativo ID dall'URL.

La pagina dell'album mostra:

- Copertina e titolo dell'album.
- Nome dell'artista.
- Anno di pubblicazione.
- Numero di brani e durata complessiva.
- Lista delle tracce riproducibili.

La pagina dell'artista mostra invece le informazioni principali, la categoria musicale e una selezione dei suoi brani.

Entrambe le pagine condividono il componente `TrackList`, utilizzato per visualizzare e gestire le tracce musicali.

## 🎵 Music Player

Il player rimane disponibile durante la navigazione tra le diverse pagine, senza interrompere la riproduzione del brano corrente.

Lo stato del player viene gestito attraverso Redux Toolkit, mentre la riproduzione effettiva dell'audio avviene tramite l'elemento HTML `audio`, gestito con `useRef`.

Le funzionalità implementate sono:

- **Play / Pause:** avvio e pausa della riproduzione.
- **Next / Previous:** navigazione tra i brani della coda.
- **Shuffle:** riproduzione casuale delle tracce.
- **Repeat:** ripetizione del singolo brano o dell'intera coda.
- **Progress Bar:** visualizzazione e modifica del tempo di riproduzione.
- **Volume:** regolazione dell'audio e gestione del mute.
- **Track Info:** aggiornamento dinamico della copertina, del titolo e dell'artista.

La coda di riproduzione viene aggiornata in base alla galleria o alla lista dalla quale viene selezionato il brano.

## ❤️ Preferiti

Ogni brano può essere aggiunto o rimosso dai preferiti attraverso l'icona del cuore, che cambia colore in base al suo stato.

Grazie a Redux, tutte le sezioni dell'applicazione rimangono sincronizzate: una modifica effettuata dalla Home, dalla Sidebar o dalla pagina di un album viene visualizzata anche negli altri componenti.

I preferiti vengono salvati nel `localStorage`, così da essere disponibili anche dopo il ricaricamento della pagina.

## 🕒 Riprodotti di recente

La cronologia conserva gli ultimi 12 brani riprodotti, mostrandoli in una sezione dedicata della Home.

Quando un brano viene ascoltato nuovamente, viene spostato all'inizio della cronologia senza creare duplicati.

```javascript
addToHistory: (state, action) => {
    state.content = state.content.filter(
        (track) => track.trackId !== action.payload.trackId
    );

    state.content.unshift(action.payload);
    state.content = state.content.slice(0, 12);
}
```

Anche la cronologia viene mantenuta attraverso il `localStorage`.

## ⚙️ Gestione dello stato con Redux

Lo stato globale dell'applicazione è suddiviso in quattro slice, ognuno con una responsabilità specifica.

| Slice | Responsabilità |
| --- | --- |
| `musicSlice` | Richieste API, risultati, caricamenti ed errori |
| `playerSlice` | Riproduzione, coda, volume, shuffle e repeat |
| `favoritesSlice` | Aggiunta e rimozione dei preferiti |
| `historySlice` | Gestione dei brani riprodotti di recente |

Le chiamate asincrone vengono gestite attraverso `createAsyncThunk` e `extraReducers`, utilizzando i tre stati `pending`, `fulfilled` e `rejected`.

## 📱 Layout responsive

L'interfaccia riprende lo stile di Spotify, utilizzando una palette scura, animazioni, transizioni e componenti personalizzati.

Il layout principale è realizzato attraverso CSS Grid, mantenendo il player nella parte inferiore dello schermo.

Sui dispositivi più piccoli, la Sidebar si trasforma in una Navbar orizzontale, mantenendo accessibili la Home e la barra di ricerca.

```css
@media (max-width: 800px) {
  .app {
    grid-template-columns: minmax(0, 1fr);
    grid-template-rows: 70px minmax(0, 1fr) 90px;
    grid-template-areas:
      "sidebar"
      "main"
      "player";
  }
}
```

## ⚠️ Gestione degli errori

Durante il recupero dei dati vengono visualizzati spinner di caricamento, messaggi di errore ed eventuali messaggi in assenza di risultati.

È stata inoltre implementata una pagina 404 personalizzata, dalla quale è possibile tornare alla Home o alla pagina precedente.

## 🌐 API

I dati musicali, le copertine e le anteprime audio vengono recuperati attraverso la [iTunes Search API](https://developer.apple.com/library/archive/documentation/AudioVideo/Conceptual/iTuneSearchAPI/index.html).

La riproduzione musicale è limitata alle anteprime audio messe a disposizione dall'API.

## 🚀 Installazione e avvio

```bash
git clone https://github.com/m1ri-C4/progetto-settimana-11.git
cd progetto-settimana-11
npm install
npm run dev
```

---

Progetto realizzato a scopo didattico durante il percorso Full Stack AI Developer di EPICODE.
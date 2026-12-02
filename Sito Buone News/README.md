# 10 Buone Notizie

Un sito statico in italiano: legge le edizioni dal solo file `data/edizioni.json` e visualizza automaticamente le dieci schede della data più recente.

## Pubblicare una nuova edizione

1. Apri `data/edizioni.json`.
2. Copia l’intero blocco compreso tra `{` e `}` che inizia con `"data"`.
3. Incollalo all’inizio dell’elenco `edizioni`, cambia la data e sostituisci le 10 notizie.
4. Fai un commit: GitHub Pages pubblicherà automaticamente la nuova edizione.

Non serve modificare HTML, CSS o JavaScript. Le vecchie edizioni restano nel file e compaiono nell’archivio.

Ogni notizia richiede solo questi campi:

```json
{
  "categoria": "Ambiente",
  "titolo": "Titolo breve e chiaro",
  "testo": "Un riassunto di due o tre frasi.",
  "fonte": {
    "nome": "Nome della fonte",
    "url": "https://esempio.it/articolo"
  }
}
```

Lo spazio pubblicitario è già predisposto una sola volta nella homepage: sostituisci il contenuto dentro `<aside class="advertising">` con il codice del tuo fornitore quando ne avrai uno.

## Prima pubblicazione su GitHub Pages

Il workflow è già incluso in `.github/workflows/deploy.yml`. Dopo avere caricato il progetto su GitHub:

1. vai in **Settings → Pages** del repository;
2. in **Build and deployment**, scegli **GitHub Actions** come sorgente;
3. assicurati che il ramo principale si chiami `main` (oppure modifica `branches: [main]` nel workflow).

Da quel momento, ogni commit che cambia il JSON pubblicherà automaticamente la nuova homepage.

## Nota per la prova locale

Il sito carica un file JSON, quindi va aperto tramite una piccola anteprima web (GitHub Pages/Netlify oppure un server locale), non facendo doppio clic su `index.html`.

# LoAv Ceramics · Anteprima del portfolio

Sito statico Next.js con 8 schede, 3 serie proposte, 2 progetti, biografia, processo, riconoscimenti e contatti. L’archivio include sia i sorgenti sia la cartella out/ compilata.

## Anteprima sul computer

Con Node.js 22 o 24, aprire un terminale nella cartella estratta ed eseguire `npm run preview`. Aprire http://127.0.0.1:4178/ nel browser. Per una porta diversa usare ad esempio `npm run preview -- 4180`. Ctrl+C ferma il server. L’apertura diretta di index.html da disco non risolve i percorsi a partire dalla radice.

Per modificare il sito eseguire `npm ci`, poi `npm run dev`. Per verificare e generare il sito usare `npm run typecheck` e `npm run build`. Lo script postbuild fix-export.mjs mantiene disponibili anche su Windows i percorsi di navigazione richiesti dal browser. Dopo l’approvazione pubblicare il contenuto della cartella out/ alla radice di un hosting statico.

## Modulo e Netlify

- Nella pagina /contatti/ il modulo React invia via POST a /netlify-forms.html. La definizione statica in public/netlify-forms.html permette a Netlify di rilevare il form contatto. Modificare i campi in entrambi i file. Il campo nascosto bot-field serve da honeypot.
- Per una pubblicazione da repository netlify.toml indica il comando di compilazione e la cartella out. Per una distribuzione manuale il contenuto della cartella out deve essere alla radice.
- Nel pannello Netlify aprire Forms → Form detection → Enable form detection. Eseguire una nuova distribuzione, controllare che compaia contatto e impostare le notifiche email per le nuove richieste. Fare un invio di prova dal dominio effettivo e verificarne la ricezione in Forms e nella casella di destinazione.
- L’anteprima npm run preview accetta il POST locale solo per verificare la struttura della richiesta. Non invia nulla e non salva il contenuto. npm run dev non fornisce il servizio di ricezione.
- Prima della pubblicazione confermare l’informativa sui dati e la configurazione delle notifiche con l’artista.
- Documentazione ufficiale https://docs.netlify.com/manage/forms/setup/

## Filmati e movimento

Film.tsx usa un solo filmato per l’apertura a schermo intero, public/media/gesto.mp4. La copertina gesto.jpg è il primo fotogramma, mostrato durante il caricamento o se la riproduzione è bloccata. Con il movimento ridotto attivo il filmato resta fermo. Il video di studio, separato, ha il proprio comando. I due filmati sono silenziosi e si fermano quando escono dallo schermo. Controllare che il centro del filmato di apertura funzioni anche nel ritaglio verticale.

## Gestione dei contenuti

- Le traduzioni e le schede si trovano in src/data/siteContent.ts. Le due lingue condividono gli slug. La scelta avviene nel browser e viene ricordata sul dispositivo. Si può aprire /?lang=en direttamente. La versione HTML iniziale è italiana. Non ci sono pagine SEO autonome in inglese.
- Per aggiungere una scheda duplicare una voce di works. Scegliere uno slug univoco senza spazi, assegnare la serie e compilare entrambe le versioni di titolo, descrizione e materiali. Anni o dimensioni assenti restano null. La pagina viene generata alla compilazione. La home usa featuredSlugs.
- Le schede dimostrative hanno status "example". Sostituirle con contenuti confermati prima di passare a "documented". Rivedere anche le altre tre schede con Loredana. Per i progetti aggiornare projects, conservando gli slug per i collegamenti dalla home.
- Per le foto originali delle opere usare file WebP ad alta risoluzione in public/images/opere, uno per slug. Per la lavorazione e i progetti preparare anche i formati -640.webp e -1200.webp. Gallery.tsx usa una larghezza grande di 1800 px per i file responsive. Un singolo JPG non richiede varianti. Rivedere il ritaglio da telefono.
- Sostituire la chiamata study o photo con un oggetto Photograph che contenga src, intendedPath, alt bilingue, credit, sourceUrl e illustrative impostato a false. Esempio per una foto approvata con credito confermato

```ts
image: {
  src: "/images/opere/sprout.webp",
  intendedPath: "/images/opere/sprout.webp",
  alt: t("Descrizione in italiano", "English description"),
  credit: "Nome fotografo", sourceUrl: "", illustrative: false
}
```

## Prima di pubblicare

Le immagini generate sono studi grafici. Le fotografie stock e i due filmati di lavorazione sono illustrativi. Sostituire anche i filmati e le loro immagini di copertina. Richiedere fotografie originali, crediti e conferme di utilizzo. Servono anche la frase d’apertura dell’artista, i dati di catalogo, i nomi delle serie, la conferma della biografia, dei recapiti e delle traduzioni, la documentazione di SaharaClay e del festival del 2022. Verificare che i contenuti inediti siano approvati.

A sostituzione completata aggiornare le note di anteprima in Home, Works e SiteFooter, rimuovere i materiali provvisori inutilizzati, controllare la galleria e solo allora togliere robots noindex da src/app/layout.tsx. La bozza non è protetta da password. Il modulo richiede Netlify Forms abilitato. I font sono locali con le licenze in public/fonts.


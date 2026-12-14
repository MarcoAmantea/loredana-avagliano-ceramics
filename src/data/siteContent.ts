export const locales = ["it", "en"] as const;
export type Locale = (typeof locales)[number];
export type SeriesId = "materia-origine" | "forme-ancestrali" | "segni-contemporanei";

export const artist = {
  name: "Loredana Avagliano",
  studio: "LoAv Ceramics",
  logo: "/images/logo/loav.svg",
  email: "lori.avagliano.la@gmail.com",
  facebookUrl: "https://www.facebook.com/loredana.avagliano1",
  instagramHandle: "@loredana_avagliano_ceramics",
  instagramUrl: "https://www.instagram.com/loredana_avagliano_ceramics/",
  projectUrl: "https://www.saharaclay.com",
};

export interface Photograph {
  src: string;
  alt: string;
  credit: string;
  sourceUrl: string;
  intendedPath: string;
  illustrative: boolean;
}

export interface Work {
  slug: string;
  series: SeriesId;
  status: "documented" | "example";
  title: string;
  year: number | null;
  dimensions: string | null;
  materials: string;
  description: string;
  image: Photograph;
}

export interface Project {
  slug: string;
  title: string;
  subtitle: string;
  year: number | null;
  paragraphs: string[];
  image: Photograph;
  link: { label: string; href: string } | null;
}

function contentFor(locale: Locale) {
  const t = (it: string, en: string) => locale === "it" ? it : en;
  function photo(path: string, pageId: string, credit: string, alt: string): Photograph {
    return {
      src: `/images/${path}.webp`,
      sourceUrl: pageId ? `https://unsplash.com/photos/${pageId}` : "",
      intendedPath: `/images/${path}.jpg`,
      credit, alt, illustrative: true,
    };
  }
  function study(path: string, alt: string) {
    return photo(path, "", t("Studio visivo generato con IA", "AI-generated visual study"), alt);
  }

  const works: Work[] = [
    {
      slug: "sprout", series: "materia-origine", status: "documented", year: null,
      title: t("Germoglio", "Sprout"),
      dimensions: null,
      materials: t("Gres modellato a mano, cristalline e cera naturale.", "Hand-built stoneware, transparent glazes and natural wax."),
      description: t("Il titolo suggerisce il momento in cui una forma affiora dalla terra. Alla durezza del gres cotto si accosta la morbidezza della cera.", "The title evokes the moment a form breaks through the earth. Fired stoneware meets the softness of natural wax."),
      image: study("opere/sprout", t("Forma chiara avvolta a spirale, aperta in alto.","Pale form spiralling into an open tip.")),
    },
    {
      slug: "terra-di-riva", series: "materia-origine", status: "example", year: null,
      title: t("Terra di riva", "Shore Clay"),
      dimensions: null,
      materials: t("Gres ferruginoso, ingobbio chiaro e cottura ad alta temperatura.", "Iron-rich stoneware with a pale slip, high-fired."),
      description: t("Sul fianco di una forma bassa, una fascia di ingobbio si interrompe come la traccia dell’acqua sulla riva.", "A band of pale slip breaks along the side of a low vessel like a waterline on a bank."),
      image: study("opere/terra-di-riva", t("Coppa in terra rossa con una fascia di ingobbio.","Red clay bowl with a band of slip.")),
    },
    {
      slug: "pelle-di-porcellana", series: "materia-origine", status: "example", year: null,
      title: t("Pelle di porcellana", "Porcelain Skin"),
      dimensions: null,
      materials: t("Porcellana a lastra, bordi assottigliati a mano.", "Slab-built porcelain with hand-thinned rims."),
      description: t("La parete si assottiglia verso il bordo. In controluce diventa visibile la differenza di spessore lasciata dalle dita.", "The wall tapers towards the rim. Held against the light, it reveals small variations in thickness left by the fingers."),
      image: study("opere/pelle-di-porcellana", t("Bordo ondulato di una coppa sottile in controluce.","Wavy edge of a thin bowl in the light.")),
    },
    {
      slug: "nutcracking-heritage", series: "forme-ancestrali", status: "documented", year: 2024,
      title: "Nutcracking Heritage",
      dimensions: null,
      materials: t("Installazione in terra semirefrattaria policroma, ingobbio, lega di bronzo e ottone.", "Installation in polychrome semi-refractory clay, slip, bronze alloy and brass."),
      description: t("Al centro del lavoro c’è il gesto ancestrale della raccolta. La struttura sferica dà corpo a un movimento che si ripete di mano in mano, di generazione in generazione.", "The work centres on the ancestral gesture of gathering. Its spherical structure gives form to a movement passed from hand to hand, from one generation to the next."),
      image: study("opere/nutcracking-heritage", t("Volume sferico color ruggine con giunti metallici.","Rust-coloured sphere with metal joints.")),
    },
    {
      slug: "urna-del-vento", series: "forme-ancestrali", status: "example", year: null,
      title: t("Urna del vento", "Wind Urn"),
      dimensions: null,
      materials: t("Terraglia a colombino, terra sigillata e brunitura.", "Coil-built earthenware with burnished terra sigillata."),
      description: t("Una bocca stretta custodisce un grande volume d’aria. La superficie brunita segue la lenta rotazione del palmo.", "A narrow mouth encloses a broad volume of air. The burnished surface follows the slow turn of a palm."),
      image: study("opere/urna-del-vento", t("Urna scura dalla superficie brunita.","Dark urn with a burnished surface.")),
    },
    {
      slug: "digital-totem", series: "segni-contemporanei", status: "documented", year: 2024,
      title: "Digital Totem",
      dimensions: null,
      materials: t("Terra bianca lavorata a lastra, ingobbio e smalto.", "Slab-built white clay, slip and glaze."),
      description: t("Che forma assume un’identità costruita insieme, quando il nostro luogo d’incontro è una rete digitale? La figura del totem porta questa domanda nello spazio fisico della ceramica.", "What shape does a shared identity take when the place where we meet is a digital network? The figure of the totem brings that question into the physical space of ceramics."),
      image: study("opere/digital-totem", t("Quattro volumi chiari sovrapposti, percorsi da linee scure.","Four stacked pale blocks with dark linear markings.")),
    },
    {
      slug: "intervallo", series: "segni-contemporanei", status: "example", year: null,
      title: t("Intervallo", "Interval"),
      dimensions: null,
      materials: t("Moduli in gres, incisioni su argilla a durezza cuoio.", "Stoneware modules incised at the leather-hard stage."),
      description: t("Una pausa separa un modulo dal successivo. Lo sguardo legge lo spazio vuoto con lo stesso ritmo con cui legge i tagli nella terra.", "A pause separates each unit from the next. The eye reads the empty space in the same rhythm as the cuts in the clay."),
      image: study("opere/intervallo", t("Tre moduli ad arco con incisioni regolari.","Three incised arch-shaped modules.")),
    },
    {
      slug: "atlante-minimo", series: "segni-contemporanei", status: "example", year: null,
      title: t("Atlante minimo", "Small Atlas"),
      dimensions: null,
      materials: t("Lastre di terraglia, ossidi e ingobbi sovrapposti.", "Earthenware slabs with layered slips and oxides."),
      description: t("Piccole lastre accostate compongono una mappa. Una linea incisa cambia direzione ogni volta che incontra la giuntura tra due elementi.", "Small slabs laid side by side form a map. An incised line changes direction wherever two edges meet."),
      image: study("opere/atlante-minimo", t("Nove lastre di terra colorata attraversate da una linea.","Nine coloured clay slabs crossed by a single line.")),
    },
  ];

  const projects: Project[] = [
    {
      slug: "saharaclay", title: "SaharaClay", year: null,
      subtitle: t("Con le ceramiste sahrawi di Tindouf", "With the Sahrawi ceramicists of Tindouf"),
      paragraphs: [
        t("Nei campi profughi di Tindouf, nel Sahara algerino, ho incontrato le donne che da anni portano avanti un laboratorio di ceramica. Lì, accanto ai pezzi che prendono forma ogni giorno, c’è il tempo che una ceramista dedica a insegnare il mestiere a un’altra.", "In the refugee camps of Tindouf, in the Algerian Sahara, I met the women who have run a ceramics workshop for years. Alongside the pieces taking shape each day, I saw how much time one potter gives to teaching another."),
        t("Ho fondato SaharaClay per sostenere il loro lavoro. Insieme cerchiamo strumenti per il laboratorio, occasioni di formazione e legami con altre comunità di ceramiste.", "I founded SaharaClay to support their work. Together we seek equipment for the workshop, training opportunities and connections with other communities of ceramic artists."),
      ],
      image: photo("progetti/saharaclay-laboratorio", "AMOPcjojCyY", "Jonathan Cosens Photography", t("Recipienti d’argilla in asciugatura su un banco di lavoro.", "Clay pots drying on a work surface.")),
      link: { label: t("Visita il sito di SaharaClay", "Visit the SaharaClay website"), href: artist.projectUrl },
    },
    {
      slug: "ceramica-esperienza-corporea", year: 2022,
      title: t("La ceramica come esperienza corporea", "Ceramics as a Bodily Experience"),
      subtitle: t("Ricerca inedita · Festival 2022", "Previously unpublished research, 2022 festival"),
      paragraphs: [
        t("Nel 2022, in occasione di un festival, ho dedicato una ricerca al rapporto fisico tra corpo e argilla. Mi interessava il momento che precede la forma: il peso che il polso sostiene, la pressione del pollice, la resistenza che la terra oppone.", "In 2022, during a festival, I explored the physical relationship between the body and clay. I was interested in the moment before form takes shape: the weight borne by the wrist, the pressure of a thumb, the resistance of the clay."),
        t("Il gesto ha una misura che si scopre toccando. Torno su questa esperienza, rimasta finora inedita, per raccontare la ceramica dal punto di vista del corpo che la lavora.", "Touch gives each gesture its measure. I return to this previously unpublished work to tell the story of ceramics through the body that shapes it."),
      ],
      image: photo("progetti/esperienza-corporea", "Tq4YjCa2BSc", "Alex Jones", t("Mani che stringono un blocco di argilla.", "Hands holding a lump of clay.")),
      link: null,
    },
  ];

  return {
    artist, works, projects,
    featuredSlugs: ["sprout", "nutcracking-heritage", "digital-totem"],
    shortLocation: t("Cava de’ Tirreni, Italia", "Cava de’ Tirreni, Italy"),
    languages: [{ code: "it", label: "IT", name: "Italiano" }, { code: "en", label: "EN", name: "English" }] as const,
    navigation: [
      { href: "/", label: "Home" },
      { href: "/opere/", label: t("Opere", "Works") },
      { href: "/progetti/", label: t("Progetti", "Projects") },
      { href: "/about/", label: t("Chi sono", "About") },
      { href: "/contatti/", label: t("Contatti", "Contact") },
    ],
    editorial: {
      previous: t("Immagine precedente", "Previous image"), next: t("Immagine successiva", "Next image"),
      prevWork: t("Opera precedente", "Previous work"), nextWork: t("Opera successiva", "Next work"),
      reduce: t("Riduci", "Zoom out"), enlarge: t("Ingrandisci", "Zoom in"),
      dismiss: t("Chiudi", "Close"), more: t("Informazioni sull’opera", "Enquire about this work"),
      top: t("Torna su", "Back to top"), credits: t("Immagini e crediti", "Images and credits"),
      draft: t("Anteprima con immagini illustrative. Le immagini delle opere sono generate con IA.", "Preview with illustrative imagery. The artwork images are AI-generated."),
      photoNote: t("Le immagini di studio e dei progetti sono indicative. I testi in prima persona e i nomi delle serie attendono la revisione dell’artista.", "Studio and project photographs are illustrative. First-person texts and series names await the artist’s review."),
      lab: t("Guarda il laboratorio a Tindouf", "See the workshop in Tindouf"),
      selected: t("Opere scelte", "Selected works"), studio: t("In studio", "In the studio"),
      about: t("Chi sono", "About me"), awards: t("Premi e riconoscimenti", "Awards & recognition"),
      back: t("Tutte le opere", "All works"), dimensions: t("Dimensioni", "Dimensions"),
      unavailable: t("Da documentare", "Not yet documented"), series: t("Serie", "Series"),
      filter: t("Filtra per serie", "Filter by series"), menu: t("Apri menu", "Open menu"),
      close: t("Chiudi menu", "Close menu"), nav: t("Navigazione principale", "Main navigation"),
      footer: t("Navigazione a piè di pagina", "Footer navigation"), viewPhoto: t("Apri fotografia", "Open photograph"),
      viewStudio: t("Scopri lo studio", "Explore the studio"), statement: t("Dichiarazione d’artista", "Artist statement"),
      missingImage: t("Fotografia non disponibile", "Photograph unavailable"),
      name: t("Nome", "Name"), email: "Email", message: t("Messaggio", "Message"),
      write: t("Scrivimi", "Get in touch"),
      play: t("Riproduci", "Play"), pause: t("Pausa", "Pause"),
      processFilm: t("Mani che modellano una ciotola sul tornio.", "Hands shaping a bowl on a wheel."),
      contactIntro: t("Per informazioni sulle opere, visite in studio e collaborazioni, puoi scrivermi qui.", "For enquiries about my work, studio visits or collaborations, please get in touch."),
      reason: t("Oggetto", "Subject"),
      submit: t("Invia messaggio", "Send message"),
      sending: t("Invio in corso…", "Sending…"),
      sent: t("Grazie, ho ricevuto il tuo messaggio.", "Thank you, I’ve received your message."),
      failure: t("Il messaggio non è stato inviato. Riprova o scrivimi via email.", "Your message could not be sent. Please try again or email me directly."),
      preview: t("Prova locale completata. Nessun messaggio inviato o salvato.", "Local test completed. No message was sent or saved."),
      invalid: t("Inserisci un testo nel campo.", "Please enter some text."),
      newMessage: t("Nuovo messaggio", "New message"),
      privacy: t("Userò i tuoi dati solo per rispondere alla tua richiesta. Il modulo è gestito da Netlify.", "I’ll only use your details to respond to your enquiry. This form is processed by Netlify."),
      enquire: t("Vorrei informazioni su", "Enquiry about"),
      story: t("La mia storia", "My story"),
      discover: t("Scopri il progetto", "Explore the project"),
      explore: t("Scorri per scoprire le opere", "Scroll to discover the works"),
      notFound: t("Pagina non trovata", "Page not found"), returnHome: t("Torna alla home", "Return home"),
    },
    location: t("Centro storico di Cava de’ Tirreni, SA, Italia", "Historic centre of Cava de’ Tirreni, Salerno, Italy"),
    role: t("Artista ceramista e designer", "Ceramic artist and designer"),
    meta: {
      title: t("Loredana Avagliano — Ceramica contemporanea", "Loredana Avagliano — Contemporary ceramics"),
      description: t("Opere, installazioni e ricerca di Loredana Avagliano, artista ceramista e designer di LoAv Ceramics a Cava de’ Tirreni.", "Works, installations and research by Loredana Avagliano, ceramic artist and designer at LoAv Ceramics in Cava de’ Tirreni, Italy."),
    },
    nav: {
      home: "Home", works: t("Opere", "Works"), projects: t("Progetti", "Projects"),
      process: t("Processo", "Process"), bio: t("Biografia e CV", "Biography & CV"), contact: t("Contatti", "Contact"),
    },
    ui: {
      language: t("Lingua del sito", "Site language"), skip: t("Vai al contenuto", "Skip to content"),
      gallery: t("Esplora le opere", "Explore the works"), allSeries: t("Tutte le serie", "All series"),
      materials: t("Materiali e tecnica", "Materials and technique"), year: t("Anno", "Year"),
      awards: t("Riconoscimenti", "Awards"), example: t("Opera d’esempio", "Sample work"),
      imageNote: t("Immagine illustrativa", "Illustrative image"),
      instagram: t("Segui lo studio su Instagram", "Follow the studio on Instagram"),
    },
    home: {
      statement: t("Quando lavoro l’argilla,", "When I work with clay,"),
      emphasis: t("le mani ricordano prima di me.", "my hands remember before I do."),
      medium: t("Ceramica contemporanea", "Contemporary ceramics"),
      workshop: photo("hero/digital-totem", "MJufRv_xdgQ", "Cuong Duyen Ceramics", t("Grandi forme bianche in laboratorio.", "Large white forms in a ceramics studio.")),
    },
    bio: {
      paragraphs: [
        t("Sono nata a Cava de’ Tirreni e ho trascorso parte dell’infanzia a Bagnara Calabra, sullo Stretto di Messina. È lì che l’artista americana Stefany Kerwin mi ha messo l’argilla tra le mani per la prima volta. Allora era un gioco: premevo, disfacevo, ricominciavo.", "I was born in Cava de’ Tirreni and spent part of my childhood in Bagnara Calabra, on the Strait of Messina. There, the American artist Stefany Kerwin first put clay into my hands. It was play then: I pressed it, undid it, and began again."),
        t("Dopo gli studi in Scienze politiche sono tornata all’argilla. È diventata la lingua in cui mi viene più naturale pensare alla forma, alla materia, alla memoria e all’identità. Un gesto appreso dalla tradizione artigianale è spesso il punto da cui parte una domanda nuova.", "After studying political science, I returned to clay. It became the language in which I most naturally think about form, matter, memory and identity. A gesture learnt from a craft tradition is often where a new question begins."),
        t("Oggi lavoro a LoAv Ceramics, il mio studio-laboratorio nel centro storico di Cava de’ Tirreni. Qui realizzo pezzi unici e installazioni e condivido la pratica della ceramica. Nel trasmettere un gesto ritrovo qualcosa di quel primo incontro: il piacere di scoprire che cosa può fare una mano.", "Today I work at LoAv Ceramics, my studio in the historic centre of Cava de’ Tirreni. Here I make one-off pieces and installations, and share the practice of ceramics. Passing on a gesture brings me back to that first encounter and the pleasure of discovering what a hand can do."),
      ],
      awards: [
        { year: 2024, title: t("Terzo Premio ex aequo", "Joint Third Prize"), event: t("Officine Ceramiche Award · Matres Festival", "Officine Ceramiche Award · Matres Festival"), work: "Nutcracking Heritage", workSlug: "nutcracking-heritage" },
        { year: 2023, title: t("Secondo Premio", "Second Prize"), event: t("Concorso Internazionale di Ceramica di Bosa «Premio Fratelli Melis»", "Bosa International Ceramics Competition, Premio Fratelli Melis"), work: "Connessioni", workSlug: null },
        { year: 2022, title: t("Terzo Premio di design ceramico", "Third Prize for Ceramic Design"), event: "OCA — Officine Ceramiche Award", work: null, workSlug: null },
      ],
    },
    series: [
      { id: "materia-origine", title: t("Materia e origine", "Matter and Origin"), description: t("Pelli, bordi e affioramenti della terra.", "Skins, edges and the emergence of clay.") },
      { id: "forme-ancestrali", title: t("Forme ancestrali", "Ancestral Forms"), description: t("La memoria del gesto nelle forme che ci precedono.", "Gestures remembered in forms older than ourselves.") },
      { id: "segni-contemporanei", title: t("Segni contemporanei", "Contemporary Marks"), description: t("Moduli, tracce e identità condivise.", "Modules, traces and shared identities.") },
    ] satisfies { id: SeriesId; title: string; description: string }[],
    process: {
      intro: t("Il lavoro comincia dal contatto. Prima di scegliere uno strumento ascolto con le dita quanta acqua trattiene la terra e quanta pressione sopporta.", "Work begins with contact. Before choosing a tool, I use my fingers to feel how much water the clay holds and how much pressure it can take."),
      images: [
        photo("processo/mani", "1t-vc5IYTBc", "Sebastian Monroy", t("Due mani modellano l’argilla sul tornio.", "Two hands shaping clay on a wheel.")),
        {
          src: "/images/processo/lastra.webp",
          alt: t("Le mani stendono una lastra di argilla con un matterello.", "Hands rolling a slab of clay with a wooden rolling pin."),
          sourceUrl: "https://www.pexels.com/photo/person-kneading-a-clay-using-rolling-pin-5566997/",
          intendedPath: "/images/processo/lastra.jpg", credit: "Anastasia Shuraeva", illustrative: true,
        },
        photo("processo/strumenti", "FGgRDwqdowM", "Amrit Das", t("Modellazione a mano tra gli strumenti del laboratorio.", "Hand-building clay among workshop tools.")),
        photo("processo/tornio", "_fxvuMucGDs", "Tuan Nguyen", t("La pressione delle mani sulla terra in rotazione.", "Hands pressing into the turning clay.")),
      ],
    },
  };
}

export const siteContent = { it: contentFor("it"), en: contentFor("en") };
export type SiteContent = (typeof siteContent)[Locale];



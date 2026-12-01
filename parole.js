/* =========================================================================
   ARCHIVIO PAROLE CHIAVE DI CHIMICA (Classe 2ª Media)
   Contiene 20 concetti fondamentali pronti per i giochi didattici
   (Taboo, flashcard, cruciverba, indovina la parola, ecc.).
   ========================================================================= */

const paroleChimica = [
  {
    parola: "Atomo",
    emoji: "⚛️",
    definizione: "La particella più piccola che costituisce la materia e conserva le proprietà di un elemento.",
    vietate: ["Piccolo", "Materia", "Molecola"]
  },
  {
    parola: "Molecola",
    emoji: "🧬",
    definizione: "Un gruppo di due o più atomi legati insieme tra loro.",
    vietate: ["Atomi", "Uniti", "Acqua"]
  },
  {
    parola: "Tavola Periodica",
    emoji: "📊",
    definizione: "Lo schema ordinato in cui sono elencati tutti gli elementi chimici conosciuti.",
    vietate: ["Elementi", "Tabella", "Simboli"]
  },
  {
    parola: "Elemento",
    emoji: "🧱",
    definizione: "Una sostanza pura formata da atomi tutti dello stesso tipo, come l'oro o l'ossigeno.",
    vietate: ["Atomi", "Tavola", "Pura"]
  },
  {
    parola: "Composto",
    emoji: "🔗",
    definizione: "Una sostanza pura formata da atomi di elementi diversi uniti chimicamente.",
    vietate: ["Elementi", "Diversi", "Molecola"]
  },
  {
    parola: "Miscuglio",
    emoji: "🥗",
    definizione: "L'unione fisica di due o più sostanze diverse che non reagiscono chimicamente tra loro.",
    vietate: ["Insieme", "Sostanze", "Mescolare"]
  },
  {
    parola: "Soluzione",
    emoji: "🥤",
    definizione: "Un miscuglio omogeneo in cui una sostanza si scioglie completamente in un'altra.",
    vietate: ["Omogeneo", "Sciogliere", "Acqua"]
  },
  {
    parola: "Soluto",
    emoji: "🧂",
    definizione: "La sostanza che viene sciolta in un liquido per formare una soluzione (es. sale o zucchero).",
    vietate: ["Sale", "Sciogliere", "Solvente"]
  },
  {
    parola: "Solvente",
    emoji: "💧",
    definizione: "La sostanza presente in quantità maggiore che scioglie il soluto (l'acqua è quello più comune).",
    vietate: ["Acqua", "Liquido", "Soluto"]
  },
  {
    parola: "Reazione Chimica",
    emoji: "💥",
    definizione: "Una trasformazione in cui le sostanze di partenza cambiano e ne formano di nuove.",
    vietate: ["Trasformazione", "Nuove", "Reagenti"]
  },
  {
    parola: "Reagenti",
    emoji: "📥",
    definizione: "Le sostanze iniziali che partecipano e si trasformano durante una reazione chimica.",
    vietate: ["Partenza", "Prodotti", "Reazione"]
  },
  {
    parola: "Prodotti",
    emoji: "📤",
    definizione: "Le nuove sostanze che si ottengono alla fine di una reazione chimica.",
    vietate: ["Fine", "Reagenti", "Nuove"]
  },
  {
    parola: "Legge di Lavoisier",
    emoji: "⚖️",
    definizione: "Afferma che in una reazione chimica nulla si crea e nulla si distrugge, ma tutto si trasforma.",
    vietate: ["Massa", "Crea", "Distrugge"]
  },
  {
    parola: "Acido",
    emoji: "🍋",
    definizione: "Una sostanza con pH inferiore a 7, spesso dal sapore aspro come il limone o l'aceto.",
    vietate: ["Limone", "pH", "Basico"]
  },
  {
    parola: "Base",
    emoji: "🧼",
    definizione: "Una sostanza con pH superiore a 7, come il sapone o il bicarbonato di sodio.",
    vietate: ["Sapone", "Acido", "pH"]
  },
  {
    parola: "pH",
    emoji: "🌈",
    definizione: "La scala numerica da 0 a 14 che misura quanto una sostanza è acida, neutra o basica.",
    vietate: ["Acido", "Basico", "Scala"]
  },
  {
    parola: "Combustione",
    emoji: "🔥",
    definizione: "Una reazione chimica veloce tra un combustibile e l'ossigeno che produce luce e calore.",
    vietate: ["Fuoco", "Bruciare", "Ossigeno"]
  },
  {
    parola: "Ossigeno",
    emoji: "🌬️",
    definizione: "Il gas presente nell'aria indispensabile per la respirazione e per accendere il fuoco.",
    vietate: ["Aria", "Respirare", "Gas"]
  },
  {
    parola: "Anidride Carbonica",
    emoji: "🫧",
    definizione: "Il gas (CO₂) prodotto dalla respirazione, dalla combustione e dalle bollicine delle bibite.",
    vietate: ["Gas", "Carbonio", "Bollicine"]
  },
  {
    parola: "Passaggio di Stato",
    emoji: "🧊",
    definizione: "Una trasformazione fisica in cui la materia cambia tra solido, liquido e aeriforme.",
    vietate: ["Ghiaccio", "Liquido", "Solido"]
  }
];

const azioniMimo = [
  "Mima un atomo che si lega a un altro atomo",
  "Mima una molecola d'acqua che si forma",
  "Mima il rimescolamento di un miscuglio",
  "Mima il sale che si scioglie nell'acqua",
  "Mima una goccia d'acqua che evapora",
  "Mima il vapore che si condensa sul vetro",
  "Mima un cubetto di ghiaccio che si scioglie",
  "Mima una reazione chimica con bollicine",
  "Mima una sostanza che cambia colore con un indicatore",
  "Mima il lavoro di uno scienziato al microscopio",
  "Mima il travaso di un liquido in una provetta",
  "Mima una bilancia che misura la massa",
  "Mima una combustione che produce calore",
  "Mima il filtraggio di un miscuglio",
  "Mima il movimento delle particelle quando si scalda una sostanza"
];
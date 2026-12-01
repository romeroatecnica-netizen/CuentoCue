import type { TranslationBundle } from '../types';

export const en: TranslationBundle = {
  seo: {
    title: 'CuentoCue — Personalized Kids Storyteller, Custom Cast & Voice Narrator',
    description:
      "Create personalized bedtime stories with your child's name, friend, plushie, and pet. Listen with a pleasant voice narrator, sleep timer, interactive twists, and printable storybook.",
    keywords:
      'personalized bedtime stories kids name pet plushie voice, custom story generator for children audio print, interactive kids storyteller, bedtime audio timer',
  },
  nav: {
    builder: 'Builder',
    storybook: 'Storybook',
    guide: 'Guide',
    faq: 'FAQ',
    languageLabel: 'Language',
  },
  hero: {
    h1: 'Personalized Kids Stories with Custom Cast & Pleasant Voice Narrator',
    subtitle:
      "Craft soothing bedtime tales or playful adventures starring your child, their best friend, favorite plushie, and family pet—complete with gentle voice narration, a sleep timer, interactive twists, and printable coloring pages.",
    transparencyNotice:
      '100% client-side personalized kids storyteller, custom character story builder, pleasant voice narrator, sleep timer, and printable storybook. All stories, voice settings, saved favorites, and shared links run locally in your browser without a backend or AI API calls.',
    presetsLabel: 'Quick presets:',
    presetBedtimeBunny: 'Bedtime Bunny',
    presetSpaceExplorer: 'Space Explorer',
    presetSillyPicnic: 'Silly Picnic',
  },
  builder: {
    sectionTitle: 'Story Cast & World Builder',
    themeLabel: 'Choose a Story Theme',
    toneLabel: 'Mood & Moment',
    variantLabel: 'Plot Variant',
    variantOption: 'Plot',
    regenerateBtn: 'New Plot Variant',
    castHeading: 'Custom Characters & Magic Details',
    childName: "Child's Name",
    friendName: "Friend's Name",
    plushieName: 'Plushie Name',
    plushieType: 'Plushie Type',
    petName: 'Pet Name',
    petType: 'Pet Type',
    favoritePlace: 'Favorite Place',
    magicObject: 'Magic Object / Quest',
    sillyPhrase: 'Magic Word / Silly Phrase',
    saveFavoriteBtn: 'Save Favorite',
    savedCountLabel: 'Saved stories',
    printBtn: 'Print Book',
    copyLinkBtn: 'Copy Share Link',
    copiedLinkBtn: 'Link Copied',
    whatsappBtn: 'Share on WhatsApp',
    exportJsonBtn: 'Export JSON',
    importJsonBtn: 'Import JSON',
    importSuccess: 'Stories and settings imported safely.',
    importError: 'Invalid JSON file. Please export a valid CuentoCue backup.',
    noteLabel: 'Family Reading Note (local)',
    notePlaceholder: 'e.g., Read slowly at 8:30 PM with the blue nightlight...',
    resetBtn: 'Reset Defaults',
    validationFallbackNote: 'Empty fields automatically use gentle story defaults.',
  },
  themes: {
    space: { title: 'Space & Starlight', summary: 'Nebula trails, moonbeams & comet hops' },
    forest: { title: 'Enchanted Forest', summary: 'Whispering pines & friendly woodland creatures' },
    bedtime: { title: 'Cozy Bedtime', summary: 'Cloud pillows, star lanterns & dreamy yawns' },
    detective: { title: 'Detective Mystery', summary: 'Magnifying clues & kind neighborhood riddles' },
    kitchen: { title: 'Magic Kitchen Party', summary: 'Cinnamon giggles, mixing bowls & silly treats' },
    ocean: { title: 'Deep Ocean & Whales', summary: 'Coral gardens & gentle singing whale songs' },
    toybox: { title: 'Time-Travel Toy Box', summary: 'Wooden trains, brave quests & clockwork castles' },
    garden: { title: 'Sunny Garden Treehouse', summary: 'Little sprouts, ladybugs & secret ladders' },
  },
  tones: {
    bedtime: { title: 'Calm Bedtime', summary: 'Slow rhythm & soothing sleep ending' },
    silly: { title: 'Playful & Silly', summary: 'Giggles, funny sounds & upbeat energy' },
    brave: { title: 'Brave Adventure', summary: 'Courageous choices & proud celebration' },
  },
  narrator: {
    heading: 'Pleasant Voice Narrator & Sleep Timer',
    voiceLabel: 'Voice',
    defaultVoiceOption: 'Browser Default Voice',
    noVoiceNotice:
      'Your browser did not expose speech synthesis voices. You can still read aloud, use the gentle ambient music box below, and print the storybook.',
    rateLabel: 'Pace',
    pitchLabel: 'Soft Pitch',
    playBtn: 'Listen',
    pauseBtn: 'Pause',
    resumeBtn: 'Resume',
    stopBtn: 'Stop',
    prevChapterBtn: 'Prev',
    nextChapterBtn: 'Next',
    ambientLabel: 'Gentle Lullaby Audio',
    ambientOn: 'Ambient On',
    ambientOff: 'Ambient Off',
    ambientVolumeLabel: 'Chime Volume',
    sleepTimerLabel: 'Sleep Timer',
    sleepOff: 'Off',
    minutesShort: 'min',
    sleepRemaining: 'Time left',
    sleepFinishedNotice: 'Sleep timer finished. Audio faded out gently.',
    narratingStatus: 'Narrating now',
    readyStatus: 'Ready to read',
    pausedStatus: 'Paused',
  },
  reader: {
    chapterPrefix: 'Chapter',
    readingTimeLabel: 'Read / listen',
    wordsLabel: 'words',
    twistHeading: 'Choose-Your-Next-Twist',
    twistChooseHint: 'Tap a path together to shape Chapter 4:',
    twistSelectedLabel: 'Chosen path',
    quizHeading: 'End-of-Story Question',
    quizCorrectFeedback: 'Hooray! You remembered the magic detail from the story.',
    quizTryAgainFeedback: 'Close! Give another answer a playful try.',
    printColoringTitle: 'Draw Your Story Cast',
    printColoringSubtitle: 'Color or sketch your favorite scene from this adventure below:',
    printCastSummary: 'Starring',
    printFooterCredit: 'Printed from CuentoCue (https://cuentocue.bastelar.com) — 100% browser-based kids storyteller.',
  },
  library: {
    heading: 'Saved Family Favorites',
    emptyState: 'No saved stories yet. Customize a cast above and press Save Favorite to keep it on this device.',
    loadBtn: 'Open',
    deleteBtn: 'Remove',
    savedBadge: 'Local',
  },
  diagram: {
    heading: 'How CuentoCue Works Locally',
    caption: 'Architecture flow: personalized cast and theme flow into the browser voice narrator and portable print/share formats.',
    stage1Title: '1. Custom Cast & Theme',
    stage1Line1: 'Child · Friend · Plushie · Pet',
    stage1Line2: '8 Themes · 3 Moods · 3 Plots',
    stage2Title: '2. Pleasant Voice & Extras',
    stage2Line1: 'Speech Synthesis · Ambient Chime',
    stage2Line2: 'Sleep Timer · Interactive Twist',
    stage3Title: '3. Keep & Share Anywhere',
    stage3Line1: 'Saved Favorites · JSON Backup',
    stage3Line2: 'Printable Book · WhatsApp #c=',
  },
  editorial: {
    heading: 'How to Craft Meaningful Personalized Bedtime & Daytime Stories',
    intro:
      'Children connect deeply with stories when familiar names, treasured stuffed animals, and real family pets appear right alongside wondrous worlds. CuentoCue turns everyday routines into calm bedtime rituals or joyful daytime reading sessions with zero accounts, tracking servers, or external AI delays.',
    sections: [
      {
        heading: 'Personalizing with Names, Plushies, Pets, and Favorite Places',
        body: 'Including a child’s own name alongside a friend, a beloved plushie, and a family pet builds immediate emotional safety and curiosity. Younger listeners love hearing how their stuffed bear or family dog helps unlock a riddle or discover a gentle lantern in their favorite real-world park or bedroom corner. You can switch themes between Space & Starlight, Enchanted Forest, Cozy Bedtime, Detective Mystery, Magic Kitchen, Deep Ocean, Time-Travel Toy Box, and Sunny Garden in a single click.',
      },
      {
        heading: 'Choosing Pleasant Voice Pacing for Bedtime vs. Playful Adventure',
        body: 'Voice cadence shapes how a story feels. For Calm Bedtime mode, setting narration speed between 0.80x and 0.90x with a warm soft pitch encourages slower breathing and relaxation, especially when paired with the Web Audio gentle music-box chimes and a 10- or 15-minute sleep timer. For daytime Playful & Silly or Brave Adventure stories, increasing the pace toward 1.00x–1.10x brings dialogue, funny magic phrases, and sound moments to life.',
      },
      {
        heading: 'Interactive Mid-Story Twists, Questions, and Printable Coloring Sheets',
        body: 'Active participation strengthens listening comprehension and memory. Halfway through every tale, CuentoCue pauses at an interactive twist checkpoint so kids can choose which path the cast takes next. At the end, a light comprehension question celebrates what they noticed. Press Print Book at any time to generate a clean, ink-friendly reading booklet complete with a blank sketch box where children can draw and color their story cast.',
      },
      {
        heading: 'Sharing Exact Stories with Grandparents via Link or WhatsApp',
        body: 'Every character name, theme, mood, plot variant, and chosen twist encodes directly into a compact URL hash (#c=...). Sending that link over WhatsApp lets grandparents, aunts, or traveling parents open the exact same personalized story instantly on any phone or tablet, and local JSON export keeps your family’s favorite collection backed up on your own device.',
      },
    ],
    howToHeading: 'Quick Steps to Create & Narrate a Custom Story',
    howToSteps: [
      'Pick one of 8 story themes and choose Calm Bedtime, Playful & Silly, or Brave Adventure.',
      'Enter the child’s name, friend, plushie, pet, favorite place, magic object, and silly phrase—or load a 1-click preset.',
      'Tap Listen to start pleasant voice narration, adjust pace/pitch, and set an optional sleep timer.',
      'Let your child choose the Chapter 3 interactive twist, answer the closing question, and print or share on WhatsApp.',
    ],
    faqHeading: 'Frequently Asked Questions',
    faqs: [
      {
        question: 'Does CuentoCue send my child’s name or stories to any server or AI API?',
        answer:
          'No. CuentoCue runs 100% locally inside your web browser using deterministic multi-chapter story templates, Web Speech API synthesis, Web Audio API chimes, and localStorage. No personal names or story inputs are uploaded to any backend.',
      },
      {
        question: 'What happens if my browser or device does not show speech voices?',
        answer:
          'Some privacy browsers or embedded webviews restrict operating system speech voices. If no voices are listed, CuentoCue displays a clear notice while keeping the readable chapters, interactive twist, ambient lullaby chimes, sleep timer, and printable storybook fully usable.',
      },
      {
        question: 'How does the sleep timer work at bedtime?',
        answer:
          'Select 5, 10, 15, or 20 minutes in the narrator bar. A tabular countdown tracks the remaining time and gently stops both voice narration and ambient lullaby audio when the timer reaches 00:00.',
      },
      {
        question: 'How can I print a story or share it with family?',
        answer:
          'Click Print Book to open your browser’s clean print layout—navigation, controls, and ad containers are automatically hidden, leaving a formatted storybook and drawing frame. To share digitally, use Copy Share Link or Share on WhatsApp to send the #c= link.',
      },
    ],
  },
  affiliate: {
    heading: 'Helpful Bedtime & Storytelling Essentials',
    disclosure: 'Affiliate notice: Links below include an Amazon affiliate tag (bastelar-21). We may earn a small commission at no extra cost to you.',
    items: [
      {
        title: 'Illustrated Bedtime Storybooks',
        description: 'Classic picture books and calm read-aloud anthologies to pair with screen-free evenings.',
        searchQuery: 'illustrated bedtime storybooks for kids',
        ctaLabel: 'Browse Books',
      },
      {
        title: 'Soft Plushies & Nightlights',
        description: 'Cuddly stuffed companions and warm low-glow nursery nightlights for gentle sleep routines.',
        searchQuery: 'kids plush toy warm night light bedtime',
        ctaLabel: 'Explore Comfort',
      },
      {
        title: 'Volume-Limited Kids Headphones',
        description: '85 dB safe-volume headphones and cozy bedside speakers for calm audio stories.',
        searchQuery: 'kids volume limited headphones 85db',
        ctaLabel: 'View Audio',
      },
      {
        title: 'Sketch Pads & Washable Markers',
        description: 'Thick drawing notebooks, beeswax crayons, and washable markers for printed story pages.',
        searchQuery: 'kids drawing sketchbook washable markers crayons',
        ctaLabel: 'Shop Art Supplies',
      },
    ],
  },
  footer: {
    tagline: 'CuentoCue — Warm, private, client-side storytelling for families.',
    copyright: '© 2026 CuentoCue · cuentocue.bastelar.com',
    legalLinks: {
      about: 'About',
      privacy: 'Privacy Policy',
      cookies: 'Cookie Policy',
      legal: 'Legal Notice',
      contact: 'Contact',
    },
    cookieSettingsBtn: 'Consent Settings',
  },
  legalPages: {
    about: {
      title: 'About CuentoCue',
      updatedLabel: 'Last updated: December 2026',
      paragraphs: [
        'CuentoCue (https://cuentocue.bastelar.com) is an independent, 100% client-side family storytelling studio created so parents, caregivers, and educators can craft personalized bedtime and adventure stories in seconds.',
        'Every story runs deterministically inside your browser without user accounts, cloud databases, or AI API tracking. Favorites, reading notes, and voice preferences stay on your own device via localStorage and can be exported as JSON anytime.',
      ],
    },
    privacy: {
      title: 'Privacy Policy',
      updatedLabel: 'Last updated: December 2026',
      paragraphs: [
        'CuentoCue does not collect, store, or transmit the child names, pet names, plushie names, or custom story details you enter into the story builder. All personalization, voice synthesis, and JSON backups happen locally in your browser.',
        'Third-Party Advertising (Google AdSense / DoubleClick): We use Google AdSense (publisher ID ca-pub-4319665628083464) to display contextual or consented advertisements. Google and its partners may use cookies (including the DoubleClick DART cookie) or device identifiers to serve ads based on prior visits when consent is granted.',
        'You may opt out of personalized advertising by visiting Google Ads Settings (https://adssettings.google.com) or by choosing "Essential Only" in our GDPR consent banner at any time.',
      ],
    },
    cookies: {
      title: 'Cookie & Local Storage Policy',
      updatedLabel: 'Last updated: December 2026',
      paragraphs: [
        'CuentoCue uses browser localStorage strictly to remember your selected language, saved favorite stories, voice rate/pitch settings, and your cookie consent choice.',
        'When you accept advertising cookies, Google AdSense (ca-pub-4319665628083464) may set cookies to measure ad delivery, prevent fraud, and personalize or limit ad frequency in accordance with applicable privacy regulations (GDPR/ePrivacy).',
      ],
    },
    legal: {
      title: 'Legal Notice',
      updatedLabel: 'Last updated: December 2026',
      paragraphs: [
        'Website: CuentoCue — https://cuentocue.bastelar.com (part of the Bastelar web utilities network).',
        'All stories generated in CuentoCue are intended for family reading, creative play, and educational enrichment. Amazon affiliate links include tag=bastelar-21 and direct to external merchant pages governed by their own terms.',
      ],
    },
    contact: {
      title: 'Contact',
      updatedLabel: 'Last updated: December 2026',
      paragraphs: [
        'For feedback, language suggestions, bug reports, or privacy and legal inquiries regarding CuentoCue, please contact the Bastelar editorial team via email at: contact@bastelar.com.',
        'Please do not send sensitive personal information about minors in email correspondence.',
      ],
    },
  },
  gdpr: {
    message:
      'We use local storage for your saved stories and Google AdSense cookies to support this free storytelling tool.',
    acceptAll: 'Accept All',
    essentialOnly: 'Essential Only',
    learnMore: 'Cookie Policy',
  },
  common: {
    close: 'Close',
  },
};

export const es: TranslationBundle = {
  seo: {
    title: 'CuentoCue — Cuentacuentos Infantil Personalizado con Nombre, Mascota y Voz',
    description:
      'Crea cuentos infantiles personalizados con el nombre de tu hijo/a, amigo, peluche y mascota. Escucha con narrador de voz agradable, temporizador de sueño, giros e impresión.',
    keywords:
      'cuentacuentos personalizados nombre nino mascota peluche dormir, cuentos infantiles interactivos con voz para dormir y jugar, cuentos cortos para leer o escuchar antes de dormir',
  },
  nav: {
    builder: 'Constructor',
    storybook: 'Cuento',
    guide: 'Guía',
    faq: 'Preguntas',
    languageLabel: 'Idioma',
  },
  hero: {
    h1: 'Cuentacuentos Personalizados con Elenco Propio y Voz Agradable',
    subtitle:
      'Crea relatos suaves para dormir o aventuras divertidas protagonizadas por tu peque, su mejor amigo/a, su peluche favorito y su mascota—con narración por voz, temporizador de sueño, giro interactivo y hojas imprimibles para colorear.',
    transparencyNotice:
      'Cuentacuentos infantil 100 % en el navegador con personajes personalizados, narrador de voz agradable, temporizador de sueño y librito imprimible. Todas las historias, ajustes de voz, favoritos y enlaces compartidos funcionan localmente sin servidor ni APIs de IA.',
    presetsLabel: 'Preajustes rápidos:',
    presetBedtimeBunny: 'Conejito Dormilón',
    presetSpaceExplorer: 'Explorador Espacial',
    presetSillyPicnic: 'Picnic Divertido',
  },
  builder: {
    sectionTitle: 'Constructor de Personajes y Mundo',
    themeLabel: 'Elige la Temática del Cuento',
    toneLabel: 'Estado de Ánimo y Momento',
    variantLabel: 'Variante de Trama',
    variantOption: 'Trama',
    regenerateBtn: 'Otra Variante',
    castHeading: 'Personajes y Detalles Mágicos',
    childName: 'Nombre del Niño/a',
    friendName: 'Nombre del Amigo/a',
    plushieName: 'Nombre del Peluche',
    plushieType: 'Tipo de Peluche',
    petName: 'Nombre de la Mascota',
    petType: 'Tipo de Mascota',
    favoritePlace: 'Lugar Favorito',
    magicObject: 'Objeto Mágico / Misión',
    sillyPhrase: 'Palabra Mágica o Frase Graciosa',
    saveFavoriteBtn: 'Guardar Favorito',
    savedCountLabel: 'Cuentos guardados',
    printBtn: 'Imprimir Cuento',
    copyLinkBtn: 'Copiar Enlace',
    copiedLinkBtn: 'Enlace Copiado',
    whatsappBtn: 'Compartir en WhatsApp',
    exportJsonBtn: 'Exportar JSON',
    importJsonBtn: 'Importar JSON',
    importSuccess: 'Cuentos y ajustes importados correctamente.',
    importError: 'Archivo JSON no válido. Usa una copia exportada desde CuentoCue.',
    noteLabel: 'Nota Familiar de Lectura (local)',
    notePlaceholder: 'Ej.: Leer despacito a las 20:30 con la luz quitamiedos...',
    resetBtn: 'Restablecer',
    validationFallbackNote: 'Los campos vacíos usan nombres suaves por defecto.',
  },
  themes: {
    space: { title: 'Espacio y Estrellas', summary: 'Nebulosas tranquilas, cometas y luna' },
    forest: { title: 'Bosque Encantado', summary: 'Pinos susurrantes y animales amables' },
    bedtime: { title: 'Hora de Dormir', summary: 'Nubes suaves, faroles y dulces bostezos' },
    detective: { title: 'Misterio y Tesoro', summary: 'Pistas con lupa y acertijos en equipo' },
    kitchen: { title: 'Cocina Mágica', summary: 'Risas con canela, masa y fiesta divertida' },
    ocean: { title: 'Océano y Ballenas', summary: 'Jardines de coral y cantos de ballena' },
    toybox: { title: 'Caja de Juguetes', summary: 'Trenes de madera y castillos viajeros' },
    garden: { title: 'Jardín y Casa del Árbol', summary: 'Brotes verdes, mariquitas y escaleras' },
  },
  tones: {
    bedtime: { title: 'Calma para Dormir', summary: 'Ritmo pausado y final relajante' },
    silly: { title: 'Divertido y Travieso', summary: 'Risas, sonidos graciosos y alegría' },
    brave: { title: 'Aventura Valiente', summary: 'Valentía, exploración y gran logro' },
  },
  narrator: {
    heading: 'Narrador de Voz Agradable y Temporizador',
    voiceLabel: 'Voz',
    defaultVoiceOption: 'Voz predeterminada del navegador',
    noVoiceNotice:
      'Tu navegador no expone voces de síntesis de voz. Aún puedes leerlo en voz alta, activar la música de cuna ambiental e imprimir el librito.',
    rateLabel: 'Velocidad',
    pitchLabel: 'Tono suave',
    playBtn: 'Escuchar',
    pauseBtn: 'Pausar',
    resumeBtn: 'Reanudar',
    stopBtn: 'Detener',
    prevChapterBtn: 'Anterior',
    nextChapterBtn: 'Siguiente',
    ambientLabel: 'Sonido Ambiental Suave',
    ambientOn: 'Ambiente Activado',
    ambientOff: 'Ambiente Apagado',
    ambientVolumeLabel: 'Volumen',
    sleepTimerLabel: 'Temporizador de Sueño',
    sleepOff: 'Apagado',
    minutesShort: 'min',
    sleepRemaining: 'Restante',
    sleepFinishedNotice: 'Temporizador finalizado. El audio se detuvo suavemente.',
    narratingStatus: 'Narrando ahora',
    readyStatus: 'Listo para leer',
    pausedStatus: 'En pausa',
  },
  reader: {
    chapterPrefix: 'Capítulo',
    readingTimeLabel: 'Lectura / voz',
    wordsLabel: 'palabras',
    twistHeading: 'Elige el Siguiente Giro',
    twistChooseHint: 'Pulsen juntos un camino para transformar el Capítulo 4:',
    twistSelectedLabel: 'Camino elegido',
    quizHeading: 'Pregunta Divertida Final',
    quizCorrectFeedback: '¡Bravo! Recordaste el detalle mágico del cuento.',
    quizTryAgainFeedback: '¡Casi! Prueba otra respuesta divertida.',
    printColoringTitle: 'Dibuja a tus Personajes',
    printColoringSubtitle: 'Colorea o dibuja aquí tu escena favorita de esta historia:',
    printCastSummary: 'Protagonistas',
    printFooterCredit: 'Impreso con CuentoCue (https://cuentocue.bastelar.com) — Cuentacuentos local en el navegador.',
  },
  library: {
    heading: 'Cuentos Favoritos Guardados',
    emptyState: 'Aún no hay cuentos guardados. Personaliza el elenco arriba y pulsa Guardar Favorito para conservarlo en este dispositivo.',
    loadBtn: 'Abrir',
    deleteBtn: 'Borrar',
    savedBadge: 'Local',
  },
  diagram: {
    heading: 'Cómo Funciona CuentoCue en tu Dispositivo',
    caption: 'Flujo de arquitectura: el elenco y la temática pasan al narrador de voz en el navegador y a los formatos de impresión y WhatsApp.',
    stage1Title: '1. Elenco y Temática',
    stage1Line1: 'Niño/a · Amigo/a · Peluche · Mascota',
    stage1Line2: '8 Temas · 3 Ánimos · 3 Tramas',
    stage2Title: '2. Voz Suave y Extras',
    stage2Line1: 'Síntesis de Voz · Cajita Musical',
    stage2Line2: 'Temporizador · Giro Interactivo',
    stage3Title: '3. Guardar y Compartir',
    stage3Line1: 'Favoritos · Respaldo JSON',
    stage3Line2: 'Libro Imprimible · WhatsApp #c=',
  },
  editorial: {
    heading: 'Cómo Crear Cuentos Personalizados Inolvidables para Dormir y Jugar',
    intro:
      'Cuando un niño escucha su propio nombre junto al de su mejor amigo/a, su peluche inseparable y su mascota en un escenario cercano, la lectura deja de ser pasiva y se convierte en un vínculo afectivo. CuentoCue funciona de forma inmediata en tu navegador sin cuentas, servidores externos ni esperas.',
    sections: [
      {
        heading: 'Personalizar con Nombre, Peluche, Mascota y Escenario Real',
        body: 'Incluir detalles reales del día a día ayuda a los más pequeños a sentirse protagonistas seguros de la historia. Puedes elegir entre ocho universos distintos—Espacio y Estrellas, Bosque Encantado, Hora de Dormir, Misterio y Tesoro, Cocina Mágica, Océano y Ballenas, Caja de Juguetes y Jardín—e intercambiar variantes de trama con un solo clic para no repetir siempre el mismo desenlace.',
      },
      {
        heading: 'Ajustar la Voz y el Temporizador para la Hora de Dormir o el Juego',
        body: 'Para cuentos cortos antes de dormir, selecciona el modo Calma para Dormir y ajusta la velocidad de narración entre 0.80x y 0.90x con un tono suave. Si además activas la cajita musical ambiental generada localmente con Web Audio API y el temporizador de 10 o 15 minutos, el audio se detendrá de manera progresiva cuando el niño concilie el sueño. Por la tarde, los modos Divertido o Aventura Valiente brillan con un ritmo más vivo.',
      },
      {
        heading: 'Giro Interactivo, Pregunta Lúdica e Impresión para Colorear',
        body: 'En el Capítulo 3 el cuento plantea una bifurcación para que el niño decida qué sucede a continuación, reforzando la atención y la imaginación. Al terminar, una pregunta breve celebra la comprensión lectora sin presiones. Con el botón Imprimir Cuento obtienes una edición limpia sin menús ni anuncios que incluye un recuadro especial para dibujar y colorear a los personajes.',
      },
      {
        heading: 'Compartir por Enlace Exacto o WhatsApp con Abuelos y Familia',
        body: 'Cada combinación de nombres, temática, ánimo y giro elegido se codifica directamente en el enlace (#c=...). Así puedes enviarlo por WhatsApp a abuelos o familiares para que lean o escuchen exactamente el mismo cuento personalizado en su móvil, además de exportar e importar copias de seguridad en JSON.',
      },
    ],
    howToHeading: 'Pasos Rápidos para Crear y Narrar tu Cuento',
    howToSteps: [
      'Selecciona una de las 8 temáticas y el momento del día (Calma, Divertido o Aventura).',
      'Completa el nombre del peque, amigo/a, peluche, mascota, lugar favorito, objeto mágico y frase graciosa.',
      'Pulsa Escuchar para iniciar la narración por voz, regula velocidad/tono y activa el temporizador si es hora de dormir.',
      'Elijan juntos el giro del Capítulo 3, respondan la pregunta final e impriman o compartan por WhatsApp.',
    ],
    faqHeading: 'Preguntas Frecuentes',
    faqs: [
      {
        question: '¿CuentoCue envía los nombres de mis hijos a algún servidor o IA externa?',
        answer:
          'No. Todo el motor de cuentos, la narración con speechSynthesis, la cajita musical Web Audio y los favoritos en localStorage se ejecutan al 100 % dentro de tu dispositivo.',
      },
      {
        question: '¿Qué ocurre si mi navegador no muestra voces disponibles?',
        answer:
          'Algunos navegadores restringen las voces del sistema operativo. En ese caso verás un aviso claro y seguirás contando con la lectura por capítulos, el giro interactivo, el sonido ambiental suave y la impresión en papel.',
      },
      {
        question: '¿Cómo funciona el temporizador de sueño?',
        answer:
          'Elige 5, 10, 15 o 20 minutos. Una cuenta atrás precisa en formato tabular detiene automáticamente la narración y la música ambiental cuando llega a 00:00.',
      },
      {
        question: '¿Cómo imprimo el cuento para colorear o lo envío por WhatsApp?',
        answer:
          'Pulsa Imprimir Cuento para abrir la vista de impresión limpia con espacio de dibujo. Para enviarlo a familiares, usa Compartir en WhatsApp o Copiar Enlace.',
      },
    ],
  },
  affiliate: {
    heading: 'Ideas Útiles para Lectura y Descanso Infantil',
    disclosure: 'Aviso de afiliación: Los enlaces incluyen etiqueta de afiliado de Amazon (bastelar-21) sin coste adicional para ti.',
    items: [
      {
        title: 'Álbumes Ilustrados para Dormir',
        description: 'Cuentos ilustrados y libros de lectura compartida para cerrar el día con calma.',
        searchQuery: 'cuentos infantiles ilustrados para dormir',
        ctaLabel: 'Ver Libros',
      },
      {
        title: 'Peluches Suaves y Quitamiedos',
        description: 'Compañeros de peluche y lámparas quitamiedos de luz cálida para la habitación infantil.',
        searchQuery: 'lampara quitamiedos infantil peluche suave',
        ctaLabel: 'Ver Descanso',
      },
      {
        title: 'Auriculares Infantiles Seguros',
        description: 'Auriculares con limitación de volumen a 85 dB y altavoces suaves para cuentos narrados.',
        searchQuery: 'auriculares infantiles limitacion volumen 85db',
        ctaLabel: 'Ver Audio',
      },
      {
        title: 'Cuadernos, Ceras y Rotuladores',
        description: 'Cuadernos de dibujo, ceras ergonómicas y rotuladores lavables para ilustrar cuentos impresos.',
        searchQuery: 'cuaderno dibujo ceras rotuladores lavables ninos',
        ctaLabel: 'Ver Papelería',
      },
    ],
  },
  footer: {
    tagline: 'CuentoCue — Cuentacuentos privado y local para familias.',
    copyright: '© 2026 CuentoCue · cuentocue.bastelar.com',
    legalLinks: {
      about: 'Acerca de',
      privacy: 'Privacidad',
      cookies: 'Cookies',
      legal: 'Aviso Legal',
      contact: 'Contacto',
    },
    cookieSettingsBtn: 'Preferencias de Consentimiento',
  },
  legalPages: {
    about: {
      title: 'Acerca de CuentoCue',
      updatedLabel: 'Última actualización: diciembre de 2026',
      paragraphs: [
        'CuentoCue (https://cuentocue.bastelar.com) es una aplicación web independiente y 100 % client-side diseñada para que familias y educadores creen cuentos infantiles personalizados al instante.',
        'Todas las historias se generan de forma determinista en tu navegador sin cuentas ni envío de datos. Tus cuentos favoritos y notas de lectura se conservan localmente en localStorage.',
      ],
    },
    privacy: {
      title: 'Política de Privacidad',
      updatedLabel: 'Última actualización: diciembre de 2026',
      paragraphs: [
        'CuentoCue no recopila ni transmite a servidores externos los nombres de niños, amigos, mascotas o peluches que introduces en el constructor. Todo funciona localmente en tu navegador.',
        'Publicidad de terceros (Google AdSense / DoubleClick): Utilizamos Google AdSense (ID de editor ca-pub-4319665628083464) para mostrar anuncios. Google y sus socios pueden utilizar cookies (como la cookie DoubleClick DART) o identificadores para mostrar anuncios contextuales o personalizados según tu consentimiento.',
        'Puedes gestionar tus preferencias publicitarias en la Configuración de Anuncios de Google (https://adssettings.google.com) o elegir "Solo Esenciales" en nuestro banner RGPD.',
      ],
    },
    cookies: {
      title: 'Política de Cookies y Almacenamiento Local',
      updatedLabel: 'Última actualización: diciembre de 2026',
      paragraphs: [
        'CuentoCue utiliza localStorage exclusivamente para recordar tu idioma, tus cuentos favoritos guardados, los ajustes de voz y tu elección de consentimiento.',
        'Si aceptas las cookies publicitarias, Google AdSense (ca-pub-4319665628083464) puede emplear cookies de medición, limitación de frecuencia y personalización conforme al RGPD.',
      ],
    },
    legal: {
      title: 'Aviso Legal',
      updatedLabel: 'Última actualización: diciembre de 2026',
      paragraphs: [
        'Sitio web: CuentoCue — https://cuentocue.bastelar.com (red de utilidades web Bastelar).',
        'Los cuentos generados tienen fines educativos y familiares. Los enlaces de afiliación a Amazon incorporan tag=bastelar-21 y remiten a páginas externas sujetas a sus propias condiciones.',
      ],
    },
    contact: {
      title: 'Contacto',
      updatedLabel: 'Última actualización: diciembre de 2026',
      paragraphs: [
        'Para sugerencias, traducciones, incidencias técnicas o consultas de privacidad y aviso legal sobre CuentoCue, escríbenos a: contact@bastelar.com.',
        'Por favor, no incluyas datos personales sensibles de menores en tus mensajes de correo.',
      ],
    },
  },
  gdpr: {
    message:
      'Usamos almacenamiento local para tus cuentos guardados y cookies de Google AdSense para mantener gratuita esta herramienta.',
    acceptAll: 'Aceptar Todo',
    essentialOnly: 'Solo Esenciales',
    learnMore: 'Política de Cookies',
  },
  common: {
    close: 'Cerrar',
  },
};

/**
 * Home page copy for the redesigned landing experience.
 *
 * Keep the four language objects structurally identical. The `HomeText`
 * interface is the contract used by every home section.
 */

export interface HomeHeroPersona {
  id: string;
  emoji: string;
  label: string;
  subline: string;
}

export interface HomePeoplePersona {
  id: string;
  emoji: string;
  label: string;
  quote: string;
  name: string;
  age: string;
  location: string;
  tags: string[];
  files: string[];
}

export interface HomeFeatureItem {
  icon: string;
  title: string;
  description: string;
  href: string;
}

export interface HomeSavingText {
  title: [string, string];
  description: string;
  custom: string;
  calculator: {
    title: string;
    storageSize: string;
    custom: string;
    cost: string;
    perMonth: string;
    free: string;
    actualSaving: string;
    saving: [string, string, string, string];
    saved: string;
    month: string;
    perYear: string;
  };
}

export interface HomeChatChip {
  label: string;
  answer: string;
  href?: string;
}

export interface HomeText {
  announcement: {
    label: string;
    action: string;
    href: string;
  };
  hero: {
    intro: string;
    headline: [string, string, string];
    primaryCta: string;
    secondaryCta: string;
    trust: string[];
    personas: HomeHeroPersona[];
    phone: {
      floatingName: string;
      floatingLine: string;
      storageTitle: string;
      storageUsed: string;
      storageFreed: string;
      moveCta: string;
      movingCta: string;
      replayCta: string;
    };
  };
  ribbon: string[];
  try: {
    eyebrow: string;
    title: [string, string];
    description: string;
    dropTitle: string;
    dropSub: string;
    sampleCta: string;
    emptyChat: string;
    chatName: string;
    chatOnline: string;
    realCta: string;
    send: string;
    sent: string;
    replies: string[];
  };
  people: {
    eyebrow: string;
    title: [string, string];
    cta: string;
    personas: HomePeoplePersona[];
  };
  how: {
    eyebrow: string;
    steps: { title: string; body: string }[];
    phoneAlt: string;
    sealedTitle: string;
    linkLabel: string;
  };
  secure: {
    heading: string;
    body: string;
    you: string;
    stranger: string;
    encrypted: string;
    ethereaAlt: string;
  };
  features: {
    title: [string, string];
    items: HomeFeatureItem[];
  };
  saving: HomeSavingText;
  android: {
    eyebrow: string;
    title: string;
    body: string;
    cta: string;
    alt: string;
  };
  love: {
    title: [string, string];
    cta: string;
    example: string;
  };
  faq: {
    title: string;
    items: { question: string; answer: string }[];
  };
  final: {
    title: [string, string];
    subtitle: string;
    upload: string;
    dashboard: string;
  };
  sticky: {
    text: string;
    cta: string;
  };
  chat: {
    title: string;
    subtitle: string;
    greeting: string;
    intro: string;
    placeholder: string;
    fallback: string;
    greetingReply: string;
    thanks: string;
    trouble: string;
    themeChanged: string;
    textSizeChanged: string;
    open: string;
    email: string;
    close: string;
    send: string;
    chips: HomeChatChip[];
  };
}

const en: HomeText = {
  announcement: {
    label: "Now on Google Play — free Android app",
    action: "Get it",
    href: "https://play.google.com/store/apps/details?id=com.arkynox.picdb&hl=en_US",
  },
  hero: {
    intro: "I'm a…",
    headline: ["Never see ", "“Storage Full”", " again."],
    primaryCta: "Upload free",
    secondaryCta: "Try it here",
    trust: ["100% free", "No sign-up", "Encrypted", "No ads"],
    personas: [
      { id: "student", emoji: "🎓", label: "Student", subline: "Lecture slides and whiteboard snaps — safe, shareable, and one link away." },
      { id: "family", emoji: "👨‍👩‍👧", label: "Parent", subline: "First steps and school trips — kept safe for decades and easy for grandma to open." },
      { id: "creator", emoji: "🎨", label: "Creator", subline: "Send previews to clients instantly. A direct link beats a 20 MB attachment." },
      { id: "dev", emoji: "💻", label: "Developer", subline: "Stable image URLs for your site or app — no keys, no setup, no dashboards." },
      { id: "shop", emoji: "🛍️", label: "Shop owner", subline: "Product photos, receipts and invoices in one tidy place, ready to paste." },
      { id: "travel", emoji: "🧳", label: "Traveller", subline: "Phone full mid-trip? Offload your photos on any Wi-Fi and keep shooting." },
      { id: "senior", emoji: "🌿", label: "Senior", subline: "Big text, few buttons, no accounts to remember. Drop a photo, share the link." },
      { id: "pro", emoji: "🧑‍💼", label: "Professional", subline: "Site photos and reference shots — out of your camera roll, encrypted, one link away." },
    ],
    phone: {
      floatingName: "Etherea",
      floatingLine: "Why do even worry?",
      storageTitle: "Storage almost full",
      storageUsed: "15.1 GB of 15.4 GB used",
      storageFreed: "9.9 GB freed — all safe on PikDB",
      moveCta: "Move to PikDB — free",
      movingCta: "Moving…",
      replayCta: "Replay ↺",
    },
  },
  ribbon: ["Free forever", "No sign-up", "Direct links", "Encrypted", "Android app", "4 languages", "Dark mode", "Big-text mode"],
  try: {
    eyebrow: "don't take our word for it",
    title: ["Try it. It takes ", "5 seconds."],
    description: "Drop your own photo — or use ours. Nothing is uploaded in this demo.",
    dropTitle: "Drop photos on the folder",
    dropSub: "or click to browse",
    sampleCta: "No photo handy? Use sample photos",
    emptyChat: "Upload a photo and watch it reach someone you love →",
    chatName: "Grandma",
    chatOnline: "online",
    realCta: "Do it for real — free",
    send: "Send",
    sent: "Sent ✓",
    replies: ["Got it! 😍 Love it!", "Opens perfectly 🥹 thank you!", "Wow, so quick! ❤️"],
  },
  people: {
    eyebrow: "for absolutely everyone",
    title: ["Students to grandparents. ", "Shops to studios."],
    cta: "Start free as a {persona}",
    personas: [
      { id: "student", emoji: "🎓", label: "Student", quote: "Snapped the whiteboard, sent the link to my study group. Done.", name: "Priya", age: "19", location: "India 🇮🇳", tags: ["whiteboard.jpg", "notes-ch4.png", "id-scan.jpg"], files: ["whiteboard.jpg", "notes-ch4.png", "id-scan.jpg"] },
      { id: "family", emoji: "👨‍👩‍👧", label: "Parent", quote: "My mum opens the link in WhatsApp. No app, no password.", name: "Carlos", age: "41", location: "Spain 🇪🇸", tags: ["first-steps.jpg", "birthday.png", "recipe.jpg"], files: ["first-steps.jpg", "birthday.png", "recipe.jpg"] },
      { id: "creator", emoji: "🎨", label: "Creator", quote: "I paste one link and the client sees the mockup instantly.", name: "Anna", age: "29", location: "Russia 🇷🇺", tags: ["mockup-v3.png", "moodboard.jpg", "logo.webp"], files: ["mockup-v3.png", "moodboard.jpg", "logo.webp"] },
      { id: "dev", emoji: "💻", label: "Developer", quote: "Stable image URLs for my side projects in seconds.", name: "Mia", age: "27", location: "Germany 🇩🇪", tags: ["hero.webp", "avatar.png", "og-image.jpg"], files: ["hero.webp", "avatar.png", "og-image.jpg"] },
      { id: "shop", emoji: "🛍️", label: "Shop owner", quote: "Product photos live in one tidy place and I just paste links.", name: "Rahul", age: "36", location: "India 🇮🇳", tags: ["product-01.jpg", "invoice.png", "banner.webp"], files: ["product-01.jpg", "invoice.png", "banner.webp"] },
      { id: "travel", emoji: "🧳", label: "Traveller", quote: "Phone was full in Oaxaca. Moved everything in two minutes.", name: "Sofia", age: "33", location: "Mexico 🇲🇽", tags: ["oaxaca.jpg", "market.png", "sunset.jpg"], files: ["oaxaca.jpg", "market.png", "sunset.jpg"] },
      { id: "senior", emoji: "🌿", label: "Senior", quote: "Simple enough that I did it on the first try.", name: "Walter", age: "68", location: "USA 🇺🇸", tags: ["garden.jpg", "grandkids.png", "letter.jpg"], files: ["garden.jpg", "grandkids.png", "letter.jpg"] },
      { id: "pro", emoji: "🧑‍💼", label: "Professional", quote: "Anonymous and encrypted is what sold me.", name: "Tom", age: "45", location: "UK 🇬🇧", tags: ["site-visit.jpg", "receipt.png", "plan.jpg"], files: ["site-visit.jpg", "receipt.png", "plan.jpg"] },
    ],
  },
  how: {
    eyebrow: "how it works",
    steps: [
      { title: "1 · Drop it.", body: "Drag a picture in, or tap Browse. No sign-up wall." },
      { title: "2 · We seal it.", body: "Encrypted and stored safely — with nothing personal attached." },
      { title: "3 · Share the link.", body: "Paste it anywhere — chats, emails, your website." },
    ],
    phoneAlt: "PikDB upload screen",
    sealedTitle: "Sealed. Only you hold the link.",
    linkLabel: "api.pikdb.com/d/9xK2q",
  },
  secure: {
    heading: "“Why do even worry?”",
    body: "Your pictures are encrypted in transit and stored encrypted. Drag to see what a stranger would see.",
    you: "YOU",
    stranger: "A STRANGER",
    encrypted: "Encrypted — unreadable",
    ethereaAlt: "Etherea",
  },
  features: {
    title: ["Small app. ", "Big peace of mind."],
    items: [
      { icon: "image-up", title: "Instant upload", description: "Drop an image anywhere. Done in seconds.", href: "/upload" },
      { icon: "layout-grid", title: "Your Cloud", description: "List or Grid view with search and storage at a glance.", href: "/dashboard" },
      { icon: "star", title: "Favorites", description: "Star what you reach for most.", href: "/dashboard/favorite" },
      { icon: "users", title: "Group Room", description: "Bring other people in around your images.", href: "/dashboard/group-room" },
      { icon: "trash-2", title: "Trash & restore", description: "Deleted by accident? Bring it back.", href: "/dashboard/trash" },
      { icon: "bell", title: "Notifications", description: "Stay in the loop with your cloud.", href: "/dashboard/notification" },
    ],
  },
  saving: {
    title: ["Calculate your", "savings"],
    description: "See how much you could save by switching to PikDB's free image storage.",
    custom: "Custom provider",
    calculator: {
      title: "Storage size calculator",
      storageSize: "Storage size",
      custom: "Custom provider name",
      cost: "Cost per GB/month",
      perMonth: "per month",
      free: "Completely FREE!",
      actualSaving: "Your actual savings with PikDB",
      saving: ["Currently using", "Images stored", "Months using PikDB", "Total paid"],
      saved: "Total saved",
      month: "month",
      perYear: "year",
    },
  },
  android: {
    eyebrow: "also in your pocket",
    title: "Get the Android app.",
    body: "Same cloud, same links. Upload straight from your gallery — free, no ads, ready for Android 16.",
    cta: "Get it on Google Play",
    alt: "PikDB on Android",
  },
  love: {
    title: ["People everywhere. ", "One feeling."],
    cta: "Give testimonial",
    example: "Illustrative example",
  },
  faq: {
    title: "Still wondering?",
    items: [
      { question: "Is PikDB really free?", answer: "Yes. Free to use, with no ads and no sign-up." },
      { question: "Do I need an account?", answer: "No. Open Upload, drop a photo, copy your link." },
      { question: "Are my pictures private?", answer: "They're encrypted in transit and stored encrypted, and nothing personal is attached to uploads. See the Privacy Policy for details." },
      { question: "Will it work on my phone?", answer: "Yes — in any mobile browser, plus a free Android app on Google Play." },
      { question: "Can I change the language or text size?", answer: "Yes: English, हिन्दी, Español and Русский, plus a text-size button in the header." },
      { question: "Can I get a photo back after deleting?", answer: "Yes — deleted images go to Trash, where you can restore them." },
    ],
  },
  final: {
    title: ["Your memories deserve ", "a safe home."],
    subtitle: "Free. Anonymous. Five seconds. Start now.",
    upload: "Upload free",
    dashboard: "Open dashboard",
  },
  sticky: {
    text: "Free · No sign-up",
    cta: "Upload free",
  },
  chat: {
    title: "Etherea",
    subtitle: "PikDB guide · runs on this page",
    greeting: "Hi, I'm Etherea 👋",
    intro: "Ask me anything about PikDB, or tell me what's going wrong.",
    placeholder: "Ask anything…",
    fallback: "I know uploads, links, privacy, the dashboard and the app. For anything else, email contact@arkynox.com.",
    greetingReply: "Hey! 👋 I'm Etherea. What can I help with?",
    thanks: "Anytime! 💙 Want to try an upload?",
    trouble: "Sorry you're stuck. Make sure it's an image (JPG, PNG, WebP, GIF), try a private window, and check your connection. If it still fails, email contact@arkynox.com with your device and browser.",
    themeChanged: "Done — theme switched ✨",
    textSizeChanged: "Text size changed. Tap again to cycle.",
    open: "Open",
    email: "Email support",
    close: "Close chat",
    send: "Send message",
    chips: [
      { label: "Is PikDB free?", answer: "Yes — PikDB is free. No paywall, no ads, no sign-up.", href: "/upload" },
      { label: "How do I upload?", answer: "Open Upload, drop an image anywhere on the page, then copy your link.", href: "/upload" },
      { label: "Is it secure?", answer: "Images are encrypted in transit and stored encrypted, with nothing personal attached to uploads.", href: "/policy/privacy" },
      { label: "Android app", answer: "PikDB is on Google Play — free, ad-free and ready for Android 16.", href: "https://play.google.com/store/apps/details?id=com.arkynox.picdb&hl=en_US" },
    ],
  },
};

const es: HomeText = {
  announcement: {
    label: "Ya en Google Play — app Android gratis",
    action: "Consíguela",
    href: "https://play.google.com/store/apps/details?id=com.arkynox.picdb&hl=en_US",
  },
  hero: {
    intro: "Soy…",
    headline: ["Nunca más veas ", "«Almacenamiento lleno»", "."],
    primaryCta: "Sube gratis",
    secondaryCta: "Pruébalo aquí",
    trust: ["100% gratis", "Sin registro", "Cifrado", "Sin anuncios"],
    personas: [
      { id: "student", emoji: "🎓", label: "Estudiante", subline: "Apuntes, pizarras y diapositivas — seguros, compartibles y a un enlace de distancia." },
      { id: "family", emoji: "👨‍👩‍👧", label: "Familia", subline: "Primeros pasos y excursiones — guardados durante décadas y fáciles de abrir." },
      { id: "creator", emoji: "🎨", label: "Creador", subline: "Envía vistas previas al instante. Un enlace directo gana a un archivo de 20 MB." },
      { id: "dev", emoji: "💻", label: "Desarrollador", subline: "URLs de imagen estables para tu web o app — sin claves ni configuración." },
      { id: "shop", emoji: "🛍️", label: "Tienda", subline: "Fotos de producto, recibos y facturas en un solo lugar, listos para pegar." },
      { id: "travel", emoji: "🧳", label: "Viajero", subline: "¿Móvil lleno de viaje? Descarga tus fotos con cualquier Wi-Fi y sigue disparando." },
      { id: "senior", emoji: "🌿", label: "Mayor", subline: "Texto grande, pocos botones y sin cuentas. Suelta una foto y comparte el enlace." },
      { id: "pro", emoji: "🧑‍💼", label: "Profesional", subline: "Fotos de obra y referencias — fuera del carrete, cifradas y a un enlace." },
    ],
    phone: {
      floatingName: "Etherea",
      floatingLine: "¿Por qué preocuparse?",
      storageTitle: "Almacenamiento casi lleno",
      storageUsed: "15,1 GB de 15,4 GB usados",
      storageFreed: "9,9 GB liberados — todo seguro en PikDB",
      moveCta: "Mover a PikDB — gratis",
      movingCta: "Moviendo…",
      replayCta: "Repetir ↺",
    },
  },
  ribbon: ["Gratis para siempre", "Sin registro", "Enlaces directos", "Cifrado", "App Android", "4 idiomas", "Modo oscuro", "Texto grande"],
  try: {
    eyebrow: "no nos creas solo a nosotros",
    title: ["Pruébalo. Tarda ", "5 segundos."],
    description: "Suelta tu propia foto — o usa las nuestras. En esta demo no se sube nada.",
    dropTitle: "Suelta fotos sobre la carpeta",
    dropSub: "o haz clic para explorar",
    sampleCta: "¿Sin foto a mano? Usa fotos de ejemplo",
    emptyChat: "Sube una foto y mírala llegar a alguien que quieres →",
    chatName: "Abuela",
    chatOnline: "en línea",
    realCta: "Hazlo de verdad — gratis",
    send: "Enviar",
    sent: "Enviado ✓",
    replies: ["¡La tengo! 😍 ¡Me encanta!", "Se abre perfecto 🥹 ¡gracias!", "¡Qué rápido! ❤️"],
  },
  people: {
    eyebrow: "para absolutamente todos",
    title: ["De estudiantes a abuelos. ", "De tiendas a estudios."],
    cta: "Empieza gratis como {persona}",
    personas: [
      { id: "student", emoji: "🎓", label: "Estudiante", quote: "Hice una foto a la pizarra y envié el enlace a mi grupo. Listo.", name: "Priya", age: "19", location: "India 🇮🇳", tags: ["pizarra.jpg", "apuntes-c4.png", "carnet.jpg"], files: ["pizarra.jpg", "apuntes-c4.png", "carnet.jpg"] },
      { id: "family", emoji: "👨‍👩‍👧", label: "Familia", quote: "Mi madre abre el enlace en WhatsApp. Sin app, sin contraseña.", name: "Carlos", age: "41", location: "España 🇪🇸", tags: ["primeros-pasos.jpg", "cumple.png", "receta.jpg"], files: ["primeros-pasos.jpg", "cumple.png", "receta.jpg"] },
      { id: "creator", emoji: "🎨", label: "Creador", quote: "Pego un enlace y el cliente ve el mockup al instante.", name: "Anna", age: "29", location: "Rusia 🇷🇺", tags: ["mockup-v3.png", "moodboard.jpg", "logo.webp"], files: ["mockup-v3.png", "moodboard.jpg", "logo.webp"] },
      { id: "dev", emoji: "💻", label: "Desarrollador", quote: "URLs de imagen estables para mis proyectos en segundos.", name: "Mia", age: "27", location: "Alemania 🇩🇪", tags: ["hero.webp", "avatar.png", "og-image.jpg"], files: ["hero.webp", "avatar.png", "og-image.jpg"] },
      { id: "shop", emoji: "🛍️", label: "Tienda", quote: "Las fotos de producto viven ordenadas y solo pego enlaces.", name: "Rahul", age: "36", location: "India 🇮🇳", tags: ["producto-01.jpg", "factura.png", "banner.webp"], files: ["producto-01.jpg", "factura.png", "banner.webp"] },
      { id: "travel", emoji: "🧳", label: "Viajero", quote: "El móvil se llenó en Oaxaca. Moví todo en dos minutos.", name: "Sofía", age: "33", location: "México 🇲🇽", tags: ["oaxaca.jpg", "mercado.png", "atardecer.jpg"], files: ["oaxaca.jpg", "mercado.png", "atardecer.jpg"] },
      { id: "senior", emoji: "🌿", label: "Mayor", quote: "Tan sencillo que lo hice a la primera.", name: "Walter", age: "68", location: "EE. UU. 🇺🇸", tags: ["jardín.jpg", "nietos.png", "carta.jpg"], files: ["jardín.jpg", "nietos.png", "carta.jpg"] },
      { id: "pro", emoji: "🧑‍💼", label: "Profesional", quote: "Lo anónimo y cifrado es lo que me convenció.", name: "Tom", age: "45", location: "Reino Unido 🇬🇧", tags: ["visita-obra.jpg", "recibo.png", "plano.jpg"], files: ["visita-obra.jpg", "recibo.png", "plano.jpg"] },
    ],
  },
  how: {
    eyebrow: "cómo funciona",
    steps: [
      { title: "1 · Suéltala.", body: "Arrastra una imagen o pulsa Explorar. Sin muros de registro." },
      { title: "2 · La sellamos.", body: "Cifrada y guardada con seguridad — sin datos personales adjuntos." },
      { title: "3 · Comparte el enlace.", body: "Pégalo donde quieras — chats, correos, tu web." },
    ],
    phoneAlt: "Pantalla de subida de PikDB",
    sealedTitle: "Sellada. Solo tú tienes el enlace.",
    linkLabel: "api.pikdb.com/d/9xK2q",
  },
  secure: {
    heading: "«¿Por qué preocuparse?»",
    body: "Tus fotos se cifran en tránsito y se guardan cifradas. Arrastra para ver lo que vería un desconocido.",
    you: "TÚ",
    stranger: "UN DESCONOCIDO",
    encrypted: "Cifrado — ilegible",
    ethereaAlt: "Etherea",
  },
  features: {
    title: ["App pequeña. ", "Gran tranquilidad."],
    items: [
      { icon: "image-up", title: "Subida instantánea", description: "Suelta una imagen donde sea. Listo en segundos.", href: "/upload" },
      { icon: "layout-grid", title: "Tu nube", description: "Vista de lista o cuadrícula con búsqueda y almacenamiento.", href: "/dashboard" },
      { icon: "star", title: "Favoritos", description: "Marca lo que más usas.", href: "/dashboard/favorite" },
      { icon: "users", title: "Sala de grupo", description: "Reúne a más personas alrededor de tus imágenes.", href: "/dashboard/group-room" },
      { icon: "trash-2", title: "Papelera y restauración", description: "¿Borraste algo? Recupéralo.", href: "/dashboard/trash" },
      { icon: "bell", title: "Notificaciones", description: "Mantente al día con tu nube.", href: "/dashboard/notification" },
    ],
  },
  saving: {
    title: ["Calcula tus", "ahorros"],
    description: "Descubre cuánto podrías ahorrar al cambiar al almacenamiento gratuito de PikDB.",
    custom: "Proveedor personalizado",
    calculator: {
      title: "Calculadora de almacenamiento",
      storageSize: "Tamaño de almacenamiento",
      custom: "Nombre del proveedor",
      cost: "Coste por GB/mes",
      perMonth: "al mes",
      free: "¡Completamente GRATIS!",
      actualSaving: "Tu ahorro real con PikDB",
      saving: ["Usando ahora", "Imágenes guardadas", "Meses con PikDB", "Total pagado"],
      saved: "Total ahorrado",
      month: "mes",
      perYear: "año",
    },
  },
  android: {
    eyebrow: "también en tu bolsillo",
    title: "Consigue la app Android.",
    body: "La misma nube, los mismos enlaces. Sube desde tu galería — gratis, sin anuncios y lista para Android 16.",
    cta: "Consíguela en Google Play",
    alt: "PikDB en Android",
  },
  love: {
    title: ["Gente en todas partes. ", "Una sola sensación."],
    cta: "Dar testimonio",
    example: "Ejemplo ilustrativo",
  },
  faq: {
    title: "¿Aún con dudas?",
    items: [
      { question: "¿PikDB es realmente gratis?", answer: "Sí. Es gratis, sin anuncios y sin registro." },
      { question: "¿Necesito una cuenta?", answer: "No. Abre Subir, suelta una foto y copia tu enlace." },
      { question: "¿Mis fotos son privadas?", answer: "Se cifran en tránsito y se guardan cifradas, y no se adjuntan datos personales. Consulta la Política de Privacidad." },
      { question: "¿Funciona en mi móvil?", answer: "Sí — en cualquier navegador móvil y con la app Android gratuita en Google Play." },
      { question: "¿Puedo cambiar el idioma o el tamaño del texto?", answer: "Sí: English, हिन्दी, Español y Русский, además del botón de tamaño de texto en la cabecera." },
      { question: "¿Puedo recuperar una foto borrada?", answer: "Sí — las imágenes borradas van a la Papelera, donde puedes restaurarlas." },
    ],
  },
  final: {
    title: ["Tus recuerdos merecen ", "un hogar seguro."],
    subtitle: "Gratis. Anónimo. Cinco segundos. Empieza ahora.",
    upload: "Sube gratis",
    dashboard: "Abrir panel",
  },
  sticky: {
    text: "Gratis · Sin registro",
    cta: "Sube gratis",
  },
  chat: {
    title: "Etherea",
    subtitle: "Guía de PikDB · funciona en esta página",
    greeting: "Hola, soy Etherea 👋",
    intro: "Pregúntame lo que quieras sobre PikDB o cuéntame qué va mal.",
    placeholder: "Pregunta lo que quieras…",
    fallback: "Sé de subidas, enlaces, privacidad, el panel y la app. Para lo demás, escribe a contact@arkynox.com.",
    greetingReply: "¡Hola! 👋 Soy Etherea. ¿En qué te ayudo?",
    thanks: "¡De nada! 💙 ¿Quieres probar una subida?",
    trouble: "Siento que estés atascado. Comprueba que sea una imagen (JPG, PNG, WebP, GIF), prueba una ventana privada y revisa tu conexión. Si sigue fallando, escribe a contact@arkynox.com con tu dispositivo y navegador.",
    themeChanged: "Listo — tema cambiado ✨",
    textSizeChanged: "Tamaño del texto cambiado. Pulsa otra vez para alternar.",
    open: "Abrir",
    email: "Escribir a soporte",
    close: "Cerrar el chat",
    send: "Enviar mensaje",
    chips: [
      { label: "¿PikDB es gratis?", answer: "Sí — PikDB es gratis. Sin muro de pago, sin anuncios y sin registro.", href: "/upload" },
      { label: "¿Cómo subo una foto?", answer: "Abre Subir, suelta una imagen en la página y copia tu enlace.", href: "/upload" },
      { label: "¿Es seguro?", answer: "Las imágenes se cifran en tránsito y se guardan cifradas, sin datos personales adjuntos.", href: "/policy/privacy" },
      { label: "App Android", answer: "PikDB está en Google Play — gratis, sin anuncios y lista para Android 16.", href: "https://play.google.com/store/apps/details?id=com.arkynox.picdb&hl=en_US" },
    ],
  },
};

const ru: HomeText = {
  announcement: {
    label: "Уже в Google Play — бесплатное приложение для Android",
    action: "Скачать",
    href: "https://play.google.com/store/apps/details?id=com.arkynox.picdb&hl=en_US",
  },
  hero: {
    intro: "Я…",
    headline: ["Больше никаких ", "«Память заполнена»", "."],
    primaryCta: "Загрузить бесплатно",
    secondaryCta: "Попробовать",
    trust: ["100% бесплатно", "Без регистрации", "Зашифровано", "Без рекламы"],
    personas: [
      { id: "student", emoji: "🎓", label: "Студент", subline: "Конспекты и фото доски — надёжно, удобно и всегда под рукой по ссылке." },
      { id: "family", emoji: "👨‍👩‍👧", label: "Родитель", subline: "Первые шаги и школьные поездки — сохранены на годы и легко открываются." },
      { id: "creator", emoji: "🎨", label: "Автор", subline: "Отправляйте превью клиентам мгновенно. Ссылка лучше вложения на 20 МБ." },
      { id: "dev", emoji: "💻", label: "Разработчик", subline: "Стабильные URL изображений для сайта или приложения — без ключей и настройки." },
      { id: "shop", emoji: "🛍️", label: "Магазин", subline: "Фото товаров, чеки и счета в одном месте — готовы к вставке." },
      { id: "travel", emoji: "🧳", label: "Путешественник", subline: "Память заполнилась в поездке? Выгрузите фото по Wi-Fi и снимайте дальше." },
      { id: "senior", emoji: "🌿", label: "Старшее поколение", subline: "Крупный текст, мало кнопок, без аккаунтов. Перетащите фото и делитесь ссылкой." },
      { id: "pro", emoji: "🧑‍💼", label: "Профессионал", subline: "Фото объектов и референсы — из галереи, зашифрованы, в одной ссылке." },
    ],
    phone: {
      floatingName: "Etherea",
      floatingLine: "Зачем вообще беспокоиться?",
      storageTitle: "Память почти заполнена",
      storageUsed: "Использовано 15,1 ГБ из 15,4 ГБ",
      storageFreed: "Освобождено 9,9 ГБ — всё в безопасности на PikDB",
      moveCta: "Перенести в PikDB — бесплатно",
      movingCta: "Переносим…",
      replayCta: "Повторить ↺",
    },
  },
  ribbon: ["Бесплатно навсегда", "Без регистрации", "Прямые ссылки", "Шифрование", "Android", "4 языка", "Тёмная тема", "Крупный текст"],
  try: {
    eyebrow: "не верьте на слово",
    title: ["Попробуйте. Это займёт ", "5 секунд."],
    description: "Перетащите своё фото — или используйте наше. В демо ничего не загружается.",
    dropTitle: "Перетащите фото в папку",
    dropSub: "или нажмите, чтобы выбрать",
    sampleCta: "Нет фото под рукой? Используйте примеры",
    emptyChat: "Загрузите фото и смотрите, как оно доходит до близкого человека →",
    chatName: "Бабушка",
    chatOnline: "в сети",
    realCta: "Сделать по-настоящему — бесплатно",
    send: "Отправить",
    sent: "Отправлено ✓",
    replies: ["Получила! 😍 Очень нравится!", "Открывается отлично 🥹 спасибо!", "Как быстро! ❤️"],
  },
  people: {
    eyebrow: "для абсолютно всех",
    title: ["От студентов до бабушек. ", "От магазинов до студий."],
    cta: "Начать бесплатно как {persona}",
    personas: [
      { id: "student", emoji: "🎓", label: "Студент", quote: "Сфотографировал доску и отправил ссылку группе. Готово.", name: "Прия", age: "19", location: "Индия 🇮🇳", tags: ["доска.jpg", "конспект-4.png", "пропуск.jpg"], files: ["доска.jpg", "конспект-4.png", "пропуск.jpg"] },
      { id: "family", emoji: "👨‍👩‍👧", label: "Родитель", quote: "Мама открывает ссылку в WhatsApp. Без приложения и пароля.", name: "Карлос", age: "41", location: "Испания 🇪🇸", tags: ["первые-шаги.jpg", "день-рождения.png", "рецепт.jpg"], files: ["первые-шаги.jpg", "день-рождения.png", "рецепт.jpg"] },
      { id: "creator", emoji: "🎨", label: "Автор", quote: "Вставляю одну ссылку — и клиент сразу видит макет.", name: "Анна", age: "29", location: "Россия 🇷🇺", tags: ["макет-v3.png", "мудборд.jpg", "лого.webp"], files: ["макет-v3.png", "мудборд.jpg", "лого.webp"] },
      { id: "dev", emoji: "💻", label: "Разработчик", quote: "Стабильные ссылки на изображения для проектов за секунды.", name: "Мия", age: "27", location: "Германия 🇩🇪", tags: ["hero.webp", "avatar.png", "og-image.jpg"], files: ["hero.webp", "avatar.png", "og-image.jpg"] },
      { id: "shop", emoji: "🛍️", label: "Магазин", quote: "Фото товаров лежат аккуратно, я просто вставляю ссылки.", name: "Рахул", age: "36", location: "Индия 🇮🇳", tags: ["товар-01.jpg", "счёт.png", "баннер.webp"], files: ["товар-01.jpg", "счёт.png", "баннер.webp"] },
      { id: "travel", emoji: "🧳", label: "Путешественник", quote: "Телефон заполнился в Оахаке. Перенёс всё за две минуты.", name: "София", age: "33", location: "Мексика 🇲🇽", tags: ["оахака.jpg", "рынок.png", "закат.jpg"], files: ["оахака.jpg", "рынок.png", "закат.jpg"] },
      { id: "senior", emoji: "🌿", label: "Старшее поколение", quote: "Настолько просто, что получилось с первого раза.", name: "Уолтер", age: "68", location: "США 🇺🇸", tags: ["сад.jpg", "внуки.png", "письмо.jpg"], files: ["сад.jpg", "внуки.png", "письмо.jpg"] },
      { id: "pro", emoji: "🧑‍💼", label: "Профессионал", quote: "Анонимность и шифрование — вот что меня убедило.", name: "Том", age: "45", location: "Великобритания 🇬🇧", tags: ["объект.jpg", "чек.png", "план.jpg"], files: ["объект.jpg", "чек.png", "план.jpg"] },
    ],
  },
  how: {
    eyebrow: "как это работает",
    steps: [
      { title: "1 · Перетащите.", body: "Перетащите картинку или нажмите «Выбрать». Без стены регистрации." },
      { title: "2 · Мы запечатаем.", body: "Шифруется и хранится безопасно — без личных данных." },
      { title: "3 · Поделитесь ссылкой.", body: "Вставьте куда угодно — в чаты, письма, на сайт." },
    ],
    phoneAlt: "Экран загрузки PikDB",
    sealedTitle: "Запечатано. Ссылка только у вас.",
    linkLabel: "api.pikdb.com/d/9xK2q",
  },
  secure: {
    heading: "«Зачем вообще беспокоиться?»",
    body: "Ваши фото шифруются при передаче и хранятся зашифрованными. Потяните, чтобы увидеть, что увидит чужой.",
    you: "ВЫ",
    stranger: "ЧУЖОЙ",
    encrypted: "Зашифровано — нечитаемо",
    ethereaAlt: "Etherea",
  },
  features: {
    title: ["Маленькое приложение. ", "Большое спокойствие."],
    items: [
      { icon: "image-up", title: "Мгновенная загрузка", description: "Перетащите изображение куда угодно. Готово за секунды.", href: "/upload" },
      { icon: "layout-grid", title: "Ваше облако", description: "Список или сетка с поиском и хранилищем на виду.", href: "/dashboard" },
      { icon: "star", title: "Избранное", description: "Отмечайте то, чем пользуетесь чаще всего.", href: "/dashboard/favorite" },
      { icon: "users", title: "Групповая комната", description: "Соберите людей вокруг ваших изображений.", href: "/dashboard/group-room" },
      { icon: "trash-2", title: "Корзина и восстановление", description: "Удалили случайно? Верните обратно.", href: "/dashboard/trash" },
      { icon: "bell", title: "Уведомления", description: "Будьте в курсе событий вашего облака.", href: "/dashboard/notification" },
    ],
  },
  saving: {
    title: ["Рассчитайте свои", "сбережения"],
    description: "Узнайте, сколько можно сэкономить, перейдя на бесплатное хранение изображений PikDB.",
    custom: "Свой провайдер",
    calculator: {
      title: "Калькулятор размера хранилища",
      storageSize: "Размер хранилища",
      custom: "Название провайдера",
      cost: "Стоимость за ГБ/мес",
      perMonth: "в месяц",
      free: "Совершенно БЕСПЛАТНО!",
      actualSaving: "Ваша реальная экономия с PikDB",
      saving: ["Сейчас используете", "Сохранено изображений", "Месяцев с PikDB", "Всего оплачено"],
      saved: "Всего сэкономлено",
      month: "месяц",
      perYear: "год",
    },
  },
  android: {
    eyebrow: "ещё и в кармане",
    title: "Приложение для Android.",
    body: "То же облако, те же ссылки. Загружайте прямо из галереи — бесплатно, без рекламы, готово к Android 16.",
    cta: "Скачать в Google Play",
    alt: "PikDB на Android",
  },
  love: {
    title: ["Люди повсюду. ", "Одно чувство."],
    cta: "Оставить отзыв",
    example: "Иллюстративный пример",
  },
  faq: {
    title: "Остались вопросы?",
    items: [
      { question: "PikDB действительно бесплатный?", answer: "Да. Бесплатно, без рекламы и без регистрации." },
      { question: "Нужен ли аккаунт?", answer: "Нет. Откройте «Загрузить», перетащите фото и скопируйте ссылку." },
      { question: "Мои фото приватны?", answer: "Они шифруются при передаче и хранятся зашифрованными, личные данные не прикрепляются. Подробнее — в Политике конфиденциальности." },
      { question: "Будет ли работать на телефоне?", answer: "Да — в любом мобильном браузере и в бесплатном приложении для Android в Google Play." },
      { question: "Можно изменить язык или размер текста?", answer: "Да: English, हिन्दी, Español и Русский, а также кнопка размера текста в шапке." },
      { question: "Можно вернуть удалённое фото?", answer: "Да — удалённые изображения попадают в Корзину, откуда их можно восстановить." },
    ],
  },
  final: {
    title: ["Ваши воспоминания заслуживают ", "безопасного дома."],
    subtitle: "Бесплатно. Анонимно. Пять секунд. Начните сейчас.",
    upload: "Загрузить бесплатно",
    dashboard: "Открыть панель",
  },
  sticky: {
    text: "Бесплатно · Без регистрации",
    cta: "Загрузить бесплатно",
  },
  chat: {
    title: "Etherea",
    subtitle: "Гид по PikDB · работает на этой странице",
    greeting: "Привет, я Etherea 👋",
    intro: "Спросите что угодно о PikDB или расскажите, что не работает.",
    placeholder: "Спросите что угодно…",
    fallback: "Я знаю про загрузку, ссылки, приватность, панель и приложение. В остальных случаях пишите на contact@arkynox.com.",
    greetingReply: "Привет! 👋 Я Etherea. Чем помочь?",
    thanks: "Всегда пожалуйста! 💙 Хотите попробовать загрузку?",
    trouble: "Жаль, что не получается. Убедитесь, что это изображение (JPG, PNG, WebP, GIF), попробуйте приватное окно и проверьте соединение. Если не помогло, напишите на contact@arkynox.com с устройством и браузером.",
    themeChanged: "Готово — тема переключена ✨",
    textSizeChanged: "Размер текста изменён. Нажмите ещё раз для смены.",
    open: "Открыть",
    email: "Написать в поддержку",
    close: "Закрыть чат",
    send: "Отправить сообщение",
    chips: [
      { label: "PikDB бесплатный?", answer: "Да — PikDB бесплатен. Без платного доступа, рекламы и регистрации.", href: "/upload" },
      { label: "Как загрузить фото?", answer: "Откройте «Загрузить», перетащите изображение на страницу и скопируйте ссылку.", href: "/upload" },
      { label: "Это безопасно?", answer: "Изображения шифруются при передаче и хранятся зашифрованными, без личных данных.", href: "/policy/privacy" },
      { label: "Приложение Android", answer: "PikDB есть в Google Play — бесплатно, без рекламы и готово к Android 16.", href: "https://play.google.com/store/apps/details?id=com.arkynox.picdb&hl=en_US" },
    ],
  },
};

const hi: HomeText = {
  announcement: {
    label: "अब Google Play पर — मुफ़्त Android ऐप",
    action: "पाएं",
    href: "https://play.google.com/store/apps/details?id=com.arkynox.picdb&hl=en_US",
  },
  hero: {
    intro: "मैं हूँ…",
    headline: ["अब कभी न देखें ", "“स्टोरेज फुल”", "।"],
    primaryCta: "मुफ़्त अपलोड करें",
    secondaryCta: "यहीं आज़माएँ",
    trust: ["100% मुफ़्त", "साइन-अप नहीं", "एन्क्रिप्टेड", "विज्ञापन नहीं"],
    personas: [
      { id: "student", emoji: "🎓", label: "छात्र", subline: "लेक्चर स्लाइड्स और व्हाइटबोर्ड — सुरक्षित, साझा करने योग्य और एक लिंक पर।" },
      { id: "family", emoji: "👨‍👩‍👧", label: "माता-पिता", subline: "पहले कदम और स्कूल trips — सालों तक सुरक्षित और दादी के लिए आसान।" },
      { id: "creator", emoji: "🎨", label: "क्रिएटर", subline: "क्लाइंट को तुरंत प्रीव्यू भेजें। सीधा लिंक 20 MB अटैचमेंट से बेहतर है।" },
      { id: "dev", emoji: "💻", label: "डेवलपर", subline: "अपनी साइट या ऐप के लिए स्थिर इमेज URL — कोई की, सेटअप नहीं।" },
      { id: "shop", emoji: "🛍️", label: "दुकानदार", subline: "प्रोडक्ट फोटो, रसीदें और बिल एक जगह — पेस्ट करने के लिए तैयार।" },
      { id: "travel", emoji: "🧳", label: "यात्री", subline: "यात्रा में फोन भर गया? किसी भी Wi-Fi पर फोटो हटाएँ और शूट करते रहें।" },
      { id: "senior", emoji: "🌿", label: "वरिष्ठ", subline: "बड़ा टेक्स्ट, कम बटन, कोई अकाउंट नहीं। फोटो डालें और लिंक शेयर करें।" },
      { id: "pro", emoji: "🧑‍💼", label: "प्रोफेशनल", subline: "साइट फोटो और रेफरेंस — कैमरा रोल से बाहर, एन्क्रिप्टेड, एक लिंक पर।" },
    ],
    phone: {
      floatingName: "Etherea",
      floatingLine: "चिंता करने की भी ज़रूरत क्यों?",
      storageTitle: "स्टोरेज लगभग भर गया",
      storageUsed: "15.4 GB में से 15.1 GB इस्तेमाल",
      storageFreed: "9.9 GB खाली — सब PikDB पर सुरक्षित",
      moveCta: "PikDB पर ले जाएँ — मुफ़्त",
      movingCta: "ले जा रहे हैं…",
      replayCta: "फिर से ↺",
    },
  },
  ribbon: ["हमेशा मुफ़्त", "साइन-अप नहीं", "सीधे लिंक", "एन्क्रिप्टेड", "Android ऐप", "4 भाषाएँ", "डार्क मोड", "बड़ा टेक्स्ट"],
  try: {
    eyebrow: "हमारी बात पर भरोसा न करें",
    title: ["आज़माएँ। इसमें ", "5 सेकंड लगते हैं।"],
    description: "अपनी फोटो डालें — या हमारी इस्तेमाल करें। इस डेमो में कुछ अपलोड नहीं होता।",
    dropTitle: "फोटो को फ़ोल्डर पर डालें",
    dropSub: "या ब्राउज़ करने के लिए क्लिक करें",
    sampleCta: "फोटो नहीं है? सैंपल फोटो इस्तेमाल करें",
    emptyChat: "एक फोटो अपलोड करें और देखें कि वह किसी अपने तक पहुँचती है →",
    chatName: "दादी",
    chatOnline: "ऑनलाइन",
    realCta: "असल में करें — मुफ़्त",
    send: "भेजें",
    sent: "भेजा ✓",
    replies: ["मिल गई! 😍 बहुत अच्छी!", "बिल्कुल सही खुलती है 🥹 धन्यवाद!", "वाह, कितनी जल्दी! ❤️"],
  },
  people: {
    eyebrow: "बिल्कुल सबके लिए",
    title: ["छात्रों से दादा-दादी तक। ", "दुकानों से स्टूडियो तक।"],
    cta: "{persona} के रूप में मुफ़्त शुरू करें",
    personas: [
      { id: "student", emoji: "🎓", label: "छात्र", quote: "व्हाइटबोर्ड की फोटो ली और ग्रुप को लिंक भेज दिया। हो गया।", name: "प्रिया", age: "19", location: "भारत 🇮🇳", tags: ["व्हाइटबोर्ड.jpg", "नोट्स-4.png", "आईडी.jpg"], files: ["व्हाइटबोर्ड.jpg", "नोट्स-4.png", "आईडी.jpg"] },
      { id: "family", emoji: "👨‍👩‍👧", label: "माता-पिता", quote: "मेरी माँ WhatsApp में लिंक खोल लेती हैं। न ऐप, न पासवर्ड।", name: "कार्लोस", age: "41", location: "स्पेन 🇪🇸", tags: ["पहले-कदम.jpg", "जन्मदिन.png", "रेसिपी.jpg"], files: ["पहले-कदम.jpg", "जन्मदिन.png", "रेसिपी.jpg"] },
      { id: "creator", emoji: "🎨", label: "क्रिएटर", quote: "एक लिंक पेस्ट करती हूँ और क्लाइंट को मॉकअप तुरंत दिखता है।", name: "अन्ना", age: "29", location: "रूस 🇷🇺", tags: ["मॉकअप-v3.png", "मूडबोर्ड.jpg", "लोगो.webp"], files: ["मॉकअप-v3.png", "मूडबोर्ड.jpg", "लोगो.webp"] },
      { id: "dev", emoji: "💻", label: "डेवलपर", quote: "मेरे साइड प्रोजेक्ट के लिए सेकंडों में स्थिर इमेज URL।", name: "मिया", age: "27", location: "जर्मनी 🇩🇪", tags: ["hero.webp", "avatar.png", "og-image.jpg"], files: ["hero.webp", "avatar.png", "og-image.jpg"] },
      { id: "shop", emoji: "🛍️", label: "दुकानदार", quote: "प्रोडक्ट फोटो एक जगह रहती हैं और मैं सिर्फ लिंक पेस्ट करता हूँ।", name: "राहुल", age: "36", location: "भारत 🇮🇳", tags: ["प्रोडक्ट-01.jpg", "बिल.png", "बैनर.webp"], files: ["प्रोडक्ट-01.jpg", "बिल.png", "बैनर.webp"] },
      { id: "travel", emoji: "🧳", label: "यात्री", quote: "ओआहाका में फोन भर गया। दो मिनट में सब हटा दिया।", name: "सोफिया", age: "33", location: "मेक्सिको 🇲🇽", tags: ["ओआहाका.jpg", "बाज़ार.png", "सूर्यास्त.jpg"], files: ["ओआहाका.jpg", "बाज़ार.png", "सूर्यास्त.jpg"] },
      { id: "senior", emoji: "🌿", label: "वरिष्ठ", quote: "इतना आसान कि पहली बार में ही हो गया।", name: "वॉल्टर", age: "68", location: "अमेरिका 🇺🇸", tags: ["बगीचा.jpg", "पोते.png", "पत्र.jpg"], files: ["बगीचा.jpg", "पोते.png", "पत्र.jpg"] },
      { id: "pro", emoji: "🧑‍💼", label: "प्रोफेशनल", quote: "अनाम और एन्क्रिप्टेड होना ही मुझे पसंद आया।", name: "टॉम", age: "45", location: "यूके 🇬🇧", tags: ["साइट-विज़िट.jpg", "रसीद.png", "प्लान.jpg"], files: ["साइट-विज़िट.jpg", "रसीद.png", "प्लान.jpg"] },
    ],
  },
  how: {
    eyebrow: "यह कैसे काम करता है",
    steps: [
      { title: "1 · डालें।", body: "तस्वीर खींचकर डालें या ब्राउज़ दबाएँ। कोई साइन-अप दीवार नहीं।" },
      { title: "2 · हम सील करते हैं।", body: "एन्क्रिप्टेड और सुरक्षित — कोई व्यक्तिगत जानकारी साथ नहीं।" },
      { title: "3 · लिंक शेयर करें।", body: "कहीं भी पेस्ट करें — चैट, ईमेल, अपनी वेबसाइट।" },
    ],
    phoneAlt: "PikDB अपलोड स्क्रीन",
    sealedTitle: "सील हो गया। लिंक सिर्फ आपके पास है।",
    linkLabel: "api.pikdb.com/d/9xK2q",
  },
  secure: {
    heading: "“चिंता करने की भी ज़रूरत क्यों?”",
    body: "आपकी तस्वीरें ट्रांज़िट में एन्क्रिप्ट होती हैं और एन्क्रिप्टेड स्टोर होती हैं। खींचकर देखें कि अजनबी को क्या दिखेगा।",
    you: "आप",
    stranger: "एक अजनबी",
    encrypted: "एन्क्रिप्टेड — अपठनीय",
    ethereaAlt: "Etherea",
  },
  features: {
    title: ["छोटा ऐप। ", "बड़ी शांति।"],
    items: [
      { icon: "image-up", title: "तुरंत अपलोड", description: "कहीं भी इमेज डालें। सेकंडों में हो गया।", href: "/upload" },
      { icon: "layout-grid", title: "आपका क्लाउड", description: "सर्च और स्टोरेज के साथ लिस्ट या ग्रिड व्यू।", href: "/dashboard" },
      { icon: "star", title: "पसंदीदा", description: "जो सबसे ज़्यादा चाहिए उसे स्टार करें।", href: "/dashboard/favorite" },
      { icon: "users", title: "ग्रुप रूम", description: "अपनी तस्वीरों के आसपास लोगों को जोड़ें।", href: "/dashboard/group-room" },
      { icon: "trash-2", title: "ट्रैश और रिस्टोर", description: "गलती से हट गया? वापस लाएँ।", href: "/dashboard/trash" },
      { icon: "bell", title: "सूचनाएँ", description: "अपने क्लाउड की जानकारी पाते रहें।", href: "/dashboard/notification" },
    ],
  },
  saving: {
    title: ["अपनी बचत", "गणना करें"],
    description: "देखें कि PikDB के मुफ़्त इमेज स्टोरेज पर आकर आप कितना बचा सकते हैं।",
    custom: "कस्टम प्रदाता",
    calculator: {
      title: "स्टोरेज साइज़ कैलकुलेटर",
      storageSize: "स्टोरेज साइज़",
      custom: "कस्टम प्रदाता का नाम",
      cost: "प्रति GB/माह लागत",
      perMonth: "प्रति माह",
      free: "पूरी तरह मुफ़्त!",
      actualSaving: "PikDB के साथ आपकी वास्तविक बचत",
      saving: ["अभी उपयोग", "सहेजी छवियाँ", "PikDB के साथ महीने", "कुल भुगतान"],
      saved: "कुल बचत",
      month: "माह",
      perYear: "वर्ष",
    },
  },
  android: {
    eyebrow: "आपकी जेब में भी",
    title: "Android ऐप पाएं।",
    body: "वही क्लाउड, वही लिंक। सीधे गैलरी से अपलोड करें — मुफ़्त, बिना विज्ञापन, Android 16 के लिए तैयार।",
    cta: "Google Play पर पाएं",
    alt: "Android पर PikDB",
  },
  love: {
    title: ["हर जगह लोग। ", "एक ही एहसास।"],
    cta: "प्रतिक्रिया दें",
    example: "उदाहरण के लिए",
  },
  faq: {
    title: "अब भी सवाल हैं?",
    items: [
      { question: "क्या PikDB सच में मुफ़्त है?", answer: "हाँ। इस्तेमाल मुफ़्त, बिना विज्ञापन और बिना साइन-अप।" },
      { question: "क्या मुझे अकाउंट चाहिए?", answer: "नहीं। अपलोड खोलें, फोटो डालें और अपना लिंक कॉपी करें।" },
      { question: "क्या मेरी तस्वीरें निजी हैं?", answer: "वे ट्रांज़िट में एन्क्रिप्ट होती हैं और एन्क्रिप्टेड स्टोर होती हैं, कोई व्यक्तिगत जानकारी नहीं जुड़ती। Privacy Policy देखें।" },
      { question: "क्या यह मेरे फोन पर चलेगा?", answer: "हाँ — किसी भी मोबाइल ब्राउज़र में, और Google Play पर मुफ़्त Android ऐप के साथ।" },
      { question: "क्या भाषा या टेक्स्ट साइज़ बदल सकते हैं?", answer: "हाँ: English, हिन्दी, Español और Русский, साथ ही हेडर में टेक्स्ट-साइज़ बटन।" },
      { question: "क्या हटाई फोटो वापस मिल सकती है?", answer: "हाँ — हटाई गई छवियाँ ट्रैश में जाती हैं, जहाँ से आप उन्हें रिस्टोर कर सकते हैं।" },
    ],
  },
  final: {
    title: ["आपकी यादें एक ", "सुरक्षित घर की हक़दार हैं।"],
    subtitle: "मुफ़्त। अनाम। पाँच सेकंड। अभी शुरू करें।",
    upload: "मुफ़्त अपलोड करें",
    dashboard: "डैशबोर्ड खोलें",
  },
  sticky: {
    text: "मुफ़्त · साइन-अप नहीं",
    cta: "मुफ़्त अपलोड करें",
  },
  chat: {
    title: "Etherea",
    subtitle: "PikDB गाइड · इस पेज पर चलता है",
    greeting: "नमस्ते, मैं Etherea हूँ 👋",
    intro: "PikDB के बारे में कुछ भी पूछें, या बताएँ क्या गड़बड़ है।",
    placeholder: "कुछ भी पूछें…",
    fallback: "मैं अपलोड, लिंक, गोपनीयता, डैशबोर्ड और ऐप जानती हूँ। बाकी के लिए contact@arkynox.com पर लिखें।",
    greetingReply: "नमस्ते! 👋 मैं Etherea हूँ। क्या मदद करूँ?",
    thanks: "कोई बात नहीं! 💙 अपलोड आज़माना चाहेंगे?",
    trouble: "परेशानी के लिए खेद है। जाँचें कि यह इमेज है (JPG, PNG, WebP, GIF), प्राइवेट विंडो आज़माएँ और कनेक्शन देखें। फिर भी न हो तो डिवाइस और ब्राउज़र के साथ contact@arkynox.com पर लिखें।",
    themeChanged: "हो गया — थीम बदल गई ✨",
    textSizeChanged: "टेक्स्ट साइज़ बदल गया। बदलने के लिए फिर दबाएँ।",
    open: "खोलें",
    email: "सहायता को ईमेल करें",
    close: "चैट बंद करें",
    send: "संदेश भेजें",
    chips: [
      { label: "क्या PikDB मुफ़्त है?", answer: "हाँ — PikDB मुफ़्त है। कोई पेवॉल, विज्ञापन या साइन-अप नहीं।", href: "/upload" },
      { label: "अपलोड कैसे करें?", answer: "अपलोड खोलें, पेज पर इमेज डालें और अपना लिंक कॉपी करें।", href: "/upload" },
      { label: "क्या यह सुरक्षित है?", answer: "छवियाँ ट्रांज़िट में एन्क्रिप्ट होती हैं और एन्क्रिप्टेड स्टोर होती हैं, कोई व्यक्तिगत जानकारी नहीं जुड़ती।", href: "/policy/privacy" },
      { label: "Android ऐप", answer: "PikDB Google Play पर है — मुफ़्त, बिना विज्ञापन और Android 16 के लिए तैयार।", href: "https://play.google.com/store/apps/details?id=com.arkynox.picdb&hl=en_US" },
    ],
  },
};

export const enHome = en;
export const esHome = es;
export const ruHome = ru;
export const hiHome = hi;

export const homeTextMap: Record<"en" | "es" | "ru" | "hi", HomeText> = {
  en,
  es,
  ru,
  hi,
};

export interface FooterLink {
  title: string;
  link: string;
  external?: boolean;
}

export interface FooterColumn {
  title: string;
  links: FooterLink[];
}

export interface FooterText {
  tagline: string;
  findUs: string;
  appStoreSmall: string;
  appStore: string;
  builtBy: string;
  rights: string;
  backToTop: string;
  social: {
    x: string;
    instagram: string;
    linkedin: string;
    github: string;
    email: string;
  };
  columns: {
    platforms: FooterColumn;
    insights: FooterColumn;
    resources: FooterColumn;
    legal: FooterColumn;
    app: FooterColumn;
  };
}

const PLAY_STORE = "https://play.google.com/store/apps/details?id=com.arkynox.picdb&hl=en_US";

const legalLinks = (labels: string[]): FooterLink[] => [
  { title: labels[0], link: "/policy/terms-of-service" },
  { title: labels[1], link: "/policy/privacy" },
  { title: labels[2], link: "/policy/cookies" },
  { title: labels[3], link: "/policy/acceptable-use" },
  { title: labels[4], link: "/policy/data-security" },
  { title: labels[5], link: "/policy/copyright-takedown" },
  { title: labels[6], link: "/policy/enforcement" },
];

const appLinks = (labels: string[]): FooterLink[] => [
  { title: labels[0], link: "/upload" },
  { title: labels[1], link: "/dashboard" },
  { title: labels[2], link: "/dashboard/favorite" },
  { title: labels[3], link: "/dashboard/group-room" },
  { title: labels[4], link: "/dashboard/trash" },
  { title: labels[5], link: "/dashboard/report" },
];

export const enFooter: FooterText = {
  tagline: "Free, anonymous and fast picture storage — encrypted, with direct links, on web and Android.",
  findUs: "find us on",
  appStoreSmall: "GET IT ON",
  appStore: "Google Play",
  builtBy: "built with care by Arkynox Studio",
  rights: "© 2026 PikDB · Arkynox. All rights reserved.",
  backToTop: "Back to top",
  social: {
    x: "X (Twitter) @ArkynoxTech",
    instagram: "Instagram",
    linkedin: "LinkedIn",
    github: "GitHub",
    email: "Email contact@arkynox.com",
  },
  columns: {
    platforms: {
      title: "Platforms",
      links: [
        { title: "PicDB (App)", link: PLAY_STORE, external: true },
        { title: "Support portal", link: "https://desk.arkynox.com", external: true },
        { title: "Kaffeine", link: "https://kaffeine.arkynox.com", external: true },
      ],
    },
    insights: {
      title: "Insights",
      links: [
        { title: "Product Insights", link: "/insights" },
        { title: "About Team", link: "https://arkynox.com/", external: true },
      ],
    },
    resources: {
      title: "Resources",
      links: [{ title: "Documentation", link: "/docs" }],
    },
    legal: {
      title: "Legal",
      links: legalLinks([
        "Terms of Service",
        "Privacy Policy",
        "Cookies Policy",
        "Acceptable Use",
        "Data Security",
        "Copyright & Takedown",
        "Enforcement",
      ]),
    },
    app: {
      title: "The app",
      links: appLinks(["Upload", "Dashboard", "Favorites", "Group Room", "Trash", "Report"]),
    },
  },
};

export const esFooter: FooterText = {
  tagline: "Almacenamiento de fotos gratis, anónimo y rápido — cifrado, con enlaces directos, en web y Android.",
  findUs: "encuéntranos en",
  appStoreSmall: "DISPONIBLE EN",
  appStore: "Google Play",
  builtBy: "hecho con cariño por Arkynox Studio",
  rights: "© 2026 PikDB · Arkynox. Todos los derechos reservados.",
  backToTop: "Volver arriba",
  social: {
    x: "X (Twitter) @ArkynoxTech",
    instagram: "Instagram",
    linkedin: "LinkedIn",
    github: "GitHub",
    email: "Correo contact@arkynox.com",
  },
  columns: {
    platforms: {
      title: "Plataformas",
      links: [
        { title: "PicDB (App)", link: PLAY_STORE, external: true },
        { title: "Portal de soporte", link: "https://desk.arkynox.com", external: true },
        { title: "Kaffeine", link: "https://kaffeine.arkynox.com", external: true },
      ],
    },
    insights: {
      title: "Perspectivas",
      links: [
        { title: "Información del producto", link: "/insights" },
        { title: "Sobre el equipo", link: "https://arkynox.com/", external: true },
      ],
    },
    resources: {
      title: "Recursos",
      links: [{ title: "Documentación", link: "/docs" }],
    },
    legal: {
      title: "Legal",
      links: legalLinks([
        "Términos de servicio",
        "Política de privacidad",
        "Política de cookies",
        "Uso aceptable",
        "Seguridad de datos",
        "Copyright y retirada",
        "Aplicación de la ley",
      ]),
    },
    app: {
      title: "La app",
      links: appLinks(["Subir", "Panel", "Favoritos", "Sala de grupo", "Papelera", "Reportar"]),
    },
  },
};

export const ruFooter: FooterText = {
  tagline: "Бесплатное, анонимное и быстрое хранение фотографий — с шифрованием и прямыми ссылками в вебе и Android.",
  findUs: "мы в соцсетях",
  appStoreSmall: "ДОСТУПНО В",
  appStore: "Google Play",
  builtBy: "сделано с заботой в Arkynox Studio",
  rights: "© 2026 PikDB · Arkynox. Все права защищены.",
  backToTop: "Наверх",
  social: {
    x: "X (Twitter) @ArkynoxTech",
    instagram: "Instagram",
    linkedin: "LinkedIn",
    github: "GitHub",
    email: "Почта contact@arkynox.com",
  },
  columns: {
    platforms: {
      title: "Платформы",
      links: [
        { title: "PicDB (приложение)", link: PLAY_STORE, external: true },
        { title: "Портал поддержки", link: "https://desk.arkynox.com", external: true },
        { title: "Kaffeine", link: "https://kaffeine.arkynox.com", external: true },
      ],
    },
    insights: {
      title: "Аналитика",
      links: [
        { title: "О продукте", link: "/insights" },
        { title: "О команде", link: "https://arkynox.com/", external: true },
      ],
    },
    resources: {
      title: "Ресурсы",
      links: [{ title: "Документация", link: "/docs" }],
    },
    legal: {
      title: "Правовая информация",
      links: legalLinks([
        "Условия использования",
        "Политика конфиденциальности",
        "Политика cookie",
        "Допустимое использование",
        "Безопасность данных",
        "Авторские права и удаление",
        "Правоприменение",
      ]),
    },
    app: {
      title: "Приложение",
      links: appLinks(["Загрузка", "Панель", "Избранное", "Групповая комната", "Корзина", "Жалоба"]),
    },
  },
};

export const hiFooter: FooterText = {
  tagline: "मुफ़्त, अनाम और तेज़ फ़ोटो स्टोरेज — एन्क्रिप्टेड, सीधे लिंक के साथ, वेब और Android पर।",
  findUs: "हमें यहाँ खोजें",
  appStoreSmall: "यहाँ से पाएं",
  appStore: "Google Play",
  builtBy: "Arkynox Studio द्वारा प्यार से बनाया गया",
  rights: "© 2026 PikDB · Arkynox. सर्वाधिकार सुरक्षित।",
  backToTop: "ऊपर जाएँ",
  social: {
    x: "X (Twitter) @ArkynoxTech",
    instagram: "Instagram",
    linkedin: "LinkedIn",
    github: "GitHub",
    email: "ईमेल contact@arkynox.com",
  },
  columns: {
    platforms: {
      title: "प्लेटफ़ॉर्म",
      links: [
        { title: "PicDB (ऐप)", link: PLAY_STORE, external: true },
        { title: "सहायता पोर्टल", link: "https://desk.arkynox.com", external: true },
        { title: "Kaffeine", link: "https://kaffeine.arkynox.com", external: true },
      ],
    },
    insights: {
      title: "अंतर्दृष्टि",
      links: [
        { title: "उत्पाद जानकारी", link: "/insights" },
        { title: "टीम के बारे में", link: "https://arkynox.com/", external: true },
      ],
    },
    resources: {
      title: "संसाधन",
      links: [{ title: "प्रलेखन", link: "/docs" }],
    },
    legal: {
      title: "कानूनी",
      links: legalLinks([
        "सेवा की शर्तें",
        "गोपनीयता नीति",
        "कुकीज़ नीति",
        "स्वीकार्य उपयोग",
        "डेटा सुरक्षा",
        "कॉपीराइट और हटाना",
        "प्रवर्तन",
      ]),
    },
    app: {
      title: "ऐप",
      links: appLinks(["अपलोड", "डैशबोर्ड", "पसंदीदा", "ग्रुप रूम", "ट्रैश", "रिपोर्ट"]),
    },
  },
};

export const footerTextMap: Record<"en" | "es" | "ru" | "hi", FooterText> = {
  en: enFooter,
  es: esFooter,
  ru: ruFooter,
  hi: hiFooter,
};

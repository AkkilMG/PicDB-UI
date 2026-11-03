export interface HeaderText {
  announcement: {
    label: string;
    action: string;
    href: string;
  };
  nav: {
    try: string;
    people: string;
    how: string;
    secure: string;
    reviews: string;
  };
  textSize: string;
  textSizeLabels: [string, string, string];
  theme: string;
  themeLight: string;
  themeDark: string;
  language: string;
  upload: string;
  dashboard: string;
  openMenu: string;
  closeMenu: string;
}

export const enHeader: HeaderText = {
  announcement: {
    label: "Now on Google Play — free Android app",
    action: "Get it",
    href: "https://play.google.com/store/apps/details?id=com.arkynox.picdb&hl=en_US",
  },
  nav: {
    try: "Try it",
    people: "Who it’s for",
    how: "How it works",
    secure: "Security",
    reviews: "Reviews",
  },
  textSize: "Change text size",
  textSizeLabels: ["Normal text", "Large text", "Extra large text"],
  theme: "Toggle theme",
  themeLight: "Light mode",
  themeDark: "Dark mode",
  language: "Language",
  upload: "Upload free",
  dashboard: "Dashboard",
  openMenu: "Open menu",
  closeMenu: "Close menu",
};

export const esHeader: HeaderText = {
  announcement: {
    label: "Ya en Google Play — app Android gratis",
    action: "Consíguela",
    href: "https://play.google.com/store/apps/details?id=com.arkynox.picdb&hl=en_US",
  },
  nav: {
    try: "Pruébalo",
    people: "Para quién es",
    how: "Cómo funciona",
    secure: "Seguridad",
    reviews: "Opiniones",
  },
  textSize: "Cambiar tamaño del texto",
  textSizeLabels: ["Texto normal", "Texto grande", "Texto muy grande"],
  theme: "Cambiar tema",
  themeLight: "Modo claro",
  themeDark: "Modo oscuro",
  language: "Idioma",
  upload: "Sube gratis",
  dashboard: "Panel",
  openMenu: "Abrir menú",
  closeMenu: "Cerrar menú",
};

export const ruHeader: HeaderText = {
  announcement: {
    label: "Уже в Google Play — бесплатное приложение для Android",
    action: "Скачать",
    href: "https://play.google.com/store/apps/details?id=com.arkynox.picdb&hl=en_US",
  },
  nav: {
    try: "Попробовать",
    people: "Для кого",
    how: "Как работает",
    secure: "Безопасность",
    reviews: "Отзывы",
  },
  textSize: "Изменить размер текста",
  textSizeLabels: ["Обычный текст", "Крупный текст", "Очень крупный текст"],
  theme: "Сменить тему",
  themeLight: "Светлая тема",
  themeDark: "Тёмная тема",
  language: "Язык",
  upload: "Загрузить бесплатно",
  dashboard: "Панель",
  openMenu: "Открыть меню",
  closeMenu: "Закрыть меню",
};

export const hiHeader: HeaderText = {
  announcement: {
    label: "अब Google Play पर — मुफ़्त Android ऐप",
    action: "पाएं",
    href: "https://play.google.com/store/apps/details?id=com.arkynox.picdb&hl=en_US",
  },
  nav: {
    try: "आज़माएँ",
    people: "किसके लिए",
    how: "यह कैसे काम करता है",
    secure: "सुरक्षा",
    reviews: "समीक्षाएँ",
  },
  textSize: "टेक्स्ट साइज़ बदलें",
  textSizeLabels: ["सामान्य टेक्स्ट", "बड़ा टेक्स्ट", "बहुत बड़ा टेक्स्ट"],
  theme: "थीम बदलें",
  themeLight: "लाइट मोड",
  themeDark: "डार्क मोड",
  language: "भाषा",
  upload: "मुफ़्त अपलोड करें",
  dashboard: "डैशबोर्ड",
  openMenu: "मेन्यू खोलें",
  closeMenu: "मेन्यू बंद करें",
};

export const headerTextMap: Record<"en" | "es" | "ru" | "hi", HeaderText> = {
  en: enHeader,
  es: esHeader,
  ru: ruHeader,
  hi: hiHeader,
};

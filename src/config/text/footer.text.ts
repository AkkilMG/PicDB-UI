import type { Lang } from "@/config/text/languages";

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

export const jaFooter: FooterText = {
  tagline: "無料・匿名・高速な画像ストレージ — 暗号化対応、ダイレクトリンク、Web & Android。",
  findUs: "フォローする",
  appStoreSmall: "Google Playで",
  appStore: "入手",
  builtBy: "Arkynox Studio が心を込めて開発",
  rights: "© 2026 PikDB · Arkynox. 無断転載を禁じます。",
  backToTop: "トップへ戻る",
  social: {
    x: "X (Twitter) @ArkynoxTech",
    instagram: "Instagram",
    linkedin: "LinkedIn",
    github: "GitHub",
    email: "メール contact@arkynox.com",
  },
  columns: {
    platforms: {
      title: "プラットフォーム",
      links: [
        { title: "PicDB (アプリ)", link: PLAY_STORE, external: true },
        { title: "サポートポータル", link: "https://desk.arkynox.com", external: true },
        { title: "Kaffeine", link: "https://kaffeine.arkynox.com", external: true },
      ],
    },
    insights: {
      title: "インサイト",
      links: [
        { title: "製品インサイト", link: "/insights" },
        { title: "チーム紹介", link: "https://arkynox.com/", external: true },
      ],
    },
    resources: {
      title: "リソース",
      links: [{ title: "ドキュメント", link: "/docs" }],
    },
    legal: {
      title: "法的情報",
      links: legalLinks([
        "利用規約",
        "プライバシーポリシー",
        "Cookieポリシー",
        "適正利用",
        "データセキュリティ",
        "著作権と削除",
        "施行",
      ]),
    },
    app: {
      title: "アプリ",
      links: appLinks(["アップロード", "ダッシュボード", "お気に入り", "グループルーム", "ゴミ箱", "報告"]),
    },
  },
};

export const ptFooter: FooterText = {
  tagline: "Armazenamento de fotos grátis, anônimo e rápido — criptografado, com links diretos, na web e Android.",
  findUs: "encontre-nos em",
  appStoreSmall: "DISPONÍVEL NO",
  appStore: "Google Play",
  builtBy: "feito com carinho pela Arkynox Studio",
  rights: "© 2026 PikDB · Arkynox. Todos os direitos reservados.",
  backToTop: "Voltar ao topo",
  social: {
    x: "X (Twitter) @ArkynoxTech",
    instagram: "Instagram",
    linkedin: "LinkedIn",
    github: "GitHub",
    email: "E-mail contact@arkynox.com",
  },
  columns: {
    platforms: {
      title: "Plataformas",
      links: [
        { title: "PicDB (App)", link: PLAY_STORE, external: true },
        { title: "Portal de suporte", link: "https://desk.arkynox.com", external: true },
        { title: "Kaffeine", link: "https://kaffeine.arkynox.com", external: true },
      ],
    },
    insights: {
      title: "Insights",
      links: [
        { title: "Insights do produto", link: "/insights" },
        { title: "Sobre a equipe", link: "https://arkynox.com/", external: true },
      ],
    },
    resources: {
      title: "Recursos",
      links: [{ title: "Documentação", link: "/docs" }],
    },
    legal: {
      title: "Legal",
      links: legalLinks([
        "Termos de serviço",
        "Política de privacidade",
        "Política de cookies",
        "Uso aceitável",
        "Segurança de dados",
        "Direitos autorais e remoção",
        "Aplicação",
      ]),
    },
    app: {
      title: "O app",
      links: appLinks(["Enviar", "Painel", "Favoritos", "Sala de grupo", "Lixeira", "Reportar"]),
    },
  },
};

export const zhFooter: FooterText = {
  tagline: "免费、匿名、快速的图片存储 — 加密保护、直链访问，支持网页和 Android。",
  findUs: "关注我们",
  appStoreSmall: "下载自",
  appStore: "Google Play",
  builtBy: "由 Arkynox Studio 精心打造",
  rights: "© 2026 PikDB · Arkynox. 保留所有权利。",
  backToTop: "返回顶部",
  social: {
    x: "X (Twitter) @ArkynoxTech",
    instagram: "Instagram",
    linkedin: "LinkedIn",
    github: "GitHub",
    email: "邮箱 contact@arkynox.com",
  },
  columns: {
    platforms: {
      title: "平台",
      links: [
        { title: "PicDB (应用)", link: PLAY_STORE, external: true },
        { title: "支持门户", link: "https://desk.arkynox.com", external: true },
        { title: "Kaffeine", link: "https://kaffeine.arkynox.com", external: true },
      ],
    },
    insights: {
      title: "洞察",
      links: [
        { title: "产品洞察", link: "/insights" },
        { title: "关于团队", link: "https://arkynox.com/", external: true },
      ],
    },
    resources: {
      title: "资源",
      links: [{ title: "文档", link: "/docs" }],
    },
    legal: {
      title: "法律信息",
      links: legalLinks([
        "服务条款",
        "隐私政策",
        "Cookie 政策",
        "可接受使用",
        "数据安全",
        "版权与撤下",
        "执行",
      ]),
    },
    app: {
      title: "应用",
      links: appLinks(["上传", "仪表板", "收藏夹", "群组房间", "回收站", "举报"]),
    },
  },
};

export const arFooter: FooterText = {
  tagline: "تخزين صور مجاني ومجهول وسريع — مشفّر، مع روابط مباشرة، على الويب وأندرويد.",
  findUs: "تابعنا على",
  appStoreSmall: "احصل عليه من",
  appStore: "Google Play",
  builtBy: "صُنع بعناية بواسطة Arkynox Studio",
  rights: "© 2026 PikDB · Arkynox. جميع الحقوق محفوظة.",
  backToTop: "العودة للأعلى",
  social: {
    x: "X (Twitter) @ArkynoxTech",
    instagram: "Instagram",
    linkedin: "LinkedIn",
    github: "GitHub",
    email: "البريد contact@arkynox.com",
  },
  columns: {
    platforms: {
      title: "المنصات",
      links: [
        { title: "PicDB (التطبيق)", link: PLAY_STORE, external: true },
        { title: "بوابة الدعم", link: "https://desk.arkynox.com", external: true },
        { title: "Kaffeine", link: "https://kaffeine.arkynox.com", external: true },
      ],
    },
    insights: {
      title: "رؤى",
      links: [
        { title: "رؤى المنتج", link: "/insights" },
        { title: "عن الفريق", link: "https://arkynox.com/", external: true },
      ],
    },
    resources: {
      title: "الموارد",
      links: [{ title: "التوثيق", link: "/docs" }],
    },
    legal: {
      title: "قانوني",
      links: legalLinks([
        "شروط الخدمة",
        "سياسة الخصوصية",
        "سياسة ملفات تعريف الارتباط",
        "الاستخدام المقبول",
        "أمان البيانات",
        "حقوق الطبع والإزالة",
        "الإنفاذ",
      ]),
    },
    app: {
      title: "التطبيق",
      links: appLinks(["رفع", "لوحة التحكم", "المفضلة", "غرفة المجموعة", "سلة المحذوفات", "إبلاغ"]),
    },
  },
};

export const deFooter: FooterText = {
  tagline: "Kostenloser, anonymer und schneller Bildspeicher — verschlüsselt, mit direkten Links, im Web und auf Android.",
  findUs: "finde uns auf",
  appStoreSmall: "VERFÜGBAR AUF",
  appStore: "Google Play",
  builtBy: "mit Sorgfalt erstellt von Arkynox Studio",
  rights: "© 2026 PikDB · Arkynox. Alle Rechte vorbehalten.",
  backToTop: "Nach oben",
  social: {
    x: "X (Twitter) @ArkynoxTech",
    instagram: "Instagram",
    linkedin: "LinkedIn",
    github: "GitHub",
    email: "E-Mail contact@arkynox.com",
  },
  columns: {
    platforms: {
      title: "Plattformen",
      links: [
        { title: "PicDB (App)", link: PLAY_STORE, external: true },
        { title: "Support-Portal", link: "https://desk.arkynox.com", external: true },
        { title: "Kaffeine", link: "https://kaffeine.arkynox.com", external: true },
      ],
    },
    insights: {
      title: "Einblicke",
      links: [
        { title: "Produkt-Einblicke", link: "/insights" },
        { title: "Über das Team", link: "https://arkynox.com/", external: true },
      ],
    },
    resources: {
      title: "Ressourcen",
      links: [{ title: "Dokumentation", link: "/docs" }],
    },
    legal: {
      title: "Rechtliches",
      links: legalLinks([
        "Nutzungsbedingungen",
        "Datenschutzrichtlinie",
        "Cookie-Richtlinie",
        "Akzeptable Nutzung",
        "Datensicherheit",
        "Urheberrecht & Entfernung",
        "Durchsetzung",
      ]),
    },
    app: {
      title: "Die App",
      links: appLinks(["Hochladen", "Dashboard", "Favoriten", "Gruppenraum", "Papierkorb", "Melden"]),
    },
  },
};

export const filFooter: FooterText = {
  tagline: "Libre, anonymous at mabilis na imbakan ng larawan — naka-encrypt, na may direktang link, sa web at Android.",
  findUs: "hanapin kami sa",
  appStoreSmall: "KUNIN SA",
  appStore: "Google Play",
  builtBy: "ginawa nang may pagmamahal ng Arkynox Studio",
  rights: "© 2026 PikDB · Arkynox. Lahat ng karapatan ay nakalaan.",
  backToTop: "Bumalik sa taas",
  social: {
    x: "X (Twitter) @ArkynoxTech",
    instagram: "Instagram",
    linkedin: "LinkedIn",
    github: "GitHub",
    email: "Email contact@arkynox.com",
  },
  columns: {
    platforms: {
      title: "Mga Platform",
      links: [
        { title: "PicDB (App)", link: PLAY_STORE, external: true },
        { title: "Portal ng suporta", link: "https://desk.arkynox.com", external: true },
        { title: "Kaffeine", link: "https://kaffeine.arkynox.com", external: true },
      ],
    },
    insights: {
      title: "Mga Insight",
      links: [
        { title: "Product Insights", link: "/insights" },
        { title: "Tungkol sa team", link: "https://arkynox.com/", external: true },
      ],
    },
    resources: {
      title: "Mga Resource",
      links: [{ title: "Dokumentasyon", link: "/docs" }],
    },
    legal: {
      title: "Legal",
      links: legalLinks([
        "Mga Tuntunin ng Serbisyo",
        "Patakaran sa Privacy",
        "Patakaran sa Cookies",
        "Katanggap-tanggap na Paggamit",
        "Seguridad ng Data",
        "Copyright & Pag-alis",
        "Pagpapatupad",
      ]),
    },
    app: {
      title: "Ang app",
      links: appLinks(["Mag-upload", "Dashboard", "Paborito", "Group Room", "Basurahan", "I-report"]),
    },
  },
};

export const viFooter: FooterText = {
  tagline: "Lưu trữ ảnh miễn phí, ẩn danh và nhanh chóng — mã hóa, liên kết trực tiếp, trên web và Android.",
  findUs: "tìm chúng tôi tại",
  appStoreSmall: "TẢI TRÊN",
  appStore: "Google Play",
  builtBy: "xây dựng bởi Arkynox Studio",
  rights: "© 2026 PikDB · Arkynox. Bảo lưu mọi quyền.",
  backToTop: "Lên đầu trang",
  social: {
    x: "X (Twitter) @ArkynoxTech",
    instagram: "Instagram",
    linkedin: "LinkedIn",
    github: "GitHub",
    email: "Email contact@arkynox.com",
  },
  columns: {
    platforms: {
      title: "Nền tảng",
      links: [
        { title: "PicDB (Ứng dụng)", link: PLAY_STORE, external: true },
        { title: "Cổng hỗ trợ", link: "https://desk.arkynox.com", external: true },
        { title: "Kaffeine", link: "https://kaffeine.arkynox.com", external: true },
      ],
    },
    insights: {
      title: "Thông tin chi tiết",
      links: [
        { title: "Thông tin sản phẩm", link: "/insights" },
        { title: "Về đội ngũ", link: "https://arkynox.com/", external: true },
      ],
    },
    resources: {
      title: "Tài nguyên",
      links: [{ title: "Tài liệu", link: "/docs" }],
    },
    legal: {
      title: "Pháp lý",
      links: legalLinks([
        "Điều khoản dịch vụ",
        "Chính sách quyền riêng tư",
        "Chính sách cookie",
        "Sử dụng hợp lý",
        "Bảo mật dữ liệu",
        "Bản quyền & Gỡ bỏ",
        "Thực thi",
      ]),
    },
    app: {
      title: "Ứng dụng",
      links: appLinks(["Tải lên", "Bảng điều khiển", "Yêu thích", "Phòng nhóm", "Thùng rác", "Báo cáo"]),
    },
  },
};

export const bnFooter: FooterText = {
  tagline: "মুক্ত, বেনামে এবং দ্রুত ছবি সংরক্ষণ — এনক্রিপ্টেড, সরাসরি লিঙ্ক সহ, ওয়েব ও Android-এ।",
  findUs: "আমাদের খুঁজুন",
  appStoreSmall: "এখানে পান",
  appStore: "Google Play",
  builtBy: "Arkynox Studio দ্বারা যত্ন সহকারে তৈরি",
  rights: "© 2026 PikDB · Arkynox. সর্বস্বত্ব সংরক্ষিত।",
  backToTop: "উপরে যান",
  social: {
    x: "X (Twitter) @ArkynoxTech",
    instagram: "Instagram",
    linkedin: "LinkedIn",
    github: "GitHub",
    email: "ইমেইল contact@arkynox.com",
  },
  columns: {
    platforms: {
      title: "প্ল্যাটফর্ম",
      links: [
        { title: "PicDB (অ্যাপ)", link: PLAY_STORE, external: true },
        { title: "সহায়তা পোর্টাল", link: "https://desk.arkynox.com", external: true },
        { title: "Kaffeine", link: "https://kaffeine.arkynox.com", external: true },
      ],
    },
    insights: {
      title: "অন্তর্দৃষ্টি",
      links: [
        { title: "পণ্য অন্তর্দৃষ্টি", link: "/insights" },
        { title: "দল সম্পর্কে", link: "https://arkynox.com/", external: true },
      ],
    },
    resources: {
      title: "সম্পদ",
      links: [{ title: "ডকুমেন্টেশন", link: "/docs" }],
    },
    legal: {
      title: "আইনি",
      links: legalLinks([
        "সেবার শর্তাবলী",
        "গোপনীয়তা নীতি",
        "কুকিজ নীতি",
        "গ্রহণযোগ্য ব্যবহার",
        "ডেটা সুরক্ষা",
        "কপিরাইট ও অপসারণ",
        "প্রয়োগ",
      ]),
    },
    app: {
      title: "অ্যাপ",
      links: appLinks(["আপলোড", "ড্যাশবোর্ড", "প্রিয়", "গ্রুপ রুম", "ট্র্যাশ", "রিপোর্ট"]),
    },
  },
};

export const knFooter: FooterText = {
  tagline: "ಉಚಿತ, ಅಜ್ಞಾತ ಮತ್ತು ವೇಗವಾದ ಚಿತ್ರ ಸಂಗ್ರಹಣೆ — ಎನ್‌ಕ್ರಿಪ್ಟ್‌ಡ್, ನೇರ ಲಿಂಕ್‌ಗಳೊಂದಿಗೆ, ವೆಬ್ ಮತ್ತು Android ನಲ್ಲಿ.",
  findUs: "ನಮ್ಮನ್ನು ಇಲ್ಲಿ ಹುಡುಕಿ",
  appStoreSmall: "ಇಲ್ಲಿ ಪಡೆಯಿರಿ",
  appStore: "Google Play",
  builtBy: "Arkynox Studio ವತಿಯಿಂದ ಕಾಳಜಿಯಿಂದ ನಿರ್ಮಿಸಲಾಗಿದೆ",
  rights: "© 2026 PikDB · Arkynox. ಸರ್ವ ಹಕ್ಕುಗಳನ್ನು ಕಾಯ್ದಿರಿಸಲಾಗಿದೆ.",
  backToTop: "ಮೇಲಕ್ಕೆ ಹೋಗಿ",
  social: {
    x: "X (Twitter) @ArkynoxTech",
    instagram: "Instagram",
    linkedin: "LinkedIn",
    github: "GitHub",
    email: "ಇಮೇಲ್ contact@arkynox.com",
  },
  columns: {
    platforms: {
      title: "ಪ್ಲಾಟ್‌ಫಾರ್ಮ್‌ಗಳು",
      links: [
        { title: "PicDB (ಅಪ್ಲಿಕೇಶನ್)", link: PLAY_STORE, external: true },
        { title: "ಬೆಂಬಲ ಪೋರ್ಟಲ್", link: "https://desk.arkynox.com", external: true },
        { title: "Kaffeine", link: "https://kaffeine.arkynox.com", external: true },
      ],
    },
    insights: {
      title: "ಒಳನೋಟಗಳು",
      links: [
        { title: "ಉತ್ಪನ್ನ ಒಳನೋಟಗಳು", link: "/insights" },
        { title: "ತಂಡದ ಬಗ್ಗೆ", link: "https://arkynox.com/", external: true },
      ],
    },
    resources: {
      title: "ಸಂಪನ್ಮೂಲಗಳು",
      links: [{ title: "ಡಾಕ್ಯುಮೆಂಟೇಶನ್", link: "/docs" }],
    },
    legal: {
      title: "ಕಾನೂನು",
      links: legalLinks([
        "ಸೇವಾ ಷರತ್ತುಗಳು",
        "ಗೌಪ್ಯತೆ ನೀತಿ",
        "ಕುಕೀಸ್ ನೀತಿ",
        "ಸ್ವೀಕಾರಾರ್ಹ ಬಳಕೆ",
        "ಡೇಟಾ ಭದ್ರತೆ",
        "ಕೃತಿಸ್ವಾಮ್ಯ & ತೆಗೆಯುವಿಕೆ",
        "ಜಾರಿ",
      ]),
    },
    app: {
      title: "ಅಪ್ಲಿಕೇಶನ್",
      links: appLinks(["ಅಪ್‌ಲೋಡ್", "ಡ್ಯಾಶ್‌ಬೋರ್ಡ್", "ಮೆಚ್ಚಿನವು", "ಗುಂಪು ಕೊಠಡಿ", "ಕಸದ ಬುಟ್ಟಿ", "ವರದಿ"]),
    },
  },
};

export const trFooter: FooterText = {
  tagline: "Ücretsiz, anonim ve hızlı fotoğraf depolama — şifreli, doğrudan bağlantılarla, web ve Android'de.",
  findUs: "bizi bulun",
  appStoreSmall: "ŞİMDİ İNDİR",
  appStore: "Google Play",
  builtBy: "Arkynox Studio tarafından özenle yapıldı",
  rights: "© 2026 PikDB · Arkynox. Tüm hakları saklıdır.",
  backToTop: "Başa dön",
  social: {
    x: "X (Twitter) @ArkynoxTech",
    instagram: "Instagram",
    linkedin: "LinkedIn",
    github: "GitHub",
    email: "E-posta contact@arkynox.com",
  },
  columns: {
    platforms: {
      title: "Platformlar",
      links: [
        { title: "PicDB (Uygulama)", link: PLAY_STORE, external: true },
        { title: "Destek portalı", link: "https://desk.arkynox.com", external: true },
        { title: "Kaffeine", link: "https://kaffeine.arkynox.com", external: true },
      ],
    },
    insights: {
      title: "İçgörüler",
      links: [
        { title: "Ürün içgörüleri", link: "/insights" },
        { title: "Ekip hakkında", link: "https://arkynox.com/", external: true },
      ],
    },
    resources: {
      title: "Kaynaklar",
      links: [{ title: "Belgelendirme", link: "/docs" }],
    },
    legal: {
      title: "Yasal",
      links: legalLinks([
        "Hizmet Şartları",
        "Gizlilik Politikası",
        "Çerez Politikası",
        "Kabul Edilebilir Kullanım",
        "Veri Güvenliği",
        "Telif Hakkı & Kaldırma",
        "Uygulama",
      ]),
    },
    app: {
      title: "Uygulama",
      links: appLinks(["Yükle", "Kontrol paneli", "Favoriler", "Grup odası", "Çöp kutusu", "Şikayet"]),
    },
  },
};

export const idFooter: FooterText = {
  tagline: "Penyimpanan foto gratis, anonim, dan cepat — terenkripsi, dengan tautan langsung, di web dan Android.",
  findUs: "temukan kami di",
  appStoreSmall: "UNDUH DI",
  appStore: "Google Play",
  builtBy: "dibuat dengan hati-hati oleh Arkynox Studio",
  rights: "© 2026 PikDB · Arkynox. Hak cipta dilindungi.",
  backToTop: "Kembali ke atas",
  social: {
    x: "X (Twitter) @ArkynoxTech",
    instagram: "Instagram",
    linkedin: "LinkedIn",
    github: "GitHub",
    email: "Email contact@arkynox.com",
  },
  columns: {
    platforms: {
      title: "Platform",
      links: [
        { title: "PicDB (Aplikasi)", link: PLAY_STORE, external: true },
        { title: "Portal dukungan", link: "https://desk.arkynox.com", external: true },
        { title: "Kaffeine", link: "https://kaffeine.arkynox.com", external: true },
      ],
    },
    insights: {
      title: "Wawasan",
      links: [
        { title: "Wawasan produk", link: "/insights" },
        { title: "Tentang tim", link: "https://arkynox.com/", external: true },
      ],
    },
    resources: {
      title: "Sumber daya",
      links: [{ title: "Dokumentasi", link: "/docs" }],
    },
    legal: {
      title: "Hukum",
      links: legalLinks([
        "Ketentuan Layanan",
        "Kebijakan Privasi",
        "Kebijakan Cookie",
        "Penggunaan yang Dapat Diterima",
        "Keamanan Data",
        "Hak Cipta & Penghapusan",
        "Penegakan",
      ]),
    },
    app: {
      title: "Aplikasi",
      links: appLinks(["Unggah", "Dasbor", "Favorit", "Ruang Grup", "Sampah", "Laporkan"]),
    },
  },
};

export const taFooter: FooterText = {
  tagline: "இலவச, அநாமதேய மற்றும் வேகமான பட சேமிப்பு — மறைகுறியாக்கம் செய்யப்பட்ட, நேரடி இணைப்புகளுடன், வலைத்தளம் மற்றும் Android இல்.",
  findUs: "எங்களை தேடுங்கள்",
  appStoreSmall: "பெறுங்கள்",
  appStore: "Google Play",
  builtBy: "Arkynox Studio வால் அக்கறையுடன் உருவாக்கப்பட்டது",
  rights: "© 2026 PikDB · Arkynox. அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை.",
  backToTop: "மேலே செல்ல",
  social: {
    x: "X (Twitter) @ArkynoxTech",
    instagram: "Instagram",
    linkedin: "LinkedIn",
    github: "GitHub",
    email: "மின்னஞ்சல் contact@arkynox.com",
  },
  columns: {
    platforms: {
      title: "தளங்கள்",
      links: [
        { title: "PicDB (செயலி)", link: PLAY_STORE, external: true },
        { title: "ஆதரவு போர்டல்", link: "https://desk.arkynox.com", external: true },
        { title: "Kaffeine", link: "https://kaffeine.arkynox.com", external: true },
      ],
    },
    insights: {
      title: "நுண்ணறிவுகள்",
      links: [
        { title: "தயாரிப்பு நுண்ணறிவுகள்", link: "/insights" },
        { title: "குழு பற்றி", link: "https://arkynox.com/", external: true },
      ],
    },
    resources: {
      title: "வளங்கள்",
      links: [{ title: "ஆவணப்படுத்தல்", link: "/docs" }],
    },
    legal: {
      title: "சட்ட",
      links: legalLinks([
        "சேவை விதிமுறைகள்",
        "தனியுரிமைக் கொள்கை",
        "குக்கீஸ் கொள்கை",
        "ஏற்றுக்கொள்ளக்கூடிய பயன்பாடு",
        "தரவு பாதுகாப்பு",
        "பதிப்புரிமை & அகற்றுதல்",
        "அமலாக்கம்",
      ]),
    },
    app: {
      title: "செயலி",
      links: appLinks(["பதிவேற்றம்", "டாஷ்போர்டு", "பிடித்தவை", "குழு அறை", "குப்பை", "அறிக்கை"]),
    },
  },
};

export const mrFooter: FooterText = {
  tagline: "मोफत, अनामिक आणि जलद फोटो स्टोरेज — एन्क्रिप्टेड, थेट लिंकसह, वेब आणि Android वर.",
  findUs: "आम्हाला येथे शोधा",
  appStoreSmall: "येथे मिळवा",
  appStore: "Google Play",
  builtBy: "Arkynox Studio द्वारे काळजीपूर्वक तयार केलेले",
  rights: "© 2026 PikDB · Arkynox. सर्व हक्क राखीव.",
  backToTop: "वर जा",
  social: {
    x: "X (Twitter) @ArkynoxTech",
    instagram: "Instagram",
    linkedin: "LinkedIn",
    github: "GitHub",
    email: "ईमेल contact@arkynox.com",
  },
  columns: {
    platforms: {
      title: "प्लॅटफॉर्म",
      links: [
        { title: "PicDB (अ‍ॅप)", link: PLAY_STORE, external: true },
        { title: "सहाय्य पोर्टल", link: "https://desk.arkynox.com", external: true },
        { title: "Kaffeine", link: "https://kaffeine.arkynox.com", external: true },
      ],
    },
    insights: {
      title: "अंतर्दृष्टी",
      links: [
        { title: "उत्पादन अंतर्दृष्टी", link: "/insights" },
        { title: "टीम बद्दल", link: "https://arkynox.com/", external: true },
      ],
    },
    resources: {
      title: "संसाधने",
      links: [{ title: "दस्तऐवजीकरण", link: "/docs" }],
    },
    legal: {
      title: "कायदेशीर",
      links: legalLinks([
        "सेवेच्या अटी",
        "गोपनीयता धोरण",
        "कुकीज धोरण",
        "स्वीकार्य वापर",
        "डेटा सुरक्षा",
        "कॉपीराइट आणि काढून टाकणे",
        "अंमलबजावणी",
      ]),
    },
    app: {
      title: "अ‍ॅप",
      links: appLinks(["अपलोड", "डॅशबोर्ड", "आवडी", "ग्रुप रूम", "कचरापेटी", "अहवाल"]),
    },
  },
};

export const teFooter: FooterText = {
  tagline: "ఉచిత, అజ్ఞాత మరియు వేగవంతమైన ఫోటో నిల్వ — ఎన్‌క్రిప్టెడ్, ప్రత్యక్ష లింక్‌లతో, వెబ్ మరియు Android లో.",
  findUs: "మమ్మల్ని ఇక్కడ కనుగొనండి",
  appStoreSmall: "ఇక్కడ పొందండి",
  appStore: "Google Play",
  builtBy: "Arkynox Studio ద్వారా శ్రద్ధగా రూపొందించబడింది",
  rights: "© 2026 PikDB · Arkynox. అన్ని హక్కులు కల్పించబడ్డాయి.",
  backToTop: "పైకి వెళ్ళండి",
  social: {
    x: "X (Twitter) @ArkynoxTech",
    instagram: "Instagram",
    linkedin: "LinkedIn",
    github: "GitHub",
    email: "ఇమెయిల్ contact@arkynox.com",
  },
  columns: {
    platforms: {
      title: "ప్లాట్‌ఫారమ్‌లు",
      links: [
        { title: "PicDB (యాప్)", link: PLAY_STORE, external: true },
        { title: "సపోర్ట్ పోర్టల్", link: "https://desk.arkynox.com", external: true },
        { title: "Kaffeine", link: "https://kaffeine.arkynox.com", external: true },
      ],
    },
    insights: {
      title: "అంతర్దృష్టులు",
      links: [
        { title: "ఉత్పత్తి అంతర్దృష్టులు", link: "/insights" },
        { title: "బృందం గురించి", link: "https://arkynox.com/", external: true },
      ],
    },
    resources: {
      title: "వనరులు",
      links: [{ title: "డాక్యుమెంటేషన్", link: "/docs" }],
    },
    legal: {
      title: "చట్టపరమైన",
      links: legalLinks([
        "సేవా నిబంధనలు",
        "గోప్యతా విధానం",
        "కుకీల విధానం",
        "ఆమోదయోగ్యమైన వినియోగం",
        "డేటా భద్రత",
        "కాపీరైట్ & తొలగింపు",
        "అమలు",
      ]),
    },
    app: {
      title: "యాప్",
      links: appLinks(["అప్‌లోడ్", "డాష్‌బోర్డ్", "ఇష్టమైనవి", "గ్రూప్ రూమ్", "చెత్త", "నివేదించండి"]),
    },
  },
};

export const mlFooter: FooterText = {
  tagline: "സൗജന്യ, അജ്ഞാത, വേഗതയേറിയ ഫോട്ടോ സംഭരണം — എൻക്രിപ്റ്റഡ്, നേരിട്ടുള്ള ലിങ്കുകൾ, വെബിലും Android ലും.",
  findUs: "ഞങ്ങളെ ഇവിടെ കണ്ടെത്തുക",
  appStoreSmall: "ഇവിടെ നിന്ന് ലഭ്യമാക്കുക",
  appStore: "Google Play",
  builtBy: "Arkynox Studio ശ്രദ്ധയോടെ നിർമ്മിച്ചത്",
  rights: "© 2026 PikDB · Arkynox. എല്ലാ അവകാശങ്ങളും സംരക്ഷിതം.",
  backToTop: "മുകളിലേക്ക്",
  social: {
    x: "X (Twitter) @ArkynoxTech",
    instagram: "Instagram",
    linkedin: "LinkedIn",
    github: "GitHub",
    email: "ഇമെയിൽ contact@arkynox.com",
  },
  columns: {
    platforms: {
      title: "പ്ലാറ്റ്‌ഫോമുകൾ",
      links: [
        { title: "PicDB (ആപ്പ്)", link: PLAY_STORE, external: true },
        { title: "പിന്തുണ പോർട്ടൽ", link: "https://desk.arkynox.com", external: true },
        { title: "Kaffeine", link: "https://kaffeine.arkynox.com", external: true },
      ],
    },
    insights: {
      title: "ഉൾക്കാഴ്ചകൾ",
      links: [
        { title: "ഉൽപ്പന്ന ഉൾക്കാഴ്ചകൾ", link: "/insights" },
        { title: "ടീമിനെക്കുറിച്ച്", link: "https://arkynox.com/", external: true },
      ],
    },
    resources: {
      title: "വിഭവങ്ങൾ",
      links: [{ title: "ഡോക്യുമെന്റേഷൻ", link: "/docs" }],
    },
    legal: {
      title: "നിയമപരം",
      links: legalLinks([
        "സേവന നിബന്ധനകൾ",
        "സ്വകാര്യതാ നയം",
        "കുക്കീസ് നയം",
        "അനുവദനീയമായ ഉപയോഗം",
        "ഡാറ്റ സുരക്ഷ",
        "പകർപ്പവകാശവും നീക്കം ചെയ്യലും",
        "നടപ്പാക്കൽ",
      ]),
    },
    app: {
      title: "ആപ്പ്",
      links: appLinks(["അപ്‌ലോഡ്", "ഡാഷ്‌ബോർഡ്", "പ്രിയപ്പെട്ടവ", "ഗ്രൂപ്പ് റൂം", "ചവറ്റുകുട്ട", "റിപ്പോർട്ട്"]),
    },
  },
};

export const guFooter: FooterText = {
  tagline: "મફત, અજ્ઞાત અને ઝડપી ફોટો સ્ટોરેજ — એન્ક્રિપ્ટેડ, ડાયરેક્ટ લિંક સાથે, વેબ અને Android પર.",
  findUs: "અમને અહીં શોધો",
  appStoreSmall: "અહીં મેળવો",
  appStore: "Google Play",
  builtBy: "Arkynox Studio દ્વારા કાળજીપૂર્વક બનાવવામાં આવ્યું",
  rights: "© 2026 PikDB · Arkynox. સર્વ હકો સુરક્ષિત.",
  backToTop: "ટોચ પર પાછા જાઓ",
  social: {
    x: "X (Twitter) @ArkynoxTech",
    instagram: "Instagram",
    linkedin: "LinkedIn",
    github: "GitHub",
    email: "ઈમેલ contact@arkynox.com",
  },
  columns: {
    platforms: {
      title: "પ્લેટફોર્મ",
      links: [
        { title: "PicDB (એપ્લિકેશન)", link: PLAY_STORE, external: true },
        { title: "સપોર્ટ પોર્ટલ", link: "https://desk.arkynox.com", external: true },
        { title: "Kaffeine", link: "https://kaffeine.arkynox.com", external: true },
      ],
    },
    insights: {
      title: "ઇનસાઇટ્સ",
      links: [
        { title: "ઉત્પાદન ઇનસાઇટ્સ", link: "/insights" },
        { title: "ટીમ વિશે", link: "https://arkynox.com/", external: true },
      ],
    },
    resources: {
      title: "સંસાધનો",
      links: [{ title: "દસ્તાવેજીકરણ", link: "/docs" }],
    },
    legal: {
      title: "કાનૂની",
      links: legalLinks([
        "સેવાની શરતો",
        "ગોપનીયતા નીતિ",
        "કૂકીઝ નીતિ",
        "સ્વીકાર્ય ઉપયોગ",
        "ડેટા સુરક્ષા",
        "કોપીરાઇટ અને દૂર કરવું",
        "અમલીકરણ",
      ]),
    },
    app: {
      title: "એપ્લિકેશન",
      links: appLinks(["અપલોડ", "ડેશબોર્ડ", "મનપસંદ", "ગ્રુપ રૂમ", "ટ્રેશ", "રિપોર્ટ"]),
    },
  },
};

export const paFooter: FooterText = {
  tagline: "ਮੁਫ਼ਤ, ਅਗਿਆਤ ਅਤੇ ਤੇਜ਼ ਫੋਟੋ ਸਟੋਰੇਜ — ਐਨਕ੍ਰਿਪਟਡ, ਸਿੱਧੇ ਲਿੰਕ ਨਾਲ, ਵੈੱਬ ਅਤੇ Android ਤੇ।",
  findUs: "ਸਾਨੂੰ ਇੱਥੇ ਲੱਭੋ",
  appStoreSmall: "ਇੱਥੋਂ ਲਓ",
  appStore: "Google Play",
  builtBy: "Arkynox Studio ਵੱਲੋਂ ਧਿਆਨ ਨਾਲ ਬਣਾਇਆ ਗਿਆ",
  rights: "© 2026 PikDB · Arkynox. ਸਾਰੇ ਹਕ ਰਾਖਵੇਂ ਹਨ।",
  backToTop: "ਉੱਪਰ ਜਾਓ",
  social: {
    x: "X (Twitter) @ArkynoxTech",
    instagram: "Instagram",
    linkedin: "LinkedIn",
    github: "GitHub",
    email: "ਈਮੇਲ contact@arkynox.com",
  },
  columns: {
    platforms: {
      title: "ਪਲੇਟਫਾਰਮ",
      links: [
        { title: "PicDB (ਐਪ)", link: PLAY_STORE, external: true },
        { title: "ਸਹਾਇਤਾ ਪੋਰਟਲ", link: "https://desk.arkynox.com", external: true },
        { title: "Kaffeine", link: "https://kaffeine.arkynox.com", external: true },
      ],
    },
    insights: {
      title: "ਜਾਣਕਾਰੀ",
      links: [
        { title: "ਉਤਪਾਦ ਜਾਣਕਾਰੀ", link: "/insights" },
        { title: "ਟੀਮ ਬਾਰੇ", link: "https://arkynox.com/", external: true },
      ],
    },
    resources: {
      title: "ਸਰੋਤ",
      links: [{ title: "ਦਸਤਾਵੇਜ਼ੀਕਰਨ", link: "/docs" }],
    },
    legal: {
      title: "ਕਨੂੰਨੀ",
      links: legalLinks([
        "ਸੇਵਾ ਦੀਆਂ ਸ਼ਰਤਾਂ",
        "ਗੋਪਨੀਯਤਾ ਨੀਤੀ",
        "ਕੂਕੀਜ਼ ਨੀਤੀ",
        "ਸਵੀਕਾਰਯੋਗ ਵਰਤੋਂ",
        "ਡਾਟਾ ਸੁਰੱਖਿਆ",
        "ਕਾਪੀਰਾਈਟ ਅਤੇ ਹਟਾਉਣਾ",
        "ਅਮਲ",
      ]),
    },
    app: {
      title: "ਐਪ",
      links: appLinks(["ਅਪਲੋਡ", "ਡੈਸ਼ਬੋਰਡ", "ਮਨਪਸੰਦ", "ਗਰੁੱਪ ਰੂਮ", "ਰੱਦੀ", "ਰਿਪੋਰਟ"]),
    },
  },
};

export const haFooter: FooterText = {
  tagline: "Adi na hoto kyauta, ba a sani ba da sauri — ɗanɗanannen, tare da madaidaicin hanyar, a yanar gizo da Android.",
  findUs: "nemo mu a",
  appStoreSmall: "SAMO A",
  appStore: "Google Play",
  builtBy: "Arkynox Studio ya gina da kula",
  rights: "© 2026 PikDB · Arkynox. An kiyaye duk haƙƙoƙi.",
  backToTop: "Komawa sama",
  social: {
    x: "X (Twitter) @ArkynoxTech",
    instagram: "Instagram",
    linkedin: "LinkedIn",
    github: "GitHub",
    email: "Imel contact@arkynox.com",
  },
  columns: {
    platforms: {
      title: "Dandamali",
      links: [
        { title: "PicDB (App)", link: PLAY_STORE, external: true },
        { title: "Shafin tallafi", link: "https://desk.arkynox.com", external: true },
        { title: "Kaffeine", link: "https://kaffeine.arkynox.com", external: true },
      ],
    },
    insights: {
      title: "Hasashe",
      links: [
        { title: "Hasashen samfur", link: "/insights" },
        { title: "Game da ƙungiya", link: "https://arkynox.com/", external: true },
      ],
    },
    resources: {
      title: "Albarkatu",
      links: [{ title: "Takardun bayanai", link: "/docs" }],
    },
    legal: {
      title: "Shari'a",
      links: legalLinks([
        "Sharuɗɗan Sabis",
        "Manufar Sirri",
        "Manufar Cookies",
        "Amfani da Aka Karɓa",
        "Tsaron Bayanai",
        "Hakkokin Mallaka & Cirewa",
        "Tilastawa",
      ]),
    },
    app: {
      title: "App ɗin",
      links: appLinks(["Loda", "Dashboard", "Abubuwan da ake so", "Dakin ƙungiya", "Sharar gida", "Rahoto"]),
    },
  },
};

export const yoFooter: FooterText = {
  tagline: "Ìpamọ́ àwòrán ọ̀fẹ́, àìmọ̀ àti yára — tí a ti pa kóòdù, pẹ̀lú ìtọ́kasẹ̀ tààrà, lórí wẹ́ẹ̀bù àti Android.",
  findUs: "wá wa ní",
  appStoreSmall: "GBA NÍ",
  appStore: "Google Play",
  builtBy: "Arkynox Studio kọ pẹ̀lú àbójútó",
  rights: "© 2026 PikDB · Arkynox. Gbogbo ẹ̀tọ́ ni a fi pamọ́.",
  backToTop: "Padà sí òkè",
  social: {
    x: "X (Twitter) @ArkynoxTech",
    instagram: "Instagram",
    linkedin: "LinkedIn",
    github: "GitHub",
    email: "Ímeèlì contact@arkynox.com",
  },
  columns: {
    platforms: {
      title: "Àwọn Pẹpẹ",
      links: [
        { title: "PicDB (App)", link: PLAY_STORE, external: true },
        { title: "Ojú-ewé ìtìlẹ́yìn", link: "https://desk.arkynox.com", external: true },
        { title: "Kaffeine", link: "https://kaffeine.arkynox.com", external: true },
      ],
    },
    insights: {
      title: "Àwọn Òye",
      links: [
        { title: "Òye ọjà", link: "/insights" },
        { title: "Nípa ẹgbẹ́", link: "https://arkynox.com/", external: true },
      ],
    },
    resources: {
      title: "Àwọn Ohun èlò",
      links: [{ title: "Iwe àlàyé", link: "/docs" }],
    },
    legal: {
      title: "Òfin",
      links: legalLinks([
        "Àwọn Ófin Iṣẹ́",
        "Ìlànà Ìpamọ́",
        "Ìlànà Cookies",
        "Lílo Tí A Gbà",
        "Ààbò Dátà",
        "Ìtọ́jú-ẹ̀tọ́ & Yíyọ",
        "Ìmúṣe",
      ]),
    },
    app: {
      title: "App náà",
      links: appLinks(["Fi síi", "Dashboard", "Àwọn àyànmọ́", "Yàrá ẹgbẹ́", "Ìdọ̀tí", "Ìjábọ̀"]),
    },
  },
};

export const igFooter: FooterText = {
  tagline: "Nchekwa foto n'efu, n'ime onye amaghị na ngwa ngwa — encrypted, na njikọ ozugbo, na web na Android.",
  findUs: "chọta anyị na",
  appStoreSmall: "Nweta na",
  appStore: "Google Play",
  builtBy: "Arkynox Studio rụrụ n'ịhụnanya",
  rights: "© 2026 PikDB · Arkynox. E jikwara ikike niile.",
  backToTop: "Laghachi n'elu",
  social: {
    x: "X (Twitter) @ArkynoxTech",
    instagram: "Instagram",
    linkedin: "LinkedIn",
    github: "GitHub",
    email: "Email contact@arkynox.com",
  },
  columns: {
    platforms: {
      title: "Ndị ikpo okwu",
      links: [
        { title: "PicDB (Ngwa)", link: PLAY_STORE, external: true },
        { title: "Ọnụ ụzọ nkwado", link: "https://desk.arkynox.com", external: true },
        { title: "Kaffeine", link: "https://kaffeine.arkynox.com", external: true },
      ],
    },
    insights: {
      title: "Nghọta",
      links: [
        { title: "Nghọta ngwaahịa", link: "/insights" },
        { title: "Banyere otu", link: "https://arkynox.com/", external: true },
      ],
    },
    resources: {
      title: "Ihe onwunwe",
      links: [{ title: "Akwụkwọ", link: "/docs" }],
    },
    legal: {
      title: "Iwu",
      links: legalLinks([
        "Usoro Ọrụ",
        "Amụma Nzuzo",
        "Amụma Cookies",
        "Ojiji A Nabatara",
        "Nchekwa Data",
        "Ikike obibi akwụkwọ & Mwepụ",
        "Mmejuputa",
      ]),
    },
    app: {
      title: "Ngwa ahụ",
      links: appLinks(["Bulite", "Dashboard", "Ihe ndị amasịrị", "Ime ụlọ otu", "Ahịhịa", "Mkpesa"]),
    },
  },
};

export const mkFooter: FooterText = {
  tagline: "Бесплатно, анонимно и брзо складирање фотографии — шифрирано, со директни врски, на веб и Android.",
  findUs: "пронајдете нè на",
  appStoreSmall: "ПРЕЗЕМЕТЕ НА",
  appStore: "Google Play",
  builtBy: "изработено со грижа од Arkynox Studio",
  rights: "© 2026 PikDB · Arkynox. Сите права се задржани.",
  backToTop: "Назад на врв",
  social: {
    x: "X (Twitter) @ArkynoxTech",
    instagram: "Instagram",
    linkedin: "LinkedIn",
    github: "GitHub",
    email: "Е-пошта contact@arkynox.com",
  },
  columns: {
    platforms: {
      title: "Платформи",
      links: [
        { title: "PicDB (Апликација)", link: PLAY_STORE, external: true },
        { title: "Портал за поддршка", link: "https://desk.arkynox.com", external: true },
        { title: "Kaffeine", link: "https://kaffeine.arkynox.com", external: true },
      ],
    },
    insights: {
      title: "Увиди",
      links: [
        { title: "Увиди за производот", link: "/insights" },
        { title: "За тимот", link: "https://arkynox.com/", external: true },
      ],
    },
    resources: {
      title: "Ресурси",
      links: [{ title: "Документација", link: "/docs" }],
    },
    legal: {
      title: "Правно",
      links: legalLinks([
        "Услови за користење",
        "Политика за приватност",
        "Политика за колачиња",
        "Прифатлива употреба",
        "Безбедност на податоци",
        "Авторски права и отстранување",
        "Спроведување",
      ]),
    },
    app: {
      title: "Апликацијата",
      links: appLinks(["Качи", "Контролна табла", "Омилени", "Групна соба", "Корпа", "Пријави"]),
    },
  },
};

export const sqFooter: FooterText = {
  tagline: "Ruajtje fotosh falas, anonime dhe e shpejtë — e koduar, me lidhje të drejtpërdrejta, në ueb dhe Android.",
  findUs: "na gjeni në",
  appStoreSmall: "MERRNI NË",
  appStore: "Google Play",
  builtBy: "krijuar me kujdes nga Arkynox Studio",
  rights: "© 2026 PikDB · Arkynox. Të gjitha të drejtat e rezervuara.",
  backToTop: "Kthehu lart",
  social: {
    x: "X (Twitter) @ArkynoxTech",
    instagram: "Instagram",
    linkedin: "LinkedIn",
    github: "GitHub",
    email: "Email contact@arkynox.com",
  },
  columns: {
    platforms: {
      title: "Platforma",
      links: [
        { title: "PicDB (Aplikacioni)", link: PLAY_STORE, external: true },
        { title: "Portali i mbështetjes", link: "https://desk.arkynox.com", external: true },
        { title: "Kaffeine", link: "https://kaffeine.arkynox.com", external: true },
      ],
    },
    insights: {
      title: "Vlerësime",
      links: [
        { title: "Vlerësime të produktit", link: "/insights" },
        { title: "Rreth ekipit", link: "https://arkynox.com/", external: true },
      ],
    },
    resources: {
      title: "Burime",
      links: [{ title: "Dokumentacioni", link: "/docs" }],
    },
    legal: {
      title: "Ligjore",
      links: legalLinks([
        "Kushtet e Shërbimit",
        "Politika e Privatësisë",
        "Politika e Cookies",
        "Përdorimi i Pranueshëm",
        "Siguria e të Dhënave",
        "Të Drejtat e Autorit & Heqja",
        "Zbatimi",
      ]),
    },
    app: {
      title: "Aplikacioni",
      links: appLinks(["Ngarko", "Paneli", "Të preferuara", "Dhoma e grupit", "Koshi", "Raporto"]),
    },
  },
};

export const urFooter: FooterText = {
  tagline: "مفت، گمنام اور تیز تصویر اسٹوریج — خفیہ کردہ، براہ راست لنکس کے ساتھ، ویب اور Android پر۔",
  findUs: "ہمیں یہاں تلاش کریں",
  appStoreSmall: "یہاں سے حاصل کریں",
  appStore: "Google Play",
  builtBy: "Arkynox Studio نے محبت سے بنایا",
  rights: "© 2026 PikDB · Arkynox. جملہ حقوق محفوظ ہیں۔",
  backToTop: "اوپر جائیں",
  social: {
    x: "X (Twitter) @ArkynoxTech",
    instagram: "Instagram",
    linkedin: "LinkedIn",
    github: "GitHub",
    email: "ای میل contact@arkynox.com",
  },
  columns: {
    platforms: {
      title: "پلیٹ فارم",
      links: [
        { title: "PicDB (ایپ)", link: PLAY_STORE, external: true },
        { title: "سپورٹ پورٹل", link: "https://desk.arkynox.com", external: true },
        { title: "Kaffeine", link: "https://kaffeine.arkynox.com", external: true },
      ],
    },
    insights: {
      title: "جائزے",
      links: [
        { title: "پروڈکٹ کے جائزے", link: "/insights" },
        { title: "ٹیم کے بارے میں", link: "https://arkynox.com/", external: true },
      ],
    },
    resources: {
      title: "وسائل",
      links: [{ title: "دستاویزات", link: "/docs" }],
    },
    legal: {
      title: "قانونی",
      links: legalLinks([
        "سروس کی شرائط",
        "رازداری کی پالیسی",
        "کوکیز کی پالیسی",
        "قابل قبول استعمال",
        "ڈیٹا کی حفاظت",
        "کاپی رائٹ اور ہٹانا",
        "نفاذ",
      ]),
    },
    app: {
      title: "ایپ",
      links: appLinks(["اپ لوڈ", "ڈیش بورڈ", "پسندیدہ", "گروپ روم", "ردی", "رپورٹ"]),
    },
  },
};

export const faFooter: FooterText = {
  tagline: "ذخیره‌سازی عکس رایگان، ناشناس و سریع — رمزگذاری‌شده، با لینک مستقیم، در وب و اندروید.",
  findUs: "ما را پیدا کنید در",
  appStoreSmall: "دریافت از",
  appStore: "Google Play",
  builtBy: "ساخته‌شده با دقت توسط Arkynox Studio",
  rights: "© 2026 PikDB · Arkynox. تمامی حقوق محفوظ است.",
  backToTop: "بازگشت به بالا",
  social: {
    x: "X (Twitter) @ArkynoxTech",
    instagram: "Instagram",
    linkedin: "LinkedIn",
    github: "GitHub",
    email: "ایمیل contact@arkynox.com",
  },
  columns: {
    platforms: {
      title: "پلتفرم‌ها",
      links: [
        { title: "PicDB (اپلیکیشن)", link: PLAY_STORE, external: true },
        { title: "پورتال پشتیبانی", link: "https://desk.arkynox.com", external: true },
        { title: "Kaffeine", link: "https://kaffeine.arkynox.com", external: true },
      ],
    },
    insights: {
      title: "بینش‌ها",
      links: [
        { title: "بینش محصول", link: "/insights" },
        { title: "درباره تیم", link: "https://arkynox.com/", external: true },
      ],
    },
    resources: {
      title: "منابع",
      links: [{ title: "مستندات", link: "/docs" }],
    },
    legal: {
      title: "حقوقی",
      links: legalLinks([
        "شرایط خدمات",
        "سیاست حریم خصوصی",
        "سیاست کوکی‌ها",
        "استفاده مجاز",
        "امنیت داده‌ها",
        "حق نشر و حذف",
        "اجرا",
      ]),
    },
    app: {
      title: "اپلیکیشن",
      links: appLinks(["بارگذاری", "داشبورد", "علاقه‌مندی‌ها", "اتاق گروه", "سطل زباله", "گزارش"]),
    },
  },
};

export const heFooter: FooterText = {
  tagline: "אחסון תמונות חינמי, אנונימי ומהיר — מוצפן, עם קישורים ישירים, ברשת וב-Android.",
  findUs: "מצאו אותנו ב",
  appStoreSmall: "הורידו ב",
  appStore: "Google Play",
  builtBy: "נבנה באהבה על ידי Arkynox Studio",
  rights: "© 2026 PikDB · Arkynox. כל הזכויות שמורות.",
  backToTop: "חזרה למעלה",
  social: {
    x: "X (Twitter) @ArkynoxTech",
    instagram: "Instagram",
    linkedin: "LinkedIn",
    github: "GitHub",
    email: "אימייל contact@arkynox.com",
  },
  columns: {
    platforms: {
      title: "פלטפורמות",
      links: [
        { title: "PicDB (אפליקציה)", link: PLAY_STORE, external: true },
        { title: "פורטל תמיכה", link: "https://desk.arkynox.com", external: true },
        { title: "Kaffeine", link: "https://kaffeine.arkynox.com", external: true },
      ],
    },
    insights: {
      title: "תובנות",
      links: [
        { title: "תובנות מוצר", link: "/insights" },
        { title: "על הצוות", link: "https://arkynox.com/", external: true },
      ],
    },
    resources: {
      title: "משאבים",
      links: [{ title: "תיעוד", link: "/docs" }],
    },
    legal: {
      title: "משפטי",
      links: legalLinks([
        "תנאי שירות",
        "מדיניות פרטיות",
        "מדיניות עוגיות",
        "שימוש מקובל",
        "אבטחת מידע",
        "זכויות יוצרים והסרה",
        "אכיפה",
      ]),
    },
    app: {
      title: "האפליקציה",
      links: appLinks(["העלאה", "לוח בקרה", "מועדפים", "חדר קבוצתי", "סל מחזור", "דיווח"]),
    },
  },
};

export const nlFooter: FooterText = {
  tagline: "Gratis, anonieme en snelle foto-opslag — versleuteld, met directe links, op web en Android.",
  findUs: "vind ons op",
  appStoreSmall: "DOWNLOAD OP",
  appStore: "Google Play",
  builtBy: "met zorg gemaakt door Arkynox Studio",
  rights: "© 2026 PikDB · Arkynox. Alle rechten voorbehouden.",
  backToTop: "Terug naar boven",
  social: {
    x: "X (Twitter) @ArkynoxTech",
    instagram: "Instagram",
    linkedin: "LinkedIn",
    github: "GitHub",
    email: "E-mail contact@arkynox.com",
  },
  columns: {
    platforms: {
      title: "Platformen",
      links: [
        { title: "PicDB (App)", link: PLAY_STORE, external: true },
        { title: "Supportportaal", link: "https://desk.arkynox.com", external: true },
        { title: "Kaffeine", link: "https://kaffeine.arkynox.com", external: true },
      ],
    },
    insights: {
      title: "Inzichten",
      links: [
        { title: "Productinzichten", link: "/insights" },
        { title: "Over het team", link: "https://arkynox.com/", external: true },
      ],
    },
    resources: {
      title: "Bronnen",
      links: [{ title: "Documentatie", link: "/docs" }],
    },
    legal: {
      title: "Juridisch",
      links: legalLinks([
        "Servicevoorwaarden",
        "Privacybeleid",
        "Cookiebeleid",
        "Acceptabel gebruik",
        "Gegevensbeveiliging",
        "Auteursrecht & verwijdering",
        "Handhaving",
      ]),
    },
    app: {
      title: "De app",
      links: appLinks(["Uploaden", "Dashboard", "Favorieten", "Groepsruimte", "Prullenbak", "Melden"]),
    },
  },
};

export const fiFooter: FooterText = {
  tagline: "Ilmainen, anonyymi ja nopea kuvien tallennus — salattu, suorilla linkeillä, verkossa ja Androidissa.",
  findUs: "löydä meidät",
  appStoreSmall: "LATAA",
  appStore: "Google Play",
  builtBy: "huolella tehty Arkynox Studion toimesta",
  rights: "© 2026 PikDB · Arkynox. Kaikki oikeudet pidätetään.",
  backToTop: "Takaisin ylös",
  social: {
    x: "X (Twitter) @ArkynoxTech",
    instagram: "Instagram",
    linkedin: "LinkedIn",
    github: "GitHub",
    email: "Sähköposti contact@arkynox.com",
  },
  columns: {
    platforms: {
      title: "Alustat",
      links: [
        { title: "PicDB (Sovellus)", link: PLAY_STORE, external: true },
        { title: "Tukiportaali", link: "https://desk.arkynox.com", external: true },
        { title: "Kaffeine", link: "https://kaffeine.arkynox.com", external: true },
      ],
    },
    insights: {
      title: "Oivallukset",
      links: [
        { title: "Tuoteoivallukset", link: "/insights" },
        { title: "Tietoa tiimistä", link: "https://arkynox.com/", external: true },
      ],
    },
    resources: {
      title: "Resurssit",
      links: [{ title: "Dokumentaatio", link: "/docs" }],
    },
    legal: {
      title: "Lakitiedot",
      links: legalLinks([
        "Käyttöehdot",
        "Tietosuojakäytäntö",
        "Evästekäytäntö",
        "Hyväksyttävä käyttö",
        "Tietoturva",
        "Tekijänoikeudet & poistaminen",
        "Täytäntöönpano",
      ]),
    },
    app: {
      title: "Sovellus",
      links: appLinks(["Lataa", "Kojelauta", "Suosikit", "Ryhmähuone", "Roskakori", "Ilmoita"]),
    },
  },
};

export const itFooter: FooterText = {
  tagline: "Archivio foto gratuito, anonimo e veloce — crittografato, con link diretti, su web e Android.",
  findUs: "trovaci su",
  appStoreSmall: "SCARICA DA",
  appStore: "Google Play",
  builtBy: "realizzato con cura da Arkynox Studio",
  rights: "© 2026 PikDB · Arkynox. Tutti i diritti riservati.",
  backToTop: "Torna in cima",
  social: {
    x: "X (Twitter) @ArkynoxTech",
    instagram: "Instagram",
    linkedin: "LinkedIn",
    github: "GitHub",
    email: "Email contact@arkynox.com",
  },
  columns: {
    platforms: {
      title: "Piattaforme",
      links: [
        { title: "PicDB (App)", link: PLAY_STORE, external: true },
        { title: "Portale di supporto", link: "https://desk.arkynox.com", external: true },
        { title: "Kaffeine", link: "https://kaffeine.arkynox.com", external: true },
      ],
    },
    insights: {
      title: "Approfondimenti",
      links: [
        { title: "Approfondimenti prodotto", link: "/insights" },
        { title: "Info sul team", link: "https://arkynox.com/", external: true },
      ],
    },
    resources: {
      title: "Risorse",
      links: [{ title: "Documentazione", link: "/docs" }],
    },
    legal: {
      title: "Legale",
      links: legalLinks([
        "Termini di servizio",
        "Informativa sulla privacy",
        "Informativa sui cookie",
        "Uso accettabile",
        "Sicurezza dei dati",
        "Copyright e rimozione",
        "Applicazione",
      ]),
    },
    app: {
      title: "L'app",
      links: appLinks(["Carica", "Dashboard", "Preferiti", "Stanza di gruppo", "Cestino", "Segnala"]),
    },
  },
};

export const frFooter: FooterText = {
  tagline: "Stockage de photos gratuit, anonyme et rapide — chiffré, avec liens directs, sur le web et Android.",
  findUs: "retrouvez-nous sur",
  appStoreSmall: "TÉLÉCHARGER SUR",
  appStore: "Google Play",
  builtBy: "conçu avec soin par Arkynox Studio",
  rights: "© 2026 PikDB · Arkynox. Tous droits réservés.",
  backToTop: "Retour en haut",
  social: {
    x: "X (Twitter) @ArkynoxTech",
    instagram: "Instagram",
    linkedin: "LinkedIn",
    github: "GitHub",
    email: "E-mail contact@arkynox.com",
  },
  columns: {
    platforms: {
      title: "Plateformes",
      links: [
        { title: "PicDB (App)", link: PLAY_STORE, external: true },
        { title: "Portail d'assistance", link: "https://desk.arkynox.com", external: true },
        { title: "Kaffeine", link: "https://kaffeine.arkynox.com", external: true },
      ],
    },
    insights: {
      title: "Aperçus",
      links: [
        { title: "Aperçus produit", link: "/insights" },
        { title: "À propos de l'équipe", link: "https://arkynox.com/", external: true },
      ],
    },
    resources: {
      title: "Ressources",
      links: [{ title: "Documentation", link: "/docs" }],
    },
    legal: {
      title: "Mentions légales",
      links: legalLinks([
        "Conditions d'utilisation",
        "Politique de confidentialité",
        "Politique de cookies",
        "Utilisation acceptable",
        "Sécurité des données",
        "Droits d'auteur et retrait",
        "Application",
      ]),
    },
    app: {
      title: "L'application",
      links: appLinks(["Importer", "Tableau de bord", "Favoris", "Salle de groupe", "Corbeille", "Signaler"]),
    },
  },
};

export const msFooter: FooterText = {
  tagline: "Storan foto percuma, tanpa nama dan pantas — disulitkan, dengan pautan langsung, di web dan Android.",
  findUs: "cari kami di",
  appStoreSmall: "MUAT TURUN DI",
  appStore: "Google Play",
  builtBy: "dibina dengan teliti oleh Arkynox Studio",
  rights: "© 2026 PikDB · Arkynox. Hak cipta terpelihara.",
  backToTop: "Kembali ke atas",
  social: {
    x: "X (Twitter) @ArkynoxTech",
    instagram: "Instagram",
    linkedin: "LinkedIn",
    github: "GitHub",
    email: "E-mel contact@arkynox.com",
  },
  columns: {
    platforms: {
      title: "Platform",
      links: [
        { title: "PicDB (Aplikasi)", link: PLAY_STORE, external: true },
        { title: "Portal sokongan", link: "https://desk.arkynox.com", external: true },
        { title: "Kaffeine", link: "https://kaffeine.arkynox.com", external: true },
      ],
    },
    insights: {
      title: "Wawasan",
      links: [
        { title: "Wawasan produk", link: "/insights" },
        { title: "Tentang pasukan", link: "https://arkynox.com/", external: true },
      ],
    },
    resources: {
      title: "Sumber",
      links: [{ title: "Dokumentasi", link: "/docs" }],
    },
    legal: {
      title: "Undang-undang",
      links: legalLinks([
        "Terma Perkhidmatan",
        "Dasar Privasi",
        "Dasar Kuki",
        "Penggunaan yang Dibenarkan",
        "Keselamatan Data",
        "Hak Cipta & Penghapusan",
        "Penguatkuasaan",
      ]),
    },
    app: {
      title: "Aplikasi",
      links: appLinks(["Muat naik", "Papan pemuka", "Kegemaran", "Bilik kumpulan", "Sampah", "Laporkan"]),
    },
  },
};

export const thFooter: FooterText = {
  tagline: "พื้นที่จัดเก็บรูปภาพฟรี ไม่ระบุชื่อ และรวดเร็ว — เข้ารหัส พร้อมลิงก์ตรง บนเว็บและ Android",
  findUs: "ติดตามเราได้ที่",
  appStoreSmall: "ดาวน์โหลดที่",
  appStore: "Google Play",
  builtBy: "สร้างด้วยความใส่ใจโดย Arkynox Studio",
  rights: "© 2026 PikDB · Arkynox. สงวนลิขสิทธิ์",
  backToTop: "กลับขึ้นไปข้างบน",
  social: {
    x: "X (Twitter) @ArkynoxTech",
    instagram: "Instagram",
    linkedin: "LinkedIn",
    github: "GitHub",
    email: "อีเมล contact@arkynox.com",
  },
  columns: {
    platforms: {
      title: "แพลตฟอร์ม",
      links: [
        { title: "PicDB (แอป)", link: PLAY_STORE, external: true },
        { title: "พอร์ทัลสนับสนุน", link: "https://desk.arkynox.com", external: true },
        { title: "Kaffeine", link: "https://kaffeine.arkynox.com", external: true },
      ],
    },
    insights: {
      title: "ข้อมูลเชิงลึก",
      links: [
        { title: "ข้อมูลเชิงลึกผลิตภัณฑ์", link: "/insights" },
        { title: "เกี่ยวกับทีม", link: "https://arkynox.com/", external: true },
      ],
    },
    resources: {
      title: "ทรัพยากร",
      links: [{ title: "เอกสาร", link: "/docs" }],
    },
    legal: {
      title: "กฎหมาย",
      links: legalLinks([
        "ข้อกำหนดการให้บริการ",
        "นโยบายความเป็นส่วนตัว",
        "นโยบายคุกกี้",
        "การใช้งานที่ยอมรับได้",
        "ความปลอดภัยของข้อมูล",
        "ลิขสิทธิ์และการลบ",
        "การบังคับใช้",
      ]),
    },
    app: {
      title: "แอป",
      links: appLinks(["อัปโหลด", "แดชบอร์ด", "รายการโปรด", "ห้องกลุ่ม", "ถังขยะ", "รายงาน"]),
    },
  },
};

export const siFooter: FooterText = {
  tagline: "නොමිලේ, අනාමික සහ වේගවත් ඡායාරූප ගබඩාව — සංකේතාත්මක, සෘජු සබැඳි සමඟ, වෙබ් සහ Android හි.",
  findUs: "අපව සොයන්න",
  appStoreSmall: "ලබා ගන්න",
  appStore: "Google Play",
  builtBy: "Arkynox Studio විසින් සැලකිල්ලෙන් නිර්මාණය කරන ලද",
  rights: "© 2026 PikDB · Arkynox. සියලු හිමිකම් ඇවිරිණි.",
  backToTop: "ඉහළට යන්න",
  social: {
    x: "X (Twitter) @ArkynoxTech",
    instagram: "Instagram",
    linkedin: "LinkedIn",
    github: "GitHub",
    email: "ඊමේල් contact@arkynox.com",
  },
  columns: {
    platforms: {
      title: "වේදිකා",
      links: [
        { title: "PicDB (යෙදුම)", link: PLAY_STORE, external: true },
        { title: "සහාය පෝටලය", link: "https://desk.arkynox.com", external: true },
        { title: "Kaffeine", link: "https://kaffeine.arkynox.com", external: true },
      ],
    },
    insights: {
      title: "අවබෝධය",
      links: [
        { title: "නිෂ්පාදන අවබෝධය", link: "/insights" },
        { title: "කණ්ඩායම ගැන", link: "https://arkynox.com/", external: true },
      ],
    },
    resources: {
      title: "සම්පත්",
      links: [{ title: "ලේඛනගත කිරීම", link: "/docs" }],
    },
    legal: {
      title: "නෛතික",
      links: legalLinks([
        "සේවා කොන්දේසි",
        "රහස්‍යතා ප්‍රතිපත්තිය",
        "කුකීස් ප්‍රතිපත්තිය",
        "පිළිගත හැකි භාවිතය",
        "දත්ත ආරක්ෂාව",
        "ප්‍රකාශන හිමිය සහ ඉවත් කිරීම",
        "ක්‍රියාත්මක කිරීම",
      ]),
    },
    app: {
      title: "යෙදුම",
      links: appLinks(["උඩුගත කරන්න", "උපකරණ පුවරුව", "ප්‍රියතම", "සමූහ කාමරය", "අපද්‍රව්‍ය", "වාර්තා කරන්න"]),
    },
  },
};

export const footerTextMap: Record<Lang, FooterText> = {
  en: enFooter,
  es: esFooter,
  ru: ruFooter,
  hi: hiFooter,
  ja: jaFooter,
  pt: ptFooter,
  zh: zhFooter,
  ar: arFooter,
  de: deFooter,
  fil: filFooter,
  vi: viFooter,
  bn: bnFooter,
  kn: knFooter,
  tr: trFooter,
  id: idFooter,
  ta: taFooter,
  mr: mrFooter,
  te: teFooter,
  ml: mlFooter,
  gu: guFooter,
  pa: paFooter,
  ha: haFooter,
  yo: yoFooter,
  ig: igFooter,
  mk: mkFooter,
  sq: sqFooter,
  ur: urFooter,
  fa: faFooter,
  he: heFooter,
  nl: nlFooter,
  fi: fiFooter,
  it: itFooter,
  fr: frFooter,
  ms: msFooter,
  th: thFooter,
  si: siFooter,
};

import type { Lang } from "@/config/text/languages";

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

export const jaHeader: HeaderText = {
  announcement: {
    label: "Google Playに登場 — 無料Androidアプリ",
    action: "入手",
    href: "https://play.google.com/store/apps/details?id=com.arkynox.picdb&hl=ja",
  },
  nav: {
    try: "試してみる",
    people: "こんな方に",
    how: "使い方",
    secure: "セキュリティ",
    reviews: "レビュー",
  },
  textSize: "文字サイズを変更",
  textSizeLabels: ["標準", "大きめ", "特大"],
  theme: "テーマ切替",
  themeLight: "ライトモード",
  themeDark: "ダークモード",
  language: "言語",
  upload: "無料アップロード",
  dashboard: "ダッシュボード",
  openMenu: "メニューを開く",
  closeMenu: "メニューを閉じる",
};

export const ptHeader: HeaderText = {
  announcement: {
    label: "Agora no Google Play — app Android gratuito",
    action: "Baixar",
    href: "https://play.google.com/store/apps/details?id=com.arkynox.picdb&hl=pt_BR",
  },
  nav: {
    try: "Experimente",
    people: "Para quem é",
    how: "Como funciona",
    secure: "Segurança",
    reviews: "Avaliações",
  },
  textSize: "Alterar tamanho do texto",
  textSizeLabels: ["Texto normal", "Texto grande", "Texto extra grande"],
  theme: "Alternar tema",
  themeLight: "Modo claro",
  themeDark: "Modo escuro",
  language: "Idioma",
  upload: "Enviar grátis",
  dashboard: "Painel",
  openMenu: "Abrir menu",
  closeMenu: "Fechar menu",
};

export const zhHeader: HeaderText = {
  announcement: {
    label: "已上线 Google Play — 免费 Android 应用",
    action: "立即下载",
    href: "https://play.google.com/store/apps/details?id=com.arkynox.picdb&hl=zh_CN",
  },
  nav: {
    try: "试一试",
    people: "适用人群",
    how: "工作原理",
    secure: "安全",
    reviews: "评价",
  },
  textSize: "更改文字大小",
  textSizeLabels: ["标准文字", "大文字", "特大文字"],
  theme: "切换主题",
  themeLight: "浅色模式",
  themeDark: "深色模式",
  language: "语言",
  upload: "免费上传",
  dashboard: "仪表板",
  openMenu: "打开菜单",
  closeMenu: "关闭菜单",
};

export const arHeader: HeaderText = {
  announcement: {
    label: "متوفر الآن على Google Play — تطبيق أندرويد مجاني",
    action: "حمّل الآن",
    href: "https://play.google.com/store/apps/details?id=com.arkynox.picdb&hl=ar",
  },
  nav: {
    try: "جرّبه",
    people: "لمن هذا",
    how: "كيف يعمل",
    secure: "الأمان",
    reviews: "التقييمات",
  },
  textSize: "تغيير حجم النص",
  textSizeLabels: ["نص عادي", "نص كبير", "نص كبير جدًا"],
  theme: "تبديل المظهر",
  themeLight: "الوضع الفاتح",
  themeDark: "الوضع الداكن",
  language: "اللغة",
  upload: "رفع مجانًا",
  dashboard: "لوحة التحكم",
  openMenu: "فتح القائمة",
  closeMenu: "إغلاق القائمة",
};

export const deHeader: HeaderText = {
  announcement: {
    label: "Jetzt bei Google Play — kostenlose Android-App",
    action: "Jetzt holen",
    href: "https://play.google.com/store/apps/details?id=com.arkynox.picdb&hl=de",
  },
  nav: {
    try: "Ausprobieren",
    people: "Für wen",
    how: "So funktioniert's",
    secure: "Sicherheit",
    reviews: "Bewertungen",
  },
  textSize: "Textgröße ändern",
  textSizeLabels: ["Normaler Text", "Großer Text", "Sehr großer Text"],
  theme: "Design wechseln",
  themeLight: "Hellmodus",
  themeDark: "Dunkelmodus",
  language: "Sprache",
  upload: "Kostenlos hochladen",
  dashboard: "Dashboard",
  openMenu: "Menü öffnen",
  closeMenu: "Menü schließen",
};

export const filHeader: HeaderText = {
  announcement: {
    label: "Available na sa Google Play — libreng Android app",
    action: "Kunin",
    href: "https://play.google.com/store/apps/details?id=com.arkynox.picdb&hl=fil",
  },
  nav: {
    try: "Subukan",
    people: "Para kanino",
    how: "Paano gumagana",
    secure: "Seguridad",
    reviews: "Mga Review",
  },
  textSize: "Baguhin ang laki ng text",
  textSizeLabels: ["Normal na text", "Malaking text", "Napakalaking text"],
  theme: "Palitan ang tema",
  themeLight: "Light mode",
  themeDark: "Dark mode",
  language: "Wika",
  upload: "Mag-upload nang libre",
  dashboard: "Dashboard",
  openMenu: "Buksan ang menu",
  closeMenu: "Isara ang menu",
};

export const viHeader: HeaderText = {
  announcement: {
    label: "Đã có trên Google Play — ứng dụng Android miễn phí",
    action: "Tải ngay",
    href: "https://play.google.com/store/apps/details?id=com.arkynox.picdb&hl=vi",
  },
  nav: {
    try: "Dùng thử",
    people: "Dành cho ai",
    how: "Cách hoạt động",
    secure: "Bảo mật",
    reviews: "Đánh giá",
  },
  textSize: "Thay đổi cỡ chữ",
  textSizeLabels: ["Chữ thường", "Chữ lớn", "Chữ rất lớn"],
  theme: "Đổi giao diện",
  themeLight: "Chế độ sáng",
  themeDark: "Chế độ tối",
  language: "Ngôn ngữ",
  upload: "Tải lên miễn phí",
  dashboard: "Bảng điều khiển",
  openMenu: "Mở menu",
  closeMenu: "Đóng menu",
};

export const bnHeader: HeaderText = {
  announcement: {
    label: "এখন Google Play-এ — ফ্রি Android অ্যাপ",
    action: "ডাউনলোড করুন",
    href: "https://play.google.com/store/apps/details?id=com.arkynox.picdb&hl=bn",
  },
  nav: {
    try: "আজমাই করুন",
    people: "কাদের জন্য",
    how: "কীভাবে কাজ করে",
    secure: "নিরাপত্তা",
    reviews: "রিভিউ",
  },
  textSize: "টেক্সটের আকার পরিবর্তন",
  textSizeLabels: ["সাধারণ টেক্সট", "বড় টেক্সট", "অনেক বড় টেক্সট"],
  theme: "থিম পরিবর্তন",
  themeLight: "লাইট মোড",
  themeDark: "ডার্ক মোড",
  language: "ভাষা",
  upload: "ফ্রিতে আপলোড",
  dashboard: "ড্যাশবোর্ড",
  openMenu: "মেনু খুলুন",
  closeMenu: "মেনু বন্ধ করুন",
};

export const knHeader: HeaderText = {
  announcement: {
    label: "ಈಗ Google Play ನಲ್ಲಿ — ಉಚಿತ Android ಅಪ್ಲಿಕೇಶನ್",
    action: "ಪಡೆಯಿರಿ",
    href: "https://play.google.com/store/apps/details?id=com.arkynox.picdb&hl=kn",
  },
  nav: {
    try: "ಪ್ರಯತ್ನಿಸಿ",
    people: "ಯಾರಿಗೆ",
    how: "ಹೇಗೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ",
    secure: "ಭದ್ರತೆ",
    reviews: "ವಿಮರ್ಶೆಗಳು",
  },
  textSize: "ಪಠ್ಯ ಗಾತ್ರ ಬದಲಿಸಿ",
  textSizeLabels: ["ಸಾಮಾನ್ಯ ಪಠ್ಯ", "ದೊಡ್ಡ ಪಠ್ಯ", "ಅತಿ ದೊಡ್ಡ ಪಠ್ಯ"],
  theme: "ಥೀಮ್ ಬದಲಿಸಿ",
  themeLight: "ಲೈಟ್ ಮೋಡ್",
  themeDark: "ಡಾರ್ಕ್ ಮೋಡ್",
  language: "ಭಾಷೆ",
  upload: "ಉಚಿತ ಅಪ್‌ಲೋಡ್",
  dashboard: "ಡ್ಯಾಶ್‌ಬೋರ್ಡ್",
  openMenu: "ಮೆನು ತೆರೆಯಿರಿ",
  closeMenu: "ಮೆನು ಮುಚ್ಚಿ",
};

export const trHeader: HeaderText = {
  announcement: {
    label: "Artık Google Play'de — ücretsiz Android uygulaması",
    action: "İndir",
    href: "https://play.google.com/store/apps/details?id=com.arkynox.picdb&hl=tr",
  },
  nav: {
    try: "Dene",
    people: "Kimler için",
    how: "Nasıl çalışır",
    secure: "Güvenlik",
    reviews: "Değerlendirmeler",
  },
  textSize: "Metin boyutunu değiştir",
  textSizeLabels: ["Normal metin", "Büyük metin", "Çok büyük metin"],
  theme: "Temayı değiştir",
  themeLight: "Açık mod",
  themeDark: "Koyu mod",
  language: "Dil",
  upload: "Ücretsiz yükle",
  dashboard: "Kontrol paneli",
  openMenu: "Menüyü aç",
  closeMenu: "Menüyü kapat",
};

export const idHeader: HeaderText = {
  announcement: {
    label: "Kini tersedia di Google Play — aplikasi Android gratis",
    action: "Unduh",
    href: "https://play.google.com/store/apps/details?id=com.arkynox.picdb&hl=id",
  },
  nav: {
    try: "Coba",
    people: "Untuk siapa",
    how: "Cara kerja",
    secure: "Keamanan",
    reviews: "Ulasan",
  },
  textSize: "Ubah ukuran teks",
  textSizeLabels: ["Teks normal", "Teks besar", "Teks sangat besar"],
  theme: "Ganti tema",
  themeLight: "Mode terang",
  themeDark: "Mode gelap",
  language: "Bahasa",
  upload: "Unggah gratis",
  dashboard: "Dasbor",
  openMenu: "Buka menu",
  closeMenu: "Tutup menu",
};

export const taHeader: HeaderText = {
  announcement: {
    label: "இப்போது Google Play-இல் — இலவச Android செயலி",
    action: "பெறுங்கள்",
    href: "https://play.google.com/store/apps/details?id=com.arkynox.picdb&hl=ta",
  },
  nav: {
    try: "பயன்படுத்திப் பாருங்கள்",
    people: "யாருக்கு",
    how: "எப்படி வேலை செய்கிறது",
    secure: "பாதுகாப்பு",
    reviews: "விமர்சனங்கள்",
  },
  textSize: "உரை அளவை மாற்றவும்",
  textSizeLabels: ["சாதாரண உரை", "பெரிய உரை", "மிகப் பெரிய உரை"],
  theme: "தீமை மாற்றவும்",
  themeLight: "ஒளி முறை",
  themeDark: "இருள் முறை",
  language: "மொழி",
  upload: "இலவச பதிவேற்றம்",
  dashboard: "டாஷ்போர்டு",
  openMenu: "மெனுவைத் திறக்க",
  closeMenu: "மெனுவை மூட",
};

export const mrHeader: HeaderText = {
  announcement: {
    label: "आता Google Play वर — विनामूल्य Android अ‍ॅप",
    action: "मिळवा",
    href: "https://play.google.com/store/apps/details?id=com.arkynox.picdb&hl=mr",
  },
  nav: {
    try: "वापरून पहा",
    people: "कोणासाठी",
    how: "कसे कार्य करते",
    secure: "सुरक्षा",
    reviews: "पुनरावलोकने",
  },
  textSize: "मजकुराचा आकार बदला",
  textSizeLabels: ["सामान्य मजकूर", "मोठा मजकूर", "अतिशय मोठा मजकूर"],
  theme: "थीम बदला",
  themeLight: "लाइट मोड",
  themeDark: "डार्क मोड",
  language: "भाषा",
  upload: "मोफत अपलोड",
  dashboard: "डॅशबोर्ड",
  openMenu: "मेनू उघडा",
  closeMenu: "मेनू बंद करा",
};

export const teHeader: HeaderText = {
  announcement: {
    label: "ఇప్పుడు Google Play లో — ఉచిత Android యాప్",
    action: "పొందండి",
    href: "https://play.google.com/store/apps/details?id=com.arkynox.picdb&hl=te",
  },
  nav: {
    try: "ప్రయత్నించండి",
    people: "ఎవరి కోసం",
    how: "ఎలా పని చేస్తుంది",
    secure: "భద్రత",
    reviews: "సమీక్షలు",
  },
  textSize: "టెక్స్ట్ సైజ్ మార్చండి",
  textSizeLabels: ["సాధారణ టెక్స్ట్", "పెద్ద టెక్స్ట్", "చాలా పెద్ద టెక్స్ట్"],
  theme: "థీమ్ మార్చండి",
  themeLight: "లైట్ మోడ్",
  themeDark: "డార్క్ మోడ్",
  language: "భాష",
  upload: "ఉచిత అప్‌లోడ్",
  dashboard: "డాష్‌బోర్డ్",
  openMenu: "మెను తెరవండి",
  closeMenu: "మెను మూసివేయండి",
};

export const mlHeader: HeaderText = {
  announcement: {
    label: "ഇപ്പോൾ Google Play-ൽ — സൗജന്യ Android ആപ്പ്",
    action: "ഡൗൺലോഡ്",
    href: "https://play.google.com/store/apps/details?id=com.arkynox.picdb&hl=ml",
  },
  nav: {
    try: "പരീക്ഷിക്കുക",
    people: "ആർക്ക് വേണ്ടി",
    how: "എങ്ങനെ പ്രവർത്തിക്കുന്നു",
    secure: "സുരക്ഷ",
    reviews: "അവലോകനങ്ങൾ",
  },
  textSize: "ടെക്സ്റ്റ് വലുപ്പം മാറ്റുക",
  textSizeLabels: ["സാധാരണ ടെക്സ്റ്റ്", "വലിയ ടെക്സ്റ്റ്", "വളരെ വലിയ ടെക്സ്റ്റ്"],
  theme: "തീം മാറ്റുക",
  themeLight: "ലൈറ്റ് മോഡ്",
  themeDark: "ഡാർക്ക് മോഡ്",
  language: "ഭാഷ",
  upload: "സൗജന്യ അപ്‌ലോഡ്",
  dashboard: "ഡാഷ്‌ബോർഡ്",
  openMenu: "മെനു തുറക്കുക",
  closeMenu: "മെനു അടയ്ക്കുക",
};

export const guHeader: HeaderText = {
  announcement: {
    label: "હવે Google Play પર — મફત Android એપ્લિકેશન",
    action: "મેળવો",
    href: "https://play.google.com/store/apps/details?id=com.arkynox.picdb&hl=gu",
  },
  nav: {
    try: "અજમાવો",
    people: "કોના માટે",
    how: "કેવી રીતે કામ કરે છે",
    secure: "સુરક્ષા",
    reviews: "રિવ્યૂ",
  },
  textSize: "ટેક્સ્ટ સાઇઝ બદલો",
  textSizeLabels: ["સામાન્ય ટેક્સ્ટ", "મોટો ટેક્સ્ટ", "ખૂબ મોટો ટેક્સ્ટ"],
  theme: "થીમ બદલો",
  themeLight: "લાઇટ મોડ",
  themeDark: "ડાર્ક મોડ",
  language: "ભાષા",
  upload: "મફત અપલોડ",
  dashboard: "ડેશબોર્ડ",
  openMenu: "મેનુ ખોલો",
  closeMenu: "મેનુ બંધ કરો",
};

export const paHeader: HeaderText = {
  announcement: {
    label: "ਹੁਣ Google Play ਤੇ — ਮੁਫ਼ਤ Android ਐਪ",
    action: "ਲਵੋ",
    href: "https://play.google.com/store/apps/details?id=com.arkynox.picdb&hl=pa",
  },
  nav: {
    try: "ਅਜ਼ਮਾਓ",
    people: "ਕਿਸ ਲਈ",
    how: "ਕਿਵੇਂ ਕੰਮ ਕਰਦਾ ਹੈ",
    secure: "ਸੁਰੱਖਿਆ",
    reviews: "ਰਿਵਿਊ",
  },
  textSize: "ਟੈਕਸਟ ਸਾਈਜ਼ ਬਦਲੋ",
  textSizeLabels: ["ਆਮ ਟੈਕਸਟ", "ਵੱਡਾ ਟੈਕਸਟ", "ਬਹੁਤ ਵੱਡਾ ਟੈਕਸਟ"],
  theme: "ਥੀਮ ਬਦਲੋ",
  themeLight: "ਲਾਈਟ ਮੋਡ",
  themeDark: "ਡਾਰਕ ਮੋਡ",
  language: "ਭਾਸ਼ਾ",
  upload: "ਮੁਫ਼ਤ ਅਪਲੋਡ",
  dashboard: "ਡੈਸ਼ਬੋਰਡ",
  openMenu: "ਮੀਨੂ ਖੋਲ੍ਹੋ",
  closeMenu: "ਮੀਨੂ ਬੰਦ ਕਰੋ",
};

export const haHeader: HeaderText = {
  announcement: {
    label: "Yanzu a Google Play — kyautatacciyar app na Android",
    action: "Samo",
    href: "https://play.google.com/store/apps/details?id=com.arkynox.picdb&hl=ha",
  },
  nav: {
    try: "Gwada",
    people: "Ga wanene",
    how: "Yadda yake aiki",
    secure: "Tsaro",
    reviews: "Bitoci",
  },
  textSize: "Canja girman rubutu",
  textSizeLabels: ["Rubutu na yau da kullum", "Babban rubutu", "Babban rubutu sosai"],
  theme: "Canja jigo",
  themeLight: "Yanayin haske",
  themeDark: "Yanayin duhu",
  language: "Harshe",
  upload: "Loda kyauta",
  dashboard: "Dashboard",
  openMenu: "Buɗe menu",
  closeMenu: "Rufe menu",
};

export const yoHeader: HeaderText = {
  announcement: {
    label: "O wa lori Google Play báyìí — ọ̀fẹ́ Android app",
    action: "Gba",
    href: "https://play.google.com/store/apps/details?id=com.arkynox.picdb&hl=yo",
  },
  nav: {
    try: "Gbiyanju",
    people: "Fun tani",
    how: "Bawo lo ṣe n ṣiṣẹ",
    secure: "Aabo",
    reviews: "Awọn atunyẹwo",
  },
  textSize: "Yi iwọn ọrọ pada",
  textSizeLabels: ["Ọrọ deede", "Ọrọ nla", "Ọrọ nla gan"],
  theme: "Yi akori pada",
  themeLight: "Ipò imọlẹ",
  themeDark: "Ipò okunkun",
  language: "Ede",
  upload: "Fi síi lọ́fẹ̀",
  dashboard: "Dashboard",
  openMenu: "Ṣii menu",
  closeMenu: "Pa menu",
};

export const igHeader: HeaderText = {
  announcement: {
    label: "Ugbu a na Google Play — ngwa Android n'efu",
    action: "Nweta",
    href: "https://play.google.com/store/apps/details?id=com.arkynox.picdb&hl=ig",
  },
  nav: {
    try: "Nwalee",
    people: "Maka onye",
    how: "Otu o si arụ ọrụ",
    secure: "Nchekwa",
    reviews: "Nyocha",
  },
  textSize: "Gbanwee nha ederede",
  textSizeLabels: ["Ede nkịtị", "Ede ukwu", "Ede ukwu nnukwu"],
  theme: "Gbanwee isiokwu",
  themeLight: "Ụdị ọkụ",
  themeDark: "Ụdị ọchịchịrị",
  language: "Asụsụ",
  upload: "Bulite n'efu",
  dashboard: "Dashboard",
  openMenu: "Mepee menu",
  closeMenu: "Mechie menu",
};

export const mkHeader: HeaderText = {
  announcement: {
    label: "Сега на Google Play — бесплатна апликација за Android",
    action: "Преземи",
    href: "https://play.google.com/store/apps/details?id=com.arkynox.picdb&hl=mk",
  },
  nav: {
    try: "Пробај",
    people: "За кого",
    how: "Како работи",
    secure: "Безбедност",
    reviews: "Рецензии",
  },
  textSize: "Промени големина на текст",
  textSizeLabels: ["Нормален текст", "Голем текст", "Многу голем текст"],
  theme: "Смени тема",
  themeLight: "Светла тема",
  themeDark: "Темна тема",
  language: "Јазик",
  upload: "Бесплатно качување",
  dashboard: "Контролна табла",
  openMenu: "Отвори мени",
  closeMenu: "Затвори мени",
};

export const sqHeader: HeaderText = {
  announcement: {
    label: "Tani në Google Play — aplikacion falas për Android",
    action: "Shkarko",
    href: "https://play.google.com/store/apps/details?id=com.arkynox.picdb&hl=sq",
  },
  nav: {
    try: "Provoje",
    people: "Për kë",
    how: "Si funksionon",
    secure: "Siguria",
    reviews: "Vlerësime",
  },
  textSize: "Ndrysho madhësinë e tekstit",
  textSizeLabels: ["Tekst normal", "Tekst i madh", "Tekst shumë i madh"],
  theme: "Ndrysho temën",
  themeLight: "Modaliteti i lehtë",
  themeDark: "Modaliteti i errët",
  language: "Gjuha",
  upload: "Ngarko falas",
  dashboard: "Paneli",
  openMenu: "Hap menynë",
  closeMenu: "Mbyll menynë",
};

export const urHeader: HeaderText = {
  announcement: {
    label: "اب Google Play پر — مفت Android ایپ",
    action: "ڈاؤن لوڈ کریں",
    href: "https://play.google.com/store/apps/details?id=com.arkynox.picdb&hl=ur",
  },
  nav: {
    try: "آزمائیں",
    people: "کس کے لیے",
    how: "یہ کیسے کام کرتا ہے",
    secure: "حفاظت",
    reviews: "جائزے",
  },
  textSize: "ٹیکسٹ کا سائز تبدیل کریں",
  textSizeLabels: ["عام ٹیکسٹ", "بڑا ٹیکسٹ", "بہت بڑا ٹیکسٹ"],
  theme: "تھیم تبدیل کریں",
  themeLight: "لائٹ موڈ",
  themeDark: "ڈارک موڈ",
  language: "زبان",
  upload: "مفت اپ لوڈ",
  dashboard: "ڈیش بورڈ",
  openMenu: "مینیو کھولیں",
  closeMenu: "مینیو بند کریں",
};

export const faHeader: HeaderText = {
  announcement: {
    label: "اکنون در گوگل پلی — اپ اندروید رایگان",
    action: "دریافت",
    href: "https://play.google.com/store/apps/details?id=com.arkynox.picdb&hl=fa",
  },
  nav: {
    try: "امتحان کنید",
    people: "برای چه کسانی",
    how: "چگونه کار می‌کند",
    secure: "امنیت",
    reviews: "نظرات",
  },
  textSize: "تغییر اندازه متن",
  textSizeLabels: ["متن عادی", "متن بزرگ", "متن خیلی بزرگ"],
  theme: "تغییر پوسته",
  themeLight: "حالت روشن",
  themeDark: "حالت تاریک",
  language: "زبان",
  upload: "بارگذاری رایگان",
  dashboard: "داشبورد",
  openMenu: "باز کردن منو",
  closeMenu: "بستن منو",
};

export const heHeader: HeaderText = {
  announcement: {
    label: "עכשיו ב-Google Play — אפליקציית אנדרואיד בחינם",
    action: "להורדה",
    href: "https://play.google.com/store/apps/details?id=com.arkynox.picdb&hl=he",
  },
  nav: {
    try: "נסו",
    people: "למי זה מתאים",
    how: "איך זה עובד",
    secure: "אבטחה",
    reviews: "ביקורות",
  },
  textSize: "שינוי גודל טקסט",
  textSizeLabels: ["טקסט רגיל", "טקסט גדול", "טקסט גדול מאוד"],
  theme: "החלפת ערכת נושא",
  themeLight: "מצב בהיר",
  themeDark: "מצב כהה",
  language: "שפה",
  upload: "העלאה בחינם",
  dashboard: "לוח בקרה",
  openMenu: "פתיחת תפריט",
  closeMenu: "סגירת תפריט",
};

export const nlHeader: HeaderText = {
  announcement: {
    label: "Nu beschikbaar op Google Play — gratis Android-app",
    action: "Downloaden",
    href: "https://play.google.com/store/apps/details?id=com.arkynox.picdb&hl=nl",
  },
  nav: {
    try: "Probeer het",
    people: "Voor wie",
    how: "Hoe het werkt",
    secure: "Beveiliging",
    reviews: "Beoordelingen",
  },
  textSize: "Tekstgrootte wijzigen",
  textSizeLabels: ["Normale tekst", "Grote tekst", "Zeer grote tekst"],
  theme: "Thema wisselen",
  themeLight: "Lichte modus",
  themeDark: "Donkere modus",
  language: "Taal",
  upload: "Gratis uploaden",
  dashboard: "Dashboard",
  openMenu: "Menu openen",
  closeMenu: "Menu sluiten",
};

export const fiHeader: HeaderText = {
  announcement: {
    label: "Nyt Google Playssä — ilmainen Android-sovellus",
    action: "Lataa",
    href: "https://play.google.com/store/apps/details?id=com.arkynox.picdb&hl=fi",
  },
  nav: {
    try: "Kokeile",
    people: "Kenelle",
    how: "Miten toimii",
    secure: "Tietoturva",
    reviews: "Arvostelut",
  },
  textSize: "Muuta tekstin kokoa",
  textSizeLabels: ["Normaali teksti", "Suuri teksti", "Erittäin suuri teksti"],
  theme: "Vaihda teema",
  themeLight: "Vaalea tila",
  themeDark: "Tumma tila",
  language: "Kieli",
  upload: "Lataa ilmaiseksi",
  dashboard: "Kojelauta",
  openMenu: "Avaa valikko",
  closeMenu: "Sulje valikko",
};

export const itHeader: HeaderText = {
  announcement: {
    label: "Ora su Google Play — app Android gratuita",
    action: "Scarica",
    href: "https://play.google.com/store/apps/details?id=com.arkynox.picdb&hl=it",
  },
  nav: {
    try: "Provalo",
    people: "Per chi è",
    how: "Come funziona",
    secure: "Sicurezza",
    reviews: "Recensioni",
  },
  textSize: "Cambia dimensione testo",
  textSizeLabels: ["Testo normale", "Testo grande", "Testo molto grande"],
  theme: "Cambia tema",
  themeLight: "Modalità chiara",
  themeDark: "Modalità scura",
  language: "Lingua",
  upload: "Carica gratis",
  dashboard: "Dashboard",
  openMenu: "Apri menu",
  closeMenu: "Chiudi menu",
};

export const frHeader: HeaderText = {
  announcement: {
    label: "Désormais sur Google Play — application Android gratuite",
    action: "Télécharger",
    href: "https://play.google.com/store/apps/details?id=com.arkynox.picdb&hl=fr",
  },
  nav: {
    try: "Essayez",
    people: "Pour qui",
    how: "Comment ça marche",
    secure: "Sécurité",
    reviews: "Avis",
  },
  textSize: "Modifier la taille du texte",
  textSizeLabels: ["Texte normal", "Grand texte", "Très grand texte"],
  theme: "Changer le thème",
  themeLight: "Mode clair",
  themeDark: "Mode sombre",
  language: "Langue",
  upload: "Télécharger gratuitement",
  dashboard: "Tableau de bord",
  openMenu: "Ouvrir le menu",
  closeMenu: "Fermer le menu",
};

export const msHeader: HeaderText = {
  announcement: {
    label: "Kini tersedia di Google Play — aplikasi Android percuma",
    action: "Muat turun",
    href: "https://play.google.com/store/apps/details?id=com.arkynox.picdb&hl=ms",
  },
  nav: {
    try: "Cuba",
    people: "Untuk siapa",
    how: "Cara ia berfungsi",
    secure: "Keselamatan",
    reviews: "Ulasan",
  },
  textSize: "Ubah saiz teks",
  textSizeLabels: ["Teks biasa", "Teks besar", "Teks sangat besar"],
  theme: "Tukar tema",
  themeLight: "Mod terang",
  themeDark: "Mod gelap",
  language: "Bahasa",
  upload: "Muat naik percuma",
  dashboard: "Papan pemuka",
  openMenu: "Buka menu",
  closeMenu: "Tutup menu",
};

export const thHeader: HeaderText = {
  announcement: {
    label: "ตอนนี้มีบน Google Play — แอป Android ฟรี",
    action: "ดาวน์โหลด",
    href: "https://play.google.com/store/apps/details?id=com.arkynox.picdb&hl=th",
  },
  nav: {
    try: "ลองใช้",
    people: "เหมาะกับใคร",
    how: "ทำงานอย่างไร",
    secure: "ความปลอดภัย",
    reviews: "รีวิว",
  },
  textSize: "เปลี่ยนขนาดตัวอักษร",
  textSizeLabels: ["ข้อความปกติ", "ข้อความใหญ่", "ข้อความใหญ่มาก"],
  theme: "เปลี่ยนธีม",
  themeLight: "โหมดสว่าง",
  themeDark: "โหมดมืด",
  language: "ภาษา",
  upload: "อัปโหลดฟรี",
  dashboard: "แดชบอร์ด",
  openMenu: "เปิดเมนู",
  closeMenu: "ปิดเมนู",
};

export const siHeader: HeaderText = {
  announcement: {
    label: "දැන් Google Play හි — නොමිලේ Android යෙදුම",
    action: "ලබා ගන්න",
    href: "https://play.google.com/store/apps/details?id=com.arkynox.picdb&hl=si",
  },
  nav: {
    try: "පුරුදු වන්න",
    people: "කා සඳහාද",
    how: "ක්‍රියා කරන ආකාරය",
    secure: "ආරක්ෂාව",
    reviews: "සමාලෝචන",
  },
  textSize: "පෙළ ප්‍රමාණය වෙනස් කරන්න",
  textSizeLabels: ["සාමාන්‍ය පෙළ", "විශාල පෙළ", "ඉතා විශාල පෙළ"],
  theme: "තේමාව වෙනස් කරන්න",
  themeLight: "ආලෝක ප්‍රකාරය",
  themeDark: "අඳුරු ප්‍රකාරය",
  language: "භාෂාව",
  upload: "නොමිලේ උඩුගත කරන්න",
  dashboard: "උපකරණ පුවරුව",
  openMenu: "මෙනුව විවෘත කරන්න",
  closeMenu: "මෙනුව වසන්න",
};

export const headerTextMap: Record<Lang, HeaderText> = {
  en: enHeader,
  es: esHeader,
  ru: ruHeader,
  hi: hiHeader,
  ja: jaHeader,
  pt: ptHeader,
  zh: zhHeader,
  ar: arHeader,
  de: deHeader,
  fil: filHeader,
  vi: viHeader,
  bn: bnHeader,
  kn: knHeader,
  tr: trHeader,
  id: idHeader,
  ta: taHeader,
  mr: mrHeader,
  te: teHeader,
  ml: mlHeader,
  gu: guHeader,
  pa: paHeader,
  ha: haHeader,
  yo: yoHeader,
  ig: igHeader,
  mk: mkHeader,
  sq: sqHeader,
  ur: urHeader,
  fa: faHeader,
  he: heHeader,
  nl: nlHeader,
  fi: fiHeader,
  it: itHeader,
  fr: frHeader,
  ms: msHeader,
  th: thHeader,
  si: siHeader,
};

"use client";

import Link from "next/link";
import { Bell, CheckCheck, ExternalLink, Loader2 } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useNotifications } from "@/components/notifications/notification-provider";
import { useLanguage } from "@/contexts/language-context";
import {
  enSideNav, esSideNav, hiSideNav, ruSideNav,
  jaSideNav, ptSideNav, zhSideNav, arSideNav, deSideNav, filSideNav, viSideNav,
  bnSideNav, knSideNav, trSideNav, idSideNav, taSideNav, mrSideNav, teSideNav, mlSideNav,
  guSideNav, paSideNav, haSideNav, yoSideNav, igSideNav, mkSideNav, sqSideNav,
  urSideNav, faSideNav, heSideNav, nlSideNav, fiSideNav, itSideNav, frSideNav,
  msSideNav, thSideNav, siSideNav,
} from "@/config/text/sidenav.text";
import type { Lang } from "@/config/text/languages";
import { cn } from "@/lib/utils";

const sideNavMap: Record<Lang, typeof enSideNav> = {
  en: enSideNav, es: esSideNav, ru: ruSideNav, hi: hiSideNav,
  ja: jaSideNav, pt: ptSideNav, zh: zhSideNav, ar: arSideNav, de: deSideNav,
  fil: filSideNav, vi: viSideNav, bn: bnSideNav, kn: knSideNav, tr: trSideNav,
  id: idSideNav, ta: taSideNav, mr: mrSideNav, te: teSideNav, ml: mlSideNav,
  gu: guSideNav, pa: paSideNav, ha: haSideNav, yo: yoSideNav, ig: igSideNav,
  mk: mkSideNav, sq: sqSideNav, ur: urSideNav, fa: faSideNav, he: heSideNav,
  nl: nlSideNav, fi: fiSideNav, it: itSideNav, fr: frSideNav,
  ms: msSideNav, th: thSideNav, si: siSideNav,
};

// Notification bell translations
const notifText: Record<Lang, Record<string, string>> = {
  en: { title: "Notifications", unread: "unread", caughtUp: "You're all caught up", markRead: "Mark read", none: "No notifications yet.", enable: "Enable browser alerts for new notifications", viewAll: "View all notifications", markOneRead: "Mark as read" },
  es: { title: "Notificaciones", unread: "sin leer", caughtUp: "Estás al día", markRead: "Marcar leídas", none: "Aún no hay notificaciones.", enable: "Activa las alertas del navegador para nuevas notificaciones", viewAll: "Ver todas las notificaciones", markOneRead: "Marcar como leída" },
  ru: { title: "Уведомления", unread: "непрочит.", caughtUp: "Вы всё прочитали", markRead: "Прочитано", none: "Уведомлений пока нет.", enable: "Включите уведомления браузера", viewAll: "Все уведомления", markOneRead: "Отметить как прочитанное" },
  hi: { title: "सूचनाएँ", unread: "अपठित", caughtUp: "आप अपडेट हैं", markRead: "पढ़ा हुआ", none: "अभी तक कोई सूचना नहीं।", enable: "नई सूचनाओं के लिए ब्राउज़र अलर्ट सक्षम करें", viewAll: "सभी सूचनाएँ देखें", markOneRead: "पढ़ा चिह्नित करें" },
  ja: { title: "通知", unread: "未読", caughtUp: "すべて確認済み", markRead: "既読にする", none: "通知はまだありません。", enable: "新着通知のブラウザアラートを有効にする", viewAll: "すべての通知を見る", markOneRead: "既読にする" },
  pt: { title: "Notificações", unread: "não lidas", caughtUp: "Você está em dia", markRead: "Marcar como lidas", none: "Nenhuma notificação ainda.", enable: "Ative alertas do navegador para novas notificações", viewAll: "Ver todas as notificações", markOneRead: "Marcar como lida" },
  zh: { title: "通知", unread: "未读", caughtUp: "已全部查看", markRead: "标记已读", none: "暂无通知。", enable: "启用浏览器通知以接收新通知", viewAll: "查看所有通知", markOneRead: "标记为已读" },
  ar: { title: "الإشعارات", unread: "غير مقروءة", caughtUp: "أنت محدث", markRead: "تحديد كمقروء", none: "لا توجد إشعارات بعد.", enable: "فعّل تنبيهات المتصفح للإشعارات الجديدة", viewAll: "عرض جميع الإشعارات", markOneRead: "تحديد كمقروء" },
  de: { title: "Benachrichtigungen", unread: "ungelesen", caughtUp: "Alles gelesen", markRead: "Als gelesen markieren", none: "Noch keine Benachrichtigungen.", enable: "Browser-Benachrichtigungen aktivieren", viewAll: "Alle Benachrichtigungen", markOneRead: "Als gelesen markieren" },
  fil: { title: "Mga Abiso", unread: "hindi pa nabasa", caughtUp: "Updated ka na", markRead: "Markahang nabasa", none: "Wala pang abiso.", enable: "I-enable ang browser alerts para sa mga bagong abiso", viewAll: "Tingnan lahat ng abiso", markOneRead: "Markahan bilang nabasa" },
  vi: { title: "Thông báo", unread: "chưa đọc", caughtUp: "Bạn đã xem hết", markRead: "Đánh dấu đã đọc", none: "Chưa có thông báo.", enable: "Bật thông báo trình duyệt", viewAll: "Xem tất cả thông báo", markOneRead: "Đánh dấu đã đọc" },
  bn: { title: "বিজ্ঞপ্তি", unread: "অপঠিত", caughtUp: "আপনি আপডেট", markRead: "পড়া হিসেবে চিহ্নিত", none: "কোনো বিজ্ঞপ্তি নেই।", enable: "নতুন বিজ্ঞপ্তির জন্য ব্রাউজার সতর্কতা সক্ষম করুন", viewAll: "সব বিজ্ঞপ্তি দেখুন", markOneRead: "পড়া হিসেবে চিহ্নিত করুন" },
  kn: { title: "ಅಧಿಸೂಚನೆಗಳು", unread: "ಓದಿಲ್ಲ", caughtUp: "ನೀವು ಅಪ್‌ಡೇಟ್ ಆಗಿದ್ದೀರಿ", markRead: "ಓದಿದ ಎಂದು ಗುರುತಿಸಿ", none: "ಇನ್ನೂ ಅಧಿಸೂಚನೆಗಳಿಲ್ಲ.", enable: "ಹೊಸ ಅಧಿಸೂಚನೆಗಳಿಗೆ ಬ್ರೌಸರ್ ಎಚ್ಚರಿಕೆಗಳನ್ನು ಸಕ್ರಿಯಗೊಳಿಸಿ", viewAll: "ಎಲ್ಲಾ ಅಧಿಸೂಚನೆಗಳನ್ನು ನೋಡಿ", markOneRead: "ಓದಿದ ಎಂದು ಗುರುತಿಸಿ" },
  tr: { title: "Bildirimler", unread: "okunmamış", caughtUp: "Hepsini okudunuz", markRead: "Okundu işaretle", none: "Henüz bildirim yok.", enable: "Yeni bildirimler için tarayıcı uyarılarını etkinleştirin", viewAll: "Tüm bildirimleri gör", markOneRead: "Okundu olarak işaretle" },
  id: { title: "Notifikasi", unread: "belum dibaca", caughtUp: "Anda sudah terkini", markRead: "Tandai dibaca", none: "Belum ada notifikasi.", enable: "Aktifkan notifikasi browser", viewAll: "Lihat semua notifikasi", markOneRead: "Tandai sebagai dibaca" },
  ta: { title: "அறிவிப்புகள்", unread: "படிக்காதது", caughtUp: "நீங்கள் புதுப்பிப்பில் உள்ளீர்கள்", markRead: "படித்ததாகக் குறி", none: "அறிவிப்புகள் இல்லை.", enable: "புதிய அறிவிப்புகளுக்கு உலாவி எச்சரிக்கைகளை இயக்கவும்", viewAll: "அனைத்து அறிவிப்புகளும்", markOneRead: "படித்ததாகக் குறிக்கவும்" },
  mr: { title: "सूचना", unread: "न वाचलेले", caughtUp: "तुम्ही अपडेट आहात", markRead: "वाचलेले चिन्हांकित करा", none: "अद्याप सूचना नाहीत.", enable: "नवीन सूचनांसाठी ब्राउझर सूचना सक्षम करा", viewAll: "सर्व सूचना पहा", markOneRead: "वाचलेले म्हणून चिन्हांकित करा" },
  te: { title: "నోటిఫికేషన్లు", unread: "చదవనివి", caughtUp: "మీరు అప్‌డేట్ అయ్యారు", markRead: "చదివినట్లు గుర్తించు", none: "నోటిఫికేషన్లు లేవు.", enable: "కొత్త నోటిఫికేషన్లకు బ్రౌజర్ హెచ్చరికలను ప్రారంభించండి", viewAll: "అన్ని నోటిఫికేషన్లు చూడండి", markOneRead: "చదివినట్లు గుర్తించండి" },
  ml: { title: "അറിയിപ്പുകൾ", unread: "വായിക്കാത്തത്", caughtUp: "നിങ്ങൾ അപ്‌ഡേറ്റാണ്", markRead: "വായിച്ചു എന്ന് അടയാളപ്പെടുത്തുക", none: "അറിയിപ്പുകൾ ഇല്ല.", enable: "പുതിയ അറിയിപ്പുകൾക്ക് ബ്രൗസർ അലർട്ടുകൾ പ്രവർത്തനക്ഷമമാക്കുക", viewAll: "എല്ലാ അറിയിപ്പുകളും കാണുക", markOneRead: "വായിച്ചതായി അടയാളപ്പെടുത്തുക" },
  gu: { title: "સૂચનાઓ", unread: "અવિચારિત", caughtUp: "તમે અપડેટ છો", markRead: "વાંચેલું ચિહ્નિત કરો", none: "હજુ સૂચનાઓ નથી.", enable: "નવી સૂચનાઓ માટે બ્રાઉઝર એલર્ટ સક્ષમ કરો", viewAll: "બધી સૂચનાઓ જુઓ", markOneRead: "વાંચેલું તરીકે ચિહ્નિત કરો" },
  pa: { title: "ਸੂਚਨਾਵਾਂ", unread: "ਨਾ ਪੜ੍ਹੀਆਂ", caughtUp: "ਤੁਸੀਂ ਅੱਪਡੇਟ ਹੋ", markRead: "ਪੜ੍ਹਿਆ ਚਿੰਨ੍ਹਿਤ ਕਰੋ", none: "ਹੁਣੇ ਕੋਈ ਸੂਚਨਾ ਨਹੀਂ।", enable: "ਨਵੀਆਂ ਸੂਚਨਾਵਾਂ ਲਈ ਬ੍ਰਾਊਜ਼ਰ ਅਲਰਟ ਸਰਗਰਮ ਕਰੋ", viewAll: "ਸਾਰੀਆਂ ਸੂਚਨਾਵਾਂ ਵੇਖੋ", markOneRead: "ਪੜ੍ਹੀ ਹੋਈ ਤੇ ਚਿੰਨ੍ਹਿਤ ਕਰੋ" },
  ha: { title: "Sanarwa", unread: "ba a karanta ba", caughtUp: "An sabunta ku", markRead: "Alama a karanta", none: "Babu sanarwa tukuna.", enable: "Kunna gargadin browser don sabbin sanarwa", viewAll: "Duba duk sanarwa", markOneRead: "Alama a matsayin karanta" },
  yo: { title: "Awọn ifitonileti", unread: "ti a ko ka", caughtUp: "O ti wa ni imudojuiwọn", markRead: "Samisi bi kika", none: "Ko si ifitonileti sibẹ.", enable: "Muu awọn itaniji aṣàwákiri ṣiṣẹ fun awọn ifitonileti titun", viewAll: "Wo gbogbo awọn ifitonileti", markOneRead: "Samisi bi kika" },
  ig: { title: "Ngosi", unread: "nke a gụghị", caughtUp: "Ị nwere mmelite", markRead: "Kanyere dị ka agụrụ", none: "O nweghị ngosi.", enable: "Kpọọ ntị nchọgharị maka ngosi ọhụrụ", viewAll: "Lelee ngosi niile", markOneRead: "Kanyere dị ka agụrụ" },
  mk: { title: "Известувања", unread: "непрочитани", caughtUp: "Сè сте прочитале", markRead: "Означи прочитано", none: "Нема известувања.", enable: "Овозможете известувања од прелистувачот", viewAll: "Сите известувања", markOneRead: "Означи како прочитано" },
  sq: { title: "Njoftimet", unread: "t palexuara", caughtUp: "Jeni të përditësuar", markRead: "Shëno si lexuar", none: "Nuk ka njoftime ende.", enable: "Aktivizoni njoftimet e shfletuesit", viewAll: "Shiko të gjitha njoftimet", markOneRead: "Shëno si lexuar" },
  ur: { title: "اطلاعات", unread: "غیر پڑھی ہوئی", caughtUp: "آپ اپ ڈیٹ ہیں", markRead: "پڑھا ہوا نشان زد کریں", none: "ابھی تک کوئی اطلاع نہیں۔", enable: "نئی اطلاعات کے لیے براؤزر الرٹس فعال کریں", viewAll: "تمام اطلاعات دیکھیں", markOneRead: "پڑھا ہوا نشان زد کریں" },
  fa: { title: "اعلان‌ها", unread: "خوانده نشده", caughtUp: "همه را خوانده‌اید", markRead: "علامت خوانده شد", none: "هنوز اعلانی نیست.", enable: "اعلان‌های مرورگر را فعال کنید", viewAll: "مشاهده همه اعلان‌ها", markOneRead: "علامت به عنوان خوانده شده" },
  he: { title: "התראות", unread: "לא נקראו", caughtUp: "הכל נקרא", markRead: "סמן כנקרא", none: "אין התראות עדיין.", enable: "הפעל התראות דפדפן", viewAll: "צפה בכל ההתראות", markOneRead: "סמן כנקרא" },
  nl: { title: "Meldingen", unread: "ongelezen", caughtUp: "Je bent bij", markRead: "Markeer gelezen", none: "Nog geen meldingen.", enable: "Schakel browsermeldingen in", viewAll: "Alle meldingen bekijken", markOneRead: "Markeer als gelezen" },
  fi: { title: "Ilmoitukset", unread: "lukematta", caughtUp: "Olet ajan tasalla", markRead: "Merkitse luetuksi", none: "Ei ilmoituksia.", enable: "Ota selainilmoitukset käyttöön", viewAll: "Kaikki ilmoitukset", markOneRead: "Merkitse luetuksi" },
  it: { title: "Notifiche", unread: "non lette", caughtUp: "Sei aggiornato", markRead: "Segna come letto", none: "Nessuna notifica.", enable: "Attiva gli avvisi del browser", viewAll: "Visualizza tutte le notifiche", markOneRead: "Segna come letto" },
  fr: { title: "Notifications", unread: "non lues", caughtUp: "Vous êtes à jour", markRead: "Marquer comme lu", none: "Aucune notification.", enable: "Activez les alertes du navigateur", viewAll: "Voir toutes les notifications", markOneRead: "Marquer comme lu" },
  ms: { title: "Pemberitahuan", unread: "belum dibaca", caughtUp: "Anda sudah terkini", markRead: "Tandakan dibaca", none: "Tiada pemberitahuan lagi.", enable: "Aktifkan amaran pelayar", viewAll: "Lihat semua pemberitahuan", markOneRead: "Tandakan sebagai dibaca" },
  th: { title: "การแจ้งเตือน", unread: "ยังไม่ได้อ่าน", caughtUp: "คุณอ่านหมดแล้ว", markRead: "ทำเครื่องหมายอ่านแล้ว", none: "ยังไม่มีการแจ้งเตือน", enable: "เปิดการแจ้งเตือนของเบราว์เซอร์", viewAll: "ดูการแจ้งเตือนทั้งหมด", markOneRead: "ทำเครื่องหมายว่าอ่านแล้ว" },
  si: { title: "දැනුම්දීම්", unread: "නොකියවූ", caughtUp: "ඔබ යාවත්කාලීනයි", markRead: "කියවූ ලෙස සලකුණු කරන්න", none: "දැනුම්දීම් නැත.", enable: "නව දැනුම්දීම් සඳහා බ්‍රවුසර් ඇලර්ට් සක්‍රිය කරන්න", viewAll: "සියලු දැනුම්දීම් බලන්න", markOneRead: "කියවූ බව සලකුණු කරන්න" },
};

function formatNotificationTime(value?: string) {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleString(undefined, {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function NotificationBell({ variant = "user" }: { variant?: "user" | "admin" }) {
  const { lang } = useLanguage();
  const {
    notifications,
    unreadCount,
    loading,
    permission,
    refresh,
    requestPermission,
    markAllRead,
    markOneRead,
    readIds,
  } = useNotifications();
  const t = notifText[lang] ?? notifText.en;

  return (
    <DropdownMenu onOpenChange={(open) => open && void refresh()}>
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          className="relative inline-flex h-9 w-9 items-center justify-center rounded-full border border-line bg-surface text-ink-soft transition-colors hover:bg-cream hover:text-ink"
          aria-label={t.title}
        >
          <Bell className="h-4 w-4" />
          {unreadCount > 0 && (
            <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-amberAccent px-1 text-[10px] font-bold text-[#141414]">
              {unreadCount > 9 ? "9+" : unreadCount}
            </span>
          )}
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-[340px] rounded-2xl border-line p-0">
        <div className="flex items-center justify-between border-b border-line px-4 py-3">
          <div>
            <p className="text-sm font-semibold text-ink">{t.title}</p>
            <p className="text-[11px] text-mutedInk">
              {unreadCount > 0 ? `${unreadCount} ${t.unread}` : t.caughtUp}
            </p>
          </div>
          {unreadCount > 0 && (
            <button
              type="button"
              onClick={() => void markAllRead()}
              className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-semibold text-leaf hover:bg-leaf-soft"
            >
              <CheckCheck className="h-3.5 w-3.5" />
              {t.markRead}
            </button>
          )}
        </div>

        <div className="max-h-80 overflow-y-auto">
          {loading && notifications.length === 0 ? (
            <div className="flex items-center justify-center px-4 py-8 text-mutedInk">
              <Loader2 className="h-4 w-4 animate-spin" />
            </div>
          ) : notifications.length === 0 ? (
            <p className="px-4 py-8 text-center text-sm text-mutedInk">
              {t.none}
            </p>
          ) : (
            notifications.slice(0, 5).map((item) => {
              const isRead = readIds.has(item._id);
              return (
                <div
                  key={item._id}
                  className={cn(
                    "group flex items-start gap-2 border-b border-line/70 px-4 py-3 last:border-0",
                    isRead ? "bg-surface" : "bg-cream/50"
                  )}
                >
                  {!isRead && (
                    <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-leaf" aria-label="Unread" />
                  )}
                  <div className={cn("flex-1", isRead && "opacity-70")}>
                    <p className={cn("text-sm font-semibold text-ink", isRead && "font-medium")}>
                      {item.title}
                    </p>
                    <p className="mt-0.5 line-clamp-2 text-xs text-ink-soft">{item.body}</p>
                    <p className="mt-1 text-[10px] text-mutedInk">
                      {formatNotificationTime(item.createdAt)}
                    </p>
                  </div>
                  {!isRead && (
                    <button
                      type="button"
                      onClick={() => void markOneRead(item._id)}
                      className="shrink-0 rounded-lg p-1 text-mutedInk opacity-0 transition-opacity hover:bg-surface hover:text-ink group-hover:opacity-100"
                      aria-label={t.markOneRead}
                      title={t.markOneRead}
                    >
                      <CheckCheck className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              );
            })
          )}
        </div>

        <div className="space-y-2 border-t border-line p-3">
          {permission !== "granted" && (
            <button
              type="button"
              onClick={() => void requestPermission()}
              className="w-full rounded-xl bg-limeAccent/50 px-3 py-2 text-left text-[11px] font-semibold text-ink transition-colors hover:bg-limeAccent/70"
            >
              {t.enable}
            </button>
          )}
          <Link
            href={variant === "admin" ? "/admin/notification" : "/dashboard/notification"}
            className="flex items-center justify-center gap-2 rounded-xl border border-line px-3 py-2 text-xs font-semibold text-ink transition-colors hover:bg-cream"
          >
            {t.viewAll}
            <ExternalLink className="h-3.5 w-3.5" />
          </Link>
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

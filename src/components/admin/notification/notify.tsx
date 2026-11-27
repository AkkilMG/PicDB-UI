"use client";

import { Bell, Trash2 } from "lucide-react";
import { useLanguage } from "@/contexts/language-context";
import { enAdmin, esAdmin, ruAdmin, hiAdmin, jaAdmin, ptAdmin, zhAdmin, arAdmin, deAdmin, filAdmin, viAdmin, bnAdmin, knAdmin, trAdmin, idAdmin, taAdmin, mrAdmin, teAdmin, mlAdmin, guAdmin, paAdmin, haAdmin, yoAdmin, igAdmin, mkAdmin, sqAdmin, urAdmin, faAdmin, heAdmin, nlAdmin, fiAdmin, itAdmin, frAdmin, msAdmin, thAdmin, siAdmin } from '@/config/text/admin.text';

const langTextMap = { en: enAdmin, es: esAdmin, ru: ruAdmin, hi: hiAdmin, ja: jaAdmin, pt: ptAdmin, zh: zhAdmin, ar: arAdmin, de: deAdmin, fil: filAdmin, vi: viAdmin, bn: bnAdmin, kn: knAdmin, tr: trAdmin, id: idAdmin, ta: taAdmin, mr: mrAdmin, te: teAdmin, ml: mlAdmin, gu: guAdmin, pa: paAdmin, ha: haAdmin, yo: yoAdmin, ig: igAdmin, mk: mkAdmin, sq: sqAdmin, ur: urAdmin, fa: faAdmin, he: heAdmin, nl: nlAdmin, fi: fiAdmin, it: itAdmin, fr: frAdmin, ms: msAdmin, th: thAdmin, si: siAdmin } as const;

interface MainNotifyListProps {
  data: any;
  handleNotificationClick: (id: string) => void;
  deleteList: (id: string) => void;
}

export default function MainNotifyList({
  data,
  handleNotificationClick,
  deleteList,
}: MainNotifyListProps) {
  const { lang } = useLanguage();
  const t = langTextMap[lang] ?? enAdmin;

  return (
    <section>
      <h2 className="mb-4 text-base font-semibold text-ink">{t.notify.allNotification}</h2>
      <div className="app-card divide-y divide-line overflow-hidden">
        {data && data.length > 0 ? (
          data.map((notify: any) => (
            <div
              key={notify["_id"]}
              className="flex cursor-pointer items-start gap-3 px-4 py-4 transition-colors hover:bg-cream/70"
              onClick={() => handleNotificationClick(notify["_id"])}
            >
              <span className="mt-0.5 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-xl bg-amberAccent/20 text-amber-600">
                <Bell className="h-4 w-4" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-ink">{notify.title}</p>
                <p className="mt-0.5 line-clamp-2 text-xs text-ink-soft">{notify.body}</p>
              </div>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  deleteList(notify["_id"]);
                }}
                className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg text-mutedInk transition-colors hover:bg-red-50 hover:text-red-600"
                aria-label="Delete notification"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))
        ) : (
          <div className="px-4 py-10 text-center text-sm text-mutedInk">
            {t.notify.noNotifications}
          </div>
        )}
      </div>
    </section>
  );
}

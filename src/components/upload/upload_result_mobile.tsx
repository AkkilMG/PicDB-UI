"use client";

import { useState } from "react";
import { enUpload, esUpload, ruUpload, hiUpload, jaUpload, ptUpload, zhUpload, arUpload, deUpload, filUpload, viUpload, bnUpload, knUpload, trUpload, idUpload, taUpload, mrUpload, teUpload, mlUpload, guUpload, paUpload, haUpload, yoUpload, igUpload, mkUpload, sqUpload, urUpload, faUpload, heUpload, nlUpload, fiUpload, itUpload, frUpload, msUpload, thUpload, siUpload } from '@/config/text/upload.text';
import { QRCodeSVG } from "qrcode.react";
import { useLanguage } from "@/contexts/language-context";
import { Check, Copy, Download, ExternalLink, Eye, X } from "lucide-react";

const langTextMap = { en: enUpload, es: esUpload, ru: ruUpload, hi: hiUpload, ja: jaUpload, pt: ptUpload, zh: zhUpload, ar: arUpload, de: deUpload, fil: filUpload, vi: viUpload, bn: bnUpload, kn: knUpload, tr: trUpload, id: idUpload, ta: taUpload, mr: mrUpload, te: teUpload, ml: mlUpload, gu: guUpload, pa: paUpload, ha: haUpload, yo: yoUpload, ig: igUpload, mk: mkUpload, sq: sqUpload, ur: urUpload, fa: faUpload, he: heUpload, nl: nlUpload, fi: fiUpload, it: itUpload, fr: frUpload, ms: msUpload, th: thUpload, si: siUpload } as const;

interface UploadResultProps {
  view: string;
  link: string;
  title: string;
  close: { close: boolean; setClose: (v: boolean) => void };
}

export default function UploadMobileResult({ view, link, title, close }: UploadResultProps) {
  const [showSection, setShowSection] = useState<"download" | "view">("download");
  const [copiedDownload, setCopiedDownload] = useState(false);
  const [copiedView, setCopiedView] = useState(false);
  const { lang } = useLanguage();
  const data = langTextMap[lang] ?? enUpload;

  const handleCopyToClipboard = async (clip: string, isView: boolean) => {
    try {
      await navigator.clipboard.writeText(clip);
      if (isView) {
        setCopiedView(true);
        setTimeout(() => setCopiedView(false), 1650);
      } else {
        setCopiedDownload(true);
        setTimeout(() => setCopiedDownload(false), 1650);
      }
    } catch (error) {
      console.log("Failed to copy to clipboard:", error);
    }
  };

  const fileType = title.split(".").pop()?.toUpperCase() || "IMG";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-3 backdrop-blur-sm">
      <div className="max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-line bg-cream p-4 shadow-2xl">
        <div className="flex items-start justify-between gap-3">
          <div className="flex min-w-0 items-center gap-2.5">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-leaf/10 text-leaf">
              <Check className="h-4 w-4" />
            </span>
            <div className="min-w-0">
              <h2 className="truncate text-sm font-semibold text-ink">
                {title.length > 26 ? title.substring(0, 26) + "..." : title}
              </h2>
              <span className="mt-0.5 inline-flex rounded-full bg-surface px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-mutedInk">
                {fileType}
              </span>
            </div>
          </div>
          <button
            type="button"
            onClick={() => close.setClose(true)}
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-line bg-surface text-ink-soft transition-colors hover:bg-cream hover:text-ink"
            aria-label={data.close}
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-4 flex rounded-xl border border-line bg-surface p-1">
          <button
            type="button"
            onClick={() => setShowSection("download")}
            className={`flex flex-1 items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold transition-colors ${
              showSection === "download" ? "bg-ink text-bg" : "text-ink-soft hover:bg-cream"
            }`}
          >
            <Download className="h-3.5 w-3.5" />
            {data.download}
          </button>
          <button
            type="button"
            onClick={() => setShowSection("view")}
            className={`flex flex-1 items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold transition-colors ${
              showSection === "view" ? "bg-ink text-bg" : "text-ink-soft hover:bg-cream"
            }`}
          >
            <Eye className="h-3.5 w-3.5" />
            {data.view}
          </button>
        </div>

        {showSection === "download" ? (
          <section className="app-card mt-3 p-4">
            <h3 className="text-sm font-semibold text-ink">{data.downloads.title}</h3>
            <p className="mt-1 text-xs text-mutedInk">{data.downloads.description}</p>

            <label className="app-label mt-4 block">{data.downloads.link}</label>
            <div className="mt-1.5 flex items-center gap-1 rounded-xl border border-line bg-surface p-1">
              <input
                type="text"
                value={link}
                className="min-w-0 flex-1 bg-transparent px-2 text-xs text-ink outline-none"
                readOnly
              />
              <button
                type="button"
                onClick={() => handleCopyToClipboard(link, false)}
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-mutedInk transition-colors hover:bg-cream hover:text-ink"
                aria-label={data.copy}
              >
                {copiedDownload ? <Check className="h-4 w-4 text-leaf" /> : <Copy className="h-4 w-4" />}
              </button>
              <button
                type="button"
                onClick={() => window.open(link, "_blank")}
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-mutedInk transition-colors hover:bg-cream hover:text-ink"
                aria-label={data.openDownload}
              >
                <ExternalLink className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 flex flex-col items-center">
              <div className="rounded-xl border border-line bg-surface p-3">
                {link && <QRCodeSVG value={link} size={128} level="Q" />}
              </div>
              <p className="mt-2 text-center text-xs text-mutedInk">{data.scan}</p>
            </div>
          </section>
        ) : (
          <section className="app-card mt-3 p-4">
            <h3 className="text-sm font-semibold text-ink">{data.views.title}</h3>
            <p className="mt-1 text-xs text-mutedInk">{data.views.description}</p>

            <div className="mt-3 flex justify-center overflow-hidden rounded-xl border border-line bg-surface p-2">
              {link && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  draggable={false}
                  src={link || "assets/icons/error.webp"}
                  alt={title || "Preview"}
                  className="max-h-56 w-full rounded-lg object-contain"
                />
              )}
            </div>

            <label className="app-label mt-4 block">{data.views.link}</label>
            <div className="mt-1.5 flex items-center gap-1 rounded-xl border border-line bg-surface p-1">
              <input
                type="text"
                value={view}
                className="min-w-0 flex-1 bg-transparent px-2 text-xs text-ink outline-none"
                readOnly
              />
              <button
                type="button"
                onClick={() => handleCopyToClipboard(view, true)}
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-mutedInk transition-colors hover:bg-cream hover:text-ink"
                aria-label={data.copy}
              >
                {copiedView ? <Check className="h-4 w-4 text-leaf" /> : <Copy className="h-4 w-4" />}
              </button>
              <button
                type="button"
                onClick={() => window.open(view, "_blank")}
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-mutedInk transition-colors hover:bg-cream hover:text-ink"
                aria-label={data.openView}
              >
                <ExternalLink className="h-4 w-4" />
              </button>
            </div>
          </section>
        )}
      </div>
    </div>
  );
}

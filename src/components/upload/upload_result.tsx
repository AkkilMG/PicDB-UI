"use client";

import { useState } from "react";
import { enUpload, esUpload, ruUpload, hiUpload, jaUpload, ptUpload, zhUpload, arUpload, deUpload, filUpload, viUpload, bnUpload, knUpload, trUpload, idUpload, taUpload, mrUpload, teUpload, mlUpload, guUpload, paUpload, haUpload, yoUpload, igUpload, mkUpload, sqUpload, urUpload, faUpload, heUpload, nlUpload, fiUpload, itUpload, frUpload, msUpload, thUpload, siUpload } from '@/config/text/upload.text';
import { QRCodeSVG } from "qrcode.react";
import { useLanguage } from "@/contexts/language-context";
import { Check, Copy, Download, ExternalLink, Eye, Share2, X } from "lucide-react";

const langTextMap = { en: enUpload, es: esUpload, ru: ruUpload, hi: hiUpload, ja: jaUpload, pt: ptUpload, zh: zhUpload, ar: arUpload, de: deUpload, fil: filUpload, vi: viUpload, bn: bnUpload, kn: knUpload, tr: trUpload, id: idUpload, ta: taUpload, mr: mrUpload, te: teUpload, ml: mlUpload, gu: guUpload, pa: paUpload, ha: haUpload, yo: yoUpload, ig: igUpload, mk: mkUpload, sq: sqUpload, ur: urUpload, fa: faUpload, he: heUpload, nl: nlUpload, fi: fiUpload, it: itUpload, fr: frUpload, ms: msUpload, th: thUpload, si: siUpload } as const;

interface UploadResultProps {
  view: string;
  link: string;
  title: string;
  close: { close: boolean; setClose: (v: boolean) => void };
}

export default function UploadResult({ view, link, title, close }: UploadResultProps) {
  const { lang } = useLanguage();
  const data = langTextMap[lang] ?? enUpload;
  const [copiedDownload, setCopiedDownload] = useState(false);
  const [copiedView, setCopiedView] = useState(false);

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

  const handleShare = async (url: string) => {
    const shareData = {
      title: "PikDB",
      text: data.share.message,
      url: url,
    };
    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch (error) {
        console.log("Error sharing content:", error);
      }
    } else {
      alert(data.share.notSupported);
    }
  };

  const fileType = title.split(".").pop()?.toUpperCase() || "IMG";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-sm">
      <div className="max-h-[92vh] w-full max-w-5xl overflow-y-auto rounded-2xl border border-line bg-cream p-4 shadow-2xl sm:p-6">
        <div className="flex items-start justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-leaf/10 text-leaf">
              <Check className="h-5 w-5" />
            </span>
            <div className="min-w-0">
              <h2 className="truncate text-base font-semibold text-ink sm:text-lg" title={title}>
                {title.length > 50 ? title.substring(0, 50) + "..." : title}
              </h2>
              <span className="mt-1 inline-flex rounded-full bg-surface px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-mutedInk">
                {fileType}
              </span>
            </div>
          </div>
          <button
            type="button"
            onClick={() => close.setClose(true)}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-line bg-surface text-ink-soft transition-colors hover:bg-cream hover:text-ink"
            aria-label={data.close}
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-5 grid gap-4 lg:grid-cols-2">
          <section className="app-card p-4 sm:p-5">
            <div className="flex items-center gap-2">
              <Download className="h-4 w-4 text-leaf" />
              <h3 className="text-sm font-semibold text-ink">{data.downloads.title}</h3>
            </div>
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
                onClick={() => handleShare(link)}
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-mutedInk transition-colors hover:bg-cream hover:text-ink"
                aria-label={data.shareAction}
              >
                <Share2 className="h-4 w-4" />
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

            <div className="mt-5 flex flex-col items-center">
              <div className="rounded-2xl border border-line bg-surface p-3">
                {link && <QRCodeSVG value={link} size={140} level="Q" />}
              </div>
              <p className="mt-2 text-center text-xs text-mutedInk">{data.scan}</p>
            </div>
          </section>

          <section className="app-card p-4 sm:p-5">
            <div className="flex items-center gap-2">
              <Eye className="h-4 w-4 text-leaf" />
              <h3 className="text-sm font-semibold text-ink">{data.views.title}</h3>
            </div>
            <p className="mt-1 text-xs text-mutedInk">{data.views.description}</p>

            <div className="mt-4 flex justify-center overflow-hidden rounded-xl border border-line bg-surface p-2">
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
        </div>
      </div>
    </div>
  );
}

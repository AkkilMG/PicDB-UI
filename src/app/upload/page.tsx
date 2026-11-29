"use client";

import QuotaBanner from "@/components/dashboard/quota-banner";
import Upload from "@/components/upload/upload";
import UploadResult from "@/components/upload/upload_result";
import UploadMobileResult from "@/components/upload/upload_result_mobile";
import { useMediaQuery } from "@/hooks/use-media-query";
import { useCallback, useEffect, useState } from "react";
import { useLibrary } from "@/contexts/library-context";
import { useLanguage } from "@/contexts/language-context";
import { useIdentity } from "@/components/identity/identity-provider";
import { enUpload, esUpload, ruUpload, hiUpload, jaUpload, ptUpload, zhUpload, arUpload, deUpload, filUpload, viUpload, bnUpload, knUpload, trUpload, idUpload, taUpload, mrUpload, teUpload, mlUpload, guUpload, paUpload, haUpload, yoUpload, igUpload, mkUpload, sqUpload, urUpload, faUpload, heUpload, nlUpload, fiUpload, itUpload, frUpload, msUpload, thUpload, siUpload } from '@/config/text/upload.text';
import Link from "next/link";
import { LogIn, X } from "lucide-react";

const langTextMap = { en: enUpload, es: esUpload, ru: ruUpload, hi: hiUpload, ja: jaUpload, pt: ptUpload, zh: zhUpload, ar: arUpload, de: deUpload, fil: filUpload, vi: viUpload, bn: bnUpload, kn: knUpload, tr: trUpload, id: idUpload, ta: taUpload, mr: mrUpload, te: teUpload, ml: mlUpload, gu: guUpload, pa: paUpload, ha: haUpload, yo: yoUpload, ig: igUpload, mk: mkUpload, sq: sqUpload, ur: urUpload, fa: faUpload, he: heUpload, nl: nlUpload, fi: fiUpload, it: itUpload, fr: frUpload, ms: msUpload, th: thUpload, si: siUpload } as const;

export default function UploadPage() {
    const [link, setLink] = useState<string>('');
    const [title, setTitle] = useState<string>('');
    const [view, setView] = useState<string>('');
    const [id, setId] = useState<string>('');
    const [close, setClose] = useState<boolean>(true);
    const [result, setResult] = useState<{ id: string; link: string; title: string; view: string, createdOn: any }[]>([]);
    const isMobile = useMediaQuery(720);
    const [progress, setProgress] = useState(0);
    const { quotaExceeded, refresh } = useLibrary();
    const { refresh: refreshIdentity } = useIdentity();
    const [gateOpen, setGateOpen] = useState(false);
    const { lang } = useLanguage();
    const t = langTextMap[lang] ?? enUpload;
    const gate = t.gate;

    useEffect(() => {
        if (!id) return;
        const found = result.find(item => item.id === id);
        if (found) {
            setLink(found.link);
            setTitle(found.title);
            setView(found.view);
            setClose(false);
        }
    }, [id, result]);

    const handleClose = useCallback(() => {
        setClose(true);
        setId('');
        setLink('');
        setTitle('');
        setView('');
    }, []);

    const uploadFile = async (
        file: any,
        _signal?: AbortSignal,
        options?: { secured?: boolean; password?: string }
    ) => {
        const policy = localStorage.getItem("policyAccepted")?.toLowerCase() === "true";
        if (!policy) {
            alert(t.alerts.acceptPolicy);
            return { success: false };
        }
        if (!file) {
            alert(t.alerts.selectImage);
            return  { success: false };
        }
        if (file.size / (1024 * 1024) > 65) {
            alert(t.alerts.tooLarge);
            return { success: false };
        }
        if (quotaExceeded) {
            setGateOpen(true);
            return { success: false };
        }
        const wantSecure = !!options?.secured;
        const securePassword = options?.password ?? "";
        if (wantSecure && securePassword.trim().length < 4) {
            alert(t.secure.passwordMin);
            return { success: false };
        }
        try {
            const formData = new FormData();
            formData.append('file', file, file.name);
            if (wantSecure && securePassword) {
                formData.append('secured', 'true');
                formData.append('password', securePassword);
            }

            return await new Promise<{ success: boolean }>((resolve) => {
                const xhr = new XMLHttpRequest();
                xhr.open('POST', '/api/v1/upload');
                xhr.upload.onprogress = (e) => {
                    if (e.lengthComputable) {
                        setProgress(Math.round((e.loaded / e.total) * 100));
                    }
                };
                xhr.onload = async () => {
                    try {
                        const response = JSON.parse(xhr.responseText);
                        if (xhr.status === 403 && response.code === "UPLOAD_QUOTA_EXCEEDED") {
                            setGateOpen(true);
                            resolve({ success: false });
                            return;
                        }
                        // Uploading is free and needs no sign-in: a visitor with no
                        // identity is given an anonymous session server-side, so the
                        // app no longer redirects to the auth platform here. A 401/409
                        // can still occur for a resolved-but-incomplete account — show
                        // the server message instead of dead-ending or redirecting.
                        if (response['success'] === true) {
                            const newEntry = {
                                id: response['id'],
                                link: response['durl'],
                                title: file.name,
                                size: file.size,
                                view: response['vurl'],
                                type: file.type,
                            };
                            setResult(prev => [...prev, { ...newEntry, createdOn: new Date().toISOString() }]);
                            // Refresh identity first: a first-time anonymous upload
                            // creates the anon session (cookies set on this very
                            // response), so re-fetching /identity/me lets the client
                            // pick up the new anon identity. The library provider
                            // reloads automatically whenever identity changes, which
                            // makes anonymous uploads show up on /dashboard without a
                            // full reload. We also refresh the library directly so a
                            // signed-in user's new image appears immediately.
                            void refreshIdentity();
                            void refresh();
                            resolve({ success: true });
                        } else {
                            alert(response['error'] || t.alerts.uploadFailed);
                            resolve({ success: false });
                        }
                    } catch {
                        alert(t.alerts.parseError);
                        resolve({ success: false });
                    }
                };
                xhr.onerror = () => {
                    alert(t.alerts.uploadError);
                    resolve({ success: false });
                };
                xhr.send(formData);
            });
        } catch (error) {
            alert(t.alerts.uploadErrorShort);
            return { success: false };
        }
    };

    return (
        <div className="space-y-6">
            { (id && !close) && (isMobile
                ? <UploadMobileResult view={view} link={link} title={title} close={{ close, setClose: handleClose }} />
                : <UploadResult view={view} link={link} title={title} close={{ close, setClose: handleClose }} />
            )}
            {gateOpen && (
                <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm" onClick={() => setGateOpen(false)}>
                    <div className="relative w-full max-w-md rounded-2xl border border-line bg-cream p-6 shadow-xl" onClick={(e) => e.stopPropagation()}>
                        <button className="absolute right-3 top-3 rounded-lg p-1 text-mutedInk hover:bg-surface hover:text-ink" onClick={() => setGateOpen(false)} aria-label={gate.close}>
                            <X className="h-5 w-5" />
                        </button>
                        <h2 className="mb-2 text-xl font-semibold text-ink">{gate.title}</h2>
                        <p className="mb-1 text-sm text-ink-soft">
                            {gate.bodyPrefix} <span className="font-medium">{gate.limit}</span>.{" "}
                            {gate.bodySuffix}
                        </p>
                        <p className="mb-6 text-sm text-mutedInk">
                            {gate.deletedNote}
                        </p>
                        <div className="flex gap-3">
                            <Link href="/signin" className="app-btn-primary flex-1">
                                <LogIn className="h-4 w-4" />
                                {gate.signIn}
                            </Link>
                            <Link href="/signup" className="app-btn-ghost flex-1">
                                {gate.createAccount}
                            </Link>
                        </div>
                    </div>
                </div>
            )}
            <QuotaBanner text={t as any} />
            <Upload uploadFile={uploadFile} progress={progress} result={result} setId={setId} />
        </div>
    );
}

"use client";

import QuotaBanner from "@/components/dashboard/quota-banner";
import Upload from "@/components/upload/upload";
import UploadResult from "@/components/upload/upload_result";
import UploadMobileResult from "@/components/upload/upload_result_mobile";
import { useMediaQuery } from "@/hooks/use-media-query";
import { useCallback, useEffect, useState } from "react";
import { useLibrary } from "@/contexts/library-context";
import { useLanguage } from "@/contexts/language-context";
import { enUpload, esUpload, hiUpload, ruUpload } from "@/config/text/upload.text";
import Link from "next/link";
import { LogIn, X } from "lucide-react";

const langTextMap = { en: enUpload, es: esUpload, ru: ruUpload, hi: hiUpload } as const;

export default function UploadPage() {
    const [link, setLink] = useState<string>('');
    const [title, setTitle] = useState<string>('');
    const [view, setView] = useState<string>('');
    const [id, setId] = useState<string>('');
    const [close, setClose] = useState<boolean>(true);
    const [result, setResult] = useState<{ id: string; link: string; title: string; view: string, createdOn: any }[]>([]);
    const isMobile = useMediaQuery(720);
    const [progress, setProgress] = useState(0);
    const { quotaExceeded } = useLibrary();
    const [gateOpen, setGateOpen] = useState(false);
    const { lang } = useLanguage();
    const t = langTextMap[lang] ?? enUpload;
    const gate = t.gate;

    useEffect(() => {
        if (!id || close) return;
        const found = result.find(item => item.id === id);
        if (found) {
            setLink(found.link);
            setTitle(found.title);
            setView(found.view);
            setClose(false);
        }
    }, [id, result, close]);

    const handleClose = useCallback(() => {
        setClose(true);
        setId('');
        setLink('');
        setTitle('');
        setView('');
    }, []);

    const uploadFile = async (file: any) => {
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
        try {
            const formData = new FormData();
            formData.append('file', file, file.name);

            return await new Promise<{ success: boolean }>((resolve) => {
                const xhr = new XMLHttpRequest();
                xhr.open('POST', '/api/upload');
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
                        // Not logged in yet (no identity / no username). Uploading is
                        // free but needs at least a guest login — send them to sign in
                        // rather than dead-ending on an alert.
                        if (xhr.status === 401 || xhr.status === 409) {
                            window.location.href = "/signin?callbackUrl=/upload";
                            resolve({ success: false });
                            return;
                        }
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

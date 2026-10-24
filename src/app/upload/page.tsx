"use client";

import NotificationButtons from "@/components/dashboard/notification";
import Sidenav from "@/components/dashboard/sidenav";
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
    const { addImage, quotaExceeded } = useLibrary();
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
                xhr.open('POST', 'https://picdb-api.arkynox.com/upload');
                xhr.upload.onprogress = (e) => {
                    if (e.lengthComputable) {
                        setProgress(Math.round((e.loaded / e.total) * 100));
                    }
                };
                xhr.onload = async () => {
                    try {
                        const response = JSON.parse(xhr.responseText);
                        if (response['success'] === true) {
                            const newEntry = {
                                id: response['id'],
                                link: response['durl'],
                                title: file.name,
                                size: file.size,
                                view: response['vurl'],
                                type: file.type,
                            };
                            const saved = await addImage(newEntry);
                            if (!saved) {
                                setGateOpen(true);
                                resolve({ success: false });
                                return;
                            }
                            setResult(prev => [...prev, { ...newEntry, createdOn: new Date().toISOString() }]);
                            resolve({ success: true });
                        } else {
                            alert(t.alerts.uploadFailed);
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
        <div className="h-screen bg-gray-50">
            <NotificationButtons />
            { (id && !close) && (isMobile
                ? <UploadMobileResult view={view} link={link} title={title} close={{ close, setClose: handleClose }} />
                : <UploadResult view={view} link={link} title={title} close={{ close, setClose: handleClose }} />
            )}
            {gateOpen && (
                <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 p-4" onClick={() => setGateOpen(false)}>
                    <div className="bg-white rounded-2xl shadow-xl max-w-md w-full p-6 relative" onClick={(e) => e.stopPropagation()}>
                        <button className="absolute top-3 right-3 text-gray-400 hover:text-gray-600" onClick={() => setGateOpen(false)} aria-label={gate.close}>
                            <X className="h-5 w-5" />
                        </button>
                        <h2 className="text-xl font-semibold text-gray-900 mb-2">{gate.title}</h2>
                        <p className="text-sm text-gray-600 mb-1">
                            {gate.bodyPrefix} <span className="font-medium">{gate.limit}</span>.{" "}
                            {gate.bodySuffix}
                        </p>
                        <p className="text-sm text-gray-500 mb-6">
                            {gate.deletedNote}
                        </p>
                        <div className="flex gap-3">
                            <Link href="/auth/signin" className="flex-1 inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 text-sm font-medium">
                                <LogIn className="h-4 w-4" />
                                {gate.signIn}
                            </Link>
                            <Link href="/auth/signup" className="flex-1 inline-flex items-center justify-center rounded-lg border border-gray-300 bg-white hover:bg-gray-50 text-gray-700 px-4 py-2.5 text-sm font-medium">
                                {gate.createAccount}
                            </Link>
                        </div>
                    </div>
                </div>
            )}
            <div className="flex flex-col md:flex-row h-screen bg-gray-50">
                <Sidenav />
                <main className="flex-1 p-4 md:p-8 bg-gray-50 overflow-y-auto">
                    <QuotaBanner text={t as any} />
                    <Upload uploadFile={uploadFile} progress={progress} result={result} setId={setId} />
                </main>
            </div>
        </div>
    );
}

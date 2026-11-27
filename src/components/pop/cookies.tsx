"use client";

import { enPop, esPop, ruPop, hiPop, jaPop, ptPop, zhPop, arPop, dePop, filPop, viPop, bnPop, knPop, trPop, idPop, taPop, mrPop, tePop, mlPop, guPop, paPop, haPop, yoPop, igPop, mkPop, sqPop, urPop, faPop, hePop, nlPop, fiPop, itPop, frPop, msPop, thPop, siPop } from '@/config/text/pop.text';
import { useState, useEffect } from "react";
import Image from "next/image";
import { useLanguage } from "@/contexts/language-context";

const langTextMap = { en: enPop.cookies, es: esPop.cookies, ru: ruPop.cookies, hi: hiPop.cookies, ja: jaPop.cookies, pt: ptPop.cookies, zh: zhPop.cookies, ar: arPop.cookies, de: dePop.cookies, fil: filPop.cookies, vi: viPop.cookies, bn: bnPop.cookies, kn: knPop.cookies, tr: trPop.cookies, id: idPop.cookies, ta: taPop.cookies, mr: mrPop.cookies, te: tePop.cookies, ml: mlPop.cookies, gu: guPop.cookies, pa: paPop.cookies, ha: haPop.cookies, yo: yoPop.cookies, ig: igPop.cookies, mk: mkPop.cookies, sq: sqPop.cookies, ur: urPop.cookies, fa: faPop.cookies, he: hePop.cookies, nl: nlPop.cookies, fi: fiPop.cookies, it: itPop.cookies, fr: frPop.cookies, ms: msPop.cookies, th: thPop.cookies, si: siPop.cookies } as const;

export default function Cookies() {
    const [isVisible, setIsVisible] = useState(false);
    const { lang } = useLanguage();
    const data = langTextMap[lang] ?? enPop.cookies;

    useEffect(() => {
        const cookiesAccepted = localStorage.getItem("cookiesAccepted") === "true";
        if (!cookiesAccepted) {
            setIsVisible(true);
        }
    }, []);

    const handleDismiss = () => {
        setIsVisible(false);
        localStorage.setItem("cookiesAccepted", "true");
    };

    if (!isVisible) {
        return null;
    }

    return (
        <div className="fixed bottom-4 left-4 z-50 w-11/12 md:w-3/4 lg:w-1/2 mx-auto">
            <div className="flex flex-col items-start justify-between rounded-xl bg-[#172033] p-4 text-[#FFF8E1] md:flex-row md:items-center md:rounded-full lg:rounded-full">
                <div className="flex flex-grow items-start px-4 py-2 md:items-center md:py-3">
                    <Image draggable={false} src="/assets/icons/cookies.svg" alt="Cookie Icon" width={32} height={32} className="mr-4 h-8 w-8 text-limeAccent" />
                    <div>
                        <p className="text-sm font-medium md:text-base lg:text-lg">
                            {data.message}
                            <a draggable={false} href="/policy/cookies" className="font-medium text-limeAccent hover:underline">
                                {" "}
                                {data.learnMore}
                            </a>
                        </p>
                    </div>
                </div>
                <button onClick={handleDismiss}
                    className="mt-2 flex w-full items-center justify-center rounded-full bg-limeAccent px-4 py-2 text-sm font-semibold text-[#141414] md:mt-0 md:w-auto md:px-6 md:py-2 md:text-base">
                    <Image draggable={false} src="/assets/icons/tick.svg" alt="Checkmark" width={16} height={16} className="h-4 w-4 mr-1" />
                    {data.okay}
                </button>
            </div>
        </div>
    );
}

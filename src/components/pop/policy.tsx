"use client";

import { enPop, esPop, ruPop, hiPop, jaPop, ptPop, zhPop, arPop, dePop, filPop, viPop, bnPop, knPop, trPop, idPop, taPop, mrPop, tePop, mlPop, guPop, paPop, haPop, yoPop, igPop, mkPop, sqPop, urPop, faPop, hePop, nlPop, fiPop, itPop, frPop, msPop, thPop, siPop } from '@/config/text/pop.text';
import { useState, useEffect } from "react";
import Image from "next/image";
import { useLanguage } from "@/contexts/language-context";

const langTextMap = { en: enPop.policy, es: esPop.policy, ru: ruPop.policy, hi: hiPop.policy, ja: jaPop.policy, pt: ptPop.policy, zh: zhPop.policy, ar: arPop.policy, de: dePop.policy, fil: filPop.policy, vi: viPop.policy, bn: bnPop.policy, kn: knPop.policy, tr: trPop.policy, id: idPop.policy, ta: taPop.policy, mr: mrPop.policy, te: tePop.policy, ml: mlPop.policy, gu: guPop.policy, pa: paPop.policy, ha: haPop.policy, yo: yoPop.policy, ig: igPop.policy, mk: mkPop.policy, sq: sqPop.policy, ur: urPop.policy, fa: faPop.policy, he: hePop.policy, nl: nlPop.policy, fi: fiPop.policy, it: itPop.policy, fr: frPop.policy, ms: msPop.policy, th: thPop.policy, si: siPop.policy } as const;

export default function Policy() { 
    const [isVisible, setIsVisible] = useState(false);
    const { lang } = useLanguage();
    const data = langTextMap[lang] ?? enPop.policy;
    useEffect(() => {
        const policyAccepted = localStorage.getItem("policyAccepted") === "true";
        if (!policyAccepted) {
            setIsVisible(true);
        }
    }, []);

    const handleDismiss = () => {
        setIsVisible(false);
        localStorage.setItem("policyAccepted", "true");
    };

    if (!isVisible) {
        return null;
    }

    return (
        <div className="fixed bottom-4 left-4 z-50 w-11/12 md:w-3/4 lg:w-1/2 mx-auto">
            <div className="flex flex-col items-start justify-between rounded-xl bg-[#172033] p-4 text-[#FFF8E1] md:flex-row md:items-center md:rounded-full lg:rounded-full">
                <div className="flex flex-grow items-start px-4 py-2 md:items-center md:py-3">
                    <Image draggable={false} src="/assets/icons/policy.svg" alt="Policy Icon" width={32} height={32} className="mr-4 h-8 w-8 text-limeAccent" />
                    <div>
                        <p className="text-sm font-medium md:text-base lg:text-lg">
                            {data.message}
                            <a draggable={false} href="/policy/privacy" className="font-medium text-limeAccent hover:underline">
                                {" "}
                                {data.privacyLink}
                            </a>
                            <a draggable={false} href="/policy/terms-of-service" className="font-medium text-limeAccent hover:underline">
                                {" "} <span className="text-[#FFF8E1]/60">|</span> {" "}
                                {data.termsLink}
                            </a>
                        </p>
                    </div>
                </div>
                <button onClick={handleDismiss}
                    className="mt-2 flex w-full items-center justify-center rounded-full bg-limeAccent px-4 py-2 text-sm font-semibold text-[#141414] md:mt-0 md:w-auto md:px-6 md:py-2 md:text-base">
                    <Image draggable={false} src="/assets/icons/tick.svg" alt="Checkmark" width={16} height={16} className="h-4 w-4 mr-1" />
                    {data.agree}
                </button>
            </div>
        </div>
    );
}

import { enUpload, esUpload, ruUpload, hiUpload, jaUpload, ptUpload, zhUpload, arUpload, deUpload, filUpload, viUpload, bnUpload, knUpload, trUpload, idUpload, taUpload, mrUpload, teUpload, mlUpload, guUpload, paUpload, haUpload, yoUpload, igUpload, mkUpload, sqUpload, urUpload, faUpload, heUpload, nlUpload, fiUpload, itUpload, frUpload, msUpload, thUpload, siUpload } from '@/config/text/upload.text';
import { useEffect, useState } from "react";
import { useLanguage } from "@/contexts/language-context";

const langTextMap = { en: enUpload, es: esUpload, ru: ruUpload, hi: hiUpload, ja: jaUpload, pt: ptUpload, zh: zhUpload, ar: arUpload, de: deUpload, fil: filUpload, vi: viUpload, bn: bnUpload, kn: knUpload, tr: trUpload, id: idUpload, ta: taUpload, mr: mrUpload, te: teUpload, ml: mlUpload, gu: guUpload, pa: paUpload, ha: haUpload, yo: yoUpload, ig: igUpload, mk: mkUpload, sq: sqUpload, ur: urUpload, fa: faUpload, he: heUpload, nl: nlUpload, fi: fiUpload, it: itUpload, fr: frUpload, ms: msUpload, th: thUpload, si: siUpload } as const;

export default function DropUpload({ uploadFile }: { uploadFile: (file: any) => Promise<any> }) {
    const [dragging, setDragging] = useState(false);
    const { lang } = useLanguage();
    const data = langTextMap[lang] ?? enUpload;
    useEffect(() => {
        const handleWindowDragOver = (event: any) => {
            setDragging(true);
            event.preventDefault();
        };
        const handleWindowDrop = async (event: any) => {
            setDragging(false);
            await uploadFile(event.dataTransfer?.files);
            event.preventDefault();
        };

        window.addEventListener('dragover', handleWindowDragOver);
        window.addEventListener('drop', handleWindowDrop);

        return () => {
        window.removeEventListener('dragover', handleWindowDragOver);
        window.removeEventListener('drop', handleWindowDrop);
        };
    }, []);
    return (
        <div className={`fixed inset-0 z-50 ${dragging ? 'flex' : 'hidden'} items-center justify-center bg-black/40 backdrop-blur-sm`}
          onDragOver={(e) => {setDragging(true); e.preventDefault();}}
          onDragEnter={(e) => {setDragging(true); e.preventDefault();}}
          onDragLeave={(e) => {setDragging(false); e.preventDefault();}}
          onDrop={(e) => {setDragging(false); e.preventDefault();}}
        >
          <div className="relative w-full h-full flex items-center justify-center">
            <img draggable={false} src="assets/icons/corner.svg" style={{left: "34px", top: "34px", position: "absolute"}} alt="corner" />
            <img draggable={false} src="assets/icons/corner.svg" style={{right: "34px", top: "34px", position: "absolute", transform: "rotate(90deg)"}} alt="corner" />
            <img draggable={false} src="assets/icons/corner.svg" style={{left: "34px", bottom: "34px", position: "absolute", transform: "rotate(270deg)"}} alt="corner" />
            <img draggable={false} src="assets/icons/corner.svg" style={{right: "34px", bottom: "34px", position: "absolute", transform: "rotate(180deg)"}} alt="corner" />
            
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="rounded-2xl bg-surface px-6 py-3 text-3xl font-bold text-ink shadow-xl">{data.drop}</span>
            </div>
          </div>
        </div>
    );
}
"use client";

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import UploadMobileResult from '../../upload/upload_result_mobile';
import UploadResult from '../../upload/upload_result';
import { enDashboard, esDashboard, ruDashboard, hiDashboard, jaDashboard, ptDashboard, zhDashboard, arDashboard, deDashboard, filDashboard, viDashboard, bnDashboard, knDashboard, trDashboard, idDashboard, taDashboard, mrDashboard, teDashboard, mlDashboard, guDashboard, paDashboard, haDashboard, yoDashboard, igDashboard, mkDashboard, sqDashboard, urDashboard, faDashboard, heDashboard, nlDashboard, fiDashboard, itDashboard, frDashboard, msDashboard, thDashboard, siDashboard } from '@/config/text/dashboard.text';
import MainDashboardHeader from '../main/header';
import MainTrashList from './list';
import { useLanguage } from '@/contexts/language-context';
import { useMediaQuery } from '@/hooks/use-media-query';
import { useLibrary } from '@/contexts/library-context';

const langTextMap = { en: enDashboard, es: esDashboard, ru: ruDashboard, hi: hiDashboard, ja: jaDashboard, pt: ptDashboard, zh: zhDashboard, ar: arDashboard, de: deDashboard, fil: filDashboard, vi: viDashboard, bn: bnDashboard, kn: knDashboard, tr: trDashboard, id: idDashboard, ta: taDashboard, mr: mrDashboard, te: teDashboard, ml: mlDashboard, gu: guDashboard, pa: paDashboard, ha: haDashboard, yo: yoDashboard, ig: igDashboard, mk: mkDashboard, sq: sqDashboard, ur: urDashboard, fa: faDashboard, he: heDashboard, nl: nlDashboard, fi: fiDashboard, it: itDashboard, fr: frDashboard, ms: msDashboard, th: thDashboard, si: siDashboard } as const;

export default function Trash() {
  const [link, setLink] = useState('');
  const [title, setTitle] = useState('');
  const [view, setView] = useState('');
  const [id, setId] = useState('');
  const [close, setClose] = useState(true);
  const [result, setResult] = useState<any[]>([]);
  const [fullResult, setFullResult] = useState<any[]>([]);
  const { lang } = useLanguage();
  const data = useMemo(() => langTextMap[lang] ?? enDashboard, [lang]);
  const isMobile = useMediaQuery(720);
  const { trash, purge, restore } = useLibrary();

  useEffect(() => {
    setResult(trash);
    setFullResult(trash);
  }, [trash]);

  useEffect(() => {
    if (!id || close) return;
    const found = result.find((item: any) => item.id === id);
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

  const deleteList = useCallback((id: string) => {
    purge(id);
  }, [purge]);

  const restoreItem = useCallback((id: string) => {
    restore(id);
  }, [restore]);

  const searchForImage = useCallback((text: string) => {
    setResult(text ? fullResult.filter(item => item.title.toLowerCase().includes(text.toLowerCase())) : fullResult);
  }, [fullResult]);

  return (
    <>
    { (id && !close) && (isMobile
      ? <UploadMobileResult view={view} link={link} title={title} close={{ close, setClose: handleClose }} />
      : <UploadResult view={view} link={link} title={title} close={{ close, setClose: handleClose }} />
    )}
    <div className="space-y-6">
      <MainDashboardHeader data={data} searchForImage={searchForImage} />
      <MainTrashList text={data} data={result} setId={setId} deleteList={deleteList} restoreItem={restoreItem} />
    </div>
    </>
  );
}

"use client";

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import Sidenav from '../sidenav';
import UploadMobileResult from '../../upload/upload_result_mobile';
import UploadResult from '../../upload/upload_result';
import { enDashboard, esDashboard, hiDashboard, ruDashboard } from '@/config/text/dashboard.text';
import MainDashboardHeader from '../main/header';
import MainDashboardList from '../main/list';
import MoveImageDialog from '../folder/move-dialog';
import { useLanguage } from '@/contexts/language-context';
import { useMediaQuery } from '@/hooks/use-media-query';
import { useLibrary } from '@/contexts/library-context';
import { ImageEntry } from '@/lib/types';

const langTextMap = { en: enDashboard, es: esDashboard, ru: ruDashboard, hi: hiDashboard } as const;

export default function Favorite() {
  const [link, setLink] = useState<string>('');
  const [title, setTitle] = useState<string>('');
  const [view, setView] = useState<string>('');
  const [id, setId] = useState<string>('');
  const [close, setClose] = useState<boolean>(true);
  const [result, setResult] = useState<ImageEntry[]>([]);
  const [fullResult, setFullResult] = useState<ImageEntry[]>([]);
  const [moveTarget, setMoveTarget] = useState<string | null>(null);

  const { lang } = useLanguage();
  const data = useMemo(() => langTextMap[lang] ?? enDashboard, [lang]);
  const isMobile = useMediaQuery(720);
  const { images, softDelete, toggleFavorite, moveImage } = useLibrary();

  const favorites = useMemo(() => images.filter((item) => item.favorite && !item.deleted), [images]);

  useEffect(() => {
    setResult(favorites);
    setFullResult(favorites);
  }, [favorites]);

  useEffect(() => {
    if (!id || close) return;
    const found = favorites.find((item) => item.id === id);
    if (found) {
      setLink(found.link);
      setTitle(found.title);
      setView(found.view);
      setClose(false);
    }
  }, [id, favorites, close]);

  useEffect(() => {
    if (close) {
      setId('');
      setLink('');
      setTitle('');
      setView('');
    }
  }, [close]);

  const deleteList = useCallback((id: string) => {
    softDelete(id);
  }, [softDelete]);

  const favoriteList = useCallback((id: string) => {
    toggleFavorite(id);
  }, [toggleFavorite]);

  const searchForImage = useCallback((text: string) => {
    setResult(text ? fullResult.filter(item => item.title.toLowerCase().includes(text.toLowerCase())) : fullResult);
  }, [fullResult]);

  return (
    <>
    { (id && !close) && (isMobile
      ? <UploadMobileResult view={view} link={link} title={title} close={{ close, setClose }} />
      : <UploadResult view={view} link={link} title={title} close={{ close, setClose }} />
    )}
    <div className="flex flex-col md:flex-row h-screen bg-gray-50">
      <Sidenav />
      <main className="flex-1 p-4 md:p-8 overflow-y-auto">
        <MainDashboardHeader data={data} searchForImage={searchForImage} />
        <MainDashboardList text={data} data={result} setId={setId} deleteList={deleteList}
          favoriteList={favoriteList} moveList={(id: string) => setMoveTarget(id)} />
      </main>
    </div>
    <MoveImageDialog imageId={moveTarget} onClose={() => setMoveTarget(null)}
      onMove={async (id, folder) => { await moveImage(id, folder); setMoveTarget(null); }} />
    </>
  );
}

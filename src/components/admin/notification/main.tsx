"use client";


import { useEffect, useState } from 'react';
import MainNotifyList from './notify';
import { deleteNotification, getNotification } from '@/lib/notification';
import NotificationPopup from '@/components/pop/notification';
import { useLanguage } from '@/contexts/language-context';
import { enAdmin, esAdmin, ruAdmin, hiAdmin, jaAdmin, ptAdmin, zhAdmin, arAdmin, deAdmin, filAdmin, viAdmin, bnAdmin, knAdmin, trAdmin, idAdmin, taAdmin, mrAdmin, teAdmin, mlAdmin, guAdmin, paAdmin, haAdmin, yoAdmin, igAdmin, mkAdmin, sqAdmin, urAdmin, faAdmin, heAdmin, nlAdmin, fiAdmin, itAdmin, frAdmin, msAdmin, thAdmin, siAdmin } from '@/config/text/admin.text';

const langTextMap = { en: enAdmin, es: esAdmin, ru: ruAdmin, hi: hiAdmin, ja: jaAdmin, pt: ptAdmin, zh: zhAdmin, ar: arAdmin, de: deAdmin, fil: filAdmin, vi: viAdmin, bn: bnAdmin, kn: knAdmin, tr: trAdmin, id: idAdmin, ta: taAdmin, mr: mrAdmin, te: teAdmin, ml: mlAdmin, gu: guAdmin, pa: paAdmin, ha: haAdmin, yo: yoAdmin, ig: igAdmin, mk: mkAdmin, sq: sqAdmin, ur: urAdmin, fa: faAdmin, he: heAdmin, nl: nlAdmin, fi: fiAdmin, it: itAdmin, fr: frAdmin, ms: msAdmin, th: thAdmin, si: siAdmin } as const;



export default function Notification() {
  const { lang } = useLanguage();
  const t = langTextMap[lang] ?? enAdmin;
  const [result, setResult] = useState<any[]>([]);

  async function fetchResult() {
    try {
      var data = await getNotification();
      if (data.success) {
        setResult(data.notifications);
      }else {
        console.log("Failed to fetch notifications:", data.message);
      }
    } catch (error) {
      console.log("Error fetching notifications:", error);
    }
  }
  useEffect(() => {
    fetchResult();
  }, []);

  const deleteList = async (id: string) => {
    try {
      var data = await deleteNotification(id);
      if (data.success) {
        alert(t.notificationMain.deletedSuccess);
        await fetchResult();
      } else {
        console.log("Failed to fetch notifications:", data.message);
      }
    } catch (error) {
      console.log("Error fetching notifications:", error);
    }
  };


    const [notificationOpen, setNotificationOpen] = useState(false);
    const [notificationData, setNotificationData] = useState<any>({});
    const handleNotificationClick = (id: string) => {
      const notification = result.find((notify) => notify._id === id);
      if (!notification) {
        console.log("Notification not found for ID:", id);
        return;
      }
      setNotificationData(notification);
      setNotificationOpen(true)
    }
    const handleNotificationClose = () => {
      setNotificationOpen(false)
    }
  
  return (
    <>
    {notificationData && notificationOpen && <NotificationPopup isOpen={notificationOpen} onClose={handleNotificationClose} data={notificationData} /> }
    <div className="space-y-6">
      <div>
        <p className="app-label">Broadcasts</p>
        <h1 className="mt-1 text-2xl font-bold tracking-tight text-ink sm:text-3xl">
          {t.notify.allNotification}
        </h1>
        <p className="mt-1 text-sm text-ink-soft">
          Manage broadcast messages sent to PikDB users.
        </p>
      </div>
      <MainNotifyList data={result} deleteList={deleteList} handleNotificationClick={handleNotificationClick} />
    </div>
    </>
  );
}
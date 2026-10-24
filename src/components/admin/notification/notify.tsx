"use client";


import {
    BellIcon,
    TrashIcon,
} from '@heroicons/react/24/outline';
import { useLanguage } from "@/contexts/language-context";
import { enAdmin, esAdmin, ruAdmin, hiAdmin } from "@/config/text/admin.text";

const langTextMap = { en: enAdmin, es: esAdmin, ru: ruAdmin, hi: hiAdmin } as const;

export default function MainNotifyList({data, handleNotificationClick, deleteList}: {data: any, handleNotificationClick: any, deleteList: any}) {
    const { lang } = useLanguage();
    const t = langTextMap[lang] ?? enAdmin;
    return (
      <section>
        <h2 className="text-lg font-medium text-gray-800 mb-4">{t.notify.allNotification}</h2>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            
            <thead className="bg-gray-50">
              <tr>
                <th scope="col" className="relative px-3 xl:px-6 py-3">
                  <span className="sr-only">{t.notify.title}</span>
                </th>
                <th scope="col" className="relative px-3 xl:px-6 py-3">
                  <span className="sr-only">{t.notify.body}</span>
                </th>
                <th scope="col" className="relative px-3 xl:px-6 py-3">
                  <span className="sr-only">{t.notify.edit}</span>
                </th>
              </tr>
            </thead>
            <tbody className="cursor-pointer bg-white divide-y divide-gray-300">  
              {data && data.length > 0 ? data.map((notify: any, index: number) => (
                <tr key={index} onClick={(e) => {handleNotificationClick(notify['_id'])}} className='hover:bg-gray-50 cursor-pointer' style={{ paddingTop: '12px', paddingBottom: '12px' }}>
                  <td className="pl-2 xl:pl-16 pr-2 xl:pr-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <BellIcon className="h-5 w-5 mr-2 text-yellow-500" />
                      {notify.title}
                    </div>
                  </td>
                  <td className="px-3 xl:px-6 py-4 whitespace-nowrap text-base text-gray-500 text-left">
                    {notify.body.length > (window.innerWidth < 640 ? 20 : 80)
                        ? notify.body.substring(0, window.innerWidth < 640 ? 20 : 80) + '...'
                        : notify.body}
                  </td>
                  <td onClick={(e) => deleteList(notify['_id'])}  className="pl-2 xl:pl-4 pr-5 xl:pr-10 py-4 whitespace-nowrap text-right text-base font-medium">
                    <button className="text-red-500 hover:text-red-700">
                      <TrashIcon className="h-5 w-5" />
                    </button>
                  </td>
                </tr>
              )): (
                <tr>
                  <td colSpan={5} className="px-3 xl:px-6 py-4 text-center bg-gray-50 text-gray-600">
                    {t.notify.noNotifications}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    );
}
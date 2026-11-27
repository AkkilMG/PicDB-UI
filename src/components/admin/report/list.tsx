"use client";


import { ExternalLink } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { MdClose, MdReportProblem } from "react-icons/md"
import { useEffect, useState } from "react";
import { closeReport, getReport } from "@/lib/report";
import ReportPopup from "@/components/pop/report";
import { useLanguage } from "@/contexts/language-context";
import { enAdmin, esAdmin, ruAdmin, hiAdmin, jaAdmin, ptAdmin, zhAdmin, arAdmin, deAdmin, filAdmin, viAdmin, bnAdmin, knAdmin, trAdmin, idAdmin, taAdmin, mrAdmin, teAdmin, mlAdmin, guAdmin, paAdmin, haAdmin, yoAdmin, igAdmin, mkAdmin, sqAdmin, urAdmin, faAdmin, heAdmin, nlAdmin, fiAdmin, itAdmin, frAdmin, msAdmin, thAdmin, siAdmin } from '@/config/text/admin.text';

const langTextMap = { en: enAdmin, es: esAdmin, ru: ruAdmin, hi: hiAdmin, ja: jaAdmin, pt: ptAdmin, zh: zhAdmin, ar: arAdmin, de: deAdmin, fil: filAdmin, vi: viAdmin, bn: bnAdmin, kn: knAdmin, tr: trAdmin, id: idAdmin, ta: taAdmin, mr: mrAdmin, te: teAdmin, ml: mlAdmin, gu: guAdmin, pa: paAdmin, ha: haAdmin, yo: yoAdmin, ig: igAdmin, mk: mkAdmin, sq: sqAdmin, ur: urAdmin, fa: faAdmin, he: heAdmin, nl: nlAdmin, fi: fiAdmin, it: itAdmin, fr: frAdmin, ms: msAdmin, th: thAdmin, si: siAdmin } as const;

export function ReportsList() {
  const [reports, setReports] = useState<any[]>([])
  const { lang } = useLanguage();
  const t = langTextMap[lang] ?? enAdmin;
  const fetchReport = async () => {
    try {
      var report = await getReport();
      if (report.success) {
          setReports(report.reports)
      } else {
        console.log("Failed or no reports.")
      }
    } catch (error) {
      console.log("Error fetch report:", error)
      alert(t.reportList.fetchFailed)
    }
  }
  
  useEffect(() => {
      fetchReport();
  }, [])

  const closeReportById = async (reportId: string) => {
      try {
          var close = await closeReport(reportId)
          if (close.success) {
              alert(t.reportList.closedSuccess)
              setReports(reports.filter(report => report._id !== reportId))
              setReportData({});
              setReportOpen(false)
          } else {
              alert(t.reportList.closeFailed)
          }
      } catch (error) {
          console.log("Error closing report:", error)
          alert(t.reportList.closeFailedError)
      }
  }

  
  const [reportOpen, setReportOpen] = useState(false);
  const [reportData, setReportData] = useState<any>({});
  const handleReportClick = (id: string) => {
    const report = reports.find((report) => report._id === id);
    if (!report) {
      console.log("report not found for ID:", id);
      return;
    }
    setReportData(report);
    setReportOpen(true)
  }
  const handleReportClose = () => {
    setReportOpen(false)
  }

  
  return (
    <>
    {reportData && reportOpen && <ReportPopup isOpen={reportOpen} onClose={handleReportClose} data={reportData} closeReportById={closeReportById} /> }
    <div className="overflow-hidden rounded-2xl border border-line bg-surface">
      <Table>
        <TableHeader>
          <TableRow className="hover:bg-transparent">
            <TableHead className="text-[10px] font-semibold uppercase tracking-[0.12em] text-mutedInk">{t.reportList.contact}</TableHead>
            <TableHead className="text-[10px] font-semibold uppercase tracking-[0.12em] text-mutedInk">{t.reportList.reportReason}</TableHead>
            <TableHead className="pr-5 text-right text-[10px] font-semibold uppercase tracking-[0.12em] text-mutedInk">{t.reportList.link}</TableHead>
            <TableHead className="pr-5 text-right text-[10px] font-semibold uppercase tracking-[0.12em] text-mutedInk">{t.reportList.action}</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody className="pb-4">
          {reports.length > 0 ? reports.map((report: any, index: number) => (
            <TableRow key={index} onClick={() => handleReportClick(report._id)} className="cursor-pointer border-line transition-colors hover:bg-cream/70">
              <TableCell className="font-medium"><a draggable={false} className="text-ink hover:text-leaf" href={`mailto:${report.contact}`}>{report.contact}</a></TableCell>
              <TableCell>
                <div className="flex items-center gap-2 text-ink-soft">
                  <MdReportProblem className="h-4 w-4 text-amberAccent" />
                  {report.report}
                </div>
              </TableCell>
              <TableCell>
                <a draggable={false} href={report.link} className="flex items-center justify-end gap-2 text-ink-soft hover:text-leaf"><ExternalLink className="h-4 w-4" />{t.reportList.link}</a>
              </TableCell>
              <TableCell className="text-right">
                <Button onClick={(e) => { e.stopPropagation(); closeReportById(report._id); }} variant="ghost" size="sm" className="border border-red-200 bg-red-50 text-red-600 hover:bg-red-100">
                  <MdClose className="h-4 w-4" />
                  {t.reportList.close}
                </Button>
              </TableCell>
            </TableRow>
          )) : (
              <TableRow className="hover:bg-transparent">
                <TableCell colSpan={4} className="py-10 text-center text-sm text-mutedInk">
                  {t.reportList.noReports}
                </TableCell>
              </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
    </>
  )
}

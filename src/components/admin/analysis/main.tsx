"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
} from "recharts"
import {
  Users,
  FolderIcon,
  FileText,
  MessageSquare,
  HardDrive,
  TrendingUp,
  Activity,
  Calendar,
} from "lucide-react"
import { AnalyticsSkeleton } from "@/components/ui/shimmer"
import { useLanguage } from "@/contexts/language-context"
import { enAdmin, esAdmin, ruAdmin, hiAdmin, jaAdmin, ptAdmin, zhAdmin, arAdmin, deAdmin, filAdmin, viAdmin, bnAdmin, knAdmin, trAdmin, idAdmin, taAdmin, mrAdmin, teAdmin, mlAdmin, guAdmin, paAdmin, haAdmin, yoAdmin, igAdmin, mkAdmin, sqAdmin, urAdmin, faAdmin, heAdmin, nlAdmin, fiAdmin, itAdmin, frAdmin, msAdmin, thAdmin, siAdmin } from '@/config/text/admin.text';

const langTextMap = { en: enAdmin, es: esAdmin, ru: ruAdmin, hi: hiAdmin, ja: jaAdmin, pt: ptAdmin, zh: zhAdmin, ar: arAdmin, de: deAdmin, fil: filAdmin, vi: viAdmin, bn: bnAdmin, kn: knAdmin, tr: trAdmin, id: idAdmin, ta: taAdmin, mr: mrAdmin, te: teAdmin, ml: mlAdmin, gu: guAdmin, pa: paAdmin, ha: haAdmin, yo: yoAdmin, ig: igAdmin, mk: mkAdmin, sq: sqAdmin, ur: urAdmin, fa: faAdmin, he: heAdmin, nl: nlAdmin, fi: fiAdmin, it: itAdmin, fr: frAdmin, ms: msAdmin, th: thAdmin, si: siAdmin } as const

interface AnalyticsData {
  overview: {
    totalGroups: number
    totalFolders: number
    totalFiles: number
    totalMessages: number
    totalStorage: number
  }
  recentActivity: Array<{
    id: string
    name: string
    type: "group" | "folder"
    lastActivity: string
    memberCount?: number
    messageCount?: number
    fileCount?: number
  }>
  activityChart: Array<{
    date: string
    groups: number
    folders: number
    files: number
  }>
  storageBreakdown: {
    images: number
    documents: number
    videos: number
    others: number
  }
}

const COLORS = ["#3F6B43", "#7DAE78", "#D6E88A", "#E7B75A"]

export default function AnalysisMain() {
  const [analytics, setAnalytics] = useState<AnalyticsData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const { lang } = useLanguage()
  const t = langTextMap[lang] ?? enAdmin

  useEffect(() => {
    fetchAnalytics()
  }, [])

  const fetchAnalytics = async () => {
    try {
      setLoading(true)
      // In a real app, get userId from authentication
      const userId = localStorage.getItem("uid") || "user123"

      const response = await fetch(`/api/v1/analytics?userId=${userId}`)
      const data = await response.json()

      if (data.success) {
        setAnalytics(data.analytics)
      } else {
        setError(data.error || t.analysis.failedToFetch)
      }
    } catch (err) {
      setError(t.analysis.failedToFetch)
      console.error("Analytics fetch error:", err)
    } finally {
      setLoading(false)
    }
  }

  const formatBytes = (bytes: number) => {
    if (bytes === 0) return t.analysis.zeroBytes
    const k = 1024
    const sizes = ["Bytes", "KB", "MB", "GB"]
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return Number.parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i]
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    })
  }

  if (loading) {
    return <AnalyticsSkeleton />
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <p className="text-red-600 mb-4">{error}</p>
          <Button onClick={fetchAnalytics}>{t.analysis.retry}</Button>
        </div>
      </div>
    )
  }

  if (!analytics) return null

  const pieData = [
    { name: t.analysis.images, value: analytics.storageBreakdown.images, color: COLORS[0] },
    { name: t.analysis.documents, value: analytics.storageBreakdown.documents, color: COLORS[1] },
    { name: t.analysis.videos, value: analytics.storageBreakdown.videos, color: COLORS[2] },
    { name: t.analysis.others, value: analytics.storageBreakdown.others, color: COLORS[3] },
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-ink">{t.analysis.analyticsDashboard}</h1>
          <p className="text-ink-soft mt-1">{t.analysis.overviewDesc}</p>
        </div>
        <Button onClick={fetchAnalytics} variant="outline">
          <Activity className="h-4 w-4 mr-2" />
          {t.analysis.refreshData}
        </Button>
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{t.analysis.totalGroups}</CardTitle>
            <Users className="h-4 w-4 text-leaf" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-leaf">{analytics.overview.totalGroups}</div>
            <p className="text-xs text-ink-soft mt-1">{t.analysis.activeGroupRooms}</p>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{t.analysis.totalFolders}</CardTitle>
            <FolderIcon className="h-4 w-4 text-leaf" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-leaf">{analytics.overview.totalFolders}</div>
            <p className="text-xs text-ink-soft mt-1">{t.analysis.organizedFolders}</p>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{t.analysis.totalFiles}</CardTitle>
            <FileText className="h-4 w-4 text-amber-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-amber-600">{analytics.overview.totalFiles}</div>
            <p className="text-xs text-ink-soft mt-1">{t.analysis.uploadedFiles}</p>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{t.analysis.messages}</CardTitle>
            <MessageSquare className="h-4 w-4 text-ink-soft" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-ink-soft">{analytics.overview.totalMessages}</div>
            <p className="text-xs text-ink-soft mt-1">{t.analysis.groupMessages}</p>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{t.analysis.storageUsed}</CardTitle>
            <HardDrive className="h-4 w-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{formatBytes(analytics.overview.totalStorage)}</div>
            <p className="text-xs text-ink-soft mt-1">{t.analysis.totalStorage}</p>
          </CardContent>
        </Card>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Activity Chart */}
        <Card className="col-span-1">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5" />
              {t.analysis.activityOverTime}
            </CardTitle>
            <CardDescription>{t.analysis.activityDesc}</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={analytics.activityChart}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" tickFormatter={formatDate} tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip
                  labelFormatter={(value) => formatDate(value as string)}
                  formatter={(value, name) => [
                    value,
                    name === "groups" ? t.analysis.groups : name === "folders" ? t.analysis.folders : t.analysis.files,
                  ]}
                />
                <Line type="monotone" dataKey="groups" stroke="#3F6B43" strokeWidth={2} />
                <Line type="monotone" dataKey="folders" stroke="#7DAE78" strokeWidth={2} />
                <Line type="monotone" dataKey="files" stroke="#E7B75A" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Storage Breakdown */}
        <Card className="col-span-1">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <HardDrive className="h-5 w-5" />
              {t.analysis.fileTypeDistribution}
            </CardTitle>
            <CardDescription>{t.analysis.fileTypeDesc}</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="h-5 w-5" />
            {t.analysis.recentActivity}
          </CardTitle>
          <CardDescription>{t.analysis.recentActivityDesc}</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {analytics.recentActivity.length === 0 ? (
              <p className="text-mutedInk text-center py-4">{t.analysis.noRecentActivity}</p>
            ) : (
              analytics.recentActivity.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between p-3 bg-cream rounded-lg hover:bg-cream transition-colors"
                >
                  <div className="flex items-center gap-3">
                    {item.type === "group" ? (
                      <Users className="h-5 w-5 text-leaf" />
                    ) : (
                      <FolderIcon className="h-5 w-5 text-leaf" />
                    )}
                    <div>
                      <p className="font-medium text-ink">{item.name}</p>
                      <p className="text-sm text-ink-soft">
                        {item.type === "group"
                          ? t.analysis.membersMessages
                              .replace("{members}", String(item.memberCount))
                              .replace("{messages}", String(item.messageCount))
                          : t.analysis.filesCount.replace("{files}", String(item.fileCount))}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <Badge variant={item.type === "group" ? "default" : "secondary"}>
                      {item.type === "group" ? t.analysis.group : t.analysis.folder}
                    </Badge>
                    <p className="text-xs text-mutedInk mt-1">{new Date(item.lastActivity).toLocaleDateString()}</p>
                  </div>
                </div>
              ))
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

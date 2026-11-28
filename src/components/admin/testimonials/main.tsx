"use client"

import { useState, useEffect } from "react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useToast } from "@/hooks/use-toast"
import { Check, Eye, EyeOff, Loader2, RefreshCw, Search, Star, Trash2, X } from "lucide-react"
import { TableSkeleton } from "@/components/ui/shimmer"
import { useLanguage } from "@/contexts/language-context"
import { enAdmin, esAdmin, ruAdmin, hiAdmin, jaAdmin, ptAdmin, zhAdmin, arAdmin, deAdmin, filAdmin, viAdmin, bnAdmin, knAdmin, trAdmin, idAdmin, taAdmin, mrAdmin, teAdmin, mlAdmin, guAdmin, paAdmin, haAdmin, yoAdmin, igAdmin, mkAdmin, sqAdmin, urAdmin, faAdmin, heAdmin, nlAdmin, fiAdmin, itAdmin, frAdmin, msAdmin, thAdmin, siAdmin } from '@/config/text/admin.text';

const langTextMap = { en: enAdmin, es: esAdmin, ru: ruAdmin, hi: hiAdmin, ja: jaAdmin, pt: ptAdmin, zh: zhAdmin, ar: arAdmin, de: deAdmin, fil: filAdmin, vi: viAdmin, bn: bnAdmin, kn: knAdmin, tr: trAdmin, id: idAdmin, ta: taAdmin, mr: mrAdmin, te: teAdmin, ml: mlAdmin, gu: guAdmin, pa: paAdmin, ha: haAdmin, yo: yoAdmin, ig: igAdmin, mk: mkAdmin, sq: sqAdmin, ur: urAdmin, fa: faAdmin, he: heAdmin, nl: nlAdmin, fi: fiAdmin, it: itAdmin, fr: frAdmin, ms: msAdmin, th: thAdmin, si: siAdmin } as const

interface Testimonial {
  _id: string
  logo: string
  logoColor: string
  rating: number
  quote: string
  name: string
  username: string
  location: string
  company: string
  submittedAt: string
  hidden: boolean
  reviewed: boolean
}

export default function AdminTestimonials() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")
  const [activeTab, setActiveTab] = useState("all")
  const [updatingIds, setUpdatingIds] = useState<Set<string>>(new Set())
  const { toast } = useToast()
  const { lang } = useLanguage()
  const t = langTextMap[lang] ?? enAdmin

  const fetchTestimonials = async () => {
    try {
      setLoading(true)
      const response = await fetch("/api/v1/testimonials")
      const result = await response.json()

      if (result.success) {
        setTestimonials(result.data)
      } else {
        toast({
          title: t.testimonials.error,
          description: t.testimonials.failedToFetch,
          variant: "destructive",
        })
      }
    } catch (error) {
      toast({
        title: t.testimonials.error,
        description: t.testimonials.failedToFetch,
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchTestimonials()
  }, [])

  const updateTestimonial = async (id: string, updates: Partial<Pick<Testimonial, "hidden" | "reviewed">>) => {
    try {
      setUpdatingIds((prev) => new Set(prev).add(id))

      const response = await fetch(`/api/v1/testimonials`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({...updates, _id: id}),
      })

      const result = await response.json()

      if (result.success) {
        setTestimonials((prev) =>
          prev.map((testimonial) => (testimonial._id === id ? { ...testimonial, ...updates } : testimonial)),
        )
        toast({
          title: t.testimonials.success,
          description: t.testimonials.updatedSuccess,
        })
      } else {
        toast({
          title: t.testimonials.error,
          description: result.error || t.testimonials.updateFailed,
          variant: "destructive",
        })
      }
    } catch (error) {
      toast({
        title: t.testimonials.error,
        description: t.testimonials.updateFailed,
        variant: "destructive",
      })
    } finally {
      setUpdatingIds((prev) => {
        const newSet = new Set(prev)
        newSet.delete(id)
        return newSet
      })
    }
  }

  const deleteTestimonial = async (id: string) => {
    if (!confirm(t.testimonials.confirmDelete)) {
      return
    }

    try {
      setUpdatingIds((prev) => new Set(prev).add(id))
      const response = await fetch(`/api/v1/testimonials`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({"id": id}),
      })

      const result = await response.json()
      if (result.success) {
        setTestimonials((prev) => prev.filter((testimonial) => testimonial._id !== id))
        toast({
          title: t.testimonials.success,
          description: t.testimonials.deletedSuccess,
        })
      } else {
        toast({
          title: t.testimonials.error,
          description: result.error || t.testimonials.deleteFailed,
          variant: "destructive",
        })
      }
    } catch (error) {
      toast({
        title: t.testimonials.error,
        description: t.testimonials.deleteFailed,
        variant: "destructive",
      })
    } finally {
      setUpdatingIds((prev) => {
        const newSet = new Set(prev)
        newSet.delete(id)
        return newSet
      })
    }
  }

  const handleToggleHidden = (id: string, currentHidden: boolean) => {
    updateTestimonial(id, { hidden: !currentHidden })
  }

  const handleReviewAction = (id: string, action: "accept" | "reject") => {
    const updates = {
      reviewed: true,
      hidden: action === "reject",
    }
    updateTestimonial(id, updates)
  }

  const filteredTestimonials = testimonials.filter((testimonial) => {
    const matchesSearch =
      testimonial.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      testimonial.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
      testimonial.quote.toLowerCase().includes(searchTerm.toLowerCase())

    if (activeTab === "pending") return !testimonial.reviewed && matchesSearch
    if (activeTab === "approved") return testimonial.reviewed && !testimonial.hidden && matchesSearch
    if (activeTab === "hidden") return testimonial.hidden && matchesSearch
    return matchesSearch
  })

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star key={i} className={`h-4 w-4 ${i < rating ? "fill-amberAccent text-amberAccent" : "text-line"}`} />
    ))
  }

  const getStatusBadge = (testimonial: Testimonial) => {
    if (!testimonial.reviewed) {
      return (
        <Badge variant="outline" className="border-amberAccent/40 bg-amberAccent/10 text-ink-soft">
          {t.testimonials.pendingReview}
        </Badge>
      )
    }
    if (testimonial.hidden) {
      return <Badge variant="destructive">{t.testimonials.hidden}</Badge>
    }
    return (
      <Badge variant="default" className="bg-leaf">
        {t.testimonials.approved}
      </Badge>
    )
  }

  if (loading) {
    return (
      <div className="space-y-6">
        <TableSkeleton rows={5} />
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="mb-3">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight text-ink sm:text-3xl">{t.testimonials.title}</h1>
            <p className="text-mutedInk mt-2">{t.testimonials.subtitle}</p>
          </div>
          <Button onClick={fetchTestimonials} variant="outline" size="sm">
            <RefreshCw className="h-4 w-4 mr-2" />
            {t.testimonials.refresh}
          </Button>
        </div>
      </div>

      <div className="mb-2">
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-mutedInk h-4 w-4" />
          <Input placeholder={t.testimonials.searchPlaceholder} value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="pl-10" />
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-1">
        <TabsList className="grid w-full grid-cols-4 max-w-md">
          <TabsTrigger value="all">{t.testimonials.tabAll.replace("{count}", String(testimonials.length))}</TabsTrigger>
          <TabsTrigger value="pending">
            {t.testimonials.tabPending.replace("{count}", String(testimonials.filter((t) => !t.reviewed).length))}
          </TabsTrigger>
          <TabsTrigger value="approved">
            {t.testimonials.tabApproved.replace("{count}", String(testimonials.filter((t) => t.reviewed && !t.hidden).length))}
          </TabsTrigger>
          <TabsTrigger value="hidden">
            {t.testimonials.tabHidden.replace("{count}", String(testimonials.filter((t) => t.hidden).length))}
          </TabsTrigger>
        </TabsList>

        <TabsContent value={activeTab} className="space-y-2">
          {filteredTestimonials.length === 0 ? (
            <Card>
              <CardContent className="flex items-center justify-center py-12">
                <p className="text-mutedInk">{t.testimonials.noTestimonials}</p>
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-4 overflow-x-auto w-full max-h-96 sm:max-h-[35rem] pr-2 overflow-y-auto scrollbar" style={{ maxHeight: 'calc(100vh - 250px)', overflowY: 'auto', }}>
              {filteredTestimonials.map((testimonial) => {
                const isUpdating = updatingIds.has(testimonial._id)

                return (
                  <Card key={testimonial._id} className="overflow-hidden">
                    <CardHeader className="pb-4">
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-3">
                          <div className={`text-2xl ${testimonial.logoColor}`}>{testimonial.logo}</div>
                          <div>
                            <CardTitle className="text-lg">{testimonial.name}</CardTitle>
                            <p className="text-sm text-mutedInk">
                              @{testimonial.username} • {testimonial.company}
                            </p>
                            <p className="text-xs text-mutedInk">
                              {testimonial.location} • {formatDate(testimonial.submittedAt)}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">{getStatusBadge(testimonial)}</div>
                      </div>
                    </CardHeader>

                    <CardContent className="space-y-4">
                      <div className="flex items-center gap-1">
                        {renderStars(testimonial.rating)}
                        <span className="ml-2 text-sm text-mutedInk">{testimonial.rating}/5</span>
                      </div>

                      <blockquote className="border-l-4 border-leaf/40 pl-4 text-sm italic leading-relaxed text-ink-soft">
                        "{testimonial.quote}"
                      </blockquote>

                      <div className="flex items-center justify-between border-t border-line pt-4">
                        <div className="flex items-center gap-4">
                          <div className="flex items-center gap-2">
                            <Switch checked={!testimonial.hidden} disabled={isUpdating} id={`visibility-${testimonial._id}`}
                            onCheckedChange={() => handleToggleHidden(testimonial._id, testimonial.hidden)}/>
                            <label htmlFor={`visibility-${testimonial._id}`} className="text-sm font-medium flex items-center gap-1">
                              {testimonial.hidden ? (
                                <>
                                  <EyeOff className="h-4 w-4" />
                                  {t.testimonials.hidden}
                                </>
                              ) : (
                                <>
                                  <Eye className="h-4 w-4" />
                                  {t.testimonials.visible}
                                </>
                              )}
                            </label>
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          <Button size="sm" variant="outline" onClick={() => deleteTestimonial(testimonial._id)}
                            disabled={isUpdating} className="text-red-600 border-red-200 hover:bg-red-50">
                            {isUpdating ? <Loader2 className="h-4 w-4 animate-spin" /> : <Trash2 className="h-4 w-4" />}
                          </Button>

                          {!testimonial.reviewed && (
                            <>
                              <Button size="sm" variant="outline" onClick={() => handleReviewAction(testimonial._id, "reject")}
                                disabled={isUpdating} className="text-red-600 border-red-200 hover:bg-red-50">
                                {isUpdating ? (
                                  <Loader2 className="h-4 w-4 animate-spin mr-1" />
                                ) : (
                                  <X className="h-4 w-4 mr-1" />
                                )}
                                {t.testimonials.reject}
                              </Button>
                              <Button size="sm" onClick={() => handleReviewAction(testimonial._id, "accept")} 
                                disabled={isUpdating} className="bg-leaf hover:bg-leaf/90">
                                {isUpdating ? (
                                  <Loader2 className="h-4 w-4 animate-spin mr-1" />
                                ) : (
                                  <Check className="h-4 w-4 mr-1" />
                                )}
                                {t.testimonials.accept}
                              </Button>
                            </>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  )
}

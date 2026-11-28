"use client";

import { useCallback, useEffect, useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useToast } from "@/hooks/use-toast";
import { Code2, Github, Loader2, Mail, RefreshCw, Users } from "lucide-react";
import { TableSkeleton } from "@/components/ui/shimmer";
import { useLanguage } from "@/contexts/language-context";
import { enAdmin, esAdmin, ruAdmin, hiAdmin, jaAdmin, ptAdmin, zhAdmin, arAdmin, deAdmin, filAdmin, viAdmin, bnAdmin, knAdmin, trAdmin, idAdmin, taAdmin, mrAdmin, teAdmin, mlAdmin, guAdmin, paAdmin, haAdmin, yoAdmin, igAdmin, mkAdmin, sqAdmin, urAdmin, faAdmin, heAdmin, nlAdmin, fiAdmin, itAdmin, frAdmin, msAdmin, thAdmin, siAdmin } from '@/config/text/admin.text';

const langTextMap = { en: enAdmin, es: esAdmin, ru: ruAdmin, hi: hiAdmin, ja: jaAdmin, pt: ptAdmin, zh: zhAdmin, ar: arAdmin, de: deAdmin, fil: filAdmin, vi: viAdmin, bn: bnAdmin, kn: knAdmin, tr: trAdmin, id: idAdmin, ta: taAdmin, mr: mrAdmin, te: teAdmin, ml: mlAdmin, gu: guAdmin, pa: paAdmin, ha: haAdmin, yo: yoAdmin, ig: igAdmin, mk: mkAdmin, sq: sqAdmin, ur: urAdmin, fa: faAdmin, he: heAdmin, nl: nlAdmin, fi: fiAdmin, it: itAdmin, fr: frAdmin, ms: msAdmin, th: thAdmin, si: siAdmin } as const;

interface Developer {
  id: string;
  name: string;
  email: string;
  image: string | null;
  provider: string;
  createdAt: string | null;
}

export default function DevelopersMain() {
  const { toast } = useToast();
  const [developers, setDevelopers] = useState<Developer[]>([]);
  const [loading, setLoading] = useState(true);
  const { lang } = useLanguage();
  const t = langTextMap[lang] ?? enAdmin;

  const fetchDevelopers = useCallback(async () => {
    try {
      setLoading(true);
      const response = await fetch("/api/v1/admin/developers");
      const data = await response.json();

      if (data.success) {
        setDevelopers(data.developers ?? []);
      } else {
        toast({
          title: t.developers.error,
          description: data.error || t.developers.failedToLoad,
          variant: "destructive",
        });
      }
    } catch {
      toast({
        title: t.developers.error,
        description: t.developers.failedToLoad,
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  }, [toast, t]);

  useEffect(() => {
    fetchDevelopers();
  }, [fetchDevelopers]);

  const initials = (name: string) =>
    name
      .split(" ")
      .map((part) => part[0])
      .filter(Boolean)
      .slice(0, 2)
      .join("")
      .toUpperCase();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-3xl font-bold text-ink flex items-center gap-2">
            <Code2 className="h-7 w-7 text-leaf" />
            {t.developers.developers}
          </h1>
          <p className="text-ink-soft mt-1">
            {t.developers.subtitle}
          </p>
        </div>
        <Button onClick={fetchDevelopers} variant="outline" disabled={loading}>
          <RefreshCw className={`h-4 w-4 mr-2 ${loading ? "animate-spin" : ""}`} />
          {t.developers.refresh}
        </Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{t.developers.totalDevelopers}</CardTitle>
            <Code2 className="h-4 w-4 text-leaf" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-leaf">{developers.length}</div>
            <p className="text-xs text-ink-soft mt-1">{t.developers.flaggedAccounts}</p>
          </CardContent>
        </Card>
        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{t.developers.provider}</CardTitle>
            <Github className="h-4 w-4 text-ink-soft" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-ink">GitHub</div>
            <p className="text-xs text-ink-soft mt-1">{t.developers.oauthSource}</p>
          </CardContent>
        </Card>
        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{t.developers.status}</CardTitle>
            <Users className="h-4 w-4 text-leaf" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-leaf">{t.developers.active}</div>
            <p className="text-xs text-ink-soft mt-1">{t.developers.trackedAutomatically}</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>{t.developers.developerAccounts}</CardTitle>
          <CardDescription>
            {t.developers.accountsMarked} <span className="font-medium">isDeveloper</span> {t.developers.accountsMarkedSuffix}
          </CardDescription>
        </CardHeader>
        <CardContent>
          {loading ? (
            <TableSkeleton />
          ) : developers.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <div className="w-12 h-12 rounded-full bg-cream flex items-center justify-center mb-3">
                <Code2 className="h-6 w-6 text-line" />
              </div>
              <p className="text-ink-soft font-medium">{t.developers.noDevelopers}</p>
              <p className="text-sm text-mutedInk mt-1">
                {t.developers.noDevelopersDesc}
              </p>
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>{t.developers.thDeveloper}</TableHead>
                  <TableHead>{t.developers.thEmail}</TableHead>
                  <TableHead>{t.developers.thProvider}</TableHead>
                  <TableHead>{t.developers.thJoined}</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {developers.map((developer) => (
                  <TableRow key={developer.id}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <Avatar className="h-9 w-9">
                          {developer.image ? (
                            <AvatarImage src={developer.image} alt={developer.name} />
                          ) : null}
                          <AvatarFallback className="bg-leaf text-bg text-xs font-semibold">
                            {initials(developer.name) || "?"}
                          </AvatarFallback>
                        </Avatar>
                        <span className="font-medium text-ink">{developer.name}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <span className="flex items-center gap-2 text-ink-soft">
                        <Mail className="h-3.5 w-3.5" />
                        {developer.email}
                      </span>
                    </TableCell>
                    <TableCell>
                      <Badge className="bg-ink text-bg gap-1">
                        <Github className="h-3 w-3" />
                        {developer.provider}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-ink-soft">
                      {developer.createdAt
                        ? new Date(developer.createdAt).toLocaleDateString()
                        : t.developers.noDate}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

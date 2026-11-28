"use client";

import { useCallback, useEffect, useState } from "react";
import {
  Globe,
  Loader2,
  LogOut,
  MapPin,
  Monitor,
  Smartphone,
  Tablet,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

interface SessionDevice {
  browser: string;
  os: string;
  type: string;
  label: string;
}

interface SessionGeo {
  country?: string;
  region?: string;
  city?: string;
}

interface ListedSession {
  id: string;
  ip: string;
  device: SessionDevice;
  geo: SessionGeo;
  createdAt: string;
  lastSeenAt: string;
  current: boolean;
}

function formatRelative(iso: string): string {
  const then = new Date(iso).getTime();
  if (Number.isNaN(then)) return "—";
  const diff = Date.now() - then;
  const mins = Math.round(diff / 60000);
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins} min ago`;
  const hours = Math.round(mins / 60);
  if (hours < 24) return `${hours} hr ago`;
  const days = Math.round(hours / 24);
  return `${days} day${days === 1 ? "" : "s"} ago`;
}

function DeviceIcon({ type }: { type: string }) {
  const cls = "h-4 w-4 text-ink-soft";
  if (type === "mobile") return <Smartphone className={cls} />;
  if (type === "tablet") return <Tablet className={cls} />;
  if (type === "desktop") return <Monitor className={cls} />;
  return <Globe className={cls} />;
}

function locationLabel(geo: SessionGeo): string {
  const parts = [geo.city, geo.country].filter(Boolean);
  return parts.length ? parts.join(", ") : "Location unknown";
}

export default function ActiveSessions() {
  const [sessions, setSessions] = useState<ListedSession[]>([]);
  const [loading, setLoading] = useState(true);
  const [note, setNote] = useState<string | null>(null);
  const [revokingId, setRevokingId] = useState<string | null>(null);
  const [confirm, setConfirm] = useState<ListedSession | null>(null);
  const [confirmOthers, setConfirmOthers] = useState(false);
  const [busyOthers, setBusyOthers] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/v1/auth/sessions", { cache: "no-store" });
      if (res.ok) {
        const data = await res.json();
        setSessions(Array.isArray(data.sessions) ? data.sessions : []);
      }
    } catch {
      // Non-critical.
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const revokeOne = async (session: ListedSession) => {
    setRevokingId(session.id);
    setNote(null);
    try {
      const res = await fetch(`/api/v1/auth/sessions?id=${encodeURIComponent(session.id)}`, {
        method: "DELETE",
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.success) {
        setNote(data.error || "Could not revoke that session.");
        return;
      }
      if (data.self) {
        window.location.href = "/";
        return;
      }
      setSessions((cur) => cur.filter((s) => s.id !== session.id));
      setNote("That device has been signed out.");
      setConfirm(null);
    } catch {
      setNote("Could not revoke that session.");
    } finally {
      setRevokingId(null);
    }
  };

  const revokeOthers = async () => {
    setBusyOthers(true);
    setNote(null);
    try {
      const res = await fetch("/api/v1/auth/sessions?others=1", { method: "DELETE" });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.success) {
        setNote(data.error || "Could not sign out other devices.");
        return;
      }
      setConfirmOthers(false);
      setNote(
        data.revoked > 0
          ? `Signed out ${data.revoked} other ${data.revoked === 1 ? "device" : "devices"}.`
          : "No other devices were signed in."
      );
      await load();
    } catch {
      setNote("Could not sign out other devices.");
    } finally {
      setBusyOthers(false);
    }
  };

  const otherCount = sessions.filter((s) => !s.current).length;

  return (
    <div className="rounded-xl border border-line p-3">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-xs font-semibold text-ink">Active sessions</p>
          <p className="text-[11px] text-mutedInk">
            Devices and browsers signed in to your PikDB account. Revoke any you don&apos;t
            recognise — it&apos;s signed out within a minute.
          </p>
        </div>
        {otherCount > 0 && (
          <button
            type="button"
            onClick={() => setConfirmOthers(true)}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-line px-2.5 py-1 text-[11px] font-semibold text-ink-soft transition hover:bg-cream"
          >
            <LogOut className="h-3 w-3" />
            Sign out others
          </button>
        )}
      </div>

      {note && (
        <div className="mt-3 rounded-lg border border-line bg-cream px-3 py-2 text-[11px] text-ink-soft">
          {note}
        </div>
      )}

      <div className="mt-3 space-y-2">
        {loading ? (
          <div className="flex items-center justify-center gap-2 py-4 text-[11px] text-mutedInk">
            <Loader2 className="h-3.5 w-3.5 animate-spin" />
            Loading sessions…
          </div>
        ) : sessions.length === 0 ? (
          <p className="py-4 text-center text-[11px] text-mutedInk">No active sessions found.</p>
        ) : (
          sessions.map((session) => (
            <div
              key={session.id}
              className="flex items-center justify-between gap-3 rounded-lg border border-line bg-surface/60 px-3 py-2.5"
            >
              <div className="flex min-w-0 items-center gap-2.5">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-cream">
                  <DeviceIcon type={session.device.type} />
                </span>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="truncate text-xs font-semibold text-ink">
                      {session.device.browser} on {session.device.os}
                    </p>
                    {session.current && (
                      <span className="shrink-0 rounded-full bg-leaf-soft px-1.5 py-0.5 text-[9px] font-bold text-leaf">
                        This device
                      </span>
                    )}
                  </div>
                  <p className="mt-0.5 flex items-center gap-1.5 text-[10.5px] text-mutedInk">
                    <MapPin className="h-3 w-3" />
                    <span className="truncate">{locationLabel(session.geo)}</span>
                    <span>·</span>
                    <span>{session.ip}</span>
                    <span>·</span>
                    <span>{formatRelative(session.lastSeenAt)}</span>
                  </p>
                </div>
              </div>

              {!session.current && (
                <button
                  type="button"
                  onClick={() => {
                    setNote(null);
                    setConfirm(session);
                  }}
                  disabled={revokingId !== null}
                  className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-line px-2 py-1 text-[10px] font-semibold text-ink-soft transition hover:bg-red-50 hover:text-red-600 disabled:opacity-40"
                >
                  {revokingId === session.id ? (
                    <Loader2 className="h-3 w-3 animate-spin" />
                  ) : (
                    <LogOut className="h-3 w-3" />
                  )}
                  Revoke
                </button>
              )}
            </div>
          ))
        )}
      </div>

      {/* Revoke single confirmation */}
      <Dialog open={confirm !== null} onOpenChange={(open) => !open && setConfirm(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Sign out this device?</DialogTitle>
            <DialogDescription>
              {confirm
                ? `${confirm.device.browser} on ${confirm.device.os} (${locationLabel(
                    confirm.geo
                  )}) will be signed out within a minute and must sign in again.`
                : null}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setConfirm(null)} disabled={revokingId !== null}>
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={() => confirm && revokeOne(confirm)}
              disabled={revokingId !== null}
            >
              {revokingId !== null ? <Loader2 className="h-4 w-4 animate-spin" /> : "Revoke session"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Revoke others confirmation */}
      <Dialog open={confirmOthers} onOpenChange={setConfirmOthers}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Sign out all other devices?</DialogTitle>
            <DialogDescription>
              Every session except the one you&apos;re using now will be signed out within a
              minute. This device stays signed in.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setConfirmOthers(false)} disabled={busyOthers}>
              Cancel
            </Button>
            <Button variant="destructive" onClick={() => void revokeOthers()} disabled={busyOthers}>
              {busyOthers ? <Loader2 className="h-4 w-4 animate-spin" /> : "Sign out others"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

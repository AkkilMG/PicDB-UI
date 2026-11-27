"use client";

import { useCallback, useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { Lock, Loader2, ShieldAlert, Eye, Download } from "lucide-react";

const API_BASE = process.env.NEXT_PUBLIC_PIKDB_API_BASE || "https://api.pikdb.com";

type Info = { filename: string; mime: string; size: number; secured: boolean };

function humanSize(n: number) {
  if (!n && n !== 0) return "";
  const u = ["B", "KB", "MB", "GB"];
  let i = 0;
  let v = n;
  while (v >= 1024 && i < u.length - 1) {
    v /= 1024;
    i++;
  }
  return `${v % 1 === 0 ? v : v.toFixed(1)} ${u[i]}`;
}

export default function SecuredUnlockPage() {
  const params = useParams<{ id: string }>();
  const id = params?.id || "";

  const [info, setInfo] = useState<Info | null>(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [links, setLinks] = useState<{ vurl: string; durl: string } | null>(null);

  // Load file metadata so the user sees what they're unlocking.
  useEffect(() => {
    if (!id) return;
    let active = true;
    (async () => {
      try {
        const res = await fetch(`${API_BASE}/sinfo/${encodeURIComponent(id)}`, { method: "GET" });
        const data = await res.json().catch(() => ({}));
        if (!active) return;
        if (!res.ok || !data.success) {
          setLoadError(data.message || "This file could not be found.");
        } else if (!data.secured) {
          setLoadError("This file is not password-protected.");
        } else {
          setInfo({ filename: data.filename, mime: data.mime, size: data.size, secured: true });
        }
      } catch {
        if (active) setLoadError("Could not reach the server. Please try again.");
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => {
      active = false;
    };
  }, [id]);

  const submit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      if (!password || submitting) return;
      setSubmitting(true);
      setError(null);
      try {
        const res = await fetch(`${API_BASE}/unlock`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ id, password }),
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok || !data.success) {
          setError(data.message || "Incorrect password.");
          setPassword("");
          return;
        }
        // Token is IP-bound and time-limited; open the viewer with it.
        setLinks({ vurl: data.vurl, durl: data.durl });
        window.location.href = data.vurl;
      } catch {
        setError("Could not reach the server. Please try again.");
      } finally {
        setSubmitting(false);
      }
    },
    [id, password, submitting]
  );

  return (
    <div className="flex min-h-screen items-center justify-center bg-cream px-4 py-10 text-ink">
      <div className="w-full max-w-md rounded-2xl border border-line bg-white p-7 shadow-xl">
        <div className="mb-5 flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-ink/5">
            <Lock className="h-5 w-5" />
          </span>
          <div>
            <h1 className="text-lg font-semibold">Secured file</h1>
            <p className="text-sm text-mutedInk">Enter the password to continue</p>
          </div>
        </div>

        {loading ? (
          <div className="flex items-center gap-2 py-8 text-mutedInk">
            <Loader2 className="h-4 w-4 animate-spin" /> Loading…
          </div>
        ) : loadError ? (
          <div className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0" />
            <span>{loadError}</span>
          </div>
        ) : (
          <>
            {info && (
              <div className="mb-5 rounded-xl border border-line bg-cream/60 p-3 text-sm">
                <div className="truncate font-medium" title={info.filename}>
                  {info.filename}
                </div>
                <div className="text-mutedInk">
                  {[info.mime, humanSize(info.size)].filter(Boolean).join(" · ")}
                </div>
              </div>
            )}

            <form onSubmit={submit} className="space-y-3">
              <label className="block text-sm font-medium" htmlFor="pw">
                Password
              </label>
              <input
                id="pw"
                type="password"
                autoFocus
                autoComplete="off"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-xl border border-line bg-white px-3 py-2.5 text-sm outline-none focus:border-ink/40 focus:ring-2 focus:ring-ink/10"
                placeholder="Enter password"
              />

              {error && <p className="text-sm text-red-600">{error}</p>}

              <button
                type="submit"
                disabled={submitting || !password}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-ink px-4 py-2.5 text-sm font-medium text-white transition hover:bg-ink/90 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Eye className="h-4 w-4" />}
                {submitting ? "Unlocking…" : "Unlock & view"}
              </button>
            </form>

            {links && (
              <div className="mt-4 flex gap-2">
                <a
                  href={links.vurl}
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-line px-3 py-2 text-sm hover:bg-cream"
                >
                  <Eye className="h-4 w-4" /> View
                </a>
                <a
                  href={links.durl}
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-line px-3 py-2 text-sm hover:bg-cream"
                >
                  <Download className="h-4 w-4" /> Download
                </a>
              </div>
            )}
          </>
        )}

        <p className="mt-6 text-center text-xs text-mutedInk">
          Access is bound to your network for a short time. If it expires, you’ll be asked for the password again.
        </p>
      </div>
    </div>
  );
}

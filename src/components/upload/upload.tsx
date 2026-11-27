"use client";

import { useEffect, useState } from "react";
import Message from "../pop/message";
import DropUpload from "./drop_upload";
import Joyride, { type CallBackProps, STATUS } from "react-joyride";
import { enUpload, esUpload, hiUpload, ruUpload } from "@/config/text/upload.text";
import { FaLightbulb } from "react-icons/fa6";
import { uploadSteps } from "@/config/steps.tutorial";
import Link from "next/link";
import { Check, CloudUpload, Loader2, Lock, X } from "lucide-react";
import { useLanguage } from "@/contexts/language-context";
import { useIdentity } from "@/components/identity/identity-provider";
import { cn } from "@/lib/utils";

const langTextMap = { en: enUpload, es: esUpload, ru: ruUpload, hi: hiUpload } as const;

export default function Upload({
  uploadFile,
  result,
  setId,
}: {
  uploadFile: (
    file: File,
    signal?: AbortSignal,
    options?: { secured?: boolean; password?: string }
  ) => Promise<any>;
  progress: number;
  result: any;
  setId: any;
}) {
  const { identity } = useIdentity();
  const isAccount = identity?.accountType === "account";
  const [secured, setSecured] = useState(false);
  const [securePassword, setSecurePassword] = useState("");
  const [showSecureAuth, setShowSecureAuth] = useState(false);

  const handleToggleSecure = () => {
    if (!isAccount) {
      setShowSecureAuth(true);
      return;
    }
    setShowSecureAuth(false);
    setSecured((prev) => !prev);
  };
  const [queuedFiles, setQueuedFiles] = useState<
    Array<{
      name: string;
      size: string;
      progress: number;
      abortController?: AbortController;
      id: string;
    }>
  >([]);
  const [success, setSuccess] = useState<boolean>(false);
  const { lang } = useLanguage();
  const data = langTextMap[lang] ?? enUpload;
  const [runTutorial, setRunTutorial] = useState(false);
  const [isClient, setIsClient] = useState(false);
  const [stepIndex, setStepIndex] = useState(0);
  const [drawerOpen, setDrawerOpen] = useState(true);

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    const tutorial = localStorage.getItem("tutorial");
    if (tutorial) {
      try {
        const tutorialObj = JSON.parse(tutorial);
        if (!tutorialObj.upload) {
          setRunTutorial(true);
          localStorage.setItem("tutorial", JSON.stringify({ ...tutorialObj, upload: true }));
        }
      } catch (e) {
        console.log("Error parsing tutorial data:", e);
      }
    } else {
      setRunTutorial(true);
      localStorage.setItem(
        "tutorial",
        JSON.stringify({ upload: false, dashboard: false, trash: false, report: false })
      );
    }

    // Let the chatbot's "Start tutorial" button re-launch this tour on demand.
    const handleStart = () => {
      setStepIndex(0);
      setRunTutorial(true);
    };
    window.addEventListener("pikdb:start-tutorial", handleStart);
    return () => window.removeEventListener("pikdb:start-tutorial", handleStart);
  }, []);

  const formatFileSize = (size: number) => {
    if (size >= 1073741824) return (size / 1073741824).toFixed(2) + " GB";
    else if (size >= 1048576) return (size / 1048576).toFixed(2) + " MB";
    else if (size >= 1024) return (size / 1024).toFixed(2) + " KB";
    else return size + " bytes";
  };

  const handleFileChange = async (data: any) => {
    if (data.files && data.files.length > 0) {
      const isMultiple = data.files.length > 1;
      const filesArray = Array.from(data.files) as File[];
      const newQueuedFiles = filesArray.map((file: File) => ({
        name: file.name,
        size: formatFileSize(file.size),
        progress: 0,
        abortController: new AbortController(),
        id: `${Date.now()}-${Math.random()}`,
      }));

      setQueuedFiles((prev) => [...prev, ...newQueuedFiles]);

      let completed = 0;
      let successCount = 0;

      for (let i = 0; i < filesArray.length; i++) {
        const file = filesArray[i];
        const queuedFile = newQueuedFiles[i];
        const signal = queuedFile.abortController.signal;

        if (signal.aborted) continue;

        const updateProgress = (progress: number) => {
          setQueuedFiles((prev) =>
            prev.map((qFile) =>
              qFile.id === queuedFile.id ? { ...qFile, progress } : qFile
            )
          );
        };

        try {
          updateProgress(0);
          const dataRes = await uploadFile(file, signal, {
            secured: secured && isAccount,
            password: securePassword,
          });

          if (signal.aborted) continue;

          updateProgress(100);

          if (dataRes.success) {
            successCount++;
            setStepIndex(4);
            setTimeout(() => {
              setQueuedFiles((prev) =>
                prev.filter((qFile) => qFile.id !== queuedFile.id)
              );
            }, 1000);
          } else {
            throw new Error("Upload failed");
          }
        } catch {
          setTimeout(() => {
            setQueuedFiles((prev) =>
              prev.filter((qFile) => qFile.id !== queuedFile.id)
            );
          }, 3000);
        } finally {
          completed++;

          if (!isMultiple && successCount === 1) {
            setSuccess(true);
            setTimeout(() => setSuccess(false), 2000);
          }

          if (isMultiple && completed === filesArray.length) {
            if (successCount === filesArray.length) {
              setSuccess(true);
              setTimeout(() => setSuccess(false), 2000);
            }
          }
        }
      }
    }
  };

  const handleJoyrideCallback = (data: CallBackProps) => {
    const { status, index, type }: any = data;
    const finished = [STATUS.FINISHED, STATUS.SKIPPED].includes(status);
    if (finished) {
      setRunTutorial(false);
      setStepIndex(0);
    } else {
      setStepIndex(index + (type === "step:after" ? 1 : 0));
    }
  };

  useEffect(() => {
    if (drawerOpen) {
      const timer = setTimeout(() => setDrawerOpen(false), 10000);
      return () => clearTimeout(timer);
    }
  }, [drawerOpen]);

  const cancelUpload = (fileId: string) => {
    setQueuedFiles((prev) => {
      const updatedFiles = prev.map((file) => {
        if (file.id === fileId && file.abortController) {
          file.abortController.abort();
          return file;
        }
        return file;
      });
      setTimeout(() => {
        setQueuedFiles((current) => current.filter((file) => file.id !== fileId));
      }, 500);
      return updatedFiles;
    });
  };

  return (
    <>
      {isClient && (
        <Joyride
          steps={uploadSteps}
          continuous
          showSkipButton
          scrollToFirstStep
          showProgress
          run={runTutorial}
          stepIndex={stepIndex}
          callback={handleJoyrideCallback}
          styles={{ options: { primaryColor: "#6dbb64", zIndex: 10000 } }}
        />
      )}

      {!drawerOpen && (
        <div
          className="group fixed bottom-6 left-2 z-40 -ml-2 cursor-pointer sm:left-2"
          onClick={() => setDrawerOpen(true)}
        >
          <div className="flex h-16 w-7 items-center justify-center rounded-r-full bg-amberAccent text-[#141414] shadow-lg transition-colors hover:bg-amberAccent/80">
            <FaLightbulb className="h-5 w-5 pr-1 group-hover:animate-pulse" />
          </div>
        </div>
      )}

      <div
        className={`fixed bottom-6 z-40 transition-all duration-500 ease-in-out ${
          drawerOpen ? "left-6 sm:left-10" : "-left-full"
        }`}
      >
        <button
          className="group flex items-center rounded-full border border-amberAccent bg-amberAccent px-4 py-4 text-[#141414] shadow-xl shadow-amberAccent/30"
          onClick={() => setRunTutorial(true)}
        >
          <FaLightbulb className="h-5 w-5" />
          <span className="ml-2 hidden whitespace-nowrap font-semibold sm:block">
            Tutorial
          </span>
        </button>
      </div>

      <DropUpload uploadFile={handleFileChange} />
      {success && <Message message="Successfully uploaded the image." color={1} />}

      <div className="w-full">
        <div className="app-card mx-auto w-full max-w-4xl p-4 sm:p-6">
          <div className="flex items-start gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-leaf/10 text-leaf">
              <CloudUpload className="h-5 w-5" />
            </span>
            <div>
              <h2 className="text-lg font-semibold text-ink">{data.main["title"]}</h2>
              <p className="mt-0.5 text-sm text-mutedInk">{data.main["desc"]}.</p>
            </div>
          </div>

          <div
            className="mt-5 flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-line bg-cream/50 px-4 py-10 text-center transition-colors hover:border-leaf/50 hover:bg-cream"
            onClick={() => document.getElementById("file")?.click()}
          >
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-surface text-leaf shadow-sm">
              <CloudUpload className="h-7 w-7" />
            </span>
            <p className="mt-3 text-sm text-ink-soft">{data.main["desc"]}.</p>
            <p className="mt-1 text-sm font-semibold text-leaf">
              {data.main["browser"][0]} {data.main["browser"][1]}
            </p>
            <input
              id="file"
              name="file"
              type="file"
              className="hidden"
              accept="image/*"
              onChange={(e: any) => handleFileChange(e.target)}
              multiple
              required
            />
          </div>

          {/* Secure with password — full accounts only */}
          <div className="secure-upload mt-4 rounded-2xl border border-line bg-surface/60 p-3">
            <div className="flex items-center justify-between gap-3">
              <div className="flex min-w-0 items-center gap-2.5">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-leaf/10 text-leaf">
                  <Lock className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-ink">Secure with password</p>
                  <p className="text-[11px] text-mutedInk">
                    Require a password to view this upload.
                    {!isAccount && " Full account only."}
                  </p>
                </div>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={secured && isAccount}
                aria-label="Secure with password"
                onClick={handleToggleSecure}
                className={cn(
                  "relative h-6 w-11 shrink-0 rounded-full transition-colors",
                  secured && isAccount ? "bg-leaf" : "bg-line",
                  !isAccount && "opacity-60"
                )}
              >
                <span
                  className={cn(
                    "absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform",
                    secured && isAccount ? "translate-x-5" : "translate-x-0.5"
                  )}
                />
              </button>
            </div>

            {!isAccount && showSecureAuth && (
              <p className="mt-2.5 rounded-lg border border-amberAccent/40 bg-amberAccent/10 px-3 py-2 text-[11px] text-ink-soft">
                Password protection is available on a full account.{" "}
                <Link href="/signin" className="font-semibold text-leaf hover:underline">
                  Sign in
                </Link>{" "}
                to use it.
              </p>
            )}

            {isAccount && secured && (
              <input
                type="password"
                value={securePassword}
                onChange={(event) => setSecurePassword(event.target.value)}
                placeholder="Set a password (min 4 characters)"
                className="app-input mt-3"
                autoComplete="new-password"
              />
            )}
          </div>

          {(queuedFiles.length > 0 || (result && result.length > 0)) && (
            <ul className="mt-4 max-h-96 space-y-2 overflow-y-auto pr-1">
              {queuedFiles.map((file) => (
                <li
                  key={file.id}
                  className="flex items-center gap-3 rounded-xl border border-line bg-surface px-3 py-2.5"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-amberAccent/20 text-[10px] font-bold uppercase text-amber-700">
                    {file.name.split(".").pop()}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="truncate text-sm font-medium text-ink">{file.name}</span>
                      <span className="shrink-0 text-[11px] font-semibold text-mutedInk">
                        {file.progress === 100 ? "Done" : `${file.progress}%`}
                      </span>
                    </div>
                    <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-cream">
                      <div
                        className="h-full rounded-full bg-leaf transition-all duration-300"
                        style={{ width: `${file.progress}%` }}
                      />
                    </div>
                    <p className="mt-1 text-[11px] text-mutedInk">{file.size}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => cancelUpload(file.id)}
                    className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-mutedInk transition-colors hover:bg-red-50 hover:text-red-600"
                    aria-label="Cancel upload"
                  >
                    {file.progress === 100 ? (
                      <Check className="h-4 w-4 text-leaf" />
                    ) : (
                      <X className="h-4 w-4" />
                    )}
                  </button>
                </li>
              ))}

              {result &&
                result.map((file: any, index: number) => (
                  <li
                    key={`result-${index}`}
                    onClick={() => setId(file["id"])}
                    className="flex cursor-pointer items-center gap-3 rounded-xl border border-line bg-surface px-3 py-2.5 transition-colors hover:bg-cream/60"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-leaf/10 text-[10px] font-bold uppercase text-leaf">
                      {file.title.split(".").pop()}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium text-ink">{file.title}</p>
                      <p className="text-[11px] text-mutedInk">{formatFileSize(file.size)}</p>
                    </div>
                    <span className="inline-flex items-center gap-1 rounded-full bg-leaf-soft px-2 py-1 text-[10px] font-semibold text-leaf">
                      <Check className="h-3 w-3" />
                      Done
                    </span>
                  </li>
                ))}
            </ul>
          )}
        </div>
      </div>
    </>
  );
}

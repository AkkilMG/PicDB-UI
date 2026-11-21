"use client";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Loader2, LogIn, UserRound } from "lucide-react";
import { useState } from "react";

interface AuthRequiredModalProps {
  open: boolean;
  onAuth: () => void;
  onGuest: () => void;
  onClose: () => void;
  data: {
    title: string;
    description: string;
    authButton: string;
    guestButton: string;
    redirecting: string;
    close: string;
  };
}

export function AuthRequiredModal({
  data,
  open,
  onAuth,
  onGuest,
  onClose,
}: AuthRequiredModalProps) {
  const [authLoading, setAuthLoading] = useState(false);
  const [guestLoading, setGuestLoading] = useState(false);

  const handleAuth = () => {
    setAuthLoading(true);
    onAuth();
  };

  const handleGuest = () => {
    setGuestLoading(true);
    onGuest();
  };

  return (
    <Dialog open={open} onOpenChange={(isOpen) => { if (!isOpen) onClose(); }}>
      <DialogContent className="sm:max-w-md rounded-2xl border-line bg-cream">
        <DialogHeader>
          <div className="mb-1 flex h-12 w-12 items-center justify-center rounded-xl bg-amberAccent/10 text-amberAccent">
            <LogIn className="h-6 w-6" />
          </div>
          <DialogTitle className="text-ink text-xl">{data.title}</DialogTitle>
          <DialogDescription className="text-mutedInk text-sm leading-relaxed">
            {data.description}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-3 pt-2">
          <Button
            onClick={handleAuth}
            disabled={authLoading || guestLoading}
            className="w-full h-11 text-sm font-semibold"
          >
            {authLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                {data.redirecting}
              </>
            ) : (
              <>
                <LogIn className="mr-2 h-4 w-4" />
                {data.authButton}
              </>
            )}
          </Button>

          <Button
            variant="outline"
            onClick={handleGuest}
            disabled={authLoading || guestLoading}
            className="w-full h-11 text-sm font-semibold"
          >
            {guestLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                {data.redirecting}
              </>
            ) : (
              <>
                <UserRound className="mr-2 h-4 w-4" />
                {data.guestButton}
              </>
            )}
          </Button>
        </div>

        <p className="text-center text-[11px] text-mutedInk pt-1">
          A guest login is enough to use group rooms.{" "}
          <button
            type="button"
            onClick={onClose}
            className="font-semibold text-leaf hover:underline"
          >
            {data.close}
          </button>
        </p>
      </DialogContent>
    </Dialog>
  );
}

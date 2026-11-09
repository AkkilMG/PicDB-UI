"use client";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { ShieldAlert, Mail } from "lucide-react";

interface GroupBlockedModalProps {
  open: boolean;
  onClose: () => void;
  data: {
    title: string;
    description: string;
    contactSupport: string;
    goBack: string;
  };
}

export function GroupBlockedModal({ data, open, onClose }: GroupBlockedModalProps) {
  return (
    <Dialog open={open} onOpenChange={(isOpen) => { if (!isOpen) onClose(); }}>
      <DialogContent className="sm:max-w-md rounded-2xl border-line bg-cream">
        <DialogHeader>
          <div className="mb-1 flex h-12 w-12 items-center justify-center rounded-xl bg-red-50 text-red-500">
            <ShieldAlert className="h-6 w-6" />
          </div>
          <DialogTitle className="text-ink text-xl">{data.title}</DialogTitle>
          <DialogDescription className="text-mutedInk text-sm leading-relaxed">
            {data.description}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-3 pt-2">
          <a
            href="https://desk.arkynox.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-ink px-4 py-2.5 text-sm font-semibold text-cream transition hover:opacity-90"
          >
            <Mail className="h-4 w-4" />
            {data.contactSupport}
          </a>
          <Button variant="outline" onClick={onClose} className="w-full h-11 text-sm font-semibold">
            {data.goBack}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

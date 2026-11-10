"use client";

import type React from "react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Loader2, UserCircle } from "lucide-react";

interface CompleteProfileModalProps {
  open: boolean;
  onUsernameSet: (username: string) => Promise<boolean>;
  onClose: () => void;
  data: {
    title: string;
    description: string;
    nameLabel: string;
    namePlaceholder: string;
    continue: string;
    wait: string;
  };
}

export function CompleteProfileModal({
  data,
  open,
  onUsernameSet,
  onClose,
}: CompleteProfileModalProps) {
  const [username, setUsername] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!username.trim()) return;

    setIsLoading(true);
    setError(null);
    const success = await onUsernameSet(username.trim());
    if (!success) {
      setIsLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={(isOpen) => { if (!isOpen) onClose(); }}>
      <DialogContent className="sm:max-w-md rounded-2xl border-line bg-cream">
        <DialogHeader>
          <div className="mb-1 flex h-12 w-12 items-center justify-center rounded-xl bg-leaf/10 text-leaf">
            <UserCircle className="h-6 w-6" />
          </div>
          <DialogTitle className="text-ink text-xl">{data.title}</DialogTitle>
          <DialogDescription className="text-mutedInk text-sm leading-relaxed">
            {data.description}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 pt-2">
          <div className="space-y-2">
            <Label htmlFor="profile-username" className="text-ink">
              {data.nameLabel}
            </Label>
            <Input
              id="profile-username"
              placeholder={data.namePlaceholder}
              value={username}
              onChange={(e) => {
                setUsername(e.target.value);
                setError(null);
              }}
              required
              autoFocus
            />
          </div>

          {error && (
            <p className="text-xs font-medium text-red-600">{error}</p>
          )}

          <Button type="submit" className="w-full" disabled={isLoading}>
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                {data.wait}
              </>
            ) : (
              data.continue
            )}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}

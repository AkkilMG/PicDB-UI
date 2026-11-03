"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";
import { Loader2, Plus, UserPlus, Users } from "lucide-react";
import { GroupsList } from "./groups-list";
import { UsernameModal } from "./username-modal";
import { CreateGroupModal } from "./pop/create-group";
import { JoinGroupModal } from "./pop/join-group";
import Lottie from "lottie-react";
import createGroupData from "@/assets/create.json";
import joinGroupData from "@/assets/join.json";
import { fetchGroups } from "@/lib/group";
import { enGroup, esGroup, ruGroup, hiGroup } from "@/config/text/group.text";
import { useLanguage } from "@/contexts/language-context";
import { useIdentity } from "@/components/identity/identity-provider";
import { toast } from "@/hooks/use-toast";

const langTextMap = { en: enGroup, es: esGroup, ru: ruGroup, hi: hiGroup } as const;

interface SavedGroup {
  id: string;
  name: string;
  code: string;
  password: string;
  joinedAt: string;
  lastActivity?: string;
}

export default function GroupRoomPage() {
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showJoinModal, setShowJoinModal] = useState(false);
  const [showUsernameModal, setShowUsernameModal] = useState(false);
  const [username, setUsername] = useState("");
  const [uid, setUid] = useState<string | null>(null);
  const [savedGroups, setSavedGroups] = useState<SavedGroup[]>([]);
  const [loading, setLoading] = useState(true);
  const { lang } = useLanguage();
  const data = langTextMap[lang] ?? enGroup;
  const router = useRouter();
  const { identity, loading: identityLoading, refresh: refreshIdentity } = useIdentity();

  useEffect(() => {
    if (identityLoading) return;
    if (!identity || !identity.hasUsername) {
      setShowUsernameModal(true);
      setLoading(false);
      return;
    }
    setUsername(identity.username || "");
    setUid(identity.id);
    setShowUsernameModal(false);
    setLoading(false);
  }, [identity, identityLoading]);

  useEffect(() => {
    if (uid) {
      fetchUserGroups();
      const interval = setInterval(() => {
        fetchUserGroups();
      }, 5000);
      return () => clearInterval(interval);
    }
  }, [uid]);

  const fetchUserGroups = async () => {
    try {
      const data = await fetchGroups(uid);
      if (data.success) {
        setSavedGroups(data.groups || []);
      } else setSavedGroups([]);
    } catch (error) {
      console.error("Error fetching user groups:", error);
    }
  };

  const handleUsernameSet = async (newUsername: string): Promise<boolean> => {
    const endpoint = identity ? "/api/identity/username" : "/api/identity/guest";
    const method = identity ? "PATCH" : "POST";

    try {
      const response = await fetch(endpoint, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: newUsername }),
      });
      const result = await response.json();
      if (!response.ok || !result.identity) {
        toast({
          title: data.status.error,
          description: result.error || "Failed to set username.",
          variant: "destructive",
        });
        return false;
      }

      setUsername(result.identity.username || newUsername);
      setUid(result.identity.id);
      setShowUsernameModal(false);
      await refreshIdentity();
      await fetchUserGroups();
      return true;
    } catch (error) {
      console.error("Failed to set username:", error);
      toast({
        title: data.status.error,
        description: "Failed to set username.",
        variant: "destructive",
      });
      return false;
    }
  };

  const handleTokenRedeem = async (pairingToken: string): Promise<boolean> => {
    try {
      const result = await signIn("device-token", {
        token: pairingToken,
        redirect: false,
      });

      if (result?.error) {
        toast({
          title: data.status.error,
          description: "Invalid or expired pairing token.",
          variant: "destructive",
        });
        return false;
      }

      if (result?.ok) {
        setShowUsernameModal(false);
        await refreshIdentity();
        if (uid) await fetchUserGroups();
        return true;
      }

      // Fallback: if result is unexpected, treat as failure
      toast({
        title: data.status.error,
        description: "Failed to verify token.",
        variant: "destructive",
      });
      return false;
    } catch (error) {
      console.error("Failed to redeem token:", error);
      toast({
        title: data.status.error,
        description: "Failed to verify token.",
        variant: "destructive",
      });
      return false;
    }
  };

  const handleGoogleAuth = async (): Promise<boolean> => {
    try {
      const result = await signIn("google", {
        callbackUrl: "/dashboard/group-room",
        redirect: false,
      });
      if (result?.error) {
        toast({
          title: data.status.error,
          description: "Google sign-in failed.",
          variant: "destructive",
        });
        return false;
      }
      setShowUsernameModal(false);
      await refreshIdentity();
      await fetchUserGroups();
      return true;
    } catch (error) {
      console.error("Google auth failed:", error);
      toast({
        title: data.status.error,
        description: "Google sign-in failed.",
        variant: "destructive",
      });
      return false;
    }
  };

  const handleGroupJoined = async (
    groupId: string,
    groupCode: string,
    password: string,
    groupName?: string
  ) => {
    setShowJoinModal(false);
    if (uid) {
      await fetchUserGroups();
    }
    router.push(`/dashboard/group-room/${groupId}?code=${groupCode}`);
  };

  const handleRemoveGroup = async (groupCode: string) => {
    setSavedGroups((prev) => prev.filter((g) => g.code !== groupCode));
  };

  const changeUsername = () => {
    setShowUsernameModal(true);
  };

  const handleUsernameModalClose = () => {
    const referrer = document.referrer;
    if (referrer && referrer.includes("pikdb.com")) {
      router.back();
    } else {
      window.location.href = "/dashboard";
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center px-4">
        <div className="text-center">
          <Loader2 className="mx-auto h-7 w-7 animate-spin text-leaf" />
          <p className="mt-4 text-sm text-mutedInk">{data.main.loading}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      {username && (
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-leaf/10 text-leaf">
              <Users className="h-4 w-4" />
            </span>
            <span className="text-sm text-ink-soft">
              {data.main.welcome[0]} <strong className="text-ink">{username}</strong>
            </span>
            <button
              type="button"
              onClick={changeUsername}
              className="text-xs font-semibold text-leaf hover:underline"
            >
              {data.main.welcome[1]}
            </button>
          </div>
          <div className="flex flex-col gap-2 sm:flex-row">
            <button
              type="button"
              onClick={() => setShowCreateModal(true)}
              className="app-btn-ghost"
            >
              <Plus className="h-4 w-4" />
              {data.actions.create}
            </button>
            <button
              type="button"
              onClick={() => setShowJoinModal(true)}
              className="app-btn-primary"
            >
              <UserPlus className="h-4 w-4" />
              {data.actions.join}
            </button>
          </div>
        </div>
      )}

      <div>
        {savedGroups.length > 0 ? (
          <div className="w-full">
            <div className="mb-5 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h2 className="text-lg font-semibold text-ink">{data.groups.title}</h2>
                <p className="text-sm text-mutedInk">{data.groups.subtitle}</p>
              </div>
            </div>

            <GroupsList data={data} groups={savedGroups} onRemoveGroup={handleRemoveGroup} />
          </div>
        ) : (
          <div className="mx-auto max-w-4xl space-y-6 text-center">
            <div className="space-y-2">
              <h2 className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">
                {data.main.title}
              </h2>
              <p className="mx-auto max-w-2xl text-sm text-ink-soft sm:text-base">
                {data.main.subtitle}
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-4 text-center md:grid-cols-2">
              <div className="app-card flex flex-col p-5 sm:p-6">
                <h3 className="text-lg font-semibold text-ink">{data.cards.create.title}</h3>
                <p className="mt-1 text-sm text-mutedInk">{data.cards.create.description}</p>
                <div className="mx-auto my-4 h-24 w-24 sm:h-32 sm:w-32">
                  <Lottie animationData={createGroupData} loop autoplay />
                </div>
                <button
                  type="button"
                  onClick={() => setShowCreateModal(true)}
                  disabled={!username}
                  className="app-btn-primary mt-auto w-full"
                >
                  {data.cards.create.button}
                </button>
              </div>

              <div className="app-card flex flex-col p-5 sm:p-6">
                <h3 className="text-lg font-semibold text-ink">{data.cards.join.title}</h3>
                <p className="mt-1 text-sm text-mutedInk">{data.cards.join.description}</p>
                <div className="mx-auto my-4 h-24 w-24 sm:h-32 sm:w-32">
                  <Lottie animationData={joinGroupData} loop autoplay />
                </div>
                <button
                  type="button"
                  onClick={() => setShowJoinModal(true)}
                  disabled={!username}
                  className="app-btn-ghost mt-auto w-full"
                >
                  {data.cards.join.button}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      <UsernameModal
        data={data}
        open={showUsernameModal}
        onUsernameSet={handleUsernameSet}
        onTokenRedeem={handleTokenRedeem}
        onGoogleAuth={handleGoogleAuth}
        onClose={handleUsernameModalClose}
      />

      <CreateGroupModal
        data={data}
        open={showCreateModal}
        onOpenChange={setShowCreateModal}
        username={username}
      />

      <JoinGroupModal
        data={data}
        open={showJoinModal}
        onOpenChange={setShowJoinModal}
        onSuccess={handleGroupJoined}
        username={username}
      />
    </div>
  );
}

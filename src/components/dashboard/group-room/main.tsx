"use client";

import { useCallback, useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Joyride, { type CallBackProps, STATUS, type Step } from "react-joyride";
import { redirectToSignIn, redirectToGuestSignIn } from "@/lib/auth";
import { groupRoomSteps } from "@/config/steps.tutorial";
import { filterExistingSteps } from "@/lib/tutorial";
import { Plus, UserPlus, Users } from "lucide-react";
import { GroupsList } from "./groups-list";
import { GroupCardsSkeleton } from "@/components/ui/shimmer";
import { TutorialLauncher } from "@/components/common/tutorial-launcher";
import { AuthRequiredModal } from "./auth-required-modal";
import { CompleteProfileModal } from "./complete-profile-modal";
import { GroupBlockedModal } from "./group-blocked-modal";
import { CreateGroupModal } from "./pop/create-group";
import { JoinGroupModal } from "./pop/join-group";
import Lottie from "lottie-react";
import createGroupData from "@/assets/create.json";
import joinGroupData from "@/assets/join.json";
import { fetchGroups } from "@/lib/group";
import { enGroup, esGroup, ruGroup, hiGroup, jaGroup, ptGroup, zhGroup, arGroup, deGroup, filGroup, viGroup, bnGroup, knGroup, trGroup, idGroup, taGroup, mrGroup, teGroup, mlGroup, guGroup, paGroup, haGroup, yoGroup, igGroup, mkGroup, sqGroup, urGroup, faGroup, heGroup, nlGroup, fiGroup, itGroup, frGroup, msGroup, thGroup, siGroup } from '@/config/text/group.text';
import { useLanguage } from "@/contexts/language-context";
import { useIdentity } from "@/components/identity/identity-provider";
import { toast } from "@/hooks/use-toast";

const langTextMap = { en: enGroup, es: esGroup, ru: ruGroup, hi: hiGroup, ja: jaGroup, pt: ptGroup, zh: zhGroup, ar: arGroup, de: deGroup, fil: filGroup, vi: viGroup, bn: bnGroup, kn: knGroup, tr: trGroup, id: idGroup, ta: taGroup, mr: mrGroup, te: teGroup, ml: mlGroup, gu: guGroup, pa: paGroup, ha: haGroup, yo: yoGroup, ig: igGroup, mk: mkGroup, sq: sqGroup, ur: urGroup, fa: faGroup, he: heGroup, nl: nlGroup, fi: fiGroup, it: itGroup, fr: frGroup, ms: msGroup, th: thGroup, si: siGroup } as const;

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
  const [showAuthRequired, setShowAuthRequired] = useState(false);
  const [showCompleteProfile, setShowCompleteProfile] = useState(false);
  const [showGroupBlocked, setShowGroupBlocked] = useState(false);
  const [username, setUsername] = useState("");
  const [uid, setUid] = useState<string | null>(null);
  const [savedGroups, setSavedGroups] = useState<SavedGroup[]>([]);
  const [loading, setLoading] = useState(true);
  const [runTutorial, setRunTutorial] = useState(false);
  const [stepIndex, setStepIndex] = useState(0);
  const [isClient, setIsClient] = useState(false);
  const [tourSteps, setTourSteps] = useState<Step[]>(groupRoomSteps);

  const beginTour = useCallback(() => {
    setTourSteps(filterExistingSteps(groupRoomSteps));
    setStepIndex(0);
    setRunTutorial(true);
  }, []);
  const { lang } = useLanguage();
  const t = langTextMap[lang] ?? enGroup;
  const router = useRouter();
  const { identity, loading: identityLoading, refresh: refreshIdentity } = useIdentity();

  // Tiered identity gate
  useEffect(() => {
    if (identityLoading) return;

    if (!identity || !identity.authenticated) {
      // No identity, or an unverified legacy guest → must complete a login.
      // A real Arkynox guest login is `authenticated:true` (accountType "guest")
      // and passes this gate — a guest login is enough, a full account is not required.
      setShowAuthRequired(true);
      setShowCompleteProfile(false);
      setShowGroupBlocked(false);
      setLoading(false);
      return;
    }

    if (identity.restrictions?.groupBlocked) {
      // Authenticated but group access restricted
      setShowGroupBlocked(true);
      setShowAuthRequired(false);
      setShowCompleteProfile(false);
      setLoading(false);
      return;
    }

    if (!identity.username && !identity.name) {
      // Authenticated but no username or name — prompt to complete profile
      setShowCompleteProfile(true);
      setShowAuthRequired(false);
      setShowGroupBlocked(false);
      setLoading(false);
      return;
    }

    // Authenticated with username or name — proceed normally
    // Fall back to `name` for users who authenticated before username syncing
    const displayName = identity.username || identity.name || "";
    setUsername(displayName);
    setUid(identity.id);
    setShowAuthRequired(false);
    setShowCompleteProfile(false);
    setShowGroupBlocked(false);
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

  useEffect(() => {
    setIsClient(true);
  }, []);

  // First-time guided tour for the group room (runs once; tracked in localStorage).
  useEffect(() => {
    if (!isClient || !username || loading) return;
    try {
      const raw = localStorage.getItem("tutorial");
      const obj = raw ? JSON.parse(raw) : {};
      if (!obj.groupRoom) {
        beginTour();
        localStorage.setItem("tutorial", JSON.stringify({ ...obj, groupRoom: true }));
      }
    } catch {
      beginTour();
      localStorage.setItem("tutorial", JSON.stringify({ groupRoom: true }));
    }
  }, [isClient, username, loading, beginTour]);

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

  const handleAuthRedirect = () => {
    redirectToSignIn("/dashboard/group-room");
  };

  const handleGuestRedirect = () => {
    redirectToGuestSignIn("/dashboard/group-room");
  };

  const handleUsernameSet = async (newUsername: string): Promise<boolean> => {
    try {
      const response = await fetch("/api/v1/identity/username", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: newUsername }),
      });
      const result = await response.json();
      if (!response.ok || !result.identity) {
        toast({
          title: t.status.error,
          description: result.error || "Failed to set username.",
          variant: "destructive",
        });
        return false;
      }

      setUsername(result.identity.username || newUsername);
      setUid(result.identity.id);
      setShowCompleteProfile(false);
      await refreshIdentity();
      await fetchUserGroups();
      return true;
    } catch (error) {
      console.error("Failed to set username:", error);
      toast({
        title: t.status.error,
        description: "Failed to set username.",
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

  const handleModalClose = () => {
    const referrer = document.referrer;
    if (referrer && referrer.includes("pikdb.com")) {
      router.back();
    } else {
      window.location.href = "/dashboard";
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col gap-6">
        <GroupCardsSkeleton />
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      {isClient && (
        <Joyride
          steps={tourSteps}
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

      <TutorialLauncher pageKey="groupRoom" onStart={beginTour} />

      {username && (
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-leaf/10 text-leaf">
              <Users className="h-4 w-4" />
            </span>
            <span className="text-sm text-ink-soft">
              {t.main.welcome} <strong className="text-ink">{username}</strong>
            </span>
          </div>
          <div className="flex flex-col gap-2 sm:flex-row">
            <button
              type="button"
              onClick={() => setShowCreateModal(true)}
              className="group-create-btn app-btn-ghost"
            >
              <Plus className="h-4 w-4" />
              {t.actions.create}
            </button>
            <button
              type="button"
              onClick={() => setShowJoinModal(true)}
              className="group-join-btn app-btn-primary"
            >
              <UserPlus className="h-4 w-4" />
              {t.actions.join}
            </button>
          </div>
        </div>
      )}

      <div className="group-room-list">
        {savedGroups.length > 0 ? (
          <div className="w-full">
            <div className="mb-5 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h2 className="text-lg font-semibold text-ink">{t.groups.title}</h2>
                <p className="text-sm text-mutedInk">{t.groups.subtitle}</p>
              </div>
            </div>

            <GroupsList data={t} groups={savedGroups} onRemoveGroup={handleRemoveGroup} />
          </div>
        ) : (
          <div className="mx-auto max-w-4xl space-y-6 text-center">
            <div className="space-y-2">
              <h2 className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">
                {t.main.title}
              </h2>
              <p className="mx-auto max-w-2xl text-sm text-ink-soft sm:text-base">
                {t.main.subtitle}
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-4 text-center md:grid-cols-2">
              <div className="app-card flex flex-col p-5 sm:p-6">
                <h3 className="text-lg font-semibold text-ink">{t.cards.create.title}</h3>
                <p className="mt-1 text-sm text-mutedInk">{t.cards.create.description}</p>
                <div className="mx-auto my-4 h-24 w-24 sm:h-32 sm:w-32">
                  <Lottie animationData={createGroupData} loop autoplay />
                </div>
                <button
                  type="button"
                  onClick={() => setShowCreateModal(true)}
                  disabled={!username}
                  className="app-btn-primary mt-auto w-full"
                >
                  {t.cards.create.button}
                </button>
              </div>

              <div className="app-card flex flex-col p-5 sm:p-6">
                <h3 className="text-lg font-semibold text-ink">{t.cards.join.title}</h3>
                <p className="mt-1 text-sm text-mutedInk">{t.cards.join.description}</p>
                <div className="mx-auto my-4 h-24 w-24 sm:h-32 sm:w-32">
                  <Lottie animationData={joinGroupData} loop autoplay />
                </div>
                <button
                  type="button"
                  onClick={() => setShowJoinModal(true)}
                  disabled={!username}
                  className="app-btn-ghost mt-auto w-full"
                >
                  {t.cards.join.button}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Auth Required Modal — for unauthenticated / guest users */}
      <AuthRequiredModal
        data={t.modals.authRequired}
        open={showAuthRequired}
        onAuth={handleAuthRedirect}
        onGuest={handleGuestRedirect}
        onClose={handleModalClose}
      />

      {/* Complete Profile Modal — for authenticated users without a username */}
      <CompleteProfileModal
        data={t.modals.completeProfile}
        open={showCompleteProfile}
        onUsernameSet={handleUsernameSet}
        onClose={handleModalClose}
      />

      {/* Group Blocked Modal — for restricted users */}
      <GroupBlockedModal
        data={t.modals.groupBlocked}
        open={showGroupBlocked}
        onClose={handleModalClose}
      />

      <CreateGroupModal
        data={t}
        open={showCreateModal}
        onOpenChange={setShowCreateModal}
        username={username}
      />

      <JoinGroupModal
        data={t}
        open={showJoinModal}
        onOpenChange={setShowJoinModal}
        onSuccess={handleGroupJoined}
        username={username}
      />
    </div>
  );
}

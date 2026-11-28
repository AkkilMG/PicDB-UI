"use client"

import { useCallback, useEffect, useState } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import Joyride, { type CallBackProps, STATUS, type Step } from "react-joyride"
import type { ImageMessage, GroupDetails, Member } from "@/lib/types"
import { GroupDashboard } from "./group-dashboard"
import { enGroup, esGroup, ruGroup, hiGroup, jaGroup, ptGroup, zhGroup, arGroup, deGroup, filGroup, viGroup, bnGroup, knGroup, trGroup, idGroup, taGroup, mrGroup, teGroup, mlGroup, guGroup, paGroup, haGroup, yoGroup, igGroup, mkGroup, sqGroup, urGroup, faGroup, heGroup, nlGroup, fiGroup, itGroup, frGroup, msGroup, thGroup, siGroup } from '@/config/text/group.text';
import { groupRoomIdSteps } from "@/config/steps.tutorial"
import { filterExistingSteps } from "@/lib/tutorial"
import { TutorialLauncher } from "@/components/common/tutorial-launcher"
import { useLanguage } from "@/contexts/language-context"
import { useIdentity } from "@/components/identity/identity-provider"
import { GroupChatSkeleton } from "@/components/ui/shimmer"

const langTextMap = { en: enGroup, es: esGroup, ru: ruGroup, hi: hiGroup, ja: jaGroup, pt: ptGroup, zh: zhGroup, ar: arGroup, de: deGroup, fil: filGroup, vi: viGroup, bn: bnGroup, kn: knGroup, tr: trGroup, id: idGroup, ta: taGroup, mr: mrGroup, te: teGroup, ml: mlGroup, gu: guGroup, pa: paGroup, ha: haGroup, yo: yoGroup, ig: igGroup, mk: mkGroup, sq: sqGroup, ur: urGroup, fa: faGroup, he: heGroup, nl: nlGroup, fi: fiGroup, it: itGroup, fr: frGroup, ms: msGroup, th: thGroup, si: siGroup } as const;

export default function GroupRoomIdPage({ params }: { params: Promise<any> }) {
  const [groupDetails, setGroupDetails] = useState<GroupDetails | null>(null)
  const [messages, setMessages] = useState<ImageMessage[]>([])
  const [members, setMembers] = useState<Member[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState("")
  const [username, setUsername] = useState("")
  const [uid, setUid] = useState("")
  const { lang } = useLanguage();
  const t = langTextMap[lang] ?? enGroup;
  const router = useRouter()
  const searchParams = useSearchParams()
  const groupCode = searchParams.get("code")
  const [id, setId] = useState("")
  const { identity, loading: identityLoading } = useIdentity()

  const [runTutorial, setRunTutorial] = useState(false)
  const [stepIndex, setStepIndex] = useState(0)
  const [isClient, setIsClient] = useState(false)
  const [tourSteps, setTourSteps] = useState<Step[]>(groupRoomIdSteps)

  const beginTour = useCallback(() => {
    setTourSteps(filterExistingSteps(groupRoomIdSteps))
    setStepIndex(0)
    setRunTutorial(true)
  }, [])

  useEffect(() => {
    setIsClient(true)
  }, [])

  // First-time guided tour for the chat room (runs once the room has loaded).
  useEffect(() => {
    if (isLoading || !groupDetails) return
    try {
      const raw = localStorage.getItem("tutorial")
      const obj = raw ? JSON.parse(raw) : {}
      if (!obj.groupRoomId) {
        beginTour()
        localStorage.setItem("tutorial", JSON.stringify({ ...obj, groupRoomId: true }))
      }
    } catch {
      beginTour()
      localStorage.setItem("tutorial", JSON.stringify({ groupRoomId: true }))
    }
  }, [isLoading, groupDetails, beginTour])

  const handleJoyrideCallback = (data: CallBackProps) => {
    const { status, index, type }: any = data
    if ([STATUS.FINISHED, STATUS.SKIPPED].includes(status)) {
      setRunTutorial(false)
      setStepIndex(0)
    } else {
      setStepIndex(index + (type === "step:after" ? 1 : 0))
    }
  }


  useEffect(() => {
    const fetchId = async () => {
      setId((await params)?.id)
    }
    fetchId()
  }, [params])

  useEffect(() => {
    if (identityLoading) return

    // Tiered gate: redirect visitors who have not completed a login to group-room
    // (which shows AuthRequiredModal). A real Arkynox guest login is
    // `authenticated:true` (accountType "guest") and passes — group rooms require
    // at least a guest login, not a full account.
    if (!identity || !identity.authenticated) {
      router.push("/dashboard/group-room")
      return
    }

    // Redirect users with group access restrictions
    if (identity.restrictions?.groupBlocked) {
      router.push("/dashboard/group-room")
      return
    }

    // Redirect authenticated users without username
    if (!identity.hasUsername) {
      router.push("/dashboard/group-room")
      return
    }

    setUid(identity.id)
    setUsername(identity.username || "")
  }, [identity, identityLoading, router])

  // Redirect if no group code is provided
  useEffect(() => {
    if (!groupCode) {
      router.push("/dashboard/group-room")
    }
  }, [groupCode, router])

  // Fetch group details and messages
  useEffect(() => {
    const fetchGroupDetails = async () => {
      if (!groupCode || !username) return

      try {
        const response = await fetch(`/api/v1/groups?groupId=${id}&code=${groupCode}`)
        const data = await response.json()
        if (data.success) {
          // Check if we have a custom name in localStorage
          const savedGroups = JSON.parse(localStorage.getItem("grouproom_saved_groups") || "[]")
          const savedGroup = savedGroups.find((g: any) => g.id === id)

          setGroupDetails({
            ...data.group,
            username,
            // Use custom name if available
            name: savedGroup?.customName || data.group.name,
          })
          setMessages(data.messages)
          setMembers(data.members || [])
        } else {
          setError(t.dashboard.invalidGroup)
          setTimeout(() => router.push("/dashboard/group-room"), 3000)
        }
      } catch (error) {
        console.error("Failed to fetch group details:", error)
        setError(t.dashboard.failedToLoad)
        setTimeout(() => router.push("/dashboard/group-room"), 3000)
      } finally {
        setIsLoading(false)
      }
    }

    fetchGroupDetails()

    // Set up polling for new messages
    const intervalId = setInterval(() => {
      fetchGroupDetails()
    }, 5000)

    return () => clearInterval(intervalId)
  }, [id, groupCode, router, username])

  const handleLeaveGroup = async () => {
    if (!id || !uid) return
    try {
      const response = await fetch('/api/v1/groups/leave', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ groupId: id }),
      })
      const result = await response.json()
      if (result.success) {
        router.push('/dashboard/group-room')
      } else {
        console.error('Failed to leave group:', result.error)
      }
    } catch (error) {
      console.error('Error leaving group:', error)
    }
  }

  const handleImageUpload = async (file: File) => {
    if (!groupDetails || !username || !uid ) return { success: false }

    try {
      const formData = new FormData()
      formData.append("file", file)
      formData.append("code", groupCode!)
      formData.append("groupId", id)
      const response = await fetch(`/api/v1/groups/messages`, {
        method: "POST",
        body: formData,
      })

      const result = await response.json()
      if (result.success) {
        // Refresh messages
        const refreshResponse = await fetch(`/api/v1/groups?groupId=${id}&code=${groupCode}`)
        const refreshData = await refreshResponse.json()
        if (refreshData.success) {
          setMessages(refreshData.messages)
          setMembers(refreshData.members || [])
        }
      }
      return result
    } catch (error) {
      console.error("Failed to send image:", error)
      return { success: false }
    }
  }

  if (isLoading) {
    return <GroupChatSkeleton />
  }

  if (error) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center px-4">
        <div className="w-full max-w-md rounded-2xl border border-red-200 bg-red-50 p-5 text-center">
          <p className="break-words text-sm text-red-600">{error}</p>
        </div>
      </div>
    )
  }

  return (
    <>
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
      <TutorialLauncher pageKey="groupRoomId" onStart={beginTour} />
      <GroupDashboard data={t} groupDetails={groupDetails} messages={messages} members={members} username={username}
        groupCode={groupCode || ""} onImageUpload={handleImageUpload} onBack={() => router.push("/dashboard/group-room")} onLeaveGroup={handleLeaveGroup} />
    </>
  )
}

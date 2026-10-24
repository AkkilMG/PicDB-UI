"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Plus, UserPlus } from "lucide-react"
import { GroupsList } from "./groups-list"
import { UsernameModal } from "./username-modal"
import { CreateGroupModal } from "./pop/create-group"
import { JoinGroupModal } from "./pop/join-group"
import Lottie from "lottie-react"
import createGroupData from "@/assets/create.json"
import joinGroupData from "@/assets/join.json"
import { fetchGroups } from "@/lib/group"
import { enGroup, esGroup, ruGroup, hiGroup } from "@/config/text/group.text"
import { useLanguage } from "@/contexts/language-context"
import { useIdentity } from "@/components/identity/identity-provider"
import { toast } from "@/hooks/use-toast"

const langTextMap = { en: enGroup, es: esGroup, ru: ruGroup, hi: hiGroup } as const;

interface SavedGroup {
  id: string
  name: string
  code: string
  password: string
  joinedAt: string
  lastActivity?: string
}

export default function GroupRoomPage() {
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [showJoinModal, setShowJoinModal] = useState(false)
  const [showUsernameModal, setShowUsernameModal] = useState(false)
  const [username, setUsername] = useState("")
  const [uid, setUid] = useState<string | null>(null)
  const [savedGroups, setSavedGroups] = useState<SavedGroup[]>([])
  const [loading, setLoading] = useState(true)
  const { lang } = useLanguage();
  const data = langTextMap[lang] ?? enGroup;
  const router = useRouter()
  const { identity, loading: identityLoading, refresh: refreshIdentity } = useIdentity()

  useEffect(() => {
    if (identityLoading) return
    if (!identity || !identity.hasUsername) {
      setShowUsernameModal(true)
      setLoading(false)
      return
    }
    setUsername(identity.username || "")
    setUid(identity.id)
    setShowUsernameModal(false)
    setLoading(false)
  }, [identity, identityLoading])

  useEffect(() => {
    if (uid) {
      fetchUserGroups()
      const interval = setInterval(() => {
        fetchUserGroups()
      }, 5000)
      return () => clearInterval(interval)
    }
  }, [uid])

  const fetchUserGroups = async () => {
    try {
      const data = await fetchGroups(uid);
      if (data.success) {
        setSavedGroups(data.groups || [])
      } else setSavedGroups([])
    } catch (error) {
      console.error("Error fetching user groups:", error)
    }
  }

  const handleUsernameSet = async (newUsername: string) => {
    const endpoint = identity ? "/api/identity/username" : "/api/identity/guest"
    const method = identity ? "PATCH" : "POST"

    try {
      const response = await fetch(endpoint, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: newUsername }),
      })
      const result = await response.json()
      if (!response.ok || !result.identity) {
        toast({
          title: data.status.error,
          description: result.error || "Failed to set username.",
          variant: "destructive",
        })
        return
      }

      setUsername(result.identity.username || newUsername)
      setUid(result.identity.id)
      setShowUsernameModal(false)
      await refreshIdentity()
      await fetchUserGroups()
    } catch (error) {
      console.error("Failed to set username:", error)
      toast({
        title: data.status.error,
        description: "Failed to set username.",
        variant: "destructive",
      })
    }
  }

  const handleGroupJoined = async (groupId: string, groupCode: string, password: string, groupName?: string) => {
    setShowJoinModal(false)

    // Refresh user groups
    if (uid) {
      await fetchUserGroups()
    }

    router.push(`/dashboard/group-room/${groupId}?code=${groupCode}`)
  }

  const handleRemoveGroup = async (groupCode: string) => {
    // This would typically call an API to remove the user from the group
    setSavedGroups((prev) => prev.filter((g) => g.code !== groupCode))
  }

  const changeUsername = () => {
    setShowUsernameModal(true)
  }

  const handleUsernameModalClose = () => {
    const referrer = document.referrer
    if (referrer && referrer.includes("pikdb.com")) {
      router.back()
    } else {
      window.location.href = "/dashboard"
    }
  }
 

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 sm:h-12 sm:w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-base sm:text-lg text-gray-600">{data.main.loading}</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col">
      <header className="border-b py-4 sm:py-6 px-4">
        <div className="container mx-auto">
          {username && (
            <div className="flex flex-col sm:flex-row sm:justify-end sm:items-center gap-3 sm:gap-4">
              {/* Welcome message - stack on mobile, inline on larger screens */}
              <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3">
                <span className="text-sm text-gray-600 text-center sm:text-left">
                  {data.main.welcome[0]} <strong>{username}</strong>
                </span>
                <Button 
                  variant="ghost" 
                  size="sm" 
                  onClick={changeUsername}
                  className="w-full sm:w-auto"
                >
                  {data.main.welcome[1]}
                </Button>
              </div>
              
              {/* Action buttons - stack on mobile */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 sm:gap-2 sm:ml-4">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setShowCreateModal(true)}
                  className="flex items-center justify-center gap-2 w-full sm:w-auto"
                >
                  <Plus className="h-4 w-4" />
                  <span className="sm:inline">{data.actions.create}</span>
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setShowJoinModal(true)}
                  className="flex items-center justify-center gap-2 w-full sm:w-auto"
                >
                  <UserPlus className="h-4 w-4" />
                  <span className="sm:inline">{data.actions.join}</span>
                </Button>
              </div>
            </div>
          )}
        </div>
      </header>

      <main className="flex-1 container py-8 sm:py-12 px-4 sm:px-6 lg:px-8 mx-auto max-w-7xl">
        {savedGroups.length > 0 ? (
          <div className="w-full">
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-6">
              <div className="text-center sm:text-left">
                <h2 className="text-xl sm:text-2xl font-bold">{data.groups.title}</h2>
                <p className="text-sm sm:text-base text-gray-600">{data.groups.subtitle}</p>
              </div>
            </div>

            <GroupsList data={data} groups={savedGroups} onRemoveGroup={handleRemoveGroup} />
          </div>
        ) : (
          <div className="max-w-4xl mx-auto text-center space-y-6 px-4">
            <div className="space-y-4">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight">{data.main.title}</h2>
              <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto">
                {data.main.subtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 mt-8 sm:mt-12">
              <Card className="text-center hover:shadow-lg transition-shadow">
                <CardHeader className="pb-4">
                  <CardTitle className="text-xl sm:text-2xl">{data.cards.create.title}</CardTitle>
                  <CardDescription className="text-sm sm:text-base">{data.cards.create.description}</CardDescription>
                </CardHeader>
                <CardContent className="flex justify-center py-4">
                  <div className="h-24 w-24 sm:h-32 sm:w-32"><Lottie animationData={createGroupData} loop autoplay /></div>
                </CardContent>
                <CardFooter className="flex justify-center pt-4">
                  <Button 
                    size="lg" 
                    onClick={() => setShowCreateModal(true)} 
                    disabled={!username}
                    className="w-full sm:w-auto"
                  >
                    {data.cards.create.button}
                  </Button>
                </CardFooter>
              </Card>

              <Card className="text-center hover:shadow-lg transition-shadow">
                <CardHeader className="pb-4">
                  <CardTitle className="text-xl sm:text-2xl">{data.cards.join.title}</CardTitle>
                  <CardDescription className="text-sm sm:text-base">{data.cards.join.description}</CardDescription>
                </CardHeader>
                <CardContent className="flex justify-center py-4">
                  <div className="h-24 w-24 sm:h-32 sm:w-32"><Lottie animationData={joinGroupData} loop autoplay /></div>
                </CardContent>
                <CardFooter className="flex justify-center pt-4">
                  <Button 
                    size="lg" 
                    variant="outline" 
                    onClick={() => setShowJoinModal(true)} 
                    disabled={!username}
                    className="w-full sm:w-auto"
                  >
                    {data.cards.join.button}
                  </Button>
                </CardFooter>
              </Card>
            </div>
          </div>
        )}
      </main>

      <UsernameModal data={data} open={showUsernameModal} onUsernameSet={handleUsernameSet} onClose={handleUsernameModalClose} />

      <CreateGroupModal data={data} open={showCreateModal} onOpenChange={setShowCreateModal} username={username} />

      <JoinGroupModal data={data}
        open={showJoinModal}
        onOpenChange={setShowJoinModal}
        onSuccess={handleGroupJoined}
        username={username}
      />
    </div>
  )
}

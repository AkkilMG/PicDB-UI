"use client"

import { useState } from "react"
import type { GroupDetails } from "@/lib/types"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Users, Pencil, Check, User } from "lucide-react"
import { formatDistanceToNow } from "date-fns"


interface Member {
  id: string
  username: string
  joinedAt: string
}

interface GroupInfoProps {
  groupDetails: GroupDetails | any
  members?: Member[]
  onUpdateGroupName?: (newName: string) => void
  data: any
}

export function GroupInfo({ data, groupDetails, members = [], onUpdateGroupName }: GroupInfoProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [groupName, setGroupName] = useState(groupDetails?.name || "")

  const handleSaveName = () => {
    if (onUpdateGroupName && groupName.trim()) {
      onUpdateGroupName(groupName)
    }
    setIsEditing(false)
  }

  return (
    <div className="space-y-4 p-4 lg:p-6">
      <section className="app-card p-4 sm:p-5">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-leaf/10 text-leaf">
              <Users className="h-4 w-4" />
            </span>
            <h2 className="text-sm font-semibold text-ink">{data.info.title}</h2>
          </div>
          {onUpdateGroupName && !isEditing && (
            <button
              type="button"
              onClick={() => setIsEditing(true)}
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-line bg-white text-mutedInk transition-colors hover:bg-cream hover:text-ink"
              aria-label={data.actions?.rename || "Rename"}
            >
              <Pencil className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        <div className="mt-4 space-y-4">
          {isEditing ? (
            <div className="flex items-center gap-2">
              <Input
                value={groupName}
                onChange={(e) => setGroupName(e.target.value)}
                placeholder={data.extra.groupStats.namePlaceholder}
                className="flex-1"
              />
              <Button size="icon" onClick={handleSaveName} aria-label={data.actions?.save || "Save"}>
                <Check className="h-4 w-4" />
              </Button>
            </div>
          ) : (
            <div>
              <p className="text-lg font-semibold text-ink">{groupDetails?.name || groupName}</p>
              <p className="text-xs text-mutedInk">
                {data.extra.groupStats.created}{" "}
                {groupDetails?.createdAt
                  ? formatDistanceToNow(new Date(groupDetails.createdAt), { addSuffix: true })
                  : data.extra.groupStats.recently}
              </p>
            </div>
          )}

          <div className="flex items-center justify-between border-t border-line pt-3">
            <span className="text-sm text-ink-soft">{data.info.members}</span>
            <Badge variant="secondary">{members.length || groupDetails?.memberCount || 1}</Badge>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-ink-soft">{data.info.groupCode}</span>
            <Badge variant="outline" className="font-mono">
              {groupDetails?.code}
            </Badge>
          </div>
        </div>
      </section>

      <section className="app-card p-4 sm:p-5">
        <div className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-leaf/10 text-leaf">
            <User className="h-4 w-4" />
          </span>
          <h2 className="text-sm font-semibold text-ink">
            {data.info.members} ({members.length})
          </h2>
        </div>

        <div className="mt-4">
          {members.length > 0 ? (
            <div className="space-y-1">
              {members.map((member) => (
                <div key={member.id} className="flex items-center gap-3 rounded-xl px-2 py-2 transition-colors hover:bg-cream">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-ink text-xs font-semibold text-white">
                    {member.username.charAt(0).toUpperCase()}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-ink">{member.username}</p>
                    <p className="text-xs text-mutedInk">
                      {data.info.joined} {formatDistanceToNow(new Date(member.joinedAt), { addSuffix: true })}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-6 text-center">
              <User className="mb-2 h-8 w-8 text-line" />
              <p className="text-sm text-mutedInk">{data.info.noMembers}</p>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}

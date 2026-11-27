"use client"

import { useEffect, useState } from "react"
import type { ImageMessage, GroupDetails, Member } from "@/lib/types"
import { GroupHeader } from "./group-header"
import { GroupImageList } from "./group-image-list"
import { GroupUploader } from "./group-uploader"
import { GroupInfo } from "./group-statistics"
import { ImageModal } from "./image-modal"
import { updateGroupName } from "@/lib/group"
import { enGroup, esGroup, ruGroup, hiGroup } from "@/config/text/group.text"

interface GroupDashboardProps {
  groupDetails: GroupDetails | null
  messages: ImageMessage[]
  members: Member[]
  username: string
  groupCode: string
  onImageUpload: (file: File) => Promise<any>
  onBack: () => void
  onLeaveGroup: () => void
  data: any
}

export function GroupDashboard({
  groupDetails,
  messages,
  members,
  username,
  groupCode,
  onImageUpload,
  onBack,
  onLeaveGroup,
  data
}: GroupDashboardProps) {
  const [selectedImage, setSelectedImage] = useState<ImageMessage | null>(null)
  const [filteredMessages, setFilteredMessages] = useState<ImageMessage[]>(messages)
  const [showUploader, setShowUploader] = useState(false)
  const [groupName, setGroupName] = useState(groupDetails?.name || "")

  const handleSearch = (searchTerm: string) => {
    if (!searchTerm.trim()) {
      setFilteredMessages(messages)
    } else {
      const filtered = messages.filter(
        (message) =>
          message.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          message.username.toLowerCase().includes(searchTerm.toLowerCase()),
      )
      setFilteredMessages(filtered)
    }
  }

  const handleImageUpload = async (file: File) => {
    const result = await onImageUpload(file)
    if (result.success) {
      setShowUploader(false)
    }
    return result
  }

  // console.log(groupDetails)

  const handleUpdateGroupName = async(newName: string) => {
    setGroupName(newName)
    var data = await updateGroupName(groupDetails?.id, newName)
    if (!data.success) {
      console.error("Failed to update group name:", data.error)
      // Optionally revert the name change in UI
      setGroupName(groupDetails?.name || data.header.groupDashboard)
    }
  }

  // Update filtered messages when messages change
  useEffect(() => {
    setFilteredMessages(messages)
  }, [messages])

  return (
    <div>
      <div className="flex flex-col gap-4 lg:flex-row">
        {/* Main Content */}
        <main className="flex min-w-0 flex-1 flex-col gap-4">
          {/* Header */}
          <GroupHeader data={data} groupDetails={{ ...(groupDetails || {}), name: groupName }} messageCount={messages.length}
            groupCode={groupCode} onBack={onBack} onSearch={handleSearch} onUploadClick={() => setShowUploader(true)} onLeaveGroup={onLeaveGroup}/>

          {/* Upload Section */}
          {showUploader && (
            <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/30 p-4 backdrop-blur-sm">
              <div className="max-h-[90vh] w-full max-w-md overflow-y-auto rounded-2xl border border-line bg-surface p-4 shadow-xl sm:max-w-lg sm:p-6 lg:max-w-xl">
                <GroupUploader data={data} onUpload={handleImageUpload} username={username} onClose={() => setShowUploader(false)} />
              </div>
            </div>
          )}

          {/* Images List */}
          <div className="flex-1 group-image-list">
            <GroupImageList data={data} messages={filteredMessages} username={username} onImageClick={setSelectedImage}
              onImageDelete={() => { {/*Refresh would happen through polling*/} }} />
          </div>
        </main>

        {/* Group Info Sidebar - Hidden on mobile */}
        <aside className="group-members-panel hidden rounded-2xl border border-line bg-surface lg:block lg:w-80">
          <GroupInfo data={data} groupDetails={{ ...(groupDetails || {}), name: groupName }} members={members} 
            onUpdateGroupName={handleUpdateGroupName} />
        </aside>
      </div>

      {/* Image Modal */}
      {selectedImage && <ImageModal data={data} image={selectedImage} onClose={() => setSelectedImage(null)} />}
    </div>
  )
}

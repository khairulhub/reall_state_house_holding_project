"use client"

import { useState } from "react"
import { apiUpload, apiPut } from "@/lib/api"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Camera, Loader2, X } from "lucide-react"
import { toast } from "sonner"

export function AvatarUpload({ userId, currentAvatar, name, onUpdated }: {
  userId: string; currentAvatar?: string | null; name: string; onUpdated: (url: string) => void
}) {
  const [avatarUrl, setAvatarUrl] = useState(currentAvatar || "")
  const [loading, setLoading] = useState(false)

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    if (!file.type.startsWith("image/")) { toast.error("Please select an image file"); return }
    if (file.size > 5 * 1024 * 1024) { toast.error("Image must be under 5MB"); return }
    setLoading(true)
    try {
      const res = await apiUpload("/api/uploads", file, "avatar")
      await apiPut("/api/users", { id: userId, avatar: res.file.url })
      setAvatarUrl(res.file.url)
      onUpdated(res.file.url)
      toast.success("Avatar updated successfully")
    } catch (err: any) {
      toast.error(err.message || "Failed to upload avatar")
    } finally {
      setLoading(false)
    }
  }

  const handleRemove = async () => {
    setLoading(true)
    try {
      await apiPut("/api/users", { id: userId, avatar: null })
      setAvatarUrl("")
      onUpdated("")
      toast.success("Avatar removed")
    } catch (err: any) {
      toast.error(err.message || "Failed to remove avatar")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex flex-col items-center gap-3">
      <div className="relative">
        <Avatar className="h-24 w-24 border-2 border-primary/20">
          {avatarUrl ? <AvatarImage src={avatarUrl} alt={name} /> : null}
          <AvatarFallback className="bg-primary/15 text-primary text-2xl font-semibold">{name.charAt(0).toUpperCase()}</AvatarFallback>
        </Avatar>
        <div className="absolute bottom-0 right-0 flex h-7 w-7 items-center justify-center rounded-full bg-primary text-primary-foreground border-2 border-background">
          <Camera className="h-3.5 w-3.5" />
        </div>
      </div>
      <div className="flex gap-2">
        <Button type="button" variant="outline" size="sm" disabled={loading} onClick={() => document.getElementById(`avatar-input-${userId}`)?.click()}>
          {loading ? <Loader2 className="h-4 w-4 mr-1 animate-spin" /> : <Camera className="h-4 w-4 mr-1" />}
          Upload Photo
        </Button>
        {avatarUrl && (
          <Button type="button" variant="ghost" size="sm" disabled={loading} onClick={handleRemove}>
            <X className="h-4 w-4 mr-1" /> Remove
          </Button>
        )}
      </div>
      <input id={`avatar-input-${userId}`} type="file" accept="image/*" className="hidden" onChange={handleUpload} />
    </div>
  )
}

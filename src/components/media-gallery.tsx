"use client"

import { useState } from "react"
import Image from "next/image"
import { Play, ImageIcon, Video } from "lucide-react"
import { cn } from "@/lib/utils"

interface MediaItem { type: "image" | "video"; url: string; caption?: string; date?: string }

interface MediaGalleryProps { images?: string[]; videos?: string[]; items?: MediaItem[]; className?: string; title?: string }

export function MediaGallery({ images = [], videos = [], items, className, title }: MediaGalleryProps) {
  const media: MediaItem[] = items ? items : [
    ...images.map((url) => ({ type: "image" as const, url })),
    ...videos.map((url) => ({ type: "video" as const, url })),
  ]
  const photoItems = media.filter((m) => m.type === "image")
  const videoItems = media.filter((m) => m.type === "video")
  const [tab, setTab] = useState<"photos" | "videos">(photoItems.length ? "photos" : "videos")
  const [active, setActive] = useState(0)

  if (photoItems.length === 0 && videoItems.length === 0) return null

  const showTabs = photoItems.length > 0 && videoItems.length > 0
  const showPhotos = photoItems.length > 0 && (!showTabs || tab === "photos")
  const showVideos = videoItems.length > 0 && (!showTabs || tab === "videos")

  return (
    <div className={cn("w-full", className)}>
      {title && <h3 className="text-lg font-semibold mb-3">{title}</h3>}
      {showTabs && (
        <div className="flex gap-1 mb-4 border-b">
          <button onClick={() => setTab("photos")} className={cn("flex items-center gap-2 px-4 py-2 text-sm font-medium border-b-2 -mb-px transition", tab === "photos" ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:text-foreground")}>
            <ImageIcon className="w-4 h-4" /> Photos ({photoItems.length})
          </button>
          <button onClick={() => setTab("videos")} className={cn("flex items-center gap-2 px-4 py-2 text-sm font-medium border-b-2 -mb-px transition", tab === "videos" ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:text-foreground")}>
            <Video className="w-4 h-4" /> Videos ({videoItems.length})
          </button>
        </div>
      )}
      {showPhotos && (
        <div>
          <div className="relative aspect-video bg-muted rounded-lg overflow-hidden mb-3">
            <Image src={photoItems[active]?.url || ""} alt={photoItems[active]?.caption || "Photo"} fill className="object-cover" unoptimized />
            {photoItems[active]?.caption && (
              <div className="absolute bottom-0 left-0 right-0 bg-black/60 text-white text-sm p-2">
                {photoItems[active].caption}
                {photoItems[active].date && <span className="ml-2 text-white/70">{photoItems[active].date}</span>}
              </div>
            )}
          </div>
          {photoItems.length > 1 && (
            <div className="flex gap-2 overflow-x-auto pb-2">
              {photoItems.map((m, i) => (
                <button key={i} onClick={() => setActive(i)} className={cn("relative w-20 h-20 rounded-md overflow-hidden flex-shrink-0 border-2 transition", i === active ? "border-primary" : "border-transparent opacity-70 hover:opacity-100")}>
                  <Image src={m.url} alt={m.caption || ""} fill className="object-cover" unoptimized />
                </button>
              ))}
            </div>
          )}
        </div>
      )}
      {showVideos && (
        <div className="space-y-3">
          {videoItems.map((m, i) => (
            <div key={i} className="relative aspect-video bg-black rounded-lg overflow-hidden">
              <video src={m.url} controls className="w-full h-full" />
              {m.caption && <div className="absolute bottom-0 left-0 right-0 bg-black/60 text-white text-sm p-2">{m.caption}</div>}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

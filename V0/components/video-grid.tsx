"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Play, Clock } from 'lucide-react'

interface VideoGridProps {
  videos: any[]
  onSelectVideo: (video: any) => void
}

export function VideoGrid({ videos, onSelectVideo }: VideoGridProps) {
  const formatDuration = (duration: string | number) => {
    if (typeof duration === 'string') {
      return duration // Already formatted like "3:45"
    }
    const mins = Math.floor(duration / 60)
    const secs = duration % 60
    return `${mins}:${secs.toString().padStart(2, "0")}`
  }

  const formatViews = (views: number) => {
    if (views >= 1000000) {
      return `${(views / 1000000).toFixed(1)}M`
    } else if (views >= 1000) {
      return `${(views / 1000).toFixed(1)}K`
    }
    return views.toString()
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {videos.map((video, index) => (
        <Card key={index} className="overflow-hidden group cursor-pointer hover:border-primary/50 transition-all">
          <div className="relative aspect-video bg-muted overflow-hidden">
            <img
              src={video.thumbnail || "/placeholder.svg?height=180&width=320"}
              alt={video.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
              <Button size="lg" className="rounded-full" onClick={() => onSelectVideo(video)}>
                <Play className="w-5 h-5 mr-2" />
                Preview
              </Button>
            </div>
            {video.duration && (
              <div className="absolute bottom-2 right-2 px-2 py-1 bg-black/80 rounded text-xs text-white flex items-center gap-1">
                <Clock className="w-3 h-3" />
                {formatDuration(video.duration)}
              </div>
            )}
          </div>
          <div className="p-4">
            <h3 className="font-semibold line-clamp-2 mb-2 text-foreground group-hover:text-primary transition-colors">
              {video.title}
            </h3>
            <p className="text-sm text-muted-foreground mb-2">{video.channel}</p>
            <div className="flex items-center gap-3 text-xs text-muted-foreground">
              {video.views && <span>{formatViews(video.views)} views</span>}
              {video.published && <span>{video.published}</span>}
            </div>
          </div>
        </Card>
      ))}
    </div>
  )
}

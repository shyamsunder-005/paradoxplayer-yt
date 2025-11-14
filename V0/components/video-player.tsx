"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { X, Download, Loader2 } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

interface VideoPlayerProps {
  video: any
  onClose: () => void
}

export function VideoPlayer({ video, onClose }: VideoPlayerProps) {
  const [quality, setQuality] = useState("720p")
  const [format, setFormat] = useState<"video" | "audio">("video")
  const [isDownloading, setIsDownloading] = useState(false)
  const { toast } = useToast()

  const handleDownload = async () => {
    setIsDownloading(true)

    try {
      const response = await fetch("/api/download", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          videoId: video.id,
          quality: format === "video" ? quality : "audio",
          format,
        }),
      })

      if (!response.ok) {
        throw new Error("Download failed")
      }

      const blob = await response.blob()
      const url = window.URL.createObjectURL(blob)
      const a = document.createElement("a")
      a.href = url
      a.download = `${video.title}.${format === "video" ? "mp4" : "mp3"}`
      document.body.appendChild(a)
      a.click()
      window.URL.revokeObjectURL(url)
      document.body.removeChild(a)

      toast({
        title: "Download started",
        description: "Your file is being downloaded",
      })
    } catch (error) {
      toast({
        title: "Download failed",
        description: "Unable to download the video. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsDownloading(false)
    }
  }

  return (
    <Card className="overflow-hidden">
      <div className="relative">
        <Button
          variant="ghost"
          size="icon"
          className="absolute top-2 right-2 z-10 bg-black/50 hover:bg-black/70 text-white"
          onClick={onClose}
        >
          <X className="w-5 h-5" />
        </Button>

        {/* Video Player */}
        <div className="aspect-video bg-black">
          <iframe
            src={`https://www.youtube.com/embed/${video.id}`}
            className="w-full h-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      </div>

      <div className="p-6">
        <h2 className="text-2xl font-bold mb-2">{video.title}</h2>
        <p className="text-muted-foreground mb-6">{video.channel}</p>

        <Tabs defaultValue="video" onValueChange={(v) => setFormat(v as "video" | "audio")}>
          <TabsList className="grid w-full grid-cols-2 mb-6">
            <TabsTrigger value="video">Video</TabsTrigger>
            <TabsTrigger value="audio">Audio Only</TabsTrigger>
          </TabsList>

          <TabsContent value="video" className="space-y-4">
            <div>
              <Label className="text-base font-semibold mb-3 block">Select Quality</Label>
              <RadioGroup value={quality} onValueChange={setQuality} className="space-y-2">
                <div className="flex items-center space-x-2 p-3 rounded-lg border border-border hover:bg-accent/50 transition-colors">
                  <RadioGroupItem value="1080p" id="1080p" />
                  <Label htmlFor="1080p" className="flex-1 cursor-pointer">
                    <div className="font-medium">1080p Full HD</div>
                    <div className="text-sm text-muted-foreground">Best quality, larger file</div>
                  </Label>
                </div>
                <div className="flex items-center space-x-2 p-3 rounded-lg border border-border hover:bg-accent/50 transition-colors">
                  <RadioGroupItem value="720p" id="720p" />
                  <Label htmlFor="720p" className="flex-1 cursor-pointer">
                    <div className="font-medium">720p HD</div>
                    <div className="text-sm text-muted-foreground">Recommended quality</div>
                  </Label>
                </div>
                <div className="flex items-center space-x-2 p-3 rounded-lg border border-border hover:bg-accent/50 transition-colors">
                  <RadioGroupItem value="480p" id="480p" />
                  <Label htmlFor="480p" className="flex-1 cursor-pointer">
                    <div className="font-medium">480p SD</div>
                    <div className="text-sm text-muted-foreground">Smaller file size</div>
                  </Label>
                </div>
              </RadioGroup>
            </div>
          </TabsContent>

          <TabsContent value="audio" className="space-y-4">
            <div className="p-4 rounded-lg bg-muted/50 border border-border">
              <h4 className="font-semibold mb-2">Audio Extraction</h4>
              <p className="text-sm text-muted-foreground">
                Extract audio from the video and save as MP3 format with high quality.
              </p>
            </div>
          </TabsContent>
        </Tabs>

        <Button className="w-full mt-6" size="lg" onClick={handleDownload} disabled={isDownloading}>
          {isDownloading ? (
            <>
              <Loader2 className="w-5 h-5 mr-2 animate-spin" />
              Downloading...
            </>
          ) : (
            <>
              <Download className="w-5 h-5 mr-2" />
              Download {format === "video" ? quality : "MP3"}
            </>
          )}
        </Button>
      </div>
    </Card>
  )
}

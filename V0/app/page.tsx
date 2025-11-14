"use client"

import { useState } from "react"
import { SearchBar } from "@/components/search-bar"
import { VideoGrid } from "@/components/video-grid"
import { VideoPlayer } from "@/components/video-player"
import { SetupInstructions } from "@/components/setup-instructions"
import { Download } from "lucide-react"

export default function HomePage() {
  const [selectedVideo, setSelectedVideo] = useState<any>(null)
  const [searchResults, setSearchResults] = useState<any[]>([])

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary/10">
                <Download className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-foreground">YT Downloader</h1>
                <p className="text-xs text-muted-foreground">Download videos & audio</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance">
            Download YouTube Videos
            <br />
            <span className="text-primary">In Any Format</span>
          </h2>
          <p className="text-muted-foreground text-lg mb-8 text-pretty max-w-2xl mx-auto">
            Search, preview, and download YouTube videos in multiple qualities. Extract audio as MP3 or save videos in
            your preferred resolution.
          </p>
        </div>

        <SetupInstructions />

        {/* Search Bar */}
        <SearchBar onResults={setSearchResults} />

        {/* Selected Video Player */}
        {selectedVideo && (
          <div className="mt-8">
            <VideoPlayer video={selectedVideo} onClose={() => setSelectedVideo(null)} />
          </div>
        )}

        {/* Search Results */}
        {searchResults.length > 0 && (
          <div className="mt-12">
            <h3 className="text-2xl font-semibold mb-6">Search Results</h3>
            <VideoGrid videos={searchResults} onSelectVideo={setSelectedVideo} />
          </div>
        )}

        {/* Features Section */}
        {searchResults.length === 0 && !selectedVideo && (
          <div className="mt-16 grid md:grid-cols-3 gap-6">
            <div className="p-6 rounded-lg bg-card border border-border">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
              </div>
              <h3 className="text-lg font-semibold mb-2">Smart Search</h3>
              <p className="text-muted-foreground text-sm">
                Search for any YouTube video or playlist with our intelligent search engine
              </p>
            </div>
            <div className="p-6 rounded-lg bg-card border border-border">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <h3 className="text-lg font-semibold mb-2">Preview First</h3>
              <p className="text-muted-foreground text-sm">
                Watch videos online before downloading to ensure you get the right content
              </p>
            </div>
            <div className="p-6 rounded-lg bg-card border border-border">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <Download className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Multiple Formats</h3>
              <p className="text-muted-foreground text-sm">
                Download in various qualities (480p, 720p, 1080p) or extract audio as MP3
              </p>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-border mt-16 py-8">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>For personal use only. Respect copyright and content creators.</p>
        </div>
      </footer>
    </div>
  )
}

"use client"
import { Info } from 'lucide-react'
import { useState } from "react"
import { ChevronDown, ChevronUp } from 'lucide-react'

export function SetupInstructions() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="mb-8 rounded-lg border border-primary/20 bg-primary/5 p-6">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex w-full items-center justify-between text-left"
        aria-expanded={isOpen}
      >
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
            <Info className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h3 className="font-semibold text-foreground">Setup Required</h3>
            <p className="text-sm text-muted-foreground">
              Start Flask backend to enable real YouTube downloads
            </p>
          </div>
        </div>
        {isOpen ? (
          <ChevronUp className="h-5 w-5 text-muted-foreground" />
        ) : (
          <ChevronDown className="h-5 w-5 text-muted-foreground" />
        )}
      </button>

      {isOpen && (
        <div className="mt-6 space-y-4 border-t border-border pt-6">
          <div>
            <h4 className="mb-2 font-medium text-foreground">1. Install Python Dependencies</h4>
            <div className="rounded-md bg-muted p-3 font-mono text-sm">
              <p className="text-muted-foreground">cd backend</p>
              <p className="text-muted-foreground">pip install -r requirements.txt</p>
            </div>
          </div>

          <div>
            <h4 className="mb-2 font-medium text-foreground">2. Install FFmpeg (Required for audio extraction)</h4>
            <div className="rounded-md bg-muted p-3 font-mono text-sm space-y-2">
              <p className="text-muted-foreground">Ubuntu/Debian: sudo apt install ffmpeg</p>
              <p className="text-muted-foreground">macOS: brew install ffmpeg</p>
              <p className="text-muted-foreground">Windows: Download from ffmpeg.org</p>
            </div>
          </div>

          <div>
            <h4 className="mb-2 font-medium text-foreground">3. Start Flask Backend</h4>
            <div className="rounded-md bg-muted p-3 font-mono text-sm">
              <p className="text-muted-foreground">cd backend</p>
              <p className="text-muted-foreground">python app.py</p>
            </div>
            <p className="mt-2 text-sm text-muted-foreground">
              The backend will run on http://localhost:5000
            </p>
          </div>

          <div>
            <h4 className="mb-2 font-medium text-foreground">4. Start Next.js Frontend</h4>
            <div className="rounded-md bg-muted p-3 font-mono text-sm">
              <p className="text-muted-foreground">npm run dev</p>
            </div>
            <p className="mt-2 text-sm text-muted-foreground">
              Open http://localhost:3000 in your browser
            </p>
          </div>

          <div className="rounded-md bg-primary/10 p-4">
            <p className="text-sm text-foreground">
              <strong>Note:</strong> Both the Flask backend and Next.js frontend must be running for downloads to work.
              The frontend will proxy requests to the Flask backend at localhost:5000.
            </p>
          </div>
        </div>
      )}
    </div>
  )
}

# YouTube Downloader

A modern, responsive web application for searching, previewing, and downloading YouTube videos in multiple formats and qualities.

## Features

- **Smart Search**: Search for any YouTube video or playlist using YouTube Search Python
- **Video Preview**: Watch videos online before downloading
- **Multiple Formats**: Download as video (MP4) or audio (MP3)
- **Quality Options**: Choose from 480p, 720p, or 1080p
- **Playlist Support**: Download entire playlists
- **Modern UI**: Clean, dark theme with smooth animations
- **Responsive Design**: Works on desktop, tablet, and mobile

## Tech Stack

**Frontend:**
- Next.js 16 (App Router)
- React 19
- TypeScript
- Tailwind CSS v4
- shadcn/ui components

**Backend:**
- Flask (Python)
- yt-dlp for video downloads
- youtube-search-python for search functionality
- Flask-CORS for API access

## Getting Started

### 1. Install Python Dependencies

\`\`\`bash
cd backend
pip install -r requirements.txt
\`\`\`

Requirements include:
- flask
- flask-cors
- yt-dlp
- youtube-search-python

### 2. Install FFmpeg

FFmpeg is required for audio extraction:

- **Ubuntu/Debian**: `sudo apt install ffmpeg`
- **macOS**: `brew install ffmpeg`
- **Windows**: Download from [ffmpeg.org](https://ffmpeg.org/download.html)

### 3. Start Flask Backend

\`\`\`bash
cd backend
python app.py
\`\`\`

The backend will run on `http://localhost:5000`

### 4. Install Frontend Dependencies

\`\`\`bash
npm install
\`\`\`

### 5. Start Next.js Frontend

\`\`\`bash
npm run dev
\`\`\`

Open [http://localhost:3000](http://localhost:3000) in your browser.

## API Endpoints

The Flask backend provides the following endpoints:

- `GET /search?query=<search_term>` - Search YouTube videos
- `POST /download/video` - Download video in best quality
- `POST /download/audio` - Download audio as MP3
- `POST /download/quality` - Download video with specific quality
- `POST /download/playlist` - Download entire playlist

## Quality Options

The following quality options are available:

- **480p**: Standard Definition (smaller file size)
- **720p**: HD (recommended, balanced quality and size)
- **1080p**: Full HD (best quality, larger file)

## Project Structure

\`\`\`
├── app/
│   ├── api/
│   │   ├── search/route.ts    # Search API proxy to Flask
│   │   └── download/route.ts  # Download API proxy to Flask
│   └── page.tsx               # Main homepage
├── backend/
│   ├── app.py                 # Flask server with yt-dlp integration
│   ├── requirements.txt       # Python dependencies
│   └── downloads/             # Downloaded files (auto-created)
├── components/
│   ├── search-bar.tsx         # Search input component
│   ├── video-grid.tsx         # Video results grid
│   ├── video-player.tsx       # Video preview and download UI
│   └── setup-instructions.tsx # Setup guide in UI
└── README.md
\`\`\`

## Environment Variables

Optional: Set `FLASK_BACKEND_URL` if running Flask on a different host:

\`\`\`bash
FLASK_BACKEND_URL=http://localhost:5000
\`\`\`

Create a `.env.local` file in the root directory if needed.

## Usage

1. Start both the Flask backend and Next.js frontend
2. Enter a search query in the search bar
3. Browse search results with thumbnails and metadata
4. Click "Preview" to watch the video inline
5. Select format (Video or Audio Only)
6. Choose quality for videos (480p, 720p, 1080p)
7. Click "Download" to save the file

## Legal Notice

This tool is for personal use only. Please respect copyright laws and content creators' rights. Only download content you have permission to download or that is in the public domain.

## License

MIT License - Use responsibly and legally.

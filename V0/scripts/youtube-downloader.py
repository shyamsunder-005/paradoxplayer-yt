import sys
import datetime
from yt_dlp import YoutubeDL
from dateutil.parser import parse
from dateutil.relativedelta import relativedelta
from datetime import timezone
from youtubesearchpython import VideosSearch
import json
import os
from pathlib import Path


def search_youtube(query, max_results=10):
    """
    Search YouTube videos using youtube-search-python
    
    Args:
        query: Search query string
        max_results: Maximum number of results to return
    
    Returns:
        JSON string with search results
    """
    try:
        videos_search = VideosSearch(query, limit=max_results)
        results = videos_search.result()
        
        formatted_results = []
        for video in results['result']:
            formatted_results.append({
                'id': video['id'],
                'title': video['title'],
                'channel': video['channel']['name'],
                'thumbnail': video['thumbnails'][0]['url'] if video['thumbnails'] else '',
                'duration': video.get('duration', ''),
                'views': video.get('viewCount', {}).get('text', ''),
                'publishedTime': video.get('publishedTime', ''),
                'link': video['link']
            })
        
        return json.dumps({'results': formatted_results})
    
    except Exception as e:
        return json.dumps({'error': str(e)})


def download_video(video_url, quality='720p', output_path='downloads'):
    """
    Download a YouTube video with specified quality using yt-dlp
    
    Args:
        video_url: YouTube video URL or ID
        quality: Video quality (480p, 720p, 1080p, best, worst)
        output_path: Directory to save downloaded files
    
    Returns:
        JSON string with download status
    """
    try:
        Path(output_path).mkdir(parents=True, exist_ok=True)
        
        quality_formats = {
            '480p': 'bestvideo[height<=480]+bestaudio/best[height<=480]',
            '720p': 'bestvideo[height<=720]+bestaudio/best[height<=720]',
            '1080p': 'bestvideo[height<=1080]+bestaudio/best[height<=1080]',
            'best': 'bestvideo+bestaudio/best',
            'worst': 'worstvideo+worstaudio/worst'
        }
        
        format_string = quality_formats.get(quality, quality_formats['720p'])
        
        ydl_opts = {
            'format': format_string,
            'outtmpl': os.path.join(output_path, '%(title)s.%(ext)s'),
            'merge_output_format': 'mp4',
            'quiet': False,
            'no_warnings': False,
        }
        
        with YoutubeDL(ydl_opts) as ydl:
            info = ydl.extract_info(video_url, download=True)
            filename = ydl.prepare_filename(info)
            
            return json.dumps({
                'success': True,
                'message': 'Video downloaded successfully',
                'filename': os.path.basename(filename),
                'title': info.get('title', '')
            })
    
    except Exception as e:
        return json.dumps({'success': False, 'error': str(e)})


def download_audio(video_url, output_path='downloads'):
    """
    Extract and download audio from YouTube video as MP3 using yt-dlp
    
    Args:
        video_url: YouTube video URL or ID
        output_path: Directory to save downloaded files
    
    Returns:
        JSON string with download status
    """
    try:
        Path(output_path).mkdir(parents=True, exist_ok=True)
        
        ydl_opts = {
            'format': 'bestaudio/best',
            'outtmpl': os.path.join(output_path, '%(title)s.%(ext)s'),
            'postprocessors': [{
                'key': 'FFmpegExtractAudio',
                'preferredcodec': 'mp3',
                'preferredquality': '192',
            }],
            'quiet': False,
            'no_warnings': False,
        }
        
        with YoutubeDL(ydl_opts) as ydl:
            info = ydl.extract_info(video_url, download=True)
            filename = ydl.prepare_filename(info).rsplit('.', 1)[0] + '.mp3'
            
            return json.dumps({
                'success': True,
                'message': 'Audio extracted successfully',
                'filename': os.path.basename(filename),
                'title': info.get('title', '')
            })
    
    except Exception as e:
        return json.dumps({'success': False, 'error': str(e)})


def download_playlist(playlist_url, quality='720p', download_type='video', output_path='downloads'):
    """
    Download entire YouTube playlist using yt-dlp
    
    Args:
        playlist_url: YouTube playlist URL
        quality: Video quality for all videos
        download_type: 'video' or 'audio'
        output_path: Directory to save downloaded files
    
    Returns:
        JSON string with download status
    """
    try:
        Path(output_path).mkdir(parents=True, exist_ok=True)
        
        quality_formats = {
            '480p': 'bestvideo[height<=480]+bestaudio/best[height<=480]',
            '720p': 'bestvideo[height<=720]+bestaudio/best[height<=720]',
            '1080p': 'bestvideo[height<=1080]+bestaudio/best[height<=1080]',
            'best': 'bestvideo+bestaudio/best',
            'worst': 'worstvideo+worstaudio/worst'
        }
        
        if download_type == 'audio':
            ydl_opts = {
                'format': 'bestaudio/best',
                'outtmpl': os.path.join(output_path, '%(playlist_index)s - %(title)s.%(ext)s'),
                'postprocessors': [{
                    'key': 'FFmpegExtractAudio',
                    'preferredcodec': 'mp3',
                    'preferredquality': '192',
                }],
                'quiet': False,
                'no_warnings': False,
            }
        else:
            format_string = quality_formats.get(quality, quality_formats['720p'])
            ydl_opts = {
                'format': format_string,
                'outtmpl': os.path.join(output_path, '%(playlist_index)s - %(title)s.%(ext)s'),
                'merge_output_format': 'mp4',
                'quiet': False,
                'no_warnings': False,
            }
        
        with YoutubeDL(ydl_opts) as ydl:
            info = ydl.extract_info(playlist_url, download=True)
            
            return json.dumps({
                'success': True,
                'message': 'Playlist downloaded successfully',
                'playlist_title': info.get('title', ''),
                'video_count': len(info.get('entries', []))
            })
    
    except Exception as e:
        return json.dumps({'success': False, 'error': str(e)})


def get_video_info(video_url):
    """
    Get video information without downloading using yt-dlp
    
    Args:
        video_url: YouTube video URL or ID
    
    Returns:
        JSON string with video information
    """
    try:
        ydl_opts = {
            'quiet': True,
            'no_warnings': True,
        }
        
        with YoutubeDL(ydl_opts) as ydl:
            info = ydl.extract_info(video_url, download=False)
            
            upload_date = info.get('upload_date', '')
            published_time = ''
            if upload_date:
                try:
                    upload_datetime = datetime.datetime.strptime(upload_date, '%Y%m%d')
                    upload_datetime = upload_datetime.replace(tzinfo=timezone.utc)
                    now = datetime.datetime.now(timezone.utc)
                    delta = relativedelta(now, upload_datetime)
                    
                    if delta.years > 0:
                        published_time = f"{delta.years} year{'s' if delta.years > 1 else ''} ago"
                    elif delta.months > 0:
                        published_time = f"{delta.months} month{'s' if delta.months > 1 else ''} ago"
                    elif delta.days > 0:
                        published_time = f"{delta.days} day{'s' if delta.days > 1 else ''} ago"
                    else:
                        published_time = "Today"
                except:
                    published_time = upload_date
            
            return json.dumps({
                'success': True,
                'title': info.get('title', ''),
                'duration': info.get('duration', 0),
                'views': info.get('view_count', 0),
                'channel': info.get('channel', ''),
                'thumbnail': info.get('thumbnail', ''),
                'description': info.get('description', ''),
                'publishedTime': published_time
            })
    
    except Exception as e:
        return json.dumps({'success': False, 'error': str(e)})


if __name__ == "__main__":
    # Command line interface
    if len(sys.argv) < 2:
        print("Usage: python youtube-downloader.py <command> <args>")
        print("Commands:")
        print("  search <query>")
        print("  download_video <url> [quality]")
        print("  download_audio <url>")
        print("  download_playlist <url> [quality] [type]")
        print("  get_info <url>")
        sys.exit(1)
    
    command = sys.argv[1]
    
    if command == "search" and len(sys.argv) >= 3:
        query = " ".join(sys.argv[2:])
        print(search_youtube(query))
    
    elif command == "download_video" and len(sys.argv) >= 3:
        url = sys.argv[2]
        quality = sys.argv[3] if len(sys.argv) >= 4 else '720p'
        print(download_video(url, quality))
    
    elif command == "download_audio" and len(sys.argv) >= 3:
        url = sys.argv[2]
        print(download_audio(url))
    
    elif command == "download_playlist" and len(sys.argv) >= 3:
        url = sys.argv[2]
        quality = sys.argv[3] if len(sys.argv) >= 4 else '720p'
        download_type = sys.argv[4] if len(sys.argv) >= 5 else 'video'
        print(download_playlist(url, quality, download_type))
    
    elif command == "get_info" and len(sys.argv) >= 3:
        url = sys.argv[2]
        print(get_video_info(url))
    
    else:
        print("Invalid command or missing arguments")
        sys.exit(1)

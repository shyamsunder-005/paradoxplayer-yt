import subprocess
import sys

def install_dependencies():
    """Install required Python packages for YouTube downloader"""
    packages = [
        'yt-dlp',
        'youtube-search-python',
        'python-dateutil',
        'Pillow'  # Added Pillow for image handling
    ]
    
    print("Installing YouTube downloader dependencies...")
    print("=" * 60)
    
    for package in packages:
        print(f"\nInstalling {package}...")
        try:
            subprocess.check_call([sys.executable, '-m', 'pip', 'install', '--user', package])
            print(f"✓ {package} installed successfully")
        except subprocess.CalledProcessError as e:
            print(f"✗ Failed to install {package}: {e}")
            return False
    
    print("\n" + "=" * 60)
    print("All dependencies installed successfully!")
    print("\nNote: For audio conversion, you also need FFmpeg installed on your system.")
    print("Visit https://ffmpeg.org/download.html to install FFmpeg.")
    
    return True

if __name__ == "__main__":
    success = install_dependencies()
    sys.exit(0 if success else 1)

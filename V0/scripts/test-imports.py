"""Test script to verify all required imports are available"""
import sys

def test_imports():
    """Test if all required packages are installed"""
    packages = {
        'yt_dlp': 'yt-dlp',
        'youtubesearchpython': 'youtube-search-python',
        'dateutil': 'python-dateutil',
        'PIL': 'Pillow'
    }
    
    print("Testing Python package imports...")
    print("=" * 60)
    
    all_success = True
    for module, package in packages.items():
        try:
            __import__(module)
            print(f"✓ {package} ({module}) - OK")
        except ImportError as e:
            print(f"✗ {package} ({module}) - MISSING")
            print(f"  Install with: pip install {package}")
            all_success = False
    
    print("=" * 60)
    if all_success:
        print("\n✓ All packages are installed correctly!")
        print("Your YouTube downloader is ready to use.")
    else:
        print("\n✗ Some packages are missing. Please install them first.")
        print("Run: python scripts/install-dependencies.py")
    
    return all_success

if __name__ == "__main__":
    success = test_imports()
    sys.exit(0 if success else 1)

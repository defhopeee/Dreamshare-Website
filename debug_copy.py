import shutil, os, sys

# Source file path (using raw string for Windows paths)
src_dir = r"C:\Users\user\.gemini\antigravity\brain\99a29b47-2e23-413a-9eaa-3b374a8f094d"
dst_dir = r"c:\Users\user\OneDrive\Desktop\Movie Recommendation System\dreamshare-website\public\images"

files_map = {
    'sports_1768287819964.png': 'sports.png',
    'wellness_1768287835682.png': 'wellness.png',
    'extreme_1768287853283.png': 'extreme.png',
    'games_1768287870649.png': 'games.png',
    'culture_1768287911447.png': 'culture.png',
    'relaxation_1768287930370.png': 'relaxation.png'
}

print(f"Source Directory info: {os.path.exists(src_dir)}")
if os.path.exists(src_dir):
    print(f"Contents: {os.listdir(src_dir)}")

print("-" * 20)

for src_name, dst_name in files_map.items():
    src_path = os.path.join(src_dir, src_name)
    dst_path = os.path.join(dst_dir, dst_name)
    
    print(f"Attempting to copy: {src_name} -> {dst_name}")
    try:
        if not os.path.exists(src_path):
            print(f"  ERROR: Source file not found: {src_path}")
            continue
            
        shutil.copy2(src_path, dst_path)
        print(f"  SUCCESS: Copied to {dst_path}")
        
    except Exception as e:
        print(f"  FAILURE: {e}")

print("-" * 20)
print("Listing destination directory:")
try:
    print(os.listdir(dst_dir))
except Exception as e:
    print(f"Could not list destination: {e}")

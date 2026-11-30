import os
import zipfile
import sys
import time

SANITIZED_BACKEND_ENV = """# PostgreSQL Database
DATABASE_URL=postgresql://postgres:your_password@localhost:5432/aicourse_db

# LLM & AI API Keys
GEMINI_API_KEY=your_gemini_api_key_here
GOOGLE_API_KEY=your_google_api_key_here
GROQ_API_KEY=your_groq_api_key_here
TAVILY_API_KEY=your_tavily_api_key_here

# Redis Task Queue Broker
REDIS_URL=redis://localhost:6379/0
"""

SANITIZED_FRONTEND_ENV = """NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
CLERK_SECRET_KEY=your_clerk_secret_key

NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up
NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL=/dashboard
NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL=/dashboard

NEXT_PUBLIC_BACKEND_URL=http://localhost:8000
"""

def create_project_zip(output_path="C:/Users/HP/Downloads/Learnify_AI_Course_Platform.zip"):
    print(f"📦 Packaging sanitized clean project archive into '{output_path}'...")
    start_time = time.time()
    
    # Exclude machine-specific environment folders, heavy node_modules, build caches, and metadata
    EXCLUDE_DIRS = {
        'venv',
        'node_modules',
        '.next',
        'build',
        '__pycache__',
        '.git',
        '.vscode',
        '.agents',
        'scratch',
        '.system_generated'
    }
    
    # Large binary media outputs that can be regenerated on demand, plus backups
    EXCLUDE_EXTENSIONS = {'.mp4', '.mp3', '.wav', '.zip', '.backup', '.bak'}
    
    # Exclude existing archive outputs or system metadata
    EXCLUDE_FILES = {
        'Learnify.zip',
        'ai-course-platform-clean.zip',
        'Learnify_AI_Course_Platform.zip',
        '.DS_Store'
    }

    dest_abs = os.path.abspath(output_path)
    os.makedirs(os.path.dirname(dest_abs), exist_ok=True)
    
    total_files = 0
    total_uncompressed_bytes = 0

    with zipfile.ZipFile(output_path, 'w', zipfile.ZIP_DEFLATED, compresslevel=9) as zipf:
        for root, dirs, files in os.walk('.'):
            # Prune excluded directories in-place
            dirs[:] = [d for d in dirs if d not in EXCLUDE_DIRS]
            
            for f in files:
                if f in EXCLUDE_FILES or f.endswith('.backup') or f.endswith('.bak'):
                    continue
                ext = os.path.splitext(f)[1].lower()
                if ext in EXCLUDE_EXTENSIONS:
                    continue
                
                full_path = os.path.join(root, f)
                abs_file = os.path.abspath(full_path)
                if abs_file == dest_abs or f.endswith('.zip'):
                    continue
                
                rel_path = os.path.relpath(full_path, '.')
                rel_path_posix = rel_path.replace('\\', '/')
                # Pack neatly inside root folder 'Learnify'
                archive_name = os.path.join("Learnify", rel_path)
                
                try:
                    # Intercept environment files and write guaranteed sanitized placeholders
                    if rel_path_posix in ('backend/.env', 'backend/.env.example'):
                        zipf.writestr(archive_name, SANITIZED_BACKEND_ENV)
                        file_size = len(SANITIZED_BACKEND_ENV.encode('utf-8'))
                    elif rel_path_posix in ('frontend/.env.local', 'frontend/.env.example'):
                        zipf.writestr(archive_name, SANITIZED_FRONTEND_ENV)
                        file_size = len(SANITIZED_FRONTEND_ENV.encode('utf-8'))
                    else:
                        file_size = os.path.getsize(full_path)
                        zipf.write(full_path, archive_name)
                    
                    total_files += 1
                    total_uncompressed_bytes += file_size
                except Exception as e:
                    print(f"Skipping {rel_path}: {e}")

    elapsed = time.time() - start_time
    zip_size_mb = os.path.getsize(output_path) / (1024 * 1024)
    raw_size_mb = total_uncompressed_bytes / (1024 * 1024)

    print("\n✅ Learnify Project Zip Created Successfully!")
    print(f"📄 Total Files Included : {total_files}")
    print(f"💾 Uncompressed Size    : {raw_size_mb:.2f} MB")
    print(f"📦 Final Zip File Size  : {zip_size_mb:.2f} MB")
    print(f"⏱️ Time Taken           : {elapsed:.1f} seconds")
    print(f"📍 Location             : {os.path.abspath(output_path)}")

if __name__ == "__main__":
    out = sys.argv[1] if len(sys.argv) > 1 else "C:/Users/HP/Downloads/Learnify_AI_Course_Platform.zip"
    create_project_zip(out)

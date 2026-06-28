# Windows setup script for BVTM Chatbot
Write-Host "=== Benh vien Tim mach An Giang - AI Chatbot Setup ===" -ForegroundColor Cyan

# 1. Copy documents
Write-Host "[1/4] Copying documents..." -ForegroundColor Yellow
New-Item -ItemType Directory -Force -Path "documents" | Out-Null
$docFolders = @(
    "Bo cau hoi FAQ",
    "Bộ câu hỏi FAQ",
    "FAQ full",
    "Giai dap BHYT",
    "Giải đáp BHYT",
    "Huong dan kham benh",
    "Huong dan khám bệnh",
    "Huong dan So suc khoe dien tu",
    "Hướng dẫn Sổ sức khỏe điện tử",
    "Truyen thong suc khoe tim mach",
    "Truyền thông sức khỏe tim mạch"
)
foreach ($folder in $docFolders) {
    if (Test-Path $folder) {
        Copy-Item -Path "$folder\*" -Destination "documents\" -Recurse -Force
        Write-Host "  Copied: $folder"
    }
}
Write-Host "Documents copied." -ForegroundColor Green

# 2. Copy logo
Write-Host "[2/4] Copying logo..." -ForegroundColor Yellow
New-Item -ItemType Directory -Force -Path "frontend\public" | Out-Null
if (Test-Path "lobvtmag.png") {
    Copy-Item "lobvtmag.png" "frontend\public\logo.png" -Force
    Write-Host "Logo copied." -ForegroundColor Green
} else {
    Write-Host "Logo not found, skipping." -ForegroundColor Gray
}

# 3. Create database directory
Write-Host "[3/4] Creating database directory..." -ForegroundColor Yellow
New-Item -ItemType Directory -Force -Path "database\chroma" | Out-Null

# 4. Pull Ollama model
Write-Host "[4/4] Pulling Qwen3 model..." -ForegroundColor Yellow
$ollamaPath = Get-Command ollama -ErrorAction SilentlyContinue
if ($ollamaPath) {
    ollama pull qwen3:8b
} else {
    Write-Host "Ollama not found locally. Model will be pulled via Docker." -ForegroundColor Gray
}

Write-Host ""
Write-Host "Setup complete! Run: docker compose up --build" -ForegroundColor Green

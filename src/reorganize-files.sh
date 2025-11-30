#!/bin/bash

# ScholarTrack India - File Reorganization Script
# This script moves all files to the correct /src directory structure

echo "🚀 ScholarTrack India - File Reorganization Script"
echo "=================================================="
echo ""

# Create src directory if it doesn't exist
echo "📁 Creating /src directory..."
mkdir -p src

# Check if App.tsx exists in root
if [ -f "App.tsx" ]; then
    echo "✅ Found App.tsx in root"
    echo "📦 Moving App.tsx to /src..."
    mv App.tsx src/
else
    echo "⚠️  App.tsx already in /src or not found"
fi

# Move folders to src
folders=("components" "contexts" "hooks" "pages" "services" "styles")

for folder in "${folders[@]}"; do
    if [ -d "$folder" ]; then
        echo "📦 Moving /$folder to /src/$folder..."
        mv "$folder" src/
    else
        echo "⚠️  /$folder already in /src or not found"
    fi
done

echo ""
echo "✨ Reorganization complete!"
echo ""
echo "📂 Current /src structure:"
ls -la src/

echo ""
echo "🔍 Verifying structure..."

# Verify critical files exist
critical_files=(
    "src/App.tsx"
    "src/main.tsx"
    "src/components/Layout.tsx"
    "src/contexts/AuthContext.tsx"
    "src/pages/Dashboard.tsx"
    "src/styles/globals.css"
)

all_good=true
for file in "${critical_files[@]}"; do
    if [ -f "$file" ]; then
        echo "✅ $file"
    else
        echo "❌ Missing: $file"
        all_good=false
    fi
done

echo ""
if [ "$all_good" = true ]; then
    echo "🎉 All critical files in place!"
    echo ""
    echo "Next steps:"
    echo "1. Run: npm install"
    echo "2. Run: npm run dev"
    echo "3. Open: http://localhost:5173"
else
    echo "⚠️  Some files are missing. Please check manually."
fi

echo ""
echo "=================================================="
echo "Setup guide: See SETUP_INSTRUCTIONS.md"

#!/bin/bash

echo "🏗️  Master Chef Global Institute - Mobile App Builder"
echo "======================================================"
echo ""

# Colors for output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

echo -e "${BLUE}Step 1: Building web assets...${NC}"
npm run build

if [ $? -ne 0 ]; then
    echo -e "${YELLOW}❌ Build failed!${NC}"
    exit 1
fi

echo ""
echo -e "${BLUE}Step 2: Syncing to native platforms...${NC}"
npx cap sync

if [ $? -ne 0 ]; then
    echo -e "${YELLOW}❌ Sync failed!${NC}"
    exit 1
fi

echo ""
echo -e "${GREEN}✅ Build complete!${NC}"
echo ""
echo "Next steps:"
echo ""
echo -e "${BLUE}For Android:${NC}"
echo "  1. Open Android Studio: npx cap open android"
echo "  2. Connect device or start emulator"
echo "  3. Click Run (▶) button"
echo ""
echo -e "${BLUE}For iOS (Mac only):${NC}"
echo "  1. Open Xcode: npx cap open ios"
echo "  2. Connect iPhone or use Simulator"
echo "  3. Click Run (▶) button"
echo ""

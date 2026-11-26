#!/usr/bin/env bash
# Usage: bash scripts/render.sh
set -e
npm install
mkdir -p out
npx remotion render src/index.ts StickmanStory out/stickman-video.mp4
echo "Done: out/stickman-video.mp4"

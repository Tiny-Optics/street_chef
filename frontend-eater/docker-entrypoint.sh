#!/bin/sh
set -e

# Install dependencies if package.json has changed or node_modules is missing
# This handles cases where new dependencies are added to package.json
# Note: If you have node_modules locally, they will be used (via volume mount exclusion)
if [ ! -d "node_modules" ] || [ ! -f "node_modules/.package-lock.json" ] || [ "package.json" -nt "node_modules/.package-lock.json" ]; then
  echo "Installing/updating dependencies..."
  npm install
fi

# Start Expo with web support
echo "Starting Expo with web support..."
exec npx expo start --web


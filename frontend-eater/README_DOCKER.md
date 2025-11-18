# Docker Setup for Frontend-Eater

## Overview

This Docker setup includes an entrypoint script that automatically installs dependencies when `package.json` changes. This ensures that new dependencies are available in the container without manual intervention.

## How It Works

1. **Dockerfile**: Builds the base image with dependencies installed
2. **docker-entrypoint.sh**: Runs on container start and:
   - Checks if `node_modules` exists or if `package.json` has changed
   - Automatically runs `npm install` if needed
   - Starts Expo with web support

## For Collaborators

### Option 1: Let Docker Handle It (Recommended)
Just run:
```bash
docker-compose up -d --build frontend-eater
```

The entrypoint script will automatically install any new dependencies.

### Option 2: Install Locally First
If you prefer to install dependencies locally (faster rebuilds):
```bash
cd frontend-eater
npm install
cd ..
docker-compose up -d --build frontend-eater
```

## Troubleshooting

**If dependencies aren't installing:**
- Check logs: `docker-compose logs frontend-eater`
- Manually install: `docker-compose exec frontend-eater npm install`

**If you want to disable auto-install:**
- The entrypoint script checks if installation is needed, so it won't reinstall unnecessarily
- If you have `node_modules` locally, they'll be used (via volume mount exclusion)

## Files Changed

- `Dockerfile`: Added entrypoint script setup
- `docker-entrypoint.sh`: Auto-installs dependencies on startup
- `package.json`: Added new dependencies (`@react-native-async-storage/async-storage`, `expo-linear-gradient`)


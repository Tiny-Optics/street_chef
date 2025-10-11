# Docker Setup Guide for Street Chef

This guide explains how to run the Street Chef application using Docker for both **web** and **mobile** development.
test
## Overview

The application consists of three services:
- **MongoDB**: Database
- **Backend**: Go API server (port 8080)
- **Frontend**: React Native/Expo app (ports 8081, 19000-19002)

## Prerequisites

1. **Docker** and **Docker Compose** installed
2. **Expo Go app** installed on your mobile device (for mobile testing)
3. Your computer and mobile device on the same WiFi network (for mobile testing)

## Quick Start

### 1. Initial Setup

Copy the environment variables:
```bash
cp .env.example .env
```

Edit `.env` if needed (default values work for most cases).

### 2. Start All Services

From the project root:
```bash
docker-compose up --build
```

This will start:
- MongoDB on `localhost:27017`
- Backend API on `localhost:8080`
- Frontend dev server on `localhost:8081` (Metro bundler)

## Testing Scenarios

### Scenario 1: Web Testing (Browser)

1. **Start the services:**
   ```bash
   docker-compose up
   ```

2. **Access the web app:**
   - Open your browser and go to: `http://localhost:19002`
   - Or run the Expo web interface and click "Run in web browser"

3. **API calls:** The frontend will automatically use `http://localhost:8080` for API calls

### Scenario 2: Mobile Testing (Physical Device)

#### Step 1: Find Your Computer's IP Address

**On Windows:**
```bash
ipconfig
```
Look for "IPv4 Address" under your active network adapter (usually starts with 192.168.x.x or 10.0.x.x)

**On Mac/Linux:**
```bash
ifconfig | grep "inet " | grep -v 127.0.0.1
```

Example output: `192.168.1.100`

#### Step 2: Update Configuration

1. **Update docker-compose environment:**
   Edit `.env` and set your IP:
   ```
   HOST_IP=192.168.1.100
   ```

2. **Update frontend API config:**
   Edit `frontend/config/api.ts` and update:
   ```typescript
   const LOCAL_NETWORK_IP = '192.168.1.100'; // Your computer's IP
   ```

#### Step 3: Start Services

```bash
docker-compose down  # Stop if already running
docker-compose up --build
```

#### Step 4: Connect Your Mobile Device

1. **Install Expo Go** on your phone (iOS or Android)

2. **Scan the QR code** that appears in the terminal or at `http://localhost:19000`

3. **Testing the connection:**
   - Import and use the API client in your components:
   ```typescript
   import { apiClient, API_ENDPOINTS } from '@/config/api';
   
   // Test the connection
   const response = await apiClient.get(API_ENDPOINTS.health);
   ```

## Common Commands

```bash
# Start all services
docker-compose up

# Start in detached mode (background)
docker-compose up -d

# Rebuild and start (after code changes)
docker-compose up --build

# Stop all services
docker-compose down

# View logs
docker-compose logs -f

# View logs for specific service
docker-compose logs -f backend
docker-compose logs -f frontend

# Restart a specific service
docker-compose restart backend
```

## Troubleshooting

### Mobile Device Can't Connect to Backend

1. **Check firewall:** Ensure your firewall allows connections on port 8080
   - Windows: `netsh advfirewall firewall add rule name="Street Chef Backend" dir=in action=allow protocol=TCP localport=8080`
   - Mac: System Preferences → Security & Privacy → Firewall → Firewall Options → Allow port 8080

2. **Verify IP address:** Make sure your computer and phone are on the same WiFi network

3. **Test backend accessibility:**
   - From your phone's browser, try accessing: `http://YOUR_IP:8080/health`
   - You should see a JSON response

### Metro Bundler Connection Issues

If you see "Couldn't connect to Metro bundler":
1. Check that port 8081 is not blocked
2. Restart the frontend container: `docker-compose restart frontend`
3. Clear Expo cache: Delete `frontend/.expo` folder and rebuild

### Hot Reload Not Working

**Frontend**: Source code is mounted and Expo's Metro bundler should detect changes automatically.

**Backend**: Air is configured for hot reload. If changes aren't detected:
```bash
# Check Air is running in the backend container
docker-compose logs -f backend

# You should see Air watching for file changes
# If not, restart the backend
docker-compose restart backend
```

## Production Notes

**Important:** The current CORS configuration allows all origins for development. Before deploying to production:

1. Update `backend/internal/server/routes.go`:
   ```go
   AllowOriginFunc: func(origin string) bool {
       // Restrict to your production domains
       return origin == "https://your-production-domain.com"
   }
   ```

2. Update `frontend/config/api.ts` with your production API URL

3. Use proper environment variables for secrets (don't commit `.env`)

## Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    Docker Network                        │
│                                                          │
│  ┌──────────┐    ┌──────────┐    ┌──────────────────┐  │
│  │          │    │          │    │                  │  │
│  │ MongoDB  │◄───┤ Backend  │◄───┤ Frontend (Expo)  │  │
│  │  :27017  │    │  :8080   │    │  :8081, :19000+  │  │
│  │          │    │          │    │                  │  │
│  └──────────┘    └─────┬────┘    └────────┬─────────┘  │
│                        │                   │            │
└────────────────────────┼───────────────────┼────────────┘
                         │                   │
                         │                   │
              ┌──────────▼───────┐  ┌────────▼──────────┐
              │  Browser/Postman │  │  Mobile Device    │
              │  (Web Testing)   │  │  (Expo Go App)    │
              └──────────────────┘  └───────────────────┘
```

## Next Steps

1. Start building your API endpoints in `backend/internal/server/routes.go`
2. Create frontend screens in `frontend/app/`
3. Use the API client in `frontend/config/api.ts` to make requests
4. Test on both web and mobile as you develop

For questions or issues, check the logs:
```bash
docker-compose logs -f
```


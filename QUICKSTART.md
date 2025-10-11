# Quick Start Guide

## Get Running in 3 Steps

### Step 1: Start the Application
```bash
docker-compose up --build
```

This starts:
- ✅ MongoDB database
- ✅ Go backend API (port 8080)
- ✅ React Native frontend (Expo)

### Step 2: Test on Web
Open your browser and go to:
```
http://localhost:19002
```

Click "Run in web browser" or press `w` in the terminal.

### Step 3: Test on Mobile (Optional)

1. Find your computer's IP address:
   ```bash
   # Windows
   ipconfig
   
   # Mac/Linux
   ifconfig | grep "inet " | grep -v 127.0.0.1
   ```

2. Update two files with your IP (e.g., `192.168.1.100`):
   - `.env` → Set `HOST_IP=192.168.1.100`
   - `frontend/config/api.ts` → Set `LOCAL_NETWORK_IP = '192.168.1.100'`

3. Restart: `docker-compose down && docker-compose up`

4. Scan the QR code with Expo Go app on your phone

## Test API Connection

I've created a test screen for you. You can access it by importing and using the API client:

```typescript
import { apiClient, API_ENDPOINTS } from '@/config/api';

// Example: Test the health endpoint
const response = await apiClient.get(API_ENDPOINTS.health);
console.log(response);
```

Or check out the example at: `frontend/app/(tabs)/api-test.tsx`

## Common Issues

**Can't connect on mobile?**
- Ensure phone and computer are on the same WiFi
- Check firewall allows port 8080
- Verify IP address is correct

**Need more help?**
See the full guide: [DOCKER_SETUP.md](./DOCKER_SETUP.md)

## Hot Reload

Both frontend and backend support hot reload! 🔥

- **Frontend**: Just save your React/TypeScript files - Expo will refresh automatically
- **Backend**: Save your Go files - Air will rebuild and restart the server automatically

You'll see the reload messages in the terminal logs.

## Stopping the Application

```bash
docker-compose down
```

## Production Build

For production (without hot reload):
```bash
docker-compose -f docker-compose.prod.yml up --build
```

That's it! Happy coding! 🚀


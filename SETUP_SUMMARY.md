# Docker Setup Summary

## ✅ What Was Created

### 1. Docker Configuration Files

#### **Root Directory**
- `docker-compose.yml` - Orchestrates all services (MongoDB, Backend, Frontend)
- `.env` - Environment variables (not committed to git)
- `.env.example` - Template for environment variables

#### **Backend (`backend/`)**
- `Dockerfile` - Multi-stage build for Go application
- `.dockerignore` - Excludes unnecessary files from Docker build

#### **Frontend (`frontend/`)**
- `Dockerfile` - Node.js + Expo dev server
- `.dockerignore` - Excludes node_modules and build artifacts
- `config/api.ts` - API configuration with environment-aware URL handling
- `app/(tabs)/api-test.tsx` - Example screen showing how to use the API client

### 2. Documentation
- `QUICKSTART.md` - Get started in 3 steps
- `DOCKER_SETUP.md` - Comprehensive guide for web and mobile testing
- `README.md` - Updated with Docker setup instructions

---

## 🎯 Key Features

### Backend-Frontend Communication
- **Web Testing**: Frontend uses `http://localhost:8080`
- **Mobile Testing**: Frontend uses your computer's local IP (e.g., `http://192.168.1.100:8080`)
- **CORS**: Configured to accept requests from any origin (development only - restrict in production!)

### Hot Reload
Both backend and frontend support hot reload:
- **Frontend**: Expo's Metro bundler automatically detects changes
- **Backend**: Air watches Go files and rebuilds/restarts automatically
- Source code is mounted as Docker volumes for instant synchronization

### Port Mapping
| Service  | Container Port | Host Port | Purpose                    |
|----------|---------------|-----------|----------------------------|
| MongoDB  | 27017         | 27017     | Database                   |
| Backend  | 8080          | 8080      | API Server                 |
| Frontend | 8081          | 8081      | Metro bundler              |
| Frontend | 19000         | 19000     | Expo dev server            |
| Frontend | 19001         | 19001     | Expo dev tools             |
| Frontend | 19002         | 19002     | Expo web server            |

---

## 🚀 Usage

### Web Testing
```bash
docker-compose up
# Open browser → http://localhost:19002
```

### Mobile Testing
1. Update `.env` with your computer's IP
2. Update `frontend/config/api.ts` with the same IP
3. Restart: `docker-compose up --build`
4. Scan QR code with Expo Go app

---

## 📝 Important Notes

### For Mobile Testing
1. **Same WiFi Network**: Phone and computer must be on the same WiFi
2. **Firewall**: Port 8080 must be open on your computer
3. **IP Address**: Must update in TWO places:
   - `.env` → `HOST_IP`
   - `frontend/config/api.ts` → `LOCAL_NETWORK_IP`

### Security Considerations
- **CORS is currently wide open** for development (accepts all origins)
- Before production, update `backend/internal/server/routes.go`:
  ```go
  AllowOriginFunc: func(origin string) bool {
      return origin == "https://your-production-domain.com"
  }
  ```

### Environment Variables
- `.env` is already in `.gitignore` (don't commit secrets!)
- Use `.env.example` as a template for your team

---

## 🔧 Common Commands

```bash
# Start everything
docker-compose up

# Start in background
docker-compose up -d

# Rebuild and start (after Dockerfile changes)
docker-compose up --build

# Stop everything
docker-compose down

# View logs
docker-compose logs -f

# View logs for specific service
docker-compose logs -f backend

# Restart a service
docker-compose restart frontend

# Remove all containers and volumes
docker-compose down -v
```

---

## 🧪 Testing the Setup

### 1. Check Backend Health
```bash
curl http://localhost:8080/health
```

Should return database health information.

### 2. Test API from Frontend
Use the example screen at `frontend/app/(tabs)/api-test.tsx` or:

```typescript
import { apiClient, API_ENDPOINTS } from '@/config/api';

const testApi = async () => {
  try {
    const health = await apiClient.get(API_ENDPOINTS.health);
    console.log('Backend is healthy:', health);
  } catch (error) {
    console.error('Backend error:', error);
  }
};
```

### 3. Mobile Connection Test
From your phone's browser, navigate to:
```
http://YOUR_COMPUTER_IP:8080/health
```

Should see JSON response if connection is working.

---

## 🐛 Troubleshooting

### "Can't connect to backend on mobile"
- ✅ Check firewall allows port 8080
- ✅ Verify IP address is correct
- ✅ Confirm both devices on same WiFi
- ✅ Test backend from phone browser: `http://YOUR_IP:8080/health`

### "Metro bundler connection failed"
- ✅ Restart frontend: `docker-compose restart frontend`
- ✅ Clear Expo cache: Delete `frontend/.expo` and rebuild

### "Hot reload not working"
- ✅ Check Docker volume mounts in `docker-compose.yml`
- ✅ Restart the service: `docker-compose restart backend`

---

## 📚 Next Steps

1. **Start building API endpoints** in `backend/internal/server/routes.go`
2. **Create frontend screens** in `frontend/app/`
3. **Use the API client** from `frontend/config/api.ts` for all API calls
4. **Test on both platforms** regularly (web and mobile)

---

## 🤝 Team Notes

**For Lao (Frontend Dev)**:
- API client is in `frontend/config/api.ts`
- Example usage in `frontend/app/(tabs)/api-test.tsx`
- Platform detection is automatic (web vs mobile)

**For Ryan (Backend Dev)**:
- CORS is configured for wide access (development only)
- Remember to restrict origins before production
- Backend logs: `docker-compose logs -f backend`

**For Everyone**:
- Keep `.env` file updated (don't commit it!)
- Use `.env.example` to share required variables
- Document new environment variables as you add them

---

**Questions?** Check the detailed guides:
- [QUICKSTART.md](./QUICKSTART.md)
- [DOCKER_SETUP.md](./DOCKER_SETUP.md)


# Quick Start Guide

## Get Running in 3 Steps

### Step 1: Start the Application
```bash
docker-compose up --build
```

This starts:
- ✅ MongoDB database
- ✅ Go backend API (port 8080)
- ✅ Frontend Eater App (port 8081)
- ✅ Frontend Chef App (port 8082)
- ✅ Frontend Admin App (port 8083)

### Step 2: Test on Web

Open your browser to any of the frontends:

**Eater App (Customer):**
```
http://localhost:8081
```

**Chef App (Chef Dashboard):**
```
http://localhost:8082
```

**Admin App (Admin Panel):**
```
http://localhost:8083
```

### Step 3: Test on Mobile (Optional)

1. Find your computer's IP address:
   ```bash
   # Windows
   ipconfig
   
   # Mac/Linux
   ifconfig | grep "inet " | grep -v 127.0.0.1
   ```

2. Update API config in each frontend with your IP (e.g., `192.168.1.100`):
   - `frontend-eater/config/api.ts`
   - `frontend-chef/config/api.ts`
   - `frontend-admin/config/api.ts`
   
   Set: `LOCAL_NETWORK_IP = '192.168.1.100'`

3. Also update `.env`:
   ```
   HOST_IP=192.168.1.100
   ```

4. Restart: `docker-compose down && docker-compose up --build`

5. Scan the QR code with Expo Go app on your phone (each app has its own QR code)

---

## 🎯 Access Points

| Application | Port | URL |
|------------|------|-----|
| Backend API | 8080 | http://localhost:8080 |
| Eater App | 8081 | http://localhost:8081 |
| Chef App | 8082 | http://localhost:8082 |
| Admin App | 8083 | http://localhost:8083 |
| MongoDB | 27017 | mongodb://localhost:27017 |

---

## 🧪 Test API Connection

Test that the backend is working:
```bash
curl http://localhost:8080/health
```

---

## 📊 View Logs

```bash
# All logs
docker-compose logs -f

# Specific service
docker-compose logs -f backend
docker-compose logs -f frontend-eater
docker-compose logs -f frontend-chef
docker-compose logs -f frontend-admin
```

---

## Common Issues

**Can't connect on mobile?**
- Ensure phone and computer are on the same WiFi
- Check firewall allows port 8080
- Verify IP address is correct in all config files

**Port already in use?**
- Stop other services or change ports in `docker-compose.yml`

**Need more help?**
See the detailed guides:
- [Multi-Frontend Guide](./MULTI_FRONTEND_GUIDE.md) - Managing multiple frontends
- [Docker Setup Guide](./DOCKER_SETUP.md) - Comprehensive Docker setup
- [Hot Reload Guide](./HOT_RELOAD_GUIDE.md) - How hot reload works

---

## Hot Reload

All frontends and backend support hot reload! 🔥

- **Frontend**: Just save your React/TypeScript files - Expo will refresh automatically
- **Backend**: Save your Go files - Air will rebuild and restart the server automatically

You'll see the reload messages in the terminal logs.

---

## Stopping the Application

```bash
docker-compose down
```

---

## Production Build

For production (without hot reload):
```bash
docker-compose -f docker-compose.prod.yml up --build
```

---

That's it! Happy coding! 🚀

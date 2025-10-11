# Multi-Frontend Docker Setup Guide

StreetChef has **3 separate frontend applications** running simultaneously, each on different ports:

## 🎯 Frontend Applications & Ports

| Application | Metro Bundler | Expo Dev | Web Access |
|------------|---------------|----------|------------|
| **Eater App** | `localhost:8081` | `localhost:19000-19002` | http://localhost:8081 |
| **Chef App** | `localhost:8082` | `localhost:19010-19012` | http://localhost:8082 |
| **Admin App** | `localhost:8083` | `localhost:19020-19022` | http://localhost:8083 |

---

## 🚀 Quick Start

### Start All Applications

```bash
docker-compose up --build
```

This starts:
- ✅ MongoDB (port 27017)
- ✅ Backend API (port 8080)
- ✅ Frontend Eater App (ports 8081, 19000-19002)
- ✅ Frontend Chef App (ports 8082, 19010-19012)
- ✅ Frontend Admin App (ports 8083, 19020-19022)

### Start Individual Frontend

```bash
# Start only the Eater app
docker-compose up frontend-eater

# Start only the Chef app
docker-compose up frontend-chef

# Start only the Admin app
docker-compose up frontend-admin
```

---

## 🌐 Accessing the Applications

### Web Browser

Each frontend can be accessed via its Metro bundler port:

**Eater App:**
```
http://localhost:8081
```
Press `w` in terminal or navigate to the URL

**Chef App:**
```
http://localhost:8082
```
Press `w` in terminal or navigate to the URL

**Admin App:**
```
http://localhost:8083
```
Press `w` in terminal or navigate to the URL

### Mobile Device (Expo Go)

Each app generates its own QR code. In the Docker logs, you'll see:

```
frontend-eater  | › Scan the QR code with Expo Go
frontend-chef   | › Scan the QR code with Expo Go  
frontend-admin  | › Scan the QR code with Expo Go
```

Scan the appropriate QR code for the app you want to test.

---

## 📝 Configuration Files

Each frontend has its own API configuration file:

```
frontend-eater/config/api.ts
frontend-chef/config/api.ts
frontend-admin/config/api.ts
```

All are configured to connect to the same backend:
- **Web**: `http://localhost:8080`
- **Mobile**: `http://YOUR_LOCAL_IP:8080`

### Update for Mobile Testing

Edit each `config/api.ts` file and update:
```typescript
const LOCAL_NETWORK_IP = '192.168.1.100'; // Your computer's IP
```

---

## 🔥 Hot Reload

All frontends support hot reload:

**When you edit files in:**
- `frontend-eater/` → Eater app refreshes automatically
- `frontend-chef/` → Chef app refreshes automatically
- `frontend-admin/` → Admin app refreshes automatically

Changes are reflected in **< 1 second**!

---

## 📊 Viewing Logs

### All Frontends

```bash
docker-compose logs -f frontend-eater frontend-chef frontend-admin
```

### Individual Frontend

```bash
# Eater app logs
docker-compose logs -f frontend-eater

# Chef app logs
docker-compose logs -f frontend-chef

# Admin app logs
docker-compose logs -f frontend-admin
```

---

## 🔄 Restarting Applications

### Restart Individual Frontend

```bash
docker-compose restart frontend-eater
docker-compose restart frontend-chef
docker-compose restart frontend-admin
```

### Rebuild Individual Frontend

```bash
docker-compose up --build frontend-eater
```

---

## 🛑 Stopping Applications

### Stop All

```bash
docker-compose down
```

### Stop Individual Frontend

```bash
docker-compose stop frontend-eater
docker-compose stop frontend-chef
docker-compose stop frontend-admin
```

---

## 🧪 Testing Workflow

### Development Workflow

1. **Start all services once:**
   ```bash
   docker-compose up
   ```

2. **Open multiple browser tabs:**
   - Tab 1: `http://localhost:8081` (Eater App)
   - Tab 2: `http://localhost:8082` (Chef App)
   - Tab 3: `http://localhost:8083` (Admin App)

3. **Edit code in any frontend** → Changes auto-reload!

4. **View logs in terminal:**
   ```bash
   docker-compose logs -f
   ```

### Testing API Calls

Each frontend can independently call the backend:

```typescript
// In any frontend: frontend-eater, frontend-chef, or frontend-admin
import { apiClient, API_ENDPOINTS } from '@/config/api';

const testBackend = async () => {
  const response = await apiClient.get(API_ENDPOINTS.health);
  console.log(response);
};
```

---

## 🎯 Port Conflicts?

If you have port conflicts, update `docker-compose.yml`:

```yaml
frontend-eater:
  ports:
    - "8081:8081"  # Change left number if 8081 is taken

frontend-chef:
  ports:
    - "8082:8082"  # Change left number if 8082 is taken
    
frontend-admin:
  ports:
    - "8083:8083"  # Change left number if 8083 is taken
```

---

## 📱 Mobile Testing with Multiple Apps

### Testing All Apps on One Device

1. **Start all services:**
   ```bash
   docker-compose up
   ```

2. **Check logs for QR codes:**
   ```bash
   docker-compose logs | grep "exp://"
   ```

3. **Scan QR codes:**
   - Each app has its own QR code
   - Scan with Expo Go to load that specific app
   - Switch between apps in Expo Go

### Testing on Multiple Devices

Perfect for testing different user roles:
- **Phone 1**: Scan Eater app QR (test as customer)
- **Phone 2**: Scan Chef app QR (test as chef)
- **Tablet**: Scan Admin app QR (test as admin)

---

## 🐛 Troubleshooting

### "Can't connect to Metro bundler"

Check if the port is already in use:
```bash
# Check what's using the ports
lsof -i :8081
lsof -i :8082
lsof -i :8083
```

Restart the specific frontend:
```bash
docker-compose restart frontend-eater
```

### "Port already in use"

Stop other services using those ports, or change ports in `docker-compose.yml`.

### "QR code not showing"

View logs for the specific frontend:
```bash
docker-compose logs frontend-eater
```

The QR code is in the logs. You can also access the dev tools URL shown in the logs.

### Clear Cache

If a frontend is behaving strangely:

```bash
# Stop everything
docker-compose down

# Remove the .expo directory for that frontend
rm -rf frontend-eater/.expo
# or
rm -rf frontend-chef/.expo
# or
rm -rf frontend-admin/.expo

# Restart
docker-compose up --build
```

---

## 📦 Production Deployment

For production, build each frontend separately:

```bash
# Build Eater app for web
cd frontend-eater && npx expo export --platform web

# Build Chef app for web
cd frontend-chef && npx expo export --platform web

# Build Admin app for web
cd frontend-admin && npx expo export --platform web
```

For mobile, use EAS Build:
```bash
cd frontend-eater && eas build --platform android
cd frontend-chef && eas build --platform ios
# etc...
```

---

## 🎨 Customizing Each Frontend

Each frontend is completely independent:

### Different Themes
- `frontend-eater/` → Customer-facing, friendly UI
- `frontend-chef/` → Chef dashboard, business tools
- `frontend-admin/` → Admin panel, data management

### Different Features
Each can have unique screens, components, and navigation.

### Shared Components
You can create a shared component library if needed:
```
/shared-components/
  - Button.tsx
  - Input.tsx
  - etc.
```

Then import in each frontend as needed.

---

## 📚 Summary

**One command starts everything:**
```bash
docker-compose up
```

**Access on different ports:**
- Eater: `localhost:8081`
- Chef: `localhost:8082`
- Admin: `localhost:8083`

**All support hot reload!** 🔥

**All connect to same backend:** `localhost:8080`

---

**Questions?** Check the main documentation:
- [QUICKSTART.md](./QUICKSTART.md)
- [DOCKER_SETUP.md](./DOCKER_SETUP.md)
- [HOT_RELOAD_GUIDE.md](./HOT_RELOAD_GUIDE.md)


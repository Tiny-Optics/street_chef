# Hot Reload Guide

Both backend and frontend now support **automatic hot reload** in Docker! 🔥

## How It Works

### Frontend (React Native/Expo)
- **Technology**: Expo Metro Bundler
- **How**: Watches your TypeScript/JavaScript files for changes
- **Speed**: Nearly instant refresh (< 1 second)
- **What to do**: Just save your file - the app updates automatically

### Backend (Go)
- **Technology**: Air (Go hot reload tool)
- **How**: Watches `.go` files, rebuilds, and restarts the server
- **Speed**: 2-3 seconds for rebuild and restart
- **What to do**: Just save your Go file - Air handles the rest

## Watching Hot Reload in Action

### Terminal Output

When you run `docker-compose up`, you'll see:

```
backend_1   | watching .
backend_1   | building...
backend_1   | running...
frontend_1  | Starting Metro Bundler
frontend_1  | › Press w │ open in web browser
```

### When You Save a File

**Backend (Go file changed):**
```
backend_1   | main.go has changed
backend_1   | building...
backend_1   | running...
backend_1   | [GIN] Server started on :8080
```

**Frontend (React/TS file changed):**
```
frontend_1  | UPDATE    app/(tabs)/index.tsx
frontend_1  | Bundling complete
```

## Testing Hot Reload

### Test Backend Hot Reload

1. Start the services:
   ```bash
   docker-compose up
   ```

2. Edit `backend/internal/server/routes.go`:
   ```go
   func (s *Server) HelloWorldHandler(c *gin.Context) {
       resp := make(map[string]string)
       resp["message"] = "Hello from StreetChef!" // Changed this line
       c.JSON(http.StatusOK, resp)
   }
   ```

3. Save the file

4. Watch the terminal - you should see:
   ```
   backend_1   | routes.go has changed
   backend_1   | building...
   backend_1   | running...
   ```

5. Test it:
   ```bash
   curl http://localhost:8080/
   # Should show: {"message":"Hello from StreetChef!"}
   ```

### Test Frontend Hot Reload

1. With services running, edit `frontend/app/(tabs)/index.tsx`:
   ```tsx
   <ThemedText type="title">Welcome to StreetChef!</ThemedText>
   ```

2. Save the file

3. Watch your browser/app refresh automatically!

## What Files Are Watched?

### Backend (Air Configuration)
- **Watched**: All `.go` files
- **Excluded**: `*_test.go` files, `vendor/`, `tmp/`
- **Config**: `backend/.air.toml`

### Frontend (Expo/Metro)
- **Watched**: `.ts`, `.tsx`, `.js`, `.jsx` files
- **Excluded**: `node_modules/`, `.expo/`
- **Config**: Built into Expo

## Troubleshooting

### Backend Not Reloading

**Check Air is running:**
```bash
docker-compose logs backend | grep -i "watching"
```

You should see: `watching .`

**If not working:**
```bash
# Restart the backend container
docker-compose restart backend

# Or rebuild
docker-compose up --build backend
```

**Common issues:**
- ✅ Make sure you're editing files in `./backend/` on your host
- ✅ Check that Docker volumes are mounted correctly
- ✅ Verify `.air.toml` exists in backend directory

### Frontend Not Reloading

**Check Metro bundler:**
```bash
docker-compose logs frontend | grep -i "metro"
```

**If not working:**
```bash
# Restart frontend
docker-compose restart frontend

# Clear cache and restart
rm -rf frontend/.expo
docker-compose restart frontend
```

**Common issues:**
- ✅ Check browser console for errors
- ✅ Try hard refresh: Cmd+Shift+R (Mac) or Ctrl+Shift+R (Windows)
- ✅ For mobile: Shake device and click "Reload"

### Both Services Not Reloading

**Check volume mounts:**
```bash
docker-compose ps
docker inspect street_chef_backend | grep -A 10 Mounts
docker inspect street_chef_frontend | grep -A 10 Mounts
```

You should see your local directories mounted to `/app`

**Common issues:**
- ✅ On Windows: Make sure Docker Desktop has access to your drives
- ✅ On Mac: Check Docker Desktop → Settings → Resources → File Sharing
- ✅ Restart Docker Desktop entirely

## Performance Tips

### Speed Up Backend Rebuilds

Air is already optimized, but you can:
- Keep your Go packages modular
- Avoid large files (split into smaller packages)
- The Go module cache is preserved in a Docker volume for faster builds

### Speed Up Frontend Updates

- Use `console.log()` for debugging instead of rebuilding
- Keep component files focused and small
- Clear `.expo/` cache if things feel slow

## Disabling Hot Reload

### For Production

Use the production Docker Compose file:
```bash
docker-compose -f docker-compose.prod.yml up --build
```

This builds optimized binaries without hot reload.

### Temporarily Disable for Testing

**Backend:**
Edit `docker-compose.yml` and change:
```yaml
CMD ["./main"]  # Instead of Air
```

**Frontend:**
Hot reload is integral to Expo - not recommended to disable in development.

## Development Workflow

### Recommended Flow

1. **Start services once:**
   ```bash
   docker-compose up
   ```

2. **Code continuously:**
   - Edit backend: Save → Air rebuilds → Server restarts
   - Edit frontend: Save → Metro rebundles → App updates
   
3. **Watch logs in separate terminal:**
   ```bash
   # Terminal 1: All logs
   docker-compose logs -f
   
   # Terminal 2: Just backend
   docker-compose logs -f backend
   
   # Terminal 3: Just frontend
   docker-compose logs -f frontend
   ```

4. **Only restart if something breaks:**
   ```bash
   docker-compose restart backend   # or frontend
   ```

## Additional Resources

- **Air Documentation**: https://github.com/air-verse/air
- **Expo Metro Bundler**: https://docs.expo.dev/guides/customizing-metro/
- **Docker Volumes**: https://docs.docker.com/storage/volumes/

---

**Pro Tip**: Keep the logs visible while developing. You'll instantly see:
- Build errors
- Runtime errors
- API requests
- Reload confirmations

Happy hot reloading! 🚀


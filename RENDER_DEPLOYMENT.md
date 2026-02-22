# Render Deployment Guide

## Backend Deployment Fix

The error `Cannot find module '/opt/render/project/src/dist/index.js'` occurs because Render is looking in the wrong directory. Here's how to fix it:

### Option 1: Configure Root Directory in Render Dashboard (Recommended)

1. Go to your Render dashboard
2. Select your backend service
3. Go to **Settings**
4. Find **Root Directory** setting
5. Set it to: `backend`
6. Click **Save Changes**
7. Trigger a manual deploy

### Option 2: Use render.yaml (Automatic Configuration)

If you have `render.yaml` in your repository root, Render will automatically use it:

```yaml
services:
  - type: web
    name: marketplace-backend
    runtime: node
    region: oregon
    plan: free
    rootDir: backend  # This tells Render where the backend code is
    buildCommand: npm install && npm run build
    startCommand: npm start
    envVars:
      - key: NODE_ENV
        value: production
      - key: DATABASE_URL
        fromDatabase:
          name: marketplace-db
          property: connectionString
      - key: JWT_SECRET
        generateValue: true
```

### Option 3: Modify Start Command

If you can't set the root directory, modify the start command in Render:

**Build Command:**
```bash
cd backend && npm install && npm run build
```

**Start Command:**
```bash
cd backend && npm start
```

## Complete Deployment Steps

### 1. Create PostgreSQL Database

1. In Render dashboard, click **New +**
2. Select **PostgreSQL**
3. Name it: `marketplace-db`
4. Select **Free** plan
5. Click **Create Database**
6. Copy the **Internal Database URL** (starts with `postgresql://`)

### 2. Deploy Backend

1. Click **New +** → **Web Service**
2. Connect your GitHub repository
3. Configure:
   - **Name**: `marketplace-backend`
   - **Region**: Oregon (US West)
   - **Branch**: `main`
   - **Root Directory**: `backend` ⚠️ IMPORTANT
   - **Runtime**: Node
   - **Build Command**: `npm install && npm run build`
   - **Start Command**: `npm start`

4. Add Environment Variables:
   - `NODE_ENV` = `production`
   - `DATABASE_URL` = (paste the Internal Database URL from step 1)
   - `JWT_SECRET` = (generate a random string, e.g., `openssl rand -base64 32`)
   - `PORT` = `3000` (optional, Render sets this automatically)

5. Click **Create Web Service**

### 3. Run Database Migrations

After the first deployment:

1. Go to your backend service in Render
2. Click **Shell** tab
3. Run:
```bash
npx prisma migrate deploy
npx prisma db seed
```

Or use Render's one-time job feature to run migrations.

### 4. Verify Deployment

Visit your backend URL:
- `https://your-app.onrender.com/health` - Should return `{"status":"ok",...}`
- `https://your-app.onrender.com/api/health` - Should return `{"status":"ok",...}`

## Frontend Deployment (Vercel)

### 1. Deploy to Vercel

1. Go to [vercel.com](https://vercel.com)
2. Click **Add New** → **Project**
3. Import your repository
4. Configure:
   - **Framework Preset**: Vite
   - **Root Directory**: `frontend`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`

5. Add Environment Variable:
   - `VITE_API_URL` = `https://your-backend.onrender.com/api`

6. Click **Deploy**

### 2. Update Backend CORS

After deploying frontend, update backend CORS to allow your Vercel domain:

In `backend/src/app.ts`:
```typescript
app.use(cors({
  origin: [
    'http://localhost:5173',
    'https://your-frontend.vercel.app', // Add your Vercel URL
  ],
  credentials: true,
}));
```

Commit and push to trigger a new deployment.

## Troubleshooting

### Build Successful but Start Fails

**Problem**: `Cannot find module '/opt/render/project/src/dist/index.js'`

**Solution**: Set **Root Directory** to `backend` in Render settings.

### Database Connection Error

**Problem**: `Error: P1001: Can't reach database server`

**Solution**: 
- Use the **Internal Database URL** (not External)
- Ensure DATABASE_URL environment variable is set correctly
- Check if database is in the same region as your web service

### Prisma Client Not Generated

**Problem**: `Cannot find module '@prisma/client'`

**Solution**: The `postinstall` script in package.json should handle this:
```json
"scripts": {
  "postinstall": "prisma generate"
}
```

### Port Already in Use

**Problem**: `Error: listen EADDRINUSE: address already in use`

**Solution**: Remove `PORT` from environment variables. Render sets this automatically.

### Migration Errors

**Problem**: Tables don't exist

**Solution**: Run migrations manually:
```bash
# In Render Shell
npx prisma migrate deploy
```

## Environment Variables Reference

### Backend (Required)
```env
NODE_ENV=production
DATABASE_URL=postgresql://user:pass@host:5432/db
JWT_SECRET=your-super-secret-key-here
```

### Frontend (Required)
```env
VITE_API_URL=https://your-backend.onrender.com/api
```

## Post-Deployment Checklist

- [ ] Backend health check responds: `/health` and `/api/health`
- [ ] Database migrations completed
- [ ] Database seeded with test data
- [ ] Frontend can connect to backend API
- [ ] CORS configured for frontend domain
- [ ] Test user login works
- [ ] Products load correctly
- [ ] Favorites functionality works

## Useful Commands

### Check Logs
```bash
# In Render dashboard
Go to service → Logs tab
```

### Run Migrations
```bash
# In Render Shell
npx prisma migrate deploy
```

### Seed Database
```bash
# In Render Shell
npm run seed
```

### Check Prisma Client
```bash
# In Render Shell
npx prisma generate
```

## Free Tier Limitations

- Backend sleeps after 15 minutes of inactivity
- First request after sleep takes 30-60 seconds
- 750 hours/month free (enough for 1 service running 24/7)
- Database: 1GB storage, 97 hours/month

## Support

If you continue to have issues:
1. Check Render logs for detailed error messages
2. Verify all environment variables are set
3. Ensure Root Directory is set to `backend`
4. Try manual deployment after clearing build cache

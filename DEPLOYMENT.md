# Deployment Guide - Task Tracker

## Pre-Deployment Checklist

- [x] Backend security review
- [x] Frontend code review
- [x] API integration testing
- [x] Error handling verification
- [x] Environment variables configured
- [x] Build process verified
- [x] CORS configuration checked

## Backend Deployment (Render)

### Step 1: Prepare Repository
```bash
# Ensure .env is in .gitignore (already configured)
# Commit all changes
git add .
git commit -m "Deployment ready"
git push origin main
```

### Step 2: Create Render Service
1. Go to [render.com](https://render.com)
2. Create new Web Service
3. Connect GitHub repository
4. Configure:
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Runtime**: Node
   - **Node Version**: 18+

### Step 3: Set Environment Variables
In Render Dashboard, add:
```
MONGO_URI=your_mongodb_uri
PORT=5000
NODE_ENV=production
CLIENT_URL=https://your-frontend-url.vercel.app
```

### Step 4: Deploy
- Render will automatically deploy on git push
- Monitor deployment logs in Render dashboard
- Backend will be available at: `https://your-app.onrender.com`

## Frontend Deployment (Vercel)

### Step 1: Prepare Repository
```bash
# Ensure dist/ is in .gitignore (already configured)
git add .
git commit -m "Deployment ready"
git push origin main
```

### Step 2: Create Vercel Project
1. Go to [vercel.com](https://vercel.com)
2. Import GitHub repository
3. Framework: Vite
4. Build Command: `npm run build`
5. Output Directory: `dist`

### Step 3: Set Environment Variables
In Vercel Project Settings:
```
VITE_API_URL=https://your-backend-url.onrender.com/api
```

### Step 4: Deploy
- Vercel will automatically deploy on git push
- Frontend will be available at: `https://your-app.vercel.app`

## Post-Deployment Verification

### Backend Health Check
```bash
curl https://your-backend-url.onrender.com/health
# Response: {"status":"ok"}
```

### API Test
```bash
curl https://your-backend-url.onrender.com/api/tasks
# Response: {"success":true,"data":[...]}
```

### Frontend Access
Open `https://your-app.vercel.app` in browser

## Environment Variable Reference

### Backend (.env)
| Variable | Required | Example |
|----------|----------|---------|
| MONGO_URI | Yes | mongodb+srv://user:pass@cluster.mongodb.net/db |
| PORT | No | 5000 |
| NODE_ENV | No | production |
| CLIENT_URL | No | https://app.vercel.app |

### Frontend (.env)
| Variable | Required | Example |
|----------|----------|---------|
| VITE_API_URL | No | https://api.onrender.com/api |

## Troubleshooting

### Backend won't start
- Check MONGO_URI is correctly set
- Verify MongoDB cluster allows connections from Render IP
- Check logs in Render dashboard

### Frontend can't connect to API
- Verify VITE_API_URL is set in Vercel
- Check CORS configuration in backend
- Verify CLIENT_URL in backend matches frontend URL

### Database connection issues
- Ensure MongoDB Atlas IP whitelist includes Render IP
- Test connection string locally first
- Check database user credentials

## Performance Optimization

### Backend
- MongoDB connection pooling is configured
- Error handling prevents server crashes
- Request validation prevents malformed data

### Frontend
- Vite build optimizes bundle size (195KB)
- React StrictMode catches development issues
- CSS is minified and optimized

## Security Considerations

- [x] Environment variables kept secure
- [x] CORS configured for specific origins
- [x] MongoDB uses TLS encryption
- [x] Input validation on all endpoints
- [x] No sensitive data in frontend

## Monitoring

### Recommended Monitoring Tools
- **Backend**: Render logs and alerts
- **Frontend**: Vercel analytics and deployment logs
- **Database**: MongoDB Atlas monitoring
- **Performance**: Vercel Speed Insights

## Database Backup

MongoDB Atlas provides:
- Automated daily backups (free tier: 7 days)
- Manual backup capability
- Point-in-time restore option

## Next Steps

1. Set up monitoring and alerting
2. Configure custom domain names
3. Set up CI/CD pipeline
4. Regular security audits
5. Performance monitoring

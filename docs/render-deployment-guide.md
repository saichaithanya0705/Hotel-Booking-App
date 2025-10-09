# Render Deployment Guide

This guide will walk you through deploying your Hotel Booking Application on Render, a modern cloud platform that offers free hosting for web applications.

## Prerequisites

Before deploying, ensure you have:

1. ✅ A [GitHub](https://github.com) account with your code pushed to a repository
2. ✅ A [Render](https://render.com) account (sign up with GitHub)
3. ✅ A [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) account and connection string
4. ✅ A [Cloudinary](https://cloudinary.com) account for image hosting

## Part 1: Prepare Your Application

### 1. Update Environment Variables

Create a `.env.example` file in the `api` folder to document required environment variables (DO NOT include actual values):

```env
# Database
DB_URL=your_mongodb_atlas_connection_string_here

# Server
PORT=8000
NODE_ENV=production

# Client
CLIENT_URL=https://your-client-app.netlify.app

# Cloudinary
CLOUDINARY_NAME=your_cloudinary_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret

# Authentication
JWT_SECRET=your_jwt_secret_key
JWT_EXPIRY=7d
COOKIE_TIME=7
SESSION_SECRET=your_session_secret_key

# Google OAuth (if applicable)
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
```

### 2. Verify package.json Start Script

Ensure your `api/package.json` has the correct start script:

```json
{
  "scripts": {
    "start": "node index.js"
  }
}
```

### 3. Update CORS Configuration (if needed)

In `api/index.js`, ensure your CORS allows your frontend URL:

```javascript
app.use(
  cors({
    origin: process.env.CLIENT_URL,
    credentials: true,
  })
);
```

## Part 2: Deploy Backend API to Render

### Step 1: Create a New Web Service

1. Log in to [Render Dashboard](https://dashboard.render.com/)
2. Click **"New +"** button
3. Select **"Web Service"**

### Step 2: Connect Your Repository

1. Click **"Connect account"** to link your GitHub account
2. Find and select your hotel booking repository
3. Click **"Connect"**

### Step 3: Configure Your Service

Fill in the following settings:

**Basic Settings:**
- **Name**: `hotel-booking-api` (or your preferred name)
- **Region**: Choose closest to your users (e.g., Oregon - US West)
- **Branch**: `main` (or your default branch)
- **Root Directory**: `api` (important!)
- **Environment**: `Node`
- **Build Command**: `npm install`
- **Start Command**: `npm start`

**Instance Type:**
- Select **"Free"** ($0/month)
  - Note: Free tier spins down after 15 minutes of inactivity
  - First request after spin down takes ~30 seconds

### Step 4: Add Environment Variables

Click **"Advanced"** → **"Add Environment Variable"**

Add each of the following (click "+ Add Environment Variable" for each):

| Key | Value | Notes |
|-----|-------|-------|
| `DB_URL` | `mongodb+srv://user:pass@cluster.mongodb.net/dbname` | Your MongoDB Atlas connection string |
| `PORT` | `8000` | Leave as 8000 or change as needed |
| `NODE_ENV` | `production` | Important for production optimizations |
| `CLIENT_URL` | `https://your-frontend.netlify.app` | Your client URL (update after deploying frontend) |
| `CLOUDINARY_NAME` | `your_cloud_name` | From Cloudinary dashboard |
| `CLOUDINARY_API_KEY` | `123456789012345` | From Cloudinary dashboard |
| `CLOUDINARY_API_SECRET` | `your_api_secret` | From Cloudinary dashboard |
| `JWT_SECRET` | `your_random_secret_key_here` | Generate a strong random string |
| `JWT_EXPIRY` | `7d` | Token expiration time |
| `COOKIE_TIME` | `7` | Cookie expiration in days |
| `SESSION_SECRET` | `your_session_secret_here` | Generate another strong random string |

**Generate Strong Secrets:**
Use this command in terminal to generate random secrets:
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

### Step 5: Deploy

1. Click **"Create Web Service"**
2. Wait for the build and deployment (3-5 minutes)
3. Once deployed, you'll see: **"Your service is live 🎉"**
4. Copy your API URL: `https://hotel-booking-api.onrender.com`

### Step 6: Test Your API

Open your browser and test these endpoints:

1. Health check: `https://your-api.onrender.com/`
2. Test endpoint: `https://your-api.onrender.com/api/v1/test`

You should see responses confirming the API is running.

## Part 3: Deploy Frontend to Netlify

### Why Netlify for Frontend?

- Free hosting for static sites and React apps
- Automatic deployments from GitHub
- Custom domains and SSL
- Better for frontend than Render's free tier

### Step 1: Prepare Frontend for Deployment

1. Update `client/src/utils/axios.js` to use environment variable:

```javascript
import axios from 'axios';

const instance = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8000',
  withCredentials: true,
});

export default instance;
```

2. Create `client/.env.example`:

```env
VITE_API_URL=https://your-api.onrender.com
```

3. Create `client/.env.production`:

```env
VITE_API_URL=https://hotel-booking-api.onrender.com
```

### Step 2: Update netlify.toml

Ensure `client/netlify.toml` has:

```toml
[build]
  command = "npm run build"
  publish = "dist"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

### Step 3: Deploy to Netlify

1. Go to [Netlify](https://www.netlify.com/)
2. Click **"Add new site"** → **"Import an existing project"**
3. Connect to GitHub and select your repository
4. Configure build settings:
   - **Base directory**: `client`
   - **Build command**: `npm run build`
   - **Publish directory**: `client/dist`
5. Click **"Show advanced"** → **"New variable"**
   - Add: `VITE_API_URL` = `https://your-api.onrender.com`
6. Click **"Deploy site"**

### Step 4: Update API Environment Variable

1. Go back to Render dashboard
2. Open your API service
3. Go to **"Environment"** tab
4. Update `CLIENT_URL` to your Netlify URL: `https://your-app.netlify.app`
5. Save changes (this will trigger a redeploy)

## Part 4: Post-Deployment Configuration

### Update MongoDB Atlas Network Access

If you restricted IP addresses in MongoDB Atlas:

1. Go to MongoDB Atlas dashboard
2. **Network Access** → **Add IP Address**
3. Click **"Allow Access from Anywhere"** (`0.0.0.0/0`)
4. Add comment: "Render deployment"
5. Confirm

### Update Cloudinary Settings

1. Go to Cloudinary dashboard
2. **Settings** → **Security**
3. Ensure your Render URL is allowed in CORS settings

### Test Your Deployed Application

1. Visit your Netlify URL: `https://your-app.netlify.app`
2. Test user registration
3. Test login
4. Test creating a place listing
5. Test image uploads
6. Test booking functionality

## Part 5: Monitoring and Maintenance

### Monitor Your Render Service

1. **Logs**: View real-time logs in Render dashboard
2. **Metrics**: Check response times and error rates
3. **Events**: View deployment history

### Monitor Your Database

1. Go to MongoDB Atlas
2. Check **Metrics** tab for:
   - Connection count
   - Storage usage
   - Query performance

### Common Issues and Solutions

#### Issue: API Returns 503 or Slow First Load

**Cause**: Free tier spins down after 15 minutes of inactivity

**Solutions:**
1. Upgrade to paid tier ($7/month) for always-on service
2. Use a service like [UptimeRobot](https://uptimerobot.com/) to ping your API every 5-10 minutes
3. Implement a loading state in your frontend for the first request

#### Issue: CORS Errors

**Cause**: CLIENT_URL not properly configured

**Solution:**
1. Verify CLIENT_URL in Render environment variables matches your Netlify URL exactly
2. Ensure no trailing slash in CLIENT_URL
3. Redeploy after making changes

#### Issue: Database Connection Errors

**Cause**: MongoDB Atlas connection issues

**Solutions:**
1. Verify DB_URL is correct in Render environment variables
2. Check MongoDB Atlas Network Access allows `0.0.0.0/0`
3. Verify database user credentials are correct
4. Check database cluster is running (not paused)

#### Issue: Environment Variables Not Working

**Cause**: Variables not properly set or need redeploy

**Solution:**
1. Verify all required environment variables are set in Render
2. Click "Manual Deploy" → "Deploy latest commit" to force redeploy
3. Check logs for missing environment variable errors

#### Issue: Images Not Uploading

**Cause**: Cloudinary credentials incorrect

**Solutions:**
1. Verify all Cloudinary environment variables are correct
2. Check Cloudinary account is active and not over quota
3. Verify CORS settings in Cloudinary allow your domains

## Part 6: Free Tier Limitations

### Render Free Tier

- ✅ 750 hours/month free compute
- ⚠️ Spins down after 15 minutes of inactivity
- ⚠️ Cold start takes 30+ seconds
- ⚠️ Limited to 512 MB RAM
- ⚠️ Slower build times

**Best for:** Development, portfolios, low-traffic apps

**Upgrade to Starter ($7/month) for:**
- Always-on service (no spin down)
- Faster cold starts
- More resources

### Netlify Free Tier

- ✅ 100 GB bandwidth/month
- ✅ 300 build minutes/month
- ✅ Always fast (no spin down)
- ✅ Automatic SSL
- ✅ Custom domain support

**Perfect for:** Frontend hosting, no limitations for most projects

### MongoDB Atlas Free Tier

- ✅ 512 MB storage
- ✅ 100 max connections
- ⚠️ Shared cluster (slower than dedicated)

**Upgrade to M10 ($0.08/hour) for:**
- Better performance
- More storage
- Dedicated resources

## Part 7: Going to Production Checklist

Before launching to real users:

- [ ] Test all features on production URLs
- [ ] Set up custom domain (optional)
- [ ] Enable HTTPS (automatic on Render/Netlify)
- [ ] Set up error monitoring (e.g., Sentry)
- [ ] Set up uptime monitoring (e.g., UptimeRobot)
- [ ] Configure proper backup strategy
- [ ] Set up analytics (e.g., Google Analytics)
- [ ] Test on multiple devices and browsers
- [ ] Review and update security settings
- [ ] Document your deployment process
- [ ] Set up automated tests (optional)
- [ ] Consider upgrading to paid tiers for production

## Part 8: Useful Commands and Tips

### Update Your Deployment

**For Backend (Render):**
1. Push changes to GitHub
2. Render automatically detects and deploys
3. Or click "Manual Deploy" in Render dashboard

**For Frontend (Netlify):**
1. Push changes to GitHub
2. Netlify automatically builds and deploys
3. Or drag and drop `dist` folder for manual deploy

### View Logs

**Render:**
```
Dashboard → Your Service → Logs tab
```

**Netlify:**
```
Dashboard → Your Site → Deploys → Deploy log
```

### Rollback Deployment

**Render:**
```
Dashboard → Events → Click on previous successful deploy → Rollback
```

**Netlify:**
```
Dashboard → Deploys → Click on previous deploy → Publish deploy
```

## Part 9: Cost Optimization

### Free Forever Setup

- **Backend**: Render Free Tier
- **Frontend**: Netlify Free Tier
- **Database**: MongoDB Atlas Free Tier (M0)
- **Images**: Cloudinary Free Tier (25 GB storage, 25 GB bandwidth/month)

**Total Cost: $0/month**

**Limitations:**
- API cold starts (30s delay after inactivity)
- Limited storage and bandwidth
- Suitable for development, testing, and portfolios

### Recommended Production Setup

- **Backend**: Render Starter - $7/month
- **Frontend**: Netlify (Free is fine)
- **Database**: MongoDB Atlas M10 - $0.08/hour (~$57/month)
- **Images**: Cloudinary Pro - $99/month (or stay on free tier)

**Total Cost: ~$64-163/month**

**Benefits:**
- No cold starts
- Better performance
- More storage
- Production-ready

## Summary

🎉 **Congratulations!** Your Hotel Booking App is now deployed and accessible worldwide!

**Your Live URLs:**
- Frontend: `https://your-app.netlify.app`
- Backend API: `https://your-api.onrender.com`

**No Need to Keep Your Computer On!** Everything runs in the cloud 24/7 (with free tier cold starts for API).

## Additional Resources

- [Render Documentation](https://render.com/docs)
- [Netlify Documentation](https://docs.netlify.com/)
- [MongoDB Atlas Documentation](https://docs.atlas.mongodb.com/)
- [Cloudinary Documentation](https://cloudinary.com/documentation)

## Need Help?

Check the following resources:

1. **Render Community**: [community.render.com](https://community.render.com/)
2. **Stack Overflow**: Tag questions with `render` or `netlify`
3. **MongoDB Support**: [MongoDB Community Forums](https://www.mongodb.com/community/forums/)

Happy deploying! 🚀

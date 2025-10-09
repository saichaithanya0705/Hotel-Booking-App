# Quick Start Guide - Cloud Deployment

This is a condensed guide to get your Hotel Booking App running in the cloud as quickly as possible.

## ⏱️ Total Time: ~30-45 minutes

---

## Step 1: MongoDB Atlas Setup (10 minutes)

1. **Create Account**: Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas/register) and sign up
2. **Create Free Cluster**: Click "Build a Database" → Select **FREE** (M0) → Choose region → Create
3. **Create Database User**:
   - Security → Database Access → Add New Database User
   - Username: `hotelapp-admin`
   - Click "Autogenerate Secure Password" and **SAVE IT**
   - Grant: "Read and write to any database"
4. **Allow Network Access**:
   - Security → Network Access → Add IP Address
   - Click "Allow Access from Anywhere" (0.0.0.0/0)
5. **Get Connection String**:
   - Database → Connect → Connect your application
   - Copy the connection string
   - Replace `<username>`, `<password>`, and add database name:
   ```
   mongodb+srv://hotelapp-admin:YourPassword@cluster0.xxxxx.mongodb.net/hotel-booking-db?retryWrites=true&w=majority
   ```

📚 **Detailed Guide**: [`docs/mongodb-atlas-setup.md`](./mongodb-atlas-setup.md)

---

## Step 2: Update Local Development (2 minutes)

Update your `api/.env` file:

```env
# Replace this line:
DB_URL=mongodb://localhost:27017/hotel-booking-db

# With your MongoDB Atlas connection string:
DB_URL=mongodb+srv://hotelapp-admin:YourPassword@cluster0.xxxxx.mongodb.net/hotel-booking-db?retryWrites=true&w=majority
```

Test locally:
```bash
cd api
npm start
```

You should see: `✅ DB connected successfully`

---

## Step 3: Deploy Backend to Render (15 minutes)

1. **Create Account**: Sign up at [Render](https://render.com) with GitHub
2. **Create Web Service**:
   - Click "New +" → "Web Service"
   - Connect your GitHub repository
   - Configure:
     - **Name**: `hotel-booking-api`
     - **Root Directory**: `api`
     - **Build Command**: `npm install`
     - **Start Command**: `npm start`
     - **Instance Type**: Free
3. **Add Environment Variables**:
   
   Click "Advanced" → Add these variables:

   | Key | Value |
   |-----|-------|
   | `DB_URL` | Your MongoDB Atlas connection string |
   | `PORT` | `8000` |
   | `NODE_ENV` | `production` |
   | `CLIENT_URL` | `http://localhost:5173` (update later) |
   | `CLOUDINARY_NAME` | Your Cloudinary name |
   | `CLOUDINARY_API_KEY` | Your Cloudinary key |
   | `CLOUDINARY_API_SECRET` | Your Cloudinary secret |
   | `JWT_SECRET` | Run: `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"` |
   | `JWT_EXPIRY` | `7d` |
   | `COOKIE_TIME` | `7` |
   | `SESSION_SECRET` | Generate another secret (same command) |

4. **Deploy**: Click "Create Web Service"
5. **Copy URL**: Once deployed, copy your URL: `https://your-api.onrender.com`

📚 **Detailed Guide**: [`docs/render-deployment-guide.md`](./render-deployment-guide.md)

---

## Step 4: Deploy Frontend to Netlify (10 minutes)

1. **Update Frontend Configuration**:

   Create `client/.env.production`:
   ```env
   VITE_API_URL=https://your-api.onrender.com
   ```

   Verify `client/netlify.toml` exists:
   ```toml
   [build]
     command = "npm run build"
     publish = "dist"

   [[redirects]]
     from = "/*"
     to = "/index.html"
     status = 200
   ```

2. **Deploy to Netlify**:
   - Go to [Netlify](https://www.netlify.com/)
   - Click "Add new site" → "Import an existing project"
   - Connect GitHub → Select your repository
   - Configure:
     - **Base directory**: `client`
     - **Build command**: `npm run build`
     - **Publish directory**: `client/dist`
   - Add environment variable:
     - `VITE_API_URL` = `https://your-api.onrender.com`
   - Click "Deploy site"

3. **Copy URL**: Once deployed, copy: `https://your-app.netlify.app`

---

## Step 5: Connect Frontend and Backend (5 minutes)

1. **Update Backend Environment**:
   - Go to Render dashboard → Your service
   - Environment tab → Edit `CLIENT_URL`
   - Change to: `https://your-app.netlify.app`
   - Save (triggers redeploy)

2. **Test Your App**:
   - Visit: `https://your-app.netlify.app`
   - Try registering a user
   - Try logging in
   - Try creating a listing
   - Try uploading images
   - Try making a booking

---

## ✅ Done! Your App is Live!

**Your URLs:**
- 🌐 **Frontend**: `https://your-app.netlify.app`
- 🔧 **Backend**: `https://your-api.onrender.com`
- 💾 **Database**: MongoDB Atlas (cloud)
- 📸 **Images**: Cloudinary (cloud)

**No computer needed!** Everything runs in the cloud 24/7! 🎉

---

## ⚠️ Important Notes

### Free Tier Limitations

**Render Free Tier:**
- ⏰ API spins down after 15 minutes of inactivity
- 🐌 First request after spin down takes ~30 seconds
- 💡 **Solution**: Keep warm with [UptimeRobot](https://uptimerobot.com/) or upgrade to Starter ($7/month)

**MongoDB Atlas Free Tier:**
- 💾 512 MB storage limit
- 🔌 100 concurrent connections
- ✅ Perfect for development and small apps

**Netlify Free Tier:**
- 🚀 100 GB bandwidth/month
- ⚡ Always fast (no spin down)
- ✅ Perfect for frontend hosting

### Monitoring

**Keep your API warm (Optional):**

1. Go to [UptimeRobot](https://uptimerobot.com/)
2. Create free account
3. Add new monitor:
   - Type: HTTP(s)
   - URL: `https://your-api.onrender.com/`
   - Interval: 5 minutes
4. This pings your API every 5 minutes to keep it awake

---

## 🆘 Troubleshooting

### API returns 503 or very slow

**Issue**: Free tier spins down after inactivity

**Solution**: Wait 30 seconds for first request, or set up UptimeRobot to keep it warm

### CORS errors in browser console

**Issue**: CLIENT_URL mismatch

**Solution**: 
1. Verify `CLIENT_URL` in Render matches your Netlify URL exactly
2. No trailing slashes!
3. Redeploy after changing

### Database connection errors

**Issue**: MongoDB Atlas connection failed

**Solution**:
1. Check `DB_URL` in Render environment variables
2. Verify MongoDB Atlas Network Access allows `0.0.0.0/0`
3. Verify database username and password are correct
4. Check for special characters in password (URL-encode them)

### Images not uploading

**Issue**: Cloudinary credentials wrong

**Solution**:
1. Verify all three Cloudinary variables in Render
2. Check Cloudinary dashboard for correct values
3. API secret is hidden by default - click "reveal"

---

## 📚 Additional Resources

- **MongoDB Atlas Setup**: [`docs/mongodb-atlas-setup.md`](./mongodb-atlas-setup.md)
- **Full Deployment Guide**: [`docs/render-deployment-guide.md`](./render-deployment-guide.md)
- **Environment Variables**: [`docs/environment-variables-reference.md`](./environment-variables-reference.md)

---

## 🚀 Next Steps

### Optional Improvements

1. **Custom Domain**: Add your own domain in Netlify settings
2. **Monitoring**: Set up error tracking with [Sentry](https://sentry.io/)
3. **Analytics**: Add [Google Analytics](https://analytics.google.com/)
4. **Upgrade**: Consider Render Starter ($7/month) for always-on API
5. **SEO**: Add meta tags and sitemap
6. **PWA**: Make it installable as a mobile app

### Production Checklist

Before launching to real users:

- [ ] Test all features on production URLs
- [ ] Test on mobile devices
- [ ] Test image uploads
- [ ] Test booking flow end-to-end
- [ ] Set up UptimeRobot to keep API warm
- [ ] Add error monitoring
- [ ] Set up automated backups
- [ ] Review MongoDB Atlas security settings
- [ ] Update README with live demo link
- [ ] Add terms of service and privacy policy

---

## 💡 Pro Tips

1. **Use Strong Secrets**: Generate with `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`
2. **Never Commit .env**: Always in `.gitignore`
3. **Monitor Your Database**: Check MongoDB Atlas metrics regularly
4. **Test First Request**: After deployment, test that first cold-start request
5. **Keep Dependencies Updated**: Run `npm update` regularly
6. **Backup Important Data**: Export collections from MongoDB Atlas periodically

---

## 🎉 Congratulations!

Your Hotel Booking App is now live and accessible from anywhere in the world!

No need to keep your computer on - everything runs in the cloud! ☁️

**Questions?** Check the detailed guides in the `docs` folder.

Happy hosting! 🏨✨

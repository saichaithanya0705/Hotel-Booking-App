# Environment Variables Reference

Complete list of environment variables required for the Hotel Booking Application.

## API Environment Variables (Backend)

These should be set in your `.env` file (local) or in Render's Environment tab (production).

### Database Configuration

```env
# MongoDB Connection String
# Local: mongodb://localhost:27017/hotel-booking-db
# Production: mongodb+srv://username:password@cluster.mongodb.net/hotel-booking-db
DB_URL=mongodb+srv://username:password@cluster.mongodb.net/hotel-booking-db?retryWrites=true&w=majority
```

### Server Configuration

```env
# Port number for the API server (default: 8000)
PORT=8000

# Node environment (development, production, test)
NODE_ENV=production
```

### Client Configuration

```env
# URL of your frontend application
# Local: http://localhost:5173
# Production: https://your-app.netlify.app (no trailing slash!)
CLIENT_URL=https://your-app.netlify.app
```

### Cloudinary Configuration

Get these from [Cloudinary Dashboard](https://cloudinary.com/console):

```env
# Your Cloudinary cloud name (found in dashboard)
CLOUDINARY_NAME=your_cloud_name

# Your Cloudinary API key (found in dashboard)
CLOUDINARY_API_KEY=123456789012345

# Your Cloudinary API secret (found in dashboard, click "reveal")
CLOUDINARY_API_SECRET=your_api_secret_here
```

### Authentication & Security

```env
# JWT Secret - Generate using: node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
JWT_SECRET=your_very_long_random_secret_key_here_at_least_32_characters

# JWT Token Expiry (e.g., 1d, 7d, 30d, 1h)
JWT_EXPIRY=7d

# Cookie expiration time in days
COOKIE_TIME=7

# Session secret for cookie-session - Generate using same command as JWT_SECRET
SESSION_SECRET=another_very_long_random_secret_key_here
```

### Google OAuth (Optional)

If using Google OAuth, get these from [Google Cloud Console](https://console.cloud.google.com/):

```env
# Google OAuth Client ID
GOOGLE_CLIENT_ID=your_google_client_id.apps.googleusercontent.com

# Google OAuth Client Secret
GOOGLE_CLIENT_SECRET=your_google_client_secret
```

---

## Client Environment Variables (Frontend)

These should be set in your `.env` file (local) or in Netlify's Environment Variables (production).

**Important:** Vite uses `VITE_` prefix for environment variables!

### API Configuration

```env
# Backend API URL
# Local: http://localhost:8000
# Production: https://your-api.onrender.com (no trailing slash!)
VITE_API_URL=https://your-api.onrender.com
```

### Google OAuth (Optional)

```env
# Google OAuth Client ID (same as backend)
VITE_GOOGLE_CLIENT_ID=your_google_client_id.apps.googleusercontent.com
```

---

## Example .env Files

### api/.env (Local Development)

```env
# Database (Local MongoDB)
DB_URL=mongodb://localhost:27017/hotel-booking-db

# Server
PORT=8000
NODE_ENV=development

# Client
CLIENT_URL=http://localhost:5173

# Cloudinary
CLOUDINARY_NAME=your_cloud_name
CLOUDINARY_API_KEY=123456789012345
CLOUDINARY_API_SECRET=your_api_secret

# Authentication
JWT_SECRET=local_development_secret_key_change_in_production
JWT_EXPIRY=7d
COOKIE_TIME=7
SESSION_SECRET=local_session_secret_change_in_production

# Google OAuth (Optional)
GOOGLE_CLIENT_ID=your_google_client_id.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=your_google_client_secret
```

### api/.env (Production - for reference only, set in Render)

```env
# Database (MongoDB Atlas)
DB_URL=mongodb+srv://hotelapp-admin:SecurePassword123@cluster0.abc12.mongodb.net/hotel-booking-db?retryWrites=true&w=majority

# Server
PORT=8000
NODE_ENV=production

# Client
CLIENT_URL=https://hotel-booking-app.netlify.app

# Cloudinary
CLOUDINARY_NAME=mycloud
CLOUDINARY_API_KEY=123456789012345
CLOUDINARY_API_SECRET=abcdefghijklmnopqrstuvwxyz

# Authentication (Generate with: node -e "console.log(require('crypto').randomBytes(32).toString('hex'))")
JWT_SECRET=9a3f8c2b7e1d6a4f8c2b7e1d6a4f8c2b7e1d6a4f8c2b7e1d6a4f8c2b7e1d6a4f
JWT_EXPIRY=7d
COOKIE_TIME=7
SESSION_SECRET=1b4e7f2c9d6a3b8e5f2c9d6a3b8e5f2c9d6a3b8e5f2c9d6a3b8e5f2c9d6a3b8e

# Google OAuth (Optional)
GOOGLE_CLIENT_ID=123456789-abcdefghijklmnop.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=GOCSPX-abcdefghijklmnopqrstuvwxyz
```

### client/.env (Local Development)

```env
# API URL (Local)
VITE_API_URL=http://localhost:8000

# Google OAuth (Optional)
VITE_GOOGLE_CLIENT_ID=your_google_client_id.apps.googleusercontent.com
```

### client/.env.production (Production - for reference only, set in Netlify)

```env
# API URL (Production)
VITE_API_URL=https://hotel-booking-api.onrender.com

# Google OAuth (Optional)
VITE_GOOGLE_CLIENT_ID=123456789-abcdefghijklmnop.apps.googleusercontent.com
```

---

## How to Generate Secure Secrets

### Method 1: Using Node.js

Open terminal and run:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

This generates a 64-character hexadecimal string like:
```
9a3f8c2b7e1d6a4f8c2b7e1d6a4f8c2b7e1d6a4f8c2b7e1d6a4f8c2b7e1d6a4f
```

### Method 2: Using OpenSSL

```bash
openssl rand -hex 32
```

### Method 3: Using PowerShell (Windows)

```powershell
-join ((48..57) + (97..102) | Get-Random -Count 64 | ForEach-Object {[char]$_})
```

### Method 4: Online Generator

Visit: [Random.org](https://www.random.org/strings/) or [RandomKeygen](https://randomkeygen.com/)

**Note:** Generate different secrets for JWT_SECRET and SESSION_SECRET!

---

## Security Best Practices

### ⚠️ NEVER Commit .env Files

Add to `.gitignore`:

```
# Environment variables
.env
.env.local
.env.production
.env.development
```

### ✅ Use .env.example

Create `.env.example` files (without actual values) to document required variables:

```env
# Database
DB_URL=your_mongodb_connection_string

# Server
PORT=8000
NODE_ENV=production

# ... etc (no actual values)
```

### ✅ Use Strong Secrets

- Minimum 32 characters
- Mix of letters, numbers, and symbols
- Different secrets for different purposes
- Never reuse passwords

### ✅ Rotate Secrets Regularly

Change your secrets periodically, especially:
- JWT_SECRET (invalidates all existing tokens)
- SESSION_SECRET (logs out all users)
- API keys after suspected breach

### ✅ Limit Access

- Don't share .env files via email, chat, or cloud storage
- Use secure methods like password managers for team sharing
- Revoke access immediately when team members leave

---

## Troubleshooting

### Issue: Environment variables not loading

**Local Development:**
```bash
# Verify .env file exists in the correct location
# api/.env for backend
# client/.env for frontend

# Restart your server after changing .env
npm start
```

**Production (Render):**
```
1. Check Environment tab in Render dashboard
2. Ensure no typos in variable names
3. Click "Manual Deploy" after adding/changing variables
```

**Production (Netlify):**
```
1. Go to Site settings → Environment variables
2. Add VITE_ prefix for client variables
3. Trigger new deploy after changes
```

### Issue: MongoDB connection fails

Check these in order:

1. ✅ DB_URL is set correctly
2. ✅ Username and password are correct (no typos)
3. ✅ Special characters in password are URL-encoded
4. ✅ Database name is included in connection string
5. ✅ IP address `0.0.0.0/0` is whitelisted in MongoDB Atlas
6. ✅ Database user has proper permissions

### Issue: CORS errors

Check these:

1. ✅ CLIENT_URL matches your frontend URL exactly
2. ✅ No trailing slash in CLIENT_URL
3. ✅ VITE_API_URL in frontend matches your backend URL
4. ✅ No trailing slash in VITE_API_URL
5. ✅ Redeploy after changing CORS settings

### Issue: Images not uploading

Check Cloudinary credentials:

1. ✅ CLOUDINARY_NAME is correct
2. ✅ CLOUDINARY_API_KEY is correct
3. ✅ CLOUDINARY_API_SECRET is correct (not visible in dashboard by default - click "reveal")
4. ✅ Cloudinary account is active and not over quota

---

## Environment-Specific Configurations

### Development

- Use local MongoDB: `mongodb://localhost:27017/`
- Use localhost URLs
- Shorter token expiry for testing
- Detailed error messages

### Staging (Optional)

- Use separate MongoDB Atlas cluster
- Use staging domain URLs
- Same security as production
- Enable additional logging

### Production

- Use MongoDB Atlas (cloud)
- Use production domain URLs
- Long token expiry (7-30 days)
- Minimal error messages to users
- Enable monitoring and logging

---

## Quick Reference Commands

### Check if environment variables are loaded (Node.js)

Add temporarily to your code:

```javascript
console.log('DB_URL:', process.env.DB_URL ? '✅ Loaded' : '❌ Missing');
console.log('JWT_SECRET:', process.env.JWT_SECRET ? '✅ Loaded' : '❌ Missing');
// etc.
```

### List all environment variables (Terminal)

**Windows PowerShell:**
```powershell
Get-ChildItem Env:
```

**Linux/Mac:**
```bash
printenv
```

### Test MongoDB connection

```bash
# Replace with your connection string
mongosh "mongodb+srv://username:password@cluster.mongodb.net/dbname"
```

---

## Checklist: Before Deploying

- [ ] All required environment variables are documented
- [ ] Secrets are generated securely (not hardcoded or weak)
- [ ] .env files are in .gitignore
- [ ] .env.example files are created and committed
- [ ] MongoDB Atlas is set up with correct permissions
- [ ] Cloudinary account is set up
- [ ] Environment variables are set in Render (backend)
- [ ] Environment variables are set in Netlify (frontend)
- [ ] CLIENT_URL and VITE_API_URL match production URLs
- [ ] Test deployment with all features

---

## Summary

**Total Environment Variables:**

- **Backend (API)**: 11 required, 2 optional (Google OAuth)
- **Frontend (Client)**: 1 required, 1 optional (Google OAuth)

**Most Important:**
1. `DB_URL` - Must be MongoDB Atlas for production
2. `CLIENT_URL` - Must match your frontend URL exactly
3. `VITE_API_URL` - Must match your backend URL exactly
4. `JWT_SECRET` - Must be strong and secure
5. Cloudinary credentials - Must be correct for image uploads

Keep this reference handy during deployment! 📋

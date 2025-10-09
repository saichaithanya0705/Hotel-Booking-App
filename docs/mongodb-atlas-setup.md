# MongoDB Atlas Setup Guide

This guide will help you migrate from a local MongoDB instance to MongoDB Atlas (cloud-hosted MongoDB), which is essential for deploying your application on platforms like Render.

## Why MongoDB Atlas?

- **Free Tier Available**: 512 MB storage free forever
- **Always Online**: No need to keep your computer running
- **Secure**: Built-in security features and encryption
- **Fast**: Global deployment options
- **Easy Integration**: Works seamlessly with your existing code

## Step-by-Step Setup

### 1. Create a MongoDB Atlas Account

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas/register)
2. Sign up with your email or Google/GitHub account
3. Complete the registration process

### 2. Create a New Cluster

1. After logging in, click **"Build a Database"** or **"Create"**
2. Choose the **FREE** tier (M0 Sandbox)
   - Shared RAM: 512 MB
   - Storage: 512 MB to 5 GB
   - No credit card required
3. Select your preferred **Cloud Provider** (AWS, Google Cloud, or Azure)
4. Choose a **Region** closest to your users or Render deployment location
   - For Render (US), consider: `us-east-1` or `us-west-2`
5. Name your cluster (default name is fine: `Cluster0`)
6. Click **"Create Cluster"** (takes 3-5 minutes to deploy)

### 3. Create a Database User

1. In the **Security** section, click **"Database Access"** (left sidebar)
2. Click **"Add New Database User"**
3. Select **"Password"** authentication method
4. Enter a **username** (e.g., `hotelapp-admin`)
5. Click **"Autogenerate Secure Password"** and **COPY IT** (save it somewhere safe!)
   - Or create your own strong password
6. Under **Database User Privileges**, select **"Read and write to any database"**
7. Click **"Add User"**

### 4. Configure Network Access

1. In the **Security** section, click **"Network Access"** (left sidebar)
2. Click **"Add IP Address"**
3. For development/deployment on Render:
   - Click **"Allow Access from Anywhere"** (IP: `0.0.0.0/0`)
   - This is necessary for Render to connect
   - **Note**: This is safe because your database still requires username/password
4. Add a description: `Render deployment access`
5. Click **"Confirm"**

### 5. Get Your Connection String

1. Go back to **"Database"** (left sidebar)
2. Click **"Connect"** button on your cluster
3. Select **"Connect your application"**
4. Choose **Driver**: Node.js
5. Choose **Version**: 5.5 or later (or latest)
6. Copy the **connection string** - it looks like:
   ```
   mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```

### 6. Format Your Connection String

Replace placeholders in the connection string:

**Original:**
```
mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
```

**Updated (example):**
```
mongodb+srv://hotelapp-admin:YourPassword123@cluster0.abc12.mongodb.net/hotel-booking-db?retryWrites=true&w=majority
```

**Important Replacements:**
- `<username>`: Your database username (e.g., `hotelapp-admin`)
- `<password>`: Your database password (URL-encode special characters!)
- Add your database name after `.net/`: `/hotel-booking-db`

**Password Special Characters:**
If your password contains special characters, URL-encode them:
- `@` → `%40`
- `:` → `%3A`
- `/` → `%2F`
- `#` → `%23`
- `?` → `%3F`
- `&` → `%26`

Example: Password `P@ss:word#123` becomes `P%40ss%3Aword%23123`

### 7. Update Your .env File

Update your local `.env` file in the `api` folder:

```env
# OLD (Local MongoDB)
# DB_URL=mongodb://localhost:27017/hotel-booking-db

# NEW (MongoDB Atlas)
DB_URL=mongodb+srv://hotelapp-admin:YourPassword123@cluster0.abc12.mongodb.net/hotel-booking-db?retryWrites=true&w=majority
```

### 8. Test Locally

1. Save your `.env` file
2. Restart your API server:
   ```bash
   cd api
   npm start
   ```
3. You should see: `DB connected successfully`
4. Your app should now work with the cloud database!

### 9. Configure for Render Deployment

When deploying to Render:

1. In your Render dashboard, go to your **Web Service**
2. Go to **"Environment"** tab
3. Add environment variable:
   - **Key**: `DB_URL`
   - **Value**: Your MongoDB Atlas connection string
4. Save changes and redeploy

## Database Management

### View Your Data

1. In MongoDB Atlas, go to **"Database"** → **"Browse Collections"**
2. You can view, edit, and delete documents
3. Create indexes for better performance

### Create Indexes (Recommended)

For better performance, create indexes on frequently queried fields:

1. In Atlas, go to **Collections** → Select your database
2. Click on a collection (e.g., `users`)
3. Go to **"Indexes"** tab
4. Click **"Create Index"**
5. Recommended indexes:
   - `users`: `{ email: 1 }` (unique)
   - `places`: `{ owner: 1 }`, `{ createdAt: -1 }`
   - `bookings`: `{ user: 1 }`, `{ place: 1 }`

### Monitor Your Database

1. **Metrics**: View database performance in the Atlas dashboard
2. **Alerts**: Set up alerts for storage, connections, etc.
3. **Backup**: Free tier includes daily snapshots

## Troubleshooting

### Connection Timeout
**Error**: `MongooseServerSelectionError: Could not connect to any servers`

**Solutions:**
1. Check your IP address is whitelisted (use `0.0.0.0/0` for Render)
2. Verify your username and password are correct
3. Ensure password special characters are URL-encoded
4. Check your cluster is running (green indicator in Atlas)

### Authentication Failed
**Error**: `MongoServerError: Authentication failed`

**Solutions:**
1. Verify the username and password in your connection string
2. Ensure the user has proper permissions (read/write access)
3. Check for typos in the connection string

### Wrong Database
**Issue**: App connects but no data appears

**Solution:**
- Ensure you specified the database name in the connection string: `/your-database-name?`

### Network Error
**Error**: `ENOTFOUND` or network errors

**Solutions:**
1. Check your internet connection
2. Verify the cluster hostname is correct in the connection string
3. Try using a different network (sometimes corporate networks block MongoDB Atlas)

## Migration from Local to Atlas

If you have existing data in your local MongoDB:

### Option 1: Manual Export/Import

**Export from Local:**
```bash
mongodump --db=hotel-booking-db --out=./backup
```

**Import to Atlas:**
1. Install MongoDB Database Tools
2. Use your Atlas connection string:
```bash
mongorestore --uri="mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/hotel-booking-db" --dir=./backup/hotel-booking-db
```

### Option 2: Use MongoDB Compass

1. Download [MongoDB Compass](https://www.mongodb.com/products/compass)
2. Connect to your local database
3. Export collections as JSON
4. Connect to Atlas
5. Import the JSON files

### Option 3: Fresh Start (Recommended for Development)

Simply use the new Atlas database and create fresh data. This is often easier during development.

## Best Practices

1. **Environment Variables**: Never commit your connection string to GitHub
2. **Strong Passwords**: Use complex passwords for database users
3. **Separate Databases**: Use different databases/clusters for development, staging, and production
4. **Regular Backups**: Set up automated backups (available in paid tiers)
5. **Monitor Usage**: Keep an eye on storage and connection limits
6. **Connection Pooling**: Already handled by Mongoose, but be aware of connection limits (100 for free tier)

## Free Tier Limits

- **Storage**: 512 MB (shared)
- **Connections**: 100 simultaneous connections
- **RAM**: 512 MB (shared)
- **Backup**: Limited snapshots

These limits are more than sufficient for development and small to medium applications!

## Additional Resources

- [MongoDB Atlas Documentation](https://docs.atlas.mongodb.com/)
- [Mongoose with Atlas](https://mongoosejs.com/docs/connections.html)
- [Atlas Connection Strings](https://docs.mongodb.com/manual/reference/connection-string/)
- [MongoDB University (Free Courses)](https://university.mongodb.com/)

## Summary

✅ **Free forever** (512 MB tier)
✅ **No credit card required**
✅ **Works with Render and other hosting platforms**
✅ **Always online** - no need to keep your computer running
✅ **Secure and reliable**
✅ **Easy to set up** (15-20 minutes)

You're now ready to deploy your application without worrying about keeping your computer on!

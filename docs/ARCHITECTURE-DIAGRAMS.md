# Architecture Diagrams

## Current Architecture (Before Cloud Migration)

```
┌─────────────────────────────────────────────┐
│         Your Computer (Must Stay On)        │
│                                             │
│  ┌─────────────┐      ┌──────────────┐    │
│  │   MongoDB   │◄─────┤  Backend API │    │
│  │   (Local)   │      │  (Node.js)   │    │
│  │ :27017      │      │  :8000       │    │
│  └─────────────┘      └──────┬───────┘    │
│                              │             │
│                       ┌──────▼───────┐     │
│                       │   Frontend   │     │
│                       │   (React)    │     │
│                       │   :5173      │     │
│                       └──────────────┘     │
│                                             │
└─────────────────────────────────────────────┘

❌ PROBLEM: Your computer must be on 24/7
❌ PROBLEM: Can't deploy to hosting platforms
❌ PROBLEM: Not accessible from internet
```

## Cloud Architecture (After Migration)

```
┌──────────────────────────────────────────────────────────┐
│                    INTERNET (24/7)                        │
└──────────────────────────────────────────────────────────┘
                         │
          ┌──────────────┼──────────────┐
          │              │              │
          ▼              ▼              ▼
┌─────────────────┐ ┌──────────┐ ┌─────────────┐
│  MongoDB Atlas  │ │  Render  │ │  Netlify    │
│  (Database)     │ │  (API)   │ │  (Frontend) │
│                 │ │          │ │             │
│  ┌───────────┐  │ │┌────────┐│ │┌───────────┐│
│  │ M0 Free   │  │ ││Backend ││ ││ React App ││
│  │ 512MB     │◄─┼─┤│Node.js ││ ││           ││
│  │           │  │ ││Express ││◄┼┤           ││
│  │           │  │ ││        ││ ││           ││
│  └───────────┘  │ │└────────┘│ │└───────────┘│
│                 │ │          │ │             │
│  Free Forever   │ │Free Tier │ │ Free Tier   │
│  Always Online  │ │Always On*│ │ Always Fast │
└─────────────────┘ └──────────┘ └─────────────┘
         ▲                                ▲
         │                                │
         └────── + Cloudinary ────────────┘
              (Image Storage - Free)

✅ SOLUTION: Everything in the cloud
✅ SOLUTION: No computer needed
✅ SOLUTION: Accessible from anywhere
✅ SOLUTION: Free forever (with limitations)

* Free tier spins down after 15min inactivity
```

## Data Flow - User Registration

```
┌──────────┐
│  User    │
│ Browser  │
└────┬─────┘
     │
     │ 1. Fill registration form
     │    POST /api/v1/user/register
     │    { name, email, password }
     ▼
┌─────────────────┐
│   Netlify       │
│   (Frontend)    │
│                 │
│  ┌───────────┐  │
│  │  React    │  │
│  │  Form     │  │
│  └─────┬─────┘  │
└────────┼────────┘
         │
         │ 2. Send to API
         │    axios.post('/user/register')
         ▼
┌─────────────────┐
│   Render        │
│   (Backend)     │
│                 │
│  ┌───────────┐  │
│  │ Express   │  │
│  │ Route     │  │
│  └─────┬─────┘  │
│        │        │
│        │ 3. Hash password
│        │    bcrypt.hash()
│        │        │
│        │ 4. Create user
│        │    User.create()
│        ▼        │
└────────┼────────┘
         │
         │ 5. Save to database
         │    MongoDB query
         ▼
┌─────────────────┐
│ MongoDB Atlas   │
│  (Database)     │
│                 │
│  ┌───────────┐  │
│  │   users   │  │
│  │ collection│  │
│  └───────────┘  │
│                 │
└────────┬────────┘
         │
         │ 6. Return user data
         │
         ▼
┌─────────────────┐
│   Render        │
│  (Backend)      │
│                 │
│  7. Generate JWT token
│     sign(payload, secret)
│                 │
│  8. Set cookie  │
│     res.cookie()│
│                 │
└────────┬────────┘
         │
         │ 9. Send response
         │    { success: true, user, token }
         ▼
┌─────────────────┐
│   Netlify       │
│   (Frontend)    │
│                 │
│  10. Store user │
│      in context │
│                 │
│  11. Redirect   │
│      to home    │
└────────┬────────┘
         │
         │ 12. Show success
         ▼
┌──────────┐
│  User    │
│  Logged  │
│  In! ✅  │
└──────────┘
```

## Data Flow - Image Upload

```
┌──────────┐
│  User    │
│ Browser  │
└────┬─────┘
     │
     │ 1. Select image file
     │    <input type="file" />
     ▼
┌─────────────────┐
│   Netlify       │
│   (Frontend)    │
│                 │
│  ┌───────────┐  │
│  │  React    │  │
│  │ Component │  │
│  └─────┬─────┘  │
└────────┼────────┘
         │
         │ 2. Upload to API
         │    FormData with file
         │    POST /api/v1/place/upload
         ▼
┌─────────────────┐
│   Render        │
│   (Backend)     │
│                 │
│  ┌───────────┐  │
│  │  Multer   │  │
│  │ Middleware│  │
│  └─────┬─────┘  │
│        │        │
│        │ 3. Process file
│        │    multer.single()
│        ▼        │
│  ┌───────────┐  │
│  │Cloudinary │  │
│  │  Upload   │──┼────┐
│  └───────────┘  │    │
└─────────────────┘    │
                       │
         4. Upload to cloud storage
                       │
                       ▼
         ┌─────────────────────┐
         │    Cloudinary       │
         │  (Image Storage)    │
         │                     │
         │  ┌───────────────┐  │
         │  │  Transform &  │  │
         │  │  Store Image  │  │
         │  └───────────────┘  │
         └──────────┬──────────┘
                    │
                    │ 5. Return URL
                    │    https://res.cloudinary.com/...
                    ▼
         ┌─────────────────┐
         │   Render        │
         │  (Backend)      │
         │                 │
         │  6. Save URL    │
         │     to database │
         │     Place.create()
         └──────────┬──────┘
                    │
                    │ 7. Save image URL
                    ▼
         ┌─────────────────┐
         │ MongoDB Atlas   │
         │  (Database)     │
         │                 │
         │  ┌───────────┐  │
         │  │  places   │  │
         │  │  photos:  │  │
         │  │  ["url"]  │  │
         │  └───────────┘  │
         └──────────┬──────┘
                    │
                    │ 8. Return success
                    ▼
         ┌─────────────────┐
         │   Netlify       │
         │   (Frontend)    │
         │                 │
         │  9. Display     │
         │     image from  │
         │     Cloudinary  │
         │     <img src=   │
         │     "cloud-url"/>│
         └──────────┬──────┘
                    │
                    │ 10. Show image
                    ▼
         ┌──────────┐
         │  User    │
         │  Sees    │
         │  Image ✅│
         └──────────┘
```

## Deployment Workflow

```
┌──────────────────────────────────────────────────────┐
│  Developer's Computer (You)                           │
│                                                       │
│  1. Write code                                       │
│  2. Test locally                                     │
│  3. Commit changes                                   │
│     git add .                                        │
│     git commit -m "message"                          │
│  4. Push to GitHub                                   │
│     git push origin main                             │
│                                                       │
└───────────────────┬──────────────────────────────────┘
                    │
                    │ Automatic deployment
                    │
         ┌──────────┴──────────┐
         │                     │
         ▼                     ▼
┌─────────────────┐   ┌─────────────────┐
│   GitHub        │   │   GitHub        │
│   (Backend)     │   │   (Frontend)    │
└────────┬────────┘   └────────┬────────┘
         │                     │
         │ Webhook             │ Webhook
         │                     │
         ▼                     ▼
┌─────────────────┐   ┌─────────────────┐
│   Render        │   │   Netlify       │
│                 │   │                 │
│  Auto-deploy:   │   │  Auto-deploy:   │
│  1. npm install │   │  1. npm install │
│  2. npm start   │   │  2. npm build   │
│  3. Health check│   │  3. Deploy dist │
│                 │   │                 │
│  ✅ Live API    │   │  ✅ Live Site   │
└─────────────────┘   └─────────────────┘
         │                     │
         └──────────┬──────────┘
                    │
                    │ Connected via
                    │ environment variables
                    │
                    ▼
         ┌──────────────────┐
         │   Your Live App  │
         │   🎉 Working!    │
         └──────────────────┘
```

## Environment Variables Flow

```
┌─────────────────────────────────────────────────────┐
│  LOCAL DEVELOPMENT                                   │
├─────────────────────────────────────────────────────┤
│                                                      │
│  api/.env                      client/.env          │
│  ├─ DB_URL=localhost          ├─ VITE_API_URL=     │
│  ├─ PORT=8000                 │   localhost:8000   │
│  ├─ CLIENT_URL=               │                     │
│  │   localhost:5173           │                     │
│  └─ JWT_SECRET=...            │                     │
│                                                      │
└──────────────────────────────────────────────────────┘

                    ↓ DEPLOY ↓

┌─────────────────────────────────────────────────────┐
│  PRODUCTION (CLOUD)                                  │
├─────────────────────────────────────────────────────┤
│                                                      │
│  Render Environment           Netlify Environment   │
│  Variables:                   Variables:            │
│  ├─ DB_URL=                   ├─ VITE_API_URL=     │
│  │   mongodb+srv://...        │   https://api.     │
│  ├─ PORT=8000                 │   onrender.com     │
│  ├─ CLIENT_URL=               │                     │
│  │   https://app.netlify.app  │                     │
│  ├─ JWT_SECRET=...            │                     │
│  ├─ CLOUDINARY_NAME=...       │                     │
│  ├─ CLOUDINARY_API_KEY=...    │                     │
│  └─ CLOUDINARY_API_SECRET=... │                     │
│                                                      │
│  ⚠️ Set in Render Dashboard   ⚠️ Set in Netlify    │
│     Environment tab               Site settings     │
│                                                      │
└──────────────────────────────────────────────────────┘
```

## Security Architecture

```
┌──────────────────────────────────────────────────────┐
│  Security Layers                                      │
└──────────────────────────────────────────────────────┘

1. Network Security
   ┌─────────────────────────────────────┐
   │  MongoDB Atlas                      │
   │  ├─ IP Whitelist (0.0.0.0/0)       │
   │  ├─ Username/Password Auth         │
   │  └─ TLS/SSL Encryption             │
   └─────────────────────────────────────┘

2. Application Security
   ┌─────────────────────────────────────┐
   │  Backend (Render)                   │
   │  ├─ JWT Token Authentication        │
   │  ├─ Password Hashing (bcrypt)       │
   │  ├─ CORS Protection                 │
   │  ├─ Cookie Security (httpOnly)      │
   │  └─ Environment Variables           │
   └─────────────────────────────────────┘

3. Transport Security
   ┌─────────────────────────────────────┐
   │  HTTPS Everywhere                   │
   │  ├─ Render: Auto SSL                │
   │  ├─ Netlify: Auto SSL               │
   │  ├─ MongoDB: TLS Connection         │
   │  └─ Cloudinary: HTTPS URLs          │
   └─────────────────────────────────────┘

4. Data Security
   ┌─────────────────────────────────────┐
   │  Sensitive Data                     │
   │  ├─ Passwords: Hashed (bcrypt)      │
   │  ├─ Tokens: Signed (JWT)            │
   │  ├─ Secrets: Environment Variables  │
   │  └─ Database: Access Controls       │
   └─────────────────────────────────────┘
```

## Scaling Path

```
┌─────────────────────────────────────────────────────┐
│  Stage 1: Free Tier (Development/Portfolio)         │
│  💰 Cost: $0/month                                   │
├─────────────────────────────────────────────────────┤
│  ├─ MongoDB Atlas M0 (512 MB)                       │
│  ├─ Render Free (Spins down)                        │
│  ├─ Netlify Free (100 GB bandwidth)                 │
│  └─ Cloudinary Free (25 GB)                         │
│                                                      │
│  ✅ Perfect for: Learning, testing, portfolios      │
│  ⚠️ Limitation: Cold starts, limited resources      │
└─────────────────────────────────────────────────────┘

                    ↓ UPGRADE ↓

┌─────────────────────────────────────────────────────┐
│  Stage 2: Starter (Small Production)                │
│  💰 Cost: ~$64/month                                 │
├─────────────────────────────────────────────────────┤
│  ├─ MongoDB Atlas M10 (~$57/mo)                     │
│  ├─ Render Starter ($7/mo - Always on)              │
│  ├─ Netlify Free (Still fine)                       │
│  └─ Cloudinary Free (Still fine)                    │
│                                                      │
│  ✅ Perfect for: Real users, small business         │
│  ✅ Benefits: No cold starts, better performance    │
└─────────────────────────────────────────────────────┘

                    ↓ UPGRADE ↓

┌─────────────────────────────────────────────────────┐
│  Stage 3: Growth (Medium Production)                │
│  💰 Cost: ~$200-400/month                            │
├─────────────────────────────────────────────────────┤
│  ├─ MongoDB Atlas M20 (~$150/mo)                    │
│  ├─ Render Professional ($25/mo)                    │
│  ├─ Netlify Pro ($19/mo)                            │
│  └─ Cloudinary Plus ($99/mo)                        │
│                                                      │
│  ✅ Perfect for: Growing user base, more traffic    │
│  ✅ Benefits: Backups, monitoring, better support   │
└─────────────────────────────────────────────────────┘

                    ↓ UPGRADE ↓

┌─────────────────────────────────────────────────────┐
│  Stage 4: Enterprise (Large Production)             │
│  💰 Cost: $1000+/month                               │
├─────────────────────────────────────────────────────┤
│  ├─ MongoDB Atlas Dedicated Cluster                 │
│  ├─ Render Teams/Enterprise                         │
│  ├─ Netlify Enterprise                              │
│  ├─ Cloudinary Advanced                             │
│  └─ CDN, Load Balancers, etc.                       │
│                                                      │
│  ✅ Perfect for: Large scale, high traffic          │
│  ✅ Benefits: Redundancy, SLA, dedicated support    │
└─────────────────────────────────────────────────────┘

💡 Start with Stage 1 (FREE) and upgrade as you grow!
```

---

**Legend:**
- ┌─┐ = Service/Component Box
- ◄─► = Bidirectional Communication
- ──► = One-way Flow
- ├─ = List Item
- └─ = Last List Item
- │ = Vertical Line
- ▼ = Downward Flow

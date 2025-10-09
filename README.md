# Hotel Booking Application 🏨

A full-stack hotel booking application built with the MERN stack (MongoDB, Express, React, Node.js) featuring user authentication, place listings, image uploads, and booking management.

## ✨ Features

- 🔐 User authentication (register/login with JWT)
- 🏠 Create and manage property listings
- 📸 Image upload with Cloudinary integration
- 🔍 Browse available properties
- 📅 Book accommodations with date selection
- 👤 User profile management
- 📱 Responsive design with Tailwind CSS
- 🎨 Modern UI with Radix UI components

## 🚀 Quick Start

### Prerequisites

- Node.js (v14 or higher)
- MongoDB Atlas account (free tier available)
- Cloudinary account (for image hosting)

### Local Development Setup

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd Hotel-Booking-App-main
   ```

2. **Set up the Backend (API)**
   ```bash
   cd api
   npm install
   ```

   Create `.env` file in `api` folder:
   ```env
   DB_URL=mongodb+srv://username:password@cluster.mongodb.net/hotel-booking-db?retryWrites=true&w=majority
   PORT=8000
   NODE_ENV=development
   CLIENT_URL=http://localhost:5173
   
   CLOUDINARY_NAME=your_cloudinary_name
   CLOUDINARY_API_KEY=your_api_key
   CLOUDINARY_API_SECRET=your_api_secret
   
   JWT_SECRET=your_jwt_secret_here
   JWT_EXPIRY=7d
   COOKIE_TIME=7
   SESSION_SECRET=your_session_secret_here
   ```

   Start the server:
   ```bash
   npm start
   ```

3. **Set up the Frontend (Client)**
   ```bash
   cd ../client
   npm install
   ```

   Create `.env` file in `client` folder:
   ```env
   VITE_API_URL=http://localhost:8000
   ```

   Start the development server:
   ```bash
   npm run dev
   ```

4. **Access the application**
   - Frontend: http://localhost:5173
   - Backend API: http://localhost:8000

## ☁️ Cloud Deployment (No Computer Needed!)

### The Problem
If you're using a local MongoDB database (`mongodb://localhost:27017/`), your app only works when your computer is running. This makes hosting on platforms like Render impossible.

### The Solution
Use **MongoDB Atlas** (free cloud database) + **Render** (free hosting) + **Netlify** (free frontend hosting)

### Quick Deployment Guide

**⏱️ Total Time: ~30-45 minutes**

1. **Set up MongoDB Atlas** (10 min) - Free cloud database
2. **Deploy Backend to Render** (15 min) - Free API hosting
3. **Deploy Frontend to Netlify** (10 min) - Free frontend hosting
4. **Connect Everything** (5 min)

**📚 Full Step-by-Step Guides:**

- **Quick Start**: [`docs/quick-start-cloud-deployment.md`](./docs/quick-start-cloud-deployment.md) - Fast 30-minute setup
- **MongoDB Atlas**: [`docs/mongodb-atlas-setup.md`](./docs/mongodb-atlas-setup.md) - Detailed database setup
- **Render Deployment**: [`docs/render-deployment-guide.md`](./docs/render-deployment-guide.md) - Complete hosting guide
- **Environment Variables**: [`docs/environment-variables-reference.md`](./docs/environment-variables-reference.md) - All config options

### Why Cloud Deployment?

✅ **No computer needed** - Runs 24/7 in the cloud
✅ **Free forever** - Free tiers for everything
✅ **Accessible anywhere** - Share your live URL
✅ **Professional** - Perfect for portfolios
✅ **Scalable** - Easy to upgrade when needed

## 📁 Project Structure

```
Hotel-Booking-App-main/
├── api/                      # Backend (Express + MongoDB)
│   ├── config/              # Database configuration
│   ├── controllers/         # Route controllers
│   ├── middlewares/         # Auth & validation middlewares
│   ├── models/              # Mongoose schemas
│   ├── routes/              # API routes
│   ├── utils/               # Helper functions
│   ├── index.js             # Entry point
│   └── package.json         # Backend dependencies
│
├── client/                   # Frontend (React + Vite)
│   ├── public/              # Static assets
│   ├── src/
│   │   ├── components/      # Reusable UI components
│   │   ├── pages/           # Page components
│   │   ├── providers/       # Context providers
│   │   ├── utils/           # Helper functions
│   │   └── App.jsx          # Main app component
│   ├── package.json         # Frontend dependencies
│   └── vite.config.js       # Vite configuration
│
└── docs/                     # Documentation
    ├── quick-start-cloud-deployment.md
    ├── mongodb-atlas-setup.md
    ├── render-deployment-guide.md
    └── environment-variables-reference.md
```

## 🛠️ Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express** - Web framework
- **MongoDB** - Database (use Atlas for cloud)
- **Mongoose** - ODM for MongoDB
- **JWT** - Authentication
- **Cloudinary** - Image hosting
- **Multer** - File upload handling

### Frontend
- **React 18** - UI library
- **Vite** - Build tool
- **React Router** - Navigation
- **Axios** - HTTP client
- **Tailwind CSS** - Styling
- **Radix UI** - Accessible components
- **date-fns** - Date manipulation
- **Lucide React** - Icons

## 🔒 Environment Variables

### Required for Backend (API)

| Variable | Description | Example |
|----------|-------------|---------|
| `DB_URL` | MongoDB connection string | `mongodb+srv://...` |
| `PORT` | Server port | `8000` |
| `CLIENT_URL` | Frontend URL | `http://localhost:5173` |
| `CLOUDINARY_NAME` | Cloudinary cloud name | `your_cloud_name` |
| `CLOUDINARY_API_KEY` | Cloudinary API key | `123456789` |
| `CLOUDINARY_API_SECRET` | Cloudinary API secret | `your_secret` |
| `JWT_SECRET` | JWT signing secret | Generate with crypto |
| `SESSION_SECRET` | Session secret | Generate with crypto |

### Required for Frontend (Client)

| Variable | Description | Example |
|----------|-------------|---------|
| `VITE_API_URL` | Backend API URL | `http://localhost:8000` |

**🔐 Generate Secrets:**
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

See [`docs/environment-variables-reference.md`](./docs/environment-variables-reference.md) for complete details.

## 📝 API Endpoints

### Authentication
- `POST /api/v1/user/register` - Register new user
- `POST /api/v1/user/login` - Login user
- `POST /api/v1/user/logout` - Logout user
- `GET /api/v1/user/profile` - Get user profile

### Places
- `GET /api/v1/place` - Get all places
- `GET /api/v1/place/:id` - Get single place
- `POST /api/v1/place` - Create new place
- `PUT /api/v1/place/:id` - Update place
- `DELETE /api/v1/place/:id` - Delete place

### Bookings
- `GET /api/v1/booking` - Get user bookings
- `GET /api/v1/booking/:id` - Get single booking
- `POST /api/v1/booking` - Create booking
- `DELETE /api/v1/booking/:id` - Cancel booking

## 🧪 Testing

Run the backend:
```bash
cd api
npm start
```

Run the frontend:
```bash
cd client
npm run dev
```

## 🐛 Troubleshooting

### Cannot connect to database

**Problem**: Local MongoDB not running or connection refused

**Solution**: Switch to MongoDB Atlas (cloud database)
- Follow: [`docs/mongodb-atlas-setup.md`](./docs/mongodb-atlas-setup.md)

### CORS errors

**Problem**: Frontend can't communicate with backend

**Solution**: 
- Ensure `CLIENT_URL` in backend matches your frontend URL exactly
- No trailing slashes in URLs

### Images not uploading

**Problem**: Cloudinary credentials incorrect

**Solution**:
- Verify all three Cloudinary environment variables
- Check Cloudinary dashboard for correct values

### API spinning down (Render deployment)

**Problem**: Free tier spins down after 15 minutes

**Solution**:
- Use [UptimeRobot](https://uptimerobot.com/) to ping API every 5 minutes
- Or upgrade to Render Starter plan ($7/month) for always-on service

## 📊 Dependencies

### Recently Updated (October 2025)

All dependencies have been updated to their latest stable versions:

**Backend:**
- Express: `^4.21.1`
- Mongoose: `^8.8.1`
- Cloudinary: `^2.5.1`
- JWT: `^9.0.2`

**Frontend:**
- React: `^18.3.1`
- Vite: `^7.1.9`
- React Router: `^6.27.0`
- Tailwind CSS: `^3.4.14`

See `package.json` files for complete dependency lists.

## 🚀 Deployment Platforms

### Recommended Free Setup

- **Backend**: [Render](https://render.com) - Free tier available
- **Frontend**: [Netlify](https://www.netlify.com) - Free tier available
- **Database**: [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) - Free 512MB cluster
- **Images**: [Cloudinary](https://cloudinary.com) - Free 25GB storage

**Total Cost: $0/month** 🎉

See [`docs/render-deployment-guide.md`](./docs/render-deployment-guide.md) for detailed instructions.

## 📚 Documentation

All documentation is in the `docs` folder:

- **Quick Start**: Fast cloud deployment guide
- **MongoDB Atlas**: Database setup instructions
- **Render Deployment**: Hosting configuration
- **Environment Variables**: Complete reference

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is open source and available under the [ISC License](LICENSE).

## 🙏 Acknowledgments

- Built with the MERN stack
- UI components from Radix UI
- Styling with Tailwind CSS
- Icons from Lucide React

## 📞 Support

Having issues? Check these resources:

1. **Documentation**: Read the guides in the `docs` folder
2. **Troubleshooting**: See the troubleshooting section above
3. **Issues**: Open an issue on GitHub
4. **MongoDB**: [MongoDB Atlas Documentation](https://docs.atlas.mongodb.com/)
5. **Render**: [Render Documentation](https://render.com/docs)

---

**Built with ❤️ using the MERN Stack**

**Live Demo**: [Add your deployed URL here]

# 🏨 Hotel Booking Application# Hotel Booking Application 🏨



A full-stack MERN (MongoDB, Express, React, Node.js) hotel booking platform that allows users to browse, book, and manage hotel accommodations.A full-stack hotel booking application built with the MERN stack (MongoDB, Express, React, Node.js) featuring user authentication, place listings, image uploads, and booking management.



![Hotel Booking App](client/projectpic.png)## ✨ Features



## 📋 Table of Contents- 🔐 User authentication (register/login with JWT)

- 🏠 Create and manage property listings

- [Features](#features)- 📸 Image upload with Cloudinary integration

- [Tech Stack](#tech-stack)- 🔍 Browse available properties

- [Prerequisites](#prerequisites)- 📅 Book accommodations with date selection

- [Installation](#installation)- 👤 User profile management

- [Configuration](#configuration)- 📱 Responsive design with Tailwind CSS

- [Running the Application](#running-the-application)- 🎨 Modern UI with Radix UI components

- [Deployment](#deployment)

- [Project Structure](#project-structure)## 🚀 Quick Start

- [API Endpoints](#api-endpoints)

- [Contributing](#contributing)### Prerequisites

- [License](#license)

- Node.js (v14 or higher)

## ✨ Features- MongoDB Atlas account (free tier available)

- Cloudinary account (for image hosting)

### For Users

- 🔐 **User Authentication** - Secure registration and login with JWT### Local Development Setup

- 🏠 **Browse Hotels** - Search and filter available properties

- 📅 **Book Accommodations** - Select dates and make reservations1. **Clone the repository**

- 📱 **Manage Bookings** - View and manage your reservations   ```bash

- 👤 **Profile Management** - Update user information and preferences   git clone <your-repo-url>

- 🖼️ **Image Gallery** - View multiple photos of each property   cd Hotel-Booking-App-main

   ```

### For Property Owners

- ➕ **Add Listings** - Create new property listings2. **Set up the Backend (API)**

- ✏️ **Edit Properties** - Update property details and amenities   ```bash

- 📊 **Manage Bookings** - View and manage guest reservations   cd api

- 🏷️ **Amenities & Perks** - Specify property features (WiFi, parking, etc.)   npm install

- 📸 **Photo Management** - Upload and manage property images   ```



## 🛠️ Tech Stack   Create `.env` file in `api` folder:

   ```env

### Frontend   DB_URL=mongodb+srv://username:password@cluster.mongodb.net/hotel-booking-db?retryWrites=true&w=majority

- **React** 18.3.1 - UI library   PORT=8000

- **Vite** 7.1.9 - Build tool and dev server   NODE_ENV=development

- **React Router** 6.27.0 - Client-side routing   CLIENT_URL=http://localhost:5173

- **Tailwind CSS** 3.4.16 - Utility-first CSS framework   

- **Axios** 1.7.9 - HTTP client   CLOUDINARY_NAME=your_cloudinary_name

- **date-fns** 4.1.0 - Date manipulation   CLOUDINARY_API_KEY=your_api_key

- **React Day Picker** 9.4.4 - Date selection component   CLOUDINARY_API_SECRET=your_api_secret

   

### Backend   JWT_SECRET=your_jwt_secret_here

- **Node.js** - Runtime environment   JWT_EXPIRY=7d

- **Express** 4.21.1 - Web framework   COOKIE_TIME=7

- **MongoDB** with **Mongoose** 8.8.1 - Database and ODM   SESSION_SECRET=your_session_secret_here

- **JWT** 9.0.2 - Authentication   ```

- **bcryptjs** 2.4.3 - Password hashing

- **Cloudinary** 2.5.1 - Image hosting   Start the server:

- **Cookie Parser** 1.4.7 - Cookie handling   ```bash

- **CORS** 2.8.5 - Cross-origin resource sharing   npm start

- **dotenv** 16.4.7 - Environment variables   ```



## 📦 Prerequisites3. **Set up the Frontend (Client)**

   ```bash

Before you begin, ensure you have the following installed:   cd ../client

   npm install

- **Node.js** (v14 or higher) - [Download](https://nodejs.org/)   ```

- **npm** or **yarn** - Comes with Node.js

- **MongoDB Atlas Account** (Free) - [Sign up](https://www.mongodb.com/cloud/atlas/register)   Create `.env` file in `client` folder:

- **Cloudinary Account** (Free) - [Sign up](https://cloudinary.com/users/register/free)   ```env

- **Git** - [Download](https://git-scm.com/)   VITE_API_URL=http://localhost:8000

   ```

## 🚀 Installation

   Start the development server:

### 1. Clone the Repository   ```bash

   npm run dev

```bash   ```

git clone https://github.com/saichaithanya0705/Hotel-Booking-App.git

cd Hotel-Booking-App4. **Access the application**

```   - Frontend: http://localhost:5173

   - Backend API: http://localhost:8000

### 2. Install Backend Dependencies

## ☁️ Cloud Deployment (No Computer Needed!)

```bash

cd api### The Problem

npm installIf you're using a local MongoDB database (`mongodb://localhost:27017/`), your app only works when your computer is running. This makes hosting on platforms like Render impossible.

```

### The Solution

### 3. Install Frontend DependenciesUse **MongoDB Atlas** (free cloud database) + **Render** (free hosting) + **Netlify** (free frontend hosting)



```bash### Quick Deployment Guide

cd ../client

npm install**⏱️ Total Time: ~30-45 minutes**

```

1. **Set up MongoDB Atlas** (10 min) - Free cloud database

## ⚙️ Configuration2. **Deploy Backend to Render** (15 min) - Free API hosting

3. **Deploy Frontend to Netlify** (10 min) - Free frontend hosting

### 1. Set Up MongoDB Atlas4. **Connect Everything** (5 min)



1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)**📚 Full Step-by-Step Guides:**

2. Create a new cluster (free tier M0 is sufficient)

3. Create a database user with username and password- **Quick Start**: [`docs/quick-start-cloud-deployment.md`](./docs/quick-start-cloud-deployment.md) - Fast 30-minute setup

4. Whitelist your IP address (or use `0.0.0.0/0` for development)- **MongoDB Atlas**: [`docs/mongodb-atlas-setup.md`](./docs/mongodb-atlas-setup.md) - Detailed database setup

5. Get your connection string from "Connect" → "Connect your application"- **Render Deployment**: [`docs/render-deployment-guide.md`](./docs/render-deployment-guide.md) - Complete hosting guide

- **Environment Variables**: [`docs/environment-variables-reference.md`](./docs/environment-variables-reference.md) - All config options

### 2. Set Up Cloudinary

### Why Cloud Deployment?

1. Go to [Cloudinary](https://cloudinary.com/)

2. Sign up for a free account✅ **No computer needed** - Runs 24/7 in the cloud

3. Go to Dashboard to find your credentials:✅ **Free forever** - Free tiers for everything

   - Cloud Name✅ **Accessible anywhere** - Share your live URL

   - API Key✅ **Professional** - Perfect for portfolios

   - API Secret✅ **Scalable** - Easy to upgrade when needed



### 3. Configure Backend Environment Variables## 📁 Project Structure



Create a `.env` file in the `api` folder:```

Hotel-Booking-App-main/

```bash├── api/                      # Backend (Express + MongoDB)

cd api│   ├── config/              # Database configuration

```│   ├── controllers/         # Route controllers

│   ├── middlewares/         # Auth & validation middlewares

Create `api/.env` with the following content:│   ├── models/              # Mongoose schemas

│   ├── routes/              # API routes

```env│   ├── utils/               # Helper functions

# Server Configuration│   ├── index.js             # Entry point

PORT=4000│   └── package.json         # Backend dependencies

NODE_ENV=development│

├── client/                   # Frontend (React + Vite)

# Database - MongoDB Atlas│   ├── public/              # Static assets

DB_URL=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/hotel-booking-db?retryWrites=true&w=majority│   ├── src/

│   │   ├── components/      # Reusable UI components

# Authentication Secrets (Generate secure random strings)│   │   ├── pages/           # Page components

JWT_SECRET=your_secure_jwt_secret_here│   │   ├── providers/       # Context providers

JWT_EXPIRY=7d│   │   ├── utils/           # Helper functions

SESSION_SECRET=your_secure_session_secret_here│   │   └── App.jsx          # Main app component

│   ├── package.json         # Frontend dependencies

# Cloudinary Configuration│   └── vite.config.js       # Vite configuration

CLOUDINARY_CLOUD_NAME=your_cloud_name│

CLOUDINARY_API_KEY=your_api_key└── docs/                     # Documentation

CLOUDINARY_API_SECRET=your_api_secret    ├── quick-start-cloud-deployment.md

    ├── mongodb-atlas-setup.md

# Frontend URL (for CORS)    ├── render-deployment-guide.md

CLIENT_URL=http://localhost:5173    └── environment-variables-reference.md

``````



**Important:** Replace the placeholders:## 🛠️ Tech Stack

- `<username>` and `<password>` - Your MongoDB Atlas credentials

- `<cluster>` - Your MongoDB cluster address### Backend

- Generate secure secrets for `JWT_SECRET` and `SESSION_SECRET` (see below)- **Node.js** - Runtime environment

- Add your Cloudinary credentials- **Express** - Web framework

- **MongoDB** - Database (use Atlas for cloud)

**Generate Secure Secrets:**- **Mongoose** - ODM for MongoDB

- **JWT** - Authentication

Run this in Node.js to generate secure random secrets:- **Cloudinary** - Image hosting

- **Multer** - File upload handling

```javascript

// Run in Node.js terminal### Frontend

node -e "console.log('JWT_SECRET=' + require('crypto').randomBytes(32).toString('hex'))"- **React 18** - UI library

node -e "console.log('SESSION_SECRET=' + require('crypto').randomBytes(32).toString('hex'))"- **Vite** - Build tool

```- **React Router** - Navigation

- **Axios** - HTTP client

### 4. Configure Frontend Environment Variables- **Tailwind CSS** - Styling

- **Radix UI** - Accessible components

Create a `.env` file in the `client` folder:- **date-fns** - Date manipulation

- **Lucide React** - Icons

```bash

cd ../client## 🔒 Environment Variables

```

### Required for Backend (API)

Create `client/.env` with the following content:

| Variable | Description | Example |

```env|----------|-------------|---------|

VITE_BASE_URL=http://localhost:4000| `DB_URL` | MongoDB connection string | `mongodb+srv://...` |

```| `PORT` | Server port | `8000` |

| `CLIENT_URL` | Frontend URL | `http://localhost:5173` |

## 🎯 Running the Application| `CLOUDINARY_NAME` | Cloudinary cloud name | `your_cloud_name` |

| `CLOUDINARY_API_KEY` | Cloudinary API key | `123456789` |

### Development Mode| `CLOUDINARY_API_SECRET` | Cloudinary API secret | `your_secret` |

| `JWT_SECRET` | JWT signing secret | Generate with crypto |

**Terminal 1 - Start Backend Server:**| `SESSION_SECRET` | Session secret | Generate with crypto |



```bash### Required for Frontend (Client)

cd api

npm start| Variable | Description | Example |

```|----------|-------------|---------|

| `VITE_API_URL` | Backend API URL | `http://localhost:8000` |

Backend will run on `http://localhost:4000`

**🔐 Generate Secrets:**

**Terminal 2 - Start Frontend Server:**```bash

node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"

```bash```

cd client

npm run devSee [`docs/environment-variables-reference.md`](./docs/environment-variables-reference.md) for complete details.

```

## 📝 API Endpoints

Frontend will run on `http://localhost:5173`

### Authentication

### Access the Application- `POST /api/v1/user/register` - Register new user

- `POST /api/v1/user/login` - Login user

Open your browser and navigate to:- `POST /api/v1/user/logout` - Logout user

```- `GET /api/v1/user/profile` - Get user profile

http://localhost:5173

```### Places

- `GET /api/v1/place` - Get all places

## 📁 Project Structure- `GET /api/v1/place/:id` - Get single place

- `POST /api/v1/place` - Create new place

```- `PUT /api/v1/place/:id` - Update place

Hotel-Booking-App/- `DELETE /api/v1/place/:id` - Delete place

├── api/                          # Backend application

│   ├── config/### Bookings

│   │   └── db.js                # Database connection- `GET /api/v1/booking` - Get user bookings

│   ├── controllers/             # Route controllers- `GET /api/v1/booking/:id` - Get single booking

│   │   ├── bookingController.js- `POST /api/v1/booking` - Create booking

│   │   ├── placeController.js- `DELETE /api/v1/booking/:id` - Cancel booking

│   │   └── userController.js

│   ├── middlewares/             # Custom middleware## 🧪 Testing

│   │   └── user.js             # Authentication middleware

│   ├── models/                  # Mongoose modelsRun the backend:

│   │   ├── Booking.js```bash

│   │   ├── Place.jscd api

│   │   └── User.jsnpm start

│   ├── routes/                  # API routes```

│   │   ├── booking.js

│   │   ├── place.jsRun the frontend:

│   │   └── user.js```bash

│   ├── utils/                   # Utility functionscd client

│   │   ├── cookieToken.jsnpm run dev

│   │   └── customError.js```

│   ├── .env                     # Environment variables (not in git)

│   ├── .env.example            # Environment template## 🐛 Troubleshooting

│   ├── .gitignore

│   ├── index.js                # Server entry point### Cannot connect to database

│   └── package.json

│**Problem**: Local MongoDB not running or connection refused

├── client/                      # Frontend application

│   ├── public/                 # Static assets**Solution**: Switch to MongoDB Atlas (cloud database)

│   ├── src/- Follow: [`docs/mongodb-atlas-setup.md`](./docs/mongodb-atlas-setup.md)

│   │   ├── components/         # React components

│   │   │   └── ui/            # UI components### CORS errors

│   │   ├── pages/             # Page components

│   │   │   ├── IndexPage.jsx**Problem**: Frontend can't communicate with backend

│   │   │   ├── LoginPage.jsx

│   │   │   ├── RegisterPage.jsx**Solution**: 

│   │   │   ├── PlacesPage.jsx- Ensure `CLIENT_URL` in backend matches your frontend URL exactly

│   │   │   ├── PlacePage.jsx- No trailing slashes in URLs

│   │   │   ├── BookingsPage.jsx

│   │   │   └── ProfilePage.jsx### Images not uploading

│   │   ├── providers/         # Context providers

│   │   ├── styles/            # CSS files**Problem**: Cloudinary credentials incorrect

│   │   ├── utils/             # Utility functions

│   │   ├── App.jsx            # Main app component**Solution**:

│   │   └── main.jsx           # Entry point- Verify all three Cloudinary environment variables

│   ├── .env                    # Environment variables (not in git)- Check Cloudinary dashboard for correct values

│   ├── .gitignore

│   ├── index.html### API spinning down (Render deployment)

│   ├── package.json

│   └── vite.config.js**Problem**: Free tier spins down after 15 minutes

│

├── .gitignore**Solution**:

└── README.md- Use [UptimeRobot](https://uptimerobot.com/) to ping API every 5 minutes

```- Or upgrade to Render Starter plan ($7/month) for always-on service



## 🔌 API Endpoints## 📊 Dependencies



### Authentication### Recently Updated (October 2025)

- `POST /api/user/register` - Register new user

- `POST /api/user/login` - User loginAll dependencies have been updated to their latest stable versions:

- `POST /api/user/logout` - User logout

- `GET /api/user/profile` - Get user profile**Backend:**

- Express: `^4.21.1`

### Places (Properties)- Mongoose: `^8.8.1`

- `GET /api/place/all` - Get all places- Cloudinary: `^2.5.1`

- `GET /api/place/:id` - Get place by ID- JWT: `^9.0.2`

- `POST /api/place/create` - Create new place (authenticated)

- `PUT /api/place/update/:id` - Update place (authenticated)**Frontend:**

- `DELETE /api/place/delete/:id` - Delete place (authenticated)- React: `^18.3.1`

- `GET /api/place/user-places` - Get user's places (authenticated)- Vite: `^7.1.9`

- React Router: `^6.27.0`

### Bookings- Tailwind CSS: `^3.4.14`

- `GET /api/booking/all` - Get all bookings

- `GET /api/booking/:id` - Get booking by IDSee `package.json` files for complete dependency lists.

- `POST /api/booking/create` - Create new booking (authenticated)

- `GET /api/booking/user-bookings` - Get user's bookings (authenticated)## 🚀 Deployment Platforms



## 🚀 Deployment### Recommended Free Setup



### Deploy Backend to Render- **Backend**: [Render](https://render.com) - Free tier available

- **Frontend**: [Netlify](https://www.netlify.com) - Free tier available

1. **Push code to GitHub** (if not already done)- **Database**: [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) - Free 512MB cluster

- **Images**: [Cloudinary](https://cloudinary.com) - Free 25GB storage

2. **Go to [Render](https://render.com/)**

   - Sign up/Login with GitHub**Total Cost: $0/month** 🎉



3. **Create New Web Service**See [`docs/render-deployment-guide.md`](./docs/render-deployment-guide.md) for detailed instructions.

   - Connect your repository

   - Name: `hotel-booking-api`## 📚 Documentation

   - Root Directory: `api`

   - Environment: `Node`All documentation is in the `docs` folder:

   - Build Command: `npm install`

   - Start Command: `npm start`- **Quick Start**: Fast cloud deployment guide

- **MongoDB Atlas**: Database setup instructions

4. **Add Environment Variables** in Render dashboard:- **Render Deployment**: Hosting configuration

   - Add all variables from your `api/.env` file- **Environment Variables**: Complete reference

   - Update `CLIENT_URL` to your frontend URL (Netlify URL)

   - Click "Save Changes"## 🤝 Contributing



5. **Deploy** - Render will automatically deploy1. Fork the repository

   - Copy your API URL (e.g., `https://hotel-booking-api.onrender.com`)2. Create a feature branch (`git checkout -b feature/AmazingFeature`)

3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)

### Deploy Frontend to Netlify4. Push to the branch (`git push origin feature/AmazingFeature`)

5. Open a Pull Request

1. **Go to [Netlify](https://www.netlify.com/)**

   - Sign up/Login with GitHub## 📄 License



2. **Import Project**This project is open source and available under the [ISC License](LICENSE).

   - Click "Add new site" → "Import an existing project"

   - Connect your GitHub repository## 🙏 Acknowledgments



3. **Configure Build Settings**- Built with the MERN stack

   - Base directory: `client`- UI components from Radix UI

   - Build command: `npm run build`- Styling with Tailwind CSS

   - Publish directory: `client/dist`- Icons from Lucide React



4. **Add Environment Variable**## 📞 Support

   - Go to Site settings → Environment variables

   - Add: `VITE_BASE_URL` = Your Render API URLHaving issues? Check these resources:

   - Example: `https://hotel-booking-api.onrender.com`

1. **Documentation**: Read the guides in the `docs` folder

5. **Deploy** - Netlify will build and deploy2. **Troubleshooting**: See the troubleshooting section above

   - Your app will be live at `https://your-app-name.netlify.app`3. **Issues**: Open an issue on GitHub

4. **MongoDB**: [MongoDB Atlas Documentation](https://docs.atlas.mongodb.com/)

6. **Update Backend CORS**5. **Render**: [Render Documentation](https://render.com/docs)

   - Go back to Render dashboard

   - Update `CLIENT_URL` environment variable with your Netlify URL---

   - Trigger a manual deploy

**Built with ❤️ using the MERN Stack**

### Important Notes

**Live Demo**: [Add your deployed URL here]

- **Environment Variables**: Never commit `.env` files to GitHub
- **CORS**: Ensure `CLIENT_URL` in backend matches your frontend URL
- **MongoDB**: Use MongoDB Atlas connection string, not localhost
- **Image Upload**: Cloudinary handles image hosting
- **Cold Starts**: Free tier Render services may have cold start delays

## 🔒 Security Best Practices

1. **Environment Variables**
   - Never commit `.env` files to version control
   - Use `.env.example` as a template
   - Generate strong random secrets for JWT and sessions

2. **Database**
   - Use strong passwords for MongoDB users
   - Restrict IP addresses in MongoDB Atlas (production)
   - Regularly backup your database

3. **Authentication**
   - Passwords are hashed with bcrypt
   - JWT tokens expire after 7 days
   - HTTP-only cookies for secure token storage

4. **Production**
   - Set `NODE_ENV=production`
   - Enable HTTPS (automatically on Render/Netlify)
   - Regular security updates for dependencies

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a new branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 👤 Author

**Sai Chaithanya**
- GitHub: [@saichaithanya0705](https://github.com/saichaithanya0705)

## 🙏 Acknowledgments

- MongoDB Atlas for database hosting
- Cloudinary for image hosting
- Render and Netlify for deployment platforms
- All contributors who help improve this project

## 📞 Support

If you encounter any issues or have questions:

1. Check existing [Issues](https://github.com/saichaithanya0705/Hotel-Booking-App/issues)
2. Create a new issue with detailed information
3. Provide error messages and steps to reproduce

---

**Happy Coding! 🚀**

Made with ❤️ by [Sai Chaithanya](https://github.com/saichaithanya0705)

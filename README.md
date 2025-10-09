# 🏨 Hotel Booking Application# 🏨 Hotel Booking Application# Hotel Booking Application 🏨



A full-stack MERN (MongoDB, Express, React, Node.js) hotel booking platform that allows users to browse, book, and manage hotel accommodations.



![Hotel Booking App](client/projectpic.png)A full-stack MERN (MongoDB, Express, React, Node.js) hotel booking platform that allows users to browse, book, and manage hotel accommodations.A full-stack hotel booking application built with the MERN stack (MongoDB, Express, React, Node.js) featuring user authentication, place listings, image uploads, and booking management.



## 📋 Table of Contents



- [Features](#features)![Hotel Booking App](client/projectpic.png)## ✨ Features

- [Tech Stack](#tech-stack)

- [Prerequisites](#prerequisites)

- [Installation](#installation)

- [Configuration](#configuration)## 📋 Table of Contents- 🔐 User authentication (register/login with JWT)

- [Running the Application](#running-the-application)

- [Deployment](#deployment)- 🏠 Create and manage property listings

- [Troubleshooting](#troubleshooting)

- [Project Structure](#project-structure)- [Features](#features)- 📸 Image upload with Cloudinary integration

- [API Endpoints](#api-endpoints)

- [Contributing](#contributing)- [Tech Stack](#tech-stack)- 🔍 Browse available properties



## ✨ Features- [Prerequisites](#prerequisites)- 📅 Book accommodations with date selection



### For Users- [Installation](#installation)- 👤 User profile management

- 🔐 **User Authentication** - Secure registration and login with JWT

- 🏠 **Browse Hotels** - Search and filter available properties- [Configuration](#configuration)- 📱 Responsive design with Tailwind CSS

- 📅 **Book Accommodations** - Select dates and make reservations

- 📱 **Manage Bookings** - View and manage your reservations- [Running the Application](#running-the-application)- 🎨 Modern UI with Radix UI components

- 👤 **Profile Management** - Update user information and preferences

- 🖼️ **Image Gallery** - View multiple photos of each property- [Deployment](#deployment)



### For Property Owners- [Project Structure](#project-structure)## 🚀 Quick Start

- ➕ **Add Listings** - Create new property listings

- ✏️ **Edit Properties** - Update property details and amenities- [API Endpoints](#api-endpoints)

- 📊 **Manage Bookings** - View and manage guest reservations

- 🏷️ **Amenities & Perks** - Specify property features (WiFi, parking, etc.)- [Contributing](#contributing)### Prerequisites

- 📸 **Photo Management** - Upload and manage property images

- [License](#license)

## 🛠️ Tech Stack

- Node.js (v14 or higher)

### Frontend

- **React** 18.3.1 - UI library## ✨ Features- MongoDB Atlas account (free tier available)

- **Vite** 7.1.9 - Build tool and dev server

- **React Router** 6.27.0 - Client-side routing- Cloudinary account (for image hosting)

- **Tailwind CSS** 3.4.16 - Utility-first CSS framework

- **Axios** 1.7.9 - HTTP client### For Users

- **date-fns** 4.1.0 - Date manipulation

- **React Day Picker** 9.4.4 - Date selection component- 🔐 **User Authentication** - Secure registration and login with JWT### Local Development Setup



### Backend- 🏠 **Browse Hotels** - Search and filter available properties

- **Node.js** - Runtime environment

- **Express** 4.21.1 - Web framework- 📅 **Book Accommodations** - Select dates and make reservations1. **Clone the repository**

- **MongoDB** with **Mongoose** 8.8.1 - Database and ODM

- **JWT** 9.0.2 - Authentication- 📱 **Manage Bookings** - View and manage your reservations   ```bash

- **bcryptjs** 2.4.3 - Password hashing

- **Cloudinary** 1.41.3 - Image hosting (compatible with multer-storage-cloudinary)- 👤 **Profile Management** - Update user information and preferences   git clone <your-repo-url>

- **Cookie Parser** 1.4.7 - Cookie handling

- **CORS** 2.8.5 - Cross-origin resource sharing- 🖼️ **Image Gallery** - View multiple photos of each property   cd Hotel-Booking-App-main

- **dotenv** 16.4.5 - Environment variables

   ```

## 📦 Prerequisites

### For Property Owners

Before you begin, ensure you have the following installed:

- ➕ **Add Listings** - Create new property listings2. **Set up the Backend (API)**

- **Node.js** (v14 or higher) - [Download](https://nodejs.org/)

- **npm** or **yarn** - Comes with Node.js- ✏️ **Edit Properties** - Update property details and amenities   ```bash

- **MongoDB Atlas Account** (Free) - [Sign up](https://www.mongodb.com/cloud/atlas/register)

- **Cloudinary Account** (Free) - [Sign up](https://cloudinary.com/users/register/free)- 📊 **Manage Bookings** - View and manage guest reservations   cd api

- **Git** - [Download](https://git-scm.com/)

- 🏷️ **Amenities & Perks** - Specify property features (WiFi, parking, etc.)   npm install

## 🚀 Installation

- 📸 **Photo Management** - Upload and manage property images   ```

### 1. Clone the Repository



```bash

git clone https://github.com/saichaithanya0705/Hotel-Booking-App.git## 🛠️ Tech Stack   Create `.env` file in `api` folder:

cd Hotel-Booking-App

```   ```env



### 2. Install Backend Dependencies### Frontend   DB_URL=mongodb+srv://username:password@cluster.mongodb.net/hotel-booking-db?retryWrites=true&w=majority



```bash- **React** 18.3.1 - UI library   PORT=8000

cd api

npm install- **Vite** 7.1.9 - Build tool and dev server   NODE_ENV=development

```

- **React Router** 6.27.0 - Client-side routing   CLIENT_URL=http://localhost:5173

### 3. Install Frontend Dependencies

- **Tailwind CSS** 3.4.16 - Utility-first CSS framework   

```bash

cd ../client- **Axios** 1.7.9 - HTTP client   CLOUDINARY_NAME=your_cloudinary_name

npm install

```- **date-fns** 4.1.0 - Date manipulation   CLOUDINARY_API_KEY=your_api_key



## ⚙️ Configuration- **React Day Picker** 9.4.4 - Date selection component   CLOUDINARY_API_SECRET=your_api_secret



### 1. Set Up MongoDB Atlas   



1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)### Backend   JWT_SECRET=your_jwt_secret_here

2. Create a new cluster (free tier M0 is sufficient)

3. Create a database user with username and password- **Node.js** - Runtime environment   JWT_EXPIRY=7d

4. Whitelist your IP address (or use `0.0.0.0/0` for development)

5. Get your connection string from "Connect" → "Connect your application"- **Express** 4.21.1 - Web framework   COOKIE_TIME=7



### 2. Set Up Cloudinary- **MongoDB** with **Mongoose** 8.8.1 - Database and ODM   SESSION_SECRET=your_session_secret_here



1. Go to [Cloudinary](https://cloudinary.com/)- **JWT** 9.0.2 - Authentication   ```

2. Sign up for a free account

3. Go to Dashboard to find your credentials:- **bcryptjs** 2.4.3 - Password hashing

   - Cloud Name

   - API Key- **Cloudinary** 2.5.1 - Image hosting   Start the server:

   - API Secret

- **Cookie Parser** 1.4.7 - Cookie handling   ```bash

### 3. Configure Backend Environment Variables

- **CORS** 2.8.5 - Cross-origin resource sharing   npm start

Create a `.env` file in the `api` folder:

- **dotenv** 16.4.7 - Environment variables   ```

```bash

cd api

```

## 📦 Prerequisites3. **Set up the Frontend (Client)**

Create `api/.env` with the following content:

   ```bash

```env

# Server ConfigurationBefore you begin, ensure you have the following installed:   cd ../client

PORT=4000

NODE_ENV=development   npm install



# Database - MongoDB Atlas- **Node.js** (v14 or higher) - [Download](https://nodejs.org/)   ```

DB_URL=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/hotel-booking-db?retryWrites=true&w=majority

- **npm** or **yarn** - Comes with Node.js

# Authentication Secrets (Generate secure random strings)

JWT_SECRET=your_secure_jwt_secret_here- **MongoDB Atlas Account** (Free) - [Sign up](https://www.mongodb.com/cloud/atlas/register)   Create `.env` file in `client` folder:

JWT_EXPIRY=7d

SESSION_SECRET=your_secure_session_secret_here- **Cloudinary Account** (Free) - [Sign up](https://cloudinary.com/users/register/free)   ```env

COOKIE_TIME=7

- **Git** - [Download](https://git-scm.com/)   VITE_API_URL=http://localhost:8000

# Cloudinary Configuration

CLOUDINARY_NAME=your_cloud_name   ```

CLOUDINARY_API_KEY=your_api_key

CLOUDINARY_API_SECRET=your_api_secret## 🚀 Installation



# Frontend URL (for CORS)   Start the development server:

CLIENT_URL=http://localhost:5173

```### 1. Clone the Repository   ```bash



**Important:** Replace the placeholders:   npm run dev

- `<username>` and `<password>` - Your MongoDB Atlas credentials

- `<cluster>` - Your MongoDB cluster address```bash   ```

- Generate secure secrets for `JWT_SECRET` and `SESSION_SECRET` (see below)

- Add your Cloudinary credentialsgit clone https://github.com/saichaithanya0705/Hotel-Booking-App.git



**Generate Secure Secrets:**cd Hotel-Booking-App4. **Access the application**



Run this in Node.js to generate secure random secrets:```   - Frontend: http://localhost:5173



```javascript   - Backend API: http://localhost:8000

// Run in Node.js terminal or command line

node -e "console.log('JWT_SECRET=' + require('crypto').randomBytes(32).toString('hex'))"### 2. Install Backend Dependencies

node -e "console.log('SESSION_SECRET=' + require('crypto').randomBytes(32).toString('hex'))"

```## ☁️ Cloud Deployment (No Computer Needed!)



### 4. Configure Frontend Environment Variables```bash



Create a `.env` file in the `client` folder:cd api### The Problem



```bashnpm installIf you're using a local MongoDB database (`mongodb://localhost:27017/`), your app only works when your computer is running. This makes hosting on platforms like Render impossible.

cd ../client

``````



Create `client/.env` with the following content:### The Solution



```env### 3. Install Frontend DependenciesUse **MongoDB Atlas** (free cloud database) + **Render** (free hosting) + **Netlify** (free frontend hosting)

VITE_BASE_URL=http://localhost:4000

```



## 🎯 Running the Application```bash### Quick Deployment Guide



### Development Modecd ../client



**Terminal 1 - Start Backend Server:**npm install**⏱️ Total Time: ~30-45 minutes**



```bash```

cd api

npm start1. **Set up MongoDB Atlas** (10 min) - Free cloud database

```

## ⚙️ Configuration2. **Deploy Backend to Render** (15 min) - Free API hosting

Backend will run on `http://localhost:4000`

3. **Deploy Frontend to Netlify** (10 min) - Free frontend hosting

**Terminal 2 - Start Frontend Server:**

### 1. Set Up MongoDB Atlas4. **Connect Everything** (5 min)

```bash

cd client

npm run dev

```1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)**📚 Full Step-by-Step Guides:**



Frontend will run on `http://localhost:5173`2. Create a new cluster (free tier M0 is sufficient)



### Access the Application3. Create a database user with username and password- **Quick Start**: [`docs/quick-start-cloud-deployment.md`](./docs/quick-start-cloud-deployment.md) - Fast 30-minute setup



Open your browser and navigate to:4. Whitelist your IP address (or use `0.0.0.0/0` for development)- **MongoDB Atlas**: [`docs/mongodb-atlas-setup.md`](./docs/mongodb-atlas-setup.md) - Detailed database setup

```

http://localhost:51735. Get your connection string from "Connect" → "Connect your application"- **Render Deployment**: [`docs/render-deployment-guide.md`](./docs/render-deployment-guide.md) - Complete hosting guide

```

- **Environment Variables**: [`docs/environment-variables-reference.md`](./docs/environment-variables-reference.md) - All config options

## 🚀 Deployment

### 2. Set Up Cloudinary

### Deploy Backend to Render

### Why Cloud Deployment?

1. **Push code to GitHub** (if not already done)

1. Go to [Cloudinary](https://cloudinary.com/)

2. **Go to [Render](https://render.com/)**

   - Sign up/Login with GitHub2. Sign up for a free account✅ **No computer needed** - Runs 24/7 in the cloud



3. **Create New Web Service**3. Go to Dashboard to find your credentials:✅ **Free forever** - Free tiers for everything

   - Click "New +" → "Web Service"

   - Connect your repository   - Cloud Name✅ **Accessible anywhere** - Share your live URL

   - Name: `hotel-booking-api` (or your preferred name)

   - **Root Directory**: `api`   - API Key✅ **Professional** - Perfect for portfolios

   - **Environment**: `Node`

   - **Build Command**: `npm install`   - API Secret✅ **Scalable** - Easy to upgrade when needed

   - **Start Command**: `npm start`



4. **Add Environment Variables** in Render dashboard:

   - Click "Environment" in the left sidebar### 3. Configure Backend Environment Variables## 📁 Project Structure

   - Add all variables from your `api/.env` file:

     ```

     PORT=4000

     NODE_ENV=productionCreate a `.env` file in the `api` folder:```

     DB_URL=your_mongodb_atlas_connection_string

     JWT_SECRET=your_generated_secretHotel-Booking-App-main/

     JWT_EXPIRY=7d

     COOKIE_TIME=7```bash├── api/                      # Backend (Express + MongoDB)

     SESSION_SECRET=your_generated_secret

     CLOUDINARY_NAME=your_cloudinary_namecd api│   ├── config/              # Database configuration

     CLOUDINARY_API_KEY=your_cloudinary_key

     CLOUDINARY_API_SECRET=your_cloudinary_secret```│   ├── controllers/         # Route controllers

     CLIENT_URL=https://your-app-name.netlify.app

     ```│   ├── middlewares/         # Auth & validation middlewares

   - **Important**: Update `CLIENT_URL` with your Netlify URL (you'll get this after frontend deployment)

   - Click "Save Changes"Create `api/.env` with the following content:│   ├── models/              # Mongoose schemas



5. **Deploy** - Render will automatically deploy│   ├── routes/              # API routes

   - Wait for build to complete (2-3 minutes)

   - Copy your API URL (e.g., `https://hotel-booking-api.onrender.com`)```env│   ├── utils/               # Helper functions



### Deploy Frontend to Netlify# Server Configuration│   ├── index.js             # Entry point



1. **Go to [Netlify](https://www.netlify.com/)**PORT=4000│   └── package.json         # Backend dependencies

   - Sign up/Login with GitHub

NODE_ENV=development│

2. **Import Project**

   - Click "Add new site" → "Import an existing project"├── client/                   # Frontend (React + Vite)

   - Connect your GitHub repository

   - Select your repository# Database - MongoDB Atlas│   ├── public/              # Static assets



3. **Configure Build Settings**DB_URL=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/hotel-booking-db?retryWrites=true&w=majority│   ├── src/

   - **Base directory**: `client`

   - **Build command**: `npm run build`│   │   ├── components/      # Reusable UI components

   - **Publish directory**: `client/dist`

# Authentication Secrets (Generate secure random strings)│   │   ├── pages/           # Page components

4. **Add Environment Variable**

   - Go to Site settings → Environment variablesJWT_SECRET=your_secure_jwt_secret_here│   │   ├── providers/       # Context providers

   - Add: `VITE_BASE_URL` = Your Render API URL

   - Example: `https://hotel-booking-api.onrender.com`JWT_EXPIRY=7d│   │   ├── utils/           # Helper functions

   - Click "Save"

SESSION_SECRET=your_secure_session_secret_here│   │   └── App.jsx          # Main app component

5. **Deploy** - Netlify will build and deploy

   - Wait for deployment (1-2 minutes)│   ├── package.json         # Frontend dependencies

   - Your app will be live at `https://your-app-name.netlify.app`

# Cloudinary Configuration│   └── vite.config.js       # Vite configuration

6. **Update Backend CORS**

   - Go back to Render dashboardCLOUDINARY_CLOUD_NAME=your_cloud_name│

   - Update `CLIENT_URL` environment variable with your Netlify URL

   - Click "Manual Deploy" → "Deploy latest commit"CLOUDINARY_API_KEY=your_api_key└── docs/                     # Documentation



## 🔧 TroubleshootingCLOUDINARY_API_SECRET=your_api_secret    ├── quick-start-cloud-deployment.md



### Common Deployment Issues    ├── mongodb-atlas-setup.md



#### 1. Render Build Fails with Dependency Error# Frontend URL (for CORS)    ├── render-deployment-guide.md



**Error:**CLIENT_URL=http://localhost:5173    └── environment-variables-reference.md

```

npm error ERESOLVE unable to resolve dependency tree``````

npm error peer cloudinary@"^1.21.0" from multer-storage-cloudinary@4.0.0

```



**Solution:****Important:** Replace the placeholders:## 🛠️ Tech Stack

This is already fixed in the latest version. The app uses `cloudinary@1.41.3` which is compatible with `multer-storage-cloudinary@4.0.0`. If you still see this error:

- `<username>` and `<password>` - Your MongoDB Atlas credentials

1. Ensure you have the latest code from GitHub

2. Check `api/package.json` shows `"cloudinary": "^1.41.3"`- `<cluster>` - Your MongoDB cluster address### Backend

3. In Render dashboard, click "Manual Deploy" → "Clear build cache & deploy"

- Generate secure secrets for `JWT_SECRET` and `SESSION_SECRET` (see below)- **Node.js** - Runtime environment

#### 2. MongoDB Connection Error

- Add your Cloudinary credentials- **Express** - Web framework

**Error:** `MongooseServerSelectionError: connection refused`

- **MongoDB** - Database (use Atlas for cloud)

**Solution:**

- Verify your MongoDB Atlas connection string in the `DB_URL` environment variable**Generate Secure Secrets:**- **Mongoose** - ODM for MongoDB

- Ensure your IP address is whitelisted in MongoDB Atlas (use `0.0.0.0/0` for all IPs)

- Check that your MongoDB username and password are correct- **JWT** - Authentication

- Ensure special characters in password are URL-encoded

Run this in Node.js to generate secure random secrets:- **Cloudinary** - Image hosting

#### 3. CORS Error in Browser

- **Multer** - File upload handling

**Error:** `Access to XMLHttpRequest blocked by CORS policy`

```javascript

**Solution:**

- Ensure `CLIENT_URL` in Render matches your Netlify URL exactly// Run in Node.js terminal### Frontend

- No trailing slashes in URLs

- After updating, redeploy the backend in Rendernode -e "console.log('JWT_SECRET=' + require('crypto').randomBytes(32).toString('hex'))"- **React 18** - UI library



#### 4. Images Not Uploadingnode -e "console.log('SESSION_SECRET=' + require('crypto').randomBytes(32).toString('hex'))"- **Vite** - Build tool



**Problem:** Cloudinary credentials incorrect```- **React Router** - Navigation



**Solution:**- **Axios** - HTTP client

- Verify all three Cloudinary environment variables in Render

- Check Cloudinary dashboard for correct values### 4. Configure Frontend Environment Variables- **Tailwind CSS** - Styling

- Ensure variable names match: `CLOUDINARY_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`

- **Radix UI** - Accessible components

#### 5. Frontend Shows "Network Error"

Create a `.env` file in the `client` folder:- **date-fns** - Date manipulation

**Problem:** Backend API URL is incorrect

- **Lucide React** - Icons

**Solution:**

- Check `VITE_BASE_URL` in Netlify environment variables```bash

- Ensure it points to your Render API URL (not localhost)

- Redeploy frontend after changing environment variablescd ../client## 🔒 Environment Variables



#### 6. API Spins Down (Render Free Tier)```



**Problem:** Free tier spins down after 15 minutes of inactivity### Required for Backend (API)



**Solution:**Create `client/.env` with the following content:

- This is expected behavior on Render's free tier

- First request after inactivity may take 30-60 seconds| Variable | Description | Example |

- Use [UptimeRobot](https://uptimerobot.com/) to ping API every 5 minutes (keeps it awake)

- Or upgrade to Render Starter plan ($7/month) for always-on service```env|----------|-------------|---------|



### Local Development IssuesVITE_BASE_URL=http://localhost:4000| `DB_URL` | MongoDB connection string | `mongodb+srv://...` |



#### 1. Port Already in Use```| `PORT` | Server port | `8000` |



**Error:** `Port 4000 is already in use`| `CLIENT_URL` | Frontend URL | `http://localhost:5173` |



**Solution:**## 🎯 Running the Application| `CLOUDINARY_NAME` | Cloudinary cloud name | `your_cloud_name` |

```bash

# Windows| `CLOUDINARY_API_KEY` | Cloudinary API key | `123456789` |

netstat -ano | findstr :4000

taskkill /PID <PID> /F### Development Mode| `CLOUDINARY_API_SECRET` | Cloudinary API secret | `your_secret` |



# Mac/Linux| `JWT_SECRET` | JWT signing secret | Generate with crypto |

lsof -ti:4000 | xargs kill

```**Terminal 1 - Start Backend Server:**| `SESSION_SECRET` | Session secret | Generate with crypto |



#### 2. Module Not Found



**Error:** `Cannot find module 'xyz'````bash### Required for Frontend (Client)



**Solution:**cd api

```bash

# Delete node_modules and reinstallnpm start| Variable | Description | Example |

rm -rf node_modules package-lock.json

npm install```|----------|-------------|---------|

```

| `VITE_API_URL` | Backend API URL | `http://localhost:8000` |

## 📁 Project Structure

Backend will run on `http://localhost:4000`

```

Hotel-Booking-App/**🔐 Generate Secrets:**

├── api/                          # Backend application

│   ├── config/**Terminal 2 - Start Frontend Server:**```bash

│   │   └── db.js                # Database connection

│   ├── controllers/             # Route controllersnode -e "console.log(require('crypto').randomBytes(32).toString('hex'))"

│   │   ├── bookingController.js

│   │   ├── placeController.js```bash```

│   │   └── userController.js

│   ├── middlewares/             # Custom middlewarecd client

│   │   └── user.js             # Authentication middleware

│   ├── models/                  # Mongoose modelsnpm run devSee [`docs/environment-variables-reference.md`](./docs/environment-variables-reference.md) for complete details.

│   │   ├── Booking.js

│   │   ├── Place.js```

│   │   └── User.js

│   ├── routes/                  # API routes## 📝 API Endpoints

│   │   ├── booking.js

│   │   ├── place.jsFrontend will run on `http://localhost:5173`

│   │   └── user.js

│   ├── utils/                   # Utility functions### Authentication

│   │   ├── cookieToken.js

│   │   └── customError.js### Access the Application- `POST /api/v1/user/register` - Register new user

│   ├── .env                     # Environment variables (not in git)

│   ├── .env.example            # Environment template- `POST /api/v1/user/login` - Login user

│   ├── .gitignore

│   ├── index.js                # Server entry pointOpen your browser and navigate to:- `POST /api/v1/user/logout` - Logout user

│   └── package.json

│```- `GET /api/v1/user/profile` - Get user profile

├── client/                      # Frontend application

│   ├── public/                 # Static assetshttp://localhost:5173

│   ├── src/

│   │   ├── components/         # React components```### Places

│   │   │   └── ui/            # UI components

│   │   ├── pages/             # Page components- `GET /api/v1/place` - Get all places

│   │   │   ├── IndexPage.jsx

│   │   │   ├── LoginPage.jsx## 📁 Project Structure- `GET /api/v1/place/:id` - Get single place

│   │   │   ├── RegisterPage.jsx

│   │   │   ├── PlacesPage.jsx- `POST /api/v1/place` - Create new place

│   │   │   ├── PlacePage.jsx

│   │   │   ├── BookingsPage.jsx```- `PUT /api/v1/place/:id` - Update place

│   │   │   └── ProfilePage.jsx

│   │   ├── providers/         # Context providersHotel-Booking-App/- `DELETE /api/v1/place/:id` - Delete place

│   │   ├── styles/            # CSS files

│   │   ├── utils/             # Utility functions├── api/                          # Backend application

│   │   ├── App.jsx            # Main app component

│   │   └── main.jsx           # Entry point│   ├── config/### Bookings

│   ├── .env                    # Environment variables (not in git)

│   ├── .gitignore│   │   └── db.js                # Database connection- `GET /api/v1/booking` - Get user bookings

│   ├── index.html

│   ├── package.json│   ├── controllers/             # Route controllers- `GET /api/v1/booking/:id` - Get single booking

│   └── vite.config.js

││   │   ├── bookingController.js- `POST /api/v1/booking` - Create booking

├── .gitignore

└── README.md│   │   ├── placeController.js- `DELETE /api/v1/booking/:id` - Cancel booking

```

│   │   └── userController.js

## 🔌 API Endpoints

│   ├── middlewares/             # Custom middleware## 🧪 Testing

### Authentication

- `POST /api/user/register` - Register new user│   │   └── user.js             # Authentication middleware

- `POST /api/user/login` - User login

- `POST /api/user/logout` - User logout│   ├── models/                  # Mongoose modelsRun the backend:

- `GET /api/user/profile` - Get user profile

│   │   ├── Booking.js```bash

### Places (Properties)

- `GET /api/place/all` - Get all places│   │   ├── Place.jscd api

- `GET /api/place/:id` - Get place by ID

- `POST /api/place/create` - Create new place (authenticated)│   │   └── User.jsnpm start

- `PUT /api/place/update/:id` - Update place (authenticated)

- `DELETE /api/place/delete/:id` - Delete place (authenticated)│   ├── routes/                  # API routes```

- `GET /api/place/user-places` - Get user's places (authenticated)

│   │   ├── booking.js

### Bookings

- `GET /api/booking/all` - Get all bookings│   │   ├── place.jsRun the frontend:

- `GET /api/booking/:id` - Get booking by ID

- `POST /api/booking/create` - Create new booking (authenticated)│   │   └── user.js```bash

- `GET /api/booking/user-bookings` - Get user's bookings (authenticated)

│   ├── utils/                   # Utility functionscd client

## 🔒 Security Best Practices

│   │   ├── cookieToken.jsnpm run dev

1. **Environment Variables**

   - Never commit `.env` files to version control│   │   └── customError.js```

   - Use `.env.example` as a template

   - Generate strong random secrets for JWT and sessions│   ├── .env                     # Environment variables (not in git)



2. **Database**│   ├── .env.example            # Environment template## 🐛 Troubleshooting

   - Use strong passwords for MongoDB users

   - Restrict IP addresses in MongoDB Atlas (production)│   ├── .gitignore

   - Regularly backup your database

│   ├── index.js                # Server entry point### Cannot connect to database

3. **Authentication**

   - Passwords are hashed with bcrypt│   └── package.json

   - JWT tokens expire after 7 days

   - HTTP-only cookies for secure token storage│**Problem**: Local MongoDB not running or connection refused



4. **Production**├── client/                      # Frontend application

   - Set `NODE_ENV=production`

   - Enable HTTPS (automatically on Render/Netlify)│   ├── public/                 # Static assets**Solution**: Switch to MongoDB Atlas (cloud database)

   - Regular security updates for dependencies

│   ├── src/- Follow: [`docs/mongodb-atlas-setup.md`](./docs/mongodb-atlas-setup.md)

## 🤝 Contributing

│   │   ├── components/         # React components

Contributions are welcome! Please follow these steps:

│   │   │   └── ui/            # UI components### CORS errors

1. Fork the repository

2. Create a new branch (`git checkout -b feature/amazing-feature`)│   │   ├── pages/             # Page components

3. Commit your changes (`git commit -m 'Add some amazing feature'`)

4. Push to the branch (`git push origin feature/amazing-feature`)│   │   │   ├── IndexPage.jsx**Problem**: Frontend can't communicate with backend

5. Open a Pull Request

│   │   │   ├── LoginPage.jsx

## 📄 License

│   │   │   ├── RegisterPage.jsx**Solution**: 

This project is open source and available under the [MIT License](LICENSE).

│   │   │   ├── PlacesPage.jsx- Ensure `CLIENT_URL` in backend matches your frontend URL exactly

## 👤 Author

│   │   │   ├── PlacePage.jsx- No trailing slashes in URLs

**Sai Chaithanya**

- GitHub: [@saichaithanya0705](https://github.com/saichaithanya0705)│   │   │   ├── BookingsPage.jsx



## 🙏 Acknowledgments│   │   │   └── ProfilePage.jsx### Images not uploading



- MongoDB Atlas for database hosting│   │   ├── providers/         # Context providers

- Cloudinary for image hosting

- Render and Netlify for deployment platforms│   │   ├── styles/            # CSS files**Problem**: Cloudinary credentials incorrect

- All contributors who help improve this project

│   │   ├── utils/             # Utility functions

## 📞 Support

│   │   ├── App.jsx            # Main app component**Solution**:

If you encounter any issues or have questions:

│   │   └── main.jsx           # Entry point- Verify all three Cloudinary environment variables

1. Check the [Troubleshooting](#troubleshooting) section above

2. Check existing [Issues](https://github.com/saichaithanya0705/Hotel-Booking-App/issues)│   ├── .env                    # Environment variables (not in git)- Check Cloudinary dashboard for correct values

3. Create a new issue with detailed information

4. Provide error messages and steps to reproduce│   ├── .gitignore



---│   ├── index.html### API spinning down (Render deployment)



**Happy Coding! 🚀**│   ├── package.json



Made with ❤️ by [Sai Chaithanya](https://github.com/saichaithanya0705)│   └── vite.config.js**Problem**: Free tier spins down after 15 minutes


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

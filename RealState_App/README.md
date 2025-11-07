# 🏠 Real Estate Mobile Application

A complete full-stack real estate application built with React Native (Expo) and Node.js/Express backend, featuring property browsing, search, filtering, and interactive maps.

## 📋 Table of Contents

- [Features](#features)
- [Screenshots](#screenshots)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Installation](#installation)
- [Configuration](#configuration)
- [Running the Application](#running-the-application)
- [API Endpoints](#api-endpoints)
- [Database Schema](#database-schema)

---

## ✨ Features

### Frontend (Mobile App)
- 📱 **React Native** with **Expo SDK 54**
- 🔐 **Authentication System**
  - Email/Password sign-in and sign-up
  - JWT token-based authentication
  - Secure password hashing (bcrypt)
  - Persistent login with AsyncStorage
- 🗺️ **Interactive Maps**
  - Property locations displayed on Google Maps
  - GPS coordinates for each unit
  - Map markers with property details
- 🔍 **Search & Filtering**
  - Filter by developer
  - Filter by zone (location)
  - Filter by property type, price, bedrooms
  - Search by unit number or project name
- 🏘️ **Property Browsing**
  - List view of all properties
  - Detailed property information
  - High-quality property images
  - Property features and amenities
- 📑 **Tab Navigation**
  - Properties tab (browse all units)
  - Explore tab (search & filter)
  - Profile tab (user settings)

### Backend (API Server)
- 🚀 **Node.js & Express.js**
- 🗄️ **MongoDB Atlas** (cloud database)
- 🔒 **Secure Authentication**
  - JWT token generation and verification
  - Password hashing with bcrypt (12 rounds)
- 📊 **RESTful API**
  - Full CRUD operations for all entities
  - Proper error handling and validation
  - Smart fallback to in-memory storage
- 🌐 **CORS enabled** for cross-origin requests

---

## 📸 Screenshots

### Authentication Screens

<div align="center">

| Sign In | Sign Up |
|---------|----------|
| ![Sign In Screen](./screenshots/signin.png) | ![Sign Up Screen](./screenshots/signup.png) |
| *Secure email/password authentication* | *Create new account with validation* |

</div>

### Main Features

<div align="center">

| Properties List | Property Details | Interactive Map |
|-----------------|------------------|------------------|
| ![Properties](./screenshots/properties.png) | ![Details](./screenshots/details.png) | ![Map](./screenshots/map.png) |
| *Browse all available properties* | *Detailed property information* | *GPS location with Google Maps* |

</div>

### Search & Filter

<div align="center">

| Explore Page | Filter Options | Search Results |
|--------------|----------------|----------------|
| ![Explore](./screenshots/explore.png) | ![Filters](./screenshots/filters.png) | ![Results](./screenshots/results.png) |
| *Search properties by criteria* | *Filter by developer, zone, price* | *Filtered results display* |

</div>

### Backend & Database

<div align="center">

| MongoDB Collections | Sample Property Data |
|---------------------|---------------------|
| ![Collections](./screenshots/mongodb-collections.png) | ![Data](./screenshots/mongodb-data.png) |
| *All collections in Atlas* | *Units with GPS coordinates* |

</div>

---

### 📝 How to Add Your Screenshots:

1. **Create screenshots** of your running app
2. **Save them** in the `screenshots/` folder with these exact names:
   - `signin.png`, `signup.png`
   - `properties.png`, `details.png`, `map.png`
   - `explore.png`, `filters.png`, `results.png`
   - `mongodb-collections.png`, `mongodb-data.png`
3. **They will automatically appear** in this README!

> 💡 **Tip:** Use **Windows + Shift + S** to capture screenshots on Windows

---

## 🛠️ Tech Stack

### Frontend
- **React Native** - Mobile framework
- **Expo** - Development platform
- **TypeScript** - Type safety
- **Expo Router** - File-based navigation
- **NativeWind** - Tailwind CSS for React Native
- **React Native Maps** - Interactive maps with Google Maps
- **AsyncStorage** - Local data persistence
- **Context API** - State management

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB ODM
- **JWT** - JSON Web Tokens for authentication
- **bcryptjs** - Password hashing
- **dotenv** - Environment variables
- **CORS** - Cross-Origin Resource Sharing

---

## 📁 Project Structure

```
Test_Realstate/
├── app/                          # Frontend (React Native)
│   ├── (auth)/                   # Authentication screens
│   │   ├── sign-in.tsx          # Sign-in page
│   │   └── sign-up.tsx          # Sign-up page
│   ├── (root)/                   # Main app (protected)
│   │   ├── (tabs)/              # Tab navigation
│   │   │   ├── index.tsx        # Properties list
│   │   │   ├── explore.tsx      # Search & filter
│   │   │   └── profile.tsx      # User profile
│   │   └── properties/
│   │       └── [id].tsx         # Property details with map
│   └── _layout.tsx              # Root layout
├── components/                   # Reusable components
│   ├── InputField.tsx           # Custom input field
│   ├── OAuth.tsx                # Google sign-in
│   └── CustomButton.tsx         # Custom button
├── contexts/                     # React Context
│   └── AuthContext.tsx          # Authentication context
├── lib/                          # Utilities
│   └── api.ts                   # API client
├── backend/                      # Backend (Node.js)
│   ├── models/                  # MongoDB models
│   │   ├── User.js              # User schema
│   │   ├── Developer.js         # Developer schema
│   │   ├── Zone.js              # Zone schema
│   │   ├── Project.js           # Project schema
│   │   └── Unit.js              # Unit schema
│   ├── routes/                  # API routes
│   │   ├── auth.js              # Authentication routes
│   │   ├── developers.js        # Developer CRUD
│   │   ├── zones.js             # Zone CRUD
│   │   ├── projects.js          # Project CRUD
│   │   └── units.js             # Unit CRUD
│   ├── server.js                # Express server
│   ├── seed.js                  # Database seeding script
│   └── .env                     # Environment variables
├── .env                          # Frontend env variables
└── package.json
```

---

## 🚀 Installation

### Prerequisites
- **Node.js** (v16 or higher)
- **npm** or **yarn**
- **MongoDB Atlas** account (free tier)
- **Expo CLI** (optional, for additional features)

### 1. Clone the Repository
```bash
cd "C:\Users\Dell 5570\OneDrive\Desktop\Test_Realstate"
```

### 2. Install Frontend Dependencies
```bash
npm install
```

### 3. Install Backend Dependencies
```bash
cd backend
npm install
cd ..
```

---

## ⚙️ Configuration

### 1. Backend Environment Variables

Create or update `backend/.env`:

```env
PORT=5000
JWT_SECRET=your_jwt_secret_key_here_change_this

# MongoDB Atlas Connection
MONGODB_URI=mongodb+srv://mohamedabdelazeam29_db_user:jNYuaeUsVuPK3fqv@realstatecluster.rpxihxw.mongodb.net/?appName=RealEstateCluster

NODE_ENV=development
```

### 2. Frontend Environment Variables

Update `.env` in the root directory:

```env
EXPO_PUBLIC_API_URL=http://192.168.1.5:5000/api
```

**Note:** Replace `192.168.1.5` with your machine's local IP address.

To find your IP:
```bash
ipconfig
```
Look for "IPv4 Address" under your active network adapter.

### 3. Seed the Database

Populate MongoDB with sample data:

```bash
cd backend
npm run seed
```

This creates:
- ✅ 1 User (muhamed@gmail.com / 12345678)
- ✅ 2 Developers (Emaar Properties, DAMAC Properties)
- ✅ 2 Zones (Downtown Dubai, Dubai Marina)
- ✅ 2 Projects (Burj Khalifa District, Marina Heights)
- ✅ 3 Units (properties with GPS coordinates)

---

## 🏃 Running the Application

### Start Backend Server

```bash
cd backend
npm start
```

You should see:
```
🚀 Server running on http://localhost:5000
📡 API available at http://localhost:5000/api
✅ MongoDB connected
```

### Start Frontend (Expo)

In a new terminal:

```bash
cd "C:\Users\Dell 5570\OneDrive\Desktop\Test_Realstate"
npx expo start
```

Choose your platform:
- Press `a` for Android
- Press `i` for iOS
- Press `w` for Web

---

## 📡 API Endpoints

### Authentication
```
POST   /api/auth/signup          # Create new user
POST   /api/auth/signin          # Sign in user
POST   /api/auth/google          # Google sign-in
GET    /api/auth/verify          # Verify JWT token
```

### Developers
```
GET    /api/developers           # Get all developers
GET    /api/developers/:id       # Get developer by ID
POST   /api/developers           # Create developer
PUT    /api/developers/:id       # Update developer
DELETE /api/developers/:id       # Delete developer
```

### Zones
```
GET    /api/zones                # Get all zones
GET    /api/zones/:id            # Get zone by ID
POST   /api/zones                # Create zone
PUT    /api/zones/:id            # Update zone
DELETE /api/zones/:id            # Delete zone
```

### Projects
```
GET    /api/projects             # Get all projects
GET    /api/projects/:id         # Get project by ID
POST   /api/projects             # Create project
PUT    /api/projects/:id         # Update project
DELETE /api/projects/:id         # Delete project
```

### Units (Properties)
```
GET    /api/units                # Get all units
GET    /api/units/:id            # Get unit by ID
POST   /api/units                # Create unit
PUT    /api/units/:id            # Update unit
DELETE /api/units/:id            # Delete unit
```

**Query Parameters for Units:**
- `projectId` - Filter by project
- `type` - Filter by type (Apartment, Penthouse, Villa, etc.)
- `status` - Filter by status (Available, Reserved, Sold)
- `minPrice` - Minimum price
- `maxPrice` - Maximum price
- `bedrooms` - Number of bedrooms
- `search` - Search by unit number or project name

---

## 🗄️ Database Schema

### Users Collection
```javascript
{
  _id: ObjectId,
  name: String,
  email: String (unique, lowercase),
  password: String (hashed),
  picture: String,
  provider: String (email/google),
  createdAt: Date,
  updatedAt: Date
}
```

### Developers Collection
```javascript
{
  _id: ObjectId,
  name: String,
  description: String,
  email: String,
  phone: String,
  website: String,
  logo: String (URL),
  established: String,
  totalProjects: Number,
  createdAt: Date,
  updatedAt: Date
}
```

### Zones Collection
```javascript
{
  _id: ObjectId,
  name: String,
  description: String,
  city: String,
  country: String,
  area: String,
  postalCode: String,
  coordinates: {
    latitude: Number,
    longitude: Number
  },
  features: [String],
  createdAt: Date,
  updatedAt: Date
}
```

### Projects Collection
```javascript
{
  _id: ObjectId,
  name: String,
  description: String,
  developer: ObjectId (ref: Developer),
  developerName: String,
  zone: ObjectId (ref: Zone),
  zoneName: String,
  status: String (Planning/Under Construction/Completed/On Hold),
  startDate: String,
  completionDate: String,
  totalUnits: Number,
  availableUnits: Number,
  priceRange: {
    min: Number,
    max: Number
  },
  amenities: [String],
  images: [String],
  createdAt: Date,
  updatedAt: Date
}
```

### Units Collection
```javascript
{
  _id: ObjectId,
  project: ObjectId (ref: Project),
  projectName: String,
  unitNumber: String,
  type: String (Apartment/Penthouse/Villa/Townhouse/Studio/Office/Shop),
  bedrooms: Number,
  bathrooms: Number,
  area: Number (square feet),
  price: Number,
  status: String (Available/Reserved/Sold/Under Offer),
  floor: Number,
  view: String,
  location: {
    latitude: Number,
    longitude: Number
  },
  features: [String],
  images: [String],
  createdAt: Date,
  updatedAt: Date
}
```

---

## 🔐 Default User Credentials

After seeding the database, use these credentials to sign in:

```
Email: muhamed@gmail.com
Password: 12345678
```

---

## 🎯 Key Features Implementation

### 1. Authentication Flow
- User signs up → Password hashed with bcrypt
- JWT token generated and stored in AsyncStorage
- Token sent with each API request in Authorization header
- Token verified on protected routes

### 2. Property Location Display
- Each unit has GPS coordinates (latitude, longitude)
- Property details page shows interactive Google Map
- Map marker displays unit number and project name
- Users can view exact property location

### 3. Smart Data Storage
- Backend checks if MongoDB is connected
- If connected, uses MongoDB Atlas (persistent)
- If not connected, falls back to in-memory storage
- Automatic fallback ensures app always works

### 4. Search & Filter
- Real-time filtering by multiple criteria
- Combines filters (e.g., 2 bedrooms + Dubai Marina)
- Search by text (unit number or project name)
- Results update instantly

---

## 🐛 Troubleshooting

### Network Request Failed
- Make sure backend is running on port 5000
- Update `EXPO_PUBLIC_API_URL` with your local IP
- Check firewall settings

### MongoDB Connection Error
- Verify MongoDB Atlas connection string
- Check database user credentials
- Ensure network access is allowed (IP whitelist)

### Port Already in Use
```bash
# Find process using port 5000
netstat -ano | findstr :5000

# Kill the process (replace PID)
taskkill /PID <PID> /F
```

---

## 📝 Development Commands

### Backend
```bash
npm start              # Start production server
npm run dev            # Start development server (nodemon)
npm run seed           # Seed database with sample data
```

### Frontend
```bash
npx expo start         # Start Expo development server
npx expo start -c      # Start with cache cleared
npm run android        # Run on Android
npm run ios            # Run on iOS
npm run web            # Run on web browser
```

---

## 🌟 Future Enhancements

- [ ] Property favorites/bookmarks
- [ ] Advanced search filters (amenities, distance)
- [ ] Property comparison feature
- [ ] Virtual tours (360° images)
- [ ] Push notifications for new properties
- [ ] Chat with property agents
- [ ] Mortgage calculator
- [ ] Property viewing scheduling
- [ ] Admin dashboard for property management
- [ ] Multi-language support (Arabic/English)

---

## 📄 License

This project is for educational and demonstration purposes.

---

## 👨‍💻 Developer

Created by: Muhammad
Email: muhamed@gmail.com

---

## 🙏 Acknowledgments

- **Expo** - For the amazing React Native development platform
- **MongoDB Atlas** - For free cloud database hosting
- **Unsplash** - For high-quality property images
- **React Native Maps** - For interactive map integration

---

**Happy Coding! 🚀**

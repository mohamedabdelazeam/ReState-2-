# Setup Instructions - Node.js Backend

## Backend Setup

1. **Navigate to backend folder:**
```bash
cd backend
```

2. **Install dependencies:**
```bash
npm install
```

3. **Create `.env` file:**
```bash
cp .env.example .env
```

4. **Update `.env` file:**
```
PORT=5000
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
```

5. **Start the backend server:**
```bash
# Development mode (with auto-reload)
npm run dev

# Or production mode
npm start
```

The backend will run on `http://localhost:5000`

## Frontend Setup

1. **Install expo-secure-store:**
```bash
npx expo install expo-secure-store
```

2. **Create `.env` file in root directory:**
```
EXPO_PUBLIC_API_URL=http://localhost:5000/api
```

3. **For Android/iOS, update the API URL:**
   - Android Emulator: `http://10.0.2.2:5000/api`
   - iOS Simulator: `http://localhost:5000/api`
   - Physical Device: Use your computer's IP address: `http://YOUR_IP:5000/api`

4. **Start the frontend:**
```bash
npm start
```

## API Endpoints

### Authentication
- `POST /api/auth/google` - Google sign-in
- `POST /api/auth/signup` - User registration  
- `POST /api/auth/signin` - User login
- `GET /api/auth/verify` - Verify JWT token

### Properties
- `GET /api/properties` - Get all properties (with filters)
- `GET /api/properties/:id` - Get single property
- `POST /api/properties` - Create new property

### Users
- `GET /api/users/:id` - Get user profile
- `PUT /api/users/:id` - Update user profile

## Notes

- The backend currently uses in-memory storage (mock data)
- For production, connect to MongoDB or PostgreSQL
- Replace mock Google login with actual Google OAuth
- Add authentication middleware for protected routes


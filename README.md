# Micro Marketplace

A full-stack marketplace application with web, backend, and mobile support. Built with modern technologies and best practices.

## 🚀 Features

- **User Authentication**: Secure JWT-based authentication with bcrypt password hashing
- **Product Management**: Browse, search, and view product details
- **Favorites System**: Save and manage favorite products
- **Admin Dashboard**: CRUD operations for product management
- **Responsive Design**: Beautiful UI with Tailwind CSS v4 and Poppins font
- **Mobile App**: Native mobile experience with React Native and Expo
- **Real-time Search**: Search products with pagination
- **Security**: Helmet.js, CORS, rate limiting, and input validation

## 📁 Project Structure

```
.
├── backend/          # Node.js + Express + TypeScript + Prisma
├── frontend/         # React + TypeScript + Vite + Tailwind CSS
└── app/             # React Native + Expo Router (Mobile)
```

## 🛠️ Tech Stack

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Language**: TypeScript
- **Database**: PostgreSQL (Neon)
- **ORM**: Prisma
- **Authentication**: JWT + bcrypt
- **Validation**: Zod
- **Security**: Helmet.js, CORS, Rate Limiting
- **Logging**: Winston

### Frontend (Web)
- **Framework**: React 18
- **Language**: TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS v4
- **State Management**: Zustand
- **HTTP Client**: Axios
- **Routing**: React Router v6

### Mobile App
- **Framework**: React Native
- **Navigation**: Expo Router (file-based)
- **SDK**: Expo SDK 50
- **State Management**: Zustand
- **Storage**: AsyncStorage
- **UI**: React Native + Expo Linear Gradient

## 📋 Prerequisites

- Node.js 18+ and npm
- PostgreSQL database (or Neon account)
- Expo Go app (for mobile testing)

## 🔧 Installation

### 1. Clone the repository

```bash
git clone <repository-url>
cd micro-marketplace
```

### 2. Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Update .env with your database credentials
# DATABASE_URL="postgresql://user:password@localhost:5432/marketplace"
# JWT_SECRET="your-secret-key"

# Run Prisma migrations
npx prisma migrate dev

# Seed the database with sample products
npm run seed

# Start development server
npm run dev
```

Backend will run on `http://localhost:3000`

### 3. Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Update .env if needed
# VITE_API_URL=http://localhost:3000/api

# Start development server
npm run dev
```

Frontend will run on `http://localhost:5173`

### 4. Mobile App Setup

```bash
cd app

# Install dependencies
npm install

# Update API URL in app/config/api.ts
# Replace with your local IP address (not localhost)
# const API_URL = 'http://192.168.1.34:3000/api';

# Start Expo development server
npx expo start
```

Scan the QR code with Expo Go app to run on your device.

## 🔑 Test Accounts

The database is seeded with two test users:

```
Email: john@example.com
Password: password123

Email: jane@example.com
Password: password123
```

## 📱 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Products
- `GET /api/products` - Get all products (with search & pagination)
- `GET /api/products/:id` - Get product by ID
- `POST /api/products` - Create product (Admin)
- `PUT /api/products/:id` - Update product (Admin)
- `DELETE /api/products/:id` - Delete product (Admin)

### Favorites
- `GET /api/products/favorites` - Get user's favorites
- `POST /api/products/favorites` - Add to favorites
- `DELETE /api/products/:id/favorite` - Remove from favorites
- `DELETE /api/products/favorites/:productId` - Remove from favorites (alternate)

## 🎨 Features Overview

### Web Application
- Login/Register with form validation
- Product listing with search and pagination
- Product detail page with favorite toggle
- Favorites page to view saved products
- Admin dashboard for product management
- Persistent authentication (stays logged in after refresh)
- Beautiful gradient UI with smooth transitions

### Mobile Application
- Native mobile experience with Expo
- File-based routing with Expo Router
- Bottom tab navigation (Products, Favorites, Profile)
- Beautiful gradient designs:
  - Purple gradients for main screens
  - Red gradients for favorites
  - Green gradients for registration
- Real-time data from backend API
- JWT token management with AsyncStorage
- Smooth animations and transitions

## 🚀 Deployment

### Backend (Render)

1. Create a new Web Service on Render
2. Connect your repository
3. **IMPORTANT**: Configure these settings:
   - **Root Directory**: `backend` (This is critical!)
   - **Build Command**: `npm install && npm run build`
   - **Start Command**: `npm start`
   - **Environment Variables**:
     - `DATABASE_URL`: Your PostgreSQL connection string (use Internal URL)
     - `JWT_SECRET`: Your JWT secret key (generate with `openssl rand -base64 32`)
     - `NODE_ENV`: production

4. Create a PostgreSQL database on Render and link it
5. After deployment, run migrations in Render Shell:
   ```bash
   npx prisma migrate deploy
   npm run seed
   ```

**Note**: If you get "Cannot find module" error, make sure **Root Directory** is set to `backend` in Render settings.

See [RENDER_DEPLOYMENT.md](./RENDER_DEPLOYMENT.md) for detailed deployment guide.

### Frontend (Vercel/Netlify)

1. Create a new project
2. Connect your repository
3. Configure:
   - **Root Directory**: `frontend`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
   - **Environment Variables**:
     - `VITE_API_URL`: Your backend API URL

### Mobile App (Expo)

```bash
cd app

# Build for Android
eas build --platform android

# Build for iOS
eas build --platform ios
```

## 🔒 Security Features

- JWT-based authentication
- Password hashing with bcrypt
- Input validation with Zod
- CORS configuration
- Helmet.js security headers
- Rate limiting on API endpoints
- SQL injection prevention with Prisma
- XSS protection

## 📝 Environment Variables

### Backend (.env)
```env
DATABASE_URL="postgresql://user:password@host:5432/database"
JWT_SECRET="your-super-secret-jwt-key"
PORT=3000
NODE_ENV=development
```

### Frontend (.env)
```env
VITE_API_URL=http://localhost:3000/api
```

### Mobile App (app/config/api.ts)
```typescript
const API_URL = 'http://YOUR_LOCAL_IP:3000/api';
```

## 🐛 Troubleshooting

### Backend Issues

**Database connection error**
- Verify DATABASE_URL in .env
- Ensure PostgreSQL is running
- Run `npx prisma generate` and `npx prisma migrate dev`

**Port already in use**
- Change PORT in .env or kill the process using port 3000

### Frontend Issues

**API connection error**
- Verify VITE_API_URL in .env
- Ensure backend is running
- Check CORS configuration in backend

### Mobile App Issues

**Cannot connect to API**
- Use your local IP address, not localhost
- Ensure phone and computer are on same network
- Update CORS in backend to allow your IP

**Metro bundler errors**
- Clear cache: `npx expo start -c`
- Delete node_modules and reinstall
- Check Expo SDK compatibility

## 📚 Scripts

### Backend
```bash
npm run dev      # Start development server with nodemon
npm run build    # Build TypeScript to JavaScript
npm start        # Start production server
npm run seed     # Seed database with sample data
npm run studio   # Open Prisma Studio
```

### Frontend
```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
```

### Mobile App
```bash
npx expo start   # Start Expo development server
npx expo start -c # Start with cache cleared
```

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the ISC License.

## 👥 Authors

Built with ❤️ by the development team

## 🙏 Acknowledgments

- Product data from [DummyJSON API](https://dummyjson.com/)
- Icons from [Heroicons](https://heroicons.com/)
- Fonts from [Google Fonts](https://fonts.google.com/)

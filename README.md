# Full-Stack Todo List Application

A modern full-stack application built with Node.js/Express backend and React/Vite frontend.

## 🏗️ Project Structure

```
Todo List/
├── backend/          # Node.js + Express API
│   ├── src/
│   │   ├── models/        # Mongoose models
│   │   ├── controllers/   # Request handlers
│   │   ├── services/      # Business logic
│   │   ├── middleware/    # Custom middleware
│   │   ├── routes/        # API routes
│   │   └── config/        # Configuration
│   ├── server.js          # Entry point
│   └── package.json
│
└── frontend/         # React + Vite
    ├── src/
    │   ├── components/    # React components
    │   ├── hooks/         # Custom hooks
    │   ├── lib/           # Utilities
    │   └── pages/         # Page components
    └── package.json
```

## 🚀 Tech Stack

### Backend

- **Node.js** + **Express.js** - Server framework
- **MongoDB** + **Mongoose** - Database
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **express-validator** - Input validation
- **helmet** - Security headers
- **cors** - CORS middleware

### Frontend

- **React** - UI library
- **Vite** - Build tool
- **TailwindCSS** (@tailwindcss/vite) - Styling
- **shadcn/ui** - Component library
- **TanStack Query** - Data fetching
- **Axios** - HTTP client
- **React Router DOM** - Routing

## 📋 Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or MongoDB Atlas)
- npm or yarn

## 🛠️ Setup Instructions

### 1. Clone and Install

```bash
# Navigate to project directory
cd "Todo List"

# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

### 2. Configure Environment Variables

**Backend** (`.env` in `backend/` directory):

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/todolist
JWT_SECRET=your_jwt_secret_key_change_this_in_production
NODE_ENV=development
```

**Frontend** (`.env` in `frontend/` directory):

```env
VITE_API_URL=http://localhost:5000/api
```

### 3. Start MongoDB

Make sure MongoDB is running on your system.

### 4. Run the Application

**Terminal 1 - Backend:**

```bash
cd backend
npm run dev
```

The backend will run on `http://localhost:5000`

**Terminal 2 - Frontend:**

```bash
cd frontend
npm run dev
```

The frontend will run on `http://localhost:5173`

## 📡 API Endpoints

### Authentication

- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (Protected)

### Todos

- `GET /api/todos` - Get all todos (Protected)
- `POST /api/todos` - Create todo (Protected)
- `GET /api/todos/:id` - Get single todo (Protected)
- `PUT /api/todos/:id` - Update todo (Protected)
- `DELETE /api/todos/:id` - Delete todo (Protected)
- `GET /api/todos/stats` - Get statistics (Protected)

## 🎯 Features

### Backend Features

- ✅ MVC Architecture (Model-Controller-Service)
- ✅ JWT Authentication
- ✅ Input validation with express-validator
- ✅ Error handling middleware
- ✅ Security best practices (helmet, cors)
- ✅ MongoDB with Mongoose ODM
- ✅ Password hashing with bcrypt

### Frontend Features

- ✅ Modern React with Hooks
- ✅ TailwindCSS with new Vite plugin
- ✅ shadcn/ui components ready
- ✅ TanStack Query for data management
- ✅ Axios interceptors for auth
- ✅ Beautiful, responsive UI
- ✅ Dark mode support ready
- ✅ Custom hooks for reusability

## 📖 Documentation

- [Backend README](./backend/README.md) - Detailed backend documentation
- [Frontend README](./frontend/README.md) - Detailed frontend documentation

## 🏃 Quick Start

1. Make sure MongoDB is running
2. Start backend: `cd backend && npm run dev`
3. Start frontend: `cd frontend && npm run dev`
4. Open `http://localhost:5173` in your browser
5. The app is ready to use!

## 🔐 Authentication Flow

1. Register a new account at `/register`
2. Login with your credentials
3. JWT token is stored in localStorage
4. Token is automatically sent with each API request
5. Access protected routes and features

## 🎨 Customization

### Adding shadcn/ui Components

```bash
cd frontend
npx shadcn@latest add button
npx shadcn@latest add card
npx shadcn@latest add dialog
```

### Modifying Backend Models

Edit files in `backend/src/models/` and the corresponding services/controllers.

### Styling

TailwindCSS classes are used throughout. Modify `frontend/src/index.css` for global styles.

## 📝 License

This project is open source and available under the MIT License.

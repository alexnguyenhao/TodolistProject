# Backend API - Todo List

## 📁 Project Structure (MVC Architecture)

```
backend/
├── src/
│   ├── models/          # Database models (Mongoose schemas)
│   ├── controllers/     # Request handlers
│   ├── services/        # Business logic layer
│   ├── middleware/      # Custom middleware
│   ├── routes/          # API routes
│   ├── config/          # Configuration files
│   └── utils/           # Utility functions
├── server.js            # Entry point
├── .env                 # Environment variables
└── package.json
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or MongoDB Atlas)

### Installation

1. Install dependencies:

```bash
npm install
```

2. Configure environment variables:
   Edit `.env` file with your settings:

```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/todolist
JWT_SECRET=your_jwt_secret_key_change_this_in_production
NODE_ENV=development
```

3. Start MongoDB (if running locally)

4. Run the server:

```bash
# Development mode (with nodemon)
npm run dev

# Production mode
npm start
```

## 📡 API Endpoints

### Authentication

- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (Protected)

### Todos

- `POST /api/todos` - Create todo (Protected)
- `GET /api/todos` - Get all todos (Protected)
- `GET /api/todos/:id` - Get single todo (Protected)
- `PUT /api/todos/:id` - Update todo (Protected)
- `DELETE /api/todos/:id` - Delete todo (Protected)
- `GET /api/todos/stats` - Get todo statistics (Protected)

### Query Parameters for GET /api/todos

- `status` - Filter by status (pending, in-progress, completed)
- `priority` - Filter by priority (low, medium, high)

## 🔐 Authentication

Protected routes require a JWT token in the Authorization header:

```
Authorization: Bearer <your_jwt_token>
```

## 🛠️ Tech Stack

- **Express.js** - Web framework
- **Mongoose** - MongoDB ODM
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **express-validator** - Input validation
- **helmet** - Security headers
- **cors** - CORS middleware
- **morgan** - Request logging

## 📦 Dependencies

All necessary packages are already installed:

- express
- mongoose
- dotenv
- cors
- helmet
- bcryptjs
- jsonwebtoken
- express-validator
- morgan
- nodemon (dev dependency)

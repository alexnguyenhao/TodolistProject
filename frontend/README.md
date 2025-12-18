# Frontend - Todo List React App

## 🚀 Built With

- **Vite** - Next generation frontend tooling
- **React** - JavaScript library for building user interfaces
- **TailwindCSS** - Utility-first CSS framework with @tailwindcss/vite plugin
- **shadcn/ui** - Re-usable component library
- **TanStack Query** - Powerful data synchronization for React
- **Axios** - HTTP client for API requests
- **React Router DOM** - Routing library for React

## 📁 Project Structure

```
frontend/
├── src/
│   ├── components/      # Reusable components
│   │   └── ui/          # shadcn/ui components
│   ├── hooks/           # Custom React hooks
│   │   ├── useTodos.js  # Todo operations hooks
│   │   └── useAuth.js   # Authentication hooks
│   ├── lib/             # Utility functions
│   │   ├── api.js       # Axios instance
│   │   └── utils.js     # Helper functions
│   ├── pages/           # Page components
│   ├── App.jsx          # Main app component
│   ├── main.jsx         # Entry point
│   └── index.css        # Global styles
├── vite.config.js       # Vite configuration
├── tailwind.config.js   # Tailwind configuration
├── components.json      # shadcn/ui configuration
└── package.json
```

## 🛠️ Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Environment Variables

Create a `.env` file in the frontend directory:

```
VITE_API_URL=http://localhost:5000/api
```

### 3. Run Development Server

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

### 4. Build for Production

```bash
npm run build
```

## 🎯 Features

- ✅ Modern UI with TailwindCSS
- ✅ Component library ready with shadcn/ui
- ✅ Efficient data fetching with TanStack Query
- ✅ Type-safe API calls with Axios
- ✅ Authentication with JWT tokens
- ✅ Automatic query invalidation and caching
- ✅ Dark mode support (ready to use)
- ✅ Path aliases (@/) for cleaner imports

## 📦 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🎨 TailwindCSS Configuration

The project uses the new **@tailwindcss/vite** plugin for faster builds and improved development experience. The configuration includes:

- Custom color variables for theming
- Dark mode support
- shadcn/ui compatible setup
- Custom border radius variables

## 🧩 Adding shadcn/ui Components

To add new shadcn/ui components:

```bash
npx shadcn@latest add button
npx shadcn@latest add card
npx shadcn@latest add input
# etc.
```

## 📡 API Integration

The app uses a configured Axios instance (`src/lib/api.js`) with:

- Automatic Bearer token injection
- Request/response interceptors
- Error handling
- Automatic redirect on 401 errors

## 🔄 TanStack Query

Custom hooks are provided for common operations:

### Todo Hooks (`src/hooks/useTodos.js`)

- `useTodos(filters)` - Fetch todos with optional filters
- `useCreateTodo()` - Create a new todo
- `useUpdateTodo()` - Update an existing todo
- `useDeleteTodo()` - Delete a todo
- `useTodoStats()` - Get todo statistics

### Auth Hooks (`src/hooks/useAuth.js`)

- `useRegister()` - Register new user
- `useLogin()` - Login user
- `useLogout()` - Logout user

## 🎨 UI Example

The default `App.jsx` includes a fully functional todo list with:

- Create new todos
- Filter by status (pending, in-progress, completed)
- Update todo status
- Delete todos
- Beautiful gradient background
- Responsive design
- Loading and error states

# Task Tracker - MERN Stack Application

A full-stack task management application built with MongoDB, Express, React, and Node.js.

## Project Structure

```
├── backend/                # Node.js + Express API
│   ├── config/            # Configuration files
│   ├── controllers/        # Business logic
│   ├── models/            # Mongoose schemas
│   ├── routes/            # API routes
│   └── server.js          # Express server
└── frontend/              # React + Vite
    ├── src/
    │   ├── components/    # React components
    │   ├── pages/         # Page components
    │   ├── services/      # API service
    │   └── styles.css     # Global styles
    └── vite.config.js     # Vite configuration
```

## Installation

### Backend Setup
```bash
cd backend
npm install
cp .env.example .env
# Update .env with your MongoDB URI and other variables
npm start  # For production
npm run dev  # For development
```

### Frontend Setup
```bash
cd frontend
npm install
cp .env.example .env
# Update .env with your API URL
npm run dev   # For development
npm run build # For production
```

## Environment Variables

### Backend (.env)
- `MONGO_URI` - MongoDB connection string (required)
- `PORT` - Server port (default: 5000)
- `NODE_ENV` - Environment (development/production)
- `CLIENT_URL` - Frontend URL for CORS (default: *)

### Frontend (.env)
- `VITE_API_URL` - Backend API URL (default: http://localhost:5000/api)

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/tasks` | Get all tasks |
| GET | `/api/tasks/:id` | Get task by ID |
| POST | `/api/tasks` | Create new task |
| PUT | `/api/tasks/:id` | Update task |
| DELETE | `/api/tasks/:id` | Delete task |
| GET | `/health` | Health check |

## Features

- ✅ Create, Read, Update, Delete tasks
- ✅ Search tasks by title
- ✅ Filter by status and priority
- ✅ Sort by multiple fields
- ✅ Responsive design
- ✅ Form validation
- ✅ Error handling
- ✅ Loading states

## Deployment

### Backend Deployment (Render)

1. Push code to GitHub
2. Connect repository to Render
3. Set environment variables in Render dashboard
4. Deploy from `render.json` configuration

### Frontend Deployment (Vercel)

1. Push code to GitHub
2. Connect repository to Vercel
3. Set environment variables: `VITE_API_URL`
4. Deploy automatically on push

## Code Quality

- Follows MERN best practices
- Implements MVC architecture
- Comprehensive error handling
- Input validation on frontend and backend
- Responsive CSS design
- Clean, maintainable code

## Development

```bash
# Start backend (from /backend)
npm run dev

# Start frontend (from /frontend)
npm run dev

# Build frontend
npm run build

# Preview build
npm run preview
```

## Technology Stack

**Backend:**
- Node.js + Express.js
- MongoDB + Mongoose
- CORS for cross-origin requests
- dotenv for environment variables

**Frontend:**
- React 18
- Vite
- Axios for API calls
- CSS3 for styling

## License

ISC

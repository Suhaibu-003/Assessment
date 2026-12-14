# DevTrack – Software Issue Tracking System

## Project Overview

DevTrack is a MERN stack-based Software Issue Tracking System designed to help development teams report, track, manage, and resolve software bugs efficiently.

The application provides a centralized platform where developers can create bug reports, monitor issue status, manage priorities, and collaborate through comments.

## Features

- User Registration and Login
- JWT-based Authentication
- Protected Routes
- Role-based Access Control
- Bug Creation and Management
- Bug Status and Priority Management
- Bug Assignment
- Comments on Bug Reports
- Search and Filter Functionality
- Dashboard with Bug Statistics
- Responsive User Interface

## Technology Stack

### Frontend
- React.js
- Vite
- JavaScript
- Bootstrap
- Axios
- React Router DOM
- Lucide React

### Backend
- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- JSON Web Token (JWT)
- bcryptjs

## User Roles

### Admin
- View and manage all bug reports.
- Assign bugs to developers.
- Manage bug assignments.

### Developer
- Register and log in.
- Create bug reports.
- View bug reports.
- Add comments.
- Manage bugs according to authorization rules.

### Reporter
- Manage bugs reported by their account, subject to backend authorization rules.

## Project Structure

```text
DevTrack/
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── package.json
│
├── screenshots/
├── README.md
└── .gitignore
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/Suhaibu-003/Assessment.git
cd DevTrack
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
CLIENT_URL=http://localhost:5173
```

Start the backend:

```bash
npm run dev
```

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
```

Create a `.env` file inside the frontend folder:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

Open the application:

http://localhost:5173/

## API Endpoints

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a user |
| POST | `/api/auth/login` | Login |

### Bug Management

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/bugs` | Get all bugs |
| POST | `/api/bugs` | Create a bug |
| GET | `/api/bugs/:id` | Get bug details |
| PUT | `/api/bugs/:id` | Update a bug |
| DELETE | `/api/bugs/:id` | Delete a bug |
| POST | `/api/bugs/:id/comments` | Add a comment |

*All bug endpoints require authentication. Additional assignment endpoints should be documented after verifying their actual implementation.*

## Testing

The following automated checks were executed during development:

- Backend tests: 8 passed, 0 failed.
- Frontend ESLint: Passed.
- Frontend production build: Passed.
- Backend startup and MongoDB connection: Passed.
- API smoke checks: Passed.
- Production dependency audit: 0 vulnerabilities reported.

Full end-to-end browser and database-backed testing is still pending.

## Security Considerations

- Passwords are hashed using bcryptjs.
- JWT authentication protects API routes.
- Backend authorization checks restrict bug updates and deletion.
- CORS is configured using the client origin.
- Environment variables are used for sensitive configuration.
- Never commit `.env` files or expose database credentials and JWT secrets.

## Future Enhancements

- Advanced reporting and analytics.
- Email notifications.
- Improved team collaboration.
- Extended automated integration testing.

## Author

**Developer:** Suhaibu U

**Project:** DevTrack – Software Issue Tracking System

**Technology:** MERN Stack

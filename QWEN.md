# Jamia-Tun-Noor University Management System

## Project Overview

This is a full-stack web application built for Jamia University that implements a comprehensive university management system. The project follows a Next.js frontend with a Node.js/Express backend, connected to MongoDB for data storage. It features role-based access control with three distinct user roles: Student, Teacher, and Admin.

### Architecture
- **Frontend**: Next.js 16.0.6 with React 19.2.0 and TypeScript
- **Backend**: Node.js with Express 5.1.0 framework
- **Database**: MongoDB with Mongoose ODM
- **Styling**: Tailwind CSS v4
- **Authentication**: JWT-based authentication with bcrypt password hashing

### Key Features
- User authentication and role management
- Department management system
- Course management system
- Course material distribution
- Student enrollment system
- Grade management system
- Role-based access control (Admin, Teacher, Student)

## Building and Running

### Prerequisites
- Node.js (v18 or higher recommended)
- MongoDB (local installation or cloud Atlas)
- npm, yarn, pnpm, or bun

### Setup Instructions

1. **Backend Setup**:
   ```bash
   cd backend
   npm install
   ```
   
2. **Frontend Setup**:
   ```bash
   cd frontend
   npm install
   ```
   
3. **Environment Configuration**:
   Create a `.env` file in the backend directory with the following:
   ```env
   MONGODB_URI="mongodb://localhost:27017/jamia"
   JWT_SECRET="your-super-secret-jwt-key"
   ```

4. **Running the Application**:
   - Start the backend server:
     ```bash
     cd backend
     npm start
     # or for development with auto-restart:
     nodemon server.js
     ```
   
   - In a separate terminal, start the frontend:
     ```bash
     cd frontend
     npm run dev
     ```

5. **Access the Application**:
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000 (default port)

### Available Scripts

#### Frontend Scripts
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm test` - Run Jest tests

#### Backend Scripts
- `npm start` - Start the server
- `npm test` - Run Jest tests

## Development Conventions

### Code Style
- TypeScript is used for type safety in frontend
- ESLint and Prettier for code formatting and linting
- Follow Next.js conventions for file structure and routing
- Use Mongoose for database modeling and validation

### Project Structure
```
Jamia-Tun-Noor/
├── backend/
│   ├── src/
│   │   ├── api/         # API route handlers
│   │   ├── config/      # Configuration files (database)
│   │   ├── middleware/  # Express middleware
│   │   ├── models/      # Mongoose models
│   │   └── services/    # Business logic services
│   └── server.js        # Entry point
├── frontend/
│   ├── app/            # Next.js app directory
│   └── package.json    # Frontend dependencies
├── specs/             # Specifications documents
├── history/           # Prompt history records
└── .specify/          # SpecKit Plus configuration
```

### Models
- **User.js**: Contains user schema with name, email, password, and role reference
- **Role.js**: Defines the three roles (Admin, Teacher, Student)
- **Department.js**: Department schema
- **Course.js**: Course schema
- **CourseMaterial.js**: Course materials schema
- **Enrollment.js**: Student enrollment schema
- **Grade.js**: Grade management schema

### API Endpoints
- `/api/users` - User management
- `/api/departments` - Department management
- `/api/courses` - Course management
- `/api/coursematerials` - Course materials
- `/api/grades` - Grade management
- `/api/enrollments` - Enrollment management

## Testing

Both frontend and backend include Jest for testing:
- Frontend: React component testing with React Testing Library
- Backend: API and business logic testing

## Security Considerations

The system implements:
- JWT-based authentication
- Password hashing with bcrypt
- Role-based access control
- TODO: Input validation, XSS protection, rate limiting (mentioned in app.js as future enhancements)

## Database Schema

The application uses MongoDB with the following main collections:
- `users` - User accounts with references to roles
- `roles` - Role definitions (Admin, Teacher, Student)
- `departments` - University departments
- `courses` - Academic courses
- `coursematerials` - Course materials and resources
- `enrollments` - Student enrollments in courses
- `grades` - Student grades for courses
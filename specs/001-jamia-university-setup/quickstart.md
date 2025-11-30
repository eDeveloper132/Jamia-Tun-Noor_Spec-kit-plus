# Quickstart: Jamia University Management System

This document provides comprehensive instructions on how to get the Jamia University Management System up and running for local development.

## Prerequisites

-   Node.js (LTS version)
-   npm (Node Package Manager, typically installed with Node.js)
-   MongoDB (running locally or accessible via a connection string)

## Installation

1.  **Clone the repository:**
    ```bash
    git clone <repository-url>
    cd <repository-directory>
    ```

2.  **Install dependencies for the backend:**
    Navigate to the `backend` directory and install its dependencies.
    ```bash
    cd backend
    npm install
    ```

3.  **Install dependencies for the frontend:**
    Navigate to the `frontend` directory and install its dependencies.
    ```bash
    cd ../frontend
    npm install
    ```

## Configuration

1.  **Backend Environment Variables:**
    Create a `.env` file in the `backend` directory. This file will store sensitive information and configurations for the backend.
    ```
    # Backend Environment Variables (backend/.env)
    MONGODB_URI=mongodb://localhost:27017/jamia_dev # Your MongoDB connection string
    JWT_SECRET=your_super_secret_jwt_key # A strong, unique secret for JWT
    PORT=5000 # Port for the backend API, defaults to 5000
    ```
    *Note: The `dotenv` package is used to load these variables. Ensure `dotenv.config()` is called at the entry point (e.g., in `server.js` or `app.js`).*

2.  **Frontend Environment Variables:**
    Create a `.env.local` file in the `frontend` directory. Next.js automatically loads these variables. Variables prefixed with `NEXT_PUBLIC_` will be exposed to the browser.
    ```
    # Frontend Environment Variables (frontend/.env.local)
    NEXT_PUBLIC_API_URL=http://localhost:5000/api # URL of your backend API
    ```

## Running the Application

1.  **Start the Backend Server:**
    Navigate to the `backend` directory and start the server.
    ```bash
    cd backend
    npm start
    ```
    The backend API will be available at `http://localhost:5000` (or the port specified in your `.env` file).

2.  **Start the Frontend Development Server:**
    Open a *new* terminal window, navigate to the `frontend` directory, and start the Next.js development server.
    ```bash
    cd frontend
    npm run dev
    ```
    The frontend application will be available at `http://localhost:3000`.

## Testing

1.  **Run Backend Tests:**
    Navigate to the `backend` directory.
    ```bash
    cd backend
    npm test
    ```

2.  **Run Frontend Tests:**
    Navigate to the `frontend` directory.
    ```bash
    cd frontend
    npm test
    ```
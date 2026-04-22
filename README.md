# Primetrade Backend Developer Assignment

This project contains a scalable REST API and a React frontend UI for Task Management with Role-Based Access.

## Technologies Used
- **Backend**: Node.js, Express, MongoDB (Mongoose), JWT Auth, Joi Validation, Swagger.
- **Frontend**: React (Vite.js), React Router, Axios, Custom CSS with Dark Theme Aesthetics.

## Project Setup

### 1. Backend Setup
1. Open a terminal and navigate to the backend folder:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Set up environment variables:
   Ensure `backend/.env` is configured properly. The default connects to local MongoDB:
   ```env
   NODE_ENV=development
   PORT=5000
   MONGO_URI=mongodb://localhost:27017/primetrade
   JWT_SECRET=your_jwt_secret_key
   ```
4. Start the server (Development mode):
   ```bash
   npm run dev
   ```

### 2. Frontend Setup
1. Open a new terminal and navigate to the frontend folder:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the dev server:
   ```bash
   npm run dev
   ```
The frontend should now run at `http://localhost:5173`. It is configured to proxy requests to `http://localhost:5000` automatically.

## API Documentation
The API is documented via Swagger. Once the backend server is running, visit:
👉 **[http://localhost:5000/api-docs](http://localhost:5000/api-docs)**

There you will find all endpoints, schemas, and a way to test them. Use the generated Bearer Token from registration/login to access protected routes.

## Core Features Implemented
✅ **Authentication:** JWT and Bcrypt used for robust User generation and password hashing.
✅ **Role-Based Access Control (RBAC):** "admin" can view, edit and delete ALL tasks; "user" can only interact with their own tasks.
✅ **CRUD APIs:** Full complete set of Create, Read, Update, Delete for Tasks.
✅ **Security:** `helmet` and `cors` are used on the backend. Input sanitization is done through Joi.
✅ **Database:** MongoDB via Mongoose. Schema setup securely with unique indices.

## Scalability Note
To scale this application for millions of users:
1. **Vertical/Horizontal Scaling:** Deploy node app via Docker on Kubernetes or ECS to support Auto-Scaling across multiple pods.
2. **Database Sharding:** Configure MongoDB Replica Sets and implement sharding on high-volume collections to distribute load across regions evenly.
3. **Caching (Redis):** Cache high traffic, read-heavy routes (e.g. GET `/api/v1/tasks`). Any `POST/PUT/DELETE` action would then invalidate the cached key to maintain state.
4. **Microservices:** If the application expands to involve Chat or complex billing features, separate the Auth/Users to one microservice and Tasks to another, communicating via gRPC or message queues completely independent of each other.
5. **Load Balancing:** Use NGINX, AWS ALB, or Cloudflare to act as a reverse proxy, distributing network HTTP traffic dynamically.

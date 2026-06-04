# TaskFlow

TaskFlow is a full-stack MERN Task Management Application with authentication and authorization. Users can register, login securely, and manage only their own tasks.

## Features

- User registration with name, email, phone number, and password
- Password hashing using bcryptjs
- Login with JWT authentication
- Protected task routes
- Add task
- View own tasks only
- Update full task
- Update only task status
- Delete task
- Clean responsive React UI
- Logout functionality

## Tech Stack

- MongoDB
- Express.js
- React.js
- Node.js
- JWT Authentication
- bcryptjs
- Mongoose
- Axios
- React Router DOM

## Backend API Routes

### Auth Routes


POST /api/auth/register
POST /api/auth/login


### Task Routes


POST   /api/tasks
GET    /api/tasks
PUT    /api/tasks/:id
PATCH  /api/tasks/:id/status
DELETE /api/tasks/:id



## Project Name

TaskFlow — Organize. Track. Complete.

## Live
https://task-flow-ten-kappa.vercel.app/
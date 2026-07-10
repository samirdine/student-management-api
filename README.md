# Student Management RESTful API

## Project Overview

This project is a RESTful API built with **Node.js**, **Express.js**, and **MongoDB**. It allows users to register, log in securely using JWT authentication, and manage student records through CRUD operations.

## Features

- User registration
- User login with JWT authentication
- Password hashing using bcrypt
- Create, Read, Update, and Delete students
- Protected API endpoints
- Input validation
- Error handling
- Swagger API documentation

## Technologies Used

- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- bcrypt
- dotenv
- Swagger (OpenAPI)
- Postman

## Installation

1. Clone the repository.
2. Install dependencies:

```bash
npm install
```

3. Create a `.env` file and add:

```env
PORT=3000
DB_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

4. Start the server:

```bash
npm run dev
```

## API Endpoints

### Authentication

- **POST** `/api/auth/register` - Register a new user
- **POST** `/api/auth/login` - Login and receive a JWT token

### Students

- **GET** `/api/students` - Get all students
- **GET** `/api/students/:id` - Get a student by ID
- **POST** `/api/students` - Create a new student
- **PUT** `/api/students/:id` - Update a student
- **DELETE** `/api/students/:id` - Delete a student

> All student endpoints require JWT authentication.

## API Documentation

Swagger documentation is available at:

```
http://localhost:3000/api-docs
```

## Testing

The API can be tested using Postman. First, register a user, then log in to obtain a JWT token. Include the token in the `Authorization` header as:

```
Bearer YOUR_TOKEN
```

## Author

Developed as a Student Management RESTful API project using Node.js, Express.js, and MongoDB.

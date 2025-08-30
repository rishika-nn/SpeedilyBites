# SpeedilyBites Backend API

This is the backend API for the SpeedilyBites food recommendation website, built with Node.js, Express, and MongoDB.

## Features

- **Restaurant Management**: CRUD operations for restaurants
- **User Authentication**: JWT-based user registration and login
- **Review System**: User reviews and ratings for restaurants
- **Search & Filtering**: Find restaurants by category, cuisine, and rating
- **Favorites System**: Users can save favorite restaurants
- **Admin Panel**: Admin-only operations for restaurant management

## API Endpoints

### Restaurants
- `GET /api/restaurants` - Get all restaurants
- `GET /api/restaurants/:id` - Get restaurant by ID
- `GET /api/restaurants/category/:category` - Get restaurants by category
- `POST /api/restaurants` - Create new restaurant (Admin)
- `PATCH /api/restaurants/:id` - Update restaurant (Admin)
- `DELETE /api/restaurants/:id` - Delete restaurant (Admin)

### Users
- `POST /api/users/register` - User registration
- `POST /api/users/login` - User login
- `GET /api/users/profile` - Get user profile
- `PATCH /api/users/profile` - Update user profile
- `POST /api/users/favorites/:restaurantId` - Toggle favorite restaurant
- `GET /api/users/favorites` - Get user favorites

### Reviews
- `GET /api/reviews/restaurant/:restaurantId` - Get restaurant reviews
- `GET /api/reviews/user` - Get user's reviews
- `POST /api/reviews` - Create new review
- `PATCH /api/reviews/:id` - Update review
- `DELETE /api/reviews/:id` - Delete review
- `POST /api/reviews/:id/helpful` - Mark review as helpful

## Installation

1. Install dependencies:
   ```bash
   npm install
   ```

2. Create `.env` file (copy from `env.example`):
   ```bash
   cp env.example .env
   ```

3. Update environment variables in `.env`:
   ```
   MONGODB_URI=mongodb://localhost:27017/speedilybites
   JWT_SECRET=your-secret-key
   PORT=5000
   ```

## Running the Server

### Development Mode
```bash
npm run dev
```

### Production Mode
```bash
npm start
```

### Seed Database
```bash
npm run seed
```

## Database Schema

### Restaurant
- name, category, description
- images, rating, totalReviews
- priceRange, cuisine, location
- isActive, timestamps

### User
- username, email, password
- firstName, lastName, profilePicture
- favorites, isAdmin, isActive
- timestamps

### Review
- user, restaurant, rating, comment
- foodQuality, service, ambiance
- isVerified, helpful, timestamps

## Authentication

The API uses JWT tokens for authentication. Include the token in the Authorization header:

```
Authorization: Bearer <your-jwt-token>
```

## Error Handling

All endpoints return appropriate HTTP status codes and error messages:

- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `500` - Internal Server Error

## CORS

The API is configured to accept requests from any origin during development. Configure CORS settings for production use.

## Security Features

- Password hashing with bcrypt
- JWT token authentication
- Input validation and sanitization
- Admin-only routes protection
- Rate limiting (can be added)

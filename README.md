# SpeedilyBites - Full-Stack MERN Food Recommendation Website

Welcome to SpeedilyBites, your go-to destination for discovering delicious food recommendations tailored just for you. This is a full-stack MERN (MongoDB, Express.js, React.js, Node.js) application offering a seamless experience from backend to frontend.

## 🚀 Features

### Frontend (React.js)
- **Rich User Interface**: Modern, responsive design with beautiful food imagery
- **Dynamic Content**: Explore restaurants and food categories
- **User Authentication**: Register, login, and manage profiles
- **Restaurant Reviews**: Rate and review your dining experiences
- **Favorites System**: Save and manage your favorite restaurants
- **Search & Filtering**: Find restaurants by category, cuisine, and rating
- **Responsive Design**: Optimized for all devices

### Backend (Node.js + Express.js)
- **RESTful API**: Well-structured endpoints for all functionality
- **User Management**: Secure authentication with JWT tokens
- **Restaurant Data**: Comprehensive restaurant information and management
- **Review System**: User-generated content with moderation
- **Database Integration**: MongoDB with Mongoose ODM
- **Security Features**: Password hashing, input validation, CORS

## 🏗️ Project Structure

```
speedilybites-fullstack/
├── frontend/                 # React.js application
│   ├── src/
│   │   ├── components/      # Reusable UI components
│   │   ├── pages/          # Page components
│   │   ├── styles/         # CSS styling
│   │   ├── assets/         # Images and static files
│   │   ├── App.js          # Main application component
│   │   └── index.js        # Application entry point
│   └── package.json
├── backend/                  # Node.js + Express.js API
│   ├── models/             # MongoDB schemas
│   ├── routes/             # API endpoints
│   ├── controllers/        # Business logic
│   ├── middleware/         # Authentication & validation
│   ├── server.js           # Express server
│   ├── seedData.js         # Database seeder
│   └── package.json
├── package.json             # Root package.json
└── README.md
```

## 🛠️ Technologies Used

### Frontend
- **React.js**: Frontend library for building user interfaces
- **React Router**: Client-side routing
- **CSS3**: Styling and responsive design
- **FontAwesome**: Icon library

### Backend
- **Node.js**: JavaScript runtime environment
- **Express.js**: Web application framework
- **MongoDB**: NoSQL database
- **Mongoose**: MongoDB object modeling
- **JWT**: JSON Web Token authentication
- **bcryptjs**: Password hashing
- **CORS**: Cross-origin resource sharing

## 📋 Prerequisites

Before running this application, make sure you have:

- **Node.js** (v14 or higher)
- **npm** or **yarn**
- **MongoDB** (local installation or MongoDB Atlas account)

## 🚀 Installation & Setup

### 1. Clone the Repository
```bash
git clone <repository-url>
cd speedilybites-fullstack
```

### 2. Install Dependencies
```bash
# Install all dependencies (frontend + backend)
npm run install-all

# Or install separately:
npm install                    # Root dependencies
cd backend && npm install     # Backend dependencies
cd ../frontend && npm install # Frontend dependencies
```

### 3. Environment Configuration
```bash
# Backend environment variables
cd backend
cp env.example .env
```

Edit `.env` file:
```env
MONGODB_URI=mongodb://localhost:27017/speedilybites
JWT_SECRET=your-super-secret-jwt-key-here
PORT=5000
NODE_ENV=development
```

### 4. Database Setup
```bash
# Start MongoDB (if running locally)
mongod

# Seed the database with initial data
npm run seed
```

### 5. Run the Application
```bash
# Run both frontend and backend concurrently
npm run dev

# Or run separately:
npm run server    # Backend only (port 5000)
npm run client    # Frontend only (port 3000)
```

## 🌐 API Endpoints

### Authentication
- `POST /api/users/register` - User registration
- `POST /api/users/login` - User login

### Restaurants
- `GET /api/restaurants` - Get all restaurants
- `GET /api/restaurants/:id` - Get restaurant by ID
- `GET /api/restaurants/category/:category` - Get by category

### Reviews
- `GET /api/reviews/restaurant/:id` - Get restaurant reviews
- `POST /api/reviews` - Create new review
- `PATCH /api/reviews/:id` - Update review

### User Management
- `GET /api/users/profile` - Get user profile
- `PATCH /api/users/profile` - Update profile
- `POST /api/users/favorites/:id` - Toggle favorite

## 🔐 Authentication

The application uses JWT tokens for authentication. Include the token in API requests:

```javascript
headers: {
  'Authorization': 'Bearer <your-jwt-token>',
  'Content-Type': 'application/json'
}
```

## 📱 Features in Detail

### Restaurant Discovery
- Browse restaurants by category (Fast Food, Desserts)
- View detailed information, images, and ratings
- Search and filter options

### User Experience
- Create accounts and manage profiles
- Rate and review restaurants
- Save favorite restaurants
- View personal review history

### Admin Features
- Manage restaurant information
- Moderate user reviews
- Update restaurant details

## 🚀 Deployment

### Frontend (React)
```bash
cd frontend
npm run build
```

### Backend (Node.js)
```bash
cd backend
npm start
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the ISC License.

## 🆘 Support

For support and questions:
- Create an issue in the repository
- Check the documentation
- Review the API endpoints

## 🔮 Future Enhancements

- **Real-time Features**: Live chat, notifications
- **Advanced Search**: Location-based, dietary preferences
- **Mobile App**: React Native version
- **Payment Integration**: Online ordering system
- **Analytics Dashboard**: Restaurant performance metrics

---

**SpeedilyBites** - Making food discovery faster and more delicious! 🍕🍦🍔

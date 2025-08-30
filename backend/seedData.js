const mongoose = require('mongoose');
const Restaurant = require('./models/Restaurant');
require('dotenv').config();

const restaurantData = [
  // Fast Food Restaurants
  {
    name: "Taco Bell",
    category: "Fast Food",
    description: "Mexican-inspired fast food chain known for tacos, burritos, and quesadillas",
    images: [
      "taco.jpg",
      "chickenTaco.jpg",
      "veggieTaco.jpg",
      "quesadilla.jpg"
    ],
    priceRange: "$$",
    cuisine: "Mexican",
    location: "Multiple locations",
    rating: 4.2,
    totalReviews: 1250
  },
  {
    name: "McDonald's",
    category: "Fast Food",
    description: "Global fast food chain serving burgers, fries, and breakfast items",
    images: [
      "mcDonalds.jpg",
      "mcd1.jpeg",
      "mcd2.jpeg",
      "mcd3.jpeg",
      "mcd4.jpeg",
      "mcd5.jpeg"
    ],
    priceRange: "$$",
    cuisine: "American",
    location: "Multiple locations",
    rating: 4.0,
    totalReviews: 2100
  },
  {
    name: "Domino's Pizza",
    category: "Fast Food",
    description: "International pizza delivery chain with a wide variety of pizzas and sides",
    images: [
      "dominos.jpg",
      "dominos1.jpeg",
      "dominos2.jpeg",
      "dominos3.jpeg",
      "dominos4.jpeg",
      "dominos5.jpeg"
    ],
    priceRange: "$$",
    cuisine: "Italian",
    location: "Multiple locations",
    rating: 4.3,
    totalReviews: 1800
  },
  {
    name: "Subway",
    category: "Fast Food",
    description: "Fresh sandwich chain offering customizable subs, wraps, and salads",
    images: [
      "subway.jpg",
      "sub1.jpeg",
      "sub2.jpeg",
      "sub3.jpeg",
      "sub4.jpeg",
      "sub5.jpeg"
    ],
    priceRange: "$$",
    cuisine: "American",
    location: "Multiple locations",
    rating: 4.1,
    totalReviews: 950
  },
  {
    name: "KFC",
    category: "Fast Food",
    description: "Global fried chicken chain with signature crispy chicken and sides",
    images: [
      "kfc.jpg",
      "kfc1.jpeg",
      "kfc2.jpeg",
      "kfc3.jpeg",
      "kfc4.jpeg",
      "kfc5.jpeg"
    ],
    priceRange: "$$",
    cuisine: "American",
    location: "Multiple locations",
    rating: 4.4,
    totalReviews: 1600
  },
  
  // Dessert Restaurants
  {
    name: "Corner House",
    category: "Desserts",
    description: "Iconic ice cream parlor serving classic sundaes and ice cream treats",
    images: [
      "cornerh.jpeg",
      "cornerh1.jpeg",
      "cornerh2.jpeg",
      "cornerh3.jpeg",
      "cornerh4.jpeg",
      "cornerh5.jpeg"
    ],
    priceRange: "$$",
    cuisine: "Desserts",
    location: "Bangalore",
    rating: 4.6,
    totalReviews: 800
  },
  {
    name: "Milano",
    category: "Desserts",
    description: "Premium ice cream brand with innovative flavors and gelato",
    images: [
      "milano.jpeg",
      "milano1.jpeg",
      "milano2.jpeg",
      "milano3.jpeg",
      "milano4.jpeg",
      "milano5.jpeg"
    ],
    priceRange: "$$$",
    cuisine: "Italian",
    location: "Multiple locations",
    rating: 4.5,
    totalReviews: 650
  },
  {
    name: "Belgian Waffle",
    category: "Desserts",
    description: "Specialized waffle house serving authentic Belgian waffles with toppings",
    images: [
      "belgianw.jpeg",
      "belgianw1.jpeg",
      "belgianw2.jpeg",
      "belgianw3.jpeg",
      "belgianw4.jpeg",
      "belgianw5.jpeg"
    ],
    priceRange: "$$",
    cuisine: "Belgian",
    location: "Multiple locations",
    rating: 4.3,
    totalReviews: 420
  },
  {
    name: "Polar Bear",
    category: "Desserts",
    description: "Ice cream chain known for unique flavors and creative combinations",
    images: [
      "polarb.jpeg",
      "polarb1.jpeg",
      "polarb2.jpeg",
      "polarb3.jpeg",
      "polarb4.jpeg",
      "polarb5.jpeg"
    ],
    priceRange: "$$",
    cuisine: "Desserts",
    location: "Multiple locations",
    rating: 4.2,
    totalReviews: 380
  },
  {
    name: "Baskin Robbins",
    category: "Desserts",
    description: "International ice cream chain with 31 flavors and ice cream cakes",
    images: [
      "baskinr.jpeg",
      "baskinr1.jpeg",
      "baskinr2.jpeg",
      "baskinr3.jpeg",
      "baskinr4.jpeg",
      "baskinr5.jpeg"
    ],
    priceRange: "$$",
    cuisine: "American",
    location: "Multiple locations",
    rating: 4.4,
    totalReviews: 1100
  }
];

const seedDatabase = async () => {
  try {
    // Connect to MongoDB
    const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/speedilybites';
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB');
    
    // Clear existing data
    await Restaurant.deleteMany({});
    console.log('Cleared existing restaurant data');
    
    // Insert new data
    const restaurants = await Restaurant.insertMany(restaurantData);
    console.log(`Inserted ${restaurants.length} restaurants`);
    
    console.log('Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

// Run seeder if called directly
if (require.main === module) {
  seedDatabase();
}

module.exports = { seedDatabase, restaurantData };

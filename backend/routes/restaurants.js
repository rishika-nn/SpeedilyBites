const express = require('express');
const router = express.Router();
const Restaurant = require('../models/Restaurant');

// Get all restaurants
router.get('/', async (req, res) => {
  try {
    const { category, search, sortBy = 'name' } = req.query;
    
    let query = { isActive: true };
    
    // Filter by category
    if (category) {
      query.category = category;
    }
    
    // Search functionality
    if (search) {
      query.$text = { $search: search };
    }
    
    let restaurants = Restaurant.find(query);
    
    // Sorting
    switch (sortBy) {
      case 'rating':
        restaurants = restaurants.sort({ rating: -1 });
        break;
      case 'name':
        restaurants = restaurants.sort({ name: 1 });
        break;
      case 'price':
        restaurants = restaurants.sort({ priceRange: 1 });
        break;
      default:
        restaurants = restaurants.sort({ name: 1 });
    }
    
    const result = await restaurants.exec();
    res.json(result);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get restaurant by ID
router.get('/:id', async (req, res) => {
  try {
    const restaurant = await Restaurant.findById(req.params.id);
    if (!restaurant) {
      return res.status(404).json({ message: 'Restaurant not found' });
    }
    res.json(restaurant);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Create new restaurant (Admin only)
router.post('/', async (req, res) => {
  try {
    const restaurant = new Restaurant(req.body);
    const newRestaurant = await restaurant.save();
    res.status(201).json(newRestaurant);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Update restaurant (Admin only)
router.patch('/:id', async (req, res) => {
  try {
    const restaurant = await Restaurant.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!restaurant) {
      return res.status(404).json({ message: 'Restaurant not found' });
    }
    res.json(restaurant);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Delete restaurant (Admin only)
router.delete('/:id', async (req, res) => {
  try {
    const restaurant = await Restaurant.findByIdAndDelete(req.params.id);
    if (!restaurant) {
      return res.status(404).json({ message: 'Restaurant not found' });
    }
    res.json({ message: 'Restaurant deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get restaurants by category
router.get('/category/:category', async (req, res) => {
  try {
    const restaurants = await Restaurant.find({ 
      category: req.params.category,
      isActive: true 
    }).sort({ name: 1 });
    res.json(restaurants);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;

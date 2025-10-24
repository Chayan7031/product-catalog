const mongoose = require('mongoose');
const Product = require('./models/Product');

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/productcatalog', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
}).then(() => {
  console.log('Connected to MongoDB');
  seedDB();
}).catch(err => {
  console.error('MongoDB connection error. Please make sure MongoDB is running.');
  console.error(err);
  process.exit(1);
});

// Sample product data
const sampleProducts = [
  {
    name: 'Smartphone XYZ Pro',
    description: 'Latest flagship smartphone with advanced camera system and all-day battery life.',
    price: 899.99,
    category: 'Electronics',
    brand: 'TechBrand',
    imageUrl: 'https://example.com/smartphone.jpg',
    inStock: true,
    quantity: 50,
    tags: ['smartphone', 'mobile', 'electronics']
  },
  {
    name: 'Wireless Bluetooth Headphones',
    description: 'Premium noise-cancelling headphones with 30-hour battery life.',
    price: 199.99,
    category: 'Electronics',
    brand: 'SoundMax',
    imageUrl: 'https://example.com/headphones.jpg',
    inStock: true,
    quantity: 100,
    tags: ['headphones', 'audio', 'wireless']
  },
  {
    name: 'Running Shoes Ultra',
    description: 'Lightweight running shoes with extra cushioning for maximum comfort.',
    price: 129.99,
    category: 'Sports',
    brand: 'RunFast',
    imageUrl: 'https://example.com/shoes.jpg',
    inStock: true,
    quantity: 75,
    tags: ['shoes', 'running', 'sports']
  },
  {
    name: 'Coffee Maker Deluxe',
    description: 'Programmable coffee maker with thermal carafe and built-in grinder.',
    price: 89.99,
    category: 'Home & Kitchen',
    brand: 'BrewMaster',
    imageUrl: 'https://example.com/coffeemaker.jpg',
    inStock: false,
    quantity: 0,
    tags: ['coffee', 'kitchen', 'appliance']
  },
  {
    name: 'Organic Cotton T-Shirt',
    description: 'Comfortable and eco-friendly t-shirt made from 100% organic cotton.',
    price: 24.99,
    category: 'Clothing',
    brand: 'EcoWear',
    imageUrl: 'https://example.com/tshirt.jpg',
    inStock: true,
    quantity: 200,
    tags: ['clothing', 'cotton', 'eco-friendly']
  },
  {
    name: 'Fitness Tracker Watch',
    description: 'Water-resistant fitness tracker with heart rate monitor and sleep tracking.',
    price: 79.99,
    category: 'Electronics',
    brand: 'FitTech',
    imageUrl: 'https://example.com/fitnesswatch.jpg',
    inStock: true,
    quantity: 30,
    tags: ['watch', 'fitness', 'wearable']
  },
  {
    name: 'Professional Camera Kit',
    description: 'DSLR camera with 24MP sensor, 4K video recording, and interchangeable lenses.',
    price: 1299.99,
    category: 'Photography',
    brand: 'PhotoPro',
    imageUrl: 'https://example.com/camera.jpg',
    inStock: true,
    quantity: 15,
    tags: ['camera', 'photography', 'dslr']
  },
  {
    name: 'Gaming Laptop Pro',
    description: 'High-performance gaming laptop with RTX graphics and mechanical keyboard.',
    price: 1799.99,
    category: 'Computers',
    brand: 'GameMaster',
    imageUrl: 'https://example.com/laptop.jpg',
    inStock: true,
    quantity: 25,
    tags: ['laptop', 'gaming', 'computer']
  },
  {
    name: 'Yoga Mat Premium',
    description: 'Non-slip eco-friendly yoga mat with carrying strap and alignment markers.',
    price: 39.99,
    category: 'Sports',
    brand: 'ZenFit',
    imageUrl: 'https://example.com/yogamat.jpg',
    inStock: true,
    quantity: 120,
    tags: ['yoga', 'fitness', 'mat']
  },
  {
    name: 'Smart Home Hub',
    description: 'Central hub for controlling all your smart home devices with voice assistant.',
    price: 149.99,
    category: 'Smart Home',
    brand: 'HomeTech',
    imageUrl: 'https://example.com/smarthome.jpg',
    inStock: false,
    quantity: 0,
    tags: ['smart-home', 'iot', 'hub']
  }
];

// Seed the database
const seedDB = async () => {
  try {
    // Clear existing products
    await Product.deleteMany({});
    console.log('Cleared existing products');
    
    // Insert sample products
    await Product.insertMany(sampleProducts);
    console.log('Sample products inserted successfully');
    
    // Create text index for search functionality
    await Product.collection.createIndex({ name: "text", description: "text" });
    console.log('Text index created for search functionality');
    
    mongoose.connection.close();
    console.log('Database connection closed');
  } catch (error) {
    console.error('Error seeding database:', error);
    mongoose.connection.close();
    process.exit(1);
  }
};
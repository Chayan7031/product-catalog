// Mock product data for testing without MongoDB
const mockProducts = [
  {
    _id: '1',
    name: 'Smartphone XYZ Pro',
    description: 'Latest flagship smartphone with advanced camera system and all-day battery life.',
    price: 899.99,
    category: 'Electronics',
    brand: 'TechBrand',
    imageUrl: 'https://example.com/smartphone.jpg',
    inStock: true,
    quantity: 50,
    ratings: {
      average: 4.5,
      count: 120
    },
    tags: ['smartphone', 'mobile', 'electronics'],
    createdAt: new Date('2023-01-15'),
    updatedAt: new Date('2023-01-15')
  },
  {
    _id: '2',
    name: 'Wireless Bluetooth Headphones',
    description: 'Premium noise-cancelling headphones with 30-hour battery life.',
    price: 199.99,
    category: 'Electronics',
    brand: 'SoundMax',
    imageUrl: 'https://example.com/headphones.jpg',
    inStock: true,
    quantity: 100,
    ratings: {
      average: 4.2,
      count: 85
    },
    tags: ['headphones', 'audio', 'wireless'],
    createdAt: new Date('2023-02-20'),
    updatedAt: new Date('2023-02-20')
  },
  {
    _id: '3',
    name: 'Running Shoes Ultra',
    description: 'Lightweight running shoes with extra cushioning for maximum comfort.',
    price: 129.99,
    category: 'Sports',
    brand: 'RunFast',
    imageUrl: 'https://example.com/shoes.jpg',
    inStock: true,
    quantity: 75,
    ratings: {
      average: 4.7,
      count: 210
    },
    tags: ['shoes', 'running', 'sports'],
    createdAt: new Date('2023-03-10'),
    updatedAt: new Date('2023-03-10')
  },
  {
    _id: '4',
    name: 'Coffee Maker Deluxe',
    description: 'Programmable coffee maker with thermal carafe and built-in grinder.',
    price: 89.99,
    category: 'Home & Kitchen',
    brand: 'BrewMaster',
    imageUrl: 'https://example.com/coffeemaker.jpg',
    inStock: false,
    quantity: 0,
    ratings: {
      average: 4.0,
      count: 65
    },
    tags: ['coffee', 'kitchen', 'appliance'],
    createdAt: new Date('2023-04-05'),
    updatedAt: new Date('2023-04-05')
  },
  {
    _id: '5',
    name: 'Organic Cotton T-Shirt',
    description: 'Comfortable and eco-friendly t-shirt made from 100% organic cotton.',
    price: 24.99,
    category: 'Clothing',
    brand: 'EcoWear',
    imageUrl: 'https://example.com/tshirt.jpg',
    inStock: true,
    quantity: 200,
    ratings: {
      average: 4.3,
      count: 95
    },
    tags: ['clothing', 'cotton', 'eco-friendly'],
    createdAt: new Date('2023-05-12'),
    updatedAt: new Date('2023-05-12')
  },
  {
    _id: '6',
    name: 'Fitness Tracker Watch',
    description: 'Water-resistant fitness tracker with heart rate monitor and sleep tracking.',
    price: 79.99,
    category: 'Electronics',
    brand: 'FitTech',
    imageUrl: 'https://example.com/fitnesswatch.jpg',
    inStock: true,
    quantity: 30,
    ratings: {
      average: 4.1,
      count: 78
    },
    tags: ['watch', 'fitness', 'wearable'],
    createdAt: new Date('2023-06-18'),
    updatedAt: new Date('2023-06-18')
  },
  {
    _id: '7',
    name: 'Professional Camera Kit',
    description: 'DSLR camera with 24MP sensor, 4K video recording, and interchangeable lenses.',
    price: 1299.99,
    category: 'Photography',
    brand: 'PhotoPro',
    imageUrl: 'https://example.com/camera.jpg',
    inStock: true,
    quantity: 15,
    ratings: {
      average: 4.8,
      count: 42
    },
    tags: ['camera', 'photography', 'dslr'],
    createdAt: new Date('2023-07-22'),
    updatedAt: new Date('2023-07-22')
  },
  {
    _id: '8',
    name: 'Gaming Laptop Pro',
    description: 'High-performance gaming laptop with RTX graphics and mechanical keyboard.',
    price: 1799.99,
    category: 'Computers',
    brand: 'GameMaster',
    imageUrl: 'https://example.com/laptop.jpg',
    inStock: true,
    quantity: 25,
    ratings: {
      average: 4.6,
      count: 56
    },
    tags: ['laptop', 'gaming', 'computer'],
    createdAt: new Date('2023-08-30'),
    updatedAt: new Date('2023-08-30')
  },
  {
    _id: '9',
    name: 'Yoga Mat Premium',
    description: 'Non-slip eco-friendly yoga mat with carrying strap and alignment markers.',
    price: 39.99,
    category: 'Sports',
    brand: 'ZenFit',
    imageUrl: 'https://example.com/yogamat.jpg',
    inStock: true,
    quantity: 120,
    ratings: {
      average: 4.4,
      count: 112
    },
    tags: ['yoga', 'fitness', 'mat'],
    createdAt: new Date('2023-09-14'),
    updatedAt: new Date('2023-09-14')
  },
  {
    _id: '10',
    name: 'Smart Home Hub',
    description: 'Central hub for controlling all your smart home devices with voice assistant.',
    price: 149.99,
    category: 'Smart Home',
    brand: 'HomeTech',
    imageUrl: 'https://example.com/smarthome.jpg',
    inStock: false,
    quantity: 0,
    ratings: {
      average: 3.9,
      count: 38
    },
    tags: ['smart-home', 'iot', 'hub'],
    createdAt: new Date('2023-10-25'),
    updatedAt: new Date('2023-10-25')
  }
];

// Extract unique categories
const categories = [...new Set(mockProducts.map(product => product.category))];

module.exports = {
  mockProducts,
  categories
};
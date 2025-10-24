const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
require('dotenv').config();

const fs = require('fs');
const path = require('path');

let productRoutes;
let useMockData = false;

// Check if MongoDB routes exist
if (fs.existsSync(path.join(__dirname, 'routes', 'products.js'))) {
  try {
    productRoutes = require('./routes/products');
  } catch (error) {
    console.log('Error loading MongoDB routes, using mock routes');
    productRoutes = require('./routes/products-mock');
    useMockData = true;
  }
} else {
  console.log('MongoDB routes not found, using mock routes');
  productRoutes = require('./routes/products-mock');
  useMockData = true;
}

const app = express();
const PORT = process.env.PORT || 3000;

// Security middleware
app.use(helmet());
app.use(cors());

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // Limit each IP to 100 requests per windowMs
  message: 'Too many requests from this IP, please try again later.'
});
app.use(limiter);

// Serve static files
app.use(express.static('public'));

// Body parsing middleware
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// Health check endpoint
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'OK', message: 'Product Catalog API is running' });
});

// Routes
app.use('/api/products', productRoutes);

if (useMockData) {
  // Routes
  app.use('/api/products', productRoutes);
  
  // Start server directly in mock mode
  const server = app.listen(PORT, () => {
    console.log(`Server (mock mode) is running on port ${PORT}`);
    console.log('API endpoints are available but using mock data instead of MongoDB');
  });
  
  // Graceful shutdown for mock mode
  process.on('SIGINT', () => {
    server.close(() => {
      console.log('Server closed');
      process.exit(0);
    });
  });
} else {
  // Routes
  app.use('/api/products', productRoutes);
  
  // Connect to MongoDB
  mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/productcatalog', {
    useNewUrlParser: true,
    useUnifiedTopology: true,
    serverSelectionTimeoutMS: 5000, // Timeout after 5s instead of default 30s
  })
  .then(() => {
    console.log('Connected to MongoDB');
    const server = app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
    
    // Graceful shutdown
    process.on('SIGINT', () => {
      server.close(() => {
        console.log('Server closed');
        mongoose.connection.close(() => {
          console.log('MongoDB connection closed');
          process.exit(0);
        });
      });
    });
  })
  .catch((error) => {
    console.error('Database connection error:', error.message);
    console.log('Please make sure MongoDB is running on your system.');
    console.log('You can download MongoDB from: https://www.mongodb.com/try/download/community');
    process.exit(1);
  });
}

// Global error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Something went wrong!' });
});

// Serve index.html for all non-API routes (for SPA)
app.get('*', (req, res) => {
  if (!req.path.startsWith('/api/')) {
    res.sendFile(__dirname + '/public/index.html');
  } else {
    res.status(404).json({ message: 'Route not found' });
  }
});
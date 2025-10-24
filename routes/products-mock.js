const express = require('express');
const router = express.Router();
const { mockProducts, categories } = require('../mock-data');
// const { validateSearch } = require('../middleware/validation'); // Skip validation in mock mode

// Helper function to implement pagination
function paginate(array, page, limit) {
  const startIndex = (page - 1) * limit;
  const endIndex = page * limit;
  
  const paginatedResult = {};
  paginatedResult.total = array.length;
  paginatedResult.totalPages = Math.ceil(array.length / limit);
  paginatedResult.currentPage = page;
  paginatedResult.hasNextPage = endIndex < array.length;
  paginatedResult.hasPrevPage = startIndex > 0;
  
  paginatedResult.products = array.slice(startIndex, endIndex);
  
  return paginatedResult;
}

// Helper function to filter products
function filterProducts(products, query) {
  let filtered = [...products];
  
  // Text search
  if (query.q) {
    const searchTerm = query.q.toLowerCase();
    filtered = filtered.filter(product => 
      product.name.toLowerCase().includes(searchTerm) || 
      product.description.toLowerCase().includes(searchTerm)
    );
  }
  
  // Category filter
  if (query.category) {
    filtered = filtered.filter(product => product.category === query.category);
  }
  
  // Price range filter
  if (query.minPrice !== undefined) {
    filtered = filtered.filter(product => product.price >= parseFloat(query.minPrice));
  }
  
  if (query.maxPrice !== undefined) {
    filtered = filtered.filter(product => product.price <= parseFloat(query.maxPrice));
  }
  
  // Stock status filter
  if (query.inStock !== undefined) {
    const inStock = query.inStock === 'true';
    filtered = filtered.filter(product => product.inStock === inStock);
  }
  
  // Sorting
  const sortBy = query.sortBy || 'createdAt';
  const sortOrder = query.sortOrder || 'desc';
  
  filtered.sort((a, b) => {
    let valA, valB;
    
    if (sortBy === 'ratings.average') {
      valA = a.ratings.average;
      valB = b.ratings.average;
    } else {
      valA = a[sortBy];
      valB = b[sortBy];
    }
    
    if (sortOrder === 'asc') {
      return valA > valB ? 1 : valA < valB ? -1 : 0;
    } else {
      return valA < valB ? 1 : valA > valB ? -1 : 0;
    }
  });
  
  return filtered;
}

// GET /api/products - Get all products with search, filtering, and pagination
router.get('/', (req, res) => {
  try {
    const {
      q,
      category,
      minPrice,
      maxPrice,
      inStock,
      sortBy = 'createdAt',
      sortOrder = 'desc',
      page = 1,
      limit = 10
    } = req.query;
    
    // Filter products based on query parameters
    const filteredProducts = filterProducts(mockProducts, req.query);
    
    // Paginate results
    const paginatedResult = paginate(filteredProducts, parseInt(page), parseInt(limit));
    
    res.json({
      products: paginatedResult.products,
      pagination: {
        currentPage: paginatedResult.currentPage,
        totalPages: paginatedResult.totalPages,
        totalProducts: paginatedResult.total,
        hasNextPage: paginatedResult.hasNextPage,
        hasPrevPage: paginatedResult.hasPrevPage
      }
    });
  } catch (error) {
    console.error('Error fetching products:', error);
    res.status(500).json({ message: 'Error fetching products' });
  }
});

// GET /api/products/:id - Get a single product by ID
router.get('/:id', (req, res) => {
  try {
    const product = mockProducts.find(p => p._id === req.params.id);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }
    res.json(product);
  } catch (error) {
    console.error('Error fetching product:', error);
    res.status(500).json({ message: 'Error fetching product' });
  }
});

// POST /api/products - Create a new product
router.post('/', (req, res) => {
  try {
    // In a real implementation, we would validate the request body
    // For this mock, we'll just return a success response
    res.status(201).json({ message: 'Product created successfully (mock)' });
  } catch (error) {
    console.error('Error creating product:', error);
    res.status(500).json({ message: 'Error creating product' });
  }
});

// PUT /api/products/:id - Update a product
router.put('/:id', (req, res) => {
  try {
    const product = mockProducts.find(p => p._id === req.params.id);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }
    
    // In a real implementation, we would update the product
    // For this mock, we'll just return a success response
    res.json({ message: 'Product updated successfully (mock)' });
  } catch (error) {
    console.error('Error updating product:', error);
    res.status(500).json({ message: 'Error updating product' });
  }
});

// DELETE /api/products/:id - Delete a product
router.delete('/:id', (req, res) => {
  try {
    const productIndex = mockProducts.findIndex(p => p._id === req.params.id);
    if (productIndex === -1) {
      return res.status(404).json({ message: 'Product not found' });
    }
    
    // In a real implementation, we would delete the product
    // For this mock, we'll just return a success response
    res.json({ message: 'Product deleted successfully (mock)' });
  } catch (error) {
    console.error('Error deleting product:', error);
    res.status(500).json({ message: 'Error deleting product' });
  }
});

// GET /api/products/categories/list - Get all unique categories
router.get('/categories/list', (req, res) => {
  try {
    res.json({ categories });
  } catch (error) {
    console.error('Error fetching categories:', error);
    res.status(500).json({ message: 'Error fetching categories' });
  }
});

module.exports = router;
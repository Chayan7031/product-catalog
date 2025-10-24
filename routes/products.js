const express = require('express');
const router = express.Router();
const Product = require('../models/Product');
const { validateProduct, validateSearch, validateId } = require('../middleware/validation');

// GET /api/products - Get all products with search, filtering, and pagination
router.get('/', validateSearch, async (req, res) => {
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

    // Build the aggregation pipeline
    const pipeline = [];

    // Match stage for filtering
    const matchStage = {};
    
    // Text search on name and description
    if (q) {
      matchStage.$text = { $search: q };
    }
    
    // Category filter
    if (category) {
      matchStage.category = category;
    }
    
    // Price range filter
    if (minPrice !== undefined || maxPrice !== undefined) {
      matchStage.price = {};
      if (minPrice !== undefined) matchStage.price.$gte = parseFloat(minPrice);
      if (maxPrice !== undefined) matchStage.price.$lte = parseFloat(maxPrice);
    }
    
    // Stock status filter
    if (inStock !== undefined) {
      matchStage.inStock = inStock === 'true';
    }
    
    if (Object.keys(matchStage).length > 0) {
      pipeline.push({ $match: matchStage });
    }

    // Sort stage
    const sortStage = {};
    sortStage[sortBy] = sortOrder === 'asc' ? 1 : -1;
    pipeline.push({ $sort: sortStage });

    // Pagination stages
    const skip = (parseInt(page) - 1) * parseInt(limit);
    pipeline.push({ $skip: skip });
    pipeline.push({ $limit: parseInt(limit) });

    // Execute aggregation
    const products = await Product.aggregate(pipeline);
    
    // Get total count for pagination metadata
    const totalCountPipeline = [...pipeline.slice(0, pipeline.length - 2)]; // Remove skip and limit stages
    totalCountPipeline.push({ $count: 'total' });
    
    const totalCountResult = await Product.aggregate(totalCountPipeline);
    const total = totalCountResult.length > 0 ? totalCountResult[0].total : 0;

    res.json({
      products,
      pagination: {
        currentPage: parseInt(page),
        totalPages: Math.ceil(total / parseInt(limit)),
        totalProducts: total,
        hasNextPage: parseInt(page) < Math.ceil(total / parseInt(limit)),
        hasPrevPage: parseInt(page) > 1
      }
    });
  } catch (error) {
    console.error('Error fetching products:', error);
    res.status(500).json({ message: 'Error fetching products' });
  }
});

// GET /api/products/:id - Get a single product by ID
router.get('/:id', validateId, async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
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
router.post('/', validateProduct, async (req, res) => {
  try {
    const product = new Product(req.body);
    await product.save();
    res.status(201).json(product);
  } catch (error) {
    console.error('Error creating product:', error);
    res.status(500).json({ message: 'Error creating product' });
  }
});

// PUT /api/products/:id - Update a product
router.put('/:id', validateId, validateProduct, async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }
    
    res.json(product);
  } catch (error) {
    console.error('Error updating product:', error);
    res.status(500).json({ message: 'Error updating product' });
  }
});

// DELETE /api/products/:id - Delete a product
router.delete('/:id', validateId, async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);
    
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }
    
    res.json({ message: 'Product deleted successfully' });
  } catch (error) {
    console.error('Error deleting product:', error);
    res.status(500).json({ message: 'Error deleting product' });
  }
});

// GET /api/products/categories - Get all unique categories
router.get('/categories/list', async (req, res) => {
  try {
    const categories = await Product.distinct('category');
    res.json({ categories });
  } catch (error) {
    console.error('Error fetching categories:', error);
    res.status(500).json({ message: 'Error fetching categories' });
  }
});

module.exports = router;
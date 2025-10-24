const Joi = require('joi');

// Validation schema for product creation/update
const productSchema = Joi.object({
  name: Joi.string().min(1).max(100).required(),
  description: Joi.string().min(10).max(2000).required(),
  price: Joi.number().min(0).required(),
  category: Joi.string().min(1).max(50).required(),
  brand: Joi.string().max(50).optional(),
  imageUrl: Joi.string().uri().optional(),
  inStock: Joi.boolean().optional(),
  quantity: Joi.number().min(0).optional(),
  tags: Joi.array().items(Joi.string().max(30)).optional()
});

// Validation schema for search parameters
const searchSchema = Joi.object({
  q: Joi.string().max(100).optional(),
  category: Joi.string().max(50).optional(),
  minPrice: Joi.number().min(0).optional(),
  maxPrice: Joi.number().min(0).optional(),
  inStock: Joi.boolean().optional(),
  sortBy: Joi.string().valid('name', 'price', 'createdAt', 'ratings.average').optional(),
  sortOrder: Joi.string().valid('asc', 'desc').optional(),
  page: Joi.number().min(1).optional(),
  limit: Joi.number().min(1).max(100).optional()
});

// Validation schema for product ID
const idSchema = Joi.object({
  id: Joi.string().length(24).required()
});

const validateProduct = (req, res, next) => {
  const { error } = productSchema.validate(req.body);
  if (error) {
    return res.status(400).json({ message: error.details[0].message });
  }
  next();
};

const validateSearch = (req, res, next) => {
  const { error } = searchSchema.validate(req.query);
  if (error) {
    return res.status(400).json({ message: error.details[0].message });
  }
  next();
};

const validateId = (req, res, next) => {
  const { error } = idSchema.validate({ id: req.params.id });
  if (error) {
    return res.status(400).json({ message: 'Invalid product ID' });
  }
  next();
};

module.exports = {
  validateProduct,
  validateSearch,
  validateId
};
# Product Catalog API

A RESTful API for managing a product catalog with search, filtering, and pagination capabilities.

## Features

- **RESTful API**: Full CRUD operations for products
- **Search Functionality**: Text search based on product name or description
- **Advanced Filtering**: Filter by category, price range, and stock status
- **Pagination**: Limit the number of products returned per request
- **Sorting**: Sort products by name, price, or date
- **MongoDB Aggregation**: Efficient querying using MongoDB aggregation pipeline
- **Input Validation**: Joi validation for all API endpoints
- **Security**: Helmet, CORS, and rate limiting for API security
- **Responsive Frontend**: Mobile-friendly web interface

## API Endpoints

### Products

- `GET /api/products` - Get all products with search, filtering, and pagination
- `GET /api/products/:id` - Get a single product by ID
- `POST /api/products` - Create a new product
- `PUT /api/products/:id` - Update a product
- `DELETE /api/products/:id` - Delete a product
- `GET /api/products/categories/list` - Get all unique categories

### Query Parameters for GET /api/products

| Parameter | Type | Description |
|-----------|------|-------------|
| q | string | Search term for product name or description |
| category | string | Filter by category |
| minPrice | number | Minimum price |
| maxPrice | number | Maximum price |
| inStock | boolean | Filter by stock status |
| sortBy | string | Sort field (name, price, createdAt) |
| sortOrder | string | Sort order (asc, desc) |
| page | number | Page number (default: 1) |
| limit | number | Items per page (default: 10, max: 100) |

## Technology Stack

- **Backend**: Node.js, Express.js
- **Database**: MongoDB with Mongoose ODM
- **Validation**: Joi
- **Security**: Helmet, CORS, express-rate-limit
- **Frontend**: HTML, CSS, Vanilla JavaScript

## Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   Create a `.env` file in the root directory with the following variables:
   ```
   PORT=3000
   MONGODB_URI=mongodb://localhost:27017/productcatalog
   ```

4. Start MongoDB server

5. Seed the database with sample data:
   ```bash
   node seed.js
   ```

6. Start the application:
   ```bash
   npm start
   ```

## Usage

After starting the application, open your browser and navigate to `http://localhost:3000` to access the product catalog frontend.

### Frontend Features

- **Search**: Search products by name or description
- **Filtering**: Filter by category, price range, and stock status
- **Sorting**: Sort products by name, price, or date
- **Pagination**: Navigate through pages of products
- **Product Details**: View detailed information about a product in a modal
- **Responsive Design**: Works on mobile, tablet, and desktop devices

## Development

To run the application in development mode with auto-restart:
```bash
npm run dev
```

## Project Structure

```
productCatalog/
├── middleware/
│   └── validation.js          # Joi validation schemas
├── models/
│   └── Product.js             # Mongoose product model
├── public/
│   ├── index.html             # Frontend HTML
│   ├── script.js              # Frontend JavaScript
│   └── styles.css             # Frontend CSS
├── routes/
│   └── products.js            # Product API routes
├── .env                       # Environment variables
├── seed.js                    # Database seeding script
├── server.js                  # Main server file
└── README.md                  # This file
```

## Database Schema

The product model includes the following fields:

- `name` (String, required): Product name
- `description` (String, required): Product description
- `price` (Number, required): Product price
- `category` (String, required): Product category
- `brand` (String, optional): Product brand
- `imageUrl` (String, optional): Product image URL
- `inStock` (Boolean, default: true): Stock status
- `quantity` (Number, default: 0): Available quantity
- `ratings` (Object): Average rating and count
- `tags` (Array of Strings): Product tags
- `createdAt` (Date, default: now): Creation timestamp
- `updatedAt` (Date, default: now): Last update timestamp

## Security Features

- **Helmet**: Sets various HTTP headers for security
- **CORS**: Controls which domains can access the API
- **Rate Limiting**: Limits requests to prevent abuse
- **Input Validation**: Validates all incoming data with Joi
- **MongoDB Injection Prevention**: Uses Mongoose for database operations

## License

MIT
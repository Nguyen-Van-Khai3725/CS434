const express = require('express');
const cors = require('cors');
const path = require('path');
const errorHandler = require('./common/errorHandler');

// Import Modules Routes
const accessRoutes = require('./modules/access/access.routes');
const addressRoutes = require('./modules/address/address.routes');
const cartRoutes = require('./modules/cart/cart.routes');
const categoryRoutes = require('./modules/category/category.routes');
const dashboardRoutes = require('./modules/dashboard/dashboard.routes');
const optionGroupRoutes = require('./modules/option-group/optionGroup.routes');
const optionRoutes = require('./modules/option/option.routes');
const orderRoutes = require('./modules/order/order.routes');
const productRoutes = require('./modules/product/product.routes');
const sizeRoutes = require('./modules/size/size.routes');
const staffRoutes = require('./modules/staff/staff.routes');
const uploadRoutes = require('./modules/upload/upload.routes');

const app = express();

// Middlewares
app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Static directory for uploaded images
app.use('/uploads', express.static(path.join(__dirname, '../uploads')));

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'UP',
    timestamp: new Date().toISOString(),
    service: 'F&B Food & Drink Ordering API',
    version: '1.0.0'
  });
});

// Mount Routes (Mapped to 11 Controllers + Staff & Upload)
app.use('/api/access', accessRoutes);
app.use('/api/address', addressRoutes);
app.use('/api/cart', cartRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/dashboard', dashboardRoutes);
app.use('/api/option-groups', optionGroupRoutes);
app.use('/api/options', optionRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/products', productRoutes);
app.use('/api/sizes', sizeRoutes);
app.use('/api/staff', staffRoutes);
app.use('/api/upload', uploadRoutes);

// Global Error Handler
app.use(errorHandler);

module.exports = app;


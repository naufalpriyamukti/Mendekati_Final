const express = require('express');
const cors = require('cors');
require('dotenv').config();

// Import database and routes
const { testConnection } = require('./src/config/database');
const authRoutes = require('./src/routes/auth');
const adminAuthRoutes = require('./src/routes/adminAuth');
const productRoutes = require('./src/routes/products');
const itemRoutes = require('./src/routes/items');
const orderRoutes = require('./src/routes/orders');
const reportRoutes = require('./src/routes/reports');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Static files for uploads
app.use('/uploads', express.static('uploads'));

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/admin/auth', adminAuthRoutes);
app.use('/api/products', productRoutes);
app.use('/api/items', itemRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/reports', reportRoutes);

// Basic route
app.get('/', (req, res) => {
  res.json({ 
    message: 'DFN Store API is running!',
    version: '1.0.0',
    endpoints: {
      auth: '/api/auth',
      products: '/api/products',
      items: '/api/items',
      orders: '/api/orders',
      reports: '/api/reports'
    }
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ 
    success: false, 
    message: 'Something went wrong!',
    error: process.env.NODE_ENV === 'development' ? err.message : 'Internal Server Error'
  });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({ 
    success: false, 
    message: 'Route not found' 
  });
});

// Initialize server
const startServer = async () => {
  try {
    // Test database connection (will fail gracefully if MySQL not connected)
    try {
      await testConnection();
    } catch (dbError) {
      console.log('⚠️  Database connection failed - MySQL not connected yet');
      console.log('ℹ️  Server will still start, but database operations will fail');
    }
    
    // Start server
    app.listen(PORT, '0.0.0.0', () => {
      console.log(`✅ DFN Store Backend running on port ${PORT}`);
      console.log(`📊 API Documentation: http://localhost:${PORT}`);
      console.log('📝 Connect your MySQL database and restart to enable all features');
    });
  } catch (error) {
    console.error('❌ Failed to start server:', error);
    process.exit(1);
  }
};

startServer();
const express = require('express');
const cors = require('cors');
require('dotenv').config();

const authRoutes = require('./routes/authRoutes');
const trekRoutes = require('./routes/trekRoutes');
const bookingRoutes = require('./routes/bookingRoutes');
// const { errorHandler } = require('./middleware/errorMiddleware');
const {errorHandler} = require('./middleware/errorMiddleware');
const imageRoutes = require('./routes/imageRoutes');
const reviewRoutes = require('./routes/reviewRoutes');

const pool = require('./config/db');
const { protect, adminOnly } = require('./middleware/authMiddleware');

const app = express();

// Middleware
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true
}));
app.use(express.json());

// Health check route
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Himalaya Treks API is running' });
});

app.use('/api/auth', authRoutes);
app.use('/api/treks', trekRoutes);
app.use('/api/bookings', bookingRoutes);


app.use('/api/images',  imageRoutes);
app.use('/api/reviews', reviewRoutes);

app.use((req, res) => {
  res.status(404).json({ success: false, message: 'Route not found.' });
});
console.log('errorHandler:', errorHandler);
app.use(errorHandler);

// Admin dashboard stats
app.get('/api/admin/stats', protect, adminOnly, async (req, res, next) => {
  try {
    const [users, treks, bookings, revenue, pending] = await Promise.all([
      pool.query('SELECT COUNT(*) FROM users'),
      pool.query('SELECT COUNT(*) FROM treks WHERE is_active = TRUE'),
      pool.query('SELECT COUNT(*) FROM bookings'),
      pool.query("SELECT COALESCE(SUM(total_price),0) FROM bookings WHERE status != 'cancelled'"),
      pool.query("SELECT COUNT(*) FROM bookings WHERE status = 'pending'"),
    ]);

    res.json({
      success: true,
      data: {
        totalUsers:    parseInt(users.rows[0].count),
        totalTreks:    parseInt(treks.rows[0].count),
        totalBookings: parseInt(bookings.rows[0].count),
        totalRevenue:  parseFloat(revenue.rows[0].coalesce),
        pendingBookings: parseInt(pending.rows[0].count),
      }
    });
  } catch (err) {
    next(err);
  }
});


module.exports = app;

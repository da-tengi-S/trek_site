const express = require('express');
const router = express.Router();
const {
  getAllTreks, getTrekBySlug,
  createTrek, updateTrek, deleteTrek, getTrekById
} = require('../controllers/trekController');
const { protect, adminOnly } = require('../middleware/authMiddleware');

console.log({
  protect: typeof protect,
  adminOnly: typeof adminOnly,
  getTrekById: typeof getTrekById,
});

// Public routes
router.get('/id/:id', protect, adminOnly, getTrekById);
router.get('/', getAllTreks);
router.get('/:slug', getTrekBySlug);

// Admin only routes
router.post('/', protect, adminOnly, createTrek);
router.put('/:id', protect, adminOnly, updateTrek);
router.delete('/:id', protect, adminOnly, deleteTrek);

module.exports = router;
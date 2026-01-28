import express from 'express';
import {
    getAllDeals,
    getDealById,
    createDeal,
    updateDeal,
    getFeaturedDeals,
    getCategories,
} from '../controllers/dealController.js';
import { protect, adminOnly } from '../middleware/auth.js';

const router = express.Router();

// Public routes
router.get('/', getAllDeals);
router.get('/featured', getFeaturedDeals);
router.get('/categories', getCategories);
router.get('/:id', getDealById);

// Admin routes
router.post('/', protect, adminOnly, createDeal);
router.put('/:id', protect, adminOnly, updateDeal);

export default router;

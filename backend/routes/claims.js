import express from 'express';
import {
    claimDeal,
    getUserClaims,
    getClaimById,
    checkClaim,
    updateClaimStatus,
} from '../controllers/claimController.js';
import { protect, adminOnly } from '../middleware/auth.js';

const router = express.Router();

// All claim routes are protected
router.use(protect);

// User routes
router.post('/', claimDeal);
router.get('/user', getUserClaims);
router.get('/check/:dealId', checkClaim);
router.get('/:id', getClaimById);

// Admin routes
router.patch('/:id/status', adminOnly, updateClaimStatus);

export default router;

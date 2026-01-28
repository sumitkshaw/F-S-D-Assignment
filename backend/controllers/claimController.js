import Claim from '../models/Claim.js';
import Deal from '../models/Deal.js';

// @desc    Claim a deal
// @route   POST /api/claims
// @access  Private
export const claimDeal = async (req, res, next) => {
    try {
        const { dealId } = req.body;

        if (!dealId) {
            return res.status(400).json({
                success: false,
                message: 'Deal ID is required',
            });
        }

        // Find the deal
        const deal = await Deal.findById(dealId);

        if (!deal || !deal.isActive) {
            return res.status(404).json({
                success: false,
                message: 'Deal not found',
            });
        }

        // Check if deal requires verification
        if (deal.accessLevel === 'verified' && !req.user.isVerified) {
            return res.status(403).json({
                success: false,
                message: 'This deal requires account verification. Please verify your account to claim this deal.',
            });
        }

        // Check if already claimed
        const existingClaim = await Claim.findOne({
            user: req.user.id,
            deal: dealId,
        });

        if (existingClaim) {
            return res.status(400).json({
                success: false,
                message: 'You have already claimed this deal',
                claim: existingClaim,
            });
        }

        // Create claim
        const claim = await Claim.create({
            user: req.user.id,
            deal: dealId,
            status: 'pending',
        });

        // Increment claim count on deal
        await Deal.findByIdAndUpdate(dealId, { $inc: { claimCount: 1 } });

        // Populate deal details
        await claim.populate('deal');

        res.status(201).json({
            success: true,
            message: 'Deal claimed successfully',
            claim,
        });
    } catch (error) {
        // Handle duplicate claim error (from unique index)
        if (error.code === 11000) {
            return res.status(400).json({
                success: false,
                message: 'You have already claimed this deal',
            });
        }
        next(error);
    }
};

// @desc    Get user's claimed deals
// @route   GET /api/claims/user
// @access  Private
export const getUserClaims = async (req, res, next) => {
    try {
        const { status, page = 1, limit = 10 } = req.query;

        const query = { user: req.user.id };

        if (status && status !== 'all') {
            query.status = status;
        }

        const skip = (parseInt(page) - 1) * parseInt(limit);

        const claims = await Claim.find(query)
            .populate('deal')
            .sort('-claimedAt')
            .skip(skip)
            .limit(parseInt(limit));

        const total = await Claim.countDocuments(query);

        // Get claim statistics
        const stats = await Claim.aggregate([
            { $match: { user: req.user._id } },
            {
                $group: {
                    _id: '$status',
                    count: { $sum: 1 },
                },
            },
        ]);

        const statistics = {
            total: 0,
            pending: 0,
            approved: 0,
            rejected: 0,
        };

        stats.forEach((stat) => {
            statistics[stat._id] = stat.count;
            statistics.total += stat.count;
        });

        res.status(200).json({
            success: true,
            count: claims.length,
            total,
            totalPages: Math.ceil(total / parseInt(limit)),
            currentPage: parseInt(page),
            statistics,
            claims,
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Get single claim
// @route   GET /api/claims/:id
// @access  Private
export const getClaimById = async (req, res, next) => {
    try {
        const claim = await Claim.findOne({
            _id: req.params.id,
            user: req.user.id,
        }).populate('deal');

        if (!claim) {
            return res.status(404).json({
                success: false,
                message: 'Claim not found',
            });
        }

        res.status(200).json({
            success: true,
            claim,
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Check if user has claimed a deal
// @route   GET /api/claims/check/:dealId
// @access  Private
export const checkClaim = async (req, res, next) => {
    try {
        const claim = await Claim.findOne({
            user: req.user.id,
            deal: req.params.dealId,
        });

        res.status(200).json({
            success: true,
            claimed: !!claim,
            claim: claim || null,
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Update claim status (admin only)
// @route   PATCH /api/claims/:id/status
// @access  Private/Admin
export const updateClaimStatus = async (req, res, next) => {
    try {
        const { status, notes } = req.body;

        if (!['pending', 'approved', 'rejected'].includes(status)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid status',
            });
        }

        const claim = await Claim.findByIdAndUpdate(
            req.params.id,
            {
                status,
                notes,
                processedAt: status !== 'pending' ? new Date() : null,
            },
            { new: true, runValidators: true }
        ).populate('deal');

        if (!claim) {
            return res.status(404).json({
                success: false,
                message: 'Claim not found',
            });
        }

        res.status(200).json({
            success: true,
            claim,
        });
    } catch (error) {
        next(error);
    }
};

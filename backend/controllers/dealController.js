import Deal from '../models/Deal.js';

// @desc    Get all deals
// @route   GET /api/deals
// @access  Public
export const getAllDeals = async (req, res, next) => {
    try {
        const {
            category,
            accessLevel,
            search,
            featured,
            page = 1,
            limit = 12,
            sort = '-createdAt',
        } = req.query;

        // Build query
        const query = { isActive: true };

        if (category && category !== 'all') {
            query.category = category;
        }

        if (accessLevel && accessLevel !== 'all') {
            query.accessLevel = accessLevel;
        }

        if (featured === 'true') {
            query.featured = true;
        }

        // Text search
        if (search) {
            query.$text = { $search: search };
        }

        // Pagination
        const skip = (parseInt(page) - 1) * parseInt(limit);

        // Execute query
        const deals = await Deal.find(query)
            .sort(sort)
            .skip(skip)
            .limit(parseInt(limit))
            .select('-__v');

        // Get total count for pagination
        const total = await Deal.countDocuments(query);

        res.status(200).json({
            success: true,
            count: deals.length,
            total,
            totalPages: Math.ceil(total / parseInt(limit)),
            currentPage: parseInt(page),
            deals,
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Get single deal
// @route   GET /api/deals/:id
// @access  Public
export const getDealById = async (req, res, next) => {
    try {
        const deal = await Deal.findById(req.params.id);

        if (!deal || !deal.isActive) {
            return res.status(404).json({
                success: false,
                message: 'Deal not found',
            });
        }

        res.status(200).json({
            success: true,
            deal,
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Create a deal (admin only)
// @route   POST /api/deals
// @access  Private/Admin
export const createDeal = async (req, res, next) => {
    try {
        const deal = await Deal.create(req.body);

        res.status(201).json({
            success: true,
            deal,
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Update a deal (admin only)
// @route   PUT /api/deals/:id
// @access  Private/Admin
export const updateDeal = async (req, res, next) => {
    try {
        const deal = await Deal.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true,
        });

        if (!deal) {
            return res.status(404).json({
                success: false,
                message: 'Deal not found',
            });
        }

        res.status(200).json({
            success: true,
            deal,
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Get featured deals
// @route   GET /api/deals/featured
// @access  Public
export const getFeaturedDeals = async (req, res, next) => {
    try {
        const deals = await Deal.find({ isActive: true, featured: true })
            .sort('-createdAt')
            .limit(6)
            .select('-__v');

        res.status(200).json({
            success: true,
            count: deals.length,
            deals,
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Get deal categories
// @route   GET /api/deals/categories
// @access  Public
export const getCategories = async (req, res, next) => {
    try {
        const categories = await Deal.distinct('category', { isActive: true });

        res.status(200).json({
            success: true,
            categories,
        });
    } catch (error) {
        next(error);
    }
};

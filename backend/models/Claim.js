import mongoose from 'mongoose';

const claimSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: [true, 'User is required'],
    },
    deal: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Deal',
        required: [true, 'Deal is required'],
    },
    status: {
        type: String,
        enum: ['pending', 'approved', 'rejected'],
        default: 'pending',
    },
    notes: {
        type: String,
        maxlength: [500, 'Notes cannot exceed 500 characters'],
    },
    claimedAt: {
        type: Date,
        default: Date.now,
    },
    processedAt: {
        type: Date,
    },
});

// Compound index to prevent duplicate claims
claimSchema.index({ user: 1, deal: 1 }, { unique: true });

// Index for fetching user's claims
claimSchema.index({ user: 1, claimedAt: -1 });

// Virtual populate for user and deal details
claimSchema.virtual('userDetails', {
    ref: 'User',
    localField: 'user',
    foreignField: '_id',
    justOne: true,
});

claimSchema.virtual('dealDetails', {
    ref: 'Deal',
    localField: 'deal',
    foreignField: '_id',
    justOne: true,
});

// Set virtuals to be included in JSON
claimSchema.set('toJSON', { virtuals: true });
claimSchema.set('toObject', { virtuals: true });

const Claim = mongoose.model('Claim', claimSchema);

export default Claim;

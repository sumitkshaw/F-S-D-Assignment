import mongoose from 'mongoose';

const dealSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Please provide a deal title'],
        trim: true,
        maxlength: [100, 'Title cannot exceed 100 characters'],
    },
    description: {
        type: String,
        required: [true, 'Please provide a description'],
        maxlength: [500, 'Description cannot exceed 500 characters'],
    },
    longDescription: {
        type: String,
        maxlength: [2000, 'Long description cannot exceed 2000 characters'],
    },
    partner: {
        name: {
            type: String,
            required: [true, 'Partner name is required'],
        },
        logo: {
            type: String,
            default: '/placeholder-logo.png',
        },
        website: {
            type: String,
        },
        description: {
            type: String,
            maxlength: [500, 'Partner description cannot exceed 500 characters'],
        },
    },
    category: {
        type: String,
        required: [true, 'Please provide a category'],
        enum: ['Cloud', 'Marketing', 'Analytics', 'Productivity', 'Development', 'Finance', 'Communication', 'Design', 'Security', 'Other'],
    },
    accessLevel: {
        type: String,
        enum: ['public', 'verified'],
        default: 'public',
    },
    discount: {
        type: String,
        required: [true, 'Please provide discount information'],
    },
    value: {
        type: String,
    },
    eligibility: [{
        type: String,
    }],
    claimInstructions: {
        type: String,
    },
    expiresAt: {
        type: Date,
    },
    isActive: {
        type: Boolean,
        default: true,
    },
    featured: {
        type: Boolean,
        default: false,
    },
    claimCount: {
        type: Number,
        default: 0,
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
});

// Indexes for filtering and searching
dealSchema.index({ category: 1 });
dealSchema.index({ accessLevel: 1 });
dealSchema.index({ isActive: 1 });
dealSchema.index({ featured: -1, createdAt: -1 });
dealSchema.index({ title: 'text', description: 'text', 'partner.name': 'text' });

const Deal = mongoose.model('Deal', dealSchema);

export default Deal;

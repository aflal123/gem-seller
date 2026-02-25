const mongoose = require('mongoose')

const productSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    description: {
        type: String,
        required: true
    },
    price: {
        type: Number,
        required: true
    },
    category: {
        type: String,
        enum: ['ruby', 'diamond', 'emerald', 'sapphire', 'pearl', 'other'],
        required: true
    },
    carat: {
        type: Number,
        required: true
    },
    cut: {
        type: String,
        enum: ['round', 'oval', 'cushion', 'princess', 'emerald cut'],
        required: true
    },
    color: {
        type: String,
        required: true
    },
    clarity: {
        type: String,
        enum: ['VVS1', 'VVS2', 'VS1', 'VS2', 'SI1', 'SI2'],
        required: true
    },
    origin: {
        type: String,
        required: true
    },
    originStory: {
        type: String,
        default: null
    },
    images: [
        {
            type: String
        }
    ],
    stock: {
        type: Number,
        required: true,
        default: 1
    },
    isAvailable: {
        type: Boolean,
        default: true
    },
    isFeatured: {
        type: Boolean,
        default: false
    },
    certificate: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Certificate',
        default: null
    },
    isVerified: {
        type: Boolean,
        default: false
    },
    ratings: {
        average: {
            type: Number,
            default: 0
        },
        count: {
            type: Number,
            default: 0
        }
    }
}, { timestamps: true })

module.exports = mongoose.model('Product', productSchema)

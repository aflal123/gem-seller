const mongoose = require('mongoose')

const certificateSchema = new mongoose.Schema({
    product: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Product',
        required: true
    },
    certificateNumber: {
        type: String,
        required: true,
        unique: true
    },
    issuedBy: {
        type: String,
        enum: ['GIA', 'IGI', 'AGL', 'HRD', 'OTHER'],
        required: true
    },
    issuedDate: {
        type: Date,
        required: true
    },
    expiryDate: {
        type: Date,
        default: null
    },
    details: {
        carat: {
            type: Number,
            required: true
        },
        cut: {
            type: String,
            required: true
        },
        color: {
            type: String,
            required: true
        },
        clarity: {
            type: String,
            required: true
        },
        origin: {
            type: String,
            required: true
        }
    },
    pdfUrl: {
        type: String,
        default: null
    },
    isAuthentic: {
        type: Boolean,
        default: true
    }
}, { timestamps: true })


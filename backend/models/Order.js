const mongoose = require('mongoose')

const orderSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        default: null
    },
    guestInfo: {
        name: { type: String, default: null },
        email: { type: String, default: null },
        phone: { type: String, default: null }
    },
    items: [
        {
            product: {
                type: mongoose.Schema.Types.ObjectId,
                ref: 'Product',
                required: true
            },
            quantity: {
                type: Number,
                required: true,
                default: 1
            },
            price: {
                type: Number,
                required: true
            }
        }
    ],
    shippingAddress: {
        street: { type: String, required: true },
        city: { type: String, required: true },
        state: { type: String, required: true },
        country: { type: String, required: true },
        zipCode: { type: String, required: true }
    },
    paymentMethod: {
        type: String,
        enum: ['stripe', 'paypal', 'razorpay'],
        required: true
    },
    paymentStatus: {
        type: String,
        enum: ['pending', 'paid', 'failed', 'refunded'],
        default: 'pending'
    },
    paymentId: {
        type: String,
        default: null
    },
    orderStatus: {
        type: String,
        enum: [
            'order placed',
            'confirmed',
            'shipped',
            'out for delivery',
            'delivered',
            'cancelled'
        ],
        default: 'order placed'
    },
    trackingNumber: {
        type: String,
        default: null
    },
    totalPrice: {
        type: Number,
        required: true
    },
    isGuestOrder: {
        type: Boolean,
        default: false
    }
}, { timestamps: true })

module.exports = mongoose.model('Order', orderSchema)



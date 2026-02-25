const rateLimit = require('express-rate-limit')

// General API rate limit
const apiLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,    // 15 minutes
    max: 100,                     // max 100 requests per 15 minutes
    message: {
        success: false,
        message: 'Too many requests please try again after 15 minutes'
    }
})

// Login rate limit
const loginLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,    // 15 minutes
    max: 5,                       // max 5 login attempts
    message: {
        success: false,
        message: 'Too many login attempts please try again after 15 minutes'
    }
})

// OTP rate limit
const otpLimiter = rateLimit({
    windowMs: 60 * 60 * 1000,    // 1 hour
    max: 3,                       // max 3 OTP requests per hour
    message: {
        success: false,
        message: 'Too many OTP requests please try again after 1 hour'
    }
})

// Register rate limit
const registerLimiter = rateLimit({
    windowMs: 60 * 60 * 1000,    // 1 hour
    max: 10,                      // max 10 register attempts per hour
    message: {
        success: false,
        message: 'Too many register attempts please try again after 1 hour'
    }
})

// Forgot password rate limit
const forgotPasswordLimiter = rateLimit({
    windowMs: 60 * 60 * 1000,    // 1 hour
    max: 3,                       // max 3 forgot password requests per hour
    message: {
        success: false,
        message: 'Too many forgot password requests please try again after 1 hour'
    }
})

module.exports = {
    apiLimiter,
    loginLimiter,
    otpLimiter,
    registerLimiter,
    forgotPasswordLimiter
}
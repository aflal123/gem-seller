const crypto = require('crypto')

const generateOTP = () => {
    // Generate random 6 digit OTP
    const otp = crypto.randomInt(100000, 999999).toString()
    return otp
}

const otpExpiry = () => {
    // OTP expires in 10 minutes from now
    const expiry = new Date(Date.now() + 10 * 60 * 1000)
    return expiry
}

module.exports = { generateOTP, otpExpiry }
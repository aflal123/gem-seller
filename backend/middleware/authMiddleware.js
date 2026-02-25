const jwt = require('jsonwebtoken')
const User = require('../models/User')

const protect = async (req, res, next) => {
    try {
        let token

        // Get token from cookie
        if (req.cookies.token) {
            token = req.cookies.token
        }

        // Check if token exists
        if (!token) {
            return res.status(401).json({
                success: false,
                message: 'Not authorized please login first'
            })
        }

        // Verify token
        const decoded = jwt.verify(token, process.env.JWT_SECRET)

        // Get user from token
        const user = await User.findById(decoded.id).select('-password')

        // Check if user exists
        if (!user) {
            return res.status(401).json({
                success: false,
                message: 'User not found please login again'
            })
        }

        // Check if user is verified
        if (!user.isVerified) {
            return res.status(401).json({
                success: false,
                message: 'Please verify your email first'
            })
        }

        // Attach user to request
        req.user = user
        next()

    } catch (error) {
        return res.status(401).json({
            success: false,
            message: 'Not authorized please login again'
        })
    }
}

module.exports = { protect }
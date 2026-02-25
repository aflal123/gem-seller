const adminOnly = (req, res, next) => {
    try {
        // Check if user exists on request
        if (!req.user) {
            return res.status(401).json({
                success: false,
                message: 'Not authorized please login first'
            })
        }

        // Check if user is admin
        if (req.user.role !== 'admin') {
            return res.status(403).json({
                success: false,
                message: 'Access denied admin only'
            })
        }

        next()

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: 'Server error'
        })
    }
}

module.exports = { adminOnly }
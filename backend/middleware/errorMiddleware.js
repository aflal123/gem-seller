const errorHandler = (err, req, res, next) => {
    let statusCode = err.statusCode || 500
    let message = err.message || 'Internal Server Error'

    // Mongoose bad ObjectId error
    if (err.name === 'CastError') {
        statusCode = 404
        message = 'Resource not found'
    }

    // Mongoose duplicate key error
    if (err.code === 11000) {
        statusCode = 400
        const field = Object.keys(err.keyValue)[0]
        message = `${field} already exists`
    }

    // Mongoose validation error
    if (err.name === 'ValidationError') {
        statusCode = 400
        message = Object.values(err.errors).map(val => val.message).join(', ')
    }

    // JWT invalid token error
    if (err.name === 'JsonWebTokenError') {
        statusCode = 401
        message = 'Invalid token please login again'
    }

    // JWT expired token error
    if (err.name === 'TokenExpiredError') {
        statusCode = 401
        message = 'Token expired please login again'
    }

    res.status(statusCode).json({
        success: false,
        message: message
    })
}

module.exports = errorHandler
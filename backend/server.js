const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')
const cookieParser = require('cookie-parser')
const dotenv = require('dotenv')
const connectDB = require('./config/db')        // ← add this line
const errorHandler = require('./middleware/errorMiddleware')
// Load environment variables
dotenv.config()

// Connect to MongoDB
connectDB()                                     // ← add this line

// Create express app
const app = express()

// Middlewares
app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(cookieParser())
app.use(cors({
    origin: 'http://localhost:3000',
    credentials: true
}))
app.use(errorHandler)

// Test route
app.get('/', (req, res) => {
    res.json({ message: 'Gem Seller API is running...' })
})

// Port
const PORT = process.env.PORT || 5000

// Start server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`)
})

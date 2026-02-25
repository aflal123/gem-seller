const multer = require('multer')
const cloudinary = require('cloudinary').v2
const dotenv = require('dotenv')

dotenv.config()

// Configure Cloudinary
cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET
})

// Multer memory storage
const storage = multer.memoryStorage()

// File filter
const fileFilter = (req, file, cb) => {
    // Allow images
    if (file.mimetype.startsWith('image/')) {
        cb(null, true)
    }
    // Allow PDFs
    else if (file.mimetype === 'application/pdf') {
        cb(null, true)
    }
    // Reject everything else
    else {
        cb(new Error('Only images and PDF files are allowed'), false)
    }
}

// Multer upload config
const upload = multer({
    storage: storage,
    fileFilter: fileFilter,
    limits: {
        fileSize: 5 * 1024 * 1024    // max 5MB per file
    }
})

// Upload image to Cloudinary
const uploadImageToCloudinary = async (fileBuffer, folder) => {
    try {
        const result = await new Promise((resolve, reject) => {
            cloudinary.uploader.upload_stream(
                {
                    folder: folder,
                    resource_type: 'image'
                },
                (error, result) => {
                    if (error) reject(error)
                    else resolve(result)
                }
            ).end(fileBuffer)
        })
        return result.secure_url
    } catch (error) {
        throw new Error(`Image upload failed: ${error.message}`)
    }
}

// Upload PDF to Cloudinary
const uploadPDFToCloudinary = async (fileBuffer, folder) => {
    try {
        const result = await new Promise((resolve, reject) => {
            cloudinary.uploader.upload_stream(
                {
                    folder: folder,
                    resource_type: 'raw'
                },
                (error, result) => {
                    if (error) reject(error)
                    else resolve(result)
                }
            ).end(fileBuffer)
        })
        return result.secure_url
    } catch (error) {
        throw new Error(`PDF upload failed: ${error.message}`)
    }
}

module.exports = {
    upload,
    uploadImageToCloudinary,
    uploadPDFToCloudinary
}

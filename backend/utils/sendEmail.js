const nodemailer = require('nodemailer')

const sendEmail = async (to, subject, htmlContent) => {
    try {
        // Create transporter
        const transporter = nodemailer.createTransport({
            service: 'gmail',
            auth: {
                user: process.env.EMAIL_USER,
                pass: process.env.EMAIL_PASS
            }
        })

        // Email options
        const mailOptions = {
            from: `"Gem Seller" <${process.env.EMAIL_USER}>`,
            to: to,
            subject: subject,
            html: htmlContent
        }

        // Send email
        const info = await transporter.sendMail(mailOptions)
        console.log(`Email sent: ${info.messageId}`)
        return true

    } catch (error) {
        console.log(`Email Error: ${error.message}`)
        return false
    }
}

module.exports = sendEmail
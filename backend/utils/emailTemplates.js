const otpEmailTemplate = (name, otp) => {
    return `
    <!DOCTYPE html>
    <html>
    <head>
        <style>
            body {
                font-family: Arial, sans-serif;
                background-color: #f4f4f4;
                margin: 0;
                padding: 0;
            }
            .container {
                max-width: 600px;
                margin: 30px auto;
                background-color: #ffffff;
                border-radius: 10px;
                padding: 40px;
                box-shadow: 0 2px 10px rgba(0,0,0,0.1);
            }
            .header {
                text-align: center;
                margin-bottom: 30px;
            }
            .header h1 {
                color: #b8860b;
                font-size: 28px;
            }
            .otp-box {
                background-color: #f9f3e3;
                border: 2px dashed #b8860b;
                border-radius: 10px;
                text-align: center;
                padding: 20px;
                margin: 30px 0;
            }
            .otp-box h2 {
                font-size: 42px;
                color: #b8860b;
                letter-spacing: 10px;
                margin: 0;
            }
            .message {
                color: #555555;
                font-size: 16px;
                line-height: 1.6;
            }
            .warning {
                color: #e74c3c;
                font-size: 14px;
                margin-top: 20px;
            }
            .footer {
                text-align: center;
                margin-top: 30px;
                color: #999999;
                font-size: 13px;
            }
        </style>
    </head>
    <body>
        <div class="container">
            <div class="header">
                <h1>💎 Gem Seller</h1>
            </div>
            <p class="message">Hello <strong>${name}</strong>,</p>
            <p class="message">Your OTP code for email verification is:</p>
            <div class="otp-box">
                <h2>${otp}</h2>
            </div>
            <p class="message">This OTP is valid for <strong>10 minutes</strong> only.</p>
            <p class="warning">⚠️ Do not share this OTP with anyone. Our team will never ask for your OTP.</p>
            <div class="footer">
                <p>© 2024 Gem Seller. All rights reserved.</p>
            </div>
        </div>
    </body>
    </html>
    `
}

const forgotPasswordEmailTemplate = (name, otp) => {
    return `
    <!DOCTYPE html>
    <html>
    <head>
        <style>
            body {
                font-family: Arial, sans-serif;
                background-color: #f4f4f4;
                margin: 0;
                padding: 0;
            }
            .container {
                max-width: 600px;
                margin: 30px auto;
                background-color: #ffffff;
                border-radius: 10px;
                padding: 40px;
                box-shadow: 0 2px 10px rgba(0,0,0,0.1);
            }
            .header {
                text-align: center;
                margin-bottom: 30px;
            }
            .header h1 {
                color: #b8860b;
                font-size: 28px;
            }
            .otp-box {
                background-color: #f9f3e3;
                border: 2px dashed #b8860b;
                border-radius: 10px;
                text-align: center;
                padding: 20px;
                margin: 30px 0;
            }
            .otp-box h2 {
                font-size: 42px;
                color: #b8860b;
                letter-spacing: 10px;
                margin: 0;
            }
            .message {
                color: #555555;
                font-size: 16px;
                line-height: 1.6;
            }
            .warning {
                color: #e74c3c;
                font-size: 14px;
                margin-top: 20px;
            }
            .footer {
                text-align: center;
                margin-top: 30px;
                color: #999999;
                font-size: 13px;
            }
        </style>
    </head>
    <body>
        <div class="container">
            <div class="header">
                <h1>💎 Gem Seller</h1>
            </div>
            <p class="message">Hello <strong>${name}</strong>,</p>
            <p class="message">We received a request to reset your password. Your OTP code is:</p>
            <div class="otp-box">
                <h2>${otp}</h2>
            </div>
            <p class="message">This OTP is valid for <strong>10 minutes</strong> only.</p>
            <p class="warning">⚠️ If you did not request a password reset, please ignore this email.</p>
            <div class="footer">
                <p>© 2024 Gem Seller. All rights reserved.</p>
            </div>
        </div>
    </body>
    </html>
    `
}

const passwordChangedEmailTemplate = (name) => {
    return `
    <!DOCTYPE html>
    <html>
    <head>
        <style>
            body {
                font-family: Arial, sans-serif;
                background-color: #f4f4f4;
                margin: 0;
                padding: 0;
            }
            .container {
                max-width: 600px;
                margin: 30px auto;
                background-color: #ffffff;
                border-radius: 10px;
                padding: 40px;
                box-shadow: 0 2px 10px rgba(0,0,0,0.1);
            }
            .header {
                text-align: center;
                margin-bottom: 30px;
            }
            .header h1 {
                color: #b8860b;
                font-size: 28px;
            }
            .success-box {
                background-color: #eafaf1;
                border: 2px solid #2ecc71;
                border-radius: 10px;
                text-align: center;
                padding: 20px;
                margin: 30px 0;
            }
            .success-box h2 {
                color: #2ecc71;
                margin: 0;
            }
            .message {
                color: #555555;
                font-size: 16px;
                line-height: 1.6;
            }
            .warning {
                color: #e74c3c;
                font-size: 14px;
                margin-top: 20px;
            }
            .footer {
                text-align: center;
                margin-top: 30px;
                color: #999999;
                font-size: 13px;
            }
        </style>
    </head>
    <body>
        <div class="container">
            <div class="header">
                <h1>💎 Gem Seller</h1>
            </div>
            <p class="message">Hello <strong>${name}</strong>,</p>
            <div class="success-box">
                <h2>✅ Password Changed Successfully!</h2>
            </div>
            <p class="message">Your password has been updated successfully.</p>
            <p class="warning">⚠️ If you did not make this change, contact our support immediately.</p>
            <div class="footer">
                <p>© 2024 Gem Seller. All rights reserved.</p>
            </div>
        </div>
    </body>
    </html>
    `
}

const orderConfirmationEmailTemplate = (name, orderId, totalPrice) => {
    return `
    <!DOCTYPE html>
    <html>
    <head>
        <style>
            body {
                font-family: Arial, sans-serif;
                background-color: #f4f4f4;
                margin: 0;
                padding: 0;
            }
            .container {
                max-width: 600px;
                margin: 30px auto;
                background-color: #ffffff;
                border-radius: 10px;
                padding: 40px;
                box-shadow: 0 2px 10px rgba(0,0,0,0.1);
            }
            .header {
                text-align: center;
                margin-bottom: 30px;
            }
            .header h1 {
                color: #b8860b;
                font-size: 28px;
            }
            .order-box {
                background-color: #f9f3e3;
                border: 2px solid #b8860b;
                border-radius: 10px;
                padding: 20px;
                margin: 30px 0;
            }
            .order-box p {
                margin: 8px 0;
                color: #333333;
                font-size: 16px;
            }
            .message {
                color: #555555;
                font-size: 16px;
                line-height: 1.6;
            }
            .footer {
                text-align: center;
                margin-top: 30px;
                color: #999999;
                font-size: 13px;
            }
        </style>
    </head>
    <body>
        <div class="container">
            <div class="header">
                <h1>💎 Gem Seller</h1>
            </div>
            <p class="message">Hello <strong>${name}</strong>,</p>
            <p class="message">Thank you for your order! Here are your order details:</p>
            <div class="order-box">
                <p>📦 <strong>Order ID:</strong> ${orderId}</p>
                <p>💰 <strong>Total Price:</strong> $${totalPrice}</p>
                <p>🚚 <strong>Status:</strong> Order Placed</p>
            </div>
            <p class="message">We will notify you when your order is shipped.</p>
            <div class="footer">
                <p>© 2024 Gem Seller. All rights reserved.</p>
            </div>
        </div>
    </body>
    </html>
    `
}

module.exports = {
    otpEmailTemplate,
    forgotPasswordEmailTemplate,
    passwordChangedEmailTemplate,
    orderConfirmationEmailTemplate
}
